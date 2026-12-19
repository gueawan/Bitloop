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

export const goSection3Units: Unit[] = [
  buildUnit({
    id: 'go_u9',
    title: t('Struct & Method', 'Structs & Methods'),
    description: t(
      'Kelompokkan data dengan struct, pasang method value atau pointer receiver, dan pakai embedding.',
      'Group related fields with structs, attach value or pointer receiver methods, and use embedding.'
    ),
    cheatTitle: t('Ringkasan Go Unit 9: Struct & Method', 'Go Unit 9 Cheat Sheet: Structs & Methods'),
    rules: [
      {
        title: t('Definisi Struct', 'Struct Definition'),
        description: t(
          'Deklarasikan tipe data komposit memakai type Nama struct untuk mengelompokkan field bertipe.',
          'Declare a composite type with type Name struct to group typed fields together.'
        ),
        syntax: 'type User struct { Name string; Age int }',
      },
      {
        title: t('Struct Literal', 'Struct Literal'),
        description: t(
          'Buat instance struct dengan menyebut nama field agar urutan aman dan field sisa bernilai zero.',
          'Construct a struct with named fields so order stays clear and omitted fields take zero values.'
        ),
        syntax: 'u := User{Name: "Ayu", Age: 22}',
      },
      {
        title: t('Pointer Receiver', 'Pointer Receiver'),
        description: t(
          'Gunakan receiver pointer (u *User) saat method perlu mengubah field milik struct asli.',
          'Use a pointer receiver (u *User) when a method needs to mutate the original struct fields.'
        ),
        syntax: 'func (u *User) SetAge(a int) { u.Age = a }',
      },
      {
        title: t('Struct Embedding', 'Struct Embedding'),
        description: t(
          'Sisipkan struct lain tanpa nama field agar field dan method miliknya langsung dipromosikan.',
          'Embed another struct without a field name so its fields and methods are promoted directly.'
        ),
        syntax: 'type Admin struct { User; Level int }',
      },
    ],
    exampleTitle: t('Contoh Struct, Method & Embedding', 'Struct, Method & Embedding Example'),
    exampleCode: [
      'type User struct { Name string }',
      'func (u *User) Rename(n string) { u.Name = n }',
      'type Admin struct { User; Role string }',
      'a := Admin{User: User{Name: "Bima"}, Role: "mod"}',
      'a.Rename("Raka")',
      'fmt.Println(a.Name, a.Role)',
    ].join('\n'),
    lessons: [
      {
        id: 'go_u9_l1',
        title: t('Definisi Struct & Literal', 'Struct Definition & Literals'),
        subtitle: t(
          'Mendefinisikan tipe struct, membuat literal, dan mengakses field dengan titik.',
          'Define struct types, initialize literals, and access fields with dot notation.'
        ),
        questions: [
          qArrange(
            'go_u9_l1_q1',
            t(
              'Susun blok untuk mendefinisikan struct Book dengan field Title bertipe string.',
              'Arrange the blocks to define a Book struct with a string Title field.'
            ),
            ['type', 'Book', 'struct', '{', 'Title string', '}'],
            t(
              'Di Go, deklarasi struct diawali kata kunci type, nama tipe, lalu struct dan blok field.',
              'In Go, struct declarations start with type, the type name, then struct and the field block.'
            ),
            t(
              'Sintaks type Book struct { Title string } mendefinisikan tipe struct baru bernama Book.',
              'The syntax type Book struct { Title string } defines a new struct type named Book.'
            ),
            t(
              'Urutan yang tepat adalah type, nama struct, kata kunci struct, lalu isi field dalam kurawal.',
              'The proper order is type, struct name, the struct keyword, and the fields inside braces.'
            )
          ),
          qFill(
            'go_u9_l1_q2',
            t(
              'Lengkapi inisialisasi struct literal dengan nama field yang tepat.',
              'Complete the struct literal initialization with the correct separator.'
            ),
            'u := User{Name',
            ' "Dina", Age: 25}',
            [':', '=', ':=', '->'],
            ':',
            t(
              'Di dalam struct literal Go, pasangan nama field dan nilainya dipisahkan tanda titik dua.',
              'Inside a Go struct literal, a field name and its value are separated by a colon.'
            ),
            t(
              'User{Name: "Dina", Age: 25} memakai titik dua untuk mengisi masing-masing field bernama.',
              'User{Name: "Dina", Age: 25} uses a colon to assign each named field.'
            ),
            t(
              'Struct literal tidak memakai = atau := di antara nama field dan nilainya, melainkan titik dua.',
              'Struct literals do not use = or := between field names and values; they require a colon.'
            )
          ),
          qPredict(
            'go_u9_l1_q3',
            t(
              'Apa output kode berikut jika field Score tidak diisi saat inisialisasi?',
              'What does this code print when the Score field is omitted during initialization?'
            ),
            'type Player struct {\n  Name  string\n  Score int\n}\np := Player{Name: "Nia"}\nfmt.Println(p.Name, p.Score)',
            ['Nia 0', 'Nia nil', 'Nia ""', 'Compile error'],
            'Nia 0',
            t(
              'Field yang tidak disebut di struct literal otomatis mendapat zero value sesuai tipenya.',
              'Fields omitted from a struct literal automatically receive the zero value of their type.'
            ),
            t(
              'Zero value untuk int di Go adalah 0, sehingga p.Score bernilai 0 dan outputnya Nia 0.',
              'The zero value for int in Go is 0, so p.Score is 0 and the output is Nia 0.'
            ),
            t(
              'Field struct bertipe int tidak bernilai nil dan tidak memicu error kompilasi saat dikosongkan.',
              'An int struct field is never nil and causes no compile error when omitted.'
            )
          ),
          qType(
            'go_u9_l1_q4',
            'go',
            t(
              'Ketik ekspresi untuk mengakses field Title milik variabel struct b.',
              'Type the expression to access the Title field of struct variable b.'
            ),
            ['b.Title'],
            t(
              'Akses field struct di Go memakai operator titik antara variabel dan nama field.',
              'Struct field access in Go uses the dot operator between the variable and field name.'
            ),
            t(
              'b.Title membaca nilai field Title yang tersimpan di dalam instance struct b.',
              'b.Title reads the value of the Title field stored inside struct instance b.'
            ),
            t(
              'Gunakan b.Title dengan huruf kapital T yang persis sama seperti definisi field.',
              'Use b.Title with the exact uppercase T matching the field definition.'
            ),
            { placeholder: 'b....' }
          ),
          qBool(
            'go_u9_l1_q5',
            t(
              'Evaluasi pernyataan tentang perbandingan dua nilai struct di Go.',
              'Evaluate this statement about comparing two struct values in Go.'
            ),
            t(
              'Dua nilai struct bertipe sama bisa dibandingkan dengan == jika semua field-nya comparable.',
              'Two struct values of the same type can be compared with == if all of their fields are comparable.'
            ),
            true,
            t(
              'Pertimbangkan struct yang hanya berisi int dan string dibanding struct berisi slice atau map.',
              'Consider a struct containing only int and string versus one containing slices or maps.'
            ),
            t(
              'Benar! Struct comparable di Go mendukung == dan != dengan membandingkan tiap field-nya.',
              'True! Comparable structs in Go support == and != by comparing each field in order.'
            ),
            t(
              'Go mendukung == antar struct selama semua tipe field-nya juga bisa dibandingkan.',
              'Go supports == on structs as long as every field type inside the struct is comparable.'
            ),
            'p1 := Point{X: 1, Y: 2}\np2 := Point{X: 1, Y: 2}\nfmt.Println(p1 == p2)'
          ),
        ],
      },
      {
        id: 'go_u9_l2',
        title: t('Method & Value Receiver', 'Methods & Value Receivers'),
        subtitle: t(
          'Menempelkan fungsi ke tipe struct dan memahami salinan pada value receiver.',
          'Attach functions to struct types and understand copying with value receivers.'
        ),
        questions: [
          qFill(
            'go_u9_l2_q1',
            t(
              'Lengkapi deklarasi method Area dengan value receiver r bertipe Rect.',
              'Complete the Area method declaration with a value receiver r of type Rect.'
            ),
            'func ',
            ' Area() int { return r.W * r.H }',
            ['(r Rect)', 'Rect(r)', '[r Rect]', 'r Rect'],
            '(r Rect)',
            t(
              'Receiver di Go ditulis di dalam tanda kurung tepat di antara kata kunci func dan nama method.',
              'A receiver in Go goes inside parentheses right between the func keyword and the method name.'
            ),
            t(
              'func (r Rect) Area() int menempelkan method Area pada tipe Rect sebagai value receiver.',
              'func (r Rect) Area() int attaches the Area method to type Rect with a value receiver.'
            ),
            t(
              'Jangan lupa membungkus nama dan tipe receiver dalam tanda kurung bulat (r Rect).',
              'Remember to wrap the receiver name and type in round parentheses like (r Rect).'
            )
          ),
          qBug(
            'go_u9_l2_q2',
            t(
              'Ketuk baris yang keliru saat mendeklarasikan method Greet pada struct User.',
              'Tap the line with the wrong syntax when declaring method Greet on struct User.'
            ),
            [
              'type User struct { Name string }',
              'func Greet(u User) string {',
              '  return "Hi " + u.Name',
              '}',
              'u := User{Name: "Tari"}; fmt.Println(u.Greet())',
            ],
            1,
            t(
              'Bandingkan fungsi biasa dengan method yang bisa dipanggil lewat u.Greet().',
              'Compare a standalone function with a method that can be called via u.Greet().'
            ),
            t(
              'Baris 2 mendeklarasikan fungsi biasa, bukan method. Seharusnya func (u User) Greet() string.',
              'Line 2 declares a plain function, not a method. It should be func (u User) Greet() string.'
            ),
            t(
              'Agar u.Greet() valid, (u User) harus ditempatkan sebelum nama Greet sebagai receiver.',
              'For u.Greet() to compile, (u User) must be placed before Greet as the receiver.'
            )
          ),
          qPredict(
            'go_u9_l2_q3',
            t(
              'Apa output kode ini ketika method Bump memakai value receiver?',
              'What does this code print when the Bump method uses a value receiver?'
            ),
            'type Counter struct { N int }\nfunc (c Counter) Bump() { c.N++ }\nc := Counter{N: 5}\nc.Bump()\nfmt.Println(c.N)',
            ['5', '6', '0', 'Compile error'],
            '5',
            t(
              'Value receiver menerima salinan struct, bukan alamat struct aslinya.',
              'A value receiver receives a copy of the struct, not the address of the original.'
            ),
            t(
              'c.N++ hanya menambah salinan lokal di dalam Bump, sehingga c.N asli tetap 5.',
              'c.N++ only increments the local copy inside Bump, leaving the original c.N at 5.'
            ),
            t(
              'Untuk mengubah c.N asli menjadi 6, method Bump harus memakai pointer receiver (c *Counter).',
              'To mutate the original c.N to 6, Bump would need a pointer receiver (c *Counter).'
            )
          ),
          qMatch(
            'go_u9_l2_q4',
            t(
              'Cocokkan istilah struct dan method Go dengan fungsinya.',
              'Match each Go struct and method term to its purpose.'
            ),
            [
              ['func (u User) Info()', 'Method dengan value receiver (salinan)', 'Method with a value receiver (copy)'],
              ['func (u *User) Reset()', 'Method dengan pointer receiver (mutasi)', 'Method with a pointer receiver (mutates)'],
              ['User{}', 'Struct literal bernilai zero untuk semua field', 'Struct literal with zero values for all fields'],
              ['u.Name', 'Akses field Name pada instance struct', 'Access the Name field on a struct instance'],
            ],
            t(
              'Perhatikan tanda bintang * untuk membedakan pointer receiver dari value receiver.',
              'Look for the * star to distinguish a pointer receiver from a value receiver.'
            ),
            t(
              'Receiver menentukan apakah method bekerja pada salinan nilai atau langsung pada alamat struct.',
              'The receiver determines whether a method operates on a copy or directly on the struct address.'
            ),
            t(
              'Cocokkan (u *User) dengan mutasi dan User{} dengan inisialisasi nilai zero.',
              'Pair (u *User) with mutation and User{} with zero-value initialization.'
            )
          ),
          qType(
            'go_u9_l2_q5',
            'go',
            t(
              'Ketik header method Full untuk value receiver u bertipe User yang mengembalikan string.',
              'Type the header for method Full on value receiver u of type User returning string.'
            ),
            ['func (u User) Full() string'],
            t(
              'Format method Go: func (nama Tipe) NamaMethod() TipeReturn.',
              'Go method format: func (name Type) MethodName() ReturnType.'
            ),
            t(
              'func (u User) Full() string mendefinisikan method baca-saja Full pada struct User.',
              'func (u User) Full() string defines a read-only Full method on struct User.'
            ),
            t(
              'Pastikan urutan token persis: func (u User) Full() string tanpa tanda kurawal.',
              'Ensure the exact token order: func (u User) Full() string without braces.'
            ),
            { placeholder: 'func (u ...) ...' }
          ),
        ],
      },
      {
        id: 'go_u9_l3',
        title: t('Pointer Receiver & Embedding', 'Pointer Receivers & Embedding'),
        subtitle: t(
          'Mengubah state struct lewat (u *User) dan menyusun tipe baru dengan embedding.',
          'Mutate struct state through (u *User) and compose new types with embedding.'
        ),
        questions: [
          qArrange(
            'go_u9_l3_q1',
            t(
              'Susun blok untuk mendeklarasikan method Rename dengan pointer receiver (u *User).',
              'Arrange the blocks to declare method Rename with pointer receiver (u *User).'
            ),
            ['func', '(u *User)', 'Rename(n string)', '{', 'u.Name = n', '}'],
            t(
              'Pointer receiver meletakkan tanda * di depan nama tipe struct di dalam tanda kurung.',
              'A pointer receiver places * in front of the struct type name inside parentheses.'
            ),
            t(
              'Dengan (u *User), pengubahan u.Name = n langsung memperbarui struct asli milik pemanggil.',
              'With (u *User), assigning u.Name = n directly updates the caller original struct.'
            ),
            t(
              'Letakkan func lalu (u *User) sebelum nama method Rename(n string).',
              'Place func then (u *User) before the method name Rename(n string).'
            )
          ),
          qBug(
            'go_u9_l3_q2',
            t(
              'Ketuk baris yang membuat method Add gagal menambah saldo Wallet asli.',
              'Tap the line that causes Add to fail to update the original Wallet balance.'
            ),
            [
              'type Wallet struct { Balance int }',
              'func (w Wallet) Add(amount int) {',
              '  w.Balance += amount',
              '}',
              'w := Wallet{Balance: 10}; w.Add(5)',
            ],
            1,
            t(
              'Periksa apakah receiver pada baris deklarasi method memakai nilai atau pointer.',
              'Check whether the receiver on the method declaration line uses a value or pointer.'
            ),
            t(
              'Baris 2 memakai value receiver (w Wallet). Ubah ke (w *Wallet) agar w.Balance asli bertambah.',
              'Line 2 uses a value receiver (w Wallet). Change it to (w *Wallet) to mutate the original.'
            ),
            t(
              'Tanpa tanda * pada receiver, w.Balance += amount hanya mengubah salinan sementara.',
              'Without * on the receiver, w.Balance += amount only updates a temporary copy.'
            )
          ),
          qMulti(
            'go_u9_l3_q3',
            t(
              'Pilih semua alasan tepat memakai pointer receiver (u *User) di Go.',
              'Select all valid reasons to use a pointer receiver (u *User) in Go.'
            ),
            [
              ['a', 'Method perlu mengubah field struct asli', 'The method needs to mutate original struct fields'],
              ['b', 'Menghindari penyalinan struct berukuran besar', 'Avoiding copying a large struct on every call'],
              ['c', 'Agar struct mendukung pewarisan kelas Java', 'To enable Java-style class inheritance'],
              ['d', 'Menjaga konsistensi jika method lain memakai pointer', 'Keeping consistency when other methods use pointers'],
            ],
            ['a', 'b', 'd'],
            t(
              'Go tidak mengenal pewarisan kelas; fokus pada mutasi, efisiensi memori, dan konsistensi.',
              'Go has no class inheritance; focus on mutation, memory efficiency, and consistency.'
            ),
            t(
              'Pointer receiver dipakai untuk mutasi state, efisiensi struct besar, dan konsistensi method set.',
              'Pointer receivers are used for state mutation, large struct efficiency, and method-set consistency.'
            ),
            t(
              'Go memakai komposisi (embedding), bukan pewarisan kelas, sehingga opsi pewarisan salah.',
              'Go uses composition (embedding) rather than class inheritance, so the inheritance option is false.'
            )
          ),
          qType(
            'go_u9_l3_q4',
            'go',
            t(
              'Ketik deklarasi struct Admin yang menyisipkan (embed) struct User dan punya field Level int.',
              'Type a struct Admin that embeds User and adds a Level int field.'
            ),
            [
              'type Admin struct { User; Level int }',
              'type Admin struct { User; Level int; }',
            ],
            t(
              'Embedding cukup menuliskan nama tipe struct (User) tanpa nama field di depannya.',
              'Embedding simply lists the struct type name (User) without a preceding field name.'
            ),
            t(
              'type Admin struct { User; Level int } mempromosikan seluruh field dan method milik User.',
              'type Admin struct { User; Level int } promotes all fields and methods of User onto Admin.'
            ),
            t(
              'Jangan tulis u User karena itu field biasa; tulis langsung User agar menjadi embedding.',
              'Do not write u User as a named field; write User directly to embed it.'
            ),
            { placeholder: 'type Admin struct { ... }' }
          ),
          qPredict(
            'go_u9_l3_q5',
            t(
              'Apa output kode berikut yang memakai struct embedding?',
              'What does this code print using struct embedding?'
            ),
            'type Base struct { ID int }\nfunc (b Base) Code() int { return b.ID * 2 }\ntype Item struct { Base; Name string }\nit := Item{Base: Base{ID: 7}, Name: "Pen"}\nfmt.Println(it.Code())',
            ['14', '7', '0', 'Compile error'],
            '14',
            t(
              'Method dari struct yang di-embed dipromosikan sehingga bisa dipanggil langsung lewat it.',
              'Methods from an embedded struct are promoted so they can be called directly on it.'
            ),
            t(
              'it.Code() memanggil Base.Code() dengan ID 7, menghasilkan 7 * 2 yaitu 14.',
              'it.Code() calls promoted Base.Code() with ID 7, returning 7 * 2 which is 14.'
            ),
            t(
              'Embedding mempromosikan method Code() ke Item tanpa perlu menulis it.Base.Code().',
              'Embedding promotes Code() onto Item so you do not have to write it.Base.Code().'
            )
          ),
        ],
      },
      {
        id: 'go_u9_l4',
        title: t('Ujian Unit: Struct & Method', 'Unit Checkpoint: Structs & Methods'),
        subtitle: t(
          'Uji penguasaan struct literal, receiver pointer vs value, dan komposisi embedding.',
          'Test your mastery of struct literals, pointer vs value receivers, and embedding.'
        ),
        questions: [
          qPredict(
            'go_u9_l4_q1',
            t(
              'Apa output kode saat pointer receiver dipanggil lewat nilai struct addressable?',
              'What does this code print when a pointer receiver is called on an addressable struct value?'
            ),
            'type Score struct { Val int }\nfunc (s *Score) Add(n int) { s.Val += n }\ns := Score{Val: 10}\ns.Add(5)\nfmt.Println(s.Val)',
            ['15', '10', '5', 'Compile error'],
            '15',
            t(
              'Go otomatis mengambil alamat (&s) ketika variabel struct memanggil pointer receiver.',
              'Go automatically takes the address (&s) when an addressable struct calls a pointer receiver.'
            ),
            t(
              's.Add(5) otomatis diterjemahkan Go menjadi (&s).Add(5), mengubah s.Val menjadi 15.',
              'Go automatically rewrites s.Add(5) as (&s).Add(5), updating s.Val to 15.'
            ),
            t(
              'Kamu tidak harus menulis (&s).Add(5) secara manual pada variabel addressable di Go.',
              'You do not have to write (&s).Add(5) manually on an addressable variable in Go.'
            )
          ),
          qBug(
            'go_u9_l4_q2',
            t(
              'Ketuk baris yang memicu error kompilasi saat menginisialisasi struct dengan embedding.',
              'Tap the line that causes a compile error when initializing an embedded struct.'
            ),
            [
              'type Person struct { Name string }',
              'type Staff struct { Person; Dept string }',
              's := Staff{Name: "Rina", Dept: "QA"}',
              'fmt.Println(s.Name, s.Dept)',
            ],
            2,
            t(
              'Field yang dipromosikan bisa diakses via s.Name, tetapi apakah bisa ditulis langsung di literal Staff?',
              'Promoted fields can be read via s.Name, but can they be named directly in a Staff literal?'
            ),
            t(
              'Baris 3 error karena struct literal tidak menerima promoted field langsung; harus Person: Person{Name: "Rina"}.',
              'Line 3 fails because composite literals cannot use promoted fields directly; use Person: Person{Name: "Rina"}.'
            ),
            t(
              'Akses s.Name valid setelah dibuat, namun inisialisasi literal wajib menyebut field embedded Person.',
              'Reading s.Name works after creation, but the composite literal must specify the embedded Person field.'
            )
          ),
          qMulti(
            'go_u9_l4_q3',
            t(
              'Pilih semua pernyataan yang benar mengenai struct dan embedding di Go.',
              'Select all true statements about structs and embedding in Go.'
            ),
            [
              ['a', 'Field struct yang tidak diisi mendapat zero value', 'Omitted struct fields receive their zero value'],
              ['b', 'Embedding mempromosikan field dan method ke struct luar', 'Embedding promotes fields and methods to the outer struct'],
              ['c', 'Value receiver mengubah struct asli milik pemanggil', 'A value receiver mutates the caller original struct'],
              ['d', 'Pointer receiver ditulis dengan sintaks (u *User)', 'A pointer receiver uses the syntax (u *User)'],
            ],
            ['a', 'b', 'd'],
            t(
              'Ingat bahwa value receiver hanya bekerja pada salinan, bukan nilai asli.',
              'Remember that a value receiver only operates on a copy, not the original value.'
            ),
            t(
              'Zero value, promosi lewat embedding, dan sintaks pointer receiver (u *User) semuanya benar.',
              'Zero values, promotion via embedding, and pointer receiver syntax (u *User) are all true.'
            ),
            t(
              'Hanya pointer receiver yang dapat mengubah struct asli milik pemanggil secara langsung.',
              'Only a pointer receiver can directly mutate the caller original struct.'
            )
          ),
          qMatch(
            'go_u9_l4_q4',
            t(
              'Pasangkan pola kode Go berikut dengan maknanya.',
              'Match each Go code pattern with its meaning.'
            ),
            [
              ['&User{Name: "Eko"}', 'Membuat pointer ke struct User baru', 'Creates a pointer to a new User struct'],
              ['type Dev struct { User }', 'Komposisi struct dengan embedding', 'Struct composition via embedding'],
              ['func (u *User) Save()', 'Method dengan pointer receiver', 'Method with a pointer receiver'],
              ['u1 == u2', 'Perbandingan nilai antar struct comparable', 'Value comparison of comparable structs'],
            ],
            t(
              'Tanda & menghasilkan alamat (pointer) ke struct literal yang baru dibuat.',
              'The & operator produces the address (pointer) of the newly created struct literal.'
            ),
            t(
              'Keempat pola ini adalah fondasi pemodelan data idiomatik tanpa kelas di Go.',
              'These four patterns form the foundation of idiomatic class-free data modeling in Go.'
            ),
            t(
              'Bedakan &User{...} untuk pointer literal dengan type Dev struct { User } untuk embedding.',
              'Distinguish &User{...} for a pointer literal from type Dev struct { User } for embedding.'
            )
          ),
          qType(
            'go_u9_l4_q5',
            'go',
            t(
              'Ketik baris untuk mengubah field Age menjadi 30 pada method dengan pointer receiver (u *User).',
              'Type the statement to set the Age field to 30 inside a pointer receiver method (u *User).'
            ),
            ['u.Age = 30'],
            t(
              'Di Go, akses field lewat pointer struct tetap memakai titik (u.Age), tanpa tanda panah.',
              'In Go, accessing a field through a struct pointer still uses a dot (u.Age), not an arrow.'
            ),
            t(
              'u.Age = 30 otomatis melakukan dereference (*u).Age = 30 pada pointer struct di Go.',
              'u.Age = 30 automatically dereferences (*u).Age = 30 on a struct pointer in Go.'
            ),
            t(
              'Go tidak memakai operator -> seperti C++; gunakan u.Age = 30.',
              'Go does not use the -> operator from C++; write u.Age = 30.'
            ),
            { placeholder: 'u.... = 30' }
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u10',
    title: t('Interface', 'Interfaces'),
    description: t(
      'Pahami implementasi interface implisit, empty interface any, type assertion, dan type switch.',
      'Master implicit interface satisfaction, the empty interface any, type assertions, and type switches.'
    ),
    cheatTitle: t('Ringkasan Go Unit 10: Interface', 'Go Unit 10 Cheat Sheet: Interfaces'),
    rules: [
      {
        title: t('Deklarasi Interface', 'Interface Declaration'),
        description: t(
          'Interface mendefinisikan kumpulan signature method yang dipenuhi tipe secara implisit.',
          'An interface declares a set of method signatures satisfied implicitly by any matching type.'
        ),
        syntax: 'type Speaker interface { Speak() string }',
      },
      {
        title: t('Empty Interface (any)', 'Empty Interface (any)'),
        description: t(
          'Kata kunci any adalah alias interface{} yang dapat menampung nilai dari tipe apa pun.',
          'The any keyword is an alias for interface{} that can hold a value of any Go type.'
        ),
        syntax: 'var box any = "Bitloop"',
      },
      {
        title: t('Type Assertion Aman', 'Safe Type Assertion'),
        description: t(
          'Gunakan bentuk comma-ok v, ok := x.(T) untuk mengecek tipe konkret tanpa memicu panic.',
          'Use the comma-ok form v, ok := x.(T) to inspect the concrete type safely without panicking.'
        ),
        syntax: 's, ok := box.(string)',
      },
      {
        title: t('Type Switch', 'Type Switch'),
        description: t(
          'Gunakan switch v := x.(type) untuk bercabang berdasarkan tipe dinamis milik nilai interface.',
          'Use switch v := x.(type) to branch based on the dynamic type held inside an interface value.'
        ),
        syntax: 'switch v := x.(type) { case int: fmt.Println(v) }',
      },
    ],
    exampleTitle: t('Contoh Interface & Type Switch', 'Interface & Type Switch Example'),
    exampleCode: [
      'type Speaker interface { Speak() string }',
      'type Dog struct{}',
      'func (Dog) Speak() string { return "Woof" }',
      'var s Speaker = Dog{}',
      'var x any = s.Speak()',
      'if txt, ok := x.(string); ok { fmt.Println(txt) }',
    ].join('\n'),
    lessons: [
      {
        id: 'go_u10_l1',
        title: t('Kontrak & Implementasi Implisit', 'Contracts & Implicit Satisfaction'),
        subtitle: t(
          'Tipe memenuhi interface secara otomatis cukup dengan memiliki method yang cocok.',
          'Types satisfy interfaces automatically simply by implementing the matching methods.'
        ),
        questions: [
          qArrange(
            'go_u10_l1_q1',
            t(
              'Susun blok untuk mendefinisikan interface Runner dengan method Run() string.',
              'Arrange the blocks to define a Runner interface with method Run() string.'
            ),
            ['type', 'Runner', 'interface', '{', 'Run() string', '}'],
            t(
              'Struktur deklarasi interface mirip struct: type Nama interface { daftar method }.',
              'An interface declaration mirrors struct: type Name interface { method list }.'
            ),
            t(
              'type Runner interface { Run() string } mewajibkan satu method Run() yang mengembalikan string.',
              'type Runner interface { Run() string } requires a single Run() method returning string.'
            ),
            t(
              'Urutan yang benar adalah type, Runner, interface, lalu signature method di dalam kurawal.',
              'The right order is type, Runner, interface, then the method signature inside braces.'
            )
          ),
          qBool(
            'go_u10_l1_q2',
            t(
              'Evaluasi pernyataan mengenai cara struct memenuhi interface di Go.',
              'Evaluate this statement about how structs satisfy interfaces in Go.'
            ),
            t(
              'Di Go, struct harus menulis kata kunci implements agar bisa memenuhi sebuah interface.',
              'In Go, a struct must write the implements keyword in order to satisfy an interface.'
            ),
            false,
            t(
              'Ingat filosofi Go tentang kepuasan interface: eksplisit seperti Java atau implisit?',
              'Recall Go design for interface satisfaction: explicit like Java or implicit?'
            ),
            t(
              'Salah! Go tidak punya kata kunci implements; tipe otomatis memenuhi interface jika method-nya cocok.',
              'False! Go has no implements keyword; any type with matching methods satisfies the interface automatically.'
            ),
            t(
              'Implementasi interface di Go bersifat implisit (structural typing), tanpa deklarasi implements.',
              'Interface satisfaction in Go is implicit (structural), requiring no implements clause.'
            )
          ),
          qPredict(
            'go_u10_l1_q3',
            t(
              'Apa output kode berikut yang memakai interface Greeter secara polimorfik?',
              'What does this code print using the Greeter interface polymorphically?'
            ),
            'type Greeter interface { Hi() string }\ntype Bot struct{}\nfunc (Bot) Hi() string { return "Halo" }\nvar g Greeter = Bot{}\nfmt.Println(g.Hi())',
            ['Halo', 'Bot', 'nil', 'Compile error'],
            'Halo',
            t(
              'Bot punya method Hi() string sehingga otomatis memenuhi interface Greeter.',
              'Bot has a Hi() string method so it automatically satisfies the Greeter interface.'
            ),
            t(
              'Variabel g bertipe Greeter memegang nilai Bot{} dan memanggil Bot.Hi() yang mencetak Halo.',
              'Variable g of type Greeter holds Bot{} and invokes Bot.Hi(), printing Halo.'
            ),
            t(
              'Tidak ada error kompilasi karena implementasi interface di Go terjadi secara implisit.',
              'There is no compile error because interface satisfaction in Go happens implicitly.'
            )
          ),
          qFill(
            'go_u10_l1_q4',
            t(
              'Lengkapi parameter fungsi agar menerima tipe apa pun yang memenuhi interface Shape.',
              'Complete the function parameter so it accepts any type satisfying the Shape interface.'
            ),
            'func PrintArea(s ',
            ') { fmt.Println(s.Area()) }',
            ['Shape', '*Shape', 'struct', 'implements Shape'],
            'Shape',
            t(
              'Interface di Go hampir selalu dilewatkan sebagai nilai tipe interface, bukan pointer ke interface.',
              'Interfaces in Go are almost always passed by interface value, not as a pointer to an interface.'
            ),
            t(
              'Parameter s Shape dapat menerima Rect, Circle, atau tipe lain yang punya method Area().',
              'Parameter s Shape accepts Rect, Circle, or any other type with an Area() method.'
            ),
            t(
              'Hindari *Shape sebagai parameter; gunakan tipe interface Shape secara langsung.',
              'Avoid *Shape as a parameter; use the interface type Shape directly.'
            )
          ),
          qType(
            'go_u10_l1_q5',
            'go',
            t(
              'Ketik deklarasi interface Closer dengan satu method Close() error.',
              'Type the declaration of interface Closer with a single Close() error method.'
            ),
            ['type Closer interface { Close() error }'],
            t(
              'Tulis type Closer interface { ... } dengan signature Close() error di dalamnya.',
              'Write type Closer interface { ... } with the Close() error signature inside.'
            ),
            t(
              'type Closer interface { Close() error } adalah pola interface kecil khas standard library Go.',
              'type Closer interface { Close() error } mirrors the small single-method interfaces in Go stdlib.'
            ),
            t(
              'Periksa huruf kapital pada Closer dan Close, serta tipe kembalian error.',
              'Check the capitalization of Closer and Close, plus the error return type.'
            ),
            { placeholder: 'type Closer interface { ... }' }
          ),
        ],
      },
      {
        id: 'go_u10_l2',
        title: t('Empty Interface any', 'The Empty Interface any'),
        subtitle: t(
          'Menyimpan nilai dari berbagai tipe dengan any (alias interface{}) dan batasannya.',
          'Hold values of any type with any (alias for interface{}) and understand its trade-offs.'
        ),
        questions: [
          qFill(
            'go_u10_l2_q1',
            t(
              'Lengkapi deklarasi slice yang dapat menampung campuran int, string, dan bool.',
              'Complete the slice declaration that can hold a mix of int, string, and bool.'
            ),
            'items := []',
            '{1, "go", true}',
            ['any', 'var', 'object', 'void'],
            'any',
            t(
              'Sejak Go 1.18, alias bawaan untuk empty interface interface{} adalah any.',
              'Since Go 1.18, the built-in alias for the empty interface interface{} is any.'
            ),
            t(
              '[]any adalah slice berisi empty interface sehingga bisa menampung nilai bertipe apa saja.',
              '[]any is a slice of empty interfaces capable of storing values of any type.'
            ),
            t(
              'Go tidak memakai object atau void; gunakan any (atau interface{}) untuk tipe bebas.',
              'Go does not use object or void; use any (or interface{}) for an unconstrained type.'
            )
          ),
          qBug(
            'go_u10_l2_q2',
            t(
              'Ketuk baris yang gagal dikompilasi karena nilai bertipe any tidak bisa langsung dijumlahkan.',
              'Tap the line that fails to compile because an any value cannot be added directly.'
            ),
            [
              'var x any = 10',
              'var y any = 5',
              'sum := x + y',
              'fmt.Println(sum)',
            ],
            2,
            t(
              'Compiler Go perlu tahu tipe konkret sebelum mengizinkan operator aritmetika +.',
              'The Go compiler must know the concrete type before allowing the + arithmetic operator.'
            ),
            t(
              'Baris 3 gagal karena operator + tidak didefinisikan untuk tipe any; perlu type assertion ke int dulu.',
              'Line 3 fails because + is not defined on any; you must assert the values to int first.'
            ),
            t(
              'Meskipun berisi angka 10 dan 5, tipe statis x dan y adalah any sehingga x + y ditolak compiler.',
              'Even though x and y hold 10 and 5, their static type is any, so x + y fails at compile time.'
            )
          ),
          qPredict(
            'go_u10_l2_q3',
            t(
              'Apa output kode berikut ketika nilai any diganti dari int ke string?',
              'What does this code print when an any variable is reassigned from int to string?'
            ),
            'var v any = 42\nv = "Go"\nfmt.Printf("%T %v", v, v)',
            ['string Go', 'int 42', 'any Go', 'Compile error'],
            'string Go',
            t(
              'Format %T mencetak tipe dinamis (konkret) yang saat ini tersimpan di dalam variabel interface.',
              'The %T verb prints the dynamic (concrete) type currently stored inside the interface value.'
            ),
            t(
              'Setelah v = "Go", tipe dinamis v adalah string dan nilainya Go, sehingga tampil string Go.',
              'After v = "Go", the dynamic type of v is string and its value is Go, printing string Go.'
            ),
            t(
              '%T selalu menampilkan tipe konkret aktif di runtime (string), bukan kata any.',
              '%T always displays the active runtime concrete type (string), not the alias any.'
            )
          ),
          qMatch(
            'go_u10_l2_q4',
            t(
              'Cocokkan konsep interface Go berikut dengan penjelasannya.',
              'Match each Go interface concept to its explanation.'
            ),
            [
              ['any', 'Alias bawaan untuk interface{}', 'Built-in alias for interface{}'],
              ['interface{}', 'Interface tanpa method, dipenuhi semua tipe', 'Zero-method interface satisfied by all types'],
              ['var s Speaker', 'Nilai zero interface adalah nil', 'Zero value of an interface is nil'],
              ['%T', 'Verb fmt untuk mencetak tipe konkret nilai', 'fmt verb to print the concrete type of a value'],
            ],
            t(
              'Hubungkan interface kosong tanpa method dengan alias modernnya any.',
              'Connect the empty interface with zero methods to its modern alias any.'
            ),
            t(
              'Memahami any, zero value nil, dan %T memudahkan debugging nilai interface di Go.',
              'Understanding any, the nil zero value, and %T makes inspecting interface values easy.'
            ),
            t(
              'Ingat bahwa interface yang belum diisi nilai konkret selalu bernilai nil.',
              'Remember that an uninitialized interface variable always has the zero value nil.'
            )
          ),
          qType(
            'go_u10_l2_q5',
            'go',
            t(
              'Ketik deklarasi variabel payload bertipe any yang langsung diisi nilai 100.',
              'Type a variable declaration payload of type any initialized to 100.'
            ),
            ['var payload any = 100', 'var payload interface{} = 100'],
            t(
              'Gunakan var namaTipe = nilai agar tipe statisnya any, bukan int.',
              'Use var name type = value so its static type is any rather than int.'
            ),
            t(
              'var payload any = 100 menetapkan tipe statis any dengan nilai konkret int 100.',
              'var payload any = 100 sets the static type to any while holding concrete int value 100.'
            ),
            t(
              'Jika memakai payload := 100, tipenya menjadi int; tulis var payload any = 100.',
              'Using payload := 100 infers int; write var payload any = 100 explicitly.'
            ),
            { placeholder: 'var payload ... = 100' }
          ),
        ],
      },
      {
        id: 'go_u10_l3',
        title: t('Type Assertion & Type Switch', 'Type Assertions & Type Switches'),
        subtitle: t(
          'Mengekstrak tipe konkret dengan comma-ok dan memeriksa banyak tipe dengan type switch.',
          'Extract concrete types safely with comma-ok and branch over multiple types with type switch.'
        ),
        questions: [
          qArrange(
            'go_u10_l3_q1',
            t(
              'Susun blok untuk melakukan type assertion aman dari x ke string dengan comma-ok.',
              'Arrange the blocks for a safe comma-ok type assertion from x to string.'
            ),
            ['v, ok', ':=', 'x', '.(string)'],
            t(
              'Type assertion aman menerima dua variabel di kiri (v, ok) dan sintaks .(Tipe) di kanan.',
              'A safe type assertion binds two variables on the left (v, ok) and uses .(Type) on the right.'
            ),
            t(
              'v, ok := x.(string) mengisi ok = true jika x memang string, dan tidak panic jika gagal.',
              'v, ok := x.(string) sets ok = true when x holds a string and never panics on mismatch.'
            ),
            t(
              'Susun mulai dari v, ok, operator :=, variabel interface x, lalu .(string).',
              'Order from v, ok, the := operator, interface variable x, then .(string).'
            )
          ),
          qBug(
            'go_u10_l3_q2',
            t(
              'Ketuk baris yang akan memicu panic saat runtime karena type assertion gagal tanpa comma-ok.',
              'Tap the line that triggers a runtime panic due to an unchecked type assertion.'
            ),
            [
              'var x any = 99',
              'n, ok := x.(int)',
              's := x.(string)',
              'fmt.Println(n, ok, s)',
            ],
            2,
            t(
              'Perhatikan baris mana yang mengekstrak tipe salah tanpa variabel boolean ok.',
              'Spot which line asserts the wrong type without capturing the ok boolean.'
            ),
            t(
              'Baris 3 memaksa x (yang berisi int) menjadi string tanpa comma-ok, sehingga memicu panic.',
              'Line 3 asserts x (which holds an int) as string without comma-ok, causing a runtime panic.'
            ),
            t(
              'Gunakan s, ok := x.(string) agar kegagalan assertion menghasilkan ok = false, bukan panic.',
              'Use s, ok := x.(string) so a failed assertion returns ok = false instead of panicking.'
            )
          ),
          qMulti(
            'go_u10_l3_q3',
            t(
              'Pilih semua pernyataan yang benar mengenai type assertion dan type switch di Go.',
              'Select all true statements about type assertions and type switches in Go.'
            ),
            [
              ['a', 'v, ok := x.(int) tidak panic jika x bukan int', 'v, ok := x.(int) does not panic when x is not an int'],
              ['b', 'switch v := x.(type) hanya boleh dipakai di dalam switch', 'switch v := x.(type) is only valid inside a switch'],
              ['c', 'x.(type) bisa dipakai di luar blok switch sebagai ekspresi biasa', 'x.(type) can be used outside switch as a regular expression'],
              ['d', 'Dalam case string, variabel v sudah bertipe string', 'Inside case string, variable v already has type string'],
            ],
            ['a', 'b', 'd'],
            t(
              'Kata kunci .(type) adalah sintaks khusus milik pernyataan type switch.',
              'The .(type) syntax is exclusive to type switch statements in Go.'
            ),
            t(
              'Comma-ok aman dari panic, .(type) khusus di switch, dan tiap case memberi tipe konkret pada v.',
              'Comma-ok prevents panics, .(type) is switch-only, and each case binds v to its concrete type.'
            ),
            t(
              'Memakai x.(type) di luar switch akan langsung ditolak oleh compiler Go.',
              'Using x.(type) outside a switch statement is rejected by the Go compiler.'
            )
          ),
          qType(
            'go_u10_l3_q4',
            'go',
            t(
              'Ketik header type switch yang memeriksa tipe dinamis variabel x dan menyimpannya ke v.',
              'Type the type switch header that inspects the dynamic type of x and binds it to v.'
            ),
            ['switch v := x.(type)'],
            t(
              'Gunakan switch diikuti short declaration v := x.(type).',
              'Use switch followed by the short declaration v := x.(type).'
            ),
            t(
              'switch v := x.(type) memungkinkan setiap cabang case memakai v dengan tipe konkretnya.',
              'switch v := x.(type) lets each case branch use v with its matched concrete type.'
            ),
            t(
              'Pastikan memakai titik sebelum (type): switch v := x.(type).',
              'Make sure to include the dot before (type): switch v := x.(type).'
            ),
            { placeholder: 'switch v := ...' }
          ),
          qPredict(
            'go_u10_l3_q5',
            t(
              'Apa output fungsi describe saat dipanggil dengan nilai true?',
              'What does describe print when called with true?'
            ),
            'func describe(x any) {\n  switch v := x.(type) {\n  case int: fmt.Println("int", v)\n  case string: fmt.Println("str", v)\n  default: fmt.Println("other", v)\n  }\n}\ndescribe(true)',
            ['other true', 'str true', 'int 1', 'Compile error'],
            'other true',
            t(
              'Tipe true adalah bool; cek apakah ada cabang case bool pada switch di atas.',
              'The type of true is bool; check whether a case bool branch exists above.'
            ),
            t(
              'Karena tidak ada case bool, eksekusi masuk ke default dan mencetak other true.',
              'Since there is no case bool, execution falls into default and prints other true.'
            ),
            t(
              'Cabang default menangkap semua tipe yang tidak disebut pada case sebelumnya.',
              'The default branch handles any dynamic type not matched by earlier cases.'
            )
          ),
        ],
      },
      {
        id: 'go_u10_l4',
        title: t('Ujian Unit: Interface', 'Unit Checkpoint: Interfaces'),
        subtitle: t(
          'Evaluasi kepuasan interface implisit, pointer vs value receiver, any, dan type switch.',
          'Evaluate implicit satisfaction, pointer vs value method sets, any, and type switches.'
        ),
        questions: [
          qBug(
            'go_u10_l4_q1',
            t(
              'Ketuk baris yang gagal dikompilasi karena method Set punya pointer receiver (*Box).',
              'Tap the line that fails to compile because Set has a pointer receiver (*Box).'
            ),
            [
              'type Setter interface { Set(v int) }',
              'type Box struct { V int }',
              'func (b *Box) Set(v int) { b.V = v }',
              'var s Setter = Box{}',
            ],
            3,
            t(
              'Jika method didefinisikan pada *Box, apakah nilai non-pointer Box{} memenuhi interface Setter?',
              'If a method is defined on *Box, does a non-pointer Box{} satisfy the Setter interface?'
            ),
            t(
              'Baris 4 gagal karena hanya *Box (bukan Box) yang memiliki method Set; gunakan &Box{}.',
              'Line 4 fails because only *Box (not Box) has the Set method; pass &Box{} instead.'
            ),
            t(
              'Method set milik nilai T tidak menyertakan method dengan pointer receiver *T.',
              'The method set of a value T does not include methods with a pointer receiver *T.'
            )
          ),
          qPredict(
            'go_u10_l4_q2',
            t(
              'Apa output kode berikut ketika type assertion gagal memakai pola comma-ok?',
              'What does this code print when a comma-ok type assertion does not match?'
            ),
            'var data any = 123\ns, ok := data.(string)\nfmt.Println(ok, len(s))',
            ['false 0', 'true 3', 'false nil', 'Runtime panic'],
            'false 0',
            t(
              'Saat assertion comma-ok gagal, ok menjadi false dan s mendapat zero value string.',
              'When a comma-ok assertion fails, ok is false and s gets the zero value of string.'
            ),
            t(
              'Zero value string adalah "" dengan panjang 0, sehingga tercetak false 0 tanpa panic.',
              'The zero value of string is "" with length 0, printing false 0 with no panic.'
            ),
            t(
              'Pola comma-ok selalu aman dan mengembalikan zero value tipe target saat gagal.',
              'The comma-ok form is always panic-free and yields the target type zero value on failure.'
            )
          ),
          qMulti(
            'go_u10_l4_q3',
            t(
              'Pilih semua hal yang benar tentang desain interface idiomatik di Go.',
              'Select all true statements about idiomatic interface design in Go.'
            ),
            [
              ['a', 'Interface kecil (1-2 method) lebih mudah dipenuhi banyak tipe', 'Small interfaces (1-2 methods) are easier for many types to satisfy'],
              ['b', 'Interface biasanya didefinisikan di sisi pemakai (consumer)', 'Interfaces are typically defined on the consumer side'],
              ['c', 'Satu tipe hanya boleh memenuhi maksimal satu interface', 'A single type can satisfy at most one interface'],
              ['d', 'any setara dengan interface{} tanpa perbedaan perilaku', 'any is an alias for interface{} with identical behavior'],
            ],
            ['a', 'b', 'd'],
            t(
              'Pikirkan apakah satu struct bisa punya method Read dan Close sekaligus.',
              'Think about whether one struct can implement both Read and Close methods at once.'
            ),
            t(
              'Interface kecil, consumer-side, dan alias any adalah praktik terbaik Go; satu tipe bisa memenuhi banyak interface.',
              'Small consumer-side interfaces and the any alias are Go best practices; one type can satisfy many interfaces.'
            ),
            t(
              'Satu tipe dapat memenuhi tak terbatas interface selama semua method yang diminta tersedia.',
              'A single type can satisfy any number of interfaces as long as it has the required methods.'
            )
          ),
          qMatch(
            'go_u10_l4_q4',
            t(
              'Cocokkan ekspresi interface Go berikut dengan hasilnya.',
              'Match each Go interface expression to its behavior.'
            ),
            [
              ['v := x.(string)', 'Bisa panic jika tipe konkret bukan string', 'May panic if concrete type is not string'],
              ['v, ok := x.(string)', 'Assertion aman dengan status boolean ok', 'Safe assertion with boolean ok status'],
              ['switch v := x.(type)', 'Percabangan menurut tipe konkret nilai', 'Branch according to dynamic concrete type'],
              ['var s Shape = &Rect{}', 'Menyimpan pointer struct dalam interface', 'Stores a struct pointer inside an interface'],
            ],
            t(
              'Perhatikan keberadaan variabel ok untuk membedakan assertion aman dan yang berisiko panic.',
              'Check for the ok variable to separate safe assertions from ones that can panic.'
            ),
            t(
              'Menguasai keempat bentuk ini membuat kamu aman saat bekerja dengan nilai polimorfik di Go.',
              'Mastering these four forms keeps you safe when working with polymorphic values in Go.'
            ),
            t(
              'Assertion satu nilai x.(string) berisiko panic, sedangkan v, ok := x.(string) selalu aman.',
              'Single-value x.(string) can panic, while v, ok := x.(string) is always safe.'
            )
          ),
          qType(
            'go_u10_l4_q5',
            'go',
            t(
              'Ketik pernyataan type assertion aman untuk mengekstrak int dari variabel x ke n dan ok.',
              'Type a safe type assertion extracting an int from x into n and ok.'
            ),
            ['n, ok := x.(int)'],
            t(
              'Pola comma-ok: n, ok := variabel.(Tipe).',
              'Comma-ok pattern: n, ok := variable.(Type).'
            ),
            t(
              'n, ok := x.(int) mengecek apakah x berisi int dan mengembalikan hasilnya secara aman.',
              'n, ok := x.(int) safely checks whether x holds an int and returns both value and status.'
            ),
            t(
              'Pastikan memakai titik sebelum (int) dan operator := di n, ok := x.(int).',
              'Ensure the dot before (int) and := operator in n, ok := x.(int).'
            ),
            { placeholder: 'n, ok := ...' }
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u11',
    title: t('Error Handling (error)', 'Error Handling (error)'),
    description: t(
      'Tangani kegagalan secara eksplisit dengan error, errors.New, fmt.Errorf %w, errors.Is/As, dan custom error.',
      'Handle failures explicitly with error, errors.New, fmt.Errorf %w, errors.Is/As, and custom error types.'
    ),
    cheatTitle: t('Ringkasan Go Unit 11: Error Handling', 'Go Unit 11 Cheat Sheet: Error Handling'),
    rules: [
      {
        title: t('Pola if err != nil', 'Idiomatic if err != nil'),
        description: t(
          'Fungsi Go mengembalikan error sebagai nilai terakhir; periksa err != nil segera setelah pemanggilan.',
          'Go functions return error as the last value; check err != nil right after the call.'
        ),
        syntax: 'if err != nil { return err }',
      },
      {
        title: t('Membuat & Membungkus Error', 'Creating & Wrapping Errors'),
        description: t(
          'Buat error sederhana dengan errors.New atau bungkus error lama memakai fmt.Errorf dengan verb %w.',
          'Create simple errors with errors.New or wrap an existing error using fmt.Errorf with %w.'
        ),
        syntax: 'return fmt.Errorf("load user: %w", err)',
      },
      {
        title: t('Memeriksa dengan errors.Is', 'Checking with errors.Is'),
        description: t(
          'Gunakan errors.Is untuk mengecek apakah sentinel error ada di dalam rantai error yang dibungkus.',
          'Use errors.Is to check whether a sentinel error matches anywhere in a wrapped error chain.'
        ),
        syntax: 'if errors.Is(err, ErrNotFound) {}',
      },
      {
        title: t('Custom Error Type', 'Custom Error Type'),
        description: t(
          'Tipe apa pun yang mengimplementasikan method Error() string otomatis memenuhi interface error.',
          'Any type implementing the Error() string method automatically satisfies the error interface.'
        ),
        syntax: 'func (e AppErr) Error() string { return e.Msg }',
      },
    ],
    exampleTitle: t('Contoh Wrapping & errors.Is', 'Error Wrapping & errors.Is Example'),
    exampleCode: [
      'var ErrEmpty = errors.New("empty name")',
      'func check(s string) error {',
      '  if s == "" {',
      '    return fmt.Errorf("user: %w", ErrEmpty)',
      '  }',
      '  return nil',
      '}',
      'fmt.Println(errors.Is(check(""), ErrEmpty))',
    ].join('\n'),
    lessons: [
      {
        id: 'go_u11_l1',
        title: t('Pola Idiomatik if err != nil', 'Idiomatic if err != nil'),
        subtitle: t(
          'Mengembalikan error sebagai nilai terakhir dan memeriksa kegagalan tanpa try-catch.',
          'Return error as the final value and inspect failures explicitly without try-catch.'
        ),
        questions: [
          qArrange(
            'go_u11_l1_q1',
            t(
              'Susun blok untuk memeriksa error lalu segera mengembalikannya jika tidak nil.',
              'Arrange the blocks to check an error and return it immediately if non-nil.'
            ),
            ['if', 'err != nil', '{', 'return', 'err', '}'],
            t(
              'Pola standar Go adalah if err != nil { return err } tanpa tanda kurung kondisi.',
              'The standard Go pattern is if err != nil { return err } with no condition parentheses.'
            ),
            t(
              'if err != nil { return err } langsung meneruskan error ke pemanggil agar alur utama tetap lurus.',
              'if err != nil { return err } returns early so the happy path stays unindented.'
            ),
            t(
              'Periksa bahwa kondisi memakai err != nil sebelum blok kurawal return err.',
              'Verify the condition uses err != nil before the return err brace block.'
            )
          ),
          qFill(
            'go_u11_l1_q2',
            t(
              'Lengkapi return statement saat fungsi pembagian berhasil tanpa error.',
              'Complete the return statement when the division function succeeds with no error.'
            ),
            'return a / b, ',
            '',
            ['nil', 'false', '0', '""'],
            'nil',
            t(
              'Di Go, tidak adanya error selalu direpresentasikan dengan nilai zero interface yaitu nil.',
              'In Go, the absence of an error is always represented by the interface zero value nil.'
            ),
            t(
              'return a / b, nil mengembalikan hasil pembagian beserta nil yang menandakan tidak ada error.',
              'return a / b, nil returns the quotient along with nil to signal success.'
            ),
            t(
              'Tipe error adalah interface sehingga nilai kosongnya adalah nil, bukan false atau string kosong.',
              'The error type is an interface whose empty value is nil, not false or an empty string.'
            )
          ),
          qPredict(
            'go_u11_l1_q3',
            t(
              'Apa output kode berikut ketika fungsi divide dipanggil dengan pembagi nol?',
              'What does this code print when divide is called with a zero divisor?'
            ),
            'func divide(a, b int) (int, error) {\n  if b == 0 { return 0, errors.New("div0") }\n  return a / b, nil\n}\n_, err := divide(10, 0)\nfmt.Println(err)',
            ['div0', '0', 'nil', 'Compile error'],
            'div0',
            t(
              'Saat b == 0, fungsi mengembalikan error dengan pesan "div0" dan fmt.Println memanggil Error().',
              'When b == 0, the function returns an error holding "div0" and fmt.Println calls Error().'
            ),
            t(
              'fmt.Println otomatis memanggil err.Error() sehingga menampilkan teks pesan error yaitu div0.',
              'fmt.Println automatically calls err.Error(), printing the error message div0.'
            ),
            t(
              'Nilai 0 diabaikan oleh blank identifier _, sedangkan err berisi error "div0".',
              'The 0 result is discarded by _, while err holds the "div0" error.'
            )
          ),
          qType(
            'go_u11_l1_q4',
            'go',
            t(
              'Ketik signature interface bawaan error di Go (cukup satu method di dalam interface).',
              'Type the built-in Go error interface definition (its single method inside interface).'
            ),
            ['type error interface { Error() string }'],
            t(
              'Interface error bawaan Go hanya memiliki satu method bernama Error() yang mengembalikan string.',
              'Go built-in error interface has only one method named Error() returning string.'
            ),
            t(
              'type error interface { Error() string } adalah seluruh definisi tipe error di Go.',
              'type error interface { Error() string } is the complete definition of Go error type.'
            ),
            t(
              'Perhatikan huruf kecil pada error (nama tipe) dan huruf kapital pada Error() (nama method).',
              'Note lowercase error (type name) and uppercase Error() (method name).'
            ),
            { placeholder: 'type error interface { ... }' }
          ),
          qBool(
            'go_u11_l1_q5',
            t(
              'Evaluasi pernyataan tentang mekanisme penanganan error di Go.',
              'Evaluate this statement about error handling in Go.'
            ),
            t(
              'Di Go, error adalah nilai biasa yang dikembalikan fungsi, bukan exception yang dilempar try-catch.',
              'In Go, errors are ordinary values returned by functions rather than exceptions thrown into try-catch.'
            ),
            true,
            t(
              'Ingat bagaimana Go memperlakukan error pada signature fungsi seperti (int, error).',
              'Recall how Go treats errors in function signatures like (int, error).'
            ),
            t(
              'Benar! Go tidak memiliki try-catch; error dikembalikan sebagai nilai agar alur kegagalan eksplisit.',
              'True! Go has no try-catch; returning error values keeps failure paths explicit and readable.'
            ),
            t(
              'Memperlakukan error sebagai nilai membuat kamu bisa menyimpan, membungkus, dan mengujinya seperti data biasa.',
              'Treating errors as values lets you store, wrap, and inspect them just like regular data.'
            )
          ),
        ],
      },
      {
        id: 'go_u11_l2',
        title: t('errors.New & fmt.Errorf %w', 'errors.New & fmt.Errorf %w'),
        subtitle: t(
          'Membuat sentinel error dengan errors.New dan membungkus konteks error memakai %w.',
          'Create sentinel errors with errors.New and wrap error context using %w.'
        ),
        questions: [
          qFill(
            'go_u11_l2_q1',
            t(
              'Lengkapi format verb pada fmt.Errorf agar error asli tetap terbawa (wrapped).',
              'Complete the format verb in fmt.Errorf so the original error stays wrapped.'
            ),
            'return fmt.Errorf("read config: ',
            '", err)',
            ['%w', '%s', '%v', '%d'],
            '%w',
            t(
              'Verb khusus untuk wrap error di fmt.Errorf berasal dari huruf awal kata wrap.',
              'The special verb for wrapping an error in fmt.Errorf starts with the letter w for wrap.'
            ),
            t(
              '%w membungkus err asli sehingga errors.Is dan errors.As masih bisa menelusurinya.',
              '%w wraps the original err so errors.Is and errors.As can still unwrap and match it.'
            ),
            t(
              '%v atau %s hanya memformat teks pesan tanpa menyimpan rantai error aslinya.',
              '%v or %s only formats the text string without preserving the underlying error chain.'
            )
          ),
          qBug(
            'go_u11_l2_q2',
            t(
              'Ketuk baris yang membuat errors.Is(err, ErrAuth) mengembalikan false.',
              'Tap the line that causes errors.Is(err, ErrAuth) to return false.'
            ),
            [
              'var ErrAuth = errors.New("unauthorized")',
              'func fetch() error {',
              '  return fmt.Errorf("api failed: %v", ErrAuth)',
              '}',
              'fmt.Println(errors.Is(fetch(), ErrAuth))',
            ],
            2,
            t(
              'Cek format verb yang dipakai pada fmt.Errorf di dalam fungsi fetch.',
              'Inspect the format verb used in fmt.Errorf inside the fetch function.'
            ),
            t(
              'Baris 3 memakai %v yang memutus rantai error. Ganti %v menjadi %w agar errors.Is cocok.',
              'Line 3 uses %v which breaks the error chain. Change %v to %w so errors.Is matches.'
            ),
            t(
              'Hanya verb %w di fmt.Errorf yang membuat error pembungkus mengimplementasikan Unwrap().',
              'Only the %w verb in fmt.Errorf creates a wrapper error that supports Unwrap().'
            )
          ),
          qPredict(
            'go_u11_l2_q3',
            t(
              'Apa output kode berikut ketika ErrDB dibungkus memakai %w?',
              'What does this code print when ErrDB is wrapped using %w?'
            ),
            'var ErrDB = errors.New("db down")\nerr := fmt.Errorf("save: %w", ErrDB)\nfmt.Println(err.Error())',
            ['save: db down', 'db down', 'save: %w', 'Compile error'],
            'save: db down',
            t(
              'fmt.Errorf menyambungkan teks konteks dengan pesan Error() milik error yang dibungkus.',
              'fmt.Errorf combines the context message with the Error() string of the wrapped error.'
            ),
            t(
              'err.Error() menggabungkan konteks "save: " dengan "db down", menghasilkan save: db down.',
              'err.Error() joins the context "save: " with "db down", producing save: db down.'
            ),
            t(
              '%w tetap mencetak teks error asli sekaligus menjaga referensinya untuk errors.Is.',
              '%w prints the inner error text while also retaining its reference for errors.Is.'
            )
          ),
          qMatch(
            'go_u11_l2_q4',
            t(
              'Pasangkan fungsi paket errors dan fmt berikut dengan perannya.',
              'Match each errors and fmt helper with its role.'
            ),
            [
              ['errors.New("msg")', 'Membuat nilai error baru dari teks tetap', 'Creates a new error from a static string'],
              ['fmt.Errorf("ctx: %w", err)', 'Membungkus error lama dengan konteks tambahan', 'Wraps an existing error with extra context'],
              ['errors.Is(err, target)', 'Mengecek kesamaan error di seluruh rantai wrap', 'Checks if target exists in the wrapped chain'],
              ['errors.Unwrap(err)', 'Mengambil satu lapisan error di dalamnya', 'Extracts one inner layer from a wrapped error'],
            ],
            t(
              'Cocokkan kata kunci New, Errorf %w, Is, dan Unwrap dengan artinya.',
              'Match the keywords New, Errorf %w, Is, and Unwrap with their meanings.'
            ),
            t(
              'Keempat fungsi ini membentuk sistem error wrapping modern sejak Go 1.13.',
              'These four functions form the modern error-wrapping toolkit introduced in Go 1.13.'
            ),
            t(
              'Gunakan errors.Is untuk mengecek sentinel error, bukan == langsung pada error yang dibungkus.',
              'Use errors.Is to match sentinel errors instead of == on wrapped errors.'
            )
          ),
          qType(
            'go_u11_l2_q5',
            'go',
            t(
              'Ketik deklarasi sentinel error ErrNotFound memakai errors.New("not found").',
              'Type a sentinel error declaration ErrNotFound using errors.New("not found").'
            ),
            ['var ErrNotFound = errors.New("not found")'],
            t(
              'Konvensi Go menamai sentinel error dengan awalan Err memakai deklarasi var.',
              'Go convention prefixes sentinel errors with Err using a var declaration.'
            ),
            t(
              'var ErrNotFound = errors.New("not found") membuat sentinel error level paket yang dapat dicek errors.Is.',
              'var ErrNotFound = errors.New("not found") creates a package-level sentinel for errors.Is.'
            ),
            t(
              'Sentinel error memakai var (bukan const) karena errors.New dipanggil saat runtime.',
              'Sentinel errors use var (not const) because errors.New executes at runtime.'
            ),
            { placeholder: 'var ErrNotFound = ...' }
          ),
        ],
      },
      {
        id: 'go_u11_l3',
        title: t('errors.Is, errors.As & Custom Error', 'errors.Is, errors.As & Custom Errors'),
        subtitle: t(
          'Membuat tipe custom error sendiri dan mengekstraknya dari rantai wrap dengan errors.As.',
          'Define your own custom error type and extract it from wrapped chains with errors.As.'
        ),
        questions: [
          qArrange(
            'go_u11_l3_q1',
            t(
              'Susun blok untuk mengekstrak custom error *AuthErr memakai errors.As.',
              'Arrange the blocks to extract a *AuthErr custom error with errors.As.'
            ),
            ['var ae *AuthErr;', 'if', 'errors.As(err, &ae)', '{', 'fmt.Println(ae.Code)', '}'],
            t(
              'Argumen kedua errors.As harus berupa pointer ke variabel target (&ae).',
              'The second argument to errors.As must be a pointer to the target variable (&ae).'
            ),
            t(
              'errors.As(err, &ae) mencari *AuthErr dalam rantai error lalu mengisinya ke ae jika cocok.',
              'errors.As(err, &ae) finds *AuthErr in the error chain and assigns it to ae on match.'
            ),
            t(
              'Deklarasikan var ae *AuthErr dulu lalu kirim alamatnya &ae ke errors.As.',
              'Declare var ae *AuthErr first, then pass its address &ae into errors.As.'
            )
          ),
          qBug(
            'go_u11_l3_q2',
            t(
              'Ketuk baris yang keliru saat memanggil errors.As untuk mengekstrak ValidationErr.',
              'Tap the incorrect line when calling errors.As to extract a ValidationErr.'
            ),
            [
              'var ve *ValidationErr',
              'if errors.As(err, ve) {',
              '  fmt.Println(ve.Field)',
              '}',
            ],
            1,
            t(
              'errors.As perlu mengubah isi variabel ve; apakah ve atau &ve yang harus dikirim?',
              'errors.As must populate variable ve; should you pass ve or &ve?'
            ),
            t(
              'Baris 2 mengirim ve (nil pointer) alih-alih &ve. errors.As mewajibkan pointer ke target (&ve).',
              'Line 2 passes ve (a nil pointer) instead of &ve. errors.As requires a pointer to target (&ve).'
            ),
            t(
              'Mengirim pointer nil langsung ke errors.As akan memicu panic; selalu kirim &ve.',
              'Passing a nil pointer directly to errors.As panics; always pass &ve.'
            )
          ),
          qMulti(
            'go_u11_l3_q3',
            t(
              'Pilih semua pernyataan yang benar mengenai errors.Is dan errors.As.',
              'Select all true statements about errors.Is and errors.As.'
            ),
            [
              ['a', 'errors.Is membandingkan nilai sentinel di seluruh rantai wrap', 'errors.Is matches a sentinel error anywhere in a wrapped chain'],
              ['b', 'errors.As mengekstrak tipe custom error ke variabel target', 'errors.As extracts a matching custom error type into a target variable'],
              ['c', 'err == ErrNotFound selalu cocok walau dibungkus %w', 'err == ErrNotFound always matches even when wrapped with %w'],
              ['d', 'Custom error cukup punya method Error() string', 'A custom error only needs an Error() string method'],
            ],
            ['a', 'b', 'd'],
            t(
              'Bandingkan perilaku == langsung dengan errors.Is ketika error sudah dibungkus fmt.Errorf.',
              'Compare direct == with errors.Is when an error has been wrapped via fmt.Errorf.'
            ),
            t(
              'errors.Is dan errors.As menelusuri rantai wrap, sementara == gagal jika error sudah dibungkus %w.',
              'errors.Is and errors.As traverse wrapped chains, whereas == fails once wrapped with %w.'
            ),
            t(
              'Error yang dibungkus %w menjadi nilai baru sehingga == terhadap sentinel aslinya bernilai false.',
              'Wrapping with %w creates a new error value, so == against the original sentinel is false.'
            )
          ),
          qType(
            'go_u11_l3_q4',
            'go',
            t(
              'Ketik method Error() untuk struct HttpErr agar mengembalikan field e.Msg.',
              'Type the Error() method for struct HttpErr returning its e.Msg field.'
            ),
            ['func (e HttpErr) Error() string { return e.Msg }'],
            t(
              'Method interface error bernama Error() dengan tipe kembalian string.',
              'The error interface method is named Error() with return type string.'
            ),
            t(
              'func (e HttpErr) Error() string { return e.Msg } membuat HttpErr valid dipakai sebagai error.',
              'func (e HttpErr) Error() string { return e.Msg } lets HttpErr be used wherever error is expected.'
            ),
            t(
              'Periksa huruf kapital Error() dan pastikan mengembalikan e.Msg bertipe string.',
              'Check the capital E in Error() and make sure it returns e.Msg as a string.'
            ),
            { placeholder: 'func (e HttpErr) ...' }
          ),
          qPredict(
            'go_u11_l3_q5',
            t(
              'Apa output kode berikut yang memakai custom error dan errors.As?',
              'What does this code print using a custom error and errors.As?'
            ),
            'type CodeErr struct { Code int }\nfunc (c CodeErr) Error() string { return "err" }\nerr := fmt.Errorf("req: %w", CodeErr{Code: 404})\nvar ce CodeErr\nif errors.As(err, &ce) { fmt.Println(ce.Code) }',
            ['404', 'err', '0', 'Tidak ada output'],
            '404',
            t(
              'errors.As membuka bungkusan %w, menemukan CodeErr{Code: 404}, lalu menyalinnya ke ce.',
              'errors.As unwraps %w, finds CodeErr{Code: 404}, and copies it into ce.'
            ),
            t(
              'ce terisi CodeErr{Code: 404}, sehingga fmt.Println(ce.Code) mencetak 404.',
              'ce receives CodeErr{Code: 404}, so fmt.Println(ce.Code) prints 404.'
            ),
            t(
              'Karena CodeErr dibungkus memakai %w, errors.As berhasil menemukan tipe aslinya.',
              'Because CodeErr was wrapped with %w, errors.As successfully locates the original type.'
            )
          ),
        ],
      },
      {
        id: 'go_u11_l4',
        title: t('Ujian Unit: Error Handling', 'Unit Checkpoint: Error Handling'),
        subtitle: t(
          'Uji penanganan error idiomatik, wrapping %w, errors.Is, errors.As, dan custom error.',
          'Test idiomatic error handling, %w wrapping, errors.Is, errors.As, and custom errors.'
        ),
        questions: [
          qPredict(
            'go_u11_l4_q1',
            t(
              'Apa output perbandingan == dan errors.Is pada error yang dibungkus %w berikut?',
              'What do == and errors.Is print for this %w wrapped error?'
            ),
            'var ErrX = errors.New("x")\nw := fmt.Errorf("wrap: %w", ErrX)\nfmt.Println(w == ErrX, errors.Is(w, ErrX))',
            ['false true', 'true true', 'false false', 'true false'],
            'false true',
            t(
              'w adalah error pembungkus baru sehingga tidak sama secara ==, tetapi rantai wrap-nya memuat ErrX.',
              'w is a new wrapper error so == is false, yet its unwrap chain contains ErrX.'
            ),
            t(
              'w == ErrX bernilai false karena objek berbeda, sedangkan errors.Is(w, ErrX) bernilai true.',
              'w == ErrX is false because they are distinct values, while errors.Is(w, ErrX) is true.'
            ),
            t(
              'Selalu gunakan errors.Is daripada == saat memeriksa sentinel error yang mungkin sudah dibungkus.',
              'Always prefer errors.Is over == when checking sentinel errors that may be wrapped.'
            )
          ),
          qBug(
            'go_u11_l4_q2',
            t(
              'Ketuk baris yang menyebabkan error dari parse gagal dicek sebelum memakai hasilnya.',
              'Tap the line that causes an error from parse to be ignored before using the result.'
            ),
            [
              'n, err := parse("abc")',
              'fmt.Println(n + 1)',
              'if err != nil {',
              '  return err',
              '}',
            ],
            1,
            t(
              'Kapan nilai n boleh dipakai jika parse mengembalikan (int, error)?',
              'When is it safe to use n if parse returns (int, error)?'
            ),
            t(
              'Baris 2 memakai n sebelum mengecek if err != nil. Pindahkan pemakaian n setelah pengecekan error.',
              'Line 2 uses n before checking if err != nil. Always inspect err before trusting n.'
            ),
            t(
              'Jika err != nil, nilai n bisa berupa zero value atau tidak valid sehingga wajib dicek dulu.',
              'When err != nil, n may be a zero or invalid value, so always check err first.'
            )
          ),
          qMulti(
            'go_u11_l4_q3',
            t(
              'Pilih semua praktik terbaik error handling di Go.',
              'Select all Go error handling best practices.'
            ),
            [
              ['a', 'Letakkan tipe return error di posisi paling akhir', 'Place the error return type in the last position'],
              ['b', 'Gunakan %w di fmt.Errorf untuk menjaga rantai error', 'Use %w in fmt.Errorf to preserve the error chain'],
              ['c', 'Awali nama sentinel error paket dengan Err', 'Prefix package sentinel error variables with Err'],
              ['d', 'Abaikan error dengan _ di kode produksi agar ringkas', 'Discard errors with _ in production code to stay short'],
            ],
            ['a', 'b', 'c'],
            t(
              'Di Go, error harus ditangani secara eksplisit, bukan disembunyikan dengan _.',
              'In Go, errors should be handled explicitly rather than silently discarded with _.'
            ),
            t(
              'Error di posisi akhir, wrapping %w, dan penamaan Err* adalah standar kode Go yang bersih.',
              'Last-position error returns, %w wrapping, and Err* naming are core Go conventions.'
            ),
            t(
              'Mengabaikan error dengan _ menyembunyikan bug yang sulit dilacak saat runtime.',
              'Discarding errors with _ hides real failures and causes hard-to-trace runtime bugs.'
            )
          ),
          qMatch(
            'go_u11_l4_q4',
            t(
              'Cocokkan skenario error berikut dengan alat Go yang paling tepat.',
              'Match each error scenario to the best Go tool.'
            ),
            [
              ['Pesan error statis sederhana', 'errors.New("pesan")', 'errors.New("message")'],
              ['Tambah konteks sambil membungkus err', 'fmt.Errorf("ctx: %w", err)', 'fmt.Errorf("ctx: %w", err)'],
              ['Cek sentinel ErrNotFound di rantai', 'errors.Is(err, ErrNotFound)', 'errors.Is(err, ErrNotFound)'],
              ['Ambil field struct dari custom error', 'errors.As(err, &customErr)', 'errors.As(err, &customErr)'],
            ],
            t(
              'Bedakan cek nilai sentinel (Is) dengan ekstraksi tipe struct custom (As).',
              'Distinguish matching a sentinel value (Is) from extracting a custom struct type (As).'
            ),
            t(
              'Memilih antara errors.New, fmt.Errorf %w, errors.Is, dan errors.As menjaga penanganan error tetap bersih.',
              'Choosing the right helper among New, Errorf %w, Is, and As keeps error handling clean.'
            ),
            t(
              'Gunakan Is untuk nilai sentinel dan As saat kamu perlu membaca field dari custom error.',
              'Use Is for sentinel values and As when you need to read fields off a custom error.'
            )
          ),
          qType(
            'go_u11_l4_q5',
            'go',
            t(
              'Ketik ekspresi errors.Is untuk mengecek apakah err cocok dengan ErrTimeout.',
              'Type the errors.Is expression checking whether err matches ErrTimeout.'
            ),
            ['errors.Is(err, ErrTimeout)'],
            t(
              'Urutan argumen errors.Is adalah error yang diperiksa dulu, lalu sentinel target.',
              'Argument order for errors.Is is the error being checked first, then the target sentinel.'
            ),
            t(
              'errors.Is(err, ErrTimeout) menelusuri seluruh rantai error untuk mencocokkan ErrTimeout.',
              'errors.Is(err, ErrTimeout) walks the wrapped error chain to match ErrTimeout.'
            ),
            t(
              'Periksa ejaan paket errors dan urutan argumen: errors.Is(err, ErrTimeout).',
              'Check the errors package spelling and argument order: errors.Is(err, ErrTimeout).'
            ),
            { placeholder: 'errors.Is(...)' }
          ),
        ],
      },
    ],
  }),

  buildUnit({
    id: 'go_u12',
    title: t('Package & Module', 'Packages & Modules'),
    description: t(
      'Kelola proyek dengan go mod init, visibilitas Exported vs unexported, fungsi init(), dan blank import.',
      'Organize projects with go mod init, Exported vs unexported visibility, init() functions, and blank imports.'
    ),
    cheatTitle: t('Ringkasan Go Unit 12: Package & Module', 'Go Unit 12 Cheat Sheet: Packages & Modules'),
    rules: [
      {
        title: t('Inisialisasi Module', 'Initialize a Module'),
        description: t(
          'Jalankan go mod init untuk membuat file go.mod yang menyimpan module path dan versi Go.',
          'Run go mod init to create a go.mod file recording the module path and Go version.'
        ),
        syntax: 'go mod init example.com/app',
      },
      {
        title: t('Exported vs Unexported', 'Exported vs Unexported'),
        description: t(
          'Huruf awal kapital mengekspor identifier ke paket lain; huruf kecil hanya terlihat di paket sendiri.',
          'An uppercase first letter exports an identifier to other packages; lowercase stays package-private.'
        ),
        syntax: 'func Exported() {}',
      },
      {
        title: t('Fungsi init()', 'The init() Function'),
        description: t(
          'Fungsi init() tanpa parameter dan tanpa return dijalankan otomatis sekali saat paket dimuat.',
          'An init() function with no params or return value runs automatically once when a package loads.'
        ),
        syntax: 'func init() { setup() }',
      },
      {
        title: t('Blank Import (_)', 'Blank Import (_)'),
        description: t(
          'Impor dengan alias _ hanya menjalankan efek samping init() paket tersebut tanpa memakai simbolnya.',
          'Importing with _ runs only the package init() side effects without referencing its symbols.'
        ),
        syntax: 'import _ "image/png"',
      },
    ],
    exampleTitle: t('Contoh Package & Visibility', 'Package & Visibility Example'),
    exampleCode: [
      'package store',
      'import _ "image/png"',
      'var defaultLimit = 20',
      'func init() { defaultLimit = 50 }',
      'func Limit() int { return defaultLimit }',
    ].join('\n'),
    lessons: [
      {
        id: 'go_u12_l1',
        title: t('go mod init & Struktur Module', 'go mod init & Module Layout'),
        subtitle: t(
          'Membuat file go.mod, mendeklarasikan nama package, dan mengimpor paket lokal.',
          'Create go.mod, declare package names, and import local packages.'
        ),
        questions: [
          qArrange(
            'go_u12_l1_q1',
            t(
              'Susun perintah CLI untuk menginisialisasi Go module bernama bitloop/demo.',
              'Arrange the CLI command to initialize a Go module named bitloop/demo.'
            ),
            ['go', 'mod', 'init', 'bitloop/demo'],
            t(
              'Perintah subcommand Go untuk membuat go.mod baru adalah go mod init diikuti module path.',
              'The Go subcommand to create a new go.mod is go mod init followed by the module path.'
            ),
            t(
              'go mod init bitloop/demo membuat file go.mod di direktori aktif sebagai akar module.',
              'go mod init bitloop/demo creates go.mod in the current directory as the module root.'
            ),
            t(
              'Urutan perintahnya adalah go, mod, init, lalu nama module path bitloop/demo.',
              'The command order is go, mod, init, followed by the module path bitloop/demo.'
            )
          ),
          qFill(
            'go_u12_l1_q2',
            t(
              'Lengkapi baris pertama file Go agar bisa dijalankan sebagai program utama.',
              'Complete the first line of a Go file so it compiles as an executable entry point.'
            ),
            'package ',
            '',
            ['main', 'app', 'root', 'index'],
            'main',
            t(
              'Program executable di Go selalu dimulai dari satu paket khusus bernama main.',
              'An executable program in Go always starts in a special package named main.'
            ),
            t(
              'package main bersama fungsi func main() adalah titik masuk wajib untuk binary Go.',
              'package main paired with func main() is the required entry point for a Go binary.'
            ),
            t(
              'Nama paket selain main diperlakukan sebagai library dan tidak menghasilkan executable.',
              'Any package name other than main is treated as a library rather than an executable.'
            )
          ),
          qBug(
            'go_u12_l1_q3',
            t(
              'Ketuk baris yang melanggar aturan Go karena paket diimpor tetapi tidak pernah dipakai.',
              'Tap the line that violates Go rules because an imported package is never used.'
            ),
            [
              'package main',
              'import "fmt"',
              'import "math"',
              'func main() { fmt.Println("ok") }',
            ],
            2,
            t(
              'Compiler Go menolak file yang memiliki import tidak terpakai.',
              'The Go compiler rejects files that contain unused imports.'
            ),
            t(
              'Baris 3 mengimpor "math" tetapi tidak pernah memakainya, sehingga kompilasi Go gagal.',
              'Line 3 imports "math" without using it, causing a Go compile error.'
            ),
            t(
              'Hapus import "math" atau gunakan alias _ hanya jika memang perlu efek samping init().',
              'Remove import "math" or use _ only when you specifically need init() side effects.'
            )
          ),
          qType(
            'go_u12_l1_q4',
            'go',
            t(
              'Ketik perintah untuk merapikan dependensi di file go.mod dan go.sum.',
              'Type the Go command to tidy dependencies in go.mod and go.sum.'
            ),
            ['go mod tidy'],
            t(
              'Subcommand setelah go mod yang menambah dependensi kurang dan menghapus yang tidak terpakai.',
              'The subcommand after go mod that adds missing modules and prunes unused ones.'
            ),
            t(
              'go mod tidy menyelaraskan go.mod dan go.sum dengan seluruh import aktual di kode proyek.',
              'go mod tidy synchronizes go.mod and go.sum with the actual imports across your code.'
            ),
            t(
              'Gunakan tiga kata persis: go mod tidy.',
              'Use the exact three words: go mod tidy.'
            ),
            { placeholder: 'go mod ...' }
          ),
          qBool(
            'go_u12_l1_q5',
            t(
              'Evaluasi pernyataan mengenai file dalam satu direktori paket Go.',
              'Evaluate this statement about files inside the same Go package directory.'
            ),
            t(
              'Semua file non-test dalam satu direktori yang sama harus mendeklarasikan nama package yang sama.',
              'All non-test files inside the same directory must declare the same package name.'
            ),
            true,
            t(
              'Di Go, satu direktori mewakili satu unit kompilasi package.',
              'In Go, a single directory corresponds to one package compilation unit.'
            ),
            t(
              'Benar! File dalam satu folder berbagi ruang lingkup paket yang sama sehingga nama package harus seragam.',
              'True! Files in one folder share a package scope and must declare the same package name.'
            ),
            t(
              'Mencampur dua nama package non-test berbeda di folder yang sama akan memicu error kompilasi.',
              'Mixing two different non-test package names in one folder triggers a build error.'
            )
          ),
        ],
      },
      {
        id: 'go_u12_l2',
        title: t('Exported vs Unexported', 'Exported vs Unexported Identifiers'),
        subtitle: t(
          'Mengontrol akses fungsi, variabel, tipe, dan field struct cukup dengan huruf kapital.',
          'Control visibility of functions, variables, types, and struct fields purely via capitalization.'
        ),
        questions: [
          qFill(
            'go_u12_l2_q1',
            t(
              'Pilih nama fungsi yang dapat dipanggil dari paket lain setelah mengimpor paket auth.',
              'Choose the function name callable from another package after importing auth.'
            ),
            'token := auth.',
            '()',
            ['NewToken', 'newToken', '_newToken', 'public_token'],
            'NewToken',
            t(
              'Di Go tidak ada kata kunci public atau private; visibilitas ditentukan huruf pertama identifier.',
              'Go has no public or private keywords; visibility is controlled solely by the first letter.'
            ),
            t(
              'NewToken diawali huruf kapital N sehingga diekspor dan bisa diakses dari luar paket auth.',
              'NewToken starts with an uppercase N, making it exported and accessible outside auth.'
            ),
            t(
              'Identifier berawalan huruf kecil atau garis bawah (_) bersifat unexported (privat paket).',
              'Identifiers starting with a lowercase letter or underscore (_) are unexported.'
            )
          ),
          qBug(
            'go_u12_l2_q2',
            t(
              'Ketuk baris yang gagal dikompilasi saat paket main mengakses field paket user.',
              'Tap the line that fails to compile when package main accesses a field from package user.'
            ),
            [
              '// in package user: type Account struct { Name string; pin int }',
              'a := user.Account{Name: "Sari"}',
              'fmt.Println(a.Name)',
              'fmt.Println(a.pin)',
            ],
            3,
            t(
              'Bandingkan huruf awal field Name dengan huruf awal field pin.',
              'Compare the starting letter of field Name with the starting letter of field pin.'
            ),
            t(
              'Baris 4 gagal karena pin diawali huruf kecil (unexported) sehingga tidak terlihat dari paket main.',
              'Line 4 fails because pin is lowercase (unexported) and cannot be read from package main.'
            ),
            t(
              'Aturan kapitalisasi berlaku sama untuk fungsi, tipe, konstanta, variabel, dan field struct.',
              'The capitalization rule applies equally to functions, types, constants, vars, and struct fields.'
            )
          ),
          qPredict(
            'go_u12_l2_q3',
            t(
              'Jika file helper.go dan app.go berada dalam package yang sama (package billing), apa outputnya?',
              'If helper.go and app.go are in the same package (package billing), what prints?'
            ),
            '// helper.go (package billing)\nfunc tax(n int) int { return n / 10 }\n// app.go (package billing)\nfmt.Println(tax(200))',
            ['20', '200', '0', 'Compile error'],
            '20',
            t(
              'Apakah fungsi unexported berawalan huruf kecil boleh dipanggil dari file lain di paket yang sama?',
              'Can an unexported lowercase function be called from another file in the same package?'
            ),
            t(
              'Boleh! Identifier unexported bersifat package-private, jadi app.go di package billing bebas memanggil tax(200) -> 20.',
              'Yes! Unexported identifiers are package-private, so app.go in package billing calls tax(200) -> 20.'
            ),
            t(
              'Batas visibilitas di Go adalah level package, bukan level satu file.',
              'The visibility boundary in Go is the package level, not the individual file level.'
            )
          ),
          qMatch(
            'go_u12_l2_q4',
            t(
              'Cocokkan identifier Go berikut dengan status ekspornya.',
              'Match each Go identifier to its visibility status.'
            ),
            [
              ['func Parse()', 'Diekspor, bisa diakses paket lain', 'Exported, accessible from other packages'],
              ['func parse()', 'Unexported, hanya dalam paket sama', 'Unexported, same package only'],
              ['const MaxRetry = 3', 'Konstanta publik lintas paket', 'Public constant across packages'],
              ['type cache struct', 'Tipe internal khusus paket sendiri', 'Internal type private to its package'],
            ],
            t(
              'Cukup lihat huruf paling depan setiap nama identifier: besar berarti exported, kecil berarti unexported.',
              'Look at the first character of each identifier: uppercase means exported, lowercase means unexported.'
            ),
            t(
              'Aturan kapitalisasi membuat visibilitas langsung terbaca di lokasi pemakaian tanpa melihat definisinya.',
              'Capitalization makes visibility immediately obvious at every call site without jumping to definitions.'
            ),
            t(
              'Parse dan MaxRetry berawalan kapital (exported), sedangkan parse dan cache huruf kecil (unexported).',
              'Parse and MaxRetry start uppercase (exported), while parse and cache start lowercase (unexported).'
            )
          ),
          qType(
            'go_u12_l2_q5',
            'go',
            t(
              'Ketik deklarasi konstanta exported bernama Version bernilai "1.0".',
              'Type an exported constant declaration named Version with value "1.0".'
            ),
            ['const Version = "1.0"'],
            t(
              'Awali nama konstanta dengan huruf kapital V agar dapat dibaca oleh paket lain.',
              'Start the constant name with an uppercase V so other packages can read it.'
            ),
            t(
              'const Version = "1.0" mengekspor konstanta string Version ke seluruh paket pengimpor.',
              'const Version = "1.0" exports the string constant Version to importing packages.'
            ),
            t(
              'Gunakan const Version = "1.0" dengan huruf V besar dan tanda kutip ganda.',
              'Write const Version = "1.0" with an uppercase V and double quotes.'
            ),
            { placeholder: 'const ... = "1.0"' }
          ),
        ],
      },
      {
        id: 'go_u12_l3',
        title: t('Fungsi init() & Blank Import', 'The init() Function & Blank Imports'),
        subtitle: t(
          'Memahami urutan eksekusi init() sebelum main() serta peran blank import _.',
          'Understand init() execution before main() and the role of blank imports _.'
        ),
        questions: [
          qArrange(
            'go_u12_l3_q1',
            t(
              'Susun blok untuk melakukan blank import paket driver "image/png".',
              'Arrange the blocks to write a blank import for package "image/png".'
            ),
            ['import', '_', '"image/png"'],
            t(
              'Blank import menaruh garis bawah _ tepat di antara kata kunci import dan path paket.',
              'A blank import places an underscore _ right between import and the quoted package path.'
            ),
            t(
              'import _ "image/png" menjalankan fungsi init() paket image/png untuk mendaftarkan decoder PNG.',
              'import _ "image/png" runs image/png init() to register the PNG decoder without direct calls.'
            ),
            t(
              'Urutannya adalah import, lalu _, lalu path paket dalam tanda kutip ganda.',
              'The order is import, then _, then the double-quoted package path.'
            )
          ),
          qBug(
            'go_u12_l3_q2',
            t(
              'Ketuk baris yang melanggar aturan deklarasi fungsi init() di Go.',
              'Tap the line that violates Go rules for declaring an init() function.'
            ),
            [
              'package main',
              'import "fmt"',
              'func init(mode string) {',
              '  fmt.Println(mode)',
              '}',
            ],
            2,
            t(
              'Apakah fungsi init() di Go boleh menerima parameter atau mengembalikan nilai?',
              'Is an init() function in Go allowed to take parameters or return values?'
            ),
            t(
              'Baris 3 error karena func init() tidak boleh punya parameter maupun tipe return.',
              'Line 3 fails because func init() must take no arguments and return no values.'
            ),
            t(
              'Signature init() selalu tepat func init() dan tidak bisa dipanggil secara manual.',
              'The init() signature is always exactly func init() and cannot be called manually.'
            )
          ),
          qMulti(
            'go_u12_l3_q3',
            t(
              'Pilih semua pernyataan yang benar mengenai fungsi init() di Go.',
              'Select all true statements about init() functions in Go.'
            ),
            [
              ['a', 'init() dijalankan otomatis sebelum main()', 'init() runs automatically before main()'],
              ['b', 'Satu paket boleh memiliki lebih dari satu fungsi init()', 'A package may define more than one init() function'],
              ['c', 'Kode main() boleh memanggil init() secara langsung', 'main() code can call init() directly'],
              ['d', 'init() dari paket yang diimpor berjalan sebelum init() paket pengimpor', 'Imported package init() runs before the importing package init()'],
            ],
            ['a', 'b', 'd'],
            t(
              'Cek apakah init() termasuk fungsi yang bisa dipanggil manual dari kode lain.',
              'Check whether init() can be invoked manually from other code.'
            ),
            t(
              'init() berjalan otomatis mengikuti urutan dependensi sebelum main(), boleh lebih dari satu, dan tidak bisa dipanggil manual.',
              'init() runs automatically in dependency order before main(), allows multiples, and cannot be called directly.'
            ),
            t(
              'Memanggil init() secara eksplisit dari main() adalah error kompilasi di Go.',
              'Calling init() explicitly from main() is a compile-time error in Go.'
            )
          ),
          qType(
            'go_u12_l3_q4',
            'go',
            t(
              'Ketik baris blank import untuk paket "database/sql/driver".',
              'Type the blank import line for package "database/sql/driver".'
            ),
            ['import _ "database/sql/driver"'],
            t(
              'Gunakan alias _ di depan string path paket agar tidak dianggap unused import.',
              'Place the _ alias before the quoted package path to invoke side effects only.'
            ),
            t(
              'import _ "database/sql/driver" memuat paket hanya untuk menjalankan inisialisasi init()-nya.',
              'import _ "database/sql/driver" loads the package solely for its init() registration.'
            ),
            t(
              'Pastikan spasi dan kutip ganda tepat: import _ "database/sql/driver".',
              'Check spacing and double quotes: import _ "database/sql/driver".'
            ),
            { placeholder: 'import _ "..."' }
          ),
          qPredict(
            'go_u12_l3_q5',
            t(
              'Apa urutan output saat program Go berikut dijalankan?',
              'What is the output order when this Go program runs?'
            ),
            'package main\nimport "fmt"\nfunc init() { fmt.Print("A") }\nfunc main() { fmt.Print("B") }',
            ['AB', 'BA', 'B', 'Compile error'],
            'AB',
            t(
              'Ingat fungsi mana yang dieksekusi runtime Go terlebih dahulu saat paket main dimuat.',
              'Recall which function the Go runtime executes first when loading package main.'
            ),
            t(
              'Runtime Go menjalankan init() terlebih dahulu ("A"), baru kemudian menjalankan main() ("B"), sehingga tampil AB.',
              'The Go runtime runs init() first ("A"), then executes main() ("B"), printing AB.'
            ),
            t(
              'init() selalu selesai berjalan sebelum baris pertama main() dimulai.',
              'init() always finishes executing before the first statement of main() begins.'
            )
          ),
        ],
      },
      {
        id: 'go_u12_l4',
        title: t('Ujian Unit: Package & Module', 'Unit Checkpoint: Packages & Modules'),
        subtitle: t(
          'Verifikasi penguasaan go.mod, ekspor kapital, init(), dan blank import _.',
          'Verify mastery of go.mod, capitalized exports, init(), and blank imports _.'
        ),
        questions: [
          qPredict(
            'go_u12_l4_q1',
            t(
              'Apa output kode berikut ketika variabel paket diinisialisasi sebelum init()?',
              'What does this code print when a package variable is initialized before init()?'
            ),
            'package main\nimport "fmt"\nvar x = 1\nfunc init() { x += 2 }\nfunc main() { fmt.Println(x) }',
            ['3', '1', '2', 'Compile error'],
            '3',
            t(
              'Variabel level paket diinisialisasi terlebih dulu, lalu init(), lalu main().',
              'Package-level variables initialize first, then init(), and finally main().'
            ),
            t(
              'x mulai dari 1, lalu init() menambah 2 menjadi 3, kemudian main() mencetak 3.',
              'x starts at 1, init() adds 2 to make 3, and main() prints 3.'
            ),
            t(
              'Urutan lifecycle paket Go adalah: var paket -> init() -> main().',
              'Go package lifecycle order is: package vars -> init() -> main().'
            )
          ),
          qBug(
            'go_u12_l4_q2',
            t(
              'Ketuk baris yang keliru karena mencoba memanggil fungsi init() secara langsung.',
              'Tap the invalid line that attempts to call init() directly.'
            ),
            [
              'package main',
              'import "fmt"',
              'func init() { fmt.Println("ready") }',
              'func main() { init() }',
            ],
            3,
            t(
              'Fungsi init() bersifat khusus dan hanya dipanggil otomatis oleh runtime Go.',
              'The init() function is special and only invoked automatically by the Go runtime.'
            ),
            t(
              'Baris 4 error karena init() tidak bisa dipanggil langsung dari main() atau fungsi lain.',
              'Line 4 fails because init() cannot be invoked directly from main() or any function.'
            ),
            t(
              'Jika logika perlu dipanggil ulang, taruh di fungsi helper biasa lalu panggil dari init() dan main().',
              'If logic must run again, put it in a normal helper function and call that from init() and main().'
            )
          ),
          qMulti(
            'go_u12_l4_q3',
            t(
              'Pilih semua hal yang benar tentang package dan module di Go.',
              'Select all true statements about packages and modules in Go.'
            ),
            [
              ['a', 'go mod init membuat file go.mod baru', 'go mod init creates a new go.mod file'],
              ['b', 'Huruf awal kapital mengekspor identifier ke paket lain', 'An uppercase first letter exports an identifier'],
              ['c', 'import _ menjalankan init() paket tanpa memakai simbolnya', 'import _ runs a package init() without referencing its symbols'],
              ['d', 'Import yang tidak dipakai hanya menghasilkan warning ringan', 'Unused imports only produce a minor compiler warning'],
            ],
            ['a', 'b', 'c'],
            t(
              'Ingat sikap tegas compiler Go terhadap import yang tidak terpakai.',
              'Recall the strict stance of the Go compiler on unused imports.'
            ),
            t(
              'go mod init, ekspor kapital, dan blank import _ benar; unused import adalah error kompilasi, bukan warning.',
              'go mod init, uppercase exports, and blank imports are true; unused imports are compile errors, not warnings.'
            ),
            t(
              'Compiler Go memperlakukan import tidak terpakai sebagai error keras yang menghentikan build.',
              'The Go compiler treats unused imports as hard errors that stop the build.'
            )
          ),
          qMatch(
            'go_u12_l4_q4',
            t(
              'Pasangkan elemen modul Go berikut dengan fungsinya.',
              'Match each Go module element with its purpose.'
            ),
            [
              ['go.mod', 'Menyimpan module path, versi Go, dan dependensi', 'Stores module path, Go version, and dependencies'],
              ['go.sum', 'Menyimpan checksum verifikasi dependensi', 'Stores cryptographic checksums of dependencies'],
              ['import m "math"', 'Memberi alias nama pendek pada paket impor', 'Assigns a short alias to an imported package'],
              ['import _ "pkg"', 'Hanya menjalankan efek samping init() paket', 'Runs only the package init() side effects'],
            ],
            t(
              'Bedakan file daftar dependensi (go.mod) dengan file checksum verifikasi (go.sum).',
              'Distinguish the dependency manifest (go.mod) from the checksum file (go.sum).'
            ),
            t(
              'go.mod, go.sum, import alias, dan blank import menjaga proyek Go tetap rapi dan terverifikasi.',
              'go.mod, go.sum, import aliases, and blank imports keep Go projects tidy and verifiable.'
            ),
            t(
              'Alias seperti import m "math" memakai nama m, sedangkan _ membuang referensi simbolnya.',
              'An alias like import m "math" binds name m, while _ discards the symbol reference.'
            )
          ),
          qType(
            'go_u12_l4_q5',
            'go',
            t(
              'Ketik perintah untuk membuat module Go baru dengan nama myapp/api.',
              'Type the command to initialize a new Go module named myapp/api.'
            ),
            ['go mod init myapp/api'],
            t(
              'Gunakan perintah go mod init diikuti path module tujuan.',
              'Use the go mod init command followed by the target module path.'
            ),
            t(
              'go mod init myapp/api menghasilkan file go.mod dengan deklarasi module myapp/api.',
              'go mod init myapp/api generates a go.mod file declaring module myapp/api.'
            ),
            t(
              'Pastikan ejaan persis: go mod init myapp/api.',
              'Double-check the exact spelling: go mod init myapp/api.'
            ),
            { placeholder: 'go mod init ...' }
          ),
        ],
      },
    ],
  }),
];

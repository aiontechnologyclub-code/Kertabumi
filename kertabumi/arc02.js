/* ============================================================================
   KERTABUMI — ARC 02: SLOTH (THE SELF-PROCLAIMED MAIN CHARACTER)
   Modular Continuation Extension (Preserves 100% of Arc 01: Prolog)
   ============================================================================ */
(() => {
  'use strict';

  const Core = window.KertabumiCore;
  const App = window.GameApp;
  if (!Core || !App) {
    console.error('KertabumiCore or GameApp missing — Arc 02 cannot initialize.');
    return;
  }

  const { I18N, PixelArt, AudioEngine, TILE, NATIVE_W, NATIVE_H } = Core;

  /* ==========================================================================
     1. BILINGUAL LOCALIZATION FOR ARC 02 (IDN & ENG)
     ========================================================================== */
  const ARC2_I18N = {
    id: {
      menu_arc2: 'ARC 02: SLOTH',
      arc2_badge: 'ARC 02 • SLOTH',
      time_day2_morning: 'Hari 2 • Pagi',
      time_day2_afternoon: 'Hari 2 • Siang',
      time_day2_sunset: 'Hari 2 • Sore',
      loc_estate_road: 'Jalan Bukit Naga (Menuju Mansion)',
      loc_mansion_ext: 'Mansion 7 Naga — Gerbang Utama',
      loc_mansion_hall: 'Mansion 7 Naga — Aula Marmer',
      loc_mansion_library: 'Mansion 7 Naga — Perpustakaan Kerajaan',
      loc_mansion_garden: 'Mansion 7 Naga — Labirin Taman',
      loc_mansion_gameroom: 'Mansion 7 Naga — Ruang Game Aurelia',
      loc_mansion_upper: 'Mansion 7 Naga — Lantai Pribadi',
      loc_mansion_bedroom: 'Kamar Pribadi Aurelia',
      prompt_intercom: 'Hubungi Interkom Aurelia',
      prompt_gate_panel: 'Buka Panel Gerbang Utama',
      prompt_security_booth: 'Baca Catatan Pos Keamanan',
      prompt_gate_plaque: 'Baca Prasasti Gerbang',
      prompt_mural: 'Baca Mural Puisi Aula',
      prompt_statue: 'Aktifkan {name}',
      prompt_read_book: 'Baca {name}',
      prompt_pedestals: 'Susun Buku di Pedestal Trilogi',
      prompt_clue_sign: 'Baca Petunjuk Taman',
      prompt_gazebo_switch: 'Tekan Sakelar Kunci Surya',
      prompt_arcade: 'Mainkan "Protagonist Protocol"',
      prompt_master_lock: 'Buka Kunci Master Lantai Pribadi',
      prompt_obs_log: 'Lihat Catatan Petunjuk Mansion',
      prompt_aurelia_room: 'Periksa {name}',
      puz_close: 'TUTUP',
      puz_hint: 'MINTA PETUNJUK AURELIA',
      puz_unlock: 'BUKA KUNCI',
      puz_reset: 'RESET',
      puz_retry: 'COBA LAGI',
      puz_confirm: 'KONFIRMASI',
      ch1_kicker: 'ARC 02 — SLOTH',
      ch1_title: 'CHAPTER 1 COMPLETE',
      ch1_tagline: 'THE GAME IS ABOUT TO BEGIN.',
      ch1_copy: 'Gerbang besi megah Mansion 7 Naga masih terkunci rapat. Di balik interkom emasnya, Aurelia baru saja menantang Nico menyelesaikan permainan besarnya.',
      ch1_btn: 'LANJUT KE CHAPTER 2',
      ch2_kicker: 'ARC 02 — SLOTH',
      ch2_title: 'CHAPTER 2 COMPLETE',
      ch2_tagline: 'THE PROTAGONIST AWAITS.',
      ch2_copy: 'Seluruh enam tantangan Mansion 7 Naga berhasil ditaklukkan. Pintu ganda menuju kamar pribadi sang "tokoh utama" pun terbuka perlahan.',
      ch2_btn: 'LANJUT KE CHAPTER 3',
      ch3_kicker: 'ARC 02 — SLOTH COMPLETE',
      ch3_title: 'THE SELF-PROCLAIMED MAIN CHARACTER',
      ch3_tagline: 'SLOTH → DILIGENCE',
      ch3_copy: 'Aurelia tidak kehilangan kepribadian uniknya, namun untuk pertama kalinya ia setuju mengerahkan sedikit dari semangat luar biasanya untuk kembali ke SMA Lentera Bangsa.',
      ch3_btn_menu: 'KEMBALI KE MENU UTAMA',
      ch3_btn_roam: 'JELAJAHI KAMAR & MANSION',
      quests: {
        100: { title: 'Temui Aurelia', desc: 'Bicara dengan Pak Darmawan di depan Kelas XI-A tentang absennya Aurelia.' },
        101: { title: 'Temui Aurelia', desc: 'Berangkat dari SMA Lentera Bangsa menuju timur melewati Jalan Utama Kertabumi hingga Jalan Bukit Naga.' },
        102: { title: 'Mansion 7 Naga', desc: 'Susuri Jalan Bukit Naga ke timur menuju kediaman megah keluarga Aurelia.' },
        103: { title: 'Kontak Pertama', desc: 'Hampiri gerbang utama Mansion 7 Naga dan tekan Interkom Emas untuk menghubungi Aurelia.' },
        105: { title: 'Tantangan 01 — Gerbang Utama', desc: 'Amati patung naga, petak mawar, dan lampu taman di depan gerbang, baca Pos Keamanan, lalu buka Panel Gerbang.' },
        106: { title: 'Masuk ke Mansion', desc: 'Gerbang utama sudah terbuka! Berjalanlah masuk melintasi taman depan menuju pintu utama Mansion 7 Naga.' },
        107: { title: 'Tantangan 02 — Aula Marmer', desc: 'Baca mural puisi di dinding utara, lalu aktifkan keempat patung elemen dalam urutan yang benar.' },
        108: { title: 'Tantangan 03 — Perpustakaan Kerajaan', desc: 'Masuk ke Perpustakaan di sisi timur Aula. Periksa buku-buku bersinar lalu susun Trilogi di Pedestal.' },
        109: { title: 'Tantangan 04 — Labirin Taman', desc: 'Lewati rak buku rahasia menuju Labirin Taman. Ikuti petunjuk lentera biru hingga menemukan Sakelar Gazebo.' },
        110: { title: 'Tantangan 05 — Ruang Game Aurelia', desc: 'Masuk ke Ruang Game di sisi timur taman dan selesaikan mini-game di Mesin Arkade utama.' },
        111: { title: 'Tantangan 06 — Lantai Pribadi', desc: 'Naik ke Lantai Pribadi di utara Ruang Game dan pecahkan Kunci Master menggunakan seluruh petunjuk mansion.' },
        113: { title: 'Di Balik Permainan', desc: 'Hampiri Aurelia di dekat meja gaming di dalam kamar pribadinya.' },
        114: { title: 'Arc 02 — Sloth Selesai', desc: 'Aurelia setuju kembali bersekolah besok! Kamu bebas menjelajahi mansion atau kembali ke menu utama.' }
      },
      story: {
        a2_ch1_intro: [
          { sp: 'Narrator', portrait: 'school', text: 'Hari ke-2, Pukul 08.15 — Pagi cerah di ruang Kelas XI-A SMA Lentera Bangsa. Pak Darmawan sedang mengecek daftar kehadiran siswa.' },
          { sp: 'Pak Darmawan', portrait: 'teacher_m', text: 'Hmm... Aurelia tidak masuk kelas lagi hari ini? Ini sudah hampir dua minggu berturut-turut dia absen tanpa surat izin yang jelas.' },
          { sp: 'Azzam', portrait: 'raka', text: 'Waduh, Aurelia lagi ya, Pak? Bangkunya di pojok belakang itu sampai ada stiker komik tapi orangnya nggak pernah kelihatan.' },
          { sp: 'Pak Darmawan', portrait: 'teacher_m', text: 'Bapak khawatir dengan nilai dan kehadirannya semester ini. Nico, sebagai Ketua Kelas XI-A, bisakah kamu membantu Bapak?' },
          { sp: 'Nico', portrait: 'nico', text: 'Tentu, Pak. Ada yang bisa saya bantu?' },
          { sp: 'Pak Darmawan', portrait: 'teacher_m', text: 'Bapak tahu Nesya sedang sangat sibuk dengan urusan OSIS sebagai Ketua OSIS. Jadi Bapak minta tolong kamu selaku Ketua Kelas untuk mengunjungi rumah Aurelia dan mengajaknya kembali masuk sekolah.' },
          { sp: 'Nico', portrait: 'nico', text: 'Baik, Pak Darmawan. Saya akan ke kediamannya dan mencoba membujuk Aurelia.' },
          { sp: 'Pak Darmawan', portrait: 'teacher_m', text: 'Terima kasih, Nico. Ini alamatnya: Kawasan Bukit Naga, ujung timur Jalan Utama Kertabumi. Hati-hati di jalan ya.' },
          { sp: 'Azzam', portrait: 'raka', text: 'Tunggu dulu—BUKIT NAGA?! Nic, kamu sadar kan Aurelia itu anak keluarga legendaris 7 Naga? Rumahnya bukan rumah biasa, itu istana!' },
          { sp: 'Nico', portrait: 'nico', text: 'Haha, mau sebesar apa pun rumahnya, dia tetap teman sekelas kita, Zam. Aku berangkat ke sana sekarang ya!' }
        ],
        a2_nesya_encourage: [
          { sp: 'Nesya', portrait: 'nesya', text: 'Eh, Nico! Aku dengar dari Pak Darmawan kamu dapat tugas Ketua Kelas buat menjemput Aurelia ke sekolah?' },
          { sp: 'Nico', portrait: 'nico', text: 'Iya, Nes. Katanya dia sudah lama banget bolos. Kamu sendiri masih sibuk rapat OSIS?' },
          { sp: 'Nesya', portrait: 'nesya', text: 'Masih nih, berkas lomba minggu depan numpuk. Semangat ya, Pak Ketua Kelas! Hati-hati, dengar-dengar Aurelia itu agak... dramatis kalau soal game dan anime.' },
          { sp: 'Nico', portrait: 'nico', text: 'Haha, siap, Bu Ketua OSIS! Aku jalan ke arah timur Jalan Kertabumi sekarang.' }
        ],
        a2_mansion_arrive: [
          { sp: 'Nico', portrait: 'nico', text: 'Wah... Azzam tidak bercanda. Ini benar-benar Mansion keluarga 7 Naga. Gerbang emasnya saja lebih tinggi dari rumahku!' },
          { sp: 'Nico', portrait: 'nico', text: 'Gerbangnya terkunci rapat. Di sebelah kanan ada panel interkom emas — coba aku tekan untuk memanggil Aurelia.' }
        ],
        a2_first_contact: [
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Oh? Ada tamu? Sungguh di luar dugaan.' },
          { sp: 'Nico', portrait: 'nico', text: 'Aku Nico. Dari SMA Lentera Bangsa.' },
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'OH! Seorang NPC dari sekolahku?!' },
          { sp: 'Nico', portrait: 'nico', text: 'Eh... NPC? Aku Ketua Kelas XI-A. Guru nyuruh aku buat ngajak kamu masuk sekolah lagi.' },
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Pfft... Misi sampingan yang membosankan sekali. "Kembali ke sekolah"? Kedengarannya seperti quest tutorial level satu!' },
          { sp: 'Nico', portrait: 'nico', text: 'Ini serius, Aurelia. Kamu sudah absen hampir dua minggu. Setidaknya buka gerbangnya dulu supaya kita bisa bicara langsung.' },
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Hmph! Baiklah, NPC. Jika kau benar-benar ingin bertemu Sang Tokoh Utama, buktikan dulu kelayakanmu!' },
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Aku telah menyiapkan PERMAINAN BESAR dengan enam ujian di seluruh mansion keluarga 7 Naga ini. Selesaikan semuanya... atau pulang saja dengan tangan kosong! Mwahahaha!' },
          { sp: 'Nico', portrait: 'nico', text: 'Dia mematikan interkomnya... dan gerbangnya masih terkunci. Sepertinya aku benar-benar harus memainkan permainannya.' }
        ],
        a2_ch2_start: [
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Selamat datang di TANTANGAN 01: GERBANG UTAMA! Buktikan matamu tidak buta seperti NPC latar belakang, Nico!' },
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Periksa area depan gerbang dan Pos Keamanan untuk menemukan kode tiga angka. Jika bingung, tekan saja interkomku untuk meminta belas kasihan!' }
        ],
        a2_ch2_gate_clear: [
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Oh?! Kau berhasil membuka gerbangnya?! Lumayan juga untuk NPC tutorial! Jangan lupa catat Prasasti Emas di gerbang ya — itu penting nanti!' },
          { sp: 'Aurelia (Interkom)', portrait: 'aurelia_screen', text: 'Masuklah ke halaman mansion dan temui aku... maksudku, temui TANTANGAN 02 di dalam Aula Marmer!' }
        ],
        a2_ch2_hall_enter: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Selamat datang di Aula Marmer keluarga 7 Naga! Lihat empat patung elemen yang mengelilingi ruangan ini?' },
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Aktifkan keempatnya dalam urutan yang benar sesuai mural puisi di dinding utara! Salah urutan? Ulang dari awal, NPC!' }
        ],
        a2_ch2_hall_clear: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Tch! Kau bahkan mengerti puisi sederhana itu?! Baiklah, empat patung sudah tunduk — pintu timur menuju Perpustakaan Kerajaan kubuka!' },
          { sp: 'Nico', portrait: 'nico', text: 'Di tengah aula muncul ukiran petunjuk: "EMBLEM II — EMPAT (4)". Aku ingat-ingat ah.' }
        ],
        a2_ch2_lib_enter: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Selamat datang di Perpustakaan Kerajaan! Di sini tersimpan karya sastra teragung: trilogi novel favoritku!' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Temukan buku-buku yang bersinar di meja baca, baca sinopsisnya, lalu susun Volume 1, 2, dan 3 dengan benar di Pedestal! Awas, jangan sampai tertukar dengan buku pelajaran yang membosankan!' }
        ],
        a2_ch2_lib_clear: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'WHOA! Kau benar-benar menyusun trilogi "Couch Hero" tanpa menyentuh buku Aljabar?! Hmph, seleramu mulai naik level, NPC!' },
          { sp: 'Nico', portrait: 'nico', text: 'Rak buku rahasianya bergeser terbuka! Di dalamnya terukir: "EMBLEM III — TIGA (3)". Jalannya mengarah ke Taman Mansion!' }
        ],
        a2_ch2_garden_enter: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'TANTANGAN 04: LABIRIN TAMAN! Jangan sampai tersesat di pagar tanaman raksasa keluarga kami, NPC!' },
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Petunjuk gratis dariku: lentera biru selalu lebih jujur daripada lampu emas biasa. Temukan Gazebo Surya di ujung timur!' }
        ],
        a2_ch2_garden_clear: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Hah?! Kau menembus labirinku secepat itu?! Baiklah, pintu menuju ruangan favoritku — RUANG GAME — sudah kubuka!' },
          { sp: 'Nico', portrait: 'nico', text: 'Di gazebo taman terukir: "EMBLEM IV — TUJUH (7)". Sekarang ayo masuk ke Ruang Game di sebelah timur!' }
        ],
        a2_ch2_game_enter: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Heh... selamat datang di markas suciku: RUANG GAME AURELIA! Koleksi manga, figur edisi terbatas, PC tiga monitor, dan mesin arkade kebanggaanku!' },
          { sp: 'Nico', portrait: 'nico', text: 'Wow... semuanya tertata rapi dan canggih sekali. Dia benar-benar mencurahkan banyak tenaga untuk ruangan ini.' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Kagum ya, NPC? Sekarang kalahkan skor "Protagonist Protocol" di Mesin Arkade tengah kalau berani!' }
        ],
        a2_ch2_game_clear: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'A-APA?! Seorang NPC kelas sebelah baru saja menamatkan tiga ronde Protagonist Protocol?! Mustahil! Bug sistem pasti!' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Grr... baiklah! Akses menuju Lantai Pribadi di utara kubuka. Tapi pintu kamarku dijaga Ujian Terakhir!' }
        ],
        a2_ch2_upper_enter: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Ini dia TANTANGAN 06 — LANTAI PRIBADI! Hanya orang yang benar-benar memperhatikan seluruh mansion yang bisa membuka Kunci Master!' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Kalau lupa petunjuk yang kau temukan, periksa saja Terminal Catatan di sebelah kiri pintu. Ayo buktikan kau bukan NPC pelupa!' }
        ],
        a2_ch2_final_unlock: [
          { sp: 'Aurelia (Di Balik Pintu)', portrait: 'aurelia_surprised', text: 'T-TUNGGU SEBENTAR! KODE MASTER-NYA TERBUKA?! NPC ITU BENAR-BENAR MENYELESAIKAN SEMUA ENAM STAGE?!' },
          { sp: 'Nico', portrait: 'nico', text: 'Pintunya terbuka! Akhirnya aku bisa bicara langsung dengan Aurelia.' }
        ],
        a2_ch3_enter: [
          { sp: 'Nico', portrait: 'nico', text: 'Jadi ini kamar pribadi Aurelia... mewah sekali, penuh monitor gaming, rak manga, figur anime, dan camilan di mana-mana.' },
          { sp: 'Nico', portrait: 'nico', text: 'Itu dia di depan meja PC-nya. Aku hampiri dia sekarang.' }
        ],
        a2_ch3_confrontation: [
          { sp: 'Aurelia', portrait: 'aurelia_surprised', text: 'T-Tunggu! Bagaimana bisa seorang NPC biasa menembus Gerbang 7 Naga, Aula Marmer, Perpustakaan, Labirin, sampai mengalahkan arkadeku?!' },
          { sp: 'Aurelia', portrait: 'aurelia_smug', text: 'Ehem... maksudku! Hmph! Kerja bagus, Nico si NPC Tutorial. Kau resmi naik pangkat menjadi Karakter Pendukung Tetap!' },
          { sp: 'Nico', portrait: 'nico', text: 'Haha, terima kasih atas promosinya, Aurelia. Tapi aku ke sini benar-benar mewakili kelas XI-A. Pak Darmawan khawatir karena kamu hampir dua minggu tidak masuk sekolah.' },
          { sp: 'Aurelia', portrait: 'aurelia_lazy', text: 'Haaah... sudah kuduga. Sekolah itu membosankan sekali, Nico! Bangun pagi, duduk di kelas, mengerjakan lembar tugas yang itu-itu saja... benar-benar konten filler!' },
          { sp: 'Aurelia', portrait: 'aurelia_dramatic', text: 'Bandingkan dengan ini! Semalam aku begadang sampai jam 3 pagi menamatkan boss rahasia tanpa kena serangan, merancang teka-teki enam ruangan mansion ini, dan menyusun katalog 400 volume manga!' },
          { sp: 'Nico', portrait: 'nico', text: 'Nah, itu dia yang sedari tadi aku perhatikan di seluruh mansion ini, Aurelia.' },
          { sp: 'Aurelia', portrait: 'aurelia_surprised', text: 'Hah? Maksudmu apa, NPC?' },
          { sp: 'Nico', portrait: 'nico', text: 'Kamu itu sebenarnya pintar banget dan sanggup bekerja luar biasa keras. Kamu rela belajar logika, merancang sistem keamanan, dan menghafal detail rumit berjam-jam untuk hal yang kamu sukai.' },
          { sp: 'Nico', portrait: 'nico', text: 'Masalahmu bukan karena kamu tidak mampu... kamu cuma memilih tidak mau berusaha untuk tanggung jawab biasa seperti sekolah.' },
          { sp: 'Aurelia', portrait: 'aurelia_thoughtful', text: '...Hmph. Memangnya salah kalau aku cuma mau melakukan hal yang seru? Aku kan sudah punya semuanya di sini.' },
          { sp: 'Nico', portrait: 'nico', text: 'Hobi kamu keren kok — aku nggak nyuruh kamu berhenti main game atau baca manga. Tapi kalau kamu terus kabur dari hal yang terasa membosankan, kehadiranmu bakal gagal dan kamu bisa tidak naik kelas.' },
          { sp: 'Nico', portrait: 'nico', text: 'Coba pikir: tokoh utama mana yang ceritanya malah tamat gara-gara gagal absensi di kelas XI?' },
          { sp: 'Aurelia', portrait: 'aurelia_surprised', text: 'Ghhk—! T-Tidak naik kelas?! Itu... itu skenario Bad Ending paling memalukan sepanjang sejarah!' },
          { sp: 'Aurelia', portrait: 'aurelia_thoughtful', text: '...Tch. Menyebalkan sekali, kenapa ucapan seorang NPC malah masuk akal sih...' },
          { sp: 'Aurelia', portrait: 'aurelia_lazy', text: 'Dengar ya! Jangan harap aku tiba-tiba jadi siswi teladan yang langsung cinta PR matematika atau berhenti main game!' },
          { sp: 'Nico', portrait: 'nico', text: 'Nggak ada yang minta kamu berubah total dalam sehari kok. Cukup mulai datang ke sekolah lagi dan kerjakan tanggung jawabmu pelan-pelan.' },
          { sp: 'Aurelia', portrait: 'aurelia_dramatic', text: 'Hmph! Baiklah! Kalau begitu, mulai besok aku akan menganggap SMA Lentera Bangsa sebagai... "HARD-MODE SURVIVAL QUEST" baruku!' },
          { sp: 'Aurelia', portrait: 'aurelia_smug', text: 'Dan kau, Ketua Kelas Nico! Karena kau NPC pemanduku, pastikan bangkuku di pojok belakang tetap bersih besok pagi! Saksikan sang Tokoh Utama menaklukkan absensi pukul 07.00!' },
          { sp: 'Nico', portrait: 'nico', text: 'Siap, Sang Tokoh Utama. Jangan lupa pasang alarm ya — sampai ketemu besok di Kelas XI-A!' },
          { sp: 'Aurelia', portrait: 'aurelia_smug', text: 'Pfft! Alarm? Meremehkan sekali... tapi ya sudah, nanti kupasang tiga alarm. Sampai besok, NPC!' }
        ]
      }
    },
    en: {
      menu_arc2: 'ARC 02: SLOTH',
      arc2_badge: 'ARC 02 • SLOTH',
      time_day2_morning: 'Day 2 • Morning',
      time_day2_afternoon: 'Day 2 • Midday',
      time_day2_sunset: 'Day 2 • Afternoon',
      loc_estate_road: 'Dragon Hill Avenue (To Mansion)',
      loc_mansion_ext: 'Seven Dragons Mansion — Main Gate',
      loc_mansion_hall: 'Seven Dragons Mansion — Marble Hall',
      loc_mansion_library: 'Seven Dragons Mansion — Royal Library',
      loc_mansion_garden: 'Seven Dragons Mansion — Garden Labyrinth',
      loc_mansion_gameroom: "Seven Dragons Mansion — Aurelia's Game Room",
      loc_mansion_upper: 'Seven Dragons Mansion — Private Floor',
      loc_mansion_bedroom: "Aurelia's Private Bedroom",
      prompt_intercom: 'Use Aurelia Intercom',
      prompt_gate_panel: 'Open Grand Gate Panel',
      prompt_security_booth: 'Read Security Booth Note',
      prompt_gate_plaque: 'Read Gate Plaque',
      prompt_mural: 'Read Hall Poem Mural',
      prompt_statue: 'Activate {name}',
      prompt_read_book: 'Read {name}',
      prompt_pedestals: 'Arrange Books on Trilogy Pedestals',
      prompt_clue_sign: 'Read Garden Clue Plaque',
      prompt_gazebo_switch: 'Press Sun-Key Switch',
      prompt_arcade: 'Play "Protagonist Protocol"',
      prompt_master_lock: 'Open Private Floor Master Lock',
      prompt_obs_log: 'Review Mansion Observation Log',
      prompt_aurelia_room: 'Inspect {name}',
      puz_close: 'CLOSE',
      puz_hint: 'ASK AURELIA FOR A HINT',
      puz_unlock: 'UNLOCK',
      puz_reset: 'RESET',
      puz_retry: 'TRY AGAIN',
      puz_confirm: 'CONFIRM',
      ch1_kicker: 'ARC 02 — SLOTH',
      ch1_title: 'CHAPTER 1 COMPLETE',
      ch1_tagline: 'THE GAME IS ABOUT TO BEGIN.',
      ch1_copy: 'The towering iron gates of the Seven Dragons Mansion remain locked. Behind the golden intercom, Aurelia has just challenged Nico to her Grand Game.',
      ch1_btn: 'CONTINUE TO CHAPTER 2',
      ch2_kicker: 'ARC 02 — SLOTH',
      ch2_title: 'CHAPTER 2 COMPLETE',
      ch2_tagline: 'THE PROTAGONIST AWAITS.',
      ch2_copy: 'All six challenges of the Seven Dragons Mansion have been conquered. The heavy double doors to the self-proclaimed protagonist’s sanctuary swing open.',
      ch2_btn: 'CONTINUE TO CHAPTER 3',
      ch3_kicker: 'ARC 02 — SLOTH COMPLETE',
      ch3_title: 'THE SELF-PROCLAIMED MAIN CHARACTER',
      ch3_tagline: 'SLOTH → DILIGENCE',
      ch3_copy: 'Aurelia hasn’t lost an ounce of her theatrical flair, yet for the first time she agrees to turn her remarkable energy toward returning to SMA Lentera Bangsa.',
      ch3_btn_menu: 'RETURN TO MAIN MENU',
      ch3_btn_roam: 'EXPLORE ROOM & MANSION',
      quests: {
        100: { title: 'Find Aurelia', desc: 'Speak with Mr. Darmawan at the front of Classroom XI-A about Aurelia’s absences.' },
        101: { title: 'Find Aurelia', desc: 'Head out of SMA Lentera Bangsa and travel east along Kertabumi Main Street to Dragon Hill Avenue.' },
        102: { title: 'Seven Dragons Mansion', desc: 'Follow Dragon Hill Avenue east to Aurelia’s luxury family estate.' },
        103: { title: 'First Contact', desc: 'Approach the locked Grand Gate of the Seven Dragons Mansion and use the Gold Intercom.' },
        105: { title: 'Challenge 01 — The Grand Gate', desc: 'Count the dragon statues, rose beds, and golden lamps outside the gate, read the Security Booth note, and unlock the Gate Panel.' },
        106: { title: 'Enter the Mansion', desc: 'The Grand Gate is open! Walk across the luxury front courtyard to the mansion entrance.' },
        107: { title: 'Challenge 02 — Marble Hall', desc: 'Read the poem mural on the north wall, then activate the four elemental statues in the right sequence.' },
        108: { title: 'Challenge 03 — The Royal Library', desc: 'Enter the Royal Library to the east. Inspect the glowing books and arrange the Trilogy on the pedestals.' },
        109: { title: 'Challenge 04 — Garden Labyrinth', desc: 'Step through the secret bookshelf into the Garden Labyrinth. Follow blue lantern clues to the Gazebo Switch.' },
        110: { title: "Challenge 05 — Aurelia's Game Room", desc: 'Enter the Game Room east of the garden and clear the mini-game on the centerpiece Arcade Cabinet.' },
        111: { title: 'Challenge 06 — The Private Floor', desc: 'Head north into the Private Floor and unlock the Master Console using every clue discovered in the mansion.' },
        113: { title: 'Beyond the Game', desc: 'Walk up and speak with Aurelia beside her gaming battle station.' },
        114: { title: 'Arc 02 — Sloth Complete', desc: 'Aurelia agreed to return to school tomorrow! Feel free to explore the mansion or return to the menu.' }
      },
      story: {
        a2_ch1_intro: [
          { sp: 'Narrator', portrait: 'school', text: 'Day 2, 08:15 AM — Morning sunlight fills Classroom XI-A at SMA Lentera Bangsa as homeroom teacher Mr. Darmawan checks attendance.' },
          { sp: 'Mr. Darmawan', portrait: 'teacher_m', text: 'Hmm... Aurelia is absent again today? That makes nearly two full weeks without a valid excuse.' },
          { sp: 'Azzam', portrait: 'raka', text: 'Whoa, Aurelia skipped again, Sir? Her desk in the back corner has manga stickers all over it, yet she’s barely ever in it.' },
          { sp: 'Mr. Darmawan', portrait: 'teacher_m', text: 'I’m genuinely worried about her attendance and grades this term. Nico, as Class President of XI-A, could I ask a favor?' },
          { sp: 'Nico', portrait: 'nico', text: 'Of course, Sir. What do you need?' },
          { sp: 'Mr. Darmawan', portrait: 'teacher_m', text: 'I know Nesya has her hands full as Student Council President. So as Class President, could you visit Aurelia’s residence and persuade her to return to school?' },
          { sp: 'Nico', portrait: 'nico', text: 'Understood, Mr. Darmawan. I’ll visit her house and convince her to come back to class.' },
          { sp: 'Mr. Darmawan', portrait: 'teacher_m', text: 'Thank you, Nico. Here is her address: Dragon Hill Estate, just east past Kertabumi Main Street. Safe travels!' },
          { sp: 'Azzam', portrait: 'raka', text: 'Hold on—DRAGON HILL?! Nic, you realize Aurelia is from the legendary Seven Dragons family, right?! Her place isn’t a house, it’s a palace!' },
          { sp: 'Nico', portrait: 'nico', text: 'Haha, no matter how huge her house is, she’s still our classmate, Zam. I’ll head over there now!' }
        ],
        a2_nesya_encourage: [
          { sp: 'Nesya', portrait: 'nesya', text: 'Hey, Nico! I heard Mr. Darmawan gave you a Class President mission to bring Aurelia back to school?' },
          { sp: 'Nico', portrait: 'nico', text: 'Yep! She’s been skipping for almost two weeks. Still swamped with Student Council paperwork?' },
          { sp: 'Nesya', portrait: 'nesya', text: 'Totally buried in next week’s competition forms. Good luck, Mr. Class President! Word is Aurelia gets super theatrical about anime and games.' },
          { sp: 'Nico', portrait: 'nico', text: 'Haha, thanks, Madam Council President! Heading east down Kertabumi Street now.' }
        ],
        a2_mansion_arrive: [
          { sp: 'Nico', portrait: 'nico', text: 'Whoa... Azzam wasn’t exaggerating. This really is the Seven Dragons Mansion. Even the golden gate towers over my whole house!' },
          { sp: 'Nico', portrait: 'nico', text: 'The gate is locked tight. There’s a golden intercom panel on the right — let me press it and call Aurelia.' }
        ],
        a2_first_contact: [
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'Oh? A visitor? How unexpected.' },
          { sp: 'Nico', portrait: 'nico', text: 'I’m Nico. From SMA Lentera Bangsa.' },
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'OH! An NPC from my school?!' },
          { sp: 'Nico', portrait: 'nico', text: 'Uh... NPC? I’m your Class President from XI-A. Our teacher sent me to ask you to come back to school.' },
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'Pfft... Such a boring mission. "Return to school"? Sounds like a Level 1 tutorial fetch quest!' },
          { sp: 'Nico', portrait: 'nico', text: 'I’m serious, Aurelia. You’ve missed almost two weeks. At least open the gate so we can talk properly.' },
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'Very well, NPC. If you wish to meet the protagonist, you must first prove yourself!' },
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'I have prepared a GRAND GAME of six trials across the Seven Dragons Mansion! Clear them all... or march back to your tutorial zone! Mwahahaha!' },
          { sp: 'Nico', portrait: 'nico', text: 'She cut the intercom... and the gate is still locked. Looks like I really have to play her game.' }
        ],
        a2_ch2_start: [
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'Welcome to CHALLENGE 01: THE GRAND GATE! Prove you actually have eyes, Background NPC!' },
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'Observe the outer plaza and check the Security Booth note for the three-digit code. Stuck? Press my intercom to beg for a hint!' }
        ],
        a2_ch2_gate_clear: [
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'Oh?! You actually cracked the gate?! Not bad for a tutorial NPC! Remember the Golden Gate Plaque — you’ll need it later!' },
          { sp: 'Aurelia (Intercom)', portrait: 'aurelia_screen', text: 'Step onto the grounds and face CHALLENGE 02 inside the Marble Hall!' }
        ],
        a2_ch2_hall_enter: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Welcome to the Seven Dragons Marble Hall! Behold the four elemental statues standing guard!' },
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Activate them in the exact sequence hidden in the north wall poem! Mess it up and it resets, NPC!' }
        ],
        a2_ch2_hall_clear: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Tch! You solved my poetic cipher?! Fine — all four statues bowed, so the east door to the Royal Library is unlocked!' },
          { sp: 'Nico', portrait: 'nico', text: 'An emblem lit up in the center of the hall: "EMBLEM II — FOUR (4)". Better remember that.' }
        ],
        a2_ch2_lib_enter: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Welcome to the Royal Library! Within these walls rests the greatest literature ever written: my favorite trilogy!' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Inspect the glowing books on the tables, read their blurbs, and arrange Volumes 1, 2, and 3 on the pedestals! And NO boring school textbooks!' }
        ],
        a2_ch2_lib_clear: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'WHOA! You arranged the "Couch Hero" trilogy without touching that awful Algebra book?! Hmph, your taste just leveled up, NPC!' },
          { sp: 'Nico', portrait: 'nico', text: 'The hidden bookshelf slid open! Inside it reads: "EMBLEM III — THREE (3)". It leads straight to the Mansion Garden!' }
        ],
        a2_ch2_garden_enter: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'CHALLENGE 04: THE GARDEN LABYRINTH! Try not to get lost in our giant manicured hedges, NPC!' },
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Free tip from the Game Master: blue lanterns tell the truth better than flashy gold ones. Reach the Sun Gazebo to the east!' }
        ],
        a2_ch2_garden_clear: [
          { sp: 'Aurelia (Speaker)', portrait: 'aurelia_screen', text: 'Huh?! You navigated my maze already?! Alright, fine — the door to my favorite sanctuary, the GAME ROOM, is now open!' },
          { sp: 'Nico', portrait: 'nico', text: 'The gazebo plaque reads: "EMBLEM IV — SEVEN (7)". Now let’s check out the Game Room to the east!' }
        ],
        a2_ch2_game_enter: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Heh... welcome to my sacred domain: AURELIA’S GAME ROOM! Manga shelves, limited figures, triple-monitor rig, and my pride and joy — the arcade!' },
          { sp: 'Nico', portrait: 'nico', text: 'Whoa... everything here is super organized and high-tech. She pours an unbelievable amount of effort into this place.' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Impressed, NPC? Step up to the centerpiece Arcade Cabinet and clear "Protagonist Protocol" if you dare!' }
        ],
        a2_ch2_game_clear: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'W-WHAT?! A classmate NPC just cleared all three stages of Protagonist Protocol?! Impossible! Must be a glitch!' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Grr... fine! The VIP corridor to the Private Floor is unlocked. One last lock guards my bedroom door!' }
        ],
        a2_ch2_upper_enter: [
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Behold CHALLENGE 06 — THE PRIVATE FLOOR! Only someone who truly paid attention across my entire mansion can open the Master Lock!' },
          { sp: 'Aurelia (Monitor)', portrait: 'aurelia_screen', text: 'Forgot something? Check the Observation Log terminal to the left of my door. Show me you aren’t a forgetful NPC!' }
        ],
        a2_ch2_final_unlock: [
          { sp: 'Aurelia (Behind Door)', portrait: 'aurelia_surprised', text: 'W-WAIT A SECOND! THE MASTER LOCK OPENED?! THAT NPC ACTUALLY CLEARED ALL SIX STAGES?!' },
          { sp: 'Nico', portrait: 'nico', text: 'The bedroom door unlocked! Now I can finally talk to Aurelia face-to-face.' }
        ],
        a2_ch3_enter: [
          { sp: 'Nico', portrait: 'nico', text: 'So this is Aurelia’s private bedroom... ultra-luxurious, packed with gaming monitors, manga shelves, anime figures, and snacks everywhere.' },
          { sp: 'Nico', portrait: 'nico', text: 'There she is right by her gaming desk. Let me go talk to her.' }
        ],
        a2_ch3_confrontation: [
          { sp: 'Aurelia', portrait: 'aurelia_surprised', text: 'W-Wait! How did an ordinary NPC breeze through the Seven Dragons Gate, Marble Hall, Royal Library, Labyrinth, AND my arcade high score?!' },
          { sp: 'Aurelia', portrait: 'aurelia_smug', text: 'Ahem... I mean! Hmph! Well done, Tutorial NPC Nico. I hereby promote you to Recurring Side Character!' },
          { sp: 'Nico', portrait: 'nico', text: 'Haha, honored by the promotion, Aurelia. Seriously though, I came on behalf of Class XI-A. Mr. Darmawan is worried because you’ve skipped almost two weeks of school.' },
          { sp: 'Aurelia', portrait: 'aurelia_lazy', text: 'Siiigh... I knew it. School is SO boring, Nico! Waking up early, sitting in rows, grinding dull worksheets... pure filler episodes!' },
          { sp: 'Aurelia', portrait: 'aurelia_dramatic', text: 'Compare that to THIS! Last night I stayed up until 3 AM beating a secret boss hitless, engineered a six-stage mansion game, and indexed 400 manga volumes!' },
          { sp: 'Nico', portrait: 'nico', text: 'That’s actually what stood out to me the whole way through your mansion, Aurelia.' },
          { sp: 'Aurelia', portrait: 'aurelia_surprised', text: 'Huh? What do you mean, NPC?' },
          { sp: 'Nico', portrait: 'nico', text: 'You’re genuinely brilliant and capable of insane dedication. You’ll spend hours mastering hard mechanics, coding security locks, and solving complex puzzles when it’s something you enjoy.' },
          { sp: 'Nico', portrait: 'nico', text: 'It’s not that you can’t work hard... you just refuse to use that same effort for ordinary responsibilities like school.' },
          { sp: 'Aurelia', portrait: 'aurelia_thoughtful', text: '...Hmph. What’s wrong with only doing things I find fun? I already have everything I could ever want right here.' },
          { sp: 'Nico', portrait: 'nico', text: 'Your hobbies are awesome — nobody’s asking you to quit gaming or manga. But if you dodge every boring responsibility, your attendance fails and you could be held back.' },
          { sp: 'Nico', portrait: 'nico', text: 'Think about it: what kind of main character lets their whole story arc end because they flunked Grade XI attendance?' },
          { sp: 'Aurelia', portrait: 'aurelia_surprised', text: 'Ghhk—! H-Held back a grade?! That’s... that’s the most embarrassing Bad Ending imaginable!' },
          { sp: 'Aurelia', portrait: 'aurelia_thoughtful', text: '...Tch. Annoying. Why does an NPC have to make such a painfully logical point...' },
          { sp: 'Aurelia', portrait: 'aurelia_lazy', text: 'Listen carefully! Don’t expect me to suddenly turn into a perfect honor student who loves math homework or gives up gaming!' },
          { sp: 'Nico', portrait: 'nico', text: 'Nobody expects you to change overnight. Just start showing up to class more consistently and handle your schoolwork step by step.' },
          { sp: 'Aurelia', portrait: 'aurelia_dramatic', text: 'Hmph! Fine! Starting tomorrow, I officially declare SMA Lentera Bangsa to be my brand-new "HARD-MODE SURVIVAL QUEST"!' },
          { sp: 'Aurelia', portrait: 'aurelia_smug', text: 'And you, Class President Nico! As my designated guide NPC, make sure my back-corner seat is spotless tomorrow morning! Watch the Protagonist speedrun 7:00 AM attendance!' },
          { sp: 'Nico', portrait: 'nico', text: 'You got it, Protagonist. Just remember to set an alarm — see you tomorrow in Class XI-A!' },
          { sp: 'Aurelia', portrait: 'aurelia_smug', text: 'Pfft! An alarm? How insulting... fine, I’ll set three. See you tomorrow, NPC!' }
        ]
      }
    }
  };

  function mergeI18N() {
    ['id', 'en'].forEach(lang => {
      const src = ARC2_I18N[lang];
      const dst = I18N[lang];
      Object.keys(src).forEach(k => {
        if (k === 'quests' || k === 'story') {
          Object.assign(dst[k], src[k]);
        } else {
          dst[k] = src[k];
        }
      });
    });
  }

  /* ==========================================================================
     2. PIXEL-ART GENERATOR EXTENSIONS (Aurelia, Teacher, Mansion Tiles & Props)
     ========================================================================== */
  function extendPixelArt() {
    const px = (ctx, x, y, w, h, c) => PixelArt.px(ctx, x, y, w, h, c);
    const mkTile = (name, fn) => {
      const { c, ctx } = PixelArt.makeCanvas(16, 16);
      fn(ctx);
      PixelArt.tiles[name] = c;
    };
    const mkProp = (name, w, h, fn) => {
      const { c, ctx } = PixelArt.makeCanvas(w, h);
      fn(ctx, w, h);
      PixelArt.props[name] = c;
    };

    // --- NEW LUXURY MANSION & ESTATE TILES ---
    mkTile('stone_driveway', ctx => {
      px(ctx, 0, 0, 16, 16, '#cec4b4');
      px(ctx, 0, 0, 16, 1, '#a89c88');
      px(ctx, 0, 8, 16, 1, '#a89c88');
      px(ctx, 0, 0, 1, 8, '#a89c88');
      px(ctx, 8, 8, 1, 8, '#a89c88');
      px(ctx, 2, 2, 11, 5, '#dfd6c7');
      px(ctx, 9, 10, 6, 5, '#dfd6c7');
      px(ctx, 1, 10, 6, 5, '#d6ccb9');
    });

    mkTile('marble_white', ctx => {
      px(ctx, 0, 0, 16, 16, '#f7f3eb');
      px(ctx, 0, 0, 8, 8, '#ebe3d5');
      px(ctx, 8, 8, 8, 8, '#ebe3d5');
      px(ctx, 0, 0, 16, 1, '#d6c8b0');
      px(ctx, 0, 0, 1, 16, '#d6c8b0');
      px(ctx, 2, 3, 4, 1, '#fffdf7');
      px(ctx, 10, 11, 4, 1, '#fffdf7');
      px(ctx, 11, 3, 2, 2, '#e3d5bc');
    });

    mkTile('marble_gold', ctx => {
      ctx.drawImage(PixelArt.tiles.marble_white, 0, 0);
      px(ctx, 1, 1, 14, 1, '#e6b84c');
      px(ctx, 1, 14, 14, 1, '#e6b84c');
      px(ctx, 1, 1, 1, 14, '#e6b84c');
      px(ctx, 14, 1, 1, 14, '#e6b84c');
    });

    mkTile('carpet_royal', ctx => {
      px(ctx, 0, 0, 16, 16, '#8f2433');
      px(ctx, 1, 0, 1, 16, '#e6b84c');
      px(ctx, 14, 0, 1, 16, '#e6b84c');
      px(ctx, 3, 2, 10, 12, '#a32c3d');
      px(ctx, 6, 6, 4, 4, '#b83548');
    });

    mkTile('carpet_purple', ctx => {
      px(ctx, 0, 0, 16, 16, '#462c6e');
      px(ctx, 0, 1, 16, 1, '#d9ad42');
      px(ctx, 0, 14, 16, 1, '#d9ad42');
      px(ctx, 3, 3, 10, 10, '#573885');
      px(ctx, 7, 7, 2, 2, '#8a66bd');
    });

    mkTile('mahogany_floor', ctx => {
      px(ctx, 0, 0, 16, 16, '#6e3d23');
      px(ctx, 0, 0, 16, 1, '#4f2814');
      px(ctx, 0, 8, 16, 1, '#4f2814');
      px(ctx, 4, 0, 1, 8, '#5c311a');
      px(ctx, 12, 8, 1, 8, '#5c311a');
      px(ctx, 1, 2, 5, 2, '#824b2c');
      px(ctx, 8, 10, 5, 2, '#824b2c');
    });

    mkTile('gravel_luxury', ctx => {
      px(ctx, 0, 0, 16, 16, '#dfd3ba');
      px(ctx, 2, 3, 2, 2, '#cbbba0');
      px(ctx, 10, 6, 2, 1, '#ede4d1');
      px(ctx, 5, 11, 3, 2, '#cbbba0');
      px(ctx, 12, 12, 2, 2, '#ede4d1');
    });

    mkTile('hedge_wall', ctx => {
      px(ctx, 0, 0, 16, 16, '#1f4d28');
      px(ctx, 0, 0, 16, 10, '#2e6e36');
      px(ctx, 1, 1, 6, 5, '#469447');
      px(ctx, 8, 2, 7, 5, '#3b823f');
      px(ctx, 3, 2, 3, 2, '#6ec25d');
      px(ctx, 10, 3, 3, 2, '#5cb051');
      px(ctx, 0, 11, 16, 2, '#1a3f21');
      px(ctx, 2, 13, 4, 2, '#285c2f');
      px(ctx, 9, 13, 5, 2, '#285c2f');
    });

    mkTile('gameroom_floor', ctx => {
      px(ctx, 0, 0, 16, 16, '#231f33');
      px(ctx, 0, 0, 16, 1, '#302a45');
      px(ctx, 0, 0, 1, 16, '#302a45');
      px(ctx, 2, 2, 12, 12, '#29243b');
      px(ctx, 7, 7, 2, 2, '#3a3354');
    });

    mkTile('gameroom_rgb', ctx => {
      ctx.drawImage(PixelArt.tiles.gameroom_floor, 0, 0);
      px(ctx, 0, 7, 16, 2, '#8a4fff');
      px(ctx, 2, 7, 5, 2, '#4de8ff');
      px(ctx, 10, 7, 4, 2, '#ff59b4');
    });

    mkTile('bedroom_luxury', ctx => {
      px(ctx, 0, 0, 16, 16, '#3b2d52');
      px(ctx, 0, 0, 8, 8, '#463661');
      px(ctx, 8, 8, 8, 8, '#463661');
      px(ctx, 0, 0, 16, 1, '#2d2140');
      px(ctx, 2, 2, 2, 2, '#5a477a');
    });

    mkTile('wall_mansion', ctx => {
      px(ctx, 0, 0, 16, 16, '#f4ebd8');
      px(ctx, 0, 0, 16, 2, '#d4a842');
      px(ctx, 0, 9, 16, 1, '#c9a659');
      px(ctx, 0, 10, 16, 5, '#e0d2b8');
      px(ctx, 0, 15, 16, 1, '#7a5c38');
      px(ctx, 4, 3, 8, 5, '#ebe0ca');
    });

    mkTile('wall_library', ctx => {
      px(ctx, 0, 0, 16, 16, '#5c331c');
      px(ctx, 0, 0, 16, 2, '#c99a3e');
      px(ctx, 2, 3, 12, 10, '#784628');
      px(ctx, 4, 5, 8, 6, '#63371e');
      px(ctx, 0, 14, 16, 2, '#3d2010');
    });

    mkTile('wall_gameroom', ctx => {
      px(ctx, 0, 0, 16, 16, '#1c182b');
      px(ctx, 0, 2, 16, 2, '#4de8ff');
      px(ctx, 0, 12, 16, 2, '#c44dff');
      px(ctx, 4, 5, 8, 6, '#2a2342');
    });

    mkTile('wall_bedroom', ctx => {
      px(ctx, 0, 0, 16, 16, '#2c2240');
      px(ctx, 0, 0, 16, 2, '#e6b84c');
      px(ctx, 0, 11, 16, 1, '#9c78db');
      px(ctx, 0, 12, 16, 4, '#3e3059');
    });

    // --- NEW MANSION & OTAKU PROPS ---
    mkProp('gold_lamp', 14, 44, ctx => {
      ctx.fillStyle = 'rgba(20,16,28,0.28)';
      ctx.fillRect(3, 41, 8, 3);
      px(ctx, 4, 36, 6, 6, '#363d47');
      px(ctx, 5, 37, 4, 3, '#d4a238');
      px(ctx, 6, 11, 2, 26, '#2f3640');
      px(ctx, 3, 5, 8, 7, '#d4a238');
      px(ctx, 4, 6, 6, 5, '#fff3b0');
      px(ctx, 5, 2, 4, 3, '#b88524');
    });

    mkProp('dragon_statue', 26, 40, ctx => {
      ctx.fillStyle = 'rgba(20,16,28,0.28)';
      ctx.beginPath(); ctx.ellipse(13, 37, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
      // Marble Pedestal
      px(ctx, 3, 25, 20, 12, '#cfc6b6');
      px(ctx, 2, 23, 22, 3, '#e8e0d0');
      px(ctx, 2, 35, 22, 3, '#b5aa98');
      px(ctx, 6, 27, 14, 6, '#dfd7c7');
      px(ctx, 10, 29, 6, 2, '#d4a238');
      // Sculpted Dragon Figurine on Pedestal
      px(ctx, 8, 12, 10, 11, '#b8c0c9');
      px(ctx, 10, 13, 6, 9, '#dce3eb');
      px(ctx, 4, 9, 6, 8, '#9da7b3'); // left wing
      px(ctx, 16, 9, 6, 8, '#9da7b3'); // right wing
      px(ctx, 9, 5, 8, 7, '#dce3eb'); // head
      px(ctx, 8, 3, 2, 3, '#d4a238'); // horn L
      px(ctx, 16, 3, 2, 3, '#d4a238'); // horn R
      px(ctx, 11, 7, 1, 1, '#f4b41b');
      px(ctx, 14, 7, 1, 1, '#f4b41b');
    });

    mkProp('rose_bed', 42, 18, ctx => {
      ctx.fillStyle = 'rgba(20,16,28,0.22)';
      ctx.fillRect(2, 15, 38, 3);
      px(ctx, 1, 9, 40, 7, '#dfd7c5');
      px(ctx, 0, 8, 42, 2, '#f5eee0');
      px(ctx, 2, 5, 38, 5, '#2b6b33');
      for (let x = 4; x < 37; x += 6) {
        px(ctx, x, 3, 4, 4, '#3e8c45');
        px(ctx, x + 1, 2, 2, 2, (x % 12 === 4) ? '#e03b54' : '#ffcf5c');
      }
    });

    mkProp('intercom_terminal', 18, 30, ctx => {
      ctx.fillStyle = 'rgba(20,16,28,0.28)';
      ctx.fillRect(3, 27, 12, 3);
      px(ctx, 6, 14, 6, 14, '#3c4452');
      px(ctx, 4, 24, 10, 4, '#2a303b');
      px(ctx, 2, 2, 14, 14, '#d4a238');
      px(ctx, 3, 3, 12, 12, '#242b38');
      px(ctx, 4, 4, 10, 7, '#5be0ff');
      px(ctx, 5, 5, 8, 2, '#b8f4ff');
      px(ctx, 5, 12, 3, 2, '#f4b41b');
      px(ctx, 10, 12, 3, 2, '#4ce07a');
    });

    mkProp('marble_pillar', 20, 46, ctx => {
      ctx.fillStyle = 'rgba(20,16,28,0.22)';
      ctx.fillRect(2, 42, 16, 4);
      px(ctx, 2, 38, 16, 6, '#d9cfc0');
      px(ctx, 4, 8, 12, 30, '#f2ebdc');
      px(ctx, 6, 8, 2, 30, '#ffffff');
      px(ctx, 12, 8, 2, 30, '#ded3bf');
      px(ctx, 1, 2, 18, 6, '#e8dec8');
      px(ctx, 2, 6, 16, 2, '#d4a238');
    });

    const mkElementStatue = (name, gemCol, accentCol, iconFn) => {
      mkProp(name, 26, 38, ctx => {
        ctx.fillStyle = 'rgba(20,16,28,0.25)';
        ctx.beginPath(); ctx.ellipse(13, 35, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
        px(ctx, 3, 22, 20, 13, '#ded5c5');
        px(ctx, 2, 20, 22, 3, '#f2ead8');
        px(ctx, 5, 24, 16, 8, '#ebe3d3');
        px(ctx, 9, 26, 8, 4, gemCol);
        // Sculpted Bust / Emblem Pedestal Top
        px(ctx, 7, 5, 12, 15, '#e6dfd1');
        px(ctx, 8, 6, 10, 13, '#f7f2e8');
        px(ctx, 6, 4, 14, 2, accentCol);
        iconFn(ctx);
      });
    };
    mkElementStatue('statue_leaf', '#45a84e', '#6ad46e', ctx => {
      px(ctx, 10, 8, 6, 7, '#45a84e');
      px(ctx, 11, 9, 4, 4, '#8ae67e');
      px(ctx, 12, 15, 2, 3, '#2f7a38');
    });
    mkElementStatue('statue_sun', '#f0a828', '#ffe066', ctx => {
      px(ctx, 10, 9, 6, 6, '#f0a828');
      px(ctx, 11, 10, 4, 4, '#fff29c');
      px(ctx, 12, 7, 2, 2, '#f0a828'); px(ctx, 12, 15, 2, 2, '#f0a828');
      px(ctx, 8, 11, 2, 2, '#f0a828'); px(ctx, 16, 11, 2, 2, '#f0a828');
    });
    mkElementStatue('statue_moon', '#5a9be0', '#a8d8ff', ctx => {
      px(ctx, 9, 8, 7, 8, '#5a9be0');
      px(ctx, 12, 9, 5, 6, '#f7f2e8');
      px(ctx, 10, 9, 2, 6, '#b8e0ff');
    });
    mkElementStatue('statue_star', '#9e5ce6', '#d8a8ff', ctx => {
      px(ctx, 12, 7, 2, 10, '#9e5ce6');
      px(ctx, 8, 11, 10, 2, '#9e5ce6');
      px(ctx, 10, 9, 6, 6, '#d8a8ff');
      px(ctx, 12, 11, 2, 2, '#ffffff');
    });

    mkProp('wall_mural', 68, 28, ctx => {
      px(ctx, 0, 0, 68, 26, '#c99634');
      px(ctx, 2, 2, 64, 22, '#3a223b');
      px(ctx, 4, 4, 60, 18, '#4e2f52');
      // Four tiny elemental icons in order hint
      px(ctx, 10, 8, 8, 8, '#45a84e');
      px(ctx, 24, 8, 8, 8, '#f0a828');
      px(ctx, 38, 8, 8, 8, '#5a9be0');
      px(ctx, 52, 8, 8, 8, '#9e5ce6');
      px(ctx, 10, 18, 48, 2, '#ffe082');
    });

    mkProp('royal_bookshelf', 32, 38, ctx => {
      ctx.fillStyle = 'rgba(20,12,8,0.24)'; ctx.fillRect(1, 35, 30, 3);
      px(ctx, 0, 1, 32, 35, '#592e17');
      px(ctx, 2, 3, 28, 31, '#3b1e0e');
      px(ctx, 0, 0, 32, 3, '#c99634');
      const cols = ['#c94834', '#3b73a8', '#48944c', '#e6b137', '#8f52b8', '#e6dec8'];
      for (let r = 0; r < 4; r++) {
        const y = 4 + r * 7;
        px(ctx, 2, y + 5, 28, 2, '#7d4424');
        for (let i = 0; i < 8; i++) {
          px(ctx, 3 + i * 3 + (i > 3 ? 2 : 0), y + 1, 2, 4, cols[(r * 3 + i) % cols.length]);
        }
      }
    });

    mkProp('reading_table', 40, 26, ctx => {
      ctx.fillStyle = 'rgba(20,12,8,0.22)'; ctx.fillRect(2, 23, 36, 3);
      px(ctx, 1, 5, 38, 15, '#5e3119');
      px(ctx, 2, 6, 36, 11, '#854928');
      px(ctx, 4, 8, 32, 7, '#2d5c45'); // emerald banker's felt inlay
      // Brass lamp
      px(ctx, 30, 2, 6, 5, '#47a86b');
      px(ctx, 32, 7, 2, 4, '#d4a238');
    });

    mkProp('book_pedestal', 20, 28, ctx => {
      ctx.fillStyle = 'rgba(20,12,8,0.22)'; ctx.fillRect(2, 25, 16, 3);
      px(ctx, 4, 10, 12, 16, '#6e3c20');
      px(ctx, 2, 6, 16, 7, '#8f502c');
      px(ctx, 4, 7, 12, 5, '#8f2433');
      px(ctx, 3, 23, 14, 3, '#c99634');
    });

    const mkBook = (name, col, hi) => {
      mkProp(name, 14, 14, ctx => {
        px(ctx, 2, 3, 10, 9, '#2b180d');
        px(ctx, 3, 4, 8, 7, col);
        px(ctx, 4, 5, 6, 2, hi);
        px(ctx, 3, 10, 8, 1, '#fff5dc');
      });
    };
    mkBook('book_crimson', '#c94834', '#ff9482');
    mkBook('book_emerald', '#3f8a4c', '#88e697');
    mkBook('book_sapphire', '#3568a8', '#8cc2ff');
    mkBook('book_decoy', '#707480', '#b5bac7');

    mkProp('garden_lamp_blue', 14, 36, ctx => {
      ctx.fillStyle = 'rgba(16,24,18,0.26)'; ctx.fillRect(3, 33, 8, 3);
      px(ctx, 6, 11, 2, 23, '#2f3845');
      px(ctx, 3, 5, 8, 7, '#2f3845');
      px(ctx, 4, 6, 6, 5, '#66ebff');
      px(ctx, 5, 7, 4, 3, '#d6fbff');
    });

    mkProp('garden_lamp_gold', 14, 36, ctx => {
      ctx.fillStyle = 'rgba(16,24,18,0.26)'; ctx.fillRect(3, 33, 8, 3);
      px(ctx, 6, 11, 2, 23, '#4a3d2c');
      px(ctx, 3, 5, 8, 7, '#b88524');
      px(ctx, 4, 6, 6, 5, '#ffe078');
    });

    mkProp('gazebo_switch', 26, 30, ctx => {
      ctx.fillStyle = 'rgba(16,24,18,0.24)';
      ctx.beginPath(); ctx.ellipse(13, 27, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
      px(ctx, 5, 14, 16, 13, '#e3dac8');
      px(ctx, 4, 12, 18, 3, '#f5eee0');
      px(ctx, 8, 5, 10, 8, '#d4a238');
      px(ctx, 10, 7, 6, 4, '#fff29c');
    });

    mkProp('gaming_pc_triple', 68, 34, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.35)'; ctx.fillRect(2, 30, 64, 4);
      // Sleek black RGB gaming desk
      px(ctx, 2, 14, 64, 15, '#1f1c2e');
      px(ctx, 2, 14, 64, 2, '#9b5cff'); // RGB strip!
      px(ctx, 4, 24, 4, 8, '#171424');
      px(ctx, 60, 24, 4, 8, '#171424');
      // Triple glowing monitors
      [[6, 3, '#4de8ff'], [24, 2, '#ff59b4'], [42, 3, '#8f6eff']].forEach(([mx, my, glow]) => {
        px(ctx, mx, my, 16, 11, '#12101c');
        px(ctx, mx + 1, my + 1, 14, 8, glow);
        px(ctx, mx + 3, my + 3, 8, 3, '#ffffff');
        px(ctx, mx + 7, my + 11, 2, 3, '#3b3552');
      });
      // RGB Mechanical Keyboard & Mouse
      px(ctx, 22, 18, 18, 4, '#2d2742');
      px(ctx, 23, 19, 16, 2, '#4de8ff');
      px(ctx, 43, 19, 4, 3, '#ff59b4');
      // RGB Tower PC on right
      px(ctx, 56, 6, 9, 14, '#141121');
      px(ctx, 57, 8, 3, 10, '#4de8ff');
      px(ctx, 61, 8, 3, 10, '#ff59b4');
    });

    mkProp('arcade_cabinet', 28, 42, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.35)'; ctx.fillRect(2, 38, 24, 4);
      px(ctx, 2, 2, 24, 37, '#2d1c4d');
      px(ctx, 3, 3, 22, 6, '#ff59b4'); // marquee header
      px(ctx, 5, 5, 18, 2, '#fff59c');
      // CRT Arcade Screen
      px(ctx, 4, 11, 20, 13, '#110d1c');
      px(ctx, 5, 12, 18, 11, '#39c6e8');
      px(ctx, 7, 14, 5, 5, '#ffe066');
      px(ctx, 15, 16, 5, 4, '#ff59b4');
      // Control Deck (Joystick + RGB buttons)
      px(ctx, 2, 24, 24, 5, '#4c327d');
      px(ctx, 6, 25, 2, 3, '#ff4d6d');
      px(ctx, 13, 26, 2, 2, '#4de8ff');
      px(ctx, 17, 26, 2, 2, '#ffe066');
      px(ctx, 21, 26, 2, 2, '#62e879');
      // Lower cabinet art
      px(ctx, 4, 30, 20, 8, '#1e1336');
      px(ctx, 10, 32, 8, 4, '#f4b41b');
    });

    mkProp('figure_case', 26, 38, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.28)'; ctx.fillRect(2, 35, 22, 3);
      px(ctx, 2, 2, 22, 34, '#242038');
      px(ctx, 4, 4, 18, 28, '#9fdff5');
      px(ctx, 5, 5, 16, 26, '#c8f0ff');
      for (let r = 0; r < 3; r++) {
        const y = 6 + r * 9;
        px(ctx, 4, y + 7, 18, 2, '#463f66');
        px(ctx, 7, y + 2, 4, 5, r === 0 ? '#ff59b4' : r === 1 ? '#5942a8' : '#f0a828');
        px(ctx, 15, y + 2, 4, 5, r === 0 ? '#42b8e8' : r === 1 ? '#e85842' : '#4cb55c');
      }
    });

    mkProp('manga_shelf', 30, 36, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.28)'; ctx.fillRect(2, 33, 26, 3);
      px(ctx, 1, 2, 28, 32, '#2d2442');
      px(ctx, 3, 4, 24, 28, '#1a1429');
      const cols = ['#ff6b8b', '#4de8ff', '#ffe066', '#9b6eff', '#62e879', '#ffffff'];
      for (let r = 0; r < 4; r++) {
        const y = 5 + r * 7;
        px(ctx, 3, y + 5, 24, 2, '#473966');
        for (let i = 0; i < 7; i++) {
          px(ctx, 4 + i * 3, y + 1, 2, 4, cols[(r * 2 + i) % cols.length]);
        }
      }
    });

    mkProp('anime_poster', 20, 26, ctx => {
      px(ctx, 0, 0, 20, 26, '#f4b41b');
      px(ctx, 2, 2, 16, 22, '#2c1f52');
      px(ctx, 4, 4, 12, 10, '#ff59b4');
      px(ctx, 7, 6, 6, 6, '#ffe066');
      px(ctx, 4, 16, 12, 5, '#4de8ff');
    });

    mkProp('beanbag_purple', 24, 20, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.28)';
      ctx.beginPath(); ctx.ellipse(12, 17, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6c44a8';
      ctx.beginPath(); ctx.ellipse(12, 11, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#8b62cc';
      ctx.beginPath(); ctx.ellipse(11, 9, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
    });

    mkProp('snack_table', 34, 22, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.26)'; ctx.fillRect(2, 19, 30, 3);
      px(ctx, 2, 6, 30, 12, '#3c2e54');
      px(ctx, 3, 7, 28, 9, '#574478');
      // Colorful snack bags, soda cans, handheld console!
      px(ctx, 6, 8, 6, 6, '#e85242'); // chip bag
      px(ctx, 7, 9, 4, 2, '#ffe066');
      px(ctx, 14, 9, 3, 5, '#4de8ff'); // energy drink can
      px(ctx, 19, 8, 4, 6, '#62e879'); // soda
      px(ctx, 24, 10, 6, 4, '#242030'); // handheld console
      px(ctx, 25, 11, 4, 2, '#ff59b4');
    });

    mkProp('luxury_king_bed', 48, 44, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.3)'; ctx.fillRect(2, 40, 44, 4);
      // Ornate gold & royal-purple headboard
      px(ctx, 2, 2, 44, 40, '#4a2b6b');
      px(ctx, 1, 1, 46, 6, '#d4a238');
      px(ctx, 4, 7, 40, 33, '#faf4ff');
      // Twin plush pillows
      px(ctx, 6, 8, 16, 8, '#ffffff');
      px(ctx, 26, 8, 16, 8, '#ffffff');
      px(ctx, 8, 10, 12, 4, '#e9dcff');
      px(ctx, 28, 10, 12, 4, '#e9dcff');
      // Rumpled royal lavender & gold-trimmed duvet (luxurious + lived-in!)
      px(ctx, 4, 18, 40, 22, '#6947a8');
      px(ctx, 4, 18, 40, 4, '#9270d4');
      px(ctx, 4, 22, 40, 2, '#f4b41b');
      px(ctx, 18, 25, 16, 12, '#7b58bd');
      // Plushie sitting on corner of bed
      px(ctx, 35, 14, 6, 6, '#ff9eb5');
      px(ctx, 36, 15, 1, 1, '#241812');
      px(ctx, 39, 15, 1, 1, '#241812');
    });

    mkProp('wall_monitor', 26, 20, ctx => {
      px(ctx, 0, 0, 26, 18, '#262038');
      px(ctx, 2, 2, 22, 13, '#4de8ff');
      px(ctx, 4, 4, 18, 3, '#c8f8ff');
      px(ctx, 6, 9, 14, 2, '#1f2d45');
      px(ctx, 10, 16, 6, 2, '#f4b41b');
    });

    mkProp('master_lock_console', 26, 30, ctx => {
      ctx.fillStyle = 'rgba(10,6,20,0.3)'; ctx.fillRect(3, 27, 20, 3);
      px(ctx, 4, 12, 18, 16, '#362a4f');
      px(ctx, 2, 2, 22, 14, '#d4a238');
      px(ctx, 4, 4, 18, 10, '#1a142b');
      px(ctx, 5, 5, 3, 4, '#f4b41b');
      px(ctx, 9, 5, 3, 4, '#4de8ff');
      px(ctx, 13, 5, 3, 4, '#62e879');
      px(ctx, 17, 5, 3, 4, '#ff59b4');
      px(ctx, 6, 11, 14, 2, '#fff5dc');
    });

    // --- NEW CHARACTER SPRITES: AURELIA & PAK DARMAWAN (4 dirs x 4 frames) ---
    function buildAureliaSprite() {
      const frames = [[], [], [], []];
      for (let dir = 0; dir < 4; dir++) {
        for (let f = 0; f < 4; f++) {
          const { c, ctx } = PixelArt.makeCanvas(20, 24);
          const ox = 2;
          const yOff = (f === 1 || f === 3) ? -1 : 0;
          const step = f === 1 ? -1 : (f === 3 ? 1 : 0);

          // Ground shadow
          ctx.fillStyle = 'rgba(20, 12, 28, 0.3)';
          ctx.beginPath(); ctx.ellipse(ox + 8, 22, 5, 2, 0, 0, Math.PI * 2); ctx.fill();

          // Long wavy royal-indigo back hair silhouette
          if (dir !== 1) {
            px(ctx, ox + 2, 5 + yOff, 12, 12, '#3a2978');
            px(ctx, ox + 1, 9 + yOff, 3, 8, '#5942a8');
            px(ctx, ox + 12, 9 + yOff, 3, 8, '#5942a8');
          }

          // Stylish knee-socks, dark-purple pleated skirt & gamer sneakers
          px(ctx, ox + 4, 15 + yOff, 8, 4, '#2c2247');
          px(ctx, ox + 4, 18 + yOff, 8, 1, '#f4b41b'); // gold skirt trim
          px(ctx, ox + 5, 19 + yOff + (step > 0 ? 1 : 0), 2, 2, '#f5d2b5');
          px(ctx, ox + 9, 19 + yOff + (step < 0 ? 1 : 0), 2, 2, '#f5d2b5');
          px(ctx, ox + 5, 20 + (step > 0 ? 1 : 0), 2, 2, '#3d2b66');
          px(ctx, ox + 9, 20 + (step < 0 ? 1 : 0), 2, 2, '#3d2b66');

          // Oversized Royal-Violet & Gold-Trimmed Gamer Hoodie/Cardigan + white inner shirt
          px(ctx, ox + 4, 11 + yOff, 8, 5, '#4b338a');
          px(ctx, ox + 6, 11 + yOff, 4, 4, '#faf6ff');
          px(ctx, ox + 7, 12 + yOff, 2, 2, '#f4b41b'); // gold dragon-emblem pin
          // Sleeves
          px(ctx, ox + 2, 11 + yOff + step, 2, 5, '#4b338a');
          px(ctx, ox + 2, 15 + yOff + step, 2, 2, '#f5d2b5');
          px(ctx, ox + 12, 11 + yOff - step, 2, 5, '#4b338a');
          px(ctx, ox + 12, 15 + yOff - step, 2, 2, '#f5d2b5');

          // Face
          px(ctx, ox + 4, 3 + yOff, 8, 8, '#f5d2b5');

          // Signature Royal-Indigo Hair + Oversized Golden Star/Crown Hairpin
          px(ctx, ox + 3, 1 + yOff, 10, 1, '#261954');
          px(ctx, ox + 3, 2 + yOff, 10, 4, '#5942a8');
          px(ctx, ox + 5, 2 + yOff, 6, 1, '#9a84eb'); // lavender shine
          px(ctx, ox + 3, 5 + yOff, 2, 7, '#5942a8');
          px(ctx, ox + 11, 5 + yOff, 2, 7, '#5942a8');
          if (dir === 0) {
            px(ctx, ox + 4, 5 + yOff, 8, 1, '#5942a8');
            px(ctx, ox + 7, 5 + yOff, 2, 2, '#5942a8');
            // Golden Crown/Star Hairpin on left side!
            px(ctx, ox + 10, 2 + yOff, 3, 2, '#f4b41b');
            px(ctx, ox + 11, 1 + yOff, 1, 1, '#fff3a8');
            // Golden-amber expressive eyes
            px(ctx, ox + 5, 7 + yOff, 2, 2, '#e69517');
            px(ctx, ox + 9, 7 + yOff, 2, 2, '#e69517');
            px(ctx, ox + 5, 7 + yOff, 1, 1, '#fff7c2');
            px(ctx, ox + 9, 7 + yOff, 1, 1, '#fff7c2');
            px(ctx, ox + 4, 9 + yOff, 1, 1, '#eb9898');
            px(ctx, ox + 11, 9 + yOff, 1, 1, '#eb9898');
          } else if (dir === 1) {
            px(ctx, ox + 3, 4 + yOff, 10, 11, '#5942a8');
            px(ctx, ox + 5, 5 + yOff, 6, 1, '#9a84eb');
            px(ctx, ox + 4, 13 + yOff, 8, 2, '#3a2978');
            px(ctx, ox + 10, 2 + yOff, 3, 2, '#f4b41b');
          } else if (dir === 2) {
            px(ctx, ox + 5, 7 + yOff, 2, 2, '#e69517');
            px(ctx, ox + 5, 7 + yOff, 1, 1, '#fff7c2');
            px(ctx, ox + 9, 4 + yOff, 4, 10, '#5942a8');
            px(ctx, ox + 10, 2 + yOff, 2, 2, '#f4b41b');
          } else {
            px(ctx, ox + 9, 7 + yOff, 2, 2, '#e69517');
            px(ctx, ox + 10, 7 + yOff, 1, 1, '#fff7c2');
            px(ctx, ox + 3, 4 + yOff, 4, 10, '#5942a8');
            px(ctx, ox + 4, 2 + yOff, 2, 2, '#f4b41b');
          }
          frames[dir].push(c);
        }
      }
      PixelArt.chars.aurelia = frames;
    }

    function buildTeacherSprite() {
      const pal = {
        skin: '#e6b892', hair: '#2c2522', eyeColor: '#241812',
        top: '#8c4b32', accent: '#f2c85b', pants: '#363b45', shoes: '#1f1c1a',
        squareGlasses: true
      };
      const frames = [[], [], [], []];
      for (let dir = 0; dir < 4; dir++) {
        for (let f = 0; f < 4; f++) {
          const { c, ctx } = PixelArt.makeCanvas(20, 24);
          PixelArt.drawCharacterFrame(ctx, pal, dir, f);
          frames[dir].push(c);
        }
      }
      PixelArt.chars.teacher_m = frames;
    }

    // --- EXPRESSIVE AURELIA PORTRAITS (48x40, 6 Variants!) & TEACHER PORTRAIT ---
    function buildAureliaPortrait(expr, isScreen) {
      const { c, ctx } = PixelArt.makeCanvas(48, 40);
      const ox = 8, oy = 4;

      // Backdrop
      px(ctx, 0, 0, 48, 40, isScreen ? '#16253b' : '#cfc0f0');
      if (!isScreen) {
        px(ctx, 0, 0, 48, 12, '#dfd4fa');
        // Tiny decorative star glints for theatrical aura
        px(ctx, 4, 6, 2, 2, '#ffe388');
        px(ctx, 42, 9, 2, 2, '#ffe388');
      }

      // Flowing long royal-indigo hair backdrop
      px(ctx, ox + 3, oy + 6, 26, 28, '#322366');
      px(ctx, ox + 4, oy + 7, 24, 26, '#5942a8');
      px(ctx, ox + 6, oy + 9, 3, 20, '#846cd9');
      px(ctx, ox + 23, oy + 9, 3, 20, '#846cd9');

      // Stylish dark-violet gamer hoodie + gold trim + white collar
      px(ctx, ox + 5, oy + 22, 22, 14, '#462e82');
      px(ctx, ox + 11, oy + 22, 10, 14, '#faf6ff');
      px(ctx, ox + 10, oy + 22, 2, 14, '#f4b41b');
      px(ctx, ox + 20, oy + 22, 2, 14, '#f4b41b');
      // Gamer headphones resting around neck!
      px(ctx, ox + 7, oy + 23, 4, 5, '#241e33');
      px(ctx, ox + 8, oy + 24, 2, 3, '#4de8ff');
      px(ctx, ox + 21, oy + 23, 4, 5, '#241e33');
      px(ctx, ox + 22, oy + 24, 2, 3, '#ff59b4');

      // Neck & Face
      px(ctx, ox + 12, oy + 19, 8, 5, '#f5d2b5');
      px(ctx, ox + 8, oy + 7, 16, 14, '#f5d2b5');
      px(ctx, ox + 9, oy + 20, 14, 2, '#f5d2b5');

      // Hair crown, hime-cut cheek locks & layered bangs
      px(ctx, ox + 6, oy + 2, 20, 1, '#261954');
      px(ctx, ox + 6, oy + 3, 20, 7, '#5942a8');
      px(ctx, ox + 8, oy + 4, 16, 2, '#9a84eb');
      px(ctx, ox + 7, oy + 8, 3, 12, '#5942a8');
      px(ctx, ox + 22, oy + 8, 3, 12, '#5942a8');
      px(ctx, ox + 9, oy + 8, 4, 3, '#5942a8');
      px(ctx, ox + 14, oy + 8, 4, 4, '#5942a8');
      px(ctx, ox + 19, oy + 8, 4, 3, '#5942a8');
      // Signature Golden Crown/Star Hairpin
      px(ctx, ox + 20, oy + 3, 6, 4, '#f4b41b');
      px(ctx, ox + 21, oy + 2, 4, 2, '#fff099');
      px(ctx, ox + 22, oy + 4, 2, 2, '#c94c38');

      // Expressive Golden-Amber Eyes based on expression
      if (expr === 'lazy') {
        // Half-lidded unimpressed droopy eyes
        px(ctx, ox + 10, oy + 12, 4, 2, '#2d2038');
        px(ctx, ox + 18, oy + 12, 4, 2, '#2d2038');
        px(ctx, ox + 10, oy + 14, 4, 2, '#ffffff');
        px(ctx, ox + 18, oy + 14, 4, 2, '#ffffff');
        px(ctx, ox + 11, oy + 14, 2, 2, '#e69517');
        px(ctx, ox + 19, oy + 14, 2, 2, '#e69517');
      } else {
        px(ctx, ox + 10, oy + 12, 4, 4, '#ffffff');
        px(ctx, ox + 18, oy + 12, 4, 4, '#ffffff');
        px(ctx, ox + 11, oy + 12, 3, 4, '#e69517');
        px(ctx, ox + 18, oy + 12, 3, 4, '#e69517');
        px(ctx, ox + 11, oy + 15, 3, 1, '#ffe066');
        px(ctx, ox + 18, oy + 15, 3, 1, '#ffe066');
        px(ctx, ox + 12, oy + 13, 1, 2, '#6e3a08');
        px(ctx, ox + 19, oy + 13, 1, 2, '#6e3a08');
        px(ctx, ox + 11, oy + 12, 1, 1, '#ffffff');
        px(ctx, ox + 18, oy + 12, 1, 1, '#ffffff');
        px(ctx, ox + 10, oy + 11, 4, 1, '#261954');
        px(ctx, ox + 18, oy + 11, 4, 1, '#261954');
      }

      // Cheeks
      px(ctx, ox + 9, oy + 16, 2, 1, expr === 'surprised' ? '#ff7d8d' : '#eb9898');
      px(ctx, ox + 21, oy + 16, 2, 1, expr === 'surprised' ? '#ff7d8d' : '#eb9898');

      // Mouth & Brows per expression
      if (expr === 'smug') {
        px(ctx, ox + 10, oy + 10, 4, 1, '#322366');
        px(ctx, ox + 18, oy + 10, 4, 1, '#322366');
        px(ctx, ox + 13, oy + 18, 5, 1, '#9e4747');
        px(ctx, ox + 18, oy + 17, 2, 1, '#9e4747'); // cocky smirk!
      } else if (expr === 'dramatic') {
        px(ctx, ox + 13, oy + 17, 6, 3, '#c94c5c');
        px(ctx, ox + 14, oy + 17, 4, 1, '#ffffff');
      } else if (expr === 'surprised') {
        px(ctx, ox + 14, oy + 17, 4, 3, '#b84b58');
        px(ctx, ox + 15, oy + 18, 2, 1, '#ff9aa8');
      } else if (expr === 'lazy') {
        px(ctx, ox + 14, oy + 18, 4, 1, '#8c5252');
      } else { // thoughtful
        px(ctx, ox + 13, oy + 18, 5, 1, '#9e5252');
      }

      // Intercom CRT scanlines & gilded monitor bezel for intercom/monitor appearances
      if (isScreen) {
        ctx.fillStyle = 'rgba(77, 232, 255, 0.14)';
        for (let y = 0; y < 40; y += 3) ctx.fillRect(0, y, 48, 1);
        px(ctx, 0, 0, 48, 2, '#d4a238');
        px(ctx, 0, 38, 48, 2, '#d4a238');
        px(ctx, 0, 0, 2, 40, '#d4a238');
        px(ctx, 46, 0, 2, 40, '#d4a238');
        px(ctx, 3, 3, 6, 2, '#4ce07a'); // LIVE REC light
      }

      return c;
    }

    function buildTeacherPortrait() {
      const { c, ctx } = PixelArt.makeCanvas(48, 40);
      const ox = 8, oy = 4;
      px(ctx, 0, 0, 48, 40, '#d6c6a5');
      px(ctx, ox + 5, oy + 22, 22, 14, '#8c4b32');
      px(ctx, ox + 12, oy + 22, 8, 14, '#f2c85b');
      px(ctx, ox + 12, oy + 19, 8, 5, '#e6b892');
      px(ctx, ox + 8, oy + 7, 16, 14, '#e6b892');
      px(ctx, ox + 7, oy + 3, 18, 6, '#2c2522');
      px(ctx, ox + 7, oy + 8, 2, 5, '#2c2522');
      px(ctx, ox + 23, oy + 8, 2, 5, '#2c2522');
      // Glasses & warm eyes
      px(ctx, ox + 10, oy + 12, 4, 3, '#241812');
      px(ctx, ox + 18, oy + 12, 4, 3, '#241812');
      px(ctx, ox + 10, oy + 12, 1, 1, '#ffffff');
      px(ctx, ox + 18, oy + 12, 1, 1, '#ffffff');
      px(ctx, ox + 9, oy + 11, 6, 1, '#4a4f59');
      px(ctx, ox + 17, oy + 11, 6, 1, '#4a4f59');
      px(ctx, ox + 15, oy + 12, 2, 1, '#4a4f59');
      px(ctx, ox + 13, oy + 18, 6, 1, '#8c4d3a');
      return c;
    }

    buildAureliaSprite();
    buildTeacherSprite();
    PixelArt.portraits.aurelia = buildAureliaPortrait('smug', false);
    PixelArt.portraits.aurelia_smug = PixelArt.portraits.aurelia;
    PixelArt.portraits.aurelia_dramatic = buildAureliaPortrait('dramatic', false);
    PixelArt.portraits.aurelia_lazy = buildAureliaPortrait('lazy', false);
    PixelArt.portraits.aurelia_surprised = buildAureliaPortrait('surprised', false);
    PixelArt.portraits.aurelia_thoughtful = buildAureliaPortrait('thoughtful', false);
    PixelArt.portraits.aurelia_screen = buildAureliaPortrait('smug', true);
    PixelArt.portraits.teacher_m = buildTeacherPortrait();
  }

  /* ==========================================================================
     3. ARC 02 WORLD MAPS & CONNECTED MANSION ARCHITECTURE
     ========================================================================== */
  function attachArc2Maps(maps) {
    // --- A. EXTEND EXISTING TOWN MAP EAST TO DRAGON HILL AVENUE ---
    if (maps.town && !maps.town._arc2Extended) {
      maps.town._arc2Extended = true;
      // Open east border collider along the sidewalk & road (y = 7..19) so Nico can walk east!
      const newColliders = [];
      for (const c of maps.town.colliders) {
        if (Math.round(c.x) === (maps.town.w - 1) * TILE && c.y === 0 && c.h === maps.town.h * TILE) {
          newColliders.push({ x: c.x, y: 0, w: c.w, h: 7 * TILE });
          newColliders.push({ x: c.x, y: 20 * TILE, w: c.w, h: (maps.town.h - 20) * TILE });
        } else {
          newColliders.push(c);
        }
      }
      maps.town.colliders = newColliders;
      maps.town.props.push({ type: 'sign_post', x: 75.5 * TILE, y: 6.4 * TILE, solid: false, interactId: 'estate_sign' });
      maps.town.transitions.push({
        x: 76.8 * TILE, y: 7 * TILE, w: 1.4 * TILE, h: 13 * TILE,
        targetMap: 'estate_road', targetX: 2.0 * TILE, targetY: 9.0 * TILE, dir: 3,
        arc2Only: true
      });
    }

    // --- B. MAP: DRAGON HILL AVENUE (estate_road, 36 x 18 tiles) ---
    {
      const W = 36, H = 18;
      const ground = Array.from({ length: H }, (_, y) =>
        Array.from({ length: W }, (_, x) => ((x * 5 + y * 7) % 11 === 0 ? 'grass_flower' : 'grass'))
      );
      for (let x = 0; x < W; x++) {
        ground[6][x] = 'sidewalk';
        ground[7][x] = 'stone_driveway';
        ground[8][x] = 'stone_driveway';
        ground[9][x] = 'stone_driveway';
        ground[10][x] = 'stone_driveway';
        ground[11][x] = 'sidewalk';
      }
      const colliders = [
        { x: 0, y: 0, w: W * TILE, h: 5.5 * TILE },
        { x: 0, y: 12.6 * TILE, w: W * TILE, h: 5.4 * TILE }
      ];
      const props = [];
      const lights = [];
      [4, 12, 20, 28].forEach(tx => {
        props.push({ type: 'gold_lamp', x: tx * TILE, y: 3.6 * TILE, solid: true });
        lights.push({ x: tx * TILE + 7, y: 4.5 * TILE, r: 66 });
        props.push({ type: 'ornamental_tree', x: (tx + 3) * TILE, y: 2.8 * TILE, solid: true });
        props.push({ type: 'tree', x: (tx + 1) * TILE, y: 13.0 * TILE, solid: true });
        props.push({ type: 'rose_bed', x: (tx + 4) * TILE, y: 12.2 * TILE, solid: true });
      });
      props.push({ type: 'sign_post', x: 31.5 * TILE, y: 5.2 * TILE, solid: false, interactId: 'estate_sign' });

      const transitions = [
        { x: 0, y: 6 * TILE, w: 1.2 * TILE, h: 6 * TILE, targetMap: 'town', targetX: 74.5 * TILE, targetY: 9.0 * TILE, dir: 2 },
        { x: (W - 1.2) * TILE, y: 6 * TILE, w: 1.2 * TILE, h: 6 * TILE, targetMap: 'mansion_ext', targetX: 23.5 * TILE, targetY: 32.5 * TILE, dir: 1 }
      ];

      maps.estate_road = {
        id: 'estate_road', w: W, h: H, indoor: false, ground, colliders, buildings: [], props, lights, transitions, ambientNPCs: []
      };
    }

    // --- C. MAP: SEVEN DRAGONS MANSION EXTERIOR (mansion_ext, 48 x 36 tiles) ---
    {
      const W = 48, H = 36;
      const ground = Array.from({ length: H }, (_, y) =>
        Array.from({ length: W }, (_, x) => ((x * 7 + y * 5) % 13 === 0 ? 'grass_flower' : 'grass'))
      );

      // Sweeping Stone Driveway & Grand Outer Plaza (Challenge 01 observation area!)
      for (let y = 13; y <= 35; y++) {
        for (let x = 19; x <= 28; x++) ground[y][x] = 'stone_driveway';
      }
      // Curved grand circular courtyard around centerpiece fountain inside the gates (y = 14..21)
      for (let y = 14; y <= 21; y++) {
        for (let x = 11; x <= 36; x++) ground[y][x] = 'stone_driveway';
      }
      // Outer Welcome Plaza outside the locked gate (y = 24..31, x = 12..35)
      for (let y = 24; y <= 31; y++) {
        for (let x = 12; x <= 35; x++) ground[y][x] = 'stone_driveway';
      }
      // Garden side paths
      for (let x = 4; x <= 43; x++) {
        ground[16][x] = 'gravel_luxury';
        ground[17][x] = 'gravel_luxury';
      }

      const colliders = [
        // Mansion 3-story building footprint (entrance door open at x = 21.5..26.5, y = 13)
        { x: 6 * TILE, y: 1 * TILE, w: 36 * TILE, h: 11.4 * TILE },
        { x: 6 * TILE, y: 12.4 * TILE, w: 15.5 * TILE, h: 1.2 * TILE },
        { x: 26.5 * TILE, y: 12.4 * TILE, w: 15.5 * TILE, h: 1.2 * TILE },
        // Estate perimeter borders
        { x: 0, y: 0, w: 2 * TILE, h: H * TILE },
        { x: (W - 2) * TILE, y: 0, w: 2 * TILE, h: H * TILE },
        // Grand Estate Fence across y = 22.5 (Gate gap x = 20..28 is dynamically blocked until Challenge 01 solved!)
        { x: 2 * TILE, y: 22.2 * TILE, w: 18 * TILE, h: 1.2 * TILE },
        { x: 28 * TILE, y: 22.2 * TILE, w: 18 * TILE, h: 1.2 * TILE },
        // South border leaving return road open at x = 21..27
        { x: 0, y: 35 * TILE, w: 21 * TILE, h: TILE },
        { x: 27 * TILE, y: 35 * TILE, w: 21 * TILE, h: TILE }
      ];

      // Luxury Security Guard Booth right outside the left gate pillar
      const buildings = [{
        x: 13.5 * TILE, y: 23.4 * TILE, w: 4.8 * TILE, h: 3.4 * TILE,
        arch: 'guard_post', roofH: 1.3 * TILE,
        wallColor: '#f5efe2', trimColor: '#2d3b54', roofColor: '#283d66',
        label: 'SECURITY', doors: [], windows: []
      }];
      colliders.push({ x: 13.5 * TILE, y: 23.4 * TILE, w: 4.8 * TILE, h: 3.3 * TILE });

      const props = [];
      const lights = [];

      // === CHALLENGE 01 EXACT VISUAL CLUES IN OUTER PLAZA (y = 24..31) ===
      // 1) EXACTLY 2 DRAGON STATUES flanking the gate plaza
      props.push({ type: 'dragon_statue', x: 19.2 * TILE, y: 25.0 * TILE, solid: true, interactId: 'c1_statue' });
      props.push({ type: 'dragon_statue', x: 27.2 * TILE, y: 25.0 * TILE, solid: true, interactId: 'c1_statue' });
      // 2) EXACTLY 3 ROSE FLOWERBEDS bordering the outer plaza
      props.push({ type: 'rose_bed', x: 13.8 * TILE, y: 29.2 * TILE, solid: true, interactId: 'c1_rose' });
      props.push({ type: 'rose_bed', x: 22.7 * TILE, y: 29.2 * TILE, solid: true, interactId: 'c1_rose' });
      props.push({ type: 'rose_bed', x: 31.4 * TILE, y: 29.2 * TILE, solid: true, interactId: 'c1_rose' });
      // 3) EXACTLY 4 GOLDEN ESTATE LAMPS lining the outer approach
      [[12.4, 26.8], [34.4, 26.8], [18.5, 31.2], [28.6, 31.2]].forEach(([tx, ty]) => {
        props.push({ type: 'gold_lamp', x: tx * TILE, y: ty * TILE, solid: true, interactId: 'c1_lamp' });
        lights.push({ x: tx * TILE + 7, y: (ty + 0.5) * TILE, r: 68 });
      });

      // Intercom Terminal (right of gate) & Gate Code Panel (left of gate) + Security Note + Gate Plaque
      props.push({ type: 'intercom_terminal', x: 28.4 * TILE, y: 23.1 * TILE, solid: true, interactId: 'a2_gate_intercom' });
      props.push({ type: 'master_lock_console', x: 18.0 * TILE, y: 23.1 * TILE, solid: true, interactId: 'a2_gate_panel' });
      props.push({ type: 'sign_post', x: 15.2 * TILE, y: 26.9 * TILE, solid: false, interactId: 'a2_security_note' });
      props.push({ type: 'sign_post', x: 29.8 * TILE, y: 23.6 * TILE, solid: false, interactId: 'a2_gate_plaque' });

      // Inner Mansion Luxury Courtyard Decor (fountain, statues, rose beds, trees, golden lamps)
      props.push({ type: 'fountain', x: 22.5 * TILE, y: 15.6 * TILE, solid: true });
      props.push({ type: 'dragon_statue', x: 13.0 * TILE, y: 14.2 * TILE, solid: true });
      props.push({ type: 'dragon_statue', x: 33.4 * TILE, y: 14.2 * TILE, solid: true });
      props.push({ type: 'rose_bed', x: 13.2 * TILE, y: 19.4 * TILE, solid: true });
      props.push({ type: 'rose_bed', x: 31.8 * TILE, y: 19.4 * TILE, solid: true });
      [[10.5, 14.8], [36.5, 14.8], [10.5, 19.2], [36.5, 19.2]].forEach(([tx, ty]) => {
        props.push({ type: 'gold_lamp', x: tx * TILE, y: ty * TILE, solid: true });
        lights.push({ x: tx * TILE + 7, y: (ty + 0.5) * TILE, r: 72 });
      });
      [[3, 6], [3, 13], [3, 25], [3, 31], [42, 6], [42, 13], [42, 25], [42, 31]].forEach(([tx, ty]) => {
        props.push({ type: 'tree', x: tx * TILE, y: ty * TILE, solid: true });
      });
      [[7.5, 14.0], [38.2, 14.0], [8.0, 26.0], [37.5, 26.0]].forEach(([tx, ty]) => {
        props.push({ type: 'ornamental_tree', x: tx * TILE, y: ty * TILE, solid: true });
      });

      const transitions = [
        { x: 21.5 * TILE, y: 12.4 * TILE, w: 5 * TILE, h: 1.2 * TILE, targetMap: 'mansion_hall', targetX: 16.5 * TILE, targetY: 22.0 * TILE, dir: 1 },
        { x: 21 * TILE, y: 34.4 * TILE, w: 6 * TILE, h: 1.4 * TILE, targetMap: 'estate_road', targetX: 33.0 * TILE, targetY: 9.0 * TILE, dir: 2 }
      ];

      maps.mansion_ext = {
        id: 'mansion_ext', w: W, h: H, indoor: false, ground, colliders, buildings, props, lights, transitions, ambientNPCs: [],
        mansionFacade: { x: 6 * TILE, y: 0.6 * TILE, w: 36 * TILE, h: 13.0 * TILE },
        fenceY: 22.5 * TILE, gateGap: [20 * TILE, 28 * TILE]
      };
    }

    // --- D. MAP: GRAND ENTRANCE & MARBLE HALL (mansion_hall, 34 x 26 tiles — Challenge 02) ---
    {
      const W = 34, H = 26;
      const ground = Array.from({ length: H }, () => Array(W).fill('marble_white'));
      for (let x = 0; x < W; x++) {
        ground[0][x] = 'wall_top'; ground[1][x] = 'wall_top';
        ground[2][x] = 'wall_mansion'; ground[3][x] = 'wall_mansion';
        ground[H - 1][x] = 'wall_top';
      }
      for (let y = 0; y < H; y++) { ground[y][0] = 'wall_top'; ground[y][W - 1] = 'wall_top'; }
      // Royal crimson carpet runner & central golden medallion border
      for (let y = 5; y <= 24; y++) {
        for (let x = 15; x <= 18; x++) ground[y][x] = 'carpet_royal';
      }
      for (let x = 19; x <= 32; x++) {
        ground[12][x] = 'carpet_royal'; ground[13][x] = 'carpet_royal';
      }
      for (let y = 10; y <= 15; y++) {
        for (let x = 13; x <= 20; x++) ground[y][x] = 'marble_gold';
      }

      const colliders = [
        { x: 0, y: 0, w: W * TILE, h: 4 * TILE },
        { x: 0, y: 0, w: TILE, h: H * TILE },
        // East wall leaving Royal Library doorway open at y = 11.5..14.5 (dynamically gated until Challenge 02 solved)
        { x: (W - 1) * TILE, y: 0, w: TILE, h: 11.5 * TILE },
        { x: (W - 1) * TILE, y: 14.5 * TILE, w: TILE, h: (H - 14.5) * TILE },
        // South wall leaving Grand Entrance exit open at x = 14.5..19.5
        { x: 0, y: (H - 1) * TILE, w: 14.5 * TILE, h: TILE },
        { x: 19.5 * TILE, y: (H - 1) * TILE, w: (W - 19.5) * TILE, h: TILE }
      ];

      const props = [
        { type: 'wall_mural', x: 14.9 * TILE, y: 1.6 * TILE, solid: false, interactId: 'c2_mural' },
        { type: 'intercom_terminal', x: 22.0 * TILE, y: 3.4 * TILE, solid: true, interactId: 'c2_intercom' },
        // 4 Elemental Statues for Challenge 02 (Order: LEAF -> SUN -> MOON -> STAR)
        { type: 'statue_sun',  x: 7.5 * TILE,  y: 7.5 * TILE,  solid: true, interactId: 'c2_statue_sun',  statueKey: 'sun' },
        { type: 'statue_moon', x: 24.5 * TILE, y: 7.5 * TILE,  solid: true, interactId: 'c2_statue_moon', statueKey: 'moon' },
        { type: 'statue_leaf', x: 7.5 * TILE,  y: 17.5 * TILE, solid: true, interactId: 'c2_statue_leaf', statueKey: 'leaf' },
        { type: 'statue_star', x: 24.5 * TILE, y: 17.5 * TILE, solid: true, interactId: 'c2_statue_star', statueKey: 'star' },
        // Corinthian Marble Pillars & Plants
        { type: 'marble_pillar', x: 3.5 * TILE, y: 4.5 * TILE, solid: true },
        { type: 'marble_pillar', x: 29.0 * TILE, y: 4.5 * TILE, solid: true },
        { type: 'marble_pillar', x: 3.5 * TILE, y: 15.0 * TILE, solid: true },
        { type: 'marble_pillar', x: 29.0 * TILE, y: 15.0 * TILE, solid: true },
        { type: 'indoor_plant', x: 12.8 * TILE, y: 3.6 * TILE, solid: true },
        { type: 'indoor_plant', x: 20.2 * TILE, y: 3.6 * TILE, solid: true }
      ];
      const lights = [
        { x: 17 * TILE, y: 13 * TILE, r: 125 },
        { x: 9 * TILE, y: 12 * TILE, r: 95 },
        { x: 25 * TILE, y: 12 * TILE, r: 95 }
      ];
      const transitions = [
        { x: 14.5 * TILE, y: 24.4 * TILE, w: 5 * TILE, h: 1.4 * TILE, targetMap: 'mansion_ext', targetX: 23.5 * TILE, targetY: 14.2 * TILE, dir: 0 },
        { x: 32.4 * TILE, y: 11.5 * TILE, w: 1.6 * TILE, h: 3 * TILE, targetMap: 'mansion_library', targetX: 2.2 * TILE, targetY: 12.0 * TILE, dir: 3 }
      ];

      maps.mansion_hall = {
        id: 'mansion_hall', w: W, h: H, indoor: true, ground, colliders, buildings: [], props, lights, transitions, ambientNPCs: []
      };
    }

    // --- E. MAP: THE ROYAL LIBRARY (mansion_library, 32 x 24 tiles — Challenge 03) ---
    {
      const W = 32, H = 24;
      const ground = Array.from({ length: H }, () => Array(W).fill('mahogany_floor'));
      for (let x = 0; x < W; x++) {
        ground[0][x] = 'wall_top'; ground[1][x] = 'wall_top';
        ground[2][x] = 'wall_library'; ground[3][x] = 'wall_library';
        ground[H - 1][x] = 'wall_top';
      }
      for (let y = 0; y < H; y++) { ground[y][0] = 'wall_top'; ground[y][W - 1] = 'wall_top'; }
      for (let y = 8; y <= 16; y++) {
        for (let x = 8; x <= 23; x++) ground[y][x] = 'carpet_royal';
      }

      const colliders = [
        { x: 0, y: 0, w: W * TILE, h: 4 * TILE },
        { x: 0, y: (H - 1) * TILE, w: W * TILE, h: TILE },
        // West wall leaving Marble Hall exit open at y = 11..14
        { x: 0, y: 0, w: TILE, h: 11 * TILE },
        { x: 0, y: 14 * TILE, w: TILE, h: (H - 14) * TILE },
        // East wall leaving Secret Bookshelf Veranda Door open at y = 6..9 (dynamically gated until Challenge 03 solved)
        { x: (W - 1) * TILE, y: 0, w: TILE, h: 6 * TILE },
        { x: (W - 1) * TILE, y: 9 * TILE, w: TILE, h: (H - 9) * TILE }
      ];

      const props = [
        // Towering royal bookshelves lining north & alcoves
        { type: 'royal_bookshelf', x: 2.0 * TILE, y: 2.2 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 5.0 * TILE, y: 2.2 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 9.0 * TILE, y: 2.2 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 12.0 * TILE, y: 2.2 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 18.0 * TILE, y: 2.2 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 21.0 * TILE, y: 2.2 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 25.0 * TILE, y: 2.2 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 2.5 * TILE, y: 19.4 * TILE, solid: true },
        { type: 'royal_bookshelf', x: 26.5 * TILE, y: 19.4 * TILE, solid: true },
        // 4 Luxurious Reading Tables holding the 4 Inspectable Library Books!
        { type: 'reading_table', x: 4.0 * TILE, y: 7.4 * TILE, solid: true },
        { type: 'reading_table', x: 4.0 * TILE, y: 16.0 * TILE, solid: true },
        { type: 'reading_table', x: 14.5 * TILE, y: 17.8 * TILE, solid: true },
        { type: 'reading_table', x: 23.5 * TILE, y: 15.6 * TILE, solid: true },
        // 4 Distinct Gleaming Books (no external anime knowledge needed!)
        { type: 'book_crimson',  x: 4.8 * TILE,  y: 7.4 * TILE,  solid: false, interactId: 'c3_book_vol1' },
        { type: 'book_emerald',  x: 4.8 * TILE,  y: 16.0 * TILE, solid: false, interactId: 'c3_book_vol2' },
        { type: 'book_sapphire', x: 24.3 * TILE, y: 15.6 * TILE, solid: false, interactId: 'c3_book_vol3' },
        { type: 'book_decoy',    x: 15.3 * TILE, y: 17.8 * TILE, solid: false, interactId: 'c3_book_decoy' },
        // 3 Trilogy Arrangement Pedestals + Monitor/Intercom
        { type: 'book_pedestal', x: 13.0 * TILE, y: 9.2 * TILE, solid: true, interactId: 'c3_pedestals' },
        { type: 'book_pedestal', x: 15.5 * TILE, y: 9.2 * TILE, solid: true, interactId: 'c3_pedestals' },
        { type: 'book_pedestal', x: 18.0 * TILE, y: 9.2 * TILE, solid: true, interactId: 'c3_pedestals' },
        { type: 'intercom_terminal', x: 15.5 * TILE, y: 3.4 * TILE, solid: true, interactId: 'c3_intercom' }
      ];
      const lights = [
        { x: 16 * TILE, y: 11 * TILE, r: 120 },
        { x: 6 * TILE, y: 10 * TILE, r: 90 },
        { x: 25 * TILE, y: 14 * TILE, r: 95 }
      ];
      const transitions = [
        { x: 0, y: 11 * TILE, w: 1.4 * TILE, h: 3 * TILE, targetMap: 'mansion_hall', targetX: 30.2 * TILE, targetY: 12.2 * TILE, dir: 2 },
        { x: 30.5 * TILE, y: 6 * TILE, w: 1.5 * TILE, h: 3 * TILE, targetMap: 'mansion_garden', targetX: 2.2 * TILE, targetY: 13.0 * TILE, dir: 3 }
      ];

      maps.mansion_library = {
        id: 'mansion_library', w: W, h: H, indoor: true, ground, colliders, buildings: [], props, lights, transitions, ambientNPCs: []
      };
    }

    // --- F. MAP: THE GARDEN LABYRINTH (mansion_garden, 36 x 28 tiles — Challenge 04) ---
    {
      const W = 36, H = 28;
      // 0 = gravel path, 1 = manicured hedge wall (every corridor is 2-3 tiles wide for crisp, snag-free walking!)
      const ground = Array.from({ length: H }, () => Array(W).fill('gravel_luxury'));
      const colliders = [];

      const fillHedge = (x1, y1, x2, y2) => {
        for (let y = y1; y <= y2; y++) {
          for (let x = x1; x <= x2; x++) {
            if (y >= 0 && y < H && x >= 0 && x < W) ground[y][x] = 'hedge_wall';
          }
        }
        colliders.push({ x: x1 * TILE, y: y1 * TILE, w: (x2 - x1 + 1) * TILE, h: (y2 - y1 + 1) * TILE });
      };

      // Outer perimeter hedges (West entry y = 12..15; East Game Room exit y = 12..15)
      fillHedge(0, 0, W - 1, 1);
      fillHedge(0, H - 2, W - 1, H - 1);
      fillHedge(0, 2, 1, 11);
      fillHedge(0, 16, 1, H - 3);
      fillHedge(W - 2, 2, W - 1, 11);
      fillHedge(W - 2, 16, W - 1, H - 3);

      // Hand-crafted Fair Labyrinth Walls (guaranteed clear solvable route following Blue Lanterns!)
      // Verified Route: Enter (2,13) -> East to x=7 -> North to y=3.5 -> East to x=11.5 -> South to y=12.5
      // -> East through x=13..19 at y=13.5 -> North up x=21..22 to y=3.5 -> East to x=31 -> South to Gazebo (31,12.6)!
      fillHedge(4, 2, 5, 10);
      fillHedge(4, 17, 11, 18);
      fillHedge(9, 6, 10, 16);
      fillHedge(9, 21, 10, 25);
      fillHedge(13, 2, 14, 10);
      fillHedge(14, 15, 15, 22);
      fillHedge(18, 6, 19, 11);
      fillHedge(18, 16, 25, 17);
      fillHedge(18, 21, 25, 22);
      fillHedge(24, 6, 25, 16);
      fillHedge(28, 7, 29, 10);
      fillHedge(28, 17, 29, 25);

      // Flower lawn accents around the Gazebo (x = 30..33, y = 11..16)
      for (let y = 11; y <= 16; y++) {
        for (let x = 30; x <= 33; x++) ground[y][x] = 'marble_white';
      }

      const props = [
        // Entrance Intercom (gives directional maze hint!)
        { type: 'intercom_terminal', x: 2.3 * TILE, y: 10.6 * TILE, solid: true, interactId: 'c4_intercom' },
        // Blue Lanterns marking TRUE turns along the maze!
        { type: 'garden_lamp_blue', x: 7.0 * TILE, y: 10.4 * TILE, solid: false },
        { type: 'garden_lamp_blue', x: 11.4 * TILE, y: 2.8 * TILE, solid: false },
        { type: 'garden_lamp_blue', x: 16.2 * TILE, y: 11.6 * TILE, solid: false },
        { type: 'garden_lamp_blue', x: 21.0 * TILE, y: 12.2 * TILE, solid: false },
        { type: 'garden_lamp_blue', x: 25.8 * TILE, y: 2.8 * TILE, solid: false },
        { type: 'garden_lamp_blue', x: 30.8 * TILE, y: 9.2 * TILE, solid: false },
        // Decorative Gold Decoy Lanterns in side alcoves
        { type: 'garden_lamp_gold', x: 6.5 * TILE, y: 20.2 * TILE, solid: false },
        { type: 'garden_lamp_gold', x: 21.0 * TILE, y: 18.2 * TILE, solid: false },
        // Twin Garden Fountains (in scenic alcoves, zero path obstruction!), Statues, Rose Beds & 2 Clue Plaques!
        { type: 'fountain', x: 10.8 * TILE, y: 22.0 * TILE, solid: true },
        { type: 'fountain', x: 25.4 * TILE, y: 19.6 * TILE, solid: true },
        { type: 'dragon_statue', x: 2.6 * TILE, y: 21.4 * TILE, solid: true },
        { type: 'rose_bed', x: 15.2 * TILE, y: 2.6 * TILE, solid: true },
        { type: 'rose_bed', x: 25.6 * TILE, y: 23.4 * TILE, solid: true },
        { type: 'sign_post', x: 6.8 * TILE, y: 14.8 * TILE, solid: false, interactId: 'c4_clue_1' },
        { type: 'sign_post', x: 21.0 * TILE, y: 13.8 * TILE, solid: false, interactId: 'c4_clue_2' },
        // East Floral Gazebo Sun-Key Switch (unlocks Game Room!)
        { type: 'gazebo_switch', x: 31.2 * TILE, y: 12.6 * TILE, solid: true, interactId: 'c4_gazebo_switch' }
      ];

      const lights = [
        { x: 7.5 * TILE, y: 11 * TILE, r: 62 },
        { x: 16.5 * TILE, y: 12 * TILE, r: 62 },
        { x: 26 * TILE, y: 4 * TILE, r: 62 },
        { x: 32 * TILE, y: 13.5 * TILE, r: 80 }
      ];
      const transitions = [
        { x: 0, y: 12 * TILE, w: 1.4 * TILE, h: 4 * TILE, targetMap: 'mansion_library', targetX: 28.5 * TILE, targetY: 7.2 * TILE, dir: 2 },
        { x: 34.4 * TILE, y: 12 * TILE, w: 1.6 * TILE, h: 4 * TILE, targetMap: 'mansion_gameroom', targetX: 2.2 * TILE, targetY: 11.0 * TILE, dir: 3 }
      ];

      maps.mansion_garden = {
        id: 'mansion_garden', w: W, h: H, indoor: false, ground, colliders, buildings: [], props, lights, transitions, ambientNPCs: []
      };
    }

    // --- G. MAP: AURELIA'S PRIVATE GAME ROOM (mansion_gameroom, 30 x 22 tiles — Challenge 05) ---
    {
      const W = 30, H = 22;
      const ground = Array.from({ length: H }, () => Array(W).fill('gameroom_floor'));
      for (let x = 0; x < W; x++) {
        ground[0][x] = 'wall_top'; ground[1][x] = 'wall_top';
        ground[2][x] = 'wall_gameroom'; ground[3][x] = 'wall_gameroom';
        ground[H - 1][x] = 'wall_top';
      }
      for (let y = 0; y < H; y++) { ground[y][0] = 'wall_top'; ground[y][W - 1] = 'wall_top'; }
      // Neon RGB Floor Runway Strips
      for (let x = 2; x <= 27; x++) { ground[11][x] = 'gameroom_rgb'; }
      for (let y = 5; y <= 18; y++) { ground[y][14] = 'gameroom_rgb'; ground[y][15] = 'gameroom_rgb'; }

      const colliders = [
        // North wall leaving VIP Upper Floor Door open at x = 22..25 (dynamically gated until Mini-Game cleared!)
        { x: 0, y: 0, w: 22 * TILE, h: 4 * TILE },
        { x: 25 * TILE, y: 0, w: (W - 25) * TILE, h: 4 * TILE },
        { x: 0, y: (H - 1) * TILE, w: W * TILE, h: TILE },
        { x: (W - 1) * TILE, y: 0, w: TILE, h: H * TILE },
        // West wall leaving Garden return door open at y = 10..13
        { x: 0, y: 0, w: TILE, h: 10 * TILE },
        { x: 0, y: 13 * TILE, w: TILE, h: (H - 13) * TILE }
      ];

      const props = [
        // Triple-Monitor RGB Gaming PC Battle Station
        { type: 'gaming_pc_triple', x: 3.0 * TILE, y: 3.6 * TILE, solid: true, interactId: 'c5_pc_inspect' },
        // Centerpiece Playable Arcade Cabinet ("PROTAGONIST PROTOCOL")!
        { type: 'arcade_cabinet', x: 13.8 * TILE, y: 6.4 * TILE, solid: true, interactId: 'c5_arcade' },
        // Secondary Decorative Arcade & Collectibles
        { type: 'arcade_cabinet', x: 18.2 * TILE, y: 3.2 * TILE, solid: true },
        { type: 'figure_case', x: 9.2 * TILE, y: 2.8 * TILE, solid: true, interactId: 'c5_figures' },
        { type: 'figure_case', x: 26.2 * TILE, y: 4.4 * TILE, solid: true, interactId: 'c5_figures' },
        { type: 'manga_shelf', x: 3.0 * TILE, y: 16.6 * TILE, solid: true, interactId: 'c5_manga' },
        { type: 'manga_shelf', x: 6.5 * TILE, y: 16.6 * TILE, solid: true, interactId: 'c5_manga' },
        { type: 'anime_poster', x: 12.2 * TILE, y: 1.5 * TILE, solid: false },
        { type: 'anime_poster', x: 16.0 * TILE, y: 1.5 * TILE, solid: false },
        { type: 'beanbag_purple', x: 19.6 * TILE, y: 15.8 * TILE, solid: true },
        { type: 'beanbag_purple', x: 24.4 * TILE, y: 15.8 * TILE, solid: true },
        { type: 'snack_table', x: 21.6 * TILE, y: 14.0 * TILE, solid: true },
        { type: 'tv_stand', x: 21.4 * TILE, y: 18.0 * TILE, solid: true },
        { type: 'intercom_terminal', x: 11.4 * TILE, y: 3.4 * TILE, solid: true, interactId: 'c5_intercom' }
      ];
      const lights = [
        { x: 6 * TILE, y: 6 * TILE, r: 95 },
        { x: 15 * TILE, y: 9 * TILE, r: 110 },
        { x: 23 * TILE, y: 14 * TILE, r: 90 }
      ];
      const transitions = [
        { x: 0, y: 10 * TILE, w: 1.4 * TILE, h: 3 * TILE, targetMap: 'mansion_garden', targetX: 32.2 * TILE, targetY: 13.0 * TILE, dir: 2 },
        { x: 22 * TILE, y: 3.2 * TILE, w: 3 * TILE, h: 1.4 * TILE, targetMap: 'mansion_upper', targetX: 4.5 * TILE, targetY: 15.6 * TILE, dir: 1 }
      ];

      maps.mansion_gameroom = {
        id: 'mansion_gameroom', w: W, h: H, indoor: true, rgbGlow: true, ground, colliders, buildings: [], props, lights, transitions, ambientNPCs: []
      };
    }

    // --- H. MAP: UPPER-FLOOR CORRIDOR & PRIVATE FLOOR (mansion_upper, 34 x 20 tiles — Challenge 06) ---
    {
      const W = 34, H = 20;
      const ground = Array.from({ length: H }, () => Array(W).fill('marble_white'));
      for (let x = 0; x < W; x++) {
        ground[0][x] = 'wall_top'; ground[1][x] = 'wall_top';
        ground[2][x] = 'wall_bedroom'; ground[3][x] = 'wall_bedroom';
        ground[H - 1][x] = 'wall_top';
      }
      for (let y = 0; y < H; y++) { ground[y][0] = 'wall_top'; ground[y][W - 1] = 'wall_top'; }
      for (let x = 3; x <= 30; x++) {
        ground[10][x] = 'carpet_purple'; ground[11][x] = 'carpet_purple'; ground[12][x] = 'carpet_purple';
      }
      for (let y = 5; y <= 12; y++) {
        ground[y][16] = 'carpet_purple'; ground[y][17] = 'carpet_purple';
      }

      const colliders = [
        // North wall leaving Aurelia's Bedroom Double Door open at x = 15..19 (dynamically gated until Challenge 06 solved!)
        { x: 0, y: 0, w: 15 * TILE, h: 4 * TILE },
        { x: 19 * TILE, y: 0, w: (W - 19) * TILE, h: 4 * TILE },
        { x: 0, y: 0, w: TILE, h: H * TILE },
        { x: (W - 1) * TILE, y: 0, w: TILE, h: H * TILE },
        // South wall leaving Game Room stairs/lift open at x = 3..6
        { x: 0, y: (H - 1) * TILE, w: 3 * TILE, h: TILE },
        { x: 6 * TILE, y: (H - 1) * TILE, w: (W - 6) * TILE, h: TILE }
      ];

      const props = [
        // Observation Summary Terminal (left of door) & Master Lock Console (right of door)
        { type: 'intercom_terminal', x: 12.6 * TILE, y: 4.0 * TILE, solid: true, interactId: 'c6_obs_log' },
        { type: 'master_lock_console', x: 19.6 * TILE, y: 4.0 * TILE, solid: true, interactId: 'c6_master_lock' },
        { type: 'wall_monitor', x: 9.4 * TILE, y: 1.8 * TILE, solid: false },
        { type: 'wall_monitor', x: 22.8 * TILE, y: 1.8 * TILE, solid: false },
        { type: 'marble_pillar', x: 6.5 * TILE, y: 4.4 * TILE, solid: true },
        { type: 'marble_pillar', x: 26.2 * TILE, y: 4.4 * TILE, solid: true },
        { type: 'dragon_statue', x: 3.0 * TILE, y: 4.8 * TILE, solid: true },
        { type: 'dragon_statue', x: 29.4 * TILE, y: 4.8 * TILE, solid: true },
        { type: 'indoor_plant', x: 12.4 * TILE, y: 15.8 * TILE, solid: true },
        { type: 'indoor_plant', x: 20.6 * TILE, y: 15.8 * TILE, solid: true },
        { type: 'bench', x: 15.6 * TILE, y: 16.0 * TILE, solid: true }
      ];
      const lights = [
        { x: 17 * TILE, y: 8 * TILE, r: 120 },
        { x: 8 * TILE, y: 11 * TILE, r: 85 },
        { x: 26 * TILE, y: 11 * TILE, r: 85 }
      ];
      const transitions = [
        { x: 3 * TILE, y: 18.2 * TILE, w: 3 * TILE, h: 1.4 * TILE, targetMap: 'mansion_gameroom', targetX: 23.0 * TILE, targetY: 5.4 * TILE, dir: 0 },
        { x: 15 * TILE, y: 3.2 * TILE, w: 4 * TILE, h: 1.4 * TILE, targetMap: 'mansion_bedroom', targetX: 13.5 * TILE, targetY: 16.6 * TILE, dir: 1 }
      ];

      maps.mansion_upper = {
        id: 'mansion_upper', w: W, h: H, indoor: true, ground, colliders, buildings: [], props, lights, transitions, ambientNPCs: []
      };
    }

    // --- I. MAP: AURELIA'S PRIVATE BEDROOM (mansion_bedroom, 28 x 20 tiles — Chapter 3) ---
    {
      const W = 28, H = 20;
      const ground = Array.from({ length: H }, () => Array(W).fill('bedroom_luxury'));
      for (let x = 0; x < W; x++) {
        ground[0][x] = 'wall_top'; ground[1][x] = 'wall_top';
        ground[2][x] = 'wall_bedroom'; ground[3][x] = 'wall_bedroom';
        ground[H - 1][x] = 'wall_top';
      }
      for (let y = 0; y < H; y++) { ground[y][0] = 'wall_top'; ground[y][W - 1] = 'wall_top'; }
      for (let y = 8; y <= 15; y++) {
        for (let x = 8; x <= 19; x++) ground[y][x] = 'carpet_purple';
      }

      const colliders = [
        { x: 0, y: 0, w: W * TILE, h: 4 * TILE },
        { x: 0, y: 0, w: TILE, h: H * TILE },
        { x: (W - 1) * TILE, y: 0, w: TILE, h: H * TILE },
        { x: 0, y: (H - 1) * TILE, w: 12 * TILE, h: TILE },
        { x: 16 * TILE, y: (H - 1) * TILE, w: (W - 16) * TILE, h: TILE }
      ];

      const props = [
        // Luxury King Bed (top-left)
        { type: 'luxury_king_bed', x: 2.2 * TILE, y: 3.8 * TILE, solid: true, interactId: 'b_bed' },
        // Massive Triple-Monitor Gaming PC Desk (top-right — Aurelia's station!)
        { type: 'gaming_pc_triple', x: 18.6 * TILE, y: 3.8 * TILE, solid: true, interactId: 'b_pc' },
        // Manga Bookshelves, Anime Figure Cases, Posters, Console & Messy Snacks!
        { type: 'manga_shelf', x: 9.0 * TILE, y: 2.6 * TILE, solid: true, interactId: 'b_manga' },
        { type: 'figure_case', x: 12.4 * TILE, y: 2.6 * TILE, solid: true, interactId: 'b_figures' },
        { type: 'anime_poster', x: 6.4 * TILE, y: 1.5 * TILE, solid: false },
        { type: 'anime_poster', x: 15.6 * TILE, y: 1.5 * TILE, solid: false },
        { type: 'snack_table', x: 11.4 * TILE, y: 11.0 * TILE, solid: true, interactId: 'b_snacks' },
        { type: 'beanbag_purple', x: 8.6 * TILE, y: 11.4 * TILE, solid: true },
        { type: 'sofa', x: 2.4 * TILE, y: 14.8 * TILE, solid: true },
        { type: 'tv_stand', x: 21.2 * TILE, y: 14.8 * TILE, solid: true },
        { type: 'manga_shelf', x: 24.4 * TILE, y: 9.2 * TILE, solid: true, interactId: 'b_manga' },
        { type: 'indoor_plant', x: 2.2 * TILE, y: 10.6 * TILE, solid: true },
        { type: 'indoor_plant', x: 24.8 * TILE, y: 16.0 * TILE, solid: true }
      ];
      const lights = [
        { x: 21 * TILE, y: 7 * TILE, r: 105 },
        { x: 6 * TILE, y: 8 * TILE, r: 90 },
        { x: 14 * TILE, y: 12 * TILE, r: 95 }
      ];
      const transitions = [
        { x: 12 * TILE, y: 18.2 * TILE, w: 4 * TILE, h: 1.4 * TILE, targetMap: 'mansion_upper', targetX: 16.5 * TILE, targetY: 5.2 * TILE, dir: 0 }
      ];

      maps.mansion_bedroom = {
        id: 'mansion_bedroom', w: W, h: H, indoor: true, rgbGlow: true, ground, colliders, buildings: [], props, lights, transitions, ambientNPCs: []
      };
    }
  }

  /* ==========================================================================
     4. LUXURY SEVEN DRAGONS MANSION & PUZZLE VISUAL RENDERERS
     ========================================================================== */
  function drawSevenDragonsMansion(ctx, m) {
    const x = Math.round(m.x), y = Math.round(m.y), w = Math.round(m.w), h = Math.round(m.h);
    const midX = x + Math.floor(w / 2);

    const drawPalaceWing = (wx, wy, ww, wh, floors, isCenter) => {
      const roofH = isCenter ? 46 : 34;
      const bodyY = wy + roofH;
      const bodyH = wh - roofH;

      // Ground shadow
      ctx.fillStyle = 'rgba(22, 16, 34, 0.28)';
      ctx.fillRect(wx + 6, wy + wh - 4, ww + 8, 9);

      // Ivory Marble Luxury Facade
      ctx.fillStyle = '#faf3e4';
      ctx.fillRect(wx, bodyY, ww, bodyH);
      // Gold horizontal cornice trims
      ctx.fillStyle = '#d4a238';
      ctx.fillRect(wx - 2, bodyY, ww + 4, 3);
      ctx.fillRect(wx, wy + wh - 12, ww, 3);
      ctx.fillStyle = '#dfd5c3';
      ctx.fillRect(wx, wy + wh - 9, ww, 9);

      // Tall Arched Luxury Windows across 3 Grand Floors
      const floorH = Math.floor((bodyH - 12) / floors);
      for (let f = 0; f < floors; f++) {
        const fy = bodyY + 4 + f * floorH;
        ctx.fillStyle = '#e3d8c3';
        ctx.fillRect(wx, fy - 2, ww, 2);
        for (let gx = wx + 14; gx < wx + ww - 20; gx += 24) {
          if (isCenter && f === floors - 1 && gx > midX - 42 && gx < midX + 28) continue;
          const gy = fy + 4;
          const gh = Math.max(12, floorH - 9);
          ctx.fillStyle = '#c99834';
          ctx.fillRect(gx - 1, gy - 1, 16, gh + 2);
          ctx.fillStyle = '#293c5e';
          ctx.fillRect(gx, gy, 14, gh);
          ctx.fillStyle = '#ffdf88'; // Warm chandelier interior glow!
          ctx.fillRect(gx + 1, gy + 1, 12, gh - 2);
          ctx.fillStyle = '#fff5cc';
          ctx.fillRect(gx + 2, gy + 2, 5, Math.floor(gh * 0.5));
          ctx.fillStyle = '#293c5e';
          ctx.fillRect(gx + 6, gy, 2, gh);
          ctx.fillRect(gx, gy + Math.floor(gh * 0.45), 14, 1);
        }
      }

      // Corinthian Marble Columns
      ctx.fillStyle = '#ebe1ce';
      ctx.fillRect(wx + 2, bodyY, 6, bodyH);
      ctx.fillRect(wx + ww - 8, bodyY, 6, bodyH);
      ctx.fillStyle = '#d4a238';
      ctx.fillRect(wx + 1, bodyY + 3, 8, 3);
      ctx.fillRect(wx + ww - 9, bodyY + 3, 8, 3);

      // Complete Royal-Blue & Gold Mansard Roof!
      const rx = wx - 6, rw = ww + 12;
      ctx.fillStyle = '#1b2b4a';
      ctx.beginPath();
      ctx.moveTo(rx, bodyY + 2);
      ctx.lineTo(rx + 18, wy + 5);
      ctx.lineTo(rx + rw - 18, wy + 5);
      ctx.lineTo(rx + rw, bodyY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2c4470';
      ctx.beginPath();
      ctx.moveTo(rx + 3, bodyY);
      ctx.lineTo(rx + 20, wy + 8);
      ctx.lineTo(rx + rw - 20, wy + 8);
      ctx.lineTo(rx + rw - 3, bodyY);
      ctx.closePath();
      ctx.fill();
      // Gold Roof Ridge & Crest Trim
      ctx.fillStyle = '#f4b41b';
      ctx.fillRect(rx + 18, wy + 4, rw - 36, 3);
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      for (let sy = wy + 13; sy < bodyY - 2; sy += 6) ctx.fillRect(rx + 12, sy, rw - 24, 1);

      // Centerpiece Golden Seven Dragons Pediment & Grand Double Staircase Entrance
      if (isCenter) {
        ctx.fillStyle = '#d4a238';
        ctx.beginPath();
        ctx.moveTo(midX - 58, bodyY);
        ctx.lineTo(midX, wy - 8);
        ctx.lineTo(midX + 58, bodyY);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#faf3e4';
        ctx.beginPath();
        ctx.moveTo(midX - 50, bodyY - 2);
        ctx.lineTo(midX, wy - 1);
        ctx.lineTo(midX + 50, bodyY - 2);
        ctx.closePath();
        ctx.fill();

        // Seven Dragons Golden Emblem Crest
        ctx.fillStyle = '#243659';
        ctx.beginPath(); ctx.arc(midX, wy + 22, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f4b41b';
        ctx.beginPath(); ctx.arc(midX, wy + 22, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#243659';
        ctx.font = 'bold 7px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('7', midX, wy + 25);

        // Grand Plaque
        ctx.fillStyle = '#1f2d4a';
        ctx.fillRect(midX - 76, bodyY + 5, 152, 13);
        ctx.fillStyle = '#f4b41b';
        ctx.fillRect(midX - 74, bodyY + 6, 148, 1);
        ctx.fillStyle = '#fff8dc';
        ctx.font = 'bold 6px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SEVEN DRAGONS ESTATE', midX, bodyY + 14.5);

        // Grand Marble Entrance Portico & Double Doors
        ctx.fillStyle = '#e8dec8';
        ctx.fillRect(midX - 44, wy + wh - 46, 88, 6);
        ctx.fillStyle = '#f5eee0';
        ctx.fillRect(midX - 40, wy + wh - 40, 6, 40);
        ctx.fillRect(midX + 34, wy + wh - 40, 6, 40);
        // Sweeping marble steps
        ctx.fillStyle = '#dfd5c3';
        ctx.fillRect(midX - 36, wy + wh - 6, 72, 8);
        ctx.fillStyle = '#f2ead8';
        ctx.fillRect(midX - 32, wy + wh - 3, 64, 5);
        // Ornate Mahogany & Gold Double Doors
        ctx.fillStyle = '#3b2012';
        ctx.fillRect(midX - 24, wy + wh - 38, 48, 34);
        ctx.fillStyle = '#6b381e';
        ctx.fillRect(midX - 21, wy + wh - 35, 20, 31);
        ctx.fillRect(midX + 1, wy + wh - 35, 20, 31);
        ctx.fillStyle = '#f4b41b';
        ctx.fillRect(midX - 18, wy + wh - 31, 14, 12);
        ctx.fillRect(midX + 4, wy + wh - 31, 14, 12);
        ctx.fillStyle = '#ffe588';
        ctx.fillRect(midX - 16, wy + wh - 29, 10, 8);
        ctx.fillRect(midX + 6, wy + wh - 29, 10, 8);
      }
    };

    // Draw Left 2-Story Wing, Right 2-Story Wing, then Grand 3-Story Central Palace!
    drawPalaceWing(x, y + 26, Math.floor(w * 0.28), h - 26, 2, false);
    drawPalaceWing(x + Math.floor(w * 0.72), y + 26, Math.floor(w * 0.28), h - 26, 2, false);
    drawPalaceWing(x + Math.floor(w * 0.24), y, Math.floor(w * 0.52), h, 3, true);
  }

  function drawMansionFenceAndGate(ctx, map, gateOpen) {
    const fy = Math.round(map.fenceY);
    const [g1, g2] = map.gateGap;
    const leftX = 2 * TILE, rightX = (map.w - 2) * TILE;

    const drawWallSeg = (x1, x2) => {
      ctx.fillStyle = 'rgba(20,16,28,0.24)';
      ctx.fillRect(x1, fy + 10, x2 - x1, 4);
      ctx.fillStyle = '#e8dec8';
      ctx.fillRect(x1, fy + 1, x2 - x1, 10);
      ctx.fillStyle = '#202938';
      ctx.fillRect(x1, fy - 11, x2 - x1, 2);
      ctx.fillRect(x1, fy - 1, x2 - x1, 2);
      for (let x = x1 + 4; x < x2 - 2; x += 6) {
        ctx.fillRect(x, fy - 12, 2, 13);
        ctx.fillStyle = '#f4b41b';
        ctx.fillRect(x, fy - 14, 2, 2);
        ctx.fillStyle = '#202938';
      }
      for (let x = x1; x < x2 - 8; x += 64) {
        ctx.fillStyle = '#f5eee0';
        ctx.fillRect(x, fy - 14, 9, 26);
        ctx.fillStyle = '#d4a238';
        ctx.fillRect(x - 1, fy - 16, 11, 3);
      }
    };
    drawWallSeg(leftX, g1);
    drawWallSeg(g2, rightX);

    // Grand Pillars flanking Gate
    [g1 - 14, g2].forEach(px => {
      ctx.fillStyle = '#f5eee0';
      ctx.fillRect(px, fy - 30, 14, 42);
      ctx.fillStyle = '#d4a238';
      ctx.fillRect(px - 2, fy - 33, 18, 4);
      ctx.fillStyle = '#ffe588';
      ctx.fillRect(px + 3, fy - 38, 8, 5);
    });

    // Overhead Golden Seven Dragons Archway
    ctx.fillStyle = '#1b2b4a';
    ctx.fillRect(g1 - 8, fy - 42, (g2 - g1) + 16, 14);
    ctx.fillStyle = '#f4b41b';
    ctx.fillRect(g1 - 6, fy - 41, (g2 - g1) + 12, 1);
    ctx.fillRect(g1 - 6, fy - 29, (g2 - g1) + 12, 1);
    ctx.fillStyle = '#ffe588';
    ctx.font = 'bold 6px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('✦ SEVEN DRAGONS ✦', (g1 + g2) / 2, fy - 33);

    // Gate Doors (Locked Solid Iron & Gold Bars vs Swung Wide Open!)
    if (!gateOpen) {
      ctx.fillStyle = '#1b2230';
      ctx.fillRect(g1, fy - 24, g2 - g1, 34);
      ctx.fillStyle = '#2e384d';
      for (let x = g1 + 4; x < g2 - 2; x += 8) {
        ctx.fillRect(x, fy - 22, 3, 30);
        ctx.fillStyle = '#f4b41b';
        ctx.fillRect(x, fy - 24, 3, 3);
        ctx.fillStyle = '#2e384d';
      }
      // Giant Golden 7-Dragon Lock Seal in Center of Gate
      const cx = (g1 + g2) / 2;
      ctx.fillStyle = '#f4b41b';
      ctx.beginPath(); ctx.arc(cx, fy - 7, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b2b4a';
      ctx.beginPath(); ctx.arc(cx, fy - 7, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe588';
      ctx.fillText('7', cx, fy - 4);
    } else {
      // Open Gate Leaves swung back along pillars!
      ctx.fillStyle = '#202938';
      ctx.fillRect(g1 + 1, fy - 18, 10, 26);
      ctx.fillRect(g2 - 11, fy - 18, 10, 26);
      ctx.fillStyle = '#f4b41b';
      ctx.fillRect(g1 + 2, fy - 16, 8, 2);
      ctx.fillRect(g2 - 10, fy - 16, 8, 2);
    }
  }

  /* ==========================================================================
     5. ARC 02 STATE, PUZZLE MODALS & PLAYABLE MINI-GAME ENGINE
     ========================================================================== */
  function defaultArc2State() {
    return {
      ch1MetTeacher: false,
      ch1ArrivedMansion: false,
      ch1Contacted: false,
      c1GateOpen: false,
      c1NoteRead: false,
      c2HallEntered: false,
      c2Order: [],
      c2Solved: false,
      c3LibEntered: false,
      c3BooksRead: { vol1: false, vol2: false, vol3: false, decoy: false },
      c3Solved: false,
      c4GardenEntered: false,
      c4Solved: false,
      c5GameEntered: false,
      c5Solved: false,
      c6UpperEntered: false,
      c6Solved: false,
      ch3Entered: false,
      ch3Talked: false
    };
  }

  const Arc2Puzzles = {
    active: null,
    arcadeTimerIds: [],

    clearTimers() {
      this.arcadeTimerIds.forEach(id => clearTimeout(id));
      this.arcadeTimerIds = [];
    },

    close() {
      this.clearTimers();
      this.active = null;
      document.getElementById('puzzle-modal').classList.add('hidden');
      if (App.mode === 'puzzle') App.mode = 'playing';
    },

    openModal(title, html) {
      this.clearTimers();
      App.mode = 'puzzle';
      document.getElementById('interact-prompt').classList.add('hidden');
      document.getElementById('puzzle-title').textContent = title;
      document.getElementById('puzzle-body').innerHTML = html;
      document.getElementById('puzzle-modal').classList.remove('hidden');
    },

    // --- CHALLENGE 01: GRAND GATE 3-DIAL VISUAL OBSERVATION LOCK (2 - 3 - 4) ---
    openGatePuzzle() {
      const idLang = App.lang === 'id';
      const dials = [0, 0, 0];
      let taunt = idLang
        ? 'Aurelia: "Hitung baik-baik yang ada di depan gerbang, NPC! Urutannya tertulis di Pos Keamanan."'
        : 'Aurelia: "Count carefully outside the gate, NPC! The exact order is written at the Security Booth."';

      const render = () => {
        const labels = idLang ? ['PATUNG NAGA', 'PETAK MAWAR', 'LAMPU EMAS'] : ['STATUES', 'ROSE BEDS', 'GOLD LAMPS'];
        const html = `
          <p class="puzzle-sub">${idLang
            ? 'Masukkan jumlah objek di halaman depan luar gerbang sesuai urutan Pos Keamanan.'
            : 'Enter the exact counts of the outer gate plaza objects in the Security Booth order.'}</p>
          <div class="puzzle-taunt"><div><strong>AURELIA (INTERCOM)</strong><span id="c1-taunt">${taunt}</span></div></div>
          <div class="dial-row">
            ${dials.map((v, i) => `
              <div class="dial-box">
                <div class="dial-label">${labels[i]}</div>
                <div class="dial-value">${v}</div>
                <div class="dial-ctrl">
                  <button class="pixel-btn sm secondary" onclick="window.Arc2Puzzles._c1Step(${i}, -1)">−</button>
                  <button class="pixel-btn sm" onclick="window.Arc2Puzzles._c1Step(${i}, 1)">+</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="puzzle-actions">
            <button class="pixel-btn green" onclick="window.Arc2Puzzles._c1Submit()">✦ ${App.t('puz_unlock')}</button>
            <button class="pixel-btn violet" onclick="window.Arc2Puzzles._c1Hint()">? ${App.t('puz_hint')}</button>
            <button class="pixel-btn secondary" onclick="window.Arc2Puzzles.close()">${App.t('puz_close')}</button>
          </div>
        `;
        this.openModal(idLang ? 'TANTANGAN 01 — GERBANG UTAMA' : 'CHALLENGE 01 — THE GRAND GATE', html);
      };

      this._c1Step = (idx, delta) => {
        AudioEngine.playSFX('blip');
        dials[idx] = (dials[idx] + delta + 10) % 10;
        render();
      };
      this._c1Hint = () => {
        AudioEngine.playSFX('interact');
        taunt = idLang
          ? 'Aurelia: "Ugh, payah! Ada 2 patung naga mengapit gerbang, 3 petak mawar di bawahnya, dan 4 lampu emas di sudut halaman!"'
          : 'Aurelia: "Ugh, hopeless! There are 2 dragon statues flanking the gate, 3 rose beds below them, and 4 golden lamps at the plaza corners!"';
        render();
      };
      this._c1Submit = () => {
        if (dials[0] === 2 && dials[1] === 3 && dials[2] === 4) {
          this.close();
          App.arc2State.c1GateOpen = true;
          App.questStep = 106;
          AudioEngine.playSFX('quest');
          App.updateHUD();
          App.startStoryDialogue('a2_ch2_gate_clear', () => App.saveProgress(false));
        } else {
          AudioEngine.playSFX('step');
          taunt = idLang
            ? 'Aurelia: "BZZT! Salah, NPC! Gagal di tutorial saja sudah begini — coba hitung ulang objek di halaman depan!"'
            : 'Aurelia: "BZZT! Wrong, NPC! Failing the tutorial already? Go recount the objects in the outer plaza!"';
          render();
        }
      };
      render();
    },

    // --- CHALLENGE 03: ROYAL LIBRARY TRILOGY PEDESTAL ARRANGEMENT ---
    openLibraryPuzzle() {
      const idLang = App.lang === 'id';
      const slots = [null, null, null];
      const bookDefs = [
        { id: 'vol1', cls: 'vol1', name: idLang ? 'Merah: Vol. 1 (Kebangkitan)' : 'Crimson: Vol. 1 (Awakening)' },
        { id: 'vol2', cls: 'vol2', name: idLang ? 'Hijau: Vol. 2 (Ujian Camilan)' : 'Emerald: Vol. 2 (Snack Trial)' },
        { id: 'vol3', cls: 'vol3', name: idLang ? 'Biru: Vol. 3 (Mahkota Gamer)' : 'Sapphire: Vol. 3 (Gamer Crown)' },
        { id: 'decoy', cls: 'decoy', name: idLang ? 'Abu: Aljabar & Pajak' : 'Dusty: Tax Law & Algebra' }
      ];
      let selectedSlot = 0;
      let taunt = idLang
        ? 'Aurelia: "Susun Trilogi Protagonisku dari Kiri (Vol. 1) → Tengah (Vol. 2) → Kanan (Vol. 3). JANGAN taruh buku pelajaran!"'
        : 'Aurelia: "Arrange my Protagonist Trilogy from Left (Vol. 1) → Center (Vol. 2) → Right (Vol. 3). NO boring textbooks!"';

      const render = () => {
        const readCount = ['vol1', 'vol2', 'vol3'].filter(k => App.arc2State.c3BooksRead[k]).length;
        const slotNames = idLang ? ['PEDESTAL KIRI', 'PEDESTAL TENGAH', 'PEDESTAL KANAN'] : ['LEFT PEDESTAL', 'CENTER PEDESTAL', 'RIGHT PEDESTAL'];
        const html = `
          <p class="puzzle-sub">${idLang
            ? `Klik pedestal lalu pilih buku untuk diletakkan. (Buku trilogi terbaca: ${readCount}/3)`
            : `Select a pedestal, then click a book to place it. (Trilogy books read: ${readCount}/3)`}</p>
          <div class="puzzle-taunt"><div><strong>AURELIA (LIBRARY MONITOR)</strong><span>${taunt}</span></div></div>
          <div class="book-slot-row">
            ${slots.map((bid, i) => {
              const bd = bookDefs.find(b => b.id === bid);
              const selStyle = selectedSlot === i ? 'box-shadow: 0 0 0 3px #f4b41b;' : '';
              return `
                <div class="book-slot" style="${selStyle}" onclick="window.Arc2Puzzles._c3PickSlot(${i})">
                  <div class="book-slot-title">${slotNames[i]}</div>
                  <div class="book-chip ${bd ? bd.cls : 'empty'}">${bd ? bd.name : (idLang ? 'Kosong' : 'Empty')}</div>
                </div>
              `;
            }).join('')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
            ${bookDefs.map(b => {
              const known = App.arc2State.c3BooksRead[b.id];
              const label = known ? b.name : (idLang ? `Buku ${b.id === 'vol1' ? 'Merah' : b.id === 'vol2' ? 'Hijau' : b.id === 'vol3' ? 'Biru' : 'Abu-abu'} (Belum dibaca)` : `${b.id === 'vol1' ? 'Crimson' : b.id === 'vol2' ? 'Emerald' : b.id === 'vol3' ? 'Sapphire' : 'Dusty'} Book (Unread)`);
              return `<button class="pixel-btn sm ${b.id === 'decoy' ? 'secondary' : ''}" onclick="window.Arc2Puzzles._c3Place('${b.id}')">${label}</button>`;
            }).join('')}
          </div>
          <div class="puzzle-actions">
            <button class="pixel-btn green" onclick="window.Arc2Puzzles._c3Submit()">✦ ${App.t('puz_confirm')}</button>
            <button class="pixel-btn violet" onclick="window.Arc2Puzzles._c3Hint()">? ${App.t('puz_hint')}</button>
            <button class="pixel-btn secondary" onclick="window.Arc2Puzzles.close()">${App.t('puz_close')}</button>
          </div>
        `;
        this.openModal(idLang ? 'TANTANGAN 03 — PEDESTAL TRILOGI' : 'CHALLENGE 03 — TRILOGY PEDESTALS', html);
      };

      this._c3PickSlot = (i) => { AudioEngine.playSFX('blip'); selectedSlot = i; render(); };
      this._c3Place = (bid) => {
        AudioEngine.playSFX('interact');
        // Prevent duplicate book placement
        for (let i = 0; i < 3; i++) if (slots[i] === bid) slots[i] = null;
        slots[selectedSlot] = bid;
        selectedSlot = (selectedSlot + 1) % 3;
        render();
      };
      this._c3Hint = () => {
        AudioEngine.playSFX('interact');
        taunt = idLang
          ? 'Aurelia: "Periksa tiga buku warna cerah di meja baca! Urutannya: Merah (Vol. 1) → Hijau (Vol. 2) → Biru (Vol. 3). Tinggalkan buku Aljabar abu-abu!"'
          : 'Aurelia: "Inspect the three colorful books on the tables! The order is Crimson (Vol. 1) → Emerald (Vol. 2) → Sapphire (Vol. 3). Leave the dusty Algebra book out!"';
        render();
      };
      this._c3Submit = () => {
        if (slots.includes('decoy')) {
          AudioEngine.playSFX('step');
          taunt = idLang
            ? 'Aurelia: "IIH! KAU BARU SAJA MENARUH BUKU ALJABAR DI ALTAR TRILOGIKU?! MENJIJIKKAN! GANTI SEKARANG!"'
            : 'Aurelia: "EW!! DID YOU JUST PUT ALGEBRA ON MY SACRED TRILOGY SHRINE?! DISGUSTING! REMOVE IT!"';
          render();
          return;
        }
        if (slots[0] === 'vol1' && slots[1] === 'vol2' && slots[2] === 'vol3') {
          this.close();
          App.arc2State.c3Solved = true;
          App.questStep = 109;
          AudioEngine.playSFX('quest');
          App.updateHUD();
          App.startStoryDialogue('a2_ch2_lib_clear', () => App.saveProgress(false));
        } else {
          AudioEngine.playSFX('step');
          taunt = idLang
            ? 'Aurelia: "Urutan volumenya salah, NPC! Baca sinopsis buku di meja baca perpustakaan dulu!"'
            : 'Aurelia: "Wrong volume order, NPC! Check the book blurbs on the library reading tables!"';
          render();
        }
      };
      render();
    },

    // --- CHALLENGE 05: PLAYABLE 3-STAGE ARCADE MINI-GAME ("PROTAGONIST PROTOCOL") ---
    openArcadeMiniGame() {
      const idLang = App.lang === 'id';
      let stage = 1; // 1 = 4-step RGB Pattern, 2 = 4-pair Otaku Memory Match, 3 = 5-step Boss RGB Pattern
      let seq = [];
      let inputIdx = 0;
      let locked = true;
      let slowMode = false;
      let failCount = 0;
      let statusMsg = '';
      let cards = [];
      let openIdx = [];

      const padNames = ['RED', 'CYAN', 'LIME', 'GOLD'];
      const padNotes = ['C5', 'E5', 'G5', 'B5'];

      const startPatternStage = (len) => {
        this.clearTimers();
        seq = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
        // Ensure nice visual variety (not 3 identical in a row)
        for (let i = 1; i < seq.length; i++) {
          if (seq[i] === seq[i - 1]) seq[i] = (seq[i] + 1) % 4;
        }
        inputIdx = 0;
        locked = true;
        statusMsg = idLang ? 'Perhatikan urutan lampu RGB!' : 'Watch the RGB light sequence!';
        render();
        playSequence();
      };

      const playSequence = () => {
        this.clearTimers();
        locked = true;
        const gap = slowMode ? 760 : 540;
        seq.forEach((pad, idx) => {
          const t1 = setTimeout(() => {
            const el = document.getElementById(`rgb-pad-${pad}`);
            if (el) el.classList.add('lit');
            if (AudioEngine.started && !AudioEngine.muted && AudioEngine.sfxSynth) {
              try { AudioEngine.sfxSynth.triggerAttackRelease(padNotes[pad], '16n'); } catch (e) {}
            }
            const t2 = setTimeout(() => {
              const el2 = document.getElementById(`rgb-pad-${pad}`);
              if (el2) el2.classList.remove('lit');
            }, Math.floor(gap * 0.6));
            this.arcadeTimerIds.push(t2);
          }, 420 + idx * gap);
          this.arcadeTimerIds.push(t1);
        });
        const tDone = setTimeout(() => {
          locked = false;
          statusMsg = idLang ? `Giliranmu! Ulangi ${seq.length} tombol sesuai urutan!` : `Your turn! Repeat all ${seq.length} buttons in order!`;
          const sEl = document.getElementById('arcade-status');
          if (sEl) sEl.textContent = statusMsg;
        }, 520 + seq.length * gap);
        this.arcadeTimerIds.push(tDone);
      };

      const startMemoryStage = () => {
        this.clearTimers();
        const icons = [
          { key: 'ctrl', label: idLang ? 'STIK' : 'PAD', sym: '◆' },
          { key: 'drag', label: idLang ? 'NAGA' : 'DRGN', sym: '❖' },
          { key: 'book', label: 'MANGA', sym: '▤' },
          { key: 'crwn', label: idLang ? 'RAJA' : 'KING', sym: '♛' }
        ];
        const deck = [...icons, ...icons].map((it, idx) => ({ ...it, uid: idx, open: false, matched: false }));
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        cards = deck;
        openIdx = [];
        locked = false;
        statusMsg = idLang ? 'Ronde 2: Cocokkan semua 4 pasang kartu koleksi otaku!' : 'Stage 2: Match all 4 pairs of otaku collectible cards!';
        render();
      };

      const render = () => {
        let body = '';
        if (stage === 1 || stage === 3) {
          body = `
            <div class="arcade-stage-bar">
              <span>PROTAGONIST PROTOCOL</span>
              <span>STAGE ${stage} / 3 • ${stage === 1 ? 'PATTERN' : 'FINAL BOSS'}</span>
            </div>
            <div class="puzzle-taunt"><div><strong>AURELIA (GAME MASTER)</strong><span id="arcade-status">${statusMsg}</span></div></div>
            <div class="rgb-pad-grid">
              ${[0, 1, 2, 3].map(i => `<button id="rgb-pad-${i}" class="rgb-pad pad-${i}" onclick="window.Arc2Puzzles._c5PressPad(${i})">${padNames[i]}</button>`).join('')}
            </div>
            <div class="puzzle-actions">
              <button class="pixel-btn sm" onclick="window.Arc2Puzzles._c5Replay()">↻ ${idLang ? 'ULANGI POLA' : 'REPLAY PATTERN'}</button>
              <button class="pixel-btn sm violet" onclick="window.Arc2Puzzles._c5ToggleSlow()">${slowMode ? (idLang ? 'MODE LAMBAT: ON' : 'SLOW MODE: ON') : (idLang ? 'PETUNJUK (LAMBAT)' : 'HINT (SLOW MODE)')}</button>
              <button class="pixel-btn sm secondary" onclick="window.Arc2Puzzles.close()">${App.t('puz_close')}</button>
            </div>
          `;
        } else {
          body = `
            <div class="arcade-stage-bar">
              <span>PROTAGONIST PROTOCOL</span>
              <span>STAGE 2 / 3 • MEMORY MATCH</span>
            </div>
            <div class="puzzle-taunt"><div><strong>AURELIA (GAME MASTER)</strong><span id="arcade-status">${statusMsg}</span></div></div>
            <div class="mem-card-grid">
              ${cards.map((c, idx) => `
                <button class="mem-card ${c.open ? 'open' : ''} ${c.matched ? 'matched' : ''}" onclick="window.Arc2Puzzles._c5Flip(${idx})">
                  ${(c.open || c.matched) ? `<span style="font-size:16px;">${c.sym}</span><span>${c.label}</span>` : '<span>?</span>'}
                </button>
              `).join('')}
            </div>
            <div class="puzzle-actions">
              <button class="pixel-btn sm secondary" onclick="window.Arc2Puzzles.close()">${App.t('puz_close')}</button>
            </div>
          `;
        }
        this.openModal(idLang ? 'TANTANGAN 05 — MESIN ARKADE AURELIA' : "CHALLENGE 05 — AURELIA'S ARCADE", body);
      };

      this._c5Replay = () => { if (!locked) { inputIdx = 0; playSequence(); } };
      this._c5ToggleSlow = () => {
        slowMode = !slowMode;
        if (!locked) { inputIdx = 0; render(); playSequence(); } else { render(); }
      };
      this._c5PressPad = (pad) => {
        if (locked) return;
        const el = document.getElementById(`rgb-pad-${pad}`);
        if (el) {
          el.classList.add('lit');
          setTimeout(() => el.classList.remove('lit'), 180);
        }
        if (AudioEngine.started && !AudioEngine.muted && AudioEngine.sfxSynth) {
          try { AudioEngine.sfxSynth.triggerAttackRelease(padNotes[pad], '16n'); } catch (e) {}
        }
        if (pad === seq[inputIdx]) {
          inputIdx++;
          if (inputIdx >= seq.length) {
            locked = true;
            AudioEngine.playSFX('quest');
            if (stage === 1) {
              statusMsg = idLang ? 'Hmph! Ronde 1 lolos! Lanjut ke Memory Match!' : 'Hmph! Stage 1 cleared! On to Memory Match!';
              const sEl = document.getElementById('arcade-status');
              if (sEl) sEl.textContent = statusMsg;
              this.arcadeTimerIds.push(setTimeout(() => { stage = 2; startMemoryStage(); }, 750));
            } else {
              // Cleared Stage 3 — Mini-Game Complete!
              this.arcadeTimerIds.push(setTimeout(() => {
                this.close();
                App.arc2State.c5Solved = true;
                App.questStep = 111;
                AudioEngine.playSFX('quest');
                App.updateHUD();
                App.startStoryDialogue('a2_ch2_game_clear', () => App.saveProgress(false));
              }, 550));
            }
          }
        } else {
          failCount++;
          AudioEngine.playSFX('step');
          inputIdx = 0;
          statusMsg = idLang
            ? 'Aurelia: "Hahaha! Salah pencet, NPC! Coba lagi — tekan Ulangi Pola atau aktifkan Mode Lambat!"'
            : 'Aurelia: "Hahaha! Misclick, NPC! Try again — replay the pattern or enable Slow Mode!"';
          const sEl = document.getElementById('arcade-status');
          if (sEl) sEl.textContent = statusMsg;
          this.arcadeTimerIds.push(setTimeout(() => playSequence(), 650));
        }
      };

      this._c5Flip = (idx) => {
        if (locked) return;
        const card = cards[idx];
        if (!card || card.open || card.matched) return;
        AudioEngine.playSFX('blip');
        card.open = true;
        openIdx.push(idx);
        render();
        if (openIdx.length === 2) {
          locked = true;
          const [a, b] = openIdx;
          if (cards[a].key === cards[b].key) {
            cards[a].matched = true;
            cards[b].matched = true;
            openIdx = [];
            locked = false;
            AudioEngine.playSFX('interact');
            if (cards.every(c => c.matched)) {
              statusMsg = idLang ? 'Semua pasangan cocok! Bersiap untuk RONDE FINAL!' : 'All pairs matched! Get ready for the FINAL STAGE!';
              render();
              this.arcadeTimerIds.push(setTimeout(() => { stage = 3; startPatternStage(5); }, 850));
            } else {
              render();
            }
          } else {
            this.arcadeTimerIds.push(setTimeout(() => {
              cards[a].open = false;
              cards[b].open = false;
              openIdx = [];
              locked = false;
              render();
            }, 620));
          }
        }
      };

      startPatternStage(4);
    },

    // --- CHALLENGE 06: PRIVATE FLOOR MASTER SYNTHESIS LOCK (GOLD - 4 - 3 - 7) ---
    openMasterLockPuzzle() {
      const idLang = App.lang === 'id';
      const opts = [
        { label: idLang ? 'EMBLEM I (GERBANG)' : 'EMBLEM I (GATE)', values: idLang ? ['PERAK', 'EMAS', 'MERAH'] : ['SILVER', 'GOLD', 'CRIMSON'], answer: 1 },
        { label: idLang ? 'EMBLEM II (AULA)' : 'EMBLEM II (HALL)', values: ['3', '4', '5'], answer: 1 },
        { label: idLang ? 'EMBLEM III (PERPUS)' : 'EMBLEM III (LIBRARY)', values: ['2', '3', '4'], answer: 1 },
        { label: idLang ? 'EMBLEM IV (TAMAN)' : 'EMBLEM IV (GARDEN)', values: ['5', '7', '9'], answer: 1 }
      ];
      const chosen = [0, 0, 0, 0];
      let taunt = idLang
        ? 'Aurelia: "Ujian terakhir! Gabungkan empat pengamatanmu di seluruh mansion untuk membuka pintu kamarku!"'
        : 'Aurelia: "Final test! Combine all four observations you discovered across the mansion to unlock my bedroom door!"';

      const render = () => {
        const html = `
          <div class="clue-log" style="padding:6px 9px;font-size:10px;line-height:1.35;margin-bottom:8px;">
            <strong>${idLang ? 'CATATAN PENGAMATAN MANSION:' : 'MANSION OBSERVATION LOG:'}</strong><br/>
            • ${idLang ? 'Gerbang Utama (Emblem I): Naga Pertama mengenakan warna <b>EMAS</b>.' : 'Grand Gate (Emblem I): The First Dragon wears <b>GOLD</b>.'}<br/>
            • ${idLang ? 'Aula Marmer (Emblem II): <b>4</b> patung elemen dibangkitkan.' : 'Marble Hall (Emblem II): <b>4</b> elemental statues awakened.'}<br/>
            • ${idLang ? 'Perpustakaan (Emblem III): <b>3</b> volume membentuk trilogi sang protagonis.' : 'Royal Library (Emblem III): <b>3</b> volumes form the protagonist’s trilogy.'}<br/>
            • ${idLang ? 'Labirin Taman (Emblem IV): <b>7</b> Naga legendaris menjaga kediaman ini.' : 'Garden Labyrinth (Emblem IV): <b>7</b> legendary Dragons watch over this estate.'}
          </div>
          <div class="puzzle-taunt" style="padding:6px 10px;margin-bottom:8px;"><div><strong>AURELIA (PRIVATE FLOOR MONITOR)</strong><span>${taunt}</span></div></div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0;">
            ${opts.map((o, i) => `
              <div class="dial-box" style="min-width:0;padding:6px 5px;gap:4px;">
                <div class="dial-label" style="font-size:8px;">${o.label}</div>
                <div class="dial-value" style="font-size:12px;min-width:48px;padding:3px 4px;">${o.values[chosen[i]]}</div>
                <div class="dial-ctrl">
                  <button class="pixel-btn sm secondary" onclick="window.Arc2Puzzles._c6Cycle(${i}, -1)">◀</button>
                  <button class="pixel-btn sm" onclick="window.Arc2Puzzles._c6Cycle(${i}, 1)">▶</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="puzzle-actions" style="margin-top:8px;">
            <button class="pixel-btn green" onclick="window.Arc2Puzzles._c6Submit()">✦ ${App.t('puz_unlock')}</button>
            <button class="pixel-btn violet" onclick="window.Arc2Puzzles._c6Hint()">? ${App.t('puz_hint')}</button>
            <button class="pixel-btn secondary" onclick="window.Arc2Puzzles.close()">${App.t('puz_close')}</button>
          </div>
        `;
        this.openModal(idLang ? 'TANTANGAN 06 — KUNCI MASTER' : 'CHALLENGE 06 — MASTER LOCK', html);
      };

      this._c6Cycle = (i, delta) => {
        AudioEngine.playSFX('blip');
        chosen[i] = (chosen[i] + delta + opts[i].values.length) % opts[i].values.length;
        render();
      };
      this._c6Hint = () => {
        AudioEngine.playSFX('interact');
        taunt = idLang
          ? 'Aurelia: "Serius masih bingung padahal catatannya tepat di atas matamu?! EMAS — 4 — 3 — 7! Ayo cepat, NPC!"'
          : 'Aurelia: "Seriously? The log is right above your eyes! GOLD — 4 — 3 — 7! Hurry up, NPC!"';
        render();
      };
      this._c6Submit = () => {
        const ok = opts.every((o, i) => chosen[i] === o.answer);
        if (ok) {
          this.close();
          App.arc2State.c6Solved = true;
          AudioEngine.playSFX('quest');
          App.saveProgress(false);
          App.startStoryDialogue('a2_ch2_final_unlock', () => {
            App.showArc2ChapterScreen(2);
          });
        } else {
          AudioEngine.playSFX('step');
          taunt = idLang
            ? 'Aurelia: "Akses ditolak! Cocokkan keempat emblem dengan Catatan Pengamatan Mansion di atas!"'
            : 'Aurelia: "Access denied! Match all four emblems with the Mansion Observation Log above!"';
          render();
        }
      };
      render();
    }
  };
  window.Arc2Puzzles = Arc2Puzzles;

  /* ==========================================================================
     6. INSTALLING ARC 02 HOOKS INTO EXISTING KERTABUMI ENGINE
     ========================================================================== */
  mergeI18N();
  const origPixelArtInit = PixelArt.init.bind(PixelArt);
  PixelArt.init = function () {
    origPixelArtInit();
    extendPixelArt();
  };

  // Initialize Arc 2 fields cleanly on GameApp
  App.arc = 1;
  App.arc1Completed = false;
  App.arc2Completed = false;
  App.arc2Chapter = 1;
  App.arc2State = defaultArc2State();
  App.closePuzzleModal = () => Arc2Puzzles.close();

  // Save/load helper for completion flags (persisted even if player restarts a new game)
  function loadMetaProgress() {
    try {
      const raw = window.localStorage.getItem('kertabumi_meta_progress');
      if (raw) {
        const m = JSON.parse(raw);
        App.arc1Completed = Boolean(m.arc1Completed);
        App.arc2Completed = Boolean(m.arc2Completed);
      }
    } catch (e) {}
  }
  function saveMetaProgress() {
    try {
      window.localStorage.setItem('kertabumi_meta_progress', JSON.stringify({
        arc1Completed: App.arc1Completed,
        arc2Completed: App.arc2Completed
      }));
    } catch (e) {}
  }

  // --- WRAP boot() ---
  const origBoot = App.boot.bind(App);
  App.boot = async function () {
    loadMetaProgress();
    await origBoot();
    attachArc2Maps(this.maps);
    // Upgrade saved data compatibility (supports both v2 Arc 1 saves and v3 Arc 1/2 saves)
    try {
      const raw = window.localStorage.getItem('kertabumi_arc01_save');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.saveVersion === 2 || parsed.saveVersion === 3)) {
          this.memorySave = parsed;
          if (parsed.arc1Completed) this.arc1Completed = true;
          if (parsed.arc2Completed) this.arc2Completed = true;
          saveMetaProgress();
        }
      }
    } catch (e) {}
    this.refreshContinueButton();
  };

  // --- WRAP refreshContinueButton() to also show ARC 02 button when Arc 1 is complete ---
  const origRefreshContinue = App.refreshContinueButton.bind(App);
  App.refreshContinueButton = function () {
    origRefreshContinue();
    const arc2Btn = document.getElementById('btn-arc2');
    if (arc2Btn) {
      arc2Btn.style.display = this.arc1Completed ? 'inline-flex' : 'none';
    }
    const badge = document.getElementById('menu-arc-badge');
    if (badge) {
      if (this.arc2Completed) {
        badge.textContent = this.lang === 'id' ? 'ARC 01 & ARC 02 • SELESAI ★' : 'ARC 01 & ARC 02 • COMPLETE ★';
      } else if (this.arc1Completed) {
        badge.textContent = this.lang === 'id' ? 'ARC 01 ✓ • ARC 02 TERBUKA' : 'ARC 01 ✓ • ARC 02 UNLOCKED';
      }
    }
  };

  // Preserve dynamic Arc 1/2 completion badge whenever language is toggled
  const origApplyI18N = App.applyI18N.bind(App);
  App.applyI18N = function () {
    origApplyI18N();
    this.refreshContinueButton();
  };

  // --- WRAP startNewGame() (Always keeps Arc 1 Prolog 100% playable!) ---
  const origStartNewGame = App.startNewGame.bind(App);
  App.startNewGame = function () {
    this.arc = 1;
    this.arc2Chapter = 1;
    this.arc2State = defaultArc2State();
    origStartNewGame();
    attachArc2Maps(this.maps);
    // Ensure Arc 1 classroom has no Arc 2 teacher/desk override
    this.storyNPCs.teacher = undefined;
    this.storyNPCs.aurelia = undefined;
    this.storyNPCs.azzam_class = undefined;
    delete this.storyNPCs.teacher;
    delete this.storyNPCs.aurelia;
    delete this.storyNPCs.azzam_class;
  };

  // --- START ARC 02 (Chapter 1, 2, or 3) ---
  App.startArc2 = function (chapter = 1) {
    AudioEngine.init();
    this.arc = 2;
    this.arc1Completed = true;
    saveMetaProgress();
    this.maps = Core.createWorldMaps();
    attachArc2Maps(this.maps);
    this.setupPrologueEntities();
    this.arc2Chapter = chapter;
    if (chapter === 1) {
      this.arc2State = defaultArc2State();
    }

    // Arc 2 Story NPCs (preserving Nesya in Lobby and adding Teacher + Azzam in Class + Aurelia in Bedroom!)
    this.setupArc2NPCs();
    this.raka.active = false;
    this.raka.visible = false;
    this.trail = [];
    this.player.outfit = 'nico_uniform';

    document.getElementById('chapter-screen').classList.add('hidden');
    document.getElementById('end-screen').classList.add('hidden');
    this.enterGameplayUI();

    if (chapter === 1) {
      this.currentMapId = 'classroom';
      this.questStep = 100;
      this.gameMinutes = 495; // 08:15 AM
      this.targetMinutes = 495;
      this.player.x = 9.2 * TILE;
      this.player.y = 9.8 * TILE;
      this.player.dir = 1;
      // Clear Arc 1 leaving classmates during morning homeroom
      this.maps.classroom.ambientNPCs = [
        { id: 'c_std1', sprite: 'student_f', x: 5.0 * TILE, y: 7.4 * TILE, dir: 1 },
        { id: 'c_std2', sprite: 'student_m', x: 14.0 * TILE, y: 9.8 * TILE, dir: 1 }
      ];
      this.snapCamera();
      this.updateHUD();
      AudioEngine.playSFX('bell');
      this.startStoryDialogue('a2_ch1_intro', () => {
        this.arc2State.ch1MetTeacher = true;
        this.questStep = 101;
        AudioEngine.playSFX('quest');
        this.updateHUD();
        this.saveProgress(false);
      });
    } else if (chapter === 2) {
      this.currentMapId = 'mansion_ext';
      this.questStep = 105;
      this.gameMinutes = 630; // 10:30 AM
      this.targetMinutes = 630;
      this.player.x = 23.5 * TILE;
      this.player.y = 25.0 * TILE;
      this.player.dir = 1;
      this.snapCamera();
      this.updateHUD();
      this.startStoryDialogue('a2_ch2_start', () => this.saveProgress(false));
    } else if (chapter === 3) {
      this.currentMapId = 'mansion_bedroom';
      this.questStep = 113;
      this.gameMinutes = 810; // 13:30 PM
      this.targetMinutes = 810;
      this.player.x = 13.5 * TILE;
      this.player.y = 16.0 * TILE;
      this.player.dir = 1;
      this.arc2State.ch3Entered = true;
      this.snapCamera();
      this.updateHUD();
      this.startStoryDialogue('a2_ch3_enter', () => this.saveProgress(false));
    }
  };

  App.setupArc2NPCs = function () {
    // Keep Nesya in Lobby (with encouraging Arc 2 dialogue!) and clear Arc 1 street errands
    this.storyNPCs = {
      nesya: { id: 'nesya', map: 'lobby', sprite: 'nesya', x: 30.1 * TILE, y: 4.8 * TILE, dir: 0, name: { id: 'Nesya (Ketua OSIS)', en: 'Nesya (Student Council)' } },
      teacher: { id: 'teacher', map: 'classroom', sprite: 'teacher_m', x: 10.8 * TILE, y: 5.4 * TILE, dir: 0, name: { id: 'Pak Darmawan', en: 'Mr. Darmawan' } },
      azzam_class: { id: 'azzam_class', map: 'classroom', sprite: 'raka', x: 14.0 * TILE, y: 7.4 * TILE, dir: 1, name: { id: 'Azzam', en: 'Azzam' } },
      aurelia: { id: 'aurelia', map: 'mansion_bedroom', sprite: 'aurelia', x: 20.4 * TILE, y: 6.4 * TILE, dir: 0, name: { id: 'Aurelia', en: 'Aurelia' } }
    };
  };

  // --- WRAP startEndOfPrologue() & onNextArcClick() ---
  const origEndPrologue = App.startEndOfPrologue.bind(App);
  App.startEndOfPrologue = function () {
    this.arc1Completed = true;
    saveMetaProgress();
    this.saveProgress(false);
    origEndPrologue();
  };

  App.onNextArcClick = function () {
    AudioEngine.playSFX('quest');
    this.startArc2(1);
  };

  // --- CHAPTER & ARC 2 COMPLETION OVERLAY ---
  App.showArc2ChapterScreen = function (chapterNum) {
    this.mode = 'ended';
    document.getElementById('hud-layer').classList.add('hidden');
    document.getElementById('touch-controls').classList.remove('enabled');
    const curtain = document.getElementById('fade-curtain');
    curtain.style.opacity = '1';

    setTimeout(() => {
      const kEl = document.getElementById('chapter-kicker');
      const tEl = document.getElementById('chapter-title');
      const gEl = document.getElementById('chapter-tagline');
      const cEl = document.getElementById('chapter-copy');
      const aEl = document.getElementById('chapter-actions');

      if (chapterNum === 1) {
        kEl.textContent = this.t('ch1_kicker');
        tEl.textContent = this.t('ch1_title');
        gEl.textContent = this.t('ch1_tagline');
        cEl.textContent = this.t('ch1_copy');
        aEl.innerHTML = `<button class="pixel-btn violet" onclick="GameApp.startArc2(2)">▶ ${this.t('ch1_btn')}</button>`;
      } else if (chapterNum === 2) {
        kEl.textContent = this.t('ch2_kicker');
        tEl.textContent = this.t('ch2_title');
        gEl.textContent = this.t('ch2_tagline');
        cEl.textContent = this.t('ch2_copy');
        aEl.innerHTML = `<button class="pixel-btn violet" onclick="GameApp.startArc2(3)">▶ ${this.t('ch2_btn')}</button>`;
      } else {
        this.arc2Completed = true;
        this.questStep = 114;
        saveMetaProgress();
        this.saveProgress(false);
        kEl.textContent = this.t('ch3_kicker');
        tEl.textContent = this.t('ch3_title');
        gEl.textContent = this.t('ch3_tagline');
        cEl.textContent = this.t('ch3_copy');
        aEl.innerHTML = `
          <button class="pixel-btn" onclick="GameApp.returnToMenu()">${this.t('ch3_btn_menu')}</button>
          <button class="pixel-btn secondary" onclick="GameApp.resumeAfterArc2Complete()">${this.t('ch3_btn_roam')}</button>
        `;
      }

      document.getElementById('chapter-screen').classList.remove('hidden');
      curtain.style.opacity = '0';
    }, 360);
  };

  App.resumeAfterArc2Complete = function () {
    document.getElementById('chapter-screen').classList.add('hidden');
    this.enterGameplayUI();
    this.updateHUD();
  };

  const origReturnToMenu = App.returnToMenu.bind(App);
  App.returnToMenu = function () {
    Arc2Puzzles.close();
    document.getElementById('chapter-screen').classList.add('hidden');
    origReturnToMenu();
  };

  // --- WRAP saveProgress() & continueGame() ---
  App.saveProgress = async function (showNotification = false) {
    const payload = {
      saveVersion: 3,
      arc: this.arc,
      arc1Completed: this.arc1Completed,
      arc2Completed: this.arc2Completed,
      arc2Chapter: this.arc2Chapter,
      arc2State: JSON.parse(JSON.stringify(this.arc2State)),
      questStep: this.questStep,
      currentMapId: this.currentMapId,
      player: { x: this.player.x, y: this.player.y, dir: this.player.dir, outfit: this.player.outfit },
      raka: { active: this.raka.active, x: this.raka.x, y: this.raka.y, dir: this.raka.dir },
      gameMinutes: this.targetMinutes,
      vendorTidyCount: this.vendorTidyCount,
      shopTidyCount: this.shopTidyCount,
      catRescued: this.catRescued,
      ladderPlaced: this.ladderPlaced,
      triggeredBanters: this.triggeredBanters,
      taskItemsDone: this.taskItems.filter(it => it.done).map(it => it.id),
      lang: this.lang
    };
    this.memorySave = payload;
    saveMetaProgress();
    try {
      window.localStorage.setItem('kertabumi_arc01_save', JSON.stringify(payload));
    } catch (e) {}
    this.refreshContinueButton();
    if (window.CloudSaveBridge && window.CloudSaveBridge.ready) {
      await window.CloudSaveBridge.save(payload);
    }
    if (showNotification) {
      AudioEngine.playSFX('interact');
      this.showToast(this.t('toast_saved'));
    }
  };

  const origContinueGame = App.continueGame.bind(App);
  App.continueGame = function () {
    if (!this.memorySave) return;
    const s = this.memorySave;
    if (s.arc === 2) {
      AudioEngine.init();
      AudioEngine.playSFX('interact');
      this.arc = 2;
      this.arc1Completed = Boolean(s.arc1Completed || true);
      this.arc2Completed = Boolean(s.arc2Completed);
      this.arc2Chapter = s.arc2Chapter || 1;
      this.arc2State = Object.assign(defaultArc2State(), s.arc2State || {});
      this.maps = Core.createWorldMaps();
      attachArc2Maps(this.maps);
      this.setupArc2NPCs();
      this.questStep = s.questStep;
      this.currentMapId = s.currentMapId;
      this.player.x = s.player.x;
      this.player.y = s.player.y;
      this.player.dir = s.player.dir;
      this.player.outfit = s.player.outfit || 'nico_uniform';
      this.raka.active = false;
      this.raka.visible = false;
      this.gameMinutes = s.gameMinutes || 600;
      this.targetMinutes = this.gameMinutes;
      this.trail = [{ x: this.player.x, y: this.player.y, dir: this.player.dir }];
      document.getElementById('chapter-screen').classList.add('hidden');
      this.enterGameplayUI();
      this.snapCamera();
      this.updateHUD();
      return;
    }
    this.arc = 1;
    origContinueGame();
    attachArc2Maps(this.maps);
  };

  // --- WRAP getPropHitbox() for new mansion props ---
  const origGetPropHitbox = App.getPropHitbox.bind(App);
  App.getPropHitbox = function (p) {
    if (p.type === 'gold_lamp' || p.type === 'garden_lamp_blue' || p.type === 'garden_lamp_gold') {
      return { x: p.x + 4, y: p.y + 30, w: 6, h: 6 };
    }
    if (p.type === 'dragon_statue' || p.type.startsWith('statue_')) {
      return { x: p.x + 3, y: p.y + 22, w: 20, h: 14 };
    }
    if (p.type === 'rose_bed') return { x: p.x + 2, y: p.y + 8, w: 38, h: 8 };
    if (p.type === 'marble_pillar') return { x: p.x + 3, y: p.y + 32, w: 14, h: 12 };
    if (p.type === 'royal_bookshelf' || p.type === 'manga_shelf' || p.type === 'figure_case') {
      return { x: p.x + 2, y: p.y + 20, w: 26, h: 14 };
    }
    if (p.type === 'gaming_pc_triple') return { x: p.x + 2, y: p.y + 14, w: 64, h: 16 };
    if (p.type === 'arcade_cabinet') return { x: p.x + 3, y: p.y + 24, w: 22, h: 16 };
    if (p.type === 'luxury_king_bed') return { x: p.x + 2, y: p.y + 14, w: 44, h: 26 };
    if (p.type === 'reading_table') return { x: p.x + 2, y: p.y + 8, w: 36, h: 14 };
    if (p.type === 'intercom_terminal' || p.type === 'master_lock_console' || p.type === 'book_pedestal') {
      return { x: p.x + 2, y: p.y + 14, w: 18, h: 13 };
    }
    return origGetPropHitbox(p);
  };

  // --- DYNAMIC COLLISION FOR LOCKED MANSION DOORS & GATES ---
  App.isArc2Blocked = function (box, map) {
    const ov = (r) => this.rectsOverlap(box, r);
    if (map.id === 'mansion_ext' && !this.arc2State.c1GateOpen) {
      if (ov({ x: 20 * TILE, y: 22.0 * TILE, w: 8 * TILE, h: 1.5 * TILE })) return true;
    }
    if (map.id === 'mansion_hall' && !this.arc2State.c2Solved) {
      if (ov({ x: 32.2 * TILE, y: 11.2 * TILE, w: 1.8 * TILE, h: 3.6 * TILE })) return true;
    }
    if (map.id === 'mansion_library' && !this.arc2State.c3Solved) {
      if (ov({ x: 30.2 * TILE, y: 5.8 * TILE, w: 1.8 * TILE, h: 3.4 * TILE })) return true;
    }
    if (map.id === 'mansion_garden' && !this.arc2State.c4Solved) {
      if (ov({ x: 34.2 * TILE, y: 11.8 * TILE, w: 1.8 * TILE, h: 4.4 * TILE })) return true;
    }
    if (map.id === 'mansion_gameroom' && !this.arc2State.c5Solved) {
      if (ov({ x: 21.8 * TILE, y: 3.0 * TILE, w: 3.4 * TILE, h: 1.6 * TILE })) return true;
    }
    if (map.id === 'mansion_upper' && !this.arc2State.c6Solved) {
      if (ov({ x: 14.8 * TILE, y: 3.0 * TILE, w: 4.4 * TILE, h: 1.6 * TILE })) return true;
    }
    return false;
  };

  // --- WRAP checkMapTransitions() for Arc 2 rules & area intros ---
  const origCheckTransitions = App.checkMapTransitions.bind(App);
  App.checkMapTransitions = function () {
    if (this.transitionCooldown > 0 || !this.player.moving) return;
    const map = this.maps[this.currentMapId];
    const pBox = { x: this.player.x + 2, y: this.player.y + 14, w: 12, h: 8 };

    // During Arc 2, let Nico freely exit School Main Gate without needing Arc 1's Raka gate trigger!
    if (this.arc === 2 && this.currentMapId === 'school') {
      for (const tr of map.transitions) {
        if (tr.targetMap === 'town' && this.rectsOverlap(pBox, tr)) {
          this.transitionTo('town', 9 * TILE, 7.5 * TILE, 0, () => {
            this.targetMinutes = Math.max(this.targetMinutes, 540);
            this.updateHUD();
          });
          return;
        }
      }
    }

    // Check Arc 2-only east avenue exit on town map
    if (this.currentMapId === 'town') {
      for (const tr of map.transitions) {
        if (tr.arc2Only && this.rectsOverlap(pBox, tr)) {
          if (this.arc !== 2) {
            this.player.x = 74.8 * TILE;
            this.startQuickNote('Nico', 'nico', this.lang === 'id'
              ? 'Jalan ke timur mengarah ke perbukitan Bukit Naga. Sore ini aku pulang ke rumah dulu.'
              : 'The eastern road heads up to Dragon Hill. I should head home this evening.');
            return;
          }
          this.transitionTo(tr.targetMap, tr.targetX, tr.targetY, tr.dir, () => {
            if (this.questStep === 101) {
              this.questStep = 102;
              this.targetMinutes = 585; // 09:45 AM
              this.updateHUD();
              this.saveProgress(false);
            }
          });
          return;
        }
      }
    }

    // Intercept mansion area entry story cutscenes
    if (this.arc === 2) {
      for (const tr of map.transitions) {
        if (tr.interactOnly) continue;
        if (this.rectsOverlap(pBox, tr)) {
          this.transitionTo(tr.targetMap, tr.targetX, tr.targetY, tr.dir, () => {
            this.onArc2EnterMap(tr.targetMap);
          });
          return;
        }
      }
    }

    origCheckTransitions();
  };

  App.onArc2EnterMap = function (mapId) {
    const s = this.arc2State;
    if (mapId === 'mansion_ext' && !s.ch1ArrivedMansion) {
      s.ch1ArrivedMansion = true;
      this.questStep = 103;
      this.targetMinutes = 615; // 10:15 AM
      this.updateHUD();
      this.startStoryDialogue('a2_mansion_arrive', () => this.saveProgress(false));
    } else if (mapId === 'mansion_hall' && !s.c2HallEntered) {
      s.c2HallEntered = true;
      this.questStep = 107;
      this.targetMinutes = 660;
      this.updateHUD();
      this.startStoryDialogue('a2_ch2_hall_enter', () => this.saveProgress(false));
    } else if (mapId === 'mansion_library' && !s.c3LibEntered) {
      s.c3LibEntered = true;
      this.questStep = 108;
      this.targetMinutes = 695;
      this.updateHUD();
      this.startStoryDialogue('a2_ch2_lib_enter', () => this.saveProgress(false));
    } else if (mapId === 'mansion_garden' && !s.c4GardenEntered) {
      s.c4GardenEntered = true;
      this.questStep = 109;
      this.targetMinutes = 730;
      this.updateHUD();
      this.startStoryDialogue('a2_ch2_garden_enter', () => this.saveProgress(false));
    } else if (mapId === 'mansion_gameroom' && !s.c5GameEntered) {
      s.c5GameEntered = true;
      this.questStep = 110;
      this.targetMinutes = 765;
      this.updateHUD();
      this.startStoryDialogue('a2_ch2_game_enter', () => this.saveProgress(false));
    } else if (mapId === 'mansion_upper' && !s.c6UpperEntered) {
      s.c6UpperEntered = true;
      this.questStep = 111;
      this.targetMinutes = 795;
      this.updateHUD();
      this.startStoryDialogue('a2_ch2_upper_enter', () => this.saveProgress(false));
    }
  };

  // --- WRAP findNearbyInteractable() & triggerInteract() ---
  const origFindNearby = App.findNearbyInteractable.bind(App);
  App.findNearbyInteractable = function () {
    const px = this.player.x + 8;
    const py = this.player.y + 12;
    const map = this.maps[this.currentMapId];
    const idLang = this.lang === 'id';

    if (this.arc === 2) {
      let best = null;
      let bestDist = 42;
      const consider = (x, y, lim, obj) => {
        const d = Math.hypot(px - x, py - y);
        if (d < Math.min(bestDist, lim)) { bestDist = d; best = obj; }
      };

      // Arc 2 Story NPCs (Teacher, Azzam in Class, Nesya in Lobby, Aurelia in Bedroom)
      for (const npc of Object.values(this.storyNPCs)) {
        if (!npc || npc.map !== this.currentMapId) continue;
        consider(npc.x + 8, npc.y + 12, 38, {
          kind: 'a2_npc', npcId: npc.id,
          label: this.t('prompt_talk').replace('{name}', npc.name[this.lang])
        });
      }

      // Arc 2 Interactive Mansion Props & Clues
      const propLabels = {
        estate_sign: idLang ? 'Baca Penunjuk Arah Bukit Naga' : 'Read Dragon Hill Signpost',
        a2_gate_intercom: this.t('prompt_intercom'),
        a2_gate_panel: this.t('prompt_gate_panel'),
        a2_security_note: this.t('prompt_security_booth'),
        a2_gate_plaque: this.t('prompt_gate_plaque'),
        c1_statue: idLang ? 'Amati Patung Naga' : 'Inspect Dragon Statue',
        c1_rose: idLang ? 'Amati Petak Mawar' : 'Inspect Rose Flowerbed',
        c1_lamp: idLang ? 'Amati Lampu Emas' : 'Inspect Golden Lamp',
        c2_mural: this.t('prompt_mural'),
        c2_intercom: this.t('prompt_intercom'),
        c2_statue_leaf: this.t('prompt_statue').replace('{name}', idLang ? 'Patung Daun' : 'Leaf Statue'),
        c2_statue_sun: this.t('prompt_statue').replace('{name}', idLang ? 'Patung Matahari' : 'Sun Statue'),
        c2_statue_moon: this.t('prompt_statue').replace('{name}', idLang ? 'Patung Bulan' : 'Moon Statue'),
        c2_statue_star: this.t('prompt_statue').replace('{name}', idLang ? 'Patung Bintang' : 'Star Statue'),
        c3_book_vol1: this.t('prompt_read_book').replace('{name}', idLang ? 'Buku Merah' : 'Crimson Book'),
        c3_book_vol2: this.t('prompt_read_book').replace('{name}', idLang ? 'Buku Hijau' : 'Emerald Book'),
        c3_book_vol3: this.t('prompt_read_book').replace('{name}', idLang ? 'Buku Biru' : 'Sapphire Book'),
        c3_book_decoy: this.t('prompt_read_book').replace('{name}', idLang ? 'Buku Abu-abu' : 'Dusty Book'),
        c3_pedestals: this.t('prompt_pedestals'),
        c3_intercom: this.t('prompt_intercom'),
        c4_intercom: this.t('prompt_intercom'),
        c4_clue_1: this.t('prompt_clue_sign'),
        c4_clue_2: this.t('prompt_clue_sign'),
        c4_gazebo_switch: this.t('prompt_gazebo_switch'),
        c5_arcade: this.t('prompt_arcade'),
        c5_intercom: this.t('prompt_intercom'),
        c5_pc_inspect: this.t('prompt_aurelia_room').replace('{name}', 'Triple-Monitor Gaming PC'),
        c5_figures: this.t('prompt_aurelia_room').replace('{name}', idLang ? 'Lemari Figur Anime' : 'Anime Figure Case'),
        c5_manga: this.t('prompt_aurelia_room').replace('{name}', idLang ? 'Koleksi Manga' : 'Manga Collection'),
        c6_obs_log: this.t('prompt_obs_log'),
        c6_master_lock: this.t('prompt_master_lock'),
        b_bed: this.t('prompt_aurelia_room').replace('{name}', idLang ? 'Tempat Tidur Mewah' : 'Luxury King Bed'),
        b_pc: this.t('prompt_aurelia_room').replace('{name}', idLang ? 'Setup PC Gaming Aurelia' : "Aurelia's Gaming PC"),
        b_manga: this.t('prompt_aurelia_room').replace('{name}', idLang ? 'Rak Manga Pribadi' : 'Personal Manga Shelf'),
        b_figures: this.t('prompt_aurelia_room').replace('{name}', idLang ? 'Figur Koleksi Terbatas' : 'Limited Anime Figures'),
        b_snacks: this.t('prompt_aurelia_room').replace('{name}', idLang ? 'Meja Camilan & Soda' : 'Snack & Soda Table')
      };

      for (const p of map.props) {
        if (!p.interactId || !propLabels[p.interactId]) continue;
        const img = PixelArt.props[p.type];
        const cx = p.x + (img ? img.width / 2 : 12);
        const cy = p.y + (img ? img.height / 2 : 12);
        consider(cx, cy + 4, 42, { kind: 'a2_prop', interactId: p.interactId, label: propLabels[p.interactId] });
      }
      if (best) return best;
    }

    // Fallback to Arc 1 interactions (classroom doors, random NPCs, etc.)
    const orig = origFindNearby();
    // Hide Arc 1-only shop/home locks when exploring town in Arc 2
    if (this.arc === 2 && orig && orig.kind === 'door' && (orig.transition.targetMap === 'shop' || orig.transition.targetMap === 'home')) {
      return null;
    }
    return orig;
  };

  const origTriggerInteract = App.triggerInteract.bind(App);
  App.triggerInteract = function () {
    const t = this.nearbyInteract;
    if (!t) return;
    const idLang = this.lang === 'id';

    if (t.kind === 'a2_npc') {
      AudioEngine.playSFX('interact');
      if (t.npcId === 'teacher') {
        this.startQuickNote(idLang ? 'Pak Darmawan' : 'Mr. Darmawan', 'teacher_m', idLang
          ? 'Kediaman Aurelia berada di Kawasan Bukit Naga, ujung timur Jalan Utama Kertabumi. Hati-hati di jalan, Ketua Kelas!'
          : 'Aurelia’s residence is on Dragon Hill, just east of Kertabumi Main Street. Safe travels, Class President!');
      } else if (t.npcId === 'azzam_class') {
        this.startQuickNote('Azzam', 'raka', idLang
          ? 'Semangat, Nic! Kalau lihat gerbang emas raksasa di timur kota, itu pasti Mansion 7 Naga!'
          : 'Good luck, Nic! If you spot a massive golden gate east of town, that’s definitely the Seven Dragons Mansion!');
      } else if (t.npcId === 'nesya') {
        this.startStoryDialogue('a2_nesya_encourage');
      } else if (t.npcId === 'aurelia') {
        if (!this.arc2State.ch3Talked) {
          this.startStoryDialogue('a2_ch3_confrontation', () => {
            this.arc2State.ch3Talked = true;
            this.showArc2ChapterScreen(3);
          });
        } else {
          this.startQuickNote('Aurelia', 'aurelia_smug', idLang
            ? 'Hmph! Jangan lupa besok pukul 07.00 di Kelas XI-A, NPC! Lihat saja speedrun kehadiranku!'
            : 'Hmph! Don’t forget 7:00 AM tomorrow in Class XI-A, NPC! Watch my attendance speedrun!');
        }
      }
      return;
    }

    if (t.kind === 'a2_prop') {
      AudioEngine.playSFX('interact');
      const id = t.interactId;
      const s = this.arc2State;

      if (id === 'estate_sign') {
        this.startQuickNote(idLang ? 'Penunjuk Arah' : 'Signpost', 'school', idLang
          ? '→ KAWASAN BUKIT NAGA: Kediaman Keluarga 7 Naga (Mansion Aurelia).'
          : '→ DRAGON HILL AVENUE: Seven Dragons Family Residence (Aurelia’s Mansion).');
        return;
      }

      // --- CHALLENGE 01 INTERACTIONS ---
      if (id === 'a2_gate_intercom') {
        if (!s.ch1Contacted) {
          this.startStoryDialogue('a2_first_contact', () => {
            s.ch1Contacted = true;
            this.arc2Chapter = 2;
            this.saveProgress(false);
            this.showArc2ChapterScreen(1);
          });
        } else if (!s.c1GateOpen) {
          this.startQuickNote(idLang ? 'Aurelia (Interkom)' : 'Aurelia (Intercom)', 'aurelia_screen', idLang
            ? 'Petunjuk? Baca catatan Pos Keamanan di kiri, lalu hitung Patung Naga (2), Petak Mawar (3), dan Lampu Emas (4) di halaman luar ini!'
            : 'Need a hint? Check the Security Booth note on the left, then count the Dragon Statues (2), Rose Beds (3), and Golden Lamps (4) out here!');
        } else {
          this.startQuickNote(idLang ? 'Aurelia (Interkom)' : 'Aurelia (Intercom)', 'aurelia_screen', idLang
            ? 'Gerbangnya sudah terbuka! Masuklah ke Aula Marmer, NPC!'
            : 'The gate is already open! Head inside the Marble Hall, NPC!');
        }
        return;
      }
      if (id === 'a2_gate_panel') {
        if (!s.ch1Contacted) {
          this.startQuickNote('Nico', 'nico', idLang
            ? 'Panel keamanannya terkunci. Sebaiknya aku tekan Interkom Emas di sebelah kanan gerbang dulu untuk memanggil Aurelia.'
            : 'The security panel is locked. I should press the Gold Intercom on the right side of the gate first.');
        } else if (s.c1GateOpen) {
          this.startQuickNote('Nico', 'nico', idLang
            ? 'Gerbang sudah terbuka! Prasasti di sampingnya bertuliskan: "EMBLEM I — EMAS (Naga Pertama mengenakan warna Emas)."'
            : 'The gate is already open! The engraved plaque reads: "EMBLEM I — GOLD (The First Dragon wears Gold)."');
        } else {
          Arc2Puzzles.openGatePuzzle();
        }
        return;
      }
      if (id === 'a2_security_note') {
        s.c1NoteRead = true;
        this.startQuickNote(idLang ? 'Catatan Pos Keamanan' : 'Security Booth Note', 'school', idLang
          ? '"URUTAN KODE GERBANG 7 NAGA: [Jumlah Patung Naga] - [Jumlah Petak Mawar] - [Jumlah Lampu Emas] di Halaman Luar Gerbang."'
          : '"SEVEN DRAGONS GATE CODE ORDER: [Dragon Statues] - [Rose Flowerbeds] - [Golden Lamps] in the Outer Gate Plaza."');
        return;
      }
      if (id === 'a2_gate_plaque') {
        this.startQuickNote(idLang ? 'Prasasti Gerbang' : 'Gate Plaque', 'school', idLang
          ? '"EMBLEM I — EMAS: Naga Pertama dari Tujuh Naga mengenakan warna EMAS. Hanya pengamat sejati yang dapat melangkah lebih jauh."'
          : '"EMBLEM I — GOLD: The First of the Seven Dragons wears GOLD. Only an observant visitor may step further."');
        return;
      }
      if (id === 'c1_statue') {
        this.startQuickNote('Nico', 'nico', idLang ? 'Patung Naga marmer megah! Di halaman luar gerbang ada 2 patung seperti ini mengapit jalan.' : 'An ornate marble Dragon Statue! There are 2 of these flanking the outer gate plaza.');
        return;
      }
      if (id === 'c1_rose') {
        this.startQuickNote('Nico', 'nico', idLang ? 'Petak bunga mawar merah dan emas yang terawat rapi. Total ada 3 petak mawar di halaman luar.' : 'A manicured red-and-gold rose bed. There are 3 rose beds lining the outer plaza.');
        return;
      }
      if (id === 'c1_lamp') {
        this.startQuickNote('Nico', 'nico', idLang ? 'Lampu taman berlapis emas! Jika dihitung, ada 4 lampu emas di sekitar halaman luar gerbang.' : 'A gilded luxury estate lamp! Counting them all, there are 4 golden lamps around the outer plaza.');
        return;
      }

      // --- CHALLENGE 02: MARBLE HALL STATUE SEQUENCE (LEAF -> SUN -> MOON -> STAR) ---
      if (id === 'c2_mural') {
        this.startQuickNote(idLang ? 'Mural Puisi Aula' : 'Marble Hall Mural', 'school', idLang
          ? '"Pertama mekar DAUN di embun pagi, Lalu bersinar MATAHARI di langit siang, Saat senja BULAN naik tinggi, Terakhir BINTANG berpendar di malam tenang."'
          : '"First blooms the LEAF in morning dew, Then shines the SUN in noon skies blue, At dusk the MOON ascends on high, Last gleams the STAR in midnight sky."');
        return;
      }
      if (id === 'c2_intercom') {
        this.startQuickNote(idLang ? 'Aurelia (Speaker)' : 'Aurelia (Speaker)', 'aurelia_screen', idLang
          ? 'Petunjuk Aula Marmer? Ikuti siklus waktu di puisi dinding utara: DAUN (Kiri Bawah) → MATAHARI (Kiri Atas) → BULAN (Kanan Atas) → BINTANG (Kanan Bawah)!'
          : 'Marble Hall hint? Follow the cycle of day in the north wall poem: LEAF (Bottom-Left) → SUN (Top-Left) → MOON (Top-Right) → STAR (Bottom-Right)!');
        return;
      }
      if (id.startsWith('c2_statue_')) {
        if (s.c2Solved) {
          this.startQuickNote('Nico', 'nico', idLang
            ? 'Keempat patung sudah menyala keemasan! Ukiran di tengah aula tertulis: "EMBLEM II — EMPAT (4)".'
            : 'All four statues are glowing golden! The center emblem reads: "EMBLEM II — FOUR (4)".');
          return;
        }
        const key = id.replace('c2_statue_', '');
        const expected = ['leaf', 'sun', 'moon', 'star'];
        if (s.c2Order.includes(key)) {
          this.startQuickNote('Nico', 'nico', idLang ? 'Patung ini sudah menyala!' : 'This statue is already lit!');
          return;
        }
        const nextExpected = expected[s.c2Order.length];
        if (key === nextExpected) {
          s.c2Order.push(key);
          AudioEngine.playSFX('interact');
          if (s.c2Order.length === 4) {
            s.c2Solved = true;
            this.questStep = 108;
            AudioEngine.playSFX('quest');
            this.updateHUD();
            this.startStoryDialogue('a2_ch2_hall_clear', () => this.saveProgress(false));
          } else {
            this.showToast(idLang ? `Patung menyala! (${s.c2Order.length}/4)` : `Statue lit! (${s.c2Order.length}/4)`);
          }
        } else {
          s.c2Order = [];
          AudioEngine.playSFX('step');
          this.startQuickNote(idLang ? 'Aurelia (Speaker)' : 'Aurelia (Speaker)', 'aurelia_screen', idLang
            ? 'BZZT! Salah urutan, NPC! Patungnya mati semua kan? Baca lagi puisi di dinding utara: pagi, siang, senja, lalu malam!'
            : 'BZZT! Wrong order, NPC! All statues reset! Re-read the north wall poem: morning, noon, dusk, then midnight!');
        }
        return;
      }

      // --- CHALLENGE 03: ROYAL LIBRARY BOOKS & PEDESTALS ---
      if (id === 'c3_book_vol1') {
        s.c3BooksRead.vol1 = true;
        this.startQuickNote(idLang ? 'Buku Merah — Vol. 1' : 'Crimson Tome — Vol. 1', 'school', idLang
          ? '"VOLUME 1: Kebangkitan Pahlawan Sofa — Bab pertama kisah legendaris yang dimulai di Kerajaan Fajar." (Berarti ini diletakkan di Pedestal Kiri!)'
          : '"VOLUME 1: Awakening of the Couch Hero — The opening chapter set in the Dawn Kingdom." (This clearly belongs on the Left Pedestal!)');
        return;
      }
      if (id === 'c3_book_vol2') {
        s.c3BooksRead.vol2 = true;
        this.startQuickNote(idLang ? 'Buku Hijau — Vol. 2' : 'Emerald Tome — Vol. 2', 'school', idLang
          ? '"VOLUME 2: Ujian Camilan Tanpa Batas — Di tengah perjalanan, sang protagonis menaklukkan rasa lapar tengah malam." (Ini untuk Pedestal Tengah!)'
          : '"VOLUME 2: Trial of the Infinite Snack — Midway through the saga, the hero conquers midnight hunger." (This belongs on the Center Pedestal!)');
        return;
      }
      if (id === 'c3_book_vol3') {
        s.c3BooksRead.vol3 = true;
        this.startQuickNote(idLang ? 'Buku Biru — Vol. 3' : 'Sapphire Tome — Vol. 3', 'school', idLang
          ? '"VOLUME 3: Mahkota Gamer Tengah Malam — Penutup megah trilogi ketika sang tokoh utama meraih takhta!" (Ini untuk Pedestal Kanan!)'
          : '"VOLUME 3: Crown of the Midnight Gamer — The grand trilogy finale where the protagonist claims the throne!" (This belongs on the Right Pedestal!)');
        return;
      }
      if (id === 'c3_book_decoy') {
        s.c3BooksRead.decoy = true;
        this.startQuickNote(idLang ? 'Buku Abu-abu (Coretan Aurelia)' : 'Dusty Tome (Aurelia Note)', 'school', idLang
          ? '"Pengantar Aljabar & Hukum Pajak" — Di sampulnya ada coretan merah besar dari Aurelia: "MEMBOSANKAN!! JANGAN PERNAH TARUH DI PEDESTALKU!"'
          : '"Tax Law & Algebra Basics" — Aurelia scribbled in giant red ink: "BORING!! NEVER PUT THIS ON MY SACRED PEDESTALS!"');
        return;
      }
      if (id === 'c3_pedestals') {
        if (s.c3Solved) {
          this.startQuickNote('Nico', 'nico', idLang
            ? 'Trilogi sudah tersusun rapi dan jalan rahasia ke Labirin Taman terbuka! (EMBLEM III — TIGA / 3)'
            : 'The trilogy is neatly arranged and the secret door to the Garden Labyrinth is open! (EMBLEM III — THREE / 3)');
        } else {
          Arc2Puzzles.openLibraryPuzzle();
        }
        return;
      }
      if (id === 'c3_intercom') {
        this.startQuickNote(idLang ? 'Aurelia (Monitor)' : 'Aurelia (Monitor)', 'aurelia_screen', idLang
          ? 'Susun Trilogi Pahlawan Sofa di ketiga pedestal: Merah (Vol. 1) → Hijau (Vol. 2) → Biru (Vol. 3). Abaikan buku Aljabar abu-abu!'
          : 'Arrange the Couch Hero Trilogy on the three pedestals: Crimson (Vol. 1) → Emerald (Vol. 2) → Sapphire (Vol. 3). Ignore the dusty Algebra book!');
        return;
      }

      // --- CHALLENGE 04: GARDEN LABYRINTH CLUES & GAZEBO SWITCH ---
      if (id === 'c4_intercom') {
        this.startQuickNote(idLang ? 'Aurelia (Speaker)' : 'Aurelia (Speaker)', 'aurelia_screen', idLang
          ? 'Tersesat, NPC? Ikuti jejak Lentera Biru! Naik ke utara di lorong pertama, belok timur, turun ke tengah, lalu naik lagi dekat air mancur utara menuju Gazebo Timur!'
          : 'Lost, NPC? Follow the Blue Lanterns! Head north up the first aisle, go east, dip through the center, then head north past the upper fountain to the East Gazebo!');
        return;
      }
      if (id === 'c4_clue_1') {
        this.startQuickNote(idLang ? 'Petunjuk Taman I' : 'Garden Clue I', 'school', idLang
          ? '"Lentera BIRU menuntun sang penjelajah sejati. Lampu emas di selatan hanyalah hiasan pengecoh."'
          : '"BLUE lanterns guide the true explorer. The gold lamps to the south are merely flashy decoys."');
        return;
      }
      if (id === 'c4_clue_2') {
        this.startQuickNote(idLang ? 'Petunjuk Taman II' : 'Garden Clue II', 'school', idLang
          ? '"Di dekat air mancur kembar, ambillah jalan UTARA di sisi timur air mancur untuk mencapai Gazebo Surya!"'
          : '"Near the upper fountain, take the NORTHERN path east of the fountain to reach the Sun Gazebo!"');
        return;
      }
      if (id === 'c4_gazebo_switch') {
        if (!s.c4Solved) {
          s.c4Solved = true;
          this.questStep = 110;
          AudioEngine.playSFX('quest');
          this.updateHUD();
          this.startStoryDialogue('a2_ch2_garden_clear', () => this.saveProgress(false));
        } else {
          this.startQuickNote('Nico', 'nico', idLang
            ? 'Sakelar Gazebo sudah aktif! Ukiran di bawahnya bertuliskan: "EMBLEM IV — TUJUH (7)". Pintu Ruang Game di sebelah timur sudah terbuka!'
            : 'The Gazebo Switch is already active! Engraved below: "EMBLEM IV — SEVEN (7)". The Game Room door to the east is open!');
        }
        return;
      }

      // --- CHALLENGE 05: AURELIA'S GAME ROOM ---
      if (id === 'c5_arcade') {
        if (s.c5Solved) {
          this.startQuickNote('Nico', 'nico', idLang
            ? 'Skor tertinggi "Protagonist Protocol" sudah kupecahkan! Pintu menuju Lantai Pribadi di sisi utara-timur sudah terbuka.'
            : 'I already cleared "Protagonist Protocol"! The VIP door to the Private Floor to the northeast is open.');
        } else {
          Arc2Puzzles.openArcadeMiniGame();
        }
        return;
      }
      if (id === 'c5_intercom') {
        this.startQuickNote(idLang ? 'Aurelia (Monitor)' : 'Aurelia (Monitor)', 'aurelia_screen', idLang
          ? 'Mainkan mesin arkade di tengah ruangan! Ada 3 ronde: Pola RGB, Cocokkan Kartu Otaku, dan Pola Boss! Kalau terasa terlalu cepat, pakai tombol Mode Lambat di layarnya.'
          : 'Play the centerpiece arcade cabinet! 3 stages: RGB Pattern, Otaku Memory Match, and Final Boss Pattern! Use the Slow Mode button if it’s too fast.');
        return;
      }
      if (id === 'c5_pc_inspect' || id === 'b_pc') {
        this.startQuickNote('Nico', 'nico', idLang
          ? 'Tiga monitor melengkung dengan lampu RGB penuh! Ada catatan strategi boss game setebal buku pelajaran... Aurelia benar-benar teliti kalau soal hal yang ia suka.'
          : 'Triple curved RGB monitors! There’s a handwritten boss strategy notebook thicker than a school textbook... Aurelia is unbelievably thorough when she cares.');
        return;
      }
      if (id === 'c5_figures' || id === 'b_figures') {
        this.startQuickNote('Nico', 'nico', idLang
          ? 'Lemari kaca berpendingin penuh figur anime edisi kolektor, tersusun rapi berdasarkan warna dan seri tanpa sebutir debu pun!'
          : 'An illuminated display case packed with limited-edition anime figures, sorted neatly by series and color without a speck of dust!');
        return;
      }
      if (id === 'c5_manga' || id === 'b_manga') {
        this.startQuickNote('Nico', 'nico', idLang
          ? 'Ratusan volume manga tertata rapi sesuai nomor seri! Lengkap dengan indeks buatan tangan Aurelia sendiri.'
          : 'Hundreds of manga volumes organized cleanly by volume number — complete with Aurelia’s own handwritten catalog index!');
        return;
      }

      // --- CHALLENGE 06: PRIVATE FLOOR ---
      if (id === 'c6_obs_log') {
        this.startQuickNote(idLang ? 'Catatan Pengamatan Mansion' : 'Mansion Observation Log', 'school', idLang
          ? 'Rekap Petunjuk: [Emblem I: EMAS] • [Emblem II: 4 Patung Aula] • [Emblem III: 3 Volume Trilogi] • [Emblem IV: 7 Naga]. Masukkan ke Kunci Master di kanan pintu!'
          : 'Clue Recap: [Emblem I: GOLD] • [Emblem II: 4 Hall Statues] • [Emblem III: 3 Trilogy Volumes] • [Emblem IV: 7 Dragons]. Enter them on the Master Lock to the right!');
        return;
      }
      if (id === 'c6_master_lock') {
        if (s.c6Solved) {
          this.startQuickNote('Nico', 'nico', idLang
            ? 'Kunci Master sudah terbuka! Pintu menuju kamar pribadi Aurelia berada tepat di depan.'
            : 'The Master Lock is already open! Aurelia’s private bedroom door is right ahead.');
        } else {
          Arc2Puzzles.openMasterLockPuzzle();
        }
        return;
      }

      // --- CHAPTER 3 BEDROOM FLAVOR INSPECTIONS ---
      if (id === 'b_bed') {
        this.startQuickNote('Nico', 'nico', idLang
          ? 'Tempat tidur king-size berlapis emas dan selimut ungu mewah — sedikit berantakan dengan boneka dan kontroler game di atas bantal.'
          : 'A gold-trimmed king-sized bed with plush lavender sheets — slightly rumpled with a plushie and game controller on the pillow.');
        return;
      }
      if (id === 'b_snacks') {
        this.startQuickNote('Nico', 'nico', idLang
          ? 'Keripik impor, minuman energi, dan konsol genggam berserakan di meja marmer mahal. Khas sekali kamar seorang gamer sejati.'
          : 'Imported chips, energy drinks, and a handheld console scattered across an expensive marble table. Classic late-night gamer headquarters.');
        return;
      }
      return;
    }

    origTriggerInteract();
  };

  // --- WRAP updateHUD() FOR ARC 2 LOCATIONS & DAY 2 TIME ---
  const origUpdateHUD = App.updateHUD.bind(App);
  App.updateHUD = function () {
    origUpdateHUD();
    if (this.arc === 2) {
      const mins = Math.floor(this.gameMinutes);
      let tKey = 'time_day2_morning';
      if (mins >= 840) tKey = 'time_day2_sunset';
      else if (mins >= 720) tKey = 'time_day2_afternoon';
      document.getElementById('hud-day').textContent = this.t(tKey);

      const locMap = {
        estate_road: 'loc_estate_road',
        mansion_ext: 'loc_mansion_ext',
        mansion_hall: 'loc_mansion_hall',
        mansion_library: 'loc_mansion_library',
        mansion_garden: 'loc_mansion_garden',
        mansion_gameroom: 'loc_mansion_gameroom',
        mansion_upper: 'loc_mansion_upper',
        mansion_bedroom: 'loc_mansion_bedroom'
      };
      if (locMap[this.currentMapId]) {
        document.getElementById('hud-location').textContent = this.t(locMap[this.currentMapId]);
      }
    }
  };

  // --- WRAP renderDayNightLighting() SO ARC 2 MORNING/DAYTIME IS BRIGHT & CRISP! ---
  const origRenderLight = App.renderDayNightLighting.bind(App);
  App.renderDayNightLighting = function (ctx, map, cx, cy) {
    if (this.arc === 2 && !map.indoor && this.gameMinutes < 960) {
      // Crisp bright sunny daytime over SMA Lentera Bangsa, Kertabumi, Dragon Hill, & Seven Dragons Mansion!
      const g = ctx.createLinearGradient(0, 0, NATIVE_W, NATIVE_H);
      g.addColorStop(0, 'rgba(255, 248, 210, 0.09)');
      g.addColorStop(1, 'rgba(120, 180, 255, 0.05)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, NATIVE_W, NATIVE_H);
      return;
    }
    if (map.rgbGlow) {
      // Subtle ambient cyberpunk/RGB LED room glow in Aurelia's Game Room & Bedroom!
      const pulse = 0.08 + 0.04 * Math.sin(this.menuTime * 2.4);
      const grad = ctx.createLinearGradient(0, 0, NATIVE_W, NATIVE_H);
      grad.addColorStop(0, `rgba(77, 232, 255, ${pulse})`);
      grad.addColorStop(0.5, `rgba(160, 82, 255, ${pulse * 0.7})`);
      grad.addColorStop(1, `rgba(255, 89, 180, ${pulse})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, NATIVE_W, NATIVE_H);
      return;
    }
    origRenderLight(ctx, map, cx, cy);
  };

  // --- ARC 2 WORLD RENDER HOOKS (Mansion Facade, Fence/Gate, Locked Doors, Glowing Statues & Markers!) ---
  App.renderArc2FloorOverlay = function (ctx, map) {
    const s = this.arc2State;
    // Town East Arrow Marker during Arc 2
    if (this.arc === 2 && map.id === 'town' && this.questStep === 101) {
      this.drawQuestMarker(ctx, 76.2 * TILE, 9.0 * TILE);
    }
    if (this.arc === 2 && map.id === 'estate_road' && this.questStep === 102) {
      this.drawQuestMarker(ctx, 34.5 * TILE, 8.6 * TILE);
    }
    if (map.id === 'mansion_ext') {
      drawMansionFenceAndGate(ctx, map, s.c1GateOpen);
      if (this.arc === 2 && !s.ch1Contacted) {
        this.drawQuestMarker(ctx, 29.0 * TILE, 22.8 * TILE);
      } else if (this.arc === 2 && !s.c1GateOpen) {
        this.drawQuestMarker(ctx, 18.8 * TILE, 22.8 * TILE);
      } else if (this.arc === 2 && this.questStep === 106) {
        this.drawQuestMarker(ctx, 24.0 * TILE, 13.0 * TILE);
      }
    }
    if (map.id === 'mansion_hall') {
      // Ornate East Library Door (Locked red laser bar vs Open golden archway)
      const dx = 32.8 * TILE, dy = 11.4 * TILE, dh = 3.2 * TILE;
      ctx.fillStyle = s.c2Solved ? '#d4a238' : '#7a2433';
      ctx.fillRect(dx, dy, 18, dh);
      ctx.fillStyle = s.c2Solved ? '#2d1c10' : '#3b1520';
      ctx.fillRect(dx + 3, dy + 3, 12, dh - 6);
      if (!s.c2Solved) {
        ctx.fillStyle = '#ff4d6d';
        ctx.fillRect(dx + 4, dy + 10, 10, 3);
        ctx.fillRect(dx + 4, dy + 24, 10, 3);
      } else {
        this.drawQuestMarker(ctx, 32.0 * TILE, 12.6 * TILE);
      }
      // Show glowing rings under activated statues
      const statueCoords = {
        leaf: [8.3 * TILE, 19.3 * TILE, '#62e879'],
        sun:  [8.3 * TILE, 9.3 * TILE,  '#ffe066'],
        moon: [25.3 * TILE, 9.3 * TILE, '#66d9ff'],
        star: [25.3 * TILE, 19.3 * TILE,'#d58aff']
      };
      s.c2Order.forEach((key, idx) => {
        const [sx, sy, col] = statueCoords[key];
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.45 + 0.2 * Math.sin(this.menuTime * 6);
        ctx.beginPath(); ctx.ellipse(sx, sy, 17, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#24140c';
        ctx.fillRect(sx - 5, sy - 38, 10, 10);
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 7px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(idx + 1), sx, sy - 30.5);
      });
    }
    if (map.id === 'mansion_library') {
      // Secret Sliding Bookshelf Door on East Wall (y = 6..9)
      const dx = 30.8 * TILE, dy = 6 * TILE;
      if (!s.c3Solved) {
        ctx.drawImage(PixelArt.props.royal_bookshelf, Math.round(dx - 8), Math.round(dy + 4));
      } else {
        ctx.fillStyle = '#2d4a35';
        ctx.fillRect(dx, dy, 18, 3 * TILE);
        ctx.fillStyle = '#9be890';
        ctx.fillRect(dx + 3, dy + 4, 12, 3 * TILE - 8);
        this.drawQuestMarker(ctx, 29.8 * TILE, 7.2 * TILE);
      }
      if (!s.c3Solved) {
        this.drawQuestMarker(ctx, 16.1 * TILE, 8.8 * TILE);
      }
    }
    if (map.id === 'mansion_garden') {
      // Floral Gazebo Canopy Base & East Game Room Door
      ctx.fillStyle = 'rgba(244, 180, 27, 0.25)';
      ctx.fillRect(30.4 * TILE, 11.4 * TILE, 3.2 * TILE, 4.8 * TILE);
      const dx = 34.6 * TILE, dy = 12 * TILE;
      ctx.fillStyle = s.c4Solved ? '#4de8ff' : '#7a2433';
      ctx.fillRect(dx, dy, 16, 4 * TILE);
      ctx.fillStyle = s.c4Solved ? '#1c182b' : '#3b1520';
      ctx.fillRect(dx + 3, dy + 4, 10, 4 * TILE - 8);
      if (!s.c4Solved) {
        this.drawQuestMarker(ctx, 32.0 * TILE, 12.2 * TILE);
      } else {
        this.drawQuestMarker(ctx, 33.8 * TILE, 13.6 * TILE);
      }
    }
    if (map.id === 'mansion_gameroom') {
      // North-East VIP Private Floor Door (x = 22..25, y = 2.6..4)
      const dx = 22 * TILE, dy = 2.0 * TILE, dw = 3 * TILE;
      ctx.fillStyle = s.c5Solved ? '#4ce07a' : '#d94862';
      ctx.fillRect(dx - 2, dy - 2, dw + 4, 34);
      ctx.fillStyle = '#1b1629';
      ctx.fillRect(dx, dy, dw, 30);
      ctx.fillStyle = s.c5Solved ? '#96ffd0' : '#ff6b8b';
      ctx.font = 'bold 5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(s.c5Solved ? 'VIP OPEN' : 'LOCKED', dx + dw / 2, dy + 17);
      if (!s.c5Solved) this.drawQuestMarker(ctx, 14.7 * TILE, 6.0 * TILE);
      else this.drawQuestMarker(ctx, 23.5 * TILE, 4.4 * TILE);
    }
    if (map.id === 'mansion_upper') {
      // Grand Protagonist Sanctuary Bedroom Double Doors (x = 15..19, y = 1.6..4)
      const dx = 15 * TILE, dy = 1.2 * TILE, dw = 4 * TILE;
      ctx.fillStyle = '#d4a238';
      ctx.fillRect(dx - 3, dy - 2, dw + 6, 46);
      ctx.fillStyle = s.c6Solved ? '#1a1229' : '#4a2970';
      ctx.fillRect(dx, dy, dw, 42);
      if (!s.c6Solved) {
        ctx.fillStyle = '#683c9c';
        ctx.fillRect(dx + 3, dy + 4, dw / 2 - 5, 34);
        ctx.fillRect(dx + dw / 2 + 2, dy + 4, dw / 2 - 5, 34);
        ctx.fillStyle = '#f4b41b';
        ctx.fillRect(dx + dw / 2 - 4, dy + 19, 2, 5);
        ctx.fillRect(dx + dw / 2 + 2, dy + 19, 2, 5);
        ctx.fillStyle = '#241838';
        ctx.fillRect(dx + 4, dy - 10, dw - 8, 9);
        ctx.fillStyle = '#ffdf85';
        ctx.font = 'bold 4px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PROTAGONIST', dx + dw / 2, dy - 4);
        this.drawQuestMarker(ctx, 20.4 * TILE, 3.6 * TILE);
      } else {
        // Warm RGB Bedroom light spilling through open door!
        ctx.fillStyle = 'rgba(165, 110, 255, 0.45)';
        ctx.fillRect(dx + 4, dy + 4, dw - 8, 38);
        this.drawQuestMarker(ctx, 17.0 * TILE, 4.4 * TILE);
      }
    }
    if (map.id === 'mansion_bedroom') {
      // Large Arched Estate Windows on North Wall
      [4.2 * TILE, 17.0 * TILE].forEach(wx => {
        ctx.fillStyle = '#d4a238'; ctx.fillRect(wx - 2, 1.3 * TILE, 32, 22);
        ctx.fillStyle = '#7ec8eb'; ctx.fillRect(wx, 1.3 * TILE + 2, 28, 18);
        ctx.fillStyle = '#d4f5ff'; ctx.fillRect(wx + 2, 1.3 * TILE + 4, 12, 8);
      });
      if (this.arc === 2 && !s.ch3Talked) {
        this.drawQuestMarker(ctx, 20.9 * TILE, 5.8 * TILE);
      }
    }
  };

  App.collectArc2Drawables = function (ctx, map, drawables) {
    if (map.mansionFacade) {
      const m = map.mansionFacade;
      drawables.push({
        sortY: m.y + m.h,
        draw: () => drawSevenDragonsMansion(ctx, m)
      });
    }
    // Highlight Aurelia's empty desk with manga sticker in Classroom XI-A during Arc 2!
    if (this.arc === 2 && map.id === 'classroom') {
      drawables.push({
        sortY: 12.6 * TILE,
        draw: () => {
          ctx.fillStyle = '#ff59b4';
          ctx.fillRect(17.1 * TILE, 12.2 * TILE, 5, 4);
          ctx.fillStyle = '#ffe066';
          ctx.fillRect(17.2 * TILE, 12.3 * TILE, 3, 2);
        }
      });
    }
  };
})();

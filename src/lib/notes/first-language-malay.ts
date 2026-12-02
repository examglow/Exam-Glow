import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE First Language Malay (0696) 2025–2027 Syllabus Notes
 * Standard Malay based on Tatabahasa Dewan. Covers Paper 1 Reading & Directed Writing
 * (Pemahaman, Ringkasan, Penulisan Terarah) and Paper 2 Composition (Hujah/Perbincangan, Deskriptif, Naratif)
 * plus Tatabahasa Dewan & Exam Mastery. Strictly text-only with zero figures.
 */
export const FIRST_LANGUAGE_MALAY: SubjectNotes = {
  id: "first-language-malay",
  name: "First Language Malay (0696)",
  code: "0696",
  color: "bg-red-700",
  chapters: [
    {
      number: 1,
      title: "Pemahaman dan Analisis Teks (Paper 1: Reading & Stylistic Analysis)",
      section: "Kertas 1 — Membaca & Pemahaman",
      topic: "Makna Tersurat, Makna Tersirat, Nada Penulis, dan Gaya Bahasa",
      intro:
        "Kertas 1 Bahasa Melayu Pertama (0696) menguji keupayaan calon membaca secara kritis pelbagai genre teks fiksyen dan bukan fiksyen dalam Bahasa Melayu Baku (berpandukan *Tatabahasa Dewan*). Calon perlu mengenal pasti maklumat tersurat, mentafsir maksud tersirat, menilai sikap penulis, serta menganalisis kesan pemilihan kata dan gaya bahasa terhadap pembaca.",
      subheadings: [
        {
          title: "Makna Tersurat, Tersirat, dan Sikap Penulis",
          body: "Membezakan fakta yang dinyatakan secara langsung daripada implikasi halus memerlukan pembacaan teliti terhadap konteks dan nada wacana.",
          groups: [
            {
              subTitle: "Teknik Menjawab Soalan Pemahaman",
              bullets: [
                "**Makna Tersurat**: Fakta atau isi penting yang dinyatakan secara jelas dalam petikan; jawab dengan tepat menggunakan ayat sendiri sejauh mungkin tanpa menyalin keseluruhan perenggan.",
                "**Makna Tersirat (Inferens)**: Kesimpulan logik berdasarkan petunjuk teks, pilihan kata kerja emotif, atau situasi watak.",
                "**Nada dan Pendirian Penulis**: Kenal pasti sama ada penulis bersikap objektif, kritis, sinis, empati, atau menyokong melalui kata sifat dan penanda wacana (*walau bagaimanapun*, *hakikatnya*, *sayangnya*).",
              ],
            },
            {
              subTitle: "Kesepadanan Markah dan Ketepatan Jawapan",
              bullets: [
                "**Padanan Markah**: Soalan 2 markah memerlukan dua isi yang berbeza dan jelas; soalan 3 markah memerlukan tiga isi atau huraian lengkap.",
                "**Makna Perkataan dalam Konteks**: Jelaskan maksud frasa atau kata mengikut konteks petikan, bukan definisi kamus yang terlalu umum.",
              ],
            },
          ],
          examinerTips: [
            "Gariskan kata kunci soalan (*mengapa, bagaimana, apakah kesan*) sebelum membaca petikan agar fokus carian maklumat lebih tajam.",
            "Jangan sekali-kali memasukkan pendapat peribadi dalam soalan pemahaman teks; semua jawapan mesti berakar daripada bukti dalam petikan.",
          ],
          commonMistakes: [
            "Menyalin petikan bulat-bulat (menyalin terus) untuk soalan yang memerlukan penerangan dengan perkataan sendiri.",
            "Mengabaikan kata kunci 'mengikut konteks petikan' sehingga memberi maksud perkataan yang salah.",
          ],
          recap: [
            "Pemahaman aras tinggi menuntut ketepatan isi tersurat, kepekaan terhadap makna tersirat, dan jawapan ringkas menggunakan ayat sendiri.",
          ],
        },
        {
          title: "Analisis Gaya Bahasa dan Kesan Retorik",
          body: "Calon Bahasa Melayu Pertama perlu menjelaskan bagaimana pilihan diksi, majaz, dan struktur ayat membangkitkan emosi atau meyakinkan pembaca.",
          groups: [
            {
              subTitle: "Unsur Gaya Bahasa Utama",
              bullets: [
                "**Simile, Metafora & Personifikasi**: Bandingan terus atau pemberian sifat manusia (*ombak mengganas*, *bagaikan kaca terhempas*) yang menghidupkan suasana.",
                "**Diksi Emotif & Kontras**: Penggunaan kata berkonotasi positif/negatif atau pasangan antonim untuk menajamkan hujah atau ketegangan.",
                "**Variasi Struktur Ayat**: Ayat pendek berturut-turut mencipta kepantasan dan ketegangan; ayat majmuk panjang menggambarkan renungan atau huraian mendalam.",
              ],
            },
            {
              subTitle: "Format Analisis Kesan Bahasa",
              bullets: [
                "**Teknik Petik–Terang–Kesan**: Petik frasa tepat daripada teks -> nyatakan maksud literal/kiasannya -> jelaskan kesan emosi atau gambaran mental kepada pembaca.",
              ],
            },
          ],
          examinerTips: [
            "Elakkan ulasan klise seperti 'ayat ini menarik perhatian pembaca'; nyatakan dengan spesifik emosi apa yang timbul (misalnya rasa cemas, simpati, atau kagum).",
            "Pilih frasa paling berkuasa daripada baris yang ditetapkan oleh soalan, bukan keseluruhan ayat yang panjang.",
          ],
          commonMistakes: [
            "Sekadar menamakan teknik ('penulis menggunakan metafora') tanpa menghuraikan kesannya.",
            "Memetik frasa di luar julat baris yang dinyatakan dalam soalan.",
          ],
          recap: [
            "Analisis gaya bahasa yang cemerlang menghubungkan pilihan diksi dan majaz terus kepada kesan psikologi pembaca.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Ringkasan dan Sintesis Maklumat (Summary Writing)",
      section: "Kertas 1 — Ringkasan",
      topic: "Pengekstrakan Isi Penting, Parafrasa, dan Pengurusan Had Patah Perkataan",
      intro:
        "Soalan ringkasan dalam Kertas 1 menguji kemahiran menyaring isi utama daripada teks stimulus, membuang huraian sampingan dan contoh yang tidak diperlukan, serta menggabungkan isi-isi tersebut menjadi satu perenggan yang lancar menggunakan perkataan sendiri.",
      subheadings: [
        {
          title: "Menyaring Isi Mengikut Fokus Soalan",
          body: "Ringkasan yang berjaya hanya mengandungi isi yang menjawab tugasan khusus soalan, bukan ringkasan keseluruhan artikel.",
          groups: [
            {
              subTitle: "Langkah Menyaring Isi",
              bullets: [
                "**Kenal Pasti Fokus Tugasan**: Adakah soalan meminta *punca*, *kesan*, *langkah mengatasi*, atau *faedah*? Abaikan isi yang berada di luar fokus tersebut.",
                "**Buang Contoh, Statistik & Perulangan**: Gugurkan contoh terperinci, petikan kata tokoh, dan pengulangan idea yang sama.",
                "**Sasaran Jumlah Isi**: Kenal pasti sekurang-kurangnya 10 hingga 15 isi berbeza daripada teks sebelum mula menulis draf.",
              ],
            },
          ],
          examinerTips: [
            "Tandakan dan nomborkan setiap isi penting di tepi kertas soalan semasa membaca petikan supaya tiada isi yang tercicir.",
            "Jika teks menyebut beberapa contoh bagi satu kategori (contohnya 'bas, kereta api, dan feri'), gabungkan menjadi satu frasa umum seperti 'pengangkutan awam'.",
          ],
          commonMistakes: [
            "Meringkaskan perenggan pengenalan teks yang hanya mengandungi latar belakang umum dan bukannya isi soalan.",
            "Mengulang isi yang sama dengan ayat yang berbeza sehingga membazir ruang perkataan.",
          ],
          recap: [
            "Penyaringan isi yang berdisiplin menumpukan perhatian sepenuhnya pada fokus soalan sambil menyingkirkan contoh dan huraian berulang.",
          ],
        },
        {
          title: "Parafrasa, Kohesi, dan Had Patah Perkataan",
          body: "Markah gaya bahasa ringkasan bergantung pada keupayaan calon menulis semula isi secara ringkas, kohesif, dan mematuhi had kata.",
          groups: [
            {
              subTitle: "Teknik Mengolah Ayat Sendiri",
              bullets: [
                "**Penggunaan Sinonim & Kata Terbitan**: Tukar struktur ayat aktif kepada pasif atau gunakan kata nama terbitan (*keberkesanan, pengurangan, peningkatan*) untuk memendekkan klausa.",
                "**Penanda Wacana Ringkas**: Hubungkan isi dengan lancar menggunakan *selain itu*, *tambahan pula*, *seterusnya*, dan *sebagai kesimpulan* tanpa ayat pengenalan atau penutup yang panjang.",
                "**Kepatuhan Had Perkataan**: Patuhi had patah perkataan yang ditetapkan (lazimnya sekitar 120–150 atau mengikut arahan kertas); perkataan yang melebihi had tidak akan dinilai.",
              ],
            },
          ],
          examinerTips: [
            "Tulis ringkasan dalam bentuk satu atau dua perenggan berterusan (prosa), bukan dalam bentuk senarai bernombor atau poin.",
            "Catat jumlah patah perkataan yang tepat di bahagian bawah ringkasan anda.",
          ],
          commonMistakes: [
            "Menulis perenggan pengenalan seperti 'Petikan ini membincangkan...' yang membazir 10–15 patah perkataan berharga.",
            "Menyalin frasa panjang daripada teks asal tanpa mengubah struktur ayat.",
          ],
          recap: [
            "Ringkasan terbaik menggabungkan isi padat secara parafrasa dengan penanda wacana ringkas dalam had patah perkataan yang ditetapkan.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Penulisan Terarah (Kertas 1: Directed Writing)",
      section: "Kertas 1 — Penulisan Terarah",
      topic: "Format Surat Rasmi, Laporan, Rencana, Ucapan, dan Penyesuaian Laras",
      intro:
        "Penulisan Terarah memerlukan calon bertindak balas terhadap satu atau dua teks rangsangan dengan menulis teks baharu dalam format tertentu (surat rasmi/tidak rasmi, rencana akhbar, laporan, ucapan, atau e-mel) sambil mengekalkan fakta teks dan menyesuaikan nada untuk khalayak sasaran.",
      subheadings: [
        {
          title: "Menguasai Format dan Laras Bahasa Khalayak",
          body: "Setiap jenis karangan terarah mempunyai konvensi format, kata sapaan, dan laras bahasa tersendiri yang mempengaruhi markah gaya.",
          groups: [
            {
              subTitle: "Jenis Format Utama 0696",
              bullets: [
                "**Surat Rasmi & E-mel Rasmi**: Alamat pengirim dan penerima, tarikh, panggilan hormat (*Tuan/Puan*), tajuk surat, penomboran isi, dan pengakuan penutup (*Yang benar*).",
                "**Laporan**: Tajuk laporan, isi bernombor dengan subjudul jelas, gaya objektif dan berfakta, serta pengakuan pelapor dan tarikh di bahagian akhir.",
                "**Rencana & Surat kepada Pengarang**: Tajuk menarik, nama penulis, pembukaan yang memikat pembaca umum, serta keseimbangan antara hujah fakta dan gaya persuasif.",
                "**Ucapan / Syarahan**: Kata alu-aluan mengikut protokol (*Yang dihormati Tuan Pengerusi Majlis...*), sapaan hadirin berkala (*Hadirin yang dikasihi*), dan penutup ucapan terima kasih.",
              ],
            },
          ],
          examinerTips: [
            "Kenal pasti tiga perkara sebelum menulis: **Peranan** anda (siapa saya?), **Khalayak** (kepada siapa saya menulis?), dan **Tujuan** (untuk memujuk, melapor, atau menasihati?).",
            "Pastikan semua poin daripada teks rangsangan diolah dan dikembangkan secara seimbang—jangan hanya menumpukan satu aspek.",
          ],
          commonMistakes: [
            "Menggunakan bahasa pasar atau singkatan tidak rasmi dalam surat rasmi atau laporan.",
            "Sekadar menyalin fakta daripada petikan tanpa memberi reaksi, penilaian, atau cadangan bernas mengikut peranan yang diminta.",
          ],
          recap: [
            "Kejayaan Penulisan Terarah bergantung pada ketepatan format, laras bahasa yang serasi dengan khalayak, dan pengolahan fakta rangsangan.",
          ],
        },
        {
          title: "Mengintegrasi dan Menilai Idea daripada Teks Rangsangan",
          body: "Calon cemerlang tidak hanya memindahkan maklumat, tetapi mensintesis dan menilai hujah teks rangsangan secara kritis.",
          groups: [
            {
              subTitle: "Strategi Sintesis & Penilaian",
              bullets: [
                "**Menjawab Semua Poin Tugasan**: Pastikan setiap butiran arahan dalam soalan dihuraikan dengan jelas dan disokong oleh fakta teks.",
                "**Penilaian Kritis**: Bincangkan kelebihan, kekurangan, dan implikasi jangka panjang idea yang dikemukakan dalam teks rangsangan.",
              ],
            },
          ],
          examinerTips: [
            "Rangkakan jadual kecil isi daripada Teks 1 dan Teks 2 sebelum menulis agar tiada isi penting yang tertinggal.",
            "Gunakan penanda wacana profesional (*sehubungan dengan itu*, *dari sudut pragmatik*, *namun demikian*) untuk mengaitkan fakta dengan cadangan anda.",
          ],
          commonMistakes: [
            "Mengabaikan salah satu daripada dua teks rangsangan atau mencipta fakta luar yang bercanggah dengan teks.",
            "Terlalu panjang pada pengenalan sehingga huraian penilaian tergesa-gesa.",
          ],
          recap: [
            "Sintesis menyeluruh dan penilaian kritikal terhadap teks rangsangan membezakan skrip gred A* daripada ringkasan semata-mata.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Penulisan Hujah dan Perbincangan (Kertas 2: Argumentative & Discursive)",
      section: "Kertas 2 — Penulisan Komposisi",
      topic: "Tesis Jelas, Hujah Berimbang, Sangahan, dan Kesimpulan Mantap",
      intro:
        "Dalam Kertas 2, calon boleh memilih karangan berbentuk perbahasan/hujah (menyokong satu pendirian secara tegas) atau perbincangan (menilai kedua-dua belah pihak secara objektif). Kematangan pemikiran, susunan perenggan logik, dan kepelbagaian kosa kata akademik sangat diutamakan.",
      subheadings: [
        {
          title: "Struktur Karangan Hujah vs Perbincangan",
          body: "Memahami perbezaan antara karangan hujah (persuasif sehala dengan sangahan) dan perbincangan (berimbang dua hala) mengelakkan kekeliruan nada.",
          groups: [
            {
              subTitle: "Rangka Empat Langkah Perenggan Isi (PEEL)",
              bullets: [
                "**Isi Utama (Point)**: Ayat topik yang jelas di awal setiap perenggan.",
                "**Huraian (Elaboration)**: Penjelasan sebab-akibat secara mendalam menggunakan hujah logik, sosial, atau ekonomi.",
                "**Contoh (Example)**: Bukti realistik dan relevan (bukan statistik rekaan yang tidak munasabah).",
                "**Penegasan (Link)**: Mengaitkan kembali hujah kepada tesis soalan.",
              ],
            },
            {
              subTitle: "Menangani Hujah Balas (Counter-Argument)",
              bullets: [
                "**Pengakuan dan Sangahan**: Mengemukakan pandangan pihak lawan secara adil (*Ada pihak yang berpendapat bahawa...*) sebelum mematahkannya dengan hujah yang lebih kukuh (*Namun, hakikatnya...*).",
              ],
            },
          ],
          examinerTips: [
            "Jangan menulis karangan yang tergantung tanpa pendirian dalam soalan 'Sejauh manakah anda bersetuju?'; nyatakan pendirian yang matang dalam kesimpulan.",
            "Gunakan peribahasa atau ungkapan menarik yang benar-benar relevan secara semula jadi—elakkan menyelitkan peribahasa secara paksa.",
          ],
          commonMistakes: [
            "Mengemukakan hujah yang bersifat emosional atau berkhutbah tanpa bukti logik.",
            "Mengulang isi yang sama di perenggan ketiga dan keempat dengan perkataan berbeza.",
          ],
          recap: [
            "Perenggan berstruktur PEEL, sangahan hujah balas yang adil, dan kesimpulan sintetik membina karangan hujah yang berwibawa.",
          ],
        },
        {
          title: "Pendahuluan Berkesan dan Penutup Sintetik",
          body: "Pendahuluan menarik dan kesimpulan bernas meninggalkan tanggapan pertama dan terakhir yang kukuh kepada pemeriksa.",
          groups: [
            {
              subTitle: "Teknik Pendahuluan & Penutup",
              bullets: [
                "**Pendahuluan Deduktif**: Mulakan dengan konteks isu semasa atau fenomena sejagat -> sempitkan kepada fokus soalan -> nyatakan tesis atau skop perbincangan.",
                "**Penutup Sintetik**: Rumuskan titik pertemuan hujah utama -> berikan saranan atau wawasan masa hadapan tanpa memperkenalkan isi baharu.",
              ],
            },
          ],
          examinerTips: [
            "Elakkan ayat pembuka lapuk seperti 'Pada zaman globalisasi yang serba moden ini...'; mulakan dengan pemerhatian spesifik tentang topik.",
            "Pastikan penutup menjawab soalan tajuk secara muktamad.",
          ],
          commonMistakes: [
            "Menulis pendahuluan yang terlalu panjang sehingga memakan satu pertiga daripada keseluruhan karangan.",
            "Memasukkan idea baharu yang belum pernah dibincangkan ke dalam perenggan kesimpulan.",
          ],
          recap: [
            "Pendahuluan berfokus dan kesimpulan sintetik memberikan kerangka kemas kepada karangan Kertas 2.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Penulisan Deskriptif dan Naratif (Kertas 2: Creative Writing)",
      section: "Kertas 2 — Penulisan Kreatif",
      topic: "Imej Deria, Suasana, Struktur Plot, dan Perwatakan",
      intro:
        "Bahagian Penulisan Kreatif Kertas 2 memberi peluang kepada calon mempamerkan penguasaan bahasa sastera melalui karangan deskriptif (pemerian suasana/tempat/peristiwa) atau naratif (cerpen yang mempunyai konflik, klimaks, dan peleraian yang meyakinkan).",
      subheadings: [
        {
          title: "Penulisan Deskriptif: Membina Suasana Melalui Deria",
          body: "Karangan deskriptif menuntut calon 'melukis dengan kata-kata' tanpa tergelincir menjadi cerita aksi yang tergesa-gesa.",
          groups: [
            {
              subTitle: "Teknik Pancaindera & Pergerakan Kamera",
              bullets: [
                "**Lima Deria**: Gabungkan penglihatan (warna, bayang), pendengaran (desiran angin, derapan kaki), bau (haruman tanah basah, asap), sentuhan (sejuk, kasar), dan rasa.",
                "**Fokus Ruang (Zoom-In / Zoom-Out)**: Gerakkan pemerhatian secara teratur dari panorama luas ke butiran mikro yang signifikan.",
                "**Kosa Kata Tepat**: Pilih kata kerja dan kata adjektif spesifik (*berkerdipan, mengaum, suram, hening*) menggantikan kata umum seperti *cantik* atau *besar*.",
              ],
            },
          ],
          examinerTips: [
            "Jika anda memilih tajuk deskriptif (contohnya 'Suasana di sebuah pasar malam' atau 'Ketenangan sebelum ribut'), fokuskan pada suasana dan deria—jangan bertukar menjadi plot cerita kemalangan atau jenayah.",
            "Gunakan kontras (contohnya kesibukan siang vs kesunyian malam) untuk menghidupkan gambaran.",
          ],
          commonMistakes: [
            "Menulis karangan deskriptif sebagai senarai objek tanpa kesinambungan emosi atau suasana.",
            "Menggunakan terlalu banyak kata adjektif dalam satu ayat sehingga bunyinya berlebih-lebihan.",
          ],
          recap: [
            "Pemerian deria yang terkawal dan peralihan ruang yang teratur mencipta karangan deskriptif yang memukau.",
          ],
        },
        {
          title: "Penulisan Naratif: Konflik, Watak, dan Klimaks",
          body: "Cerita naratif yang berkesan menumpukan pada satu konflik manusiawi yang realistik, perkembangan watak yang tulen, dan peleraian yang memuaskan.",
          groups: [
            {
              subTitle: "Binaan Plot & Teknik Penceritaan",
              bullets: [
                "**Satu Konflik Terfokus**: Elakkan plot filem aksi yang meleret; fokus pada satu atau dua watak dalam tempoh masa yang singkat untuk kedalaman psikologi.",
                "**Permulaan *In Media Res* atau Suasana**: Mulakan terus dengan dialog penting, persoalan dalaman, atau detik kritikal.",
                "**Imbas Kembali (*Flashback*) & Dialog Bermakna**: Gunakan dialog ringkas untuk mendedahkan perwatakan dan ketegangan, bukan sekadar berbual kosong.",
                "**Peleraian Realistik**: Akhiri cerita dengan perubahan dalaman atau kesedaran watak—elakkan pengakhiran klise seperti 'rupa-rupanya semua itu hanyalah mimpi'.",
              ],
            },
          ],
          examinerTips: [
            "Tunjukkan emosi melalui tingkah laku fizikal (*show, don't tell*): berbanding menulis 'dia sangat takut', gambarkan tangan yang menggigil dan nafas yang tersekat.",
            "Pastikan penggunaan kata ganti nama diri dan sudut pandangan pencerita (orang pertama *aku/saya* atau ketiga *dia*) kekal konsisten dari awal hingga akhir.",
          ],
          commonMistakes: [
            "Memasukkan terlalu banyak watak dan lokasi sehingga cerita menjadi kabur dan tergesa-gesa di akhir.",
            "Menggunakan penutup klise 'terjaga daripada mimpi' atau tragedi melampau yang tidak realistik.",
          ],
          recap: [
            "Konflik terfokus, teknik *show don't tell*, dan peleraian emosi yang tulen menghasilkan naratif bertaraf A*.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Tatabahasa Dewan, Ejaan Baku & Strategi Kertas 1–2",
      section: "Tatabahasa & Penguasaan Peperiksaan",
      topic: "Imbuhan, Ayat Aktif/Pasif, Kata Sendi Nama, dan Pengurusan Masa",
      intro:
        "Bab 6 merangkum hukum Bahasa Melayu Baku berdasarkan *Tatabahasa Dewan* yang diuji secara rasmi dalam peperiksaan 0696, berserta strategi pengurusan masa dan semakan akhir untuk Kertas 1 dan Kertas 2.",
      subheadings: [
        {
          title: "Hukum Tatabahasa Dewan yang Sering Diuji",
          body: "Ketepatan morfologi (imbuhan, penggandaan) dan sintaksis (binaan ayat pasif, kata sendi nama) memelihara kualiti bahasa baku.",
          groups: [
            {
              subTitle: "Kesalahan Umum Tatabahasa Baku",
              bullets: [
                "**Imbuhan *meN-...-kan* vs *meN-...-i***: *menghadiahi* + penerima (*menghadiahi ibu sebuah jam*) vs *menghadiahkan* + benda (*menghadiahkan sebuah jam kepada ibu*).",
                "**Ayat Pasif Diri Pertama/Kedua vs Ketiga**: *Buku itu saya baca* (bukan *dibaca oleh saya*); *Buku itu dibaca oleh Ali* (betul untuk diri ketiga).",
                "**Kata Sendi Nama *di / ke / pada / kepada / dari / daripada***: *di/ke* untuk tempat/arah; *pada* untuk masa/manusia/benda abstrak; *dari* untuk arah/tempat/masa; *daripada* untuk orang, perbandingan, asal kejadian.",
                "**Hukum D-M (Diterangkan–Menerangkan)**: *Sos cili* (betul), bukan *cili sos*; *mini bas* salah, *bas mini* betul.",
              ],
            },
            {
              subTitle: "Ejaan Baku dan Tanda Baca",
              bullets: [
                "**Imbuhan Pinjaman & Kata Majmuk**: *antabangsa* (salah) -> *antarabangsa*; *jawatankuasa*, *tanggungjawab*, *kerjasama* (dieja rapat); *pasar raya*, *gambar rajah* (dieja terpisah).",
                "**Kata Ganda Berimbuhan**: Gunakan tanda sempang yang betul (*bersalam-salaman*, *kemerah-merahan*, bukan *saling bersalam-salaman* yang lewah).",
              ],
            },
          ],
          examinerTips: [
            "Hapuskan kelewahan bahasa (pleonasm): jangan tulis *saling hormat-menghormati* (pilih *saling menghormati* atau *hormat-menghormati*), *para pelajar-pelajar* (*para pelajar*), atau *demi untuk* (pilih satu).",
            "Semak kata tugas *ialah* (diikuti frasa nama) berbanding *adalah* (diikuti frasa adjektif atau frasa sendi nama).",
          ],
          commonMistakes: [
            "Menggunakan 'di mana' atau 'yang mana' sebagai terjemahan langsung daripada 'where/which' dalam ayat penyata bahasa Melayu.",
            "Menulis 'di kalangan' (sepatutnya *dalam kalangan*) atau 'di masa ini' (sepatutnya *pada masa ini*).",
          ],
          recap: [
            "Mematuhi hukum ayat pasif, imbuhan tepat, kata sendi nama, dan mengelakkan kelewahan menjamin markah bahasa yang tinggi.",
          ],
        },
        {
          title: "Pengurusan Masa & Strategi Kertas 1 dan Kertas 2",
          body: "Pembahagian masa yang berdisiplin memastikan semua soalan berwajaran tinggi disiapkan dengan teliti dan disemak.",
          groups: [
            {
              subTitle: "Pelan Masa Kertas 1 & Kertas 2 (2 Jam Setiap Kertas)",
              bullets: [
                "**Kertas 1 (Membaca & Penulisan Terarah)**: Luangkan ~60–65 minit untuk Bahagian A (Pemahaman, Analisis Bahasa, Ringkasan) dan ~55–60 minit untuk Bahagian B (Penulisan Terarah + semakan tatabahasa).",
                "**Kertas 2 (Penulisan Komposisi)**: Pilih tajuk dengan bijak dalam 5 minit pertama; rangkakan isi selama 10 minit; tulis karangan (350–500 patah perkataan bagi setiap bahagian jika dua karangan, mengikut arahan kertas); simpan 5–10 minit untuk semakan ejaan dan imbuhan.",
              ],
            },
          ],
          examinerTips: [
            "Baca semua pilihan soalan Kertas 2 sebelum memilih—pilih tajuk yang anda mempunyai kosa kata paling kaya dan isi paling asli, bukan tajuk yang kelihatan paling pendek.",
            "Semasa menyemak di akhir masa, fokuskan semakan pada imbuhan, huruf besar, tanda baca dialog, dan kelewahan ayat.",
          ],
          commonMistakes: [
            "Terlebih masa pada soalan pemahaman 1–2 markah sehingga soalan ringkasan atau penulisan terarah terburu-buru.",
            "Menulis tanpa rangka isi sehingga karangan terkeluar daripada tajuk di pertengahan penulisan.",
          ],
          recap: [
            "Perancangan rangka, pematuhan masa, dan semakan tatabahasa akhir memastikan prestasi konsisten di kedua-dua kertas.",
          ],
        },
      ],
    },
  ],
};

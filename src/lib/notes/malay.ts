import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Malay (Foreign Language) (0546) 2028–2030 Syllabus Notes
 * Covers Topic Areas A–E (Everyday activities, Personal/social life, The world around us,
 * The world of work, The international world) + Ch 6 Grammar & Papers 1–4 Mastery.
 * Strictly text-only with zero figures.
 */
export const MALAY: SubjectNotes = {
  id: "malay",
  name: "Malay (Foreign Language) (0546)",
  code: "0546",
  color: "bg-red-500",
  chapters: [
    {
      number: 1,
      title: "Aktiviti Harian & Rutin (Topic Area A: Everyday Activities)",
      section: "Communication Across Contexts",
      topic: "Time, Daily Routine, Food & Drink, Health, and Shopping",
      intro:
        "Topic Area A builds practical survival and conversational fluency in Standard Malay for everyday life. Candidates learn to describe daily schedules, tell time, order traditional Malaysian and Indonesian-influenced dishes, discuss healthy eating and fitness, and handle shopping transactions.",
      subheadings: [
        {
          title: "Rutin Harian, Masa, dan Kesihatan (Daily Routine, Time, & Health)",
          body: "Describing daily schedules requires time markers, frequency adverbs, and common action verbs with *meN-* and *ber-* prefixes.",
          groups: [
            {
              subTitle: "Rutin Pagi hingga Malam (Daily Schedule)",
              bullets: [
                "**Waktu & Rutin**: Saya bangun pada pukul enam pagi, mandi, bersarapan, lalu pergi ke sekolah menaiki bas (I wake up at 6 AM, shower, have breakfast, and go to school by bus).",
                "**Kekerapan (Frequency)**: *selalu* (always), *biasanya* (usually), *kadang-kadang* (sometimes), *jarang-jarang* (rarely), *tidak pernah* (never).",
                "**Kesihatan & Kecergasan**: *makan makanan seimbang* (eat a balanced diet), *minum air secukupnya* (drink enough water), *bersenam tiga kali seminggu* (exercise three times a week), *sakit perut / demam* (stomachache / fever).",
              ],
            },
          ],
          examinerTips: [
            "Use clear time connectors such as *selepas itu* (after that), *kemudian* (then), and *sebelum tidur* (before sleeping) to sequence your daily routine smoothly.",
            "Remember Malay does not conjugate verbs for tense; use time markers like *semalam* / *sudah* (past), *sedang* (ongoing), and *akan* (future) accurately.",
          ],
          commonMistakes: [
            "Forgetting *pada* before clock times (write *pada pukul tujuh*, not *di pukul tujuh*).",
            "Mixing colloquial slang (*tak nak*, *tengah makan*) into formal Paper 4 writing instead of *tidak mahu* / *sedang makan*.",
          ],
          recap: [
            "Time markers (*sudah/sedang/akan*) and frequency adverbs clearly anchor everyday routines in Malay.",
          ],
        },
        {
          title: "Makanan, Minuman, dan Membeli-belah (Food, Drink & Shopping)",
          body: "Ordering food and negotiating purchases relies on polite requests, classifiers (penjodoh bilangan), and quantity phrases.",
          groups: [
            {
              subTitle: "Di Restoran & Di Pasar (Restaurant & Market Transactions)",
              bullets: [
                "**Hidangan Popular**: *nasi lemak*, *sate*, *rendang*, *mi goreng*, *teh tarik*, *jus buah-buahan*.",
                "**Memesan Makanan**: *Boleh saya lihat menu? Saya mahu sepinggan nasi goreng tanpa cili, dan segelas air suam, terima kasih.*",
                "**Membeli-belah & Harga**: *Berapakah harga baju ini? Boleh kurangkan harga sedikit? Adakah saiz yang lebih besar?*",
              ],
            },
          ],
          examinerTips: [
            "Always use polite expressions (*sila*, *tolong*, *maaf*, *terima kasih*) in Paper 3 role-plays to maximize communication marks.",
            "Pay attention to classifiers (*penjodoh bilangan*) such as *sepinggan* (a plate of), *secawan* (a cup of), *sehelai* (a piece of cloth/shirt), *sebuah* (large objects/buildings).",
          ],
          commonMistakes: [
            "Using *berapa* without context instead of *berapakah harga...* or *berapakah jumlahnya*.",
            "Confusing *pedas* (spicy) with *manis* (sweet), *masin* (salty), and *masam* (sour) in listening tasks.",
          ],
          recap: [
            "Polite transactional phrases and accurate classifiers make food and shopping dialogues natural and precise.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Kehidupan Peribadi dan Sosial (Topic Area B: Personal & Social Life)",
      section: "Communication Across Contexts",
      topic: "Family, Friends, Home, Hobbies, and Cultural Festivals",
      intro:
        "Topic Area B explores personal identity, family relationships, home life, leisure hobbies, and major cultural festivals in the Malay-speaking world such as Hari Raya Aidilfitri, Tahun Baru Cina, Deepavali, and Hari Kebangsaan.",
      subheadings: [
        {
          title: "Keluarga, Rakan, dan Tempat Tinggal (Family, Friends & Home)",
          body: "Describing people and homes uses possessive pronouns (*saya, kami, kita, mereka*), adjectives, and location words.",
          groups: [
            {
              subTitle: "Ahli Keluarga & Sifat Peribadi",
              bullets: [
                "**Keluarga**: *ibu bapa* (parents), *abang/kakak* (older brother/sister), *adik* (younger sibling), *datuk/nenek* (grandparents), *sepupu* (cousin).",
                "**Sifat Fizikal & Peribadi**: *tinggi lampai* (tall), *peramah* (friendly), *rajin* (hardworking), *lucu* (funny), *penyayang* (loving), *bertanggungjawab* (responsible).",
                "**Rumah**: *rumah teres / pangsapuri* (terraced house / apartment), *ruang tamu* (living room), *dapur* (kitchen), *bilik tidur* (bedroom), *taman bunga* (garden).",
              ],
            },
          ],
          examinerTips: [
            "Distinguish carefully between *kami* (we, excluding the listener) and *kita* (we, including the listener) in both speaking and writing.",
            "Remember the Noun + Adjective order in Malay: *rumah besar* (big house), *sahabat baik* (good friend)—never Adjective + Noun.",
          ],
          commonMistakes: [
            "Writing English word order (*baik kawan* instead of *kawan baik*).",
            "Confusing *abang* (older brother) with *adik lelaki* (younger brother).",
          ],
          recap: [
            "Noun-first word order and accurate family/personality vocabulary allow rich descriptions of personal life.",
          ],
        },
        {
          title: "Hobi, Masa Lapang, dan Perayaan (Hobbies & Cultural Celebrations)",
          body: "Discussing recreational interests and community celebrations highlights cultural knowledge and opinion justification.",
          groups: [
            {
              subTitle: "Aktiviti Masa Lapang & Perayaan Utama",
              bullets: [
                "**Hobi & Sukan**: *membaca novel*, *melukis*, *bermain badminton*, *berbasikal*, *melayari internet*, *menonton filem*.",
                "**Hari Raya Aidilfitri & Perayaan**: *berpuasa di bulan Ramadan*, *memakai baju kurung dan baju Melayu*, *mengunjungi sanak saudara*, *rumah terbuka* (open house), *menerima duit raya*.",
                "**Memberi Pendapat**: *Pada pendapat saya...*, *Saya sangat gemar... kerana aktiviti ini menyihatkan badan dan menenangkan fikiran.*",
              ],
            },
          ],
          examinerTips: [
            "In Paper 4 essays, vary opinion phrases instead of repeating *saya suka*; use *saya amat meminati*, *hobi kegemaran saya ialah*, or *saya berasa seronok apabila*.",
            "Include cultural details like *rumah terbuka* (open house) and *gotong-royong* (community cooperation) when writing about festivals.",
          ],
          commonMistakes: [
            "Omitting *kerana* or failing to explain *why* you enjoy an activity.",
            "Using *di* instead of *pada* with festival days or weekends (*pada hujung minggu*, *pada Hari Raya*).",
          ],
          recap: [
            "Justified opinions and authentic Malay cultural vocabulary elevate personal essays and speaking conversations.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Dunia di Sekeliling Kita (Topic Area C: The World Around Us)",
      section: "Communication Across Contexts",
      topic: "Hometown, Transport, Weather, and Environmental Protection",
      intro:
        "Topic Area C covers local surroundings, directions, urban versus rural life, public transport, tropical weather patterns, and practical environmental issues such as recycling, deforestation, and air pollution.",
      subheadings: [
        {
          title: "Bandar, Kampung, dan Pengangkutan (Town, Village & Transport)",
          body: "Comparing city and countryside life requires comparative structures (*lebih... daripada*, *paling*) and transport vocabulary.",
          groups: [
            {
              subTitle: "Kehidupan Bandar vs Desa & Pengangkutan",
              bullets: [
                "**Bandar vs Kampung**: Bandar mempunyai *pusat beli-belah, hospital, kesesakan lalu lintas*; kampung menawarkan *udara segar, suasana tenang, pemandangan hijau*.",
                "**Arah & Pengangkutan**: *belok kiri/kanan* (turn left/right), *terus sahaja* (go straight), *stesen kereta api*, *lapangan terbang*, *pengangkutan awam* (LRT, bas, teksi).",
              ],
            },
          ],
          examinerTips: [
            "Form comparatives with *lebih [adj] daripada* ('more ... than') and superlatives with *paling [adj]* or *ter-[adj]* ('most ...').",
            "In Paper 1 listening, listen closely for direction prepositions (*di hadapan*, *di sebelah*, *di seberang jalan*, *berhampiran dengan*).",
          ],
          commonMistakes: [
            "Using *dari* instead of *daripada* in comparisons (always write *lebih tenang daripada bandar*).",
            "Confusing *pergi dengan bas* / *menaiki bas* with unnatural literal phrasing.",
          ],
          recap: [
            "Comparative structures and clear directional prepositions enable accurate spatial and transport descriptions.",
          ],
        },
        {
          title: "Cuaca dan Pemeliharaan Alam Sekitar (Weather & Environment)",
          body: "Discussing tropical climate and ecological conservation calls for cause-and-effect linkers and modal verbs (*mesti, perlu, harus*).",
          groups: [
            {
              subTitle: "Iklim Tropika & Isu Alam Sekitar",
              bullets: [
                "**Cuaca**: *cuaca panas dan lembap*, *hujan lebat*, *banjir kilat* (flash flood), *ribut petir*, *musim tengkujuh* (monsoon season).",
                "**Masalah & Penyelesaian Hijau**: *pencemaran udara dan sungai*, *jerebu* (haze), *kitar semula* (recycle), *menjimatkan air dan elektrik*, *menanam pokok*.",
              ],
            },
          ],
          examinerTips: [
            "Use modal obligation words (*kita haruslah*, *kerajaan perlulah*, *masyarakat mestilah*) to propose environmental solutions in Paper 4.",
            "Link causes and effects cleanly with *disebabkan oleh* (caused by) and *mengakibatkan* (results in).",
          ],
          commonMistakes: [
            "Confusing *jerebu* (haze/smog) with *hujan* (rain) or *kabus* (natural mist).",
            "Writing *kita perlu untuk menjaga* (redundant *untuk* after *perlu*; write *kita perlu menjaga*).",
          ],
          recap: [
            "Environmental terminology paired with obligation modals supports persuasive writing on sustainability.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Dunia Pekerjaan dan Pendidikan (Topic Area D: The World of Work)",
      section: "Communication Across Contexts",
      topic: "School Life, Subjects, Part-Time Jobs, and Career Plans",
      intro:
        "Topic Area D prepares candidates to discuss school facilities, academic subjects, teachers and uniforms, part-time work experience, and future university and career ambitions.",
      subheadings: [
        {
          title: "Kehidupan Sekolah dan Mata Pelajaran (School & Subjects)",
          body: "Evaluating school routines and academic preferences involves school nouns, opinion markers, and future intentions.",
          groups: [
            {
              subTitle: "Sekolah & Kurikulum",
              bullets: [
                "**Mata Pelajaran**: *Matematik, Sains, Sejarah, Geografi, Bahasa Melayu, Bahasa Inggeris, Pendidikan Jasmani, Seni Visual*.",
                "**Kemudahan & Aktiviti**: *perpustakaan*, *makmal sains*, *kantin*, *dewan sekolah*, *kegiatan kokurikulum* (co-curricular clubs/sports).",
              ],
            },
          ],
          examinerTips: [
            "Explain *why* you like or dislike a subject using specific reasons: *Saya meminati Sains kerana gemar menjalankan eksperimen di makmal.*",
            "Use *iaitu* or *seperti* to list co-curricular activities smoothly.",
          ],
          commonMistakes: [
            "Writing *saya belajar di sekolah menengah* when forgetting to mention specific subjects or timetables asked in bullet points.",
            "Confusing *guru* (teacher) with *pelajar / murid* (student).",
          ],
          recap: [
            "School vocabulary and clear subject justifications are core speaking and writing topics.",
          ],
        },
        {
          title: "Kerjaya, Kerja Sambilan, dan Masa Hadapan (Careers & Future Plans)",
          body: "Discussing future jobs and work experience requires future markers (*akan, bercadang untuk, berhasrat*) and occupational nouns.",
          groups: [
            {
              subTitle: "Pekerjaan & Cita-cita",
              bullets: [
                "**Kerjaya**: *doktor, jurutera, guru, peguam, akauntan, ahli perniagaan, pengatur cara komputer, wartawan*.",
                "**Kerja Sambilan & Kemahiran**: *bekerja sambilan semasa cuti sekolah*, *menimba pengalaman*, *berdikari*, *menguruskan masa*, *bekerjasama dalam pasukan*.",
                "**Rancangan Masa Depan**: *Selepas tamat peperiksaan IGCSE, saya bercadang untuk melanjutkan pelajaran ke universiti dalam bidang perubatan.*",
              ],
            },
          ],
          examinerTips: [
            "In Paper 3 speaking and Paper 4 writing, always include at least one future-tense statement (*Saya akan... / Saya bercadang untuk...*) to demonstrate tense range.",
            "Learn the *peN-* / *juru-* / *ahli* patterns for professions (*penulis, juruterbang, ahli sains*).",
          ],
          commonMistakes: [
            "Omitting *untuk* after *bercadang* or *bercita-cita* (write *bercadang untuk menjadi*).",
            "Using *kerja* (work) where *pekerjaan* or *kerjaya* (career) is needed.",
          ],
          recap: [
            "Future markers and career-skill vocabulary prepare candidates for work and ambition prompts.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Dunia Antarabangsa & Pelancongan (Topic Area E: The International World)",
      section: "Communication Across Contexts",
      topic: "Travel, Tourism, Countries, Languages, and Global Events",
      intro:
        "Topic Area E broadens communication to international travel, accommodation, holiday experiences, foreign languages, cultural exchange, and global events such as sports tournaments and charity drives.",
      subheadings: [
        {
          title: "Pelancongan, Penginapan, dan Negara (Travel, Hotels & Countries)",
          body: "Narrating past holidays and planning future trips tests past/future narration, accommodation terms, and country names.",
          groups: [
            {
              subTitle: "Pengalaman Bercuti & Penginapan",
              bullets: [
                "**Tempahan & Penginapan**: *menempah tiket penerbangan*, *menginap di hotel lima bintang / inap desa (homestay)*, *bilik berhawa dingin*, *menikmati pemandangan pantai*.",
                "**Negara & Bahasa**: *Malaysia, Singapura, Indonesia, United Kingdom, Jepun*; *bertutur dalam pelbagai bahasa*, *bertukar-tukar budaya*.",
              ],
            },
          ],
          examinerTips: [
            "Narrate holiday essays cleanly in the past using *Pada cuti sekolah yang lalu*, *Kami telah melawat*, and end with a future wish (*Saya berharap dapat ke sana lagi*).",
            "Use descriptive reactions (*pengalaman yang tidak dapat dilupakan*, *sangat mengagumkan*) to raise expression marks.",
          ],
          commonMistakes: [
            "Forgetting that country/language words don't capitalize inconsistently—capitalize country and language names properly (*Bahasa Melayu*, *Malaysia*).",
            "Confusing *melawat* (to visit places/museums/people) with *melancong* (to travel as a tourist).",
          ],
          recap: [
            "Holiday narration combining past actions, accommodation details, and personal reflections scores highly in Paper 4.",
          ],
        },
        {
          title: "Peristiwa Global dan Pertukaran Budaya (Global Events & Culture)",
          body: "Discussing international sports, technology, and global cooperation introduces higher-band discursive vocabulary.",
          groups: [
            {
              subTitle: "Sukan Antarabangsa & Masyarakat Global",
              bullets: [
                "**Acara Antarabangsa**: *Sukan Olimpik*, *Piala Dunia*, *memupuk semangat perpaduan*, *mengharumkan nama negara*.",
                "**Teknologi & Komunikasi Global**: *telefon pintar*, *media sosial*, *menghubungkan masyarakat dunia*, *menggunakan teknologi secara bijak*.",
              ],
            },
          ],
          examinerTips: [
            "In Paper 4 Task 3 (longer writing), give both advantages and disadvantages of topics like social media or tourism using *Di samping kebaikan... terdapat juga keburukan seperti...*.",
            "Check that plural concepts don't get doubled unnecessarily when numbers or quantifiers already appear (*banyak negara*, NOT *banyak negara-negara*).",
          ],
          commonMistakes: [
            "Redundant plural reduplication after quantifiers like *banyak*, *semua*, *beberapa* (write *semua pelajar*, never *semua pelajar-pelajar*).",
            "Using *kerana sebab* together (redundant; use either *kerana* or *disebabkan oleh*).",
          ],
          recap: [
            "Balanced evaluation of global events and technology demonstrates readiness for the top grade band.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Tatabahasa Asas & Strategi Kertas 1–4 (Grammar & Exam Mastery)",
      section: "Grammatical Accuracy & Exam Technique",
      topic: "Affixes (Imbuhan), Negation, Reduplication, and Papers 1–4 Strategy",
      intro:
        "Chapter 6 consolidates high-yield Malay grammar rules for 0546—including verb affixes, *tidak* vs *bukan*, classifiers, and plural avoidance—alongside targeted exam strategies for Paper 1 Listening, Paper 2 Reading, Paper 3 Speaking, and Paper 4 Writing.",
      subheadings: [
        {
          title: "Sistem Tatabahasa Melayu Baku (Core Grammar Rules)",
          body: "Mastering basic Standard Malay morphology and negation prevents the most frequent accuracy deductions.",
          groups: [
            {
              subTitle: "Imbuhan & Kata Nafi (Affixes & Negation)",
              bullets: [
                "**Imbuhan Utama**: *ber-* (intransitive/reflexive: *berjalan, bermain*), *meN-* (active transitive: *membaca, menulis, mengemas*), *di-* (passive: *dimasak, dibeli*), *ter-* (accidental/superlative: *terjatuh, terbaik*).",
                "**Tidak vs Bukan**: *tidak* negates verbs and adjectives (*tidak pergi, tidak mahal*); *bukan* negates nouns and pronouns (*bukan guru, bukan saya*) or contrasts (*bukan sahaja... malah*).",
                "**Jangan**: Negative imperative ('do not...': *Jangan bising!*).",
              ],
            },
          ],
          examinerTips: [
            "Learn the nasal assimilation rules for *meN-* prefixes: *m-* before b/p (*membaca, memukul*), *n-* before d/t (*mendengar, menulis*), *ng-* before g/k/vowels (*mengajar, mengambil*), *ny-* before s (*menyapu*).",
            "Double-check *tidak* vs *bukan* before submitting Paper 4—it is one of the easiest grammar errors to fix during proofreading.",
          ],
          commonMistakes: [
            "Using *tidak* before a noun (*saya tidak pelajar* instead of *saya bukan pelajar*).",
            "Retaining initial *p, t, k, s* after *meN-* where they should drop (*memilih* not *mempilih*; *menulis* not *mentulis*).",
          ],
          recap: [
            "Correct *meN-* assimilation and *tidak/bukan* negation establish clean Standard Malay accuracy.",
          ],
        },
        {
          title: "Strategi Kertas 1–4 (Papers 1–4 Exam Mastery)",
          body: "Each of the four equally weighted papers rewards disciplined preparation and clear communication.",
          groups: [
            {
              subTitle: "Pelan Kejayaan Kertas 1–4",
              bullets: [
                "**Paper 1 Listening (50 mins, 40 marks)**: Read questions during pauses; watch for distractors where a speaker changes their mind (*tetapi akhirnya...*).",
                "**Paper 2 Reading (1 hr, 45 marks)**: Match answers directly to question words (*Siapa, Bila, Di mana, Mengapa*); answer concisely in Malay without copying whole irrelevant paragraphs.",
                "**Paper 3 Speaking (10 mins)**: Complete both role-plays cleanly, then expand Topic Conversation answers with reasons (*kerana*) and past/future time frames.",
                "**Paper 4 Writing (1 hr, 45 marks)**: Q1 form-filling; Q2 short directed writing (80–90 words); Q3 choice of email/article/narrative (130–140 words) covering EVERY bullet point.",
              ],
            },
          ],
          examinerTips: [
            "In Paper 4 Q2 and Q3, tick off every bullet point from the question prompt as you write; leaving out one bullet point caps your Content mark.",
            "Include at least three time frames (past, present, future) and justified opinions in Q3 to unlock the highest Language band.",
          ],
          commonMistakes: [
            "Answering Paper 2 Reading questions in English when Malay is required.",
            "Writing well below 130 words in Paper 4 Q3, leaving bullet points underdeveloped.",
          ],
          recap: [
            "Full bullet-point coverage, multi-tense narration, and careful distractor checking maximize marks across Papers 1–4.",
          ],
        },
      ],
    },
  ],
};

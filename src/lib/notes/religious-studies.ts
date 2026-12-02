import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Religious Studies (0490) 2028 Syllabus Notes
 * Covers all three world religions in the 2028 specification (Christianity, Islam, Judaism)
 * across Paper 1 (Worship, Beliefs & Scriptures, Festivals/Fasts/Pilgrimage) and
 * Paper 2 (Sacred Places, Rites of Passage, Ethics/Community) + Exam Strategy.
 * Strictly text-only with zero figures.
 */
export const RELIGIOUS_STUDIES: SubjectNotes = {
  id: "religious-studies",
  name: "Religious Studies (0490)",
  code: "0490",
  color: "bg-amber-600",
  chapters: [
    {
      number: 1,
      title: "Christianity (Paper 1): Worship, Beliefs, Scriptures & Festivals",
      section: "Christianity — Foundations",
      topic: "Church Worship, Trinity, Jesus, Bible, Christmas, Easter & Pilgrimage",
      intro:
        "Chapter 1 covers Paper 1 content for Christianity in the 2028 syllabus: communal and private worship (Eucharist, prayer), core doctrines (Trinity, Incarnation, Crucifixion, Resurrection, Salvation), the authority of the Bible, and major festivals and pilgrimages.",
      subheadings: [
        {
          title: "Christian Worship, Beliefs, and Scriptures",
          body: "Christian practice unites liturgical and non-liturgical worship around core creedal beliefs about God and Jesus Christ.",
          groups: [
            {
              subTitle: "Worship & Core Doctrines",
              bullets: [
                "**Church & Worship**: The Church as both sacred building (altar, font, lectern, pulpit) and community of believers; **Liturgical** (set prayers, Eucharist/Mass/Holy Communion remembering the Last Supper) vs **Non-liturgical/Informal** (spontaneous prayer, hymns, sermon); **The Lord's Prayer**.",
                "**Trinity & Incarnation**: One God in three persons—**Father, Son (Jesus), Holy Spirit**; **Incarnation** (God taking human form in Jesus, virgin birth).",
                "**Atonement & Resurrection**: Jesus's crucifixion provides **salvation** and forgiveness of sins; bodily **Resurrection** conquers death and promises eternal life.",
                "**The Bible**: Old Testament (shared Hebrew scriptures) + New Testament (Gospels, Acts, Epistles, Revelation); interpreted literally by fundamentalists or contextually by liberals.",
              ],
            },
          ],
          examinerTips: [
            "Always show **denominational diversity** within Christianity (e.g., Catholic/Anglican liturgical Eucharist vs Quaker silent worship or Baptist believer's baptism).",
            "Connect beliefs directly to **daily impact**—e.g., belief in Jesus's sacrifice inspires Christians to practise forgiveness and charity.",
          ],
          commonMistakes: [
            "Saying Christians worship *three gods*—Trinitarian Christians strictly affirm **one God** in three persons.",
            "Treating all Christian churches as identical in liturgy or Bible interpretation.",
          ],
          recap: [
            "Christian worship, creedal belief in the Trinity and Resurrection, and scriptural authority anchor Paper 1 answers.",
          ],
        },
        {
          title: "Christian Festivals, Fasts & Pilgrimage",
          body: "The liturgical calendar relives key events of Christ's life, while pilgrimage deepens spiritual renewal.",
          groups: [
            {
              subTitle: "Sacred Calendar & Pilgrimage",
              bullets: [
                "**Advent & Christmas**: Four-week Advent preparation -> **Christmas** celebrating the **Incarnation** (nativity plays, midnight Mass, carols, charity).",
                "**Lent, Holy Week & Easter**: 40 days of **Lent** fasting/penance -> Palm Sunday, Maundy Thursday, **Good Friday** (Crucifixion) -> **Easter Sunday** (Resurrection, paschal candle, joyful Eucharist).",
                "**Pilgrimage**: **Jerusalem** (Via Dolorosa, Church of the Holy Sepulchre), **Lourdes** (healing waters/Mary), **Iona / Taizé** (ecumenical retreat).",
              ],
            },
          ],
          examinerTips: [
            "Distinguish clearly between **Good Friday** (solemn remembrance of the Crucifixion) and **Easter Sunday** (joyful celebration of the Resurrection).",
            "Explain *both* the spiritual meaning and practical observances of each festival.",
          ],
          commonMistakes: [
            "Focusing only on secular traditions (Santa/chocolate eggs) instead of theological meaning (Incarnation/Resurrection).",
            "Confusing **Lent** (40 days before Easter) with **Advent** (4 weeks before Christmas).",
          ],
          recap: [
            "Advent, Christmas, Lent, Easter, and pilgrimage connect Christian believers personally to the life of Christ.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Christianity (Paper 2): Rites of Passage, Ethics & Community",
      section: "Christianity — Applied Living",
      topic: "Baptism, Confirmation, Marriage, Funerals, Charity & Moral Decision-Making",
      intro:
        "Chapter 2 covers Paper 2 content for Christianity: rites of passage (infant vs believer's baptism, confirmation, marriage, funerals), Christian social action and missionary work, and ethical teachings on wealth, justice, and forgiveness.",
      subheadings: [
        {
          title: "Christian Rites of Passage",
          body: "Sacraments and life-cycle ceremonies mark entry into the Church, covenant marriage, and hope in eternal life.",
          groups: [
            {
              subTitle: "Baptism, Marriage & Funerals",
              bullets: [
                "**Infant vs Believer's Baptism**: Water symbolizes washing away original sin and entry into the Christian family; **Infant** (Catholic/Anglican: godparents make vows, followed later by **Confirmation**) vs **Believer's** (Baptist/Pentecostal: full immersion upon personal confession of faith).",
                "**Christian Marriage**: Covenant before God ('till death us do part'), exchange of vows and rings, blessings for faithfulness and family.",
                "**Christian Funerals**: Commending the soul to God, readings (*'I am the resurrection and the life'*), prayers of comfort, burial or cremation reflecting hope of resurrection.",
              ],
            },
          ],
          examinerTips: [
            "Compare infant and believer's baptism fairly—both draw on Jesus's own baptism in the Jordan, differing on whether personal faith must precede the rite.",
            "Include specific symbolic actions (e.g., sign of the cross, lighting a baptismal candle, exchanging rings).",
          ],
          commonMistakes: [
            "Saying all Christians practise infant baptism—Baptists explicitly reject it.",
            "Forgetting the comforting role of funeral liturgy for bereaved relatives.",
          ],
          recap: [
            "Baptism, confirmation, marriage, and funerals sacralize key life transitions within the Christian community.",
          ],
        },
        {
          title: "Christian Ethics, Charity & Community Action",
          body: "Jesus's command to 'love your neighbour' guides Christian charity, justice, and moral choices.",
          groups: [
            {
              subTitle: "Moral Principles & Social Action",
              bullets: [
                "**Foundations of Ethics**: **Agape** (selfless love), **The Golden Rule**, **Parable of the Good Samaritan** and **Sheep & Goats** ('whatever you did for the least of these...').",
                "**Church in the Community**: Food banks, street pastors, **Christian Aid / CAFOD** tackling global poverty, reconciliation and forgiveness (**70 times 7**).",
                "**Stewardship & Wealth**: Earth belongs to God -> environmental stewardship; wealth is a responsibility, not an idol.",
              ],
            },
          ],
          examinerTips: [
            "Always anchor Christian ethical answers with named Gospel parables or teachings (Good Samaritan, Sermon on the Mount, Golden Rule).",
            "Explain *how* faith motivates action rather than just listing charity names.",
          ],
          commonMistakes: [
            "Writing generic secular moral opinions without linking them to Biblical teachings or Christian concepts like *agape*.",
            "Saying Christianity teaches money itself is evil—it warns against the *love* of money above God and neighbour.",
          ],
          recap: [
            "Agape love, stewardship, and active charity translate Gospel teachings into practical justice.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Islam (Paper 1): Worship, Beliefs, Scriptures & Festivals",
      section: "Islam — Foundations",
      topic: "Tawhid, Six Articles of Faith, Five Pillars, Qur'an, Hajj & Eid Festivals",
      intro:
        "Chapter 3 covers Paper 1 content for Islam: strict monotheism (*Tawhid*), the Six Articles of Faith (including *Akhirah* and *Qadr*), the Five Pillars of Islam (*Shahadah, Salah, Zakah, Sawm, Hajj*), the Qur'an and Hadith, and major festivals (*Eid al-Fitr, Eid al-Adha*).",
      subheadings: [
        {
          title: "Core Islamic Beliefs (Aqidah) & Scriptures",
          body: "Islamic theology rests on the absolute oneness of Allah (*Tawhid*), prophetic revelation, and accountability on the Day of Judgement.",
          groups: [
            {
              subTitle: "Six Articles of Faith & Sources of Authority",
              bullets: [
                "**Tawhid (Oneness of Allah)**: Allah is indivisible, transcendent, all-knowing, merciful; **Shirk** (associating partners with Allah) is the gravest sin.",
                "**Angels, Books & Prophets**: **Malaikah** (Jibril brought revelation); revealed scriptures (Tawrat, Zabur, Injil, **Qur'an** as final uncorrupted word of Allah); **Risalah** (Adam, Ibrahim, Musa, Isa, and **Muhammad (pbuh)** as the Seal of the Prophets).",
                "**Akhirah & Al-Qadr**: Bodily resurrection, **Day of Judgement**, Paradise (**Jannah**) and Hell (**Jahannam**); **Al-Qadr** (divine predestination balanced with human free will/accountability).",
                "**Qur'an & Sunnah/Hadith**: The **Qur'an** (114 surahs, memorized by *huffaz*, treated with *wudu*) alongside **Hadith** (recorded sayings/actions of the Prophet) guide Muslim life.",
              ],
            },
          ],
          examinerTips: [
            "Include accurate Arabic terms (*Tawhid, Shirk, Risalah, Akhirah, Jibril, Ummah*) with clear English explanations to reach top Level 4 marks.",
            "Explain *both* Sunni (6 Articles of Faith) and Shi'a (5 Roots of *Usul ad-Din*, including *Imamah* and *Adalah*) perspectives where relevant.",
          ],
          commonMistakes: [
            "Saying Muslims worship Muhammad (pbuh)—Muhammad is revered strictly as a human prophet and messenger, never divine.",
            "Confusing the **Qur'an** (direct word of Allah) with **Hadith** (sayings/traditions of Prophet Muhammad).",
          ],
          recap: [
            "Tawhid, prophethood, Akhirah, and the Qur'an/Sunnah form the bedrock of Islamic faith and authority.",
          ],
        },
        {
          title: "The Five Pillars, Festivals & Hajj",
          body: "The Five Pillars translate belief into disciplined daily worship, social solidarity, and global unity in the *Ummah*.",
          groups: [
            {
              subTitle: "Worship, Fasting, Charity & Pilgrimage",
              bullets: [
                "**Shahadah & Salah**: Declaration of faith; five daily prayers (**Fajr, Dhuhr, Asr, Maghrib, Isha**) preceded by **wudu** (ritual washing), facing the **Qiblah** (Makkah), plus Friday **Jumu'ah** congregation in the **Masjid** (mihrab, minbar).",
                "**Zakah (2.5% annual wealth tax) & Sawm (Ramadan)**: Purifies wealth for the poor/needy; fasting dawn-to-dusk during **Ramadan** builds *taqwa* (God-consciousness) and empathy, culminating in **Laylat al-Qadr** and **Eid al-Fitr**.",
                "**Hajj & Eid al-Adha**: Pilgrimage to Makkah (**Ihram** white garments symbolizing equality, **Tawaf** around Ka'bah, **Sa'y** between Safa/Marwah, standing at **Arafat**, stoning **Jamarat** at Mina) -> **Eid al-Adha** commemorating Prophet Ibrahim's willingness to sacrifice.",
              ],
            },
          ],
          examinerTips: [
            "Explain the **spiritual and social purpose** behind each ritual (e.g., *Ihram* removes class/wealth distinctions; *Zakah* purifies wealth and reduces poverty).",
            "Distinguish **Eid al-Fitr** (end of Ramadan) from **Eid al-Adha** (end of Hajj / Ibrahim's sacrifice).",
          ],
          commonMistakes: [
            "Confusing obligatory **Zakah** (2.5% of surplus savings) with voluntary charity (**Sadaqah**).",
            "Saying Ramadan fasting lasts 24 hours—it runs from **dawn (Fajr) to sunset (Maghrib)**.",
          ],
          recap: [
            "The Five Pillars and two Eids unite personal devotion (*taqwa*) with social equality across the global *Ummah*.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Islam (Paper 2): Rites of Passage, Ethics & Ummah",
      section: "Islam — Applied Living",
      topic: "Birth (Adhan/Aqiqah), Nikah Marriage, Funerals, Halal/Haram & Social Justice",
      intro:
        "Chapter 4 covers Paper 2 content for Islam: family life and rites of passage (birth rituals, *Nikah* marriage, modest funerals), Shari'ah guidance on *halal/haram*, justice, environmental stewardship (*Khalifah*), and charitable service.",
      subheadings: [
        {
          title: "Islamic Rites of Passage & Family Life",
          body: "From the first whispered words at birth to burial facing Makkah, every life stage affirms submission to Allah.",
          groups: [
            {
              subTitle: "Birth, Marriage & Death",
              bullets: [
                "**Birth**: **Adhan** whispered in baby's right ear (and *Iqamah* in left); **Tahneek** (sweet date); **Aqiqah** on day 7 (shaving head, giving weight in silver to poor, sacrifice); circumcision (*Khitan*) for boys.",
                "**Marriage (Nikah)**: Sacred social contract between consenting partners with witnesses, **Mahr** (groom's gift to bride), and celebratory **Walimah** banquet.",
                "**Funerals**: Prompt burial (usually within 24 hours), **Ghusl** (washing), simple white **Kafan** shroud, **Salat al-Janazah** (funeral prayer), body placed facing **Qiblah** without cremation.",
              ],
            },
          ],
          examinerTips: [
            "Explain *why* Muslim burials use a simple white shroud (*kafan*) and forbid cremation—equality before Allah and belief in physical resurrection.",
            "Clarify that **Mahr** belongs exclusively to the **bride** as financial security, not to her parents.",
          ],
          commonMistakes: [
            "Confusing cultural wedding customs with religious requirements of the **Nikah** contract.",
            "Saying Muslims allow cremation—Islam strictly requires **burial**.",
          ],
          recap: [
            "Islamic birth, marriage, and funeral rites emphasize simplicity, equality, and accountability to Allah.",
          ],
        },
        {
          title: "Islamic Ethics, Shari'ah & Social Responsibility",
          body: "Shari'ah classifies actions to protect life, faith, family, intellect, and property while calling Muslims to act as responsible *Khalifahs* (stewards).",
          groups: [
            {
              subTitle: "Halal/Haram, Khalifah & Justice",
              bullets: [
                "**Halal & Haram**: Permissible vs forbidden—e.g., avoiding pork, alcohol/intoxicants, gambling, and **Riba** (interest); earning honest livelihood.",
                "**Khalifah (Stewardship) &Ummah**: Humanity as trustees of Allah's Earth -> protecting nature, conserving water, supporting charities like **Islamic Relief**.",
                "**Greater vs Lesser Jihad**: **Greater Jihad** = internal moral struggle against temptation and selfishness; **Lesser Jihad** = strictly regulated defensive struggle only as last resort protecting innocent life.",
              ],
            },
          ],
          examinerTips: [
            "Always define **Greater Jihad** (inner spiritual struggle) first before explaining the strict rules governing Lesser Jihad (no harming civilians, crops, or places of worship).",
            "Connect **Khalifah** directly to environmental protection and animal welfare.",
          ],
          commonMistakes: [
            "Equating *Jihad* solely with warfare—its primary meaning is striving in Allah's path, starting with inner self-discipline.",
            "Forgetting **Riba** (interest prohibition) in Islamic finance and charity answers.",
          ],
          recap: [
            "Halal living, *Khalifah* stewardship, and inner *Jihad* guide Muslims toward justice and compassion.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Judaism (Paper 1 & 2): Beliefs, Worship, Festivals & Rites",
      section: "Judaism — Faith & Practice",
      topic: "Monotheism, Covenant, Torah, Shabbat, Synagogue, Festivals & Mitzvot",
      intro:
        "Chapter 5 covers both Paper 1 and Paper 2 content for Judaism: uncompromising monotheism (*Shema*), the Covenants with Abraham and Moses, the *Tenakh* and *Talmud*, *Shabbat* and synagogue worship, major festivals (*Pesach, Yom Kippur, Rosh Hashanah*), and life-cycle rites (*Brit Milah, Bar/Bat Mitzvah, Marriage, Shiva*).",
      subheadings: [
        {
          title: "Jewish Beliefs, Torah, Shabbat & Festivals",
          body: "Judaism centres on the Covenant relationship between one transcendent God and the Jewish people, lived out through 613 *mitzvot* (commandments).",
          groups: [
            {
              subTitle: "Covenant, Scriptures & Worship",
              bullets: [
                "**The Shema & Covenant**: *'Hear O Israel: the Lord our God, the Lord is One'* (Deut 6:4); **Abrahamic Covenant** (land, descendants, *Brit Milah*) and **Sinai/Mosaic Covenant** (Ten Commandments & Torah).",
                "**Tenakh & Talmud**: **Torah** (5 Books of Moses, read on parchment scroll in synagogue with *yad* pointer), *Nevi'im* (Prophets), *Ketuvim* (Writings) + **Talmud** (Oral Law / Mishnah & Gemara).",
                "**Synagogue & Shabbat**: **Aron Hakodesh** (Ark holding Torah), **Ner Tamid** (eternal light), **Bimah** (reading platform); **Shabbat** (Friday sunset to Saturday nightfall: *Kiddush* wine, *challah* bread, rest from *melakhah* work, *Havdalah*).",
                "**Major Festivals**: **Rosh Hashanah** (New Year) -> **Yom Kippur** (Day of Atonement, 25-hr fast, repentance); **Pesach (Passover)** (Seder meal recalling Exodus from Egypt with *matzah, maror*).",
              ],
            },
          ],
          examinerTips: [
            "Distinguish **Orthodox** (Torah literally given at Sinai, strict kosher/Shabbat, separate seating) from **Reform/Liberal** Judaism (progressive interpretation, egalitarian seating, Bat Mitzvah).",
            "Explain exact symbols on the **Pesach Seder plate** (*matzah* = haste; *maror* = bitterness of slavery; *zeroa* = lamb sacrifice; *charoset* = mortar).",
          ],
          commonMistakes: [
            "Saying Shabbat is on Sunday—it runs strictly from **Friday sunset to Saturday nightfall**.",
            "Confusing **Rosh Hashanah** (celebratory New Year) with **Yom Kippur** (solemn fasting and atonement 10 days later).",
          ],
          recap: [
            "The Shema, Covenant, Torah, weekly Shabbat, and annual pilgrimage/penitential festivals sustain Jewish identity.",
          ],
        },
        {
          title: "Jewish Rites of Passage, Kosher Laws & Ethics",
          body: "Dietary laws (*Kashrut*), coming-of-age ceremonies, and *Tikkun Olam* sanctify everyday Jewish life.",
          groups: [
            {
              subTitle: "Life-Cycle, Kashrut & Social Justice",
              bullets: [
                "**Life-Cycle**: **Brit Milah** (circumcision at 8 days); **Bar/Bat Mitzvah** (13 boys / 12 girls, responsible for *mitzvot*, reads Torah); **Marriage** under **Chuppah** canopy, *Ketubah* contract, breaking glass; **Mourning** (burial, 7-day **Shiva** at home, *Kaddish* prayer).",
                "**Kashrut (Kosher)**: Split-hoof, cud-chewing mammals (no pork), fish with fins & scales (no shellfish), **shechita** slaughter, strict separation of **meat (*fleishig*) and dairy (*milchig*)**.",
                "**Tikkun Olam & Pikuach Nefesh**: **Tikkun Olam** ('healing the world' via *tzedakah* justice/charity); **Pikuach Nefesh** (saving a human life overrides almost all *mitzvot*, including Shabbat).",
              ],
            },
          ],
          examinerTips: [
            "Cite **Pikuach Nefesh** whenever explaining why Jewish ethics prioritize human life above ritual rules (e.g., medical work on Shabbat).",
            "Distinguish **tzedakah** (righteousness/duty of justice) from optional 'charity'.",
          ],
          commonMistakes: [
            "Saying kosher only forbids pork—it also forbids shellfish and **mixing meat and dairy** in the same meal or utensils.",
            "Forgetting **Bat Mitzvah** for girls in Reform/Modern Orthodox communities.",
          ],
          recap: [
            "Kashrut, *Bar/Bat Mitzvah*, *Shiva*, and *Pikuach Nefesh* embed Covenant ethics into daily Jewish living.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Papers 1 & 2 Exam Technique (0490)",
      section: "Assessment & Exam Mastery",
      topic: "AO1 Description vs AO2 Evaluation, Two-Religion Choice & Essay Structure",
      intro:
        "Cambridge IGCSE Religious Studies 0490 (2028) assesses **two** chosen religions across Paper 1 and Paper 2. High grades require clear factual explanation (AO1) paired with reasoned, multi-perspective evaluation (AO2) on 6-mark and 12-mark style items.",
      subheadings: [
        {
          title: "Mastering AO1 Knowledge and AO2 Evaluation",
          body: "Candidates often know religious facts (AO1) but lose marks by failing to argue *both sides* in evaluative questions (AO2).",
          groups: [
            {
              subTitle: "Question Types & Mark Allocation",
              bullets: [
                "**Short Knowledge Items (AO1)**: State exact religious terms, practices, and meanings concisely; avoid waffle.",
                "**Explain Questions (AO1)**: Give distinct reasons linked to scripture, belief, and **impact on believers' lives** (not just what they do, but *why* it matters).",
                "**Discuss / Evaluate Questions (AO2)**: Present **reasons to agree** AND **reasons to disagree** (using religious teachings and secular/diverse views within the tradition), concluding with a **justified verdict**.",
              ],
            },
          ],
          examinerTips: [
            "In every AO2 evaluation essay, include at least two distinct religious perspectives (e.g., Orthodox vs Reform, or Catholic vs Quaker, or scripture vs modern context) before giving your final judgment.",
            "Check your paper carefully to ensure you ONLY answer questions on your **two** studied religions.",
          ],
          commonMistakes: [
            "Answering questions from all three religions and running out of time.",
            "Writing 'I agree because it's good' in AO2 answers without citing religious teachings, scripture, or alternative viewpoints.",
          ],
          recap: [
            "Precise religious terminology, internal denominational diversity, and balanced AO2 arguments secure Grade A* in 0490.",
          ],
        },
      ],
    },
  ],
};

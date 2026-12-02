import type { SubjectNotes } from "./types";

/**
 * Cambridge IGCSE Music (0410) 2026–2028 Syllabus Notes
 * Covers Musical Elements & Notation, all 7 Areas of Study (Baroque, Classical, Romantic,
 * Music & Words, Music for Dance, Small Ensemble, Stage & Screen), Coursework (Performing & Composing),
 * and Paper 1 Listening Exam Mastery. Strictly text-only with zero figures.
 */
export const MUSIC: SubjectNotes = {
  id: "music",
  name: "Music (0410)",
  code: "0410",
  color: "bg-lavender",
  chapters: [
    {
      number: 1,
      title: "Elements of Music, Harmony & Staff Notation",
      section: "Foundations of Listening & Theory",
      topic: "Melody, Rhythm, Harmony, Texture, Timbre, Dynamics, and Score Reading",
      intro:
        "Paper 1 Listening requires rapid, accurate identification of musical features across unfamiliar extracts and focus works using standard Italian and technical terminology. Mastering the core elements—melody, rhythm/metre, harmony/tonality, texture, instrumentation, and staff notation—is essential before studying any historical period.",
      subheadings: [
        {
          title: "Melody, Rhythm, Metre, and Tempo",
          body: "Analyzing melodic contour, rhythmic patterns, and metric pulse enables immediate recognition of style and mood.",
          groups: [
            {
              subTitle: "Melody & Scales",
              bullets: [
                "**Melodic Movement**: Conjunct (stepwise), disjunct (leaps), scalic, arpeggio/broken chord, chromatic, ascending/descending **sequence**.",
                "**Motifs & Devices**: Short **motif**, **ostinato** / **riff**, **fanfare**, **ornamentation** (trill, mordent, turn, appoggiatura, grace note).",
                "**Scales & Modes**: Major, minor (natural/harmonic/melodic), **pentatonic** (5 notes), **chromatic**, **whole-tone**, **blues scale**, Indian **rāga**, Arab **maqām**.",
              ],
            },
            {
              subTitle: "Rhythm, Metre & Tempo",
              bullets: [
                "**Time Signatures**: Simple duple (**2/4**), triple (**3/4**), quadruple (**4/4**); compound duple (**6/8**), triple (**9/8**), quadruple (**12/8**); irregular (**5/4, 7/8**).",
                "**Rhythmic Devices**: **Syncopation** (off-beat accents), **hemiola** (3 against 2 feel across bars), **anacrusis** (upbeat), **dotted rhythms**, **triplets**, **cross-rhythm / polyrhythm**.",
                "**Tempo Markings**: *Largo/Adagio* (slow), *Andante* (walking), *Moderato*, *Allegro* (fast), *Presto* (very fast); *accelerando* (faster), *rallentando/ritardando* (slower), *rubato* (flexible).",
              ],
            },
          ],
          examinerTips: [
            "When asked to describe a melody in Paper 1, always comment on pitch direction (ascending/descending), movement (conjunct vs leaps), and any sequential repetition.",
            "Distinguish **simple time** (beats divide by 2, e.g., 3/4) from **compound time** (dotted beats divide by 3, e.g., 6/8 has two dotted-crotchet beats per bar).",
          ],
          commonMistakes: [
            "Writing 'the rhythm is fast'—speed is **tempo**; **rhythm** refers to note durations, dotted patterns, or syncopation.",
            "Confusing **anacrusis** (incomplete upbeat bar at the start) with **syncopation**.",
          ],
          recap: [
            "Precise differentiation between melody, rhythm, metre, and tempo prevents lost marks in Paper 1 listening.",
          ],
        },
        {
          title: "Harmony, Tonality, Texture & Score Notation",
          body: "Identifying cadences, modulations, textures, and clef/transposition conventions unlocks score-reading questions.",
          groups: [
            {
              subTitle: "Harmony, Cadences & Texture",
              bullets: [
                "**Cadences**: **Perfect** (V–I, sounds finished), **Plagal** (IV–I, 'Amen'), **Imperfect** (ends on V, sounds unfinished), **Interrupted** (V–vi, surprise minor chord).",
                "**Harmonic Devices**: **Pedal** (sustained bass/inverted note), **drone**, **suspension** (dissonance resolving down by step), **circle of fifths**, **modulation** to dominant (V), subdominant (IV), or relative major/minor.",
                "**Textures**: **Monophonic** (single unaccompanied line), **homophonic** (melody + chordal accompaniment), **polyphonic/contrapuntal** (interweaving independent lines, e.g., canon/fugue), **heterophonic** (simultaneous varied versions of one melody).",
              ],
            },
            {
              subTitle: "Clefs, Transposing Instruments & Dynamics",
              bullets: [
                "**Clefs**: Treble, Bass, Alto (Viola), Tenor; key signatures up to 4 sharps/flats.",
                "**Transposing Instruments**: Clarinet in B♭ (sounds major 2nd lower), Horn in F (perfect 5th lower), Trumpet in B♭.",
                "**Dynamics**: *pp, p, mp, mf, f, ff*, *crescendo*, *diminuendo*, *sforzando (sfz)*.",
              ],
            },
          ],
          examinerTips: [
            "If an exam question asks for the **texture** of a section, use one of the four standard terms (*monophonic, homophonic, polyphonic, heterophonic*) and briefly describe what the parts are doing.",
            "Listen for **interrupted cadences (V–vi)** where a rising dominant chord suddenly lands on a minor chord instead of the expected tonic.",
          ],
          commonMistakes: [
            "Confusing **homophonic** (chords moving together with a melody) with **unison** (everyone playing the exact same pitch/octaves = monophonic).",
            "Forgetting that an **imperfect cadence** can end on V from I, II, or IV—it always feels incomplete.",
          ],
          recap: [
            "Recognizing cadences, modulations, and textures accurately is tested in every single section of Paper 1.",
          ],
        },
      ],
    },
    {
      number: 2,
      title: "Area of Study 1: Baroque Music (c. 1600–1750)",
      section: "Western Classical Tradition",
      topic: "Basso Continuo, Concerto Grosso, Fugue, Suite & Key Composers",
      intro:
        "Area of Study 1 covers the Baroque era (Bach, Handel, Vivaldi, Purcell). Baroque music is characterized by energetic motor rhythms, terraced dynamics, ornate melodies, polyphonic counterpoint, and the foundational *basso continuo*.",
      subheadings: [
        {
          title: "Baroque Stylistic Features & Instrumentation",
          body: "Small string-dominated ensembles anchored by harpsichord continuo defined Baroque sound worlds.",
          groups: [
            {
              subTitle: "Hallmarks of Baroque Style",
              bullets: [
                "**Basso Continuo**: Harpsichord (or organ) reading figured bass + bass melody instrument (cello/bassoon) providing continuous harmonic support.",
                "**Terraced Dynamics**: Sudden shifts between loud and soft (due to harpsichord/organ mechanics) rather than gradual crescendos.",
                "**Orchestra**: Strings (violins, violas, cellos, double basses) + continuo, with occasional oboes, flutes, bassoons, natural trumpets/horns, and timpani (no clarinets or pianos).",
                "**Ornamentation & Affections**: Frequent trills, mordents, and **sequences**; each movement typically sustains one single mood (**Doctrine of Affections**).",
              ],
            },
          ],
          examinerTips: [
            "As soon as you hear a **harpsichord** and driving continuous quaver/semiquaver rhythms, immediately consider Baroque.",
            "Remember there are **no clarinets** and **no piano** in standard Baroque repertoire.",
          ],
          commonMistakes: [
            "Writing 'crescendo' as a typical Baroque feature—sudden **terraced dynamics** are the Baroque norm.",
            "Mistaking a harpsichord's plucked metallic timbre for a piano.",
          ],
          recap: [
            "Harpsichord basso continuo, terraced dynamics, ornamentation, and driving motor rhythms define Baroque music.",
          ],
        },
        {
          title: "Baroque Genres: Concerto Grosso, Solo Concerto & Fugue",
          body: "Baroque composers organized instrumental works around ritornello contrast, imitative counterpoint, and dance suites.",
          groups: [
            {
              subTitle: "Core Baroque Forms",
              bullets: [
                "**Concerto Grosso**: Contrasts a small soloist group (**concertino**) against the full string orchestra (**ripieno/tutti**), typically in 3 movements (Fast–Slow–Fast) using **ritornello form** (recurring tutti theme alternating with solo episodes).",
                "**Solo Concerto**: One solo instrument (e.g., Vivaldi violin) against ripieno strings.",
                "**Fugue & Binary/Ternary Dance Suites**: **Fugue** builds polyphonic texture from a single **subject** answered in imitation; Suites group stylized dances (*Allemande, Courante, Sarabande, Gigue*) in **binary form (AABB)**.",
              ],
            },
          ],
          examinerTips: [
            "In a Concerto Grosso extract, listen for the alternation between the full **ripieno** theme (ritornello) and lighter, virtuosic **concertino** passages.",
            "For binary form dances, watch for modulation from tonic to dominant at the end of Section A and return to tonic in Section B.",
          ],
          commonMistakes: [
            "Confusing **ritornello form** (Baroque concertos) with **rondo form** (Classical ABACA).",
            "Saying a Baroque concerto has four movements—it almost always has **three** (Fast–Slow–Fast).",
          ],
          recap: [
            "Ritornello contrast in concertos and imitative polyphony in fugues showcase Baroque structural clarity.",
          ],
        },
      ],
    },
    {
      number: 3,
      title: "Area of Study 2: Classical Music (c. 1750–1820)",
      section: "Western Classical Tradition",
      topic: "Sonata Form, Balanced Phrasing, Symphony, String Quartet & Mozart/Haydn/Beethoven",
      intro:
        "Area of Study 2 explores the Classical era (Haydn, Mozart, early Beethoven). Moving away from dense Baroque counterpoint, Classical composers prized clarity, balanced 4-bar phrases, homophonic textures, graceful *Alberti bass*, and large-scale **Sonata Form**.",
      subheadings: [
        {
          title: "Classical Style, Orchestra & Piano",
          body: "The invention of the fortepiano/piano and expanded woodwind sections transformed expressiveness and orchestral color.",
          groups: [
            {
              subTitle: "Classical Features",
              bullets: [
                "**Texture & Melody**: Predominantly **homophonic** (tune + accompaniment); **periodic phrasing** (balanced 4+4 bar question-and-answer phrases); **Alberti bass** (broken-chord left-hand accompaniment: low–high–middle–high).",
                "**Dynamics & Articulation**: Gradual **crescendo** and **diminuendo** replaced Baroque terraced dynamics.",
                "**Classical Orchestra**: Larger strings, pairs of flutes, oboes, **clarinets**, bassoons, horns, trumpets, and timpani; **harpsichord continuo disappears**.",
              ],
            },
          ],
          examinerTips: [
            "Identify **Alberti bass** immediately in Classical piano or chamber extracts—it sounds like a flowing broken-chord pattern supporting a graceful melody.",
            "Notice the arrival of **clarinets** and the **pianoforte** (piano) as key indicators separating Classical from Baroque.",
          ],
          commonMistakes: [
            "Claiming Classical music still uses harpsichord basso continuo—it vanished in the mid-18th century.",
            "Confusing Classical balanced phrasing with Romantic free-flowing rubato.",
          ],
          recap: [
            "Balanced phrases, homophonic clarity, Alberti bass, gradual dynamics, and the piano characterize Classical style.",
          ],
        },
        {
          title: "Sonata Form, Symphony, Concerto & String Quartet",
          body: "Classical four-movement structures rely on harmonic drama between tonic and contrasting keys.",
          groups: [
            {
              subTitle: "Sonata Form & Multi-Movement Works",
              bullets: [
                "**Sonata Form (3 Main Sections)**: **Exposition** (1st subject in tonic -> bridge -> 2nd subject in dominant/relative major); **Development** (fragmented motifs, rapid modulations); **Recapitulation** (both 1st and 2nd subjects return in the **tonic**).",
                "**Symphony & String Quartet**: 4 movements: (1) Fast Sonata Form, (2) Slow, (3) **Minuet & Trio** (3/4, ABA) or Scherzo, (4) Fast Finale (Rondo or Sonata).",
                "**Classical Concerto**: 3 movements (no Minuet), features an unaccompanied virtuoso **cadenza** near the end of the 1st movement signalled by a $I^c$ chord.",
              ],
            },
          ],
          examinerTips: [
            "Remember the key rule of **Sonata Form**: in the Exposition, Subject 2 is in a *new key* (dominant or relative major); in the Recapitulation, Subject 2 returns in the **tonic key**.",
            "In a Classical **String Quartet**, name the exact four instruments: **2 violins, 1 viola, 1 cello** (no double bass!).",
          ],
          commonMistakes: [
            "Listing double bass instead of a second violin in a String Quartet.",
            "Forgetting that a Classical Concerto ends its cadenza with a trill into the final orchestral tutti.",
          ],
          recap: [
            "Sonata form's tonal conflict and resolution anchor Classical symphonies, concertos, and string quartets.",
          ],
        },
      ],
    },
    {
      number: 4,
      title: "Area of Study 3: Romantic Music (c. 1820–1900)",
      section: "Western Classical Tradition",
      topic: "Emotional Expression, Expanded Orchestra, Programme Music & Nationalism",
      intro:
        "Area of Study 3 investigates the Romantic era (Schubert, Chopin, Mendelssohn, Brahms, Tchaikovsky, Dvořák, Wagner). Composers stretched harmony with chromaticism, expanded the orchestra dramatically, and linked music to literature, nature, and national folk traditions.",
      subheadings: [
        {
          title: "Romantic Harmony, Expression & the Giant Orchestra",
          body: "Passionate lyricism, rich brass/percussion, and chromatic harmonic tension pushed tonal boundaries.",
          groups: [
            {
              subTitle: "Hallmarks of Romantic Style",
              bullets: [
                "**Expressive Extremes**: Sweeping lyrical melodies, dramatic **rubato**, extreme dynamic contrasts (*ppp* to *fff*), and sudden distant modulations.",
                "**Chromaticism & Harmony**: Frequent chromatic chords, diminished 7ths, unresolved dissonances, and rich lush accompaniments.",
                "**Expanded Orchestra**: **Trombones, tuba**, piccolo, cor anglais, bass clarinet, contrabassoon, **harp**, and expanded percussion (cymbals, triangle, bass drum, tubular bells).",
              ],
            },
          ],
          examinerTips: [
            "If you hear **brass fanfares with trombones/tuba**, sweeping harp arpeggios, or expressive **rubato** piano textures, think Romantic.",
            "Mention specific new Romantic instruments (tuba, harp, cor anglais, bass clarinet) when justifying a Romantic period identification.",
          ],
          commonMistakes: [
            "Confusing Romantic expressive rubato with Baroque terraced dynamics.",
            "Forgetting that Romantic symphonies often retain Classical 4-movement outlines while dramatically expanding their length and orchestration.",
          ],
          recap: [
            "Chromatic harmony, rubato expression, and massive brass/percussion orchestration define Romantic sound.",
          ],
        },
        {
          title: "Programme Music, Lieder & Nationalism",
          body: "Romantic music told vivid extramusical stories and celebrated folk heritage.",
          groups: [
            {
              subTitle: "Key Romantic Genres",
              bullets: [
                "**Programme Music & Symphonic Poem**: Instrumental music depicting a story, poem, or landscape (e.g., Berlioz *idée fixe*, Smetana *Vltava*, Mussorgsky).",
                "**Solo Piano Miniatures & Lieder**: Intimate **Nocturnes, Études, Ballades** (Chopin, Liszt); **Lied** (German art song for solo voice & piano where piano depicts mood/imagery, e.g., Schubert).",
                "**Nationalism**: Folk melodies, modal scales, and native dance rhythms (Mazurka, Polonaise, Slavonic dances) expressing national pride.",
              ],
            },
          ],
          examinerTips: [
            "Explain *how* a Romantic Lied uses the piano accompaniment—it is an equal partner to the voice, using word-painting (e.g., rippling semiquavers for water or galloping triplets for hooves).",
            "Distinguish **programme music** (narrative/descriptive) from **absolute music** (pure form without a story).",
          ],
          commonMistakes: [
            "Assuming programme music has sung lyrics—symphonic poems and concert overtures are purely **instrumental**.",
            "Ignoring folk dance rhythms or modal inflections in Nationalist extracts.",
          ],
          recap: [
            "Programme music, expressive Lieder, piano miniatures, and nationalism channeled Romantic storytelling.",
          ],
        },
      ],
    },
    {
      number: 5,
      title: "Areas of Study 4 & 5: Music & Words and Music for Dance",
      section: "Global & Twentieth-Century Repertoire",
      topic: "Word-Painting, Art Song, Pop/Rock, Tango, Salsa, and Folk Dance",
      intro:
        "Areas of Study 4 and 5 span classical vocal settings, popular song, and global dance traditions. Candidates study how composers set lyrics (syllabic vs melismatic, word-painting) alongside rhythmic grooves, instrumentation, and form in Argentine Tango, Cuban Salsa, and traditional dances.",
      subheadings: [
        {
          title: "Area of Study 4: Music and Words",
          body: "From Renaissance madrigals and Baroque recitative/aria to 20th-century musicals and pop songs, text shapes melody, rhythm, and accompaniment.",
          groups: [
            {
              subTitle: "Text-Setting & Song Structures",
              bullets: [
                "**Syllabic vs Melismatic**: **Syllabic** = one note per syllable (clear text, e.g., recitative/pop); **Melismatic** = many notes per syllable (expressive ornament, e.g., Baroque aria).",
                "**Word-Painting**: Musical gestures directly imitating text meaning (ascending scale for 'heaven/climb', chromaticism for 'pain', staccato leaps for 'laughter').",
                "**Forms**: **Strophic** (same music each verse), **Through-composed** (new music throughout), **Da Capo Aria (ABA)**, **Verse–Chorus (Pop/Rock)** with intro, bridge/middle 8, and outro.",
              ],
            },
          ],
          examinerTips: [
            "Always quote the exact lyric or describe the vocal line when giving an example of **word-painting** in Paper 1.",
            "Know the difference between **recitative** (speech-like, sparse chords, advances plot) and **aria** (lyrical, expressive, reflects emotion).",
          ],
          commonMistakes: [
            "Confusing **syllabic** with **melismatic**—count the notes sung on a single vowel syllable!",
            "Forgetting backing vocal techniques like call-and-response or close harmony in choral/pop extracts.",
          ],
          recap: [
            "Word-painting, syllabic/melismatic contrast, and verse-chorus or strophic structures align music with poetic meaning.",
          ],
        },
        {
          title: "Area of Study 5: Music for Dance (Tango, Salsa & Folk)",
          body: "Dance music relies on unmistakable rhythmic cells, characteristic ensembles, and clear structural grooves.",
          groups: [
            {
              subTitle: "Global Dance Styles (0410)",
              bullets: [
                "**Argentine Tango**: Duple/quadruple time (4/4 or 2/4), **habanera** dotted rhythm, sharp **staccato/marcado** accents, dramatic stops; led by **bandoneón** (button accordion), violin, piano, double bass.",
                "**Cuban Salsa**: 4/4 built around **son clave** (3–2 or 2–3 forward/reverse clave), syncopated bass (**tumbao**), piano **montuno**, brass section, **bongos, congas, timbales, güiro, cowbell**.",
                "**Traditional & Ballroom Dances**: **Waltz** (3/4 'oom-pah-pah'), **Mazurka** (3/4 accent on beat 2/3), **Polka** (fast 2/4), **Bhangra / Indian Kathak** (tāla cycles, dhol, tabla).",
              ],
            },
          ],
          examinerTips: [
            "As soon as you hear a **bandoneón** with sharp staccato string chords and habanera rhythms, identify **Tango**.",
            "In **Salsa**, name specific Latin percussion instruments (**congas, bongos, timbales, claves, güiro**) and mention **call-and-response** (*pregon–coro*) vocals.",
          ],
          commonMistakes: [
            "Calling a bandoneón an 'organ' or confusing Tango with Salsa.",
            "Forgetting that Waltz is always in **3/4** time.",
          ],
          recap: [
            "Tango's bandoneón/marcado, Salsa's clave/tumbao, and triple-time European dances are recognized instantly through rhythm and timbre.",
          ],
        },
      ],
    },
    {
      number: 6,
      title: "Areas of Study 6 & 7: Small Ensemble and Stage & Screen",
      section: "Global & Twentieth-Century Repertoire",
      topic: "Chamber Music, Jazz, Gamelan, Indian Classical, Musicals & Film Music",
      intro:
        "Areas of Study 6 and 7 explore intimate acoustic ensembles across world traditions (Western chamber, Jazz combos, Javanese Gamelan, Indian Classical, Arab Takht) alongside dramatic music composed for opera, musicals, ballet, and film/video game screens.",
      subheadings: [
        {
          title: "Area of Study 6: Music for Small Ensemble",
          body: "Small ensembles highlight conversational interplay, improvisation, and non-Western modal/rhythmic systems.",
          groups: [
            {
              subTitle: "World & Chamber Ensembles",
              bullets: [
                "**Jazz Combo**: Frontline (trumpet, sax, trombone) + rhythm section (piano, double bass **walking bass**, drum kit **swing ride cymbal**); **12-bar blues**, improvisation, blue notes, syncopation.",
                "**Indian Classical**: **Sitar** (melody/sympathetic strings), **Tambura** (drone), **Tabla** (rhythmic drums); based on **rāga** (melodic scale/mood) and **tāla** (repeating rhythmic cycle).",
                "**Arab Takht**: **Oud** (lute), **Qānūn** (zither), **Nāy** (reed flute), **Riqq/Darbuka**; uses **maqām** (scales with quarter-tones) and **īqā'** rhythmic cycles, often **heterophonic**.",
                "**Indonesian Gamelan**: Bronze metallophones (*saron, gender*), gongs (*gong ageng*), **kendang** drums; interlocking **heterophonic** layers using **sléndro** (5-note) and **pélog** (7-note) scales.",
              ],
            },
          ],
          examinerTips: [
            "Match each world ensemble to its signature instrument + scale + texture: e.g., Gamelan = metallophones + sléndro/pélog + heterophonic; Indian = sitar/tabla/tambura + rāga/tāla + drone.",
            "In Jazz, always mention **walking bass**, **swing rhythm**, and **improvisation**.",
          ],
          commonMistakes: [
            "Describing Indian Classical or Arab Takht as using Western major/minor chords—both are primarily **melodic and modal** over a drone or rhythmic cycle, without functional chord progressions.",
            "Confusing **sitar** (plucked string) with **tambura** (drone) or **tabla** (drums).",
          ],
          recap: [
            "Jazz, chamber ensembles, Gamelan, Arab Takht, and Indian Classical traditions rely on intimate interplay and distinct modal/rhythmic rules.",
          ],
        },
        {
          title: "Area of Study 7: Music for Stage and Screen",
          body: "Film, game, and theatrical composers manipulate leitmotif, mickey-mousing, ostinato, and timbre to drive drama.",
          groups: [
            {
              subTitle: "Film, Video Game & Stage Techniques",
              bullets: [
                "**Leitmotif**: A recurring musical theme associated with a character, object, or emotion, transformed via orchestration, tempo, or tonality as the plot shifts.",
                "**Diegetic vs Non-Diegetic**: **Diegetic** = music audible to characters on screen (radio, band); **Non-diegetic** = underscore heard only by the audience.",
                "**Mickey-Mousing & Underscore**: **Mickey-mousing** mirrors exact on-screen physical movements; sustained pedals, tremolos, and dissonant clusters build suspense; driving brass **ostinatos** propel action sequences.",
              ],
            },
          ],
          examinerTips: [
            "In film/screen listening questions, explain *how* the music creates an emotion using concrete elements: e.g., 'high-pitched string tremolo over a low pedal creates tension and suspense'.",
            "Track how a **leitmotif** changes (e.g., played quietly on solo flute vs heroically on full brass) to reflect character development.",
          ],
          commonMistakes: [
            "Writing vague plot guesses ('it sounds like a fight') instead of naming the specific **musical features** (driving ostinato, brass stabs, dissonance, fast tempo).",
            "Confusing **diegetic** with **non-diegetic**.",
          ],
          recap: [
            "Leitmotif transformation, orchestral color, pedals, and ostinatos synchronize musical drama with stage and screen action.",
          ],
        },
      ],
    },
    {
      number: 7,
      title: "Coursework: Performing (Component 2) & Composing (Component 3)",
      section: "Coursework Components 2 & 3",
      topic: "Solo & Ensemble Performing, Compositional Structure, Notation & Commentary",
      intro:
        "Components 2 and 3 together account for 60% of the IGCSE Music grade (30% Performing, 30% Composing). Success depends on technical control, expressive ensemble sensitivity, coherent compositional form, and accurate scores or annotated commentaries.",
      subheadings: [
        {
          title: "Component 2: Solo and Ensemble Performing (30%)",
          body: "Candidates submit two recorded performances—one solo and one ensemble—totalling 4 to 10 minutes.",
          groups: [
            {
              subTitle: "Assessment Criteria & Preparation",
              bullets: [
                "**Solo Performing**: Choose repertoire matched to technical strength (~Grade 3–5+ standard); demonstrate accurate pitch/rhythm, secure intonation/tone, dynamic shading, and stylistic phrasing.",
                "**Ensemble Performing**: Perform an independent part (not doubled by another player) in a duet or small group; maintain steady tempo, balance volume with partners, and respond musically.",
              ],
            },
          ],
          examinerTips: [
            "Select pieces you can play **fluently and expressively** rather than overly difficult showpieces full of slips—accuracy and musicality earn higher marks than raw difficulty.",
            "In ensemble recordings, position microphones so your own independent part is clearly audible.",
          ],
          commonMistakes: [
            "Submitting an ensemble piece where another player doubles your exact melody line.",
            "Ignoring printed dynamics, articulations, and tempo markings during the recording.",
          ],
          recap: [
            "Fluent technical control, expressive phrasing, and independent ensemble balance maximize Component 2 marks.",
          ],
        },
        {
          title: "Component 3: Composing Two Contrasting Pieces (30%)",
          body: "Candidates compose two contrasting pieces—one in Western tonal style and one in a contrasting style—accompanied by full scores or commentaries.",
          groups: [
            {
              subTitle: "Craft & Presentation",
              bullets: [
                "**Structure & Development**: Use clear forms (**ABA ternary, rondo, verse-chorus, variations**); develop motifs through **sequence, inversion, augmentation, and modulation** rather than repeating loops unchanged.",
                "**Idiomatic Writing & Score Detail**: Write within realistic instrument ranges; include tempo, dynamics, articulation, phrasing slurs, and clear cadence points.",
              ],
            },
          ],
          examinerTips: [
            "Always build compositions around clear harmonic progressions and cadences—random melodies without tonal direction lose structure marks.",
            "Check that your two pieces genuinely contrast in **genre, instrumentation, tempo, and key/tonality**.",
          ],
          commonMistakes: [
            "Submitting unedited MIDI-sounding loops with zero dynamic markings, articulation, or structural development.",
            "Writing impossible ranges or breaths for wind, brass, or string instruments.",
          ],
          recap: [
            "Motif development, idiomatic orchestration, contrasting styles, and detailed notation earn top marks in Component 3.",
          ],
        },
      ],
    },
    {
      number: 8,
      title: "Paper 1 Listening: Exam Technique & Focus Works Strategy",
      section: "Assessment & Exam Mastery",
      topic: "Unfamiliar Extract Identification, Skeleton Score Reading & Essay Questions",
      intro:
        "Paper 1 Listening (approx. 1 hour 15 minutes, 70 marks, 40% of IGCSE) plays recorded extracts across all seven Areas of Study, testing aural perception, score following, dictation/error spotting, and knowledge of prescribed focus works.",
      subheadings: [
        {
          title: "Maximizing Marks During Audio Playback",
          body: "Each extract is played multiple times; structured listening across plays prevents panic and missed details.",
          groups: [
            {
              subTitle: "Three-Play Listening Strategy",
              bullets: [
                "**Before Play 1**: Read every sub-question, underline key terms (e.g., *texture*, *cadence*, *instrument*, *bar number*), and scan the skeleton score clef/key/time signature.",
                "**Play 1 (Big Picture)**: Track the melody/bars on the score; note metre, tonality, instrumentation, and overall style/era.",
                "**Play 2 & 3 (Precision)**: Lock in specific bar features, rhythmic/pitch dictation intervals, cadences, and verify Italian terms.",
              ],
            },
          ],
          examinerTips: [
            "In **melodic dictation** or **score error-spotting**, sing the melody silently in your head, establish the tonic (*do*) first, and trace stepwise motion vs leaps.",
            "Never leave multiple-choice or 1-mark cadence questions blank; eliminate impossible options based on era/instrumentation.",
          ],
          commonMistakes: [
            "Losing your place on a skeleton score—follow bar numbers actively with your pencil tip during playback.",
            "Writing vague descriptions ('it sounds happy/sad') instead of musical terms (**major/minor tonality, legato/staccato, crescendo**).",
          ],
          recap: [
            "Pre-reading prompts, tracking skeleton scores bar by bar, and deploying exact terminology secure high Paper 1 Listening scores.",
          ],
        },
        {
          title: "Focus Works & Extended Comparison Questions",
          body: "Paper 1 assesses analytical understanding of prescribed focus works from Areas of Study 1–3 alongside unfamiliar extracts.",
          groups: [
            {
              subTitle: "Focus Work Preparation",
              bullets: [
                "**Structural & Tonal Map**: Memorize the form, key scheme, instrumentation, and signature motifs of your prescribed focus works.",
                "**Applying Knowledge to Unfamiliar Extracts**: Compare how an unfamiliar extract uses similar textures, forms, or orchestration to the focus work.",
              ],
            },
          ],
          examinerTips: [
            "Listen to your prescribed focus works while following the full score until you can recognize every theme and modulation instantaneously.",
            "In multi-mark comparison questions, cover at least two distinct elements (e.g., instrumentation + texture + form) rather than repeating one point.",
          ],
          commonMistakes: [
            "Treating focus works as isolated trivia instead of linking musical features directly to what is heard in the exam extract.",
            "Omitting key/bar references when explaining structural landmarks.",
          ],
          recap: [
            "Deep familiarity with focus-work structures paired with disciplined multi-play listening completes Paper 1 mastery.",
          ],
        },
      ],
    },
  ],
};

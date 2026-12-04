// HIND 201 — Telling Stories in Hindi (the past). Professor Raghav Awasthi, the
// Peacock Room in the Marigold Pavilion. The fifth Hindi class, and the first of
// the intermediate ones: था / थी / थे / थीं and the habit in the past (खेलता था),
// the one-time past of coming and going (गया, गई, आया, आई, and the regular verbs
// that behave like them: बैठा, उठा, पहुँचा), the ने rule (मैंने चाय पी: the verb
// agrees with the thing done; with को or with no object it stays masculine
// singular) and the way a story is told in order (पहले, फिर, उसके बाद, जब … तब,
// क्योंकि, इसलिए, and “was doing”: रहा था). It builds on HIND 102’s habit (पीता हूँ),
// HIND 103’s “मुझे … चाहिए” and HIND 104’s “से”, “मैं जा रहा हूँ” and the oblique.
// Romanization as in HIND 101: a bar over a vowel is long, ṅ the nasal hum, ṭ ḍ the
// curled-tongue t and d, ṛ the flapped r. A `say` line gives the romanization first
// and then a plain-letter respelling, a nasal vowel written (n). Standard Hindi of
// the north. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// Typed Roman spellings of Hindi vary a lot (kal / kul, tha / thaa, mein / main).
// rom() lays them side by side: each part is one word or alternatives joined by
// “|”, and every way through is a form to accept. dv() gives a Devanagari answer
// with and without its dots (nukta) and its moon-dot (ँ for ं), and with the older
// spelling of a verb's ending (गये, गयी for गए, गई), as people type it.
const rom = (...parts) =>
  parts.reduce((all, part) => all.flatMap((a) => part.split('|').map((b) => (a ? `${a} ${b}` : b))), ['']);
const dots = (s) => [s, s.replace(/़/g, ''), s.replace(/ँ/g, 'ं'), s.replace(/़/g, '').replace(/ँ/g, 'ं')];
const dv = (...list) =>
  [...new Set(list.flatMap((s) => dots(s).flatMap((d) => [d, d.replace(/(\S)ए/g, '$1ये').replace(/(\S)ई/g, '$1यी')])))];

const MAIN = 'main|mai|mein';
const THA = 'tha|thaa';
const THI = 'thi|thee|thii';
const THE = 'the|thay';
const HAI = 'hai|hay|hain';
const ROZ = 'roz|roj|rooz';
const BAZAR = 'bazaar|bazar|baazar';
const KAL = 'kal|kul';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind201-1',
    title: 'Was and used to: था, थी, थे, “खेलता था”',
    minutes: 14,
    goals: [
      'Say where you or someone else was, with था, थी, थे and थीं',
      'Say what you used to do: खेलता था, गाती थी, रहते थे',
      'Talk about childhood with बचपन में, पहले and अब',
    ],
    steps: [
      {
        say: 'नमस्ते! Welcome to the second year of Hindi. Until now you lived in the present. Today we step back in time.',
        board: {
          title: 'HIND 201 · Was and used to',
          lines: [
            'है → था, थी, थे, थीं   (was, were)',
            'मैं घर पर था।   I was at home.',
            'मैं खेलता था।   I used to play.',
            'बचपन में · पहले · अब',
          ],
        },
      },
      { say: 'The first tool is tiny. You know है, “is.” Its past is था, “was.” Same job, one step back.' },
      {
        say: 'And like the verbs you know, था changes with who it is about. Man or woman, one or many: four forms.',
        board: {
          title: 'था, थी, थे, थीं',
          lines: [
            'था — one male      वह घर पर था।  He was at home.',
            'थी — one female   वह घर पर थी।  She was at home.',
            'थे — several, men or mixed; आप or तुम to a man',
            'थीं — several women; आप or तुम to a woman',
            'मैं follows the speaker: मैं था (m), मैं थी (f)',
          ],
        },
      },
      { phrase: { text: 'मैं कल घर पर था', say: 'maiṅ kal ghar par thā · mai(n) kul ghur par thaa', means: 'I was at home yesterday (a man)' } },
      { speak: { text: 'मैं कल घर पर थी', say: 'maiṅ kal ghar par thī · mai(n) kul ghur par thee', means: 'I was at home yesterday (a woman)' } },
      { say: 'One word needs a warning. कल means “yesterday” and also “tomorrow.” The verb tells you which. With था it is yesterday.' },
      { say: 'Politeness takes the plural, as in HIND 102. आप कहाँ थे? is “Where were you?” to a man. To a woman, आप कहाँ थीं?' },
      { phrase: { text: 'आप कल कहाँ थे?', say: 'āp kal kahāṅ the? · aap kul ka-haa(n) theh', means: 'Where were you yesterday? (polite, to a man)' } },
      {
        check: {
          ask: 'A woman says: “Yesterday I was at the market.” Which sentence is hers?',
          replies: ['मैं कल बाज़ार में था', 'मैं कल बाज़ार में थे', 'मैं कल बाज़ार में थी'],
          right: 2,
          why: 'She is one woman, so थी. था is for one man, and थे is for several people or for a polite आप.',
        },
      },
      {
        say: 'Things were, too, not only people. The verb follows the thing: the weather, the tea, the shops.',
        board: {
          title: 'Things that were',
          lines: [
            'मौसम अच्छा था।   The weather was good.',
            'चाय गरम थी।   The tea was hot.',
            'दुकानें बंद थीं।   The shops were closed.',
            'दुकानें f. plural → थीं',
            'बंद  closed · गरम  hot',
          ],
        },
      },
      { phrase: { text: 'मौसम अच्छा था', say: 'mausam acchā thā · mau-sum uch-chhaa thaa', means: 'The weather was good' } },
      { listen: { text: 'दुकानें बंद थीं', ask: 'What did you hear?', replies: ['The shops were closed', 'The shop is closed', 'The shops are open'], right: 0, why: 'दुकानें is plural and feminine, so थीं, “were.” हैं would have been “are,” and बंद is “closed,” not open.' } },
      {
        say: 'Now the part you came for. English says “I used to play.” Hindi takes the habit you know from HIND 102, खेलता हूँ, and puts था after it.',
        board: {
          title: 'The habit in the past',
          lines: [
            'मैं खेलता हूँ।   I play.',
            'मैं खेलता था।   I used to play. (a man)',
            'मैं खेलती थी।   I used to play. (a woman)',
            'हम खेलते थे।   We used to play.',
            'वे खेलती थीं।   They (women) used to play.',
          ],
        },
      },
      { say: 'Two pieces, and both agree with the doer. The -ता piece (ता, ती, ते) and the था piece (था, थी, थे, थीं) change together.' },
      { phrase: { text: 'मैं रोज़ क्रिकेट खेलता था', say: 'maiṅ roz krikeṭ kheltā thā · mai(n) roz kri-ket khel-taa thaa', means: 'I used to play cricket every day (a man)' } },
      { speak: { text: 'हम गाँव में रहते थे', say: 'ham gāṅv meṅ rahte the · hum gaa(n)v meh(n) reh-teh theh', means: 'We used to live in a village' } },
      {
        check: {
          ask: 'Which sentence says “My sister used to sing every evening”?',
          replies: ['मेरी बहन हर शाम गाता थी', 'मेरी बहन हर शाम गाती थी', 'मेरी बहन हर शाम गाते थे'],
          right: 1,
          why: 'One female: -ती and थी, both feminine. गाता थी mixes a masculine piece with a feminine one, and गाते थे is for several men.',
        },
      },
      { speak: { text: 'मेरी बहन हर शाम गाती थी', say: 'merī bahan har shām gātī thī · meh-ree buh-hun hur shaam gaa-tee thee', means: 'My sister used to sing every evening' } },
      {
        say: 'To say “did not use to” or “was not,” put नहीं before the verb. No new form. With was, नहीं goes right before था: कल मैं घर पर नहीं था.',
        board: {
          title: 'Not, in the past',
          lines: [
            'मैं पहले चाय नहीं पीता था।',
            '   I did not use to drink tea.',
            'कल मैं घर पर नहीं था।',
            '   I was not at home yesterday.',
          ],
        },
      },
      {
        say: 'Words for telling a childhood. Play पहले, “earlier,” against अब, “now,” and you have a whole story: it was one way, now it is another.',
        board: {
          title: 'Then and now',
          lines: [
            'बचपन में   in childhood',
            'पहले  earlier · अब  now · तब  then',
            'अक्सर  often · कभी-कभी  sometimes',
            'हर दिन  every day · हर शाम  every evening',
            'पहले … , अब …   Earlier …, now …',
          ],
        },
      },
      { say: 'Age works the same way. मैं दस साल का था is “I was ten.” A woman says दस साल की थी. Notice का and की: “of” agrees with the speaker.' },
      { say: 'Side by side: मैं घर पर हूँ, I am at home. मैं घर पर था, I was. मैं घर पर रहता था, I used to stay at home. Three times, one family.' },
      { say: 'Let us hear a real one. Sarla Aunty on the courtyard swing has an old photograph. Go and sit with her, and listen for था and थी.' },
      {
        lab: {
          title: 'Sarla Aunty’s old photograph',
          at: 1,
          intro: 'Come and sit on the swing with Sarla Aunty. She has an old photograph and a story. Listen for था and थी.',
          steps: [
            { do: 'Look at the photograph', see: 'A girl in a long skirt stands under a mango tree, holding a cricket bat almost as tall as she is. Aunty taps it: “इस तस्वीर में मैं दस साल की थी.” (In this photo I was ten.)' },
            {
              do: 'Ask why she says थी',
              ask: 'Aunty says “मैं दस साल की थी.” Why थी and not था?',
              replies: ['She is a woman, and it is the past', 'Because a photograph is feminine', 'Because ten is a feminine number'],
              right: 0,
              why: 'थी is “was” for one female. Aunty is the one speaking, so the verb follows her. Photographs and numbers have nothing to do with it here.',
            },
            { do: 'Ask what she used to do', see: 'Aunty smiles: “बचपन में हम रोज़ आम के पेड़ के नीचे खेलते थे.” (In childhood we used to play every day under the mango tree.)' },
            {
              do: 'Think about the habit',
              ask: 'Aunty says “हम रोज़ खेलते थे.” Was this one afternoon or a habit?',
              replies: ['A habit: they did it every day', 'One game on one afternoon', 'She does it now'],
              right: 0,
              why: 'रोज़ with खेलते थे is the past habit: “we used to play.” One afternoon would be a different form, which you meet over the next two lessons. And थे puts it in the past, not now.',
            },
            { do: 'Ask about today', see: 'Aunty laughs and lifts her teacup: “अब मैं नहीं खेलती, बेटा. अब मैं चाय पीती हूँ!” (Now I don’t play, dear. Now I drink tea!)' },
          ],
          record: 'In Hindi, write three sentences about what you used to do as a child. Use था, थी or थे.',
          after: 'That is the sound of a childhood story. Pairs like पहले and अब, then and now, carry it.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): I used to play cricket every day.', accept: [...dv('मैं रोज़ क्रिकेट खेलता था', 'मैं रोज़ क्रिकेट खेलती थी', 'मैं हर दिन क्रिकेट खेलता था', 'मैं हर दिन क्रिकेट खेलती थी', 'मैं रोज़ाना क्रिकेट खेलता था', 'मैं रोज़ाना क्रिकेट खेलती थी', 'मैं हर रोज़ क्रिकेट खेलता था', 'मैं हर रोज़ क्रिकेट खेलती थी', 'मैं क्रिकेट रोज़ खेलता था', 'मैं क्रिकेट रोज़ खेलती थी'), ...rom(MAIN, `${ROZ}|har din|har roz|rozana`, 'cricket|kricket|criket', 'khelta|kheltaa', THA), ...rom(MAIN, `${ROZ}|har din|har roz|rozana`, 'cricket|kricket|criket', 'kheltee|khelti', THI)], hint: 'main roz cricket … tha' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Yesterday I was at home.', accept: [...dv('मैं कल घर पर था', 'मैं कल घर पर थी', 'कल मैं घर पर था', 'कल मैं घर पर थी', 'मैं कल घर पे था', 'मैं कल घर पे थी', 'कल मैं घर पे था', 'कल मैं घर पे थी', 'मैं कल घर में था', 'मैं कल घर में थी', 'कल मैं घर में था', 'कल मैं घर में थी'), ...rom(MAIN, KAL, 'ghar', 'par|pe|mein|me', `${THA}|${THI}`), ...rom(KAL, MAIN, 'ghar', 'par|pe|mein|me', `${THA}|${THI}`)], hint: 'main kal ghar par …' } },
      { note: { prompt: 'In Hindi: where did you live as a child, and what three things did you use to do? Use था, थी or थे and अब for today.', example: 'बचपन में मैं गाँव में रहता था। मैं रोज़ खेलता था। अब मैं शहर में रहता हूँ।' } },
      { pause: PAUSE },
    ],
    recap: [
      'था, थी, थे, थीं are “was” and “were,” and they follow who or what it is about: कल मैं घर पर था.',
      'The habit in the past is the habit form plus था: मैं खेलता था, मैं खेलती थी, हम खेलते थे. Both pieces agree.',
      'नहीं goes before the verb in the past too: मैं नहीं खेलता था. कल means “yesterday” with a past verb.',
      'पहले (earlier), अब (now), बचपन में (in childhood) and हर दिन (every day) set up a story of how things were.',
    ],
    words: [
      { term: 'था / थी (thā / thī)', means: 'was (male / female)', say: 'thaa / thee' },
      { term: 'थे / थीं (the / thīṅ)', means: 'were (male / female)', say: 'theh / thee(n)' },
      { term: 'कल (kal)', means: 'yesterday (tomorrow, with a future verb)', say: 'kul' },
      { term: 'पहले (pahle)', means: 'earlier; before; first', say: 'peh-leh' },
      { term: 'अब (ab)', means: 'now', say: 'ub' },
      { term: 'तब (tab)', means: 'then; at that time', say: 'tub' },
      { term: 'बचपन (bachpan)', means: 'childhood', say: 'buch-pun' },
      { term: 'अक्सर (aksar)', means: 'often', say: 'uk-sur' },
      { term: 'हर (har)', means: 'every; each', say: 'hur' },
      { term: 'गाँव (gāṅv)', means: 'village', say: 'gaa(n)v' },
      { term: 'खेलता था (kheltā thā)', means: 'used to play', say: 'khel-taa thaa' },
      { term: 'रहना (rahnā)', means: 'to live; to stay', say: 'reh-naa' },
      { term: 'साल (sāl)', means: 'year', say: 'saal' },
    ],
    homework: {
      deed: 'Write eight sentences about your childhood in Hindi',
      how: 'On paper or in a document, write eight sentences about when you were small. Use था, थी or थे for where you were and how things were, and खेलता था or खेलती थी style for what you used to do. Add two sentences with अब to say how it is now. Read them aloud twice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind201-2',
    title: 'I went, she came: गया, गई, आया, आई',
    minutes: 14,
    goals: [
      'Say where someone went, with गया, गई, गए and गईं',
      'Say who came and from where, with आया, आई, आए and आईं',
      'Use the same pattern for बैठा, उठा and पहुँचा, and say how you went with से',
    ],
    steps: [
      {
        say: 'Last time you described how things were. Now one thing that happened and is over: “I went.” “She came.”',
        board: {
          title: 'HIND 201 · I went, she came',
          lines: [
            'मैं बाज़ार गया।   I went to the market.',
            'वह घर आई।   She came home.',
            'हम दिल्ली से आए।   We came from Delhi.',
          ],
        },
      },
      {
        say: 'जाना, “to go,” has an irregular past. Learn it as four words. It agrees with whoever goes, like था did.',
        board: {
          title: 'जाना → गया, गई, गए, गईं',
          lines: [
            'मैं गया।   I went. (a man)',
            'मैं गई।   I went. (a woman)',
            'हम गए।   We went.',
            'वे गईं।   They (women) went.',
            'one male · one female · several · several females',
          ],
        },
      },
      { phrase: { text: 'मैं बाज़ार गया', say: 'maiṅ bāzār gayā · mai(n) baa-zaar ga-yaa', means: 'I went to the market (a man)' } },
      { say: 'Notice there is no word for “to” with बाज़ार. The place goes right in front of the verb, as in मैं स्टेशन जा रहा हूँ.' },
      { say: 'A group of women says गईं. A mixed group, or a group with one man in it, says गए. And a polite आप to one man also says गए.' },
      { speak: { text: 'वह स्कूल गई', say: 'vah skūl gaī · vuh skool ga-ee', means: 'She went to school' } },
      {
        say: 'आना, “to come,” is the same kind of word. आया, आई, आए, आईं. The y of आया slides in between the two vowels.',
        board: {
          title: 'आना → आया, आई, आए, आईं',
          lines: [
            'वह कल आया।   He came yesterday.',
            'वह कल आई।   She came yesterday.',
            'आप कब आए?   When did you come? (polite)',
            'वे आईं।   They (women) came.',
          ],
        },
      },
      { say: 'Questions use the same forms. तुम कब आए? वह कहाँ गई? आप कैसे गए? Put the question word right before the verb.' },
      { phrase: { text: 'आप कब आए?', say: 'āp kab āe? · aap kub aa-eh', means: 'When did you come? (polite, to a man)' } },
      {
        check: {
          ask: 'A woman says she came home late. Which sentence is hers? (देर से means late)',
          replies: ['मैं घर देर से आया', 'मैं घर देर से आई', 'मैं घर देर से आए'],
          right: 1,
          why: 'She is one woman, so आई. आया would be a man, and आए is for several people or a polite आप.',
        },
      },
      {
        say: 'Many verbs with no object follow this: root plus आ, ई, ए or ईं. After a vowel, as in सोना, a y slips in before आ and ए. Only जाना is irregular here.',
        board: {
          title: 'The same pattern',
          lines: [
            'बैठना (sit):   बैठा · बैठी · बैठे · बैठीं',
            'उठना (get up): उठा · उठी · उठे · उठीं',
            'पहुँचना (arrive): पहुँचा · पहुँची · पहुँचे',
            'लौटना (return): लौटा · लौटी · लौटे',
            'सोना (sleep): सोया · सोई · सोए · सोईं',
          ],
        },
      },
      { phrase: { text: 'मैं सुबह जल्दी उठा', say: 'maiṅ subah jaldī uṭhā · mai(n) su-bah jul-dee ut-haa', means: 'I got up early in the morning (a man)' } },
      { speak: { text: 'हम स्टेशन पहुँचे', say: 'ham sṭeshan pahuṅche · hum stay-shun pa-hu(n)-cheh', means: 'We reached the station' } },
      {
        say: 'How you went, and with whom. से is “by” for a vehicle, and के साथ is “with” a person. से is also “from.”',
        board: {
          title: 'How, from where, with whom',
          lines: [
            'ट्रेन से आया।   I came by train.',
            'बस से गई।   She went by bus.',
            'दिल्ली से आए।   They came from Delhi.',
            'दोस्त के साथ गया।   I went with a friend.',
            'पैदल गया।   I went on foot.',
          ],
        },
      },
      { say: 'Both uses of से are the same word. Say “train from,” and the sentence means “by train.” Say “Delhi from,” and it means from Delhi.' },
      { phrase: { text: 'वह बस से गई', say: 'vah bas se gaī · vuh bus seh ga-ee', means: 'She went by bus' } },
      {
        say: 'For “did not go,” put नहीं before the verb and leave out था. मैं कल नहीं गया. वह नहीं आई. Simple.',
        board: {
          title: 'Did not go, did not come',
          lines: [
            'मैं कल बाज़ार नहीं गया।',
            '   I did not go to the market yesterday.',
            'वह नहीं आई।   She did not come.',
            'वे नहीं आए।   They did not come.',
          ],
        },
      },
      { speak: { text: 'मैं कल बाज़ार नहीं गया', say: 'maiṅ kal bāzār nahīṅ gayā · mai(n) kul baa-zaar na-hee(n) ga-yaa', means: 'I did not go to the market yesterday' } },
      { say: 'And one more shade. वह दिल्ली गया था means “he had gone to Delhi,” earlier, and usually over now. वह दिल्ली गया just says he went.' },
      {
        check: {
          ask: 'Which says “She did not come, she went by bus”? Look at the verbs.',
          replies: ['वह नहीं आया, वह बस से गई', 'वह नहीं आई, वह बस से गई', 'वह नहीं आई, वह बस से गए'],
          right: 1,
          why: 'It is one woman both times: आई and गई. आया would be a man, and गए is plural.',
        },
      },
      { say: 'Let us read a real story told this way. Imran, the poster painter, paints films, and films are full of people who come and go. Go and look.' },
      {
        lab: {
          title: 'Imran’s three-panel poster',
          at: 2,
          intro: 'Come to the film posters. Imran has painted a story in three panels. Read what each person did.',
          steps: [
            { do: 'Read the first panel', see: 'A boy with a suitcase stands under a station clock. Imran writes under him: “लड़का स्टेशन पहुँचा.” (The boy reached the station.)' },
            {
              do: 'Read the second panel',
              ask: 'It says “लड़की बस से गई.” Who went, and how?',
              replies: ['A girl, by bus', 'A boy, by bus', 'Several girls, on foot'],
              right: 0,
              why: 'लड़की is a girl, so गई. से with बस is “by bus.” For a boy it would be गया, and several girls would be गईं.',
            },
            { do: 'Read the third panel', see: 'A gate, and a boy alone beside it, looking down an empty path. Imran says: “वह नहीं आई, इसलिए लड़का वापस गया.” (She did not come, so the boy went back.) You will meet इसलिए in the last lesson.' },
            {
              do: 'Listen to Imran’s other line',
              ask: 'Imran says “वह नहीं आई.” Who did not come?',
              replies: ['A woman or a girl', 'A man or a boy', 'Several men'],
              right: 0,
              why: 'आई is the feminine, so it is a woman or a girl. A man would be आया, and several men आए.',
            },
          ],
          record: 'In Hindi, write what you did yesterday morning using गया or गई, आया or आई, and one से.',
          after: 'Posters tell their stories in just these verbs. You can read the first half of any film already.',
        },
      },
      { listen: { text: 'वह कल दिल्ली से आई', ask: 'Who came, and from where?', replies: ['A woman came from Delhi', 'A man came from Delhi', 'A woman went to Delhi'], right: 0, why: 'आई is feminine and से is “from,” so a woman came from Delhi. A man would be आया, and going would be गई.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): She went home by bus.', accept: [...dv('वह बस से घर गई', 'वह घर बस से गई', 'वो बस से घर गई', 'वो घर बस से गई'), ...rom('vah|vo|woh|wo', 'bas', 'se', 'ghar', 'gayi|gai|gaee|gayee'), ...rom('vah|vo|woh|wo', 'ghar', 'bas', 'se', 'gayi|gai|gaee|gayee')], hint: 'vah bas se ghar …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): We came by train.', accept: [...dv('हम ट्रेन से आए', 'हम ट्रेन से आईं', 'हम रेल से आए'), ...rom('hum|ham', 'train|tren|rail', 'se', 'aaye|aae|aaye|aye|aayen|aaen|aain|aayeen|aaeen')], hint: 'ham train se …' } },
      { explain: { ask: 'In your own words: how do you say that a man went and that a woman went, and what do both have in common?', look: ['गया', 'गई', 'agree', 'who', 'doer'], model: 'A man says गया and a woman says गई. The verb of going or coming matches the person who goes: गया, गई, गए, गईं. And no ने is used with these verbs.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The past of going and coming matches the person: गया, गई, गए, गईं and आया, आई, आए, आईं.',
      'बैठना, उठना, पहुँचना, लौटना and सोना behave the same way: बैठा, बैठी, बैठे, बैठीं.',
      'से is “by” with a vehicle and “from” with a place; के साथ is “with.” नहीं goes before the verb, and there is no था.',
      'वह दिल्ली गया just says he went. वह दिल्ली गया था says he had gone, earlier.',
    ],
    words: [
      { term: 'गया / गई (gayā / gaī)', means: 'went (male / female)', say: 'ga-yaa / ga-ee' },
      { term: 'गए / गईं (gae / gaīṅ)', means: 'went (several / several females)', say: 'ga-eh / ga-ee(n)' },
      { term: 'आया / आई (āyā / āī)', means: 'came (male / female)', say: 'aa-yaa / aa-ee' },
      { term: 'आए / आईं (āe / āīṅ)', means: 'came (several / several females)', say: 'aa-eh / aa-ee(n)' },
      { term: 'बैठना (baiṭhnā)', means: 'to sit', say: 'bait-naa, with a curled th' },
      { term: 'उठना (uṭhnā)', means: 'to get up', say: 'ut-naa, with a curled th' },
      { term: 'पहुँचना (pahuṅchnā)', means: 'to arrive; to reach', say: 'pa-hu(n)ch-naa' },
      { term: 'लौटना (lauṭnā)', means: 'to return', say: 'lawt-naa' },
      { term: 'जल्दी (jaldī)', means: 'early; quickly', say: 'jul-dee' },
      { term: 'देर से (der se)', means: 'late', say: 'dehr seh' },
      { term: 'बस (bas)', means: 'bus', say: 'bus' },
      { term: 'के साथ (ke sāth)', means: 'with', say: 'keh saath' },
      { term: 'पैदल (paidal)', means: 'on foot', say: 'pai-dul' },
    ],
    homework: {
      deed: 'Tell the story of your last trip out in Hindi, in six sentences',
      how: 'Think of the last time you went somewhere: school, a shop, a friend’s. Write six sentences about it in Hindi: where you went (गया or गई), how (से), with whom (के साथ), when you arrived (पहुँचा or पहुँची) and when you came back (आया, आई, लौटा or लौटी). Say them aloud, then record yourself on your phone once.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind201-3',
    title: 'The ने rule: “मैंने चाय पी” (the verb matches the thing)',
    minutes: 14,
    goals: [
      'Know when the simple past takes ने, and use मैंने, उसने, हमने and उन्होंने',
      'Match the verb to the thing done: चाय पी, खाना खाया, रोटियाँ खाईं',
      'Keep the verb masculine singular when there is को or no object',
    ],
    steps: [
      {
        say: 'Here it is: the rule that scares learners and that makes a speaker sound real. It has one idea. Hold onto it.',
        board: {
          title: 'HIND 201 · The ने rule',
          lines: [
            'मैंने चाय पी।   I drank tea.',
            'उसने रोटी खाई।   She/he ate a roti.',
            'हमने फ़िल्म देखी।   We saw a film.',
            'The verb agrees with the THING.',
          ],
        },
      },
      { say: 'Last lesson, मैं गया: the verb followed me. Going and coming have no object. But when you eat, drink, see or do something, Hindi adds ने.' },
      {
        say: 'ने goes right after the doer. And then the verb stops looking at the doer. It looks at the thing that was eaten, drunk, seen.',
        board: {
          title: 'Doer + ने, then the thing',
          lines: [
            'मैं गई।   I went.            (no object: no ने)',
            'मैंने चाय पी।   I drank tea.   (tea: feminine)',
            'उसने रोटी खाई।   He ate a roti. (roti: feminine)',
            'The verb matches चाय, रोटी: not मैं.',
          ],
        },
      },
      {
        say: 'With pronouns, ने joins the pronoun into one word. With names and nouns it stands alone: राम ने, माँ ने, लड़की ने.',
        board: {
          title: 'Pronouns with ने',
          lines: [
            'मैं → मैंने · तुम → तुमने',
            'वह → उसने · वे → उन्होंने',
            'हम → हमने · आप → आपने',
            'राम ने · माँ ने · लड़की ने',
          ],
        },
      },
      { phrase: { text: 'मैंने चाय पी', say: 'maiṅne chāy pī · mai(n)-neh chaay pee', means: 'I drank tea' } },
      { speak: { text: 'मैंने चाय पी', say: 'maiṅne chāy pī · mai(n)-neh chaay pee', means: 'I drank tea' } },
      { say: 'Look at पी. It is feminine because चाय is feminine, not because of who I am. A man says मैंने चाय पी. A woman says exactly the same.' },
      {
        say: 'So the verb takes its ending from the thing. Masculine one, feminine one, masculine several, feminine several.',
        board: {
          title: 'Verb endings follow the thing',
          lines: [
            'मैंने दूध पिया।   (दूध m. one → पिया)',
            'मैंने चाय पी।   (चाय f. one → पी)',
            'मैंने तीन केले खाए।   (केले m. several → खाए)',
            'मैंने दो रोटियाँ खाईं।   (f. several → खाईं)',
          ],
        },
      },
      {
        check: {
          ask: 'A man says he drank tea. Which sentence is right?',
          replies: ['मैं चाय पी', 'मैंने चाय पिया', 'मैंने चाय पी'],
          right: 2,
          why: 'It is the simple past of drinking, so ने. And चाय is feminine, so the verb is पी. पिया would match a masculine thing like दूध.',
        },
      },
      {
        say: 'The endings: -ā for masculine, -ī for feminine, -e for several masculine, -īṅ for several feminine. Four verbs are irregular. Learn them as words.',
        board: {
          title: 'Four endings, four irregulars',
          lines: [
            'देखना (regular):  देखा · देखी · देखे · देखीं',
            'पीना:   पिया · पी · पिए · पीं',
            'करना:   किया · की · किए · कीं',
            'लेना:   लिया · ली · लिए · लीं',
            'देना:   दिया · दी · दिए · दीं',
          ],
        },
      },
      { say: 'Almost everything else is regular: खाना, खाया; पढ़ना, पढ़ा; लिखना, लिखा; सुनना, सुना; खरीदना, खरीदा; बनाना, बनाया. Add the ending you need.' },
      { speak: { text: 'मैंने दो रोटियाँ खाईं', say: 'maiṅne do roṭiyāṅ khāīṅ · mai(n)-neh doh ro-ti-yaa(n) khaa-ee(n)', means: 'I ate two rotis' } },
      { phrase: { text: 'उन्होंने खाना बनाया', say: 'unhoṅne khānā banāyā · un-ho(n)-neh khaa-naa ba-naa-yaa', means: 'They cooked the meal (or: he or she did, politely)' } },
      { phrase: { text: 'उसने फ़िल्म देखी', say: 'usne film dekhī · us-neh film deh-khee', means: 'He (or she) saw a film' } },
      { phrase: { text: 'तुमने क्या किया?', say: 'tumne kyā kiyā? · tum-neh kyaa ki-yaa', means: 'What did you do?' } },
      { speak: { text: 'तुमने क्या किया?', say: 'tumne kyā kiyā? · tum-neh kyaa ki-yaa', means: 'What did you do?' } },
      { say: 'क्या, “what,” always takes the plain masculine singular verb: तुमने क्या किया? It acts like the default, and that is the key to the next point.' },
      {
        say: 'When there is no object, or the object has को, the verb cannot match it. It stays masculine singular. That is the default.',
        board: {
          title: 'The default: masculine singular',
          lines: [
            'उसने खाया।   He ate. (no object named)',
            'मैंने पढ़ा।   I read.',
            'मैंने सीता को देखा।   I saw Sita.',
            'को blocks the match: देखा, not देखी',
          ],
        },
      },
      { phrase: { text: 'मैंने सीता को देखा', say: 'maiṅne sītā ko dekhā · mai(n)-neh see-taa ko deh-khaa', means: 'I saw Sita' } },
      {
        check: {
          ask: 'Which sentence says “I saw Sita”? (Sita is a woman.)',
          replies: ['मैंने सीता को देखी', 'मैंने सीता को देखा', 'मैं सीता को देखा'],
          right: 1,
          why: 'With को the verb stops matching the object and stays देखा. And it needs ने, since seeing is a verb of doing.',
        },
      },
      { say: 'ने belongs to this past, and to its “have done” and “had done” forms: मैंने देखा है, I have seen; मैंने देखा था, I had seen.' },
      { say: 'Never with the habit, “am doing” or the future, or with last lesson’s verbs: जाना, आना, बैठना, सोना. Compare मैं चाय पीता था with मैंने चाय पी.' },
      { say: 'A few verbs, such as लाना, “to bring,” take no ने: वह पानी लाई. The verb follows the doer, she. You will meet more as you read.' },
      { say: 'Let us practice with real food. Sarla Aunty is back on the swing, and she has put out a tray. Go and answer her questions.' },
      {
        lab: {
          title: 'Sarla Aunty’s tea tray',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty has laid out a tray and wants to know what you had. Choose the right verb.',
          steps: [
            { do: 'Look at the tray', see: 'A steel tray holds a pot of chai (चाय, f.), two samosas (समोसे, m. plural), a plate of jalebi (जलेबी, f.) and one laddoo (लड्डू, m.).' },
            {
              do: 'Say what you drank',
              ask: 'You drank the chai. Fill the gap: मैंने चाय ___।',
              replies: ['पिया', 'पी', 'पिए'],
              right: 1,
              why: 'चाय is feminine and one: पी. पिया is for a masculine thing, such as दूध, and पिए for several of them.',
            },
            {
              do: 'Say what you ate first',
              ask: 'You ate both samosas. Fill the gap: मैंने दो समोसे ___।',
              replies: ['खाई', 'खाया', 'खाए'],
              right: 2,
              why: 'समोसे is masculine and plural: खाए. खाई would be one feminine thing, and खाया one masculine thing.',
            },
            {
              do: 'Say what you ate next',
              ask: 'You ate a jalebi. Fill the gap: मैंने एक जलेबी ___।',
              replies: ['खाई', 'खाया', 'खाए'],
              right: 0,
              why: 'जलेबी is feminine and one, so खाई. Your being a man or a woman changes nothing.',
            },
            {
              do: 'Hear Aunty ask',
              ask: 'Aunty asks “तुमने लड्डू खाया?” Why खाया?',
              replies: ['लड्डू is masculine and one', 'Because Aunty is a woman', 'Because you are a man'],
              right: 0,
              why: 'The verb looks at the thing: लड्डू is masculine and one, so खाया. Who asks and who answers does not matter.',
            },
          ],
          record: 'In Hindi, write what you ate and drank today, starting each sentence with मैंने.',
          after: 'Well done. The verb looks at the thing. Say that to yourself each time, and the rule is yours.',
        },
      },
      { listen: { text: 'उसने किताब पढ़ी', ask: 'What did you hear?', replies: ['He or she read a book', 'He or she reads a book', 'He or she went to the library'], right: 0, why: 'ने with पढ़ी is the simple past of reading: “read.” किताब is feminine, so पढ़ी. The present would be पढ़ता है or पढ़ती है.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I ate a roti.', accept: [...dv('मैंने रोटी खाई', 'मैंने एक रोटी खाई', 'मैने रोटी खाई', 'मैने एक रोटी खाई'), ...rom('maine|mainne|mene|mainey', 'ek|', 'roti|rotee', 'khayi|khai|khaee|khaayee|khaai')].filter((a) => a.trim()), hint: 'maine roti …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): We saw a film.', accept: [...dv('हमने फ़िल्म देखी', 'हमने एक फ़िल्म देखी', 'हमने फिल्म देखी', 'हमने एक फिल्म देखी'), ...rom('humne|hamne|hamnay', 'ek|', 'film|philm|fillm', 'dekhi|dekhee|dekhii')].filter((a) => a.trim()), hint: 'hamne film …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): She drank water. (पानी is masculine.)', accept: [...dv('उसने पानी पिया', 'उसने पानी पी लिया'), ...rom('usne|usnay', 'paani|pani', 'piya|peeya|piyaa')], hint: 'usne paani …' } },
      { note: { prompt: 'In Hindi, write five sentences about what you ate, drank, saw or did yesterday, each with मैंने. Underline the verb and its thing.', example: 'मैंने चाय पी। मैंने दो रोटियाँ खाईं। मैंने एक फ़िल्म देखी।' } },
      { pause: PAUSE },
    ],
    recap: [
      'The simple past of verbs of doing (eat, drink, see, do, read) takes ने after the doer: मैंने, तुमने, उसने, हमने, आपने, उन्होंने.',
      'With ने, the verb matches the thing, not the doer: मैंने चाय पी, मैंने दूध पिया, मैंने दो रोटियाँ खाईं.',
      'With को, or with no object, the verb stays masculine singular: मैंने सीता को देखा, तुमने क्या किया?',
      'ने never comes with the habit (पीता था), “am doing” or the future, and never with जाना or आना. करना, लेना, देना, पीना are irregular.',
    ],
    words: [
      { term: 'ने (ne)', means: 'marks the doer, in the simple past of doing verbs', say: 'neh' },
      { term: 'मैंने (maiṅne)', means: 'I (+ ne)', say: 'mai(n)-neh' },
      { term: 'उसने (usne)', means: 'he or she (+ ne)', say: 'us-neh' },
      { term: 'उन्होंने (unhoṅne)', means: 'they, or a polite he or she (+ ne)', say: 'un-ho(n)-neh' },
      { term: 'खाया (khāyā)', means: 'ate (masculine thing)', say: 'khaa-yaa' },
      { term: 'पिया / पी (piyā / pī)', means: 'drank (masculine / feminine thing)', say: 'pi-yaa / pee' },
      { term: 'देखा / देखी (dekhā / dekhī)', means: 'saw (masculine / feminine thing)', say: 'deh-khaa / deh-khee' },
      { term: 'किया / की (kiyā / kī)', means: 'did (masculine / feminine thing)', say: 'ki-yaa / kee' },
      { term: 'लिया / ली (liyā / lī)', means: 'took (masculine / feminine thing)', say: 'li-yaa / lee' },
      { term: 'दिया / दी (diyā / dī)', means: 'gave (masculine / feminine thing)', say: 'di-yaa / dee' },
      { term: 'पढ़ा (paṛhā)', means: 'read; studied (masculine thing)', say: 'pur-haa, with a flap' },
      { term: 'समोसा (samosā)', means: 'samosa, a fried pastry (masculine)', say: 'su-moh-saa' },
      { term: 'जलेबी (jalebī)', means: 'jalebi, a syrupy sweet (feminine)', say: 'ja-leh-bee' },
      { term: 'रोटी (roṭī)', means: 'flatbread (feminine)', say: 'ro-tee' },
    ],
    homework: {
      deed: 'Write 10 ने sentences about your yesterday, in Hindi',
      how: 'List ten things you did yesterday that took an object: ate a meal, drank water, read a message, watched a video, bought something, called someone. Write each in Hindi starting with मैंने. For each, ask yourself: is the thing masculine or feminine, one or several? Then check each verb ending against the table. If you do not know the gender of a word, look it up in a Hindi dictionary online and note it.',
      link: 'https://www.shabdkosh.com/dictionary/english-hindi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind201-4',
    title: 'Telling it in order: फिर, उसके बाद, जब … तब, क्योंकि',
    minutes: 14,
    goals: [
      'Put a story in order with पहले, फिर, उसके बाद and आख़िर में',
      'Join two events with जब … तब, and set a scene with “was doing”: रहा था',
      'Give a reason with क्योंकि, and a result with इसलिए',
    ],
    steps: [
      {
        say: 'You have the pieces: was, used to, went, ate. A story needs three more things: order, timing and reasons.',
        board: {
          title: 'HIND 201 · Telling it in order',
          lines: [
            'पहले · फिर · उसके बाद · आख़िर में',
            'जब … तब …   when … then …',
            'क्योंकि  because · इसलिए  so',
            'लेकिन  but · और  and',
          ],
        },
      },
      {
        say: 'Order first. पहले, “first.” फिर, “then.” उसके बाद, “after that.” आख़िर में, “in the end.” Look at one short day.',
        board: {
          title: 'A day, in order',
          lines: [
            'पहले मैं बाज़ार गया।',
            'फिर मैंने फल खरीदे।',
            'उसके बाद मैं घर आया।',
            'आख़िर में मैंने चाय पी।',
          ],
        },
      },
      { say: 'Check the verbs: गया and आया, no ने. खरीदे and पी, with ने, matching फल (several, masculine) and चाय. It is all from this class.' },
      { say: 'और is “and,” between two actions: मैं बाज़ार गया और मैंने फल खरीदे. For the next step in a story, फिर is often enough.' },
      { phrase: { text: 'पहले मैं बाज़ार गया', say: 'pahle maiṅ bāzār gayā · peh-leh mai(n) baa-zaar ga-yaa', means: 'First I went to the market' } },
      { speak: { text: 'फिर मैंने फल खरीदे', say: 'phir maiṅne phal kharīde · fir mai(n)-neh phul kha-ree-deh', means: 'Then I bought fruit' } },
      {
        check: {
          ask: 'You say: “मैं स्टेशन पहुँचा। ___ ट्रेन आई।” You want “then.” Which word fits?',
          replies: ['क्योंकि', 'इसलिए', 'फिर'],
          right: 2,
          why: 'फिर is “then,” the next thing that happened. क्योंकि gives a reason, and इसलिए, “so,” gives a result.',
        },
      },
      {
        say: 'Now timing. जब means “when” and starts the first part. तब means “then,” and starts the second. In speech तब is often left out.',
        board: {
          title: 'जब … तब …',
          lines: [
            'जब मैं छोटा था, तब मैं गाँव में रहता था।',
            '   When I was small, I lived in a village.',
            'जब मैं घर पहुँचा, तब बारिश शुरू हुई।',
            '   When I reached home, the rain began.',
          ],
        },
      },
      { say: 'होना, “to be, to happen,” has its own past: हुआ, हुई, हुए, हुईं. It follows the subject, like जाना. So बारिश शुरू हुई: बारिश is feminine.' },
      { phrase: { text: 'जब मैं छोटा था', say: 'jab maiṅ choṭā thā · jub mai(n) cho-taa thaa', means: 'When I was small (a man)' } },
      { speak: { text: 'तब मैं गाँव में रहता था', say: 'tab maiṅ gāṅv meṅ rahtā thā · tub mai(n) gaa(n)v meh(n) reh-taa thaa', means: 'Then I lived in a village' } },
      {
        say: 'For the scene behind an event, “was doing,” use the frame from HIND 104, with था after it: stem + रहा, रही or रहे + था, थी or थे.',
        board: {
          title: '“Was doing”: stem + रहा था',
          lines: [
            'जब मैं पहुँचा, बारिश हो रही थी।',
            '   When I arrived, it was raining.',
            'जब वह आई, हम खाना खा रहे थे।',
            '   When she came, we were eating.',
            'मैं खा रहा था · मैं खा रही थी',
          ],
        },
      },
      { say: 'A tip for telling a story out loud. Set the scene with था and रहा था first, then move the story along with the simple past: गया, मैंने खाया.' },
      { phrase: { text: 'बारिश हो रही थी', say: 'bāriś ho rahī thī · baa-rish ho ra-hee thee', means: 'It was raining' } },
      {
        check: {
          ask: 'A woman says: “When you called, I was cooking.” Which verb fits? जब तुमने फ़ोन किया, मैं खाना ___।',
          replies: ['बना रहा था', 'बना रही थी', 'बनाया था'],
          right: 1,
          why: 'It is “was doing,” so stem + रही थी for a woman. बना रहा था is a man’s, and बनाया था is “had cooked,” a finished action.',
        },
      },
      {
        say: 'Reasons. क्योंकि is “because,” and the reason comes after it. इसलिए is “so,” and the reason comes before it. Same meaning, mirror order.',
        board: {
          title: 'क्योंकि and इसलिए',
          lines: [
            'मैं नहीं गया क्योंकि बारिश हो रही थी।',
            '   I did not go because it was raining.',
            'बारिश हो रही थी, इसलिए मैं नहीं गया।',
            '   It was raining, so I did not go.',
          ],
        },
      },
      { speak: { text: 'मैं नहीं गया क्योंकि बारिश हो रही थी', say: 'maiṅ nahīṅ gayā kyoṅki bāriś ho rahī thī · mai(n) na-hee(n) ga-yaa kyo(n)-ki baa-rish ho ra-hee thee', means: 'I did not go because it was raining' } },
      { phrase: { text: 'क्योंकि मैं बीमार था', say: 'kyoṅki maiṅ bīmār thā · kyo(n)-ki mai(n) bee-maar thaa', means: 'Because I was ill (a man)' } },
      { say: 'And लेकिन is “but”: मैं गया, लेकिन वह नहीं आई. I went, but she did not come. Between two ideas that pull against each other, लेकिन.' },
      {
        check: {
          ask: 'Which sentence says “I did not come because I was ill”?',
          replies: ['मैं नहीं आया क्योंकि मैं बीमार था', 'मैं नहीं आया इसलिए मैं बीमार था', 'मैं बीमार था क्योंकि मैं नहीं आया'],
          right: 0,
          why: 'क्योंकि brings the reason, here “I was ill.” The second has the logic backwards, and the third says being ill happened because you did not come.',
        },
      },
      { say: 'To end a story: आख़िर में, “in the end.” And for a surprise, अचानक means “suddenly”: अचानक बारिश शुरू हुई. Suddenly, it began to rain.' },
      { say: 'Time to build a story with a picture. Imran’s posters tell stories in panels, and the panels are out of order. Put them right.' },
      {
        lab: {
          title: 'Putting the panels in order',
          at: 2,
          intro: 'Come to the film posters. Imran has painted three panels, but they are hung in the wrong order. Tell the story right.',
          steps: [
            { do: 'Read the three captions', see: 'A: “लड़की ट्रेन में बैठी.” B: “लड़की स्टेशन पहुँची.” C: “लड़की गाँव पहुँची.” Imran says: “क्रम ठीक कीजिए.” (Put them in order.)' },
            {
              do: 'Choose the order',
              ask: 'What is the right order? A sat in the train; B reached the station; C reached the village.',
              replies: ['A, B, C', 'B, A, C', 'C, B, A'],
              right: 1,
              why: 'She reached the station first (B), then sat in the train (A), and arrived at the village (C).',
            },
            {
              do: 'Add the link words',
              ask: 'Fill the gaps: “___ लड़की स्टेशन पहुँची। ___ वह ट्रेन में बैठी।”',
              replies: ['पहले … फिर', 'फिर … पहले', 'क्योंकि … इसलिए'],
              right: 0,
              why: 'पहले (first) belongs to the earlier thing, and फिर (then) to the next. The other pairs reverse the order or give reasons instead.',
            },
            { do: 'Add the reason', see: 'Imran writes under the last panel: “वह गाँव गई क्योंकि वहाँ उसकी बहन रहती थी.” (She went to the village because her sister lived there.)' },
          ],
          record: 'In Hindi, tell a story of your own in three steps, using पहले, फिर and आख़िर में.',
          after: 'Order, then reasons. That is how every story, from a poster to a novel, holds together.',
        },
      },
      { listen: { text: 'पहले मैंने खाना खाया, फिर मैं सोया', ask: 'What did the speaker do first?', replies: ['He ate', 'He slept', 'He went out'], right: 0, why: 'पहले is “first,” and what comes with it is खाना खाया, “ate.” फिर brings the next thing: he slept.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): First I went to the market, then I came home.', accept: [...dv('पहले मैं बाज़ार गया, फिर घर आया', 'पहले मैं बाज़ार गया, फिर मैं घर आया', 'पहले मैं बाज़ार गई, फिर घर आई', 'पहले मैं बाज़ार गई, फिर मैं घर आई'), ...rom('pehle|pahle', MAIN, BAZAR, 'gaya', 'phir|fir', `${MAIN}|`, 'ghar', 'aaya|aya'), ...rom('pehle|pahle', MAIN, BAZAR, 'gayi|gai|gayee', 'phir|fir', `${MAIN}|`, 'ghar', 'aayi|aai|aayee')], hint: 'pehle main bazaar gaya, phir …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I did not go because it was raining.', accept: [...dv('मैं नहीं गया क्योंकि बारिश हो रही थी', 'मैं नहीं गई क्योंकि बारिश हो रही थी', 'बारिश हो रही थी इसलिए मैं नहीं गया', 'बारिश हो रही थी इसलिए मैं नहीं गई'), ...rom(MAIN, 'nahin|nahi|nahee', 'gaya|gayi|gai', 'kyonki|kyunki|kyonkii', 'barish|baarish', 'ho', 'rahi', THI), ...rom('barish|baarish', 'ho', 'rahi', THI, 'isliye|isiliye|islie', MAIN, 'nahin|nahi|nahee', 'gaya|gayi|gai')], hint: 'main nahin gaya kyonki …' } },
      { note: { prompt: 'In Hindi, tell the story of yesterday in five sentences: पहले, फिर, उसके बाद, आख़िर में, and one reason with क्योंकि.', example: 'पहले मैं उठा। फिर मैंने चाय पी। उसके बाद मैं स्कूल गया। मैं देर से पहुँचा क्योंकि बारिश हो रही थी।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Order a story with पहले, फिर, उसके बाद and आख़िर में. The verbs are the ones you know: गया, आया, मैंने खरीदे.',
      'जब … तब … joins two events: जब मैं पहुँचा, तब बारिश शुरू हुई. “Was doing” is stem + रहा / रही / रहे + था: बारिश हो रही थी.',
      'क्योंकि brings the reason after it, इसलिए brings the result after it, and लेकिन means “but.”',
      'Now you can tell any story you have: place it in time, say what was going on, say what happened, say why.',
    ],
    words: [
      { term: 'पहले (pahle)', means: 'first; earlier', say: 'peh-leh' },
      { term: 'फिर (phir)', means: 'then; again', say: 'fir' },
      { term: 'उसके बाद (uske bād)', means: 'after that', say: 'us-keh baad' },
      { term: 'आख़िर में (ākhir meṅ)', means: 'in the end; finally', say: 'aa-khir meh(n)' },
      { term: 'जब … तब (jab … tab)', means: 'when … then', say: 'jub … tub' },
      { term: 'क्योंकि (kyoṅki)', means: 'because', say: 'kyo(n)-ki' },
      { term: 'इसलिए (islie)', means: 'so; therefore', say: 'is-li-eh' },
      { term: 'लेकिन (lekin)', means: 'but', say: 'leh-kin' },
      { term: 'रहा था (rahā thā)', means: 'was doing (male)', say: 'ra-haa thaa' },
      { term: 'रही थी (rahī thī)', means: 'was doing (female)', say: 'ra-hee thee' },
      { term: 'हुआ / हुई (huā / huī)', means: 'happened; became (m / f)', say: 'hoo-aa / hoo-ee' },
      { term: 'बारिश (bāriś)', means: 'rain (feminine)', say: 'baa-rish' },
      { term: 'बीमार (bīmār)', means: 'ill', say: 'bee-maar' },
      { term: 'कहानी (kahānī)', means: 'story (feminine)', say: 'ka-haa-nee' },
    ],
    homework: {
      deed: 'Tell a story from your week, in Hindi, in a voice note',
      how: 'Pick one thing that happened to you this week. Write six sentences in Hindi: two with पहले and फिर or उसके बाद, one with जब … तब, one with “was doing” (रहा था or रही थी), and one with क्योंकि. Then record yourself telling it on your phone. Play it back once and listen for the order words.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A woman says: “I was at my friend’s house yesterday.” Which sentence is hers?',
    replies: ['मैं कल दोस्त के घर था', 'मैं कल दोस्त के घर थी', 'मैं कल दोस्त के घर थे', 'मैं कल दोस्त के घर थीं'],
    right: 1,
    why: 'She is one woman, so थी. था is one man, थे is several men or a polite आप, and थीं is several women.',
  },
  {
    ask: 'Which sentence says “My brothers used to play cricket every day”?',
    replies: ['मेरे भाई रोज़ क्रिकेट खेलता था', 'मेरे भाई रोज़ क्रिकेट खेलते हैं', 'मेरे भाई रोज़ क्रिकेट खेलते थे', 'मेरे भाई रोज़ क्रिकेट खेलती थीं'],
    right: 2,
    why: 'Several males: खेलते थे, both pieces in the plural masculine. खेलते हैं is the present habit.',
  },
  {
    ask: 'Which sentence says “Yesterday she did not come to school”? (She is a little girl in your class.)',
    replies: ['कल वह स्कूल नहीं आई', 'कल वह स्कूल नहीं आया', 'कल वह स्कूल नहीं आए', 'कल वह स्कूल नहीं आईं'],
    right: 0,
    why: 'One woman, past of आना: आई, with नहीं before it. There is no था in this past. आया is for a man.',
  },
  {
    ask: 'A man says: “We went to Delhi by train.” (All the people were men.) Which sentence?',
    replies: ['हम ट्रेन से दिल्ली गया', 'हम ट्रेन से दिल्ली गई', 'हम ट्रेन को दिल्ली गए', 'हम ट्रेन से दिल्ली गए'],
    right: 3,
    why: 'Several males: गए. से means “by” with a vehicle. को would not say how you went.',
  },
  {
    ask: 'A woman says she drank tea. Which sentence is correct?',
    replies: ['मैंने चाय पिया', 'मैं चाय पी', 'मैंने चाय पी', 'मैंने चाय पीं'],
    right: 2,
    why: 'Drinking is a verb of doing, so ने. And चाय is one feminine thing, so पी. पिया is for a masculine thing, and पीं for several feminine things.',
  },
  {
    ask: 'Which says “I ate three bananas”? (केला is masculine; its plural is केले.)',
    replies: ['मैंने तीन केले खाया', 'मैंने तीन केले खाए', 'मैंने तीन केले खाई', 'मैं तीन केले खाए'],
    right: 1,
    why: 'ने with a masculine plural thing: खाए. खाया is one masculine, and खाई one feminine. And without ने the sentence is wrong.',
  },
  {
    ask: 'Why is the verb देखा, not देखी, in मैंने सीता को देखा? (Sita is a woman.)',
    replies: ['Because Sita has को, so the verb cannot match her', 'Because I am a man', 'Because देखा is always masculine', 'Because Sita is a name'],
    right: 0,
    why: 'को blocks the match. With को or with no object, the verb stays at its default: masculine singular.',
  },
  {
    ask: 'In which sentence does the doer NOT take ने?',
    replies: ['उसने खाना खाया', 'हमने फ़िल्म देखी', 'मैंने किताब पढ़ी', 'वह स्कूल गई'],
    right: 3,
    why: 'जाना never takes ने: it has no object, and the verb follows the person. The other three are doing verbs in the simple past.',
  },
  {
    ask: 'You tell a story: “I reached the station. ___ the train came.” You want “then.” Which word fits?',
    replies: ['क्योंकि', 'फिर', 'लेकिन', 'इसलिए'],
    right: 1,
    why: 'फिर means “then.” क्योंकि is “because,” लेकिन is “but,” and इसलिए is “so.”',
  },
  {
    ask: 'Which sentence is correct for “I did not go because it was raining”?',
    replies: ['मैं नहीं गया इसलिए बारिश हो रही थी', 'मैं नहीं गया क्योंकि बारिश होती हूँ', 'मैं नहीं गया क्योंकि बारिश हो रही थी', 'मैं नहीं गया तब बारिश हो रही थी'],
    right: 2,
    why: 'क्योंकि brings the reason, and “was raining” is बारिश हो रही थी. इसलिए would make the rain the result of not going.',
  },
];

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
const MAINE = 'maine|mainne|maineh|mene';
const USNE = 'usne|usnay|usney';
const HUMNE = 'humne|hamne|hamnay';
const AAPNE = 'aapne|apne|aapney';
const NAHI = 'nahin|nahi|nahee|nahiin';
const GAYA = 'gaya|gayaa|gya';
const GAYI = 'gayi|gayee|gai|gaee';
const GAYE = 'gaye|gaay|gayey';
const AAYA = 'aaya|aya|aayaa';
const AAYI = 'aayi|ayi|aai|aayee';
const AAYE = 'aaye|aye|aaey';
const GAON = 'gaon|gaanv|gaav|ganv|gaaon';
const KHANA = 'khana|khaana|khanaa';
const PANI = 'pani|paani|paanee';
const FIR = 'phir|fir|phirr';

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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hind201-5',
    title: 'Practice: was and used to, on a grandmother’s village',
    minutes: 13,
    goals: [
      'Match both pieces of a past habit to the doer: खेलती थी, जाते थे, भरती थीं',
      'Tell a habit from a one-time event by the time words around it',
      'Run a three-question check on your own was-and-used-to sentences',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit one taught you the tools. Unit two makes them quick, on harder material. Today the case is a grandmother’s old village.',
        board: {
          title: 'HIND 201 · Practice: was, used to',
          lines: [
            'The case: Dadi tells how her village was',
            'The skill: both pieces agree with the doer',
            'The trap: habit or one time?',
            'The check: three questions, every sentence',
          ],
        },
      },
      {
        say: 'Here is Dadi, worked slowly. She says what the village was like, what the houses were like, and what the women used to do.',
        board: {
          title: 'Dadi’s village',
          lines: [
            'गाँव छोटा था।   The village was small.',
            'घर मिट्टी के थे।   The houses were of clay.',
            'औरतें कुएँ से पानी भरती थीं।',
            '   The women used to fetch water from the well.',
            'कुआँ well · मिट्टी clay · भरना to fill, fetch',
          ],
        },
      },
      { say: 'Look at what each verb followed. गाँव is masculine and one: था. घर, houses, is masculine and several: थे. औरतें is feminine and several: भरती थीं.' },
      { say: 'A warning: घर looks the same in the singular and the plural. Only the verb and the describing word tell you. घर छोटा था is one; घर छोटे थे is several.' },
      { phrase: { text: 'गाँव छोटा था', say: 'gāṅv choṭā thā · gaa(n)v cho-taa thaa', means: 'The village was small' } },
      { phrase: { text: 'घर मिट्टी के थे', say: 'ghar miṭṭī ke the · ghur mit-tee keh theh', means: 'The houses were of clay' } },
      { speak: { text: 'औरतें कुएँ से पानी भरती थीं', say: 'auratēṅ kuēṅ se pānī bharatī thīṅ · aw-ra-teh(n) ku-eh(n) seh paa-nee bhur-tee thee(n)', means: 'The women used to fetch water from the well' } },
      {
        check: {
          ask: 'Which sentence says “The children used to play by the river”? (बच्चे are boys and girls together.)',
          replies: ['बच्चे नदी के पास खेलता था', 'बच्चे नदी के पास खेलते थे', 'बच्चे नदी के पास खेलती थी'],
          right: 1,
          why: 'Several children, and a mixed group takes the masculine plural: खेलते थे. Both pieces are plural. The other two are singular.',
        },
      },
      {
        say: 'The mistake people really make is fixing one piece and forgetting the other. The -ता piece and the था piece must say the same thing about the doer.',
        board: {
          title: 'Catch the two-piece mistake',
          lines: [
            'वह गाती थे ✗    गाती is f., थे is plural m.',
            'वह गाता थी ✗    गाता is m., थी is f.',
            'वह गाती थी ✓    She used to sing.',
            'वे गाते थे ✓    They (men) used to sing.',
          ],
        },
      },
      { say: 'You can ask it too. तुम बचपन में कहाँ रहते थे? To a woman: तुम कहाँ रहती थीं? Only the verb pieces change, and they change together.' },
      { phrase: { text: 'तुम बचपन में कहाँ रहते थे?', say: 'tum bachpan meṅ kahāṅ rahte the? · tum buch-pun meh(n) ka-haa(n) reh-teh theh', means: 'Where did you live as a child? (to a man)' } },
      { say: 'A habit has a negative too. नहीं goes before the verb pair, and nothing else changes: वह चाय नहीं पीती थी. She did not use to drink tea.' },
      { speak: { text: 'वह चाय नहीं पीती थी', say: 'vah chāy nahīṅ pītī thī · vuh chaay na-hee(n) pee-tee thee', means: 'She did not use to drink tea' } },
      { say: 'Speak with the time word first: हर शाम वे चौक पर बैठते थे. Time first, then who, then the verb pair at the very end, as speakers do.' },
      { say: 'The second trap is meaning: habit, or one event? Time words give it away. रोज़, अक्सर and हर शाम say habit. कल, उस दिन and एक बार say one event.' },
      {
        say: 'Habit gets the form you practiced today. One event gets the simple past from lessons two and three, drilled in the next two lessons.',
        board: {
          title: 'Habit or one time?',
          lines: [
            'रोज़ · अक्सर · हर शाम · कभी-कभी  → habit',
            '   वह हर शाम चाय पीती थी।',
            'कल · उस दिन · एक बार  → one event',
            '   उसने उस दिन चाय पी।',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is a habit in the past?',
          replies: ['वह कल सुबह दौड़ा', 'वह एक बार दौड़ा', 'वह हर सुबह दौड़ता था'],
          right: 2,
          why: 'हर सुबह means every morning, and दौड़ता था is the habit form. कल सुबह and एक बार each point to one event.',
        },
      },
      { say: 'Stories use contrast. Say how it was, then how it is. पहले, “earlier,” and अब, “now.” Even a small sentence can carry the whole change.' },
      { phrase: { text: 'पहले गाँव में बिजली नहीं थी', say: 'pahle gāṅv meṅ bijlī nahīṅ thī · peh-leh gaa(n)v meh(n) bij-lee na-hee(n) thee', means: 'Earlier there was no electricity in the village' } },
      { speak: { text: 'अब लोग बस से जाते हैं', say: 'ab log bas se jāte haiṅ · ub log bus seh jaa-teh hai(n)', means: 'Now people go by bus' } },
      {
        say: 'Your check, for every sentence you write. Three questions, ten seconds. Do them out loud until they run by themselves.',
        board: {
          title: 'The three-question check',
          lines: [
            '1. Who is it about? Male or female, one or several?',
            '2. Do the -ता piece and the था piece both match?',
            '3. Does the time word say habit or one time?',
            'If they disagree, change the verb or the time word.',
          ],
        },
      },
      {
        lab: {
          title: 'Sarla Aunty remembers her street',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty is telling you how her street was when she was small. Finish her sentences.',
          steps: [
            { do: 'Listen to her first line', see: 'Aunty rocks the swing: “हमारी गली छोटी थी, और हमारे घर में एक आँगन था.” (Our lane was small, and our house had a courtyard.)' },
            {
              do: 'Finish: “the shops were closed”',
              ask: 'Aunty says: “रविवार को दुकानें बंद ___.” (On Sundays the shops were closed.)',
              replies: ['थी', 'था', 'थीं'],
              right: 2,
              why: 'दुकानें is feminine and several, so थीं. थी would be one feminine thing.',
            },
            {
              do: 'Finish: “children walked to school”',
              ask: 'Aunty says: “बच्चे पैदल स्कूल ___.” (The children used to walk to school.)',
              replies: ['जाता था', 'जाते थे', 'जाती थी'],
              right: 1,
              why: 'बच्चे is several, so both pieces are plural masculine: जाते थे.',
            },
            {
              do: 'Finish: “the women sang”',
              ask: 'Aunty says: “औरतें हर शाम गीत ___.” (The women used to sing songs every evening.)',
              replies: ['गाते थे', 'गाती थीं', 'गाती थी'],
              right: 1,
              why: 'The verb follows the doer, औरतें, several women: गाती थीं. The songs have no say in a habit.',
            },
            { do: 'Ask about now', see: 'Aunty sighs and smiles: “अब गली बड़ी है, लेकिन गीत नहीं हैं.” (Now the lane is big, but there are no songs.)' },
          ],
          record: 'Write three then-and-now pairs about a place you know, in Hindi: पहले … था, अब … है.',
          after: 'Hear how the two times balance each other. That swing from था to है is a whole story in two lines.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): My grandmother used to live in a village.', accept: [...dv('मेरी दादी गाँव में रहती थीं', 'मेरी दादी गाँव में रहती थी', 'मेरी दादी जी गाँव में रहती थीं', 'मेरी दादी गाँव में रहा करती थीं', 'मेरी नानी गाँव में रहती थीं', 'मेरी नानी गाँव में रहती थी'), ...rom('meri|merii', 'dadi|daadi|nani|naani|dadi ji', GAON, 'mein|me|men', 'rehti|rahti', 'thin|thi|thee|theen')], hint: 'meri dadi gaon mein … thin' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Earlier there was no electricity in the village.', accept: [...dv('पहले गाँव में बिजली नहीं थी', 'गाँव में पहले बिजली नहीं थी'), ...rom('pehle|pahle', GAON, 'mein|me|men', 'bijli|bijlee', NAHI, 'thi|thee|thii'), ...rom(GAON, 'mein|me|men', 'pehle|pahle', 'bijli|bijlee', NAHI, 'thi|thee|thii')], hint: 'pehle gaon mein bijli …' } },
      { listen: { text: 'वह हर शाम चाय पीती थी', ask: 'What did you hear?', replies: ['She used to drink tea every evening', 'She drank tea yesterday evening', 'She will drink tea every evening'], right: 0, why: 'हर शाम is every evening, पीती is the habit, and थी makes it the past: she used to. One evening would be a simple past with ने.' } },
      { note: { prompt: 'Write four sentences in Hindi about how a grandparent’s or an old neighbor’s world was: two with था, थी or थे, two with a habit and था.', example: 'दादा जी का गाँव छोटा था। लोग खेत में काम करते थे। …' } },
      { pause: PAUSE },
    ],
    recap: [
      'A past habit has two pieces, the -ता piece and the था piece, and both agree with the doer: वह गाती थी, वे गाते थे, औरतें भरती थीं.',
      'The time word tells you the form: रोज़, अक्सर, हर शाम mean habit; कल, उस दिन, एक बार mean one event.',
      'घर and other nouns that do not change in the plural show it in the verb and the describing word: घर छोटे थे.',
      'Your check: who is it about, do both pieces match, is there a time word for habit?',
    ],
    words: [
      { term: 'दादी (dādī)', means: 'father’s mother (grandmother)', say: 'daa-dee' },
      { term: 'नानी (nānī)', means: 'mother’s mother (grandmother)', say: 'naa-nee' },
      { term: 'कुआँ (kuāṅ)', means: 'well', say: 'ku-aa(n)' },
      { term: 'मिट्टी (miṭṭī)', means: 'clay; soil', say: 'mit-tee' },
      { term: 'औरत (aurat)', means: 'woman', say: 'aw-rut' },
      { term: 'बिजली (bijlī)', means: 'electricity; lightning', say: 'bij-lee' },
      { term: 'गली (galī)', means: 'lane; small street', say: 'ga-lee' },
      { term: 'आँगन (āṅgan)', means: 'courtyard', say: 'aa(n)-gun' },
      { term: 'अक्सर (aksar)', means: 'often', say: 'uk-sur' },
      { term: 'कभी-कभी (kabhī-kabhī)', means: 'sometimes', say: 'kub-hee kub-hee' },
      { term: 'लोग (log)', means: 'people', say: 'log' },
      { term: 'पैदल (paidal)', means: 'on foot', say: 'pai-dul' },
    ],
    homework: {
      deed: 'Record an older person’s memory of a place, then retell it in Hindi',
      how: '1. Ask a grandparent, an older neighbor or a teacher, in any language: “What was your street or village like when you were young?” Write down five facts. 2. Turn each fact into one Hindi sentence with था, थी, थे or a habit and था. 3. Run the three-question check on each. 4. Read the five sentences aloud once and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hind201-6',
    title: 'Practice: going and coming, and who the verb follows',
    minutes: 13,
    goals: [
      'Choose गया, गई, गए or गईं (and आया, आई, आए, आईं) for one person, a group or a polite “you”',
      'Spot the common slips: ने with जाना, and matching the place instead of the person',
      'Tell a trip with how, with whom and when, in the right order',
    ],
    steps: [
      {
        say: 'Lesson two gave you गया and आया. Today you drill them until you choose without thinking. The case is a family on a Sunday outing.',
        board: {
          title: 'HIND 201 · Practice: went, came',
          lines: [
            'The case: a family splits up on Sunday',
            'The skill: one ending for each person',
            'The traps: ने, and the place',
            'The check: no object, so no ने',
          ],
        },
      },
      {
        say: 'On Sunday the family went in four directions. Say who went where, and let the verb follow whoever went.',
        board: {
          title: 'Four people, four verbs',
          lines: [
            'मैं बाज़ार गया।   I went to the market. (a man)',
            'बहन दोस्त के घर गई।   My sister went to a friend’s.',
            'पिता जी दफ़्तर गए।   Father went to the office.',
            'माँ और दादी मंदिर गईं।   Mother and Dadi went to the temple.',
          ],
        },
      },
      { say: 'Two things to notice. माँ और दादी are two women, so गईं. And पिता जी is one man, but with जी he is respected, so the verb is plural: गए.' },
      { phrase: { text: 'बहन दोस्त के घर गई', say: 'bahan dost ke ghar gaī · buh-hun dost keh ghur ga-ee', means: 'My sister went to a friend’s house' } },
      { phrase: { text: 'पिता जी दफ़्तर गए', say: 'pitā jī daftar gae · pi-taa jee duf-tur ga-eh', means: 'Father went to the office' } },
      { speak: { text: 'माँ और दादी मंदिर गईं', say: 'māṅ aur dādī mandir gaīṅ · maa(n) aur daa-dee mun-dir ga-ee(n)', means: 'Mother and Dadi went to the temple' } },
      {
        check: {
          ask: 'Which sentence says “My brother and sister went to the park”? (a mixed pair)',
          replies: ['मेरे भाई और बहन पार्क गई', 'मेरे भाई और बहन पार्क गए', 'मेरे भाई और बहन पार्क गया'],
          right: 1,
          why: 'A mixed group takes the masculine plural: गए. गई is one woman, and गया is one man.',
        },
      },
      {
        say: 'The first slip is ने. People who have just learned the ने rule put it everywhere. But going and coming have no object, so they never take ने.',
        board: {
          title: 'No object, no ने',
          lines: [
            'मैंने बाज़ार गया ✗',
            'मैं बाज़ार गया ✓   I went to the market.',
            'बाज़ार is a place, not a thing done.',
            'Also never ने: आना, बैठना, उठना, पहुँचना',
          ],
        },
      },
      { say: 'The second slip is matching the place. दिल्ली is feminine, but the verb does not care. A man says मैं दिल्ली गया: the verb follows the person.' },
      { phrase: { text: 'मैं दिल्ली गया', say: 'maiṅ dillī gayā · mai(n) dil-lee ga-yaa', means: 'I went to Delhi (a man)' } },
      { speak: { text: 'वह कल घर पहुँची', say: 'vah kal ghar pahuṅchī · vuh kul ghur pa-hu(n)-chee', means: 'She reached home yesterday' } },
      { say: 'Ask it the same way. तुम कहाँ गए? To a woman: तुम कहाँ गईं? And तुम कब आए? The question word stands before the verb, which matches the person.' },
      { say: 'To go to a person, use के पास: मैं दोस्त के पास गया. To go to a place there is no little word at all: मैं स्कूल गया.' },
      { speak: { text: 'मैं दोस्त के पास गई', say: 'maiṅ dost ke pās gaī · mai(n) dost keh paas ga-ee', means: 'I went to a friend (a woman)' } },
      { say: 'In a long sentence the verb comes last, so hold the person in your head until you get there. Then choose the ending that matches him, her or them.' },
      { say: 'Say the pairs aloud: मैं गया, मैं आया. Then the woman’s pair: मैं गई, मैं आई. Ten times each, until your mouth knows them without your head.' },
      { say: 'Now add a tail to the sentence: how, with whom, when. Use the order you hear in real speech: when, with whom, how, where, and the verb last.' },
      {
        say: 'And होना, “to be, to happen,” has its own past, the one you met with बारिश शुरू हुई. It follows the thing that happened: हुआ, हुई, हुए, हुईं.',
        board: {
          title: 'A trip, told in full',
          lines: [
            'रविवार को मैं दोस्तों के साथ ट्रेन से जयपुर गया।',
            'हम शाम को वापस आए।',
            'मीटिंग देर से शुरू हुई।   The meeting began late.',
            'रविवार Sunday · जयपुर Jaipur · वापस back',
          ],
        },
      },
      {
        check: {
          ask: 'A woman says: “Last night I reached home late.” Which sentence is hers? (कल रात means last night.)',
          replies: ['कल रात मैं घर देर से पहुँची', 'कल रात मैंने घर देर से पहुँचा', 'कल रात मैं घर देर से पहुँचा'],
          right: 0,
          why: 'She is one woman and पहुँचना takes no ने: पहुँची. The second wrongly adds ने, and the third is a man’s verb.',
        },
      },
      { phrase: { text: 'हम शाम को वापस आए', say: 'ham shām ko vāpas āe · hum shaam ko vaa-pus aa-eh', means: 'We came back in the evening' } },
      { say: 'Your check for these verbs: who went, one or several, a man or a woman? There is no object, so there is no ने. That is all there is.' },
      { translate: { ask: 'Write in Hindi (romanization is fine): My sister went to a friend’s house by bus.', accept: [...dv('मेरी बहन बस से दोस्त के घर गई', 'बहन बस से दोस्त के घर गई', 'मेरी बहन दोस्त के घर बस से गई'), ...rom('meri|merii', 'behen|bahan|bahen', 'bus', 'se', 'dost|doost', 'ke', 'ghar', GAYI), ...rom('meri|merii', 'behen|bahan|bahen', 'dost|doost', 'ke', 'ghar', 'bus', 'se', GAYI)], hint: 'meri behen bus se …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): We came back in the evening.', accept: [...dv('हम शाम को वापस आए', 'हम शाम को वापस आईं', 'हम शाम को लौटे', 'हम शाम को लौटीं', 'शाम को हम वापस आए'), ...rom('hum|ham', 'shaam|sham', 'ko', 'wapas|vapas', AAYE), ...rom('hum|ham', 'shaam|sham', 'ko', 'wapas|vapas', 'aayi|aai|aayeen'), ...rom('hum|ham', 'shaam|sham', 'ko', 'laute')], hint: 'hum shaam ko wapas …' } },
      { listen: { text: 'वे कल दिल्ली से आईं', ask: 'Who came, and from where?', replies: ['Several women came from Delhi', 'Several men came from Delhi', 'Several women went to Delhi'], right: 0, why: 'आईं is several females, and से is “from.” Several men would be आए, and “went to” would be गईं.' } },
      { explain: { ask: 'In your own words: why do जाना and आना never take ने, and what does their verb follow?', look: ['ne', 'object', 'doer', 'agree'], model: 'They have no object, nothing that is done to a thing, so there is nothing for the verb to match. The verb follows the person who goes or comes: गया, गई, गए, गईं.' } },
      { pause: PAUSE },
    ],
    recap: [
      'जाना and आना follow whoever goes or comes: गया, गई, गए, गईं and आया, आई, आए, आईं. A mixed group takes the masculine plural.',
      'No object means no ने: मैं बाज़ार गया, never मैंने बाज़ार गया. The place does not change the verb.',
      'Respected people take the plural verb: पिता जी दफ़्तर गए, माँ मंदिर गईं.',
      'होना has its own past, हुआ, हुई, हुए, हुईं, and it follows what happened: मीटिंग देर से शुरू हुई.',
    ],
    words: [
      { term: 'रविवार (ravivār)', means: 'Sunday', say: 'ru-vi-vaar' },
      { term: 'मंदिर (mandir)', means: 'temple', say: 'mun-dir' },
      { term: 'दफ़्तर (daftar)', means: 'office', say: 'duf-tur' },
      { term: 'वापस (vāpas)', means: 'back', say: 'vaa-pus' },
      { term: 'शाम (shām)', means: 'evening', say: 'shaam' },
      { term: 'सुबह (subah)', means: 'morning', say: 'su-bah' },
      { term: 'रात (rāt)', means: 'night', say: 'raat' },
      { term: 'हुआ (huā)', means: 'happened; became (m.)', say: 'hu-aa' },
      { term: 'हुई (huī)', means: 'happened; became (f.)', say: 'hu-ee' },
      { term: 'मीटिंग (mīṭiṅg)', means: 'meeting', say: 'mee-ting' },
      { term: 'जयपुर (jayapur)', means: 'Jaipur, a city in Rajasthan', say: 'jai-pur' },
    ],
    homework: {
      deed: 'Write and say a six-sentence trip story in Hindi',
      how: '1. Choose a real trip from the last month, however small (a walk to a shop counts). 2. Write six Hindi sentences: who went (गया, गई, गए), by what (से), with whom (के साथ), when you arrived (पहुँचा), when you came back (आया or लौटा). 3. Check each verb: no object, no ने. 4. Read it aloud and record it on your phone as proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hind201-7',
    title: 'Practice: ने, finding the thing, at a family dinner',
    minutes: 14,
    goals: [
      'Run the four-step ने routine: doer, thing, gender and number, ending',
      'Get the verb right for masculine and feminine things, one or several',
      'Spot the slips: matching the doer, forgetting ने, and ने with जाना',
    ],
    steps: [
      {
        say: 'This is the lesson where ने becomes a habit. We will use one setting, a family dinner, and run the same routine again and again.',
        board: {
          title: 'HIND 201 · Practice: ने',
          lines: [
            'The case: who cooked, who ate what',
            'The skill: find the thing, match the thing',
            'The traps: the doer, ने left out, gender',
            'The check: the four-step routine',
          ],
        },
      },
      {
        say: 'Dinner at a friend’s house. Each person did something to something. Read it slowly, and find the thing in each sentence.',
        board: {
          title: 'Who did what',
          lines: [
            'मैंने दाल खाई।   I ate dal. (दाल f.)',
            'भाई ने चावल खाया।   My brother ate rice. (m.)',
            'माँ ने रोटियाँ बनाईं।   Mother made rotis. (f. pl.)',
            'दीदी ने सब्ज़ी बनाई।   Didi cooked the vegetables.',
          ],
        },
      },
      {
        say: 'Here is the routine. Four steps, ten seconds, and you can run it in your head. Do each step every time until it runs by itself.',
        board: {
          title: 'The four-step routine',
          lines: [
            '1. Doer + ने   (भाई ने)',
            '2. The thing   (चावल)',
            '3. Gender, number of the thing   (m., one)',
            '4. Ending to match   (खाया)',
          ],
        },
      },
      { phrase: { text: 'भाई ने चावल खाया', say: 'bhāī ne chāval khāyā · bhaa-ee neh chaa-wul khaa-yaa', means: 'My brother ate rice' } },
      { phrase: { text: 'माँ ने रोटियाँ बनाईं', say: 'māṅ ne roṭiyāṅ banāīṅ · maa(n) neh ro-ti-yaa(n) ba-naa-ee(n)', means: 'Mother made rotis' } },
      {
        check: {
          ask: 'Which sentence says “My sister cooked the vegetables”? (सब्ज़ी is feminine.)',
          replies: ['दीदी ने सब्ज़ी बनाया', 'दीदी सब्ज़ी बनाई', 'दीदी ने सब्ज़ी बनाई'],
          right: 2,
          why: 'Cooking is a verb of doing, so ने. And सब्ज़ी is feminine and one: बनाई. Without ने the sentence is ungrammatical, and बनाया matches a masculine thing.',
        },
      },
      {
        say: 'The slips are always the same three: matching the doer, leaving ने out, or adding ने to going. Learn to hear each one in your own speech.',
        board: {
          title: 'Three slips',
          lines: [
            'मैंने दाल खाया ✗   the verb matched the doer',
            'मैं दाल खाई ✗   ने left out',
            'मैंने बाज़ार गया ✗   no object, no ने',
            'मैंने दाल खाई ✓',
          ],
        },
      },
      { say: 'Look again at the dinner. The doer can be any noun: भाई ने, माँ ने, दीदी ने. After a noun, ने stands alone. After a pronoun it joins: मैंने, उसने.' },
      { say: 'Several doers bend before ने. बच्चे, the children, becomes बच्चों: बच्चों ने दूध पिया. You will see that bend often in stories.' },
      { phrase: { text: 'बच्चों ने दूध पिया', say: 'bachchoṅ ne dūdh piyā · buch-cho(n) neh doodh pi-yaa', means: 'The children drank milk' } },
      { say: 'Say the thing and verb together, as pairs: दाल खाई, चावल खाया, रोटियाँ खाईं. After a few rounds the right pairs sound right and the wrong ones jar.' },
      { say: 'To say you did not, put नहीं before the verb, and the verb keeps the same ending: मैंने दाल नहीं खाई. उसने पानी नहीं पिया.' },
      { speak: { text: 'मैंने दाल नहीं खाई', say: 'maiṅne dāl nahīṅ khāī · mai(n)-neh daal na-hee(n) khaa-ee', means: 'I did not eat dal' } },
      { say: 'A question with क्या takes the plain masculine ending: तुमने क्या खाया? But तुमने कितनी रोटियाँ खाईं? matches रोटियाँ, a feminine plural.' },
      { say: 'Gender is the hard part, because you must know it for each noun. Learn every noun with its gender. A rule of thumb helps, but not always.' },
      {
        say: 'Words in -ā are mostly masculine, words in -ī mostly feminine. But पानी, दही and घी end in ī and are masculine. Learn those three now.',
        board: {
          title: 'Learn the gender with the word',
          lines: [
            'पानी m. → उसने पानी पिया।',
            'दही m. → मैंने दही खाया।',
            'चाय f. → मैंने चाय पी।',
            'दाल f. → उसने दाल खाई।',
          ],
        },
      },
      { speak: { text: 'मैंने दही खाया', say: 'maiṅne dahī khāyā · mai(n)-neh da-hee khaa-yaa', means: 'I ate yogurt' } },
      { speak: { text: 'उसने पानी पिया', say: 'usne pānī piyā · us-neh paa-nee pi-yaa', means: 'He or she drank water' } },
      { say: 'Several things take the plural ending. The thing changes the verb, not the number of eaters. उसने दो केले खाए. उन्होंने दो किताबें खरीदीं.' },
      { phrase: { text: 'उन्होंने दो किताबें खरीदीं', say: 'unhoṅne do kitābeṅ kharīdīṅ · un-ho(n)-neh doh ki-taa-beh(n) kha-ree-dee(n)', means: 'They bought two books' } },
      {
        check: {
          ask: 'Which sentence says “I saw Mother at the station”? (को is on माँ.)',
          replies: ['मैंने स्टेशन पर माँ को देखी', 'मैंने स्टेशन पर माँ को देखा', 'मैंने स्टेशन पर माँ को देखीं'],
          right: 1,
          why: 'With को the verb cannot match the object, so it stays masculine singular: देखा. Mother being a woman changes nothing.',
        },
      },
      {
        lab: {
          title: 'Give and take at the table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a book, a phone, a letter and some coins. We lend and take, and you choose the verb.',
          steps: [
            { do: 'Look at the table', see: 'On the table: a book (किताब, f.), a phone (फ़ोन, m.), a letter (चिट्ठी, f.), and a handful of coins (पैसे, m. plural). Professor Awasthi says: “एक चीज़ लीजिए.” (Take one thing.)' },
            {
              do: 'Take the book',
              ask: 'You took the book. मैंने किताब ___।',
              replies: ['लिया', 'ली', 'लिए'],
              right: 1,
              why: 'किताब is feminine and one, so ली. लिया would be a masculine thing, and लिए several of them.',
            },
            {
              do: 'Hand over the phone',
              ask: 'You gave the phone to the professor. मैंने फ़ोन ___।',
              replies: ['दिया', 'दी', 'दिए'],
              right: 0,
              why: 'फ़ोन is masculine and one, so दिया. Giving is irregular: दिया, दी, दिए, दीं.',
            },
            {
              do: 'Pick up the coins',
              ask: 'You took the coins. मैंने पैसे ___।',
              replies: ['लिया', 'ली', 'लिए'],
              right: 2,
              why: 'पैसे is masculine and plural, so लिए. They are several things, so you need the plural ending.',
            },
            {
              do: 'Hear the question',
              ask: 'The professor asks: “तुमने मुझे चिट्ठी दी?” Why दी?',
              replies: ['चिट्ठी is feminine and one', 'Because you are a woman', 'Because he is a man'],
              right: 0,
              why: 'The verb looks at the thing. चिट्ठी is feminine and one, so दी, whoever you are.',
            },
          ],
          record: 'In Hindi, write three things you took or gave today, each with मैंने, and name each thing’s gender.',
          after: 'Good. Notice that you never once asked whether you were a man or a woman. The thing decided every time.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): My mother cooked the food. (खाना is masculine.)', accept: [...dv('माँ ने खाना बनाया', 'मेरी माँ ने खाना बनाया', 'मम्मी ने खाना बनाया'), ...rom('meri|merii|', 'maa|ma|mummy|mama', 'ne|nay', KHANA, 'banaya|banaaya|banayaa')].filter(Boolean), hint: 'maa ne khana …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): We bought two books.', accept: [...dv('हमने दो किताबें खरीदीं', 'हमने दो किताबें ख़रीदीं', 'हमने दो किताब खरीदीं'), ...rom(HUMNE, 'do', 'kitabein|kitaben|kitaabein|kitaaben', 'kharidin|khareedin|khareedeen|kharidiin')], hint: 'humne do kitabein …' } },
      { listen: { text: 'उसने दो केले खाए', ask: 'What did you hear?', replies: ['He or she will eat two bananas', 'He or she bought two bananas', 'He or she ate two bananas'], right: 2, why: 'ने with खाए is the simple past of eating, and केले is masculine plural. खाए is the plural ending, so “ate two bananas.”' } },
      { note: { prompt: 'Write six sentences in Hindi about what you ate, drank, bought or did today. After each, write the thing and its gender.', example: 'मैंने दाल खाई (दाल f.)। मैंने पानी पिया (पानी m.)। …' } },
      { pause: PAUSE },
    ],
    recap: [
      'Four steps for ने: doer plus ने, find the thing, its gender and number, then the matching ending.',
      'The three slips: the verb matching the doer, ने left out, and ने with जाना or आना.',
      'Learn the gender with the noun: पानी, दही and घी are masculine though they end in ī; चाय and दाल are feminine.',
      'With को the verb stays masculine singular; irregular verbs: पिया, किया, लिया, दिया and their feminine and plural forms.',
    ],
    words: [
      { term: 'दाल (dāl)', means: 'lentils, dal (f.)', say: 'daal' },
      { term: 'चावल (chāval)', means: 'rice (m.)', say: 'chaa-wul' },
      { term: 'सब्ज़ी (sabzī)', means: 'vegetable; a vegetable dish (f.)', say: 'sub-zee' },
      { term: 'दही (dahī)', means: 'yogurt (m.)', say: 'da-hee' },
      { term: 'केला (kelā)', means: 'banana (m.)', say: 'keh-laa' },
      { term: 'किताब (kitāb)', means: 'book (f.)', say: 'ki-taab' },
      { term: 'चिट्ठी (chiṭṭhī)', means: 'letter (f.)', say: 'chit-thee' },
      { term: 'पैसे (paise)', means: 'money; coins (m. pl.)', say: 'pai-seh' },
      { term: 'खरीदना (kharīdnā)', means: 'to buy', say: 'kha-reed-naa' },
      { term: 'बनाना (banānā)', means: 'to make; to cook', say: 'ba-naa-naa' },
      { term: 'दीदी (dīdī)', means: 'elder sister', say: 'dee-dee' },
    ],
    homework: {
      deed: 'Write a ने log of one meal and one errand, with each thing’s gender',
      how: '1. After your next meal, write six Hindi sentences about what you and others ate, drank or cooked, each with ने. 2. Do the same for one errand: bought, gave, took, called. 3. Next to each sentence write the thing, its gender and its number. 4. Look up any gender you are unsure of in a dictionary and fix your sentence. Keep the page.',
      link: 'https://www.shabdkosh.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hind201-8',
    title: 'Practice: a whole story, and the swap test',
    minutes: 14,
    goals: [
      'Tell a seven-sentence story that uses था, a habit, going, ने, order words and a reason',
      'Audit your own verbs one by one: who does the verb follow?',
      'Use the swap test to catch mistakes before anyone else does',
    ],
    steps: [
      {
        say: 'Now everything together. A real story uses all of it at once, so today you build one and then audit it, verb by verb.',
        board: {
          title: 'HIND 201 · Practice: a whole story',
          lines: [
            'The case: the day the auto broke down',
            'The skill: every tool in one story',
            'The check: the verb audit',
            'The second check: the swap test',
          ],
        },
      },
      {
        say: 'Here is the story, in two halves. Read it as a speaker would tell it. The scene first, then the events, in order.',
        board: {
          title: 'The day the auto stopped (1)',
          lines: [
            'पिछले हफ़्ते मैं नानी के घर गया।',
            'बारिश हो रही थी, इसलिए मैंने ऑटो लिया।',
            'रास्ते में ऑटो रुका।',
            'पिछले हफ़्ते last week · रास्ता road, way',
          ],
        },
      },
      {
        say: 'And the second half. फिर, उसके बाद, आख़िर में are the signposts. They tell the listener where he is in the story.',
        board: {
          title: 'The day the auto stopped (2)',
          lines: [
            'फिर मैं पैदल चला।',
            'उसके बाद नानी ने फ़ोन किया।',
            'आख़िर में मैं देर से पहुँचा।',
            'नानी ने चाय बनाई और मैंने दो समोसे खाए।',
          ],
        },
      },
      { phrase: { text: 'रास्ते में ऑटो रुका', say: 'rāste meṅ oṭo rukā · raas-teh meh(n) o-to ru-kaa', means: 'On the way the auto stopped' } },
      { speak: { text: 'फिर मैं पैदल चला', say: 'phir maiṅ paidal chalā · fir mai(n) pai-dul cha-laa', means: 'Then I walked' } },
      {
        say: 'First check: the verb audit. Take each verb and ask three things. Is there an object? If yes, ने. Whom does the verb follow? What is its ending?',
        board: {
          title: 'The verb audit',
          lines: [
            'गया — no object — follows मैं',
            'हो रही थी — was doing — follows बारिश',
            'लिया — ऑटो m. — मैंने, so the verb follows the thing',
            'रुका — no object — follows ऑटो',
            'चला, पहुँचा — no object — follow मैं',
          ],
        },
      },
      { say: 'Notice how the story is built: a line of scene, one of reason, then the events in a row. That order works for almost any story you tell in Hindi.' },
      { say: 'The signposts, फिर, उसके बाद and आख़िर में, each stand before the doer: फिर मैं पैदल चला. That is where speakers put them.' },
      { phrase: { text: 'बारिश थी, इसलिए मैंने ऑटो लिया', say: 'bāriś thī, isliye maiṅne oṭo liyā · baa-rish thee, is-li-yeh mai(n)-neh o-to li-yaa', means: 'There was rain, so I took an auto' } },
      { phrase: { text: 'नानी ने चाय बनाई', say: 'nānī ne chāy banāī · naa-nee neh chaay ba-naa-ee', means: 'Nani made tea' } },
      { say: 'The second check is my favorite. The swap test. Imagine a woman telling the same story. Which verbs would change?' },
      {
        say: 'Only the ones that follow the speaker. गया becomes गई, चला becomes चली, पहुँचा becomes पहुँची. But मैंने ऑटो लिया stays exactly the same.',
        board: {
          title: 'The swap test',
          lines: [
            'A man:   मैं गया · मैं चला · मैं पहुँचा',
            'A woman: मैं गई · मैं चली · मैं पहुँची',
            'ने verbs do not change with the speaker:',
            'मैंने ऑटो लिया.  मैंने दो समोसे खाए.',
          ],
        },
      },
      { say: 'If a ने verb changes when you swap the speaker, you matched the doer by mistake. If a going verb stays put, you matched the thing, or used ने.' },
      {
        check: {
          ask: 'A woman retells the story. Which sentence stays EXACTLY as a man would say it?',
          replies: ['मैं नानी के घर गई', 'मैंने ऑटो लिया', 'मैं देर से पहुँची'],
          right: 1,
          why: 'ने verbs follow the thing, not the speaker, so मैंने ऑटो लिया is the same for a man or a woman. The other two are going verbs and change.',
        },
      },
      {
        check: {
          ask: 'Which word fits? मैं नहीं आया ___ मैं बीमार था।',
          replies: ['इसलिए', 'फिर', 'क्योंकि'],
          right: 2,
          why: 'The reason comes after क्योंकि: I did not come because I was ill. इसलिए belongs at the front of the result, and फिर means “then.”',
        },
      },
      { phrase: { text: 'उसके बाद नानी ने फ़ोन किया', say: 'uske bād nānī ne fon kiyā · us-keh baad naa-nee neh fon ki-yaa', means: 'After that Nani phoned' } },
      { say: 'One more tool: read the story aloud. If you stumble, something is off, usually a gender or a verb that does not match. Fix it, then read again.' },
      { speak: { text: 'मैंने दो समोसे खाए', say: 'maiṅne do samose khāe · mai(n)-neh doh su-moh-seh khaa-eh', means: 'I ate two samosas' } },
      { say: 'Be kind to yourself. A story of seven sentences with one wrong ending is still a good story. The audit exists so that you find the slip first.' },
      { say: 'Next you leave practice behind. In unit three you use these same tools the way people use them at work: in a message, a log and an interview.' },
      { speak: { text: 'आख़िर में मैं देर से पहुँचा', say: 'ākhir meṅ maiṅ der se pahuṅchā · aa-khir meh(n) mai(n) dehr seh pa-hu(n)-chaa', means: 'In the end I arrived late' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): First I went to the market, then I came home.', accept: [...dv('पहले मैं बाज़ार गया, फिर मैं घर आया', 'पहले मैं बाज़ार गई, फिर मैं घर आई', 'पहले मैं बाज़ार गया फिर घर आया', 'पहले मैं बाज़ार गई फिर घर आई'), ...rom('pehle|pahle', MAIN, 'bazaar|bazar|baazar', GAYA, FIR, MAIN, 'ghar', AAYA), ...rom('pehle|pahle', MAIN, 'bazaar|bazar|baazar', GAYI, FIR, MAIN, 'ghar', AAYI)], hint: 'pehle main bazaar … phir …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I did not go because it was raining.', accept: [...dv('मैं नहीं गया क्योंकि बारिश हो रही थी', 'मैं नहीं गई क्योंकि बारिश हो रही थी', 'बारिश हो रही थी इसलिए मैं नहीं गया', 'बारिश हो रही थी इसलिए मैं नहीं गई'), ...rom(MAIN, NAHI, GAYA, 'kyunki|kyonki|kyoki', 'barish|baarish', 'ho', 'rahi', 'thi|thee'), ...rom(MAIN, NAHI, GAYI, 'kyunki|kyonki|kyoki', 'barish|baarish', 'ho', 'rahi', 'thi|thee')], hint: 'main nahin gaya kyunki …' } },
      { listen: { text: 'फिर मैं पैदल चली', ask: 'What did you hear?', replies: ['Then I, a woman, walked', 'Then I, a man, walked', 'Then she will walk'], right: 0, why: 'चली is the feminine of चला, and the speaker is “I”: a woman. A man says चला, and the future would be चलूँगी.' } },
      { explain: { ask: 'In your own words: what is the swap test, and what does it tell you about a verb?', look: ['swap', 'woman', 'man', 'follows', 'ne'], model: 'Say the sentence as the other gender. A verb that follows the speaker changes (गया to गई). A ने verb does not, because it follows the thing. If a verb behaves the wrong way, I matched the wrong word.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A good story sets the scene, then moves on with signposts: पहले, फिर, उसके बाद, आख़िर में, and gives reasons with क्योंकि or इसलिए.',
      'The verb audit: is there an object, whom does the verb follow, and what is its ending?',
      'The swap test: say it as the other gender. Going verbs and था change; ने verbs do not.',
      'Read aloud. A stumble usually means a gender or an ending that does not match.',
    ],
    words: [
      { term: 'ऑटो (ōṭō)', means: 'auto-rickshaw (m.)', say: 'o-to' },
      { term: 'रास्ता (rāstā)', means: 'road; way (m.)', say: 'raas-taa' },
      { term: 'पिछले हफ़्ते (pichhle hafte)', means: 'last week', say: 'pich-leh huf-teh' },
      { term: 'चलना (chalnā)', means: 'to walk; to move; to go', say: 'chul-naa' },
      { term: 'रुकना (ruknā)', means: 'to stop', say: 'ruk-naa' },
      { term: 'कहानी (kahānī)', means: 'story (f.)', say: 'ka-haa-nee' },
      { term: 'आख़िर में (ākhir meṅ)', means: 'in the end', say: 'aa-khir meh(n)' },
      { term: 'ख़राब (kharāb)', means: 'bad; broken', say: 'kha-raab' },
      { term: 'सुनाना (sunānā)', means: 'to tell; to narrate', say: 'su-naa-naa' },
      { term: 'फ़ोन करना (fon karnā)', means: 'to phone', say: 'fon kur-naa' },
    ],
    homework: {
      deed: 'Write an eight-sentence Hindi story of a real mishap and audit it',
      how: '1. Think of a real small mishap: a late bus, a spill, a lost key. 2. Write eight Hindi sentences: the scene with था or रहा था, then events with फिर, उसके बाद, आख़िर में, and one reason with क्योंकि. 3. On paper, list each verb and mark it: follows me, follows the thing, or default. 4. Run the swap test on it. 5. Read it aloud once and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hind201-9',
    title: 'On the job: telling a customer what happened to an order',
    minutes: 14,
    goals: [
      'Read a customer’s message for what happened, to what, and when',
      'Write a ticket note and a reply in the past tense: honest, polite, in order',
      'Keep to the standards of the desk: no false promises, privacy and safety first',
    ],
    steps: [
      {
        say: 'Unit three is about work. People who answer customers in Hindi, in shops, call centers and chat windows, use the past you have just drilled.',
        board: {
          title: 'HIND 201 · On the job: the desk',
          lines: [
            'The case: a customer’s package is late',
            'The tools: order number, tracking page, ticket',
            'The standards: polite, true, safe',
            'The result: a short honest reply',
          ],
        },
      },
      { say: 'You are on the desk of a small online shop. A customer writes. Your first job is not to answer. It is to read: what happened, to what, and when.' },
      { say: 'Customers often write fast, and a little upset. Do not read the upset first. Read the verbs, and the facts will be there.' },

      {
        say: 'Here is her message. Three short sentences, and every one of them is a verb you know.',
        board: {
          title: 'The customer’s message',
          lines: [
            'मेरा पैकेट कल नहीं पहुँचा।',
            'मैंने रविवार को ऑर्डर किया।',
            'किसी ने फ़ोन नहीं किया।',
            'पैकेट packet · ऑर्डर order · रविवार Sunday',
          ],
        },
      },
      { phrase: { text: 'मेरा पैकेट कल नहीं पहुँचा', say: 'merā paiket kal nahīṅ pahuṅchā · meh-raa pai-ket kul na-hee(n) pa-hu(n)-chaa', means: 'My package did not arrive yesterday' } },
      { say: 'Read the verbs like a detective. पहुँचा follows पैकेट and has no ने. ऑर्डर किया has ने, and it follows ऑर्डर. Facts first, then feelings.' },
      { speak: { text: 'मैंने रविवार को ऑर्डर किया', say: 'maiṅne ravivār ko ārḍar kiyā · mai(n)-neh ru-vi-vaar ko or-dur ki-yaa', means: 'I placed the order on Sunday' } },
      {
        say: 'Your tools: the order number, the courier’s tracking page, and a ticket, a record in a helpdesk program such as Freshdesk or Zendesk.',
        board: {
          title: 'A ticket note',
          lines: [
            'रविवार: ग्राहक ने ऑर्डर किया।',
            'सोमवार: हमने पैकेट भेजा।',
            'मंगलवार: पैकेट शहर पहुँचा।',
            'बुधवार: ग्राहक ने फ़ोन किया।',
            'ग्राहक customer',
          ],
        },
      },
      { say: 'Ticket notes are short, in the past, in order, facts only. Anyone who opens the ticket next week should get it in ten seconds.' },
      { say: 'A good ticket also lets the next agent pick up the case without asking the customer everything again. That is the kindest thing a desk can do.' },

      { phrase: { text: 'हमने सोमवार को पैकेट भेजा', say: 'hamne somvār ko paiket bhejā · hum-neh som-vaar ko pai-ket bheh-jaa', means: 'We sent the package on Monday' } },
      { phrase: { text: 'पैकेट शहर पहुँचा', say: 'paiket shahar pahuṅchā · pai-ket sha-hur pa-hu(n)-chaa', means: 'The package reached the city' } },
      {
        check: {
          ask: 'Which ticket line says “On Monday we sent the package”? (पैकेट is masculine.)',
          replies: ['सोमवार को हमने पैकेट भेजा', 'सोमवार को हमने पैकेट भेजी', 'सोमवार को हम पैकेट भेजा'],
          right: 0,
          why: 'Sending is a verb of doing: हमने, and the verb matches पैकेट, masculine and one: भेजा. भेजी is feminine, and without ने the sentence is ungrammatical.',
        },
      },
      { say: 'The first standard is respect. Say आप, and use the polite plural. And begin with माफ़ कीजिए, “please excuse us,” when the shop is at fault.' },
      { speak: { text: 'माफ़ कीजिए, पैकेट देर से पहुँचा', say: 'māf kījiye, paiket der se pahuṅchā · maaf kee-ji-yeh, pai-ket dehr seh pa-hu(n)-chaa', means: 'Sorry, the package arrived late' } },
      { say: 'The second standard is truth. “We sent it Monday” is true; “it will be there tomorrow” is a promise you cannot keep.' },
      { phrase: { text: 'हमने कूरियर वाले को फ़ोन किया', say: 'hamne kūriyar vāle ko fon kiyā · hum-neh koo-ri-yur vaa-leh ko fon ki-yaa', means: 'We phoned the courier' } },
      {
        say: 'A good reply has four parts: sorry, what you did, what happened, what you found out. Here is one, all in the past.',
        board: {
          title: 'A reply that is honest',
          lines: [
            'नमस्ते जी, माफ़ कीजिए।',
            'हमने आपका ऑर्डर सोमवार को भेजा।',
            'हमने कूरियर वाले को फ़ोन किया।',
            'उसने बताया कि बारिश से देर हुई।',
          ],
        },
      },
      { speak: { text: 'उसने बताया कि बारिश से देर हुई', say: 'usne batāyā ki bāriś se der huī · us-neh ba-taa-yaa ki baa-rish seh dehr hu-ee', means: 'He or she said the delay was because of rain' } },
      {
        check: {
          ask: 'A package is late. Which reply is honest and polite?',
          replies: ['“It will definitely arrive tomorrow, I promise.”', '“Sorry. We sent it Monday and we are checking with the courier.”', '“You probably gave the wrong address.”'],
          right: 1,
          why: 'It says sorry, says what you did and what you are doing. The first promises what you cannot know. The third blames the customer with no proof.',
        },
      },
      { say: 'The third standard is safety. A support desk never asks for a password, card PIN or payment OTP. Never give one customer’s address to another.' },
      {
        lab: {
          title: 'A pretend desk: write the ticket',
          at: 0,
          intro: 'Come to the demonstration table. I have set up a pretend desk and a customer’s slip. Write the ticket the way a professional does.',
          steps: [
            { do: 'Read the slip', see: 'Customer: Meena. She ordered a steel bottle (बोतल, f.) on Sunday. The bottle reached the city on Tuesday. Today is Thursday and she has phoned twice. Her note: “I am not angry, I just want to know.”' },
            {
              do: 'Write line one',
              ask: 'Which is the right first line? (मँगाना means to order, to have sent.)',
              replies: ['मीना ने रविवार को बोतल मँगाई।', 'मीना ने रविवार को बोतल मँगाया।', 'मीना रविवार को बोतल मँगाई।'],
              right: 0,
              why: 'A verb of doing, so ने, and the verb matches बोतल, feminine and one: मँगाई. मँगाया would be a masculine thing, and without ने the verb would follow Meena.',
            },
            {
              do: 'Write line two',
              ask: 'The bottle reached the city on Tuesday. Which line?',
              replies: ['बोतल मंगलवार को शहर पहुँचा।', 'बोतल मंगलवार को शहर पहुँची।', 'बोतल ने मंगलवार को शहर पहुँची।'],
              right: 1,
              why: 'पहुँचना takes no ने and follows the one who arrives: बोतल, feminine, so पहुँची. पहुँचा would match a masculine thing.',
            },
            {
              do: 'Write line three',
              ask: 'Meena phoned twice. मीना ने दो बार फ़ोन ___।',
              replies: ['किया', 'की', 'किए'],
              right: 0,
              why: 'फ़ोन is masculine and one, and “twice” does not change the verb: किया.',
            },
            {
              do: 'Check what belongs',
              ask: 'Which would you NOT put in a ticket?',
              replies: ['She phoned twice.', 'She is probably lying about the date.', 'The bottle reached the city on Tuesday.'],
              right: 1,
              why: 'A ticket holds facts that anyone can check. A guess about what someone is really thinking does not belong.',
            },
          ],
          record: 'Write your own five-line ticket in Hindi for something that really went late for you: a parcel, a bus, an answer.',
          after: 'That is a ticket. It looks small, but a customer who is told the truth, in order, stays a customer.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): We sent the package on Monday.', accept: [...dv('हमने सोमवार को पैकेट भेजा', 'हमने पैकेट सोमवार को भेजा', 'सोमवार को हमने पैकेट भेजा', 'हमने सोमवार को आपका पैकेट भेजा', 'हमने सोमवार को पार्सल भेजा'), ...rom(HUMNE, 'somvar|somwar|sombar', 'ko', 'packet|paiket|parcel|pocket', 'bheja|bhejaa'), ...rom(HUMNE, 'packet|paiket|parcel|pocket', 'somvar|somwar|sombar', 'ko', 'bheja|bhejaa'), ...rom('somvar|somwar|sombar', 'ko', HUMNE, 'packet|paiket|parcel|pocket', 'bheja|bhejaa')], hint: 'humne somvar ko packet …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Sorry, the package arrived late.', accept: [...dv('माफ़ कीजिए, पैकेट देर से पहुँचा', 'माफ़ कीजिए पैकेट देर से पहुँचा', 'पैकेट देर से पहुँचा, माफ़ कीजिए', 'माफ़ कीजिए, पैकेट देर से आया'), ...rom('maaf|maf', 'kijiye|kijiyen|keejiye|kijie', 'packet|paiket|pocket', 'der|dair', 'se', 'pahuncha|pahucha|pahunchaa'), ...rom('packet|paiket|pocket', 'der|dair', 'se', 'pahuncha|pahucha|pahunchaa', 'maaf|maf', 'kijiye|kijiyen|keejiye|kijie')], hint: 'maaf kijiye, packet der se …' } },
      { listen: { text: 'उसने कूरियर वाले को फ़ोन किया', ask: 'What did you hear?', replies: ['The courier man phoned him or her', 'He or she sent the package by courier', 'He or she phoned the courier man'], right: 2, why: 'को marks the man who was called, and फ़ोन किया is “phoned.” The verb किया matches फ़ोन, which is masculine, and को only marks the man who was called.' } },
      { note: { prompt: 'Write a four-line ticket note in Hindi about one real late thing in your week: who did what, and when, in order, facts only.', example: 'रविवार को मैंने किताब मँगाई। मंगलवार को किताब शहर पहुँची। …' } },
      { pause: PAUSE },
    ],
    recap: [
      'A customer message is read for what happened, to what, and when; the verbs tell you: पहुँचा follows the package, ऑर्डर किया follows the order.',
      'Ticket notes are short, in the past, in order, facts only: ग्राहक ने ऑर्डर किया, हमने पैकेट भेजा, पैकेट शहर पहुँचा.',
      'An honest reply says sorry, what you did and what you found out. It makes no promise you cannot keep: माफ़ कीजिए, हमने कूरियर वाले को फ़ोन किया.',
      'Safety standard: never ask for a password, an OTP or a card PIN, and never share one customer’s details with another.',
    ],
    words: [
      { term: 'पैकेट (paiket)', means: 'package; packet (m.)', say: 'pai-ket' },
      { term: 'ऑर्डर (ārḍar)', means: 'order (m.)', say: 'or-dur' },
      { term: 'ग्राहक (grāhak)', means: 'customer (m.)', say: 'graa-huk' },
      { term: 'कूरियर (kūriyar)', means: 'courier (m.)', say: 'koo-ri-yur' },
      { term: 'मँगाना (maṅgānā)', means: 'to order; to have sent', say: 'mun-gaa-naa' },
      { term: 'भेजना (bhejnā)', means: 'to send', say: 'bhej-naa' },
      { term: 'बताना (batānā)', means: 'to tell; to say', say: 'ba-taa-naa' },
      { term: 'देर (der)', means: 'delay; lateness (f.)', say: 'dehr' },
      { term: 'माफ़ कीजिए (māf kījiye)', means: 'please excuse me; sorry', say: 'maaf kee-ji-yeh' },
      { term: 'बार (bār)', means: 'time, as in “two times”', say: 'baar' },
      { term: 'बोतल (botal)', means: 'bottle (f.)', say: 'bo-tul' },
    ],
    homework: {
      deed: 'Write a ticket note and a polite reply for a pretend late order',
      how: '1. Think of something real that arrived late or went wrong: an order, a bus, a message. 2. Write a five-line ticket note in Hindi: who did what and when, in order, facts only, past tense. 3. Write a four-sentence polite reply to a pretend customer: sorry, what you did, what you found out. Use आप. 4. Ask a Hindi speaker to read it, or post it with no personal details at the link below. Keep both pages.',
      link: 'https://www.reddit.com/r/hindi/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hind201-10',
    title: 'On the job: the shift handover note',
    minutes: 14,
    goals: [
      'Write what happened in a shift in order, with ने verbs and going verbs both right',
      'Say what is not yet done with अभी नहीं and what ran out or broke',
      'Keep to the standards of a log: facts, no blame, and nothing hidden',
    ],
    steps: [
      {
        say: 'Every place that stays open past one person’s day needs a handover: the morning shift tells the evening shift what happened. Today you write one.',
        board: {
          title: 'HIND 201 · On the job: the handover',
          lines: [
            'The case: a small tea shop, morning to evening',
            'The tools: a log book or a shared sheet',
            'The standards: facts, no blame, nothing hidden',
            'The result: a note anyone can act on',
          ],
        },
      },
      { say: 'A small tea shop. You are the morning supervisor and you leave at two. The evening person never saw your day, so your note is their eyes.' },
      {
        say: 'Here is your note. It is a story, but a flat one: no feelings, just what happened, in order. Every verb in it is from this class.',
        board: {
          title: 'The morning’s note',
          lines: [
            'सात बजे मैंने दुकान खोली।',
            'दूध आया, लेकिन चीनी नहीं आई।',
            'मैंने फ़्रिज देखा, सब ठीक था।',
            'दोपहर में एक गिलास टूटा।',
            'दुकान shop · चीनी sugar · गिलास glass',
          ],
        },
      },
      { phrase: { text: 'सात बजे मैंने दुकान खोली', say: 'sāt baje maiṅne dukān kholī · saat bu-jeh mai(n)-neh du-kaan kho-lee', means: 'At seven I opened the shop' } },
      { say: 'Walk through the verbs. खोली has ने, and दुकान is feminine. आया and आई follow the goods. देखा matches फ़्रिज. टूटा follows गिलास.' },
      { speak: { text: 'दूध आया, लेकिन चीनी नहीं आई', say: 'dūdh āyā, lekin chīnī nahīṅ āī · doodh aa-yaa, leh-kin chee-nee na-hee(n) aa-ee', means: 'The milk came, but the sugar did not' } },
      { say: 'Notice आई: the sugar did not come, so the verb follows चीनी, feminine.' },
      { say: 'For what has not happened yet, add अभी. चीनी अभी नहीं आई means “the sugar has not come yet.” A small word, a big help to the next shift.' },
      { phrase: { text: 'चीनी अभी नहीं आई', say: 'chīnī abhī nahīṅ āī · chee-nee ub-hee na-hee(n) aa-ee', means: 'The sugar has not come yet' } },
      {
        check: {
          ask: 'Which sentence says “A glass broke in the afternoon”? (गिलास is masculine; टूटना is broken, no object.)',
          replies: ['दोपहर में एक गिलास टूटी', 'दोपहर में एक गिलास टूटा', 'दोपहर में गिलास ने टूटा'],
          right: 1,
          why: 'टूटना has no object and follows the one that broke, गिलास, masculine and one: टूटा. टूटी would be feminine, and टूटना never takes ने.',
        },
      },
      { phrase: { text: 'मैंने फ़्रिज देखा', say: 'maiṅne frij dekhā · mai(n)-neh frij deh-khaa', means: 'I checked the fridge' } },
      { say: 'A handover also records what you did to keep the place safe and clean. Those are jobs of your hands, and a job of the hands usually means ने.' },
      {
        say: 'Things you do with your hands need ने. Counting money, cleaning, checking. Notice पैसे is masculine and plural, so the verb is plural too.',
        board: {
          title: 'Hands, with ने',
          lines: [
            'मैंने पैसे गिने।   I counted the money.',
            'मैंने मेज़ें साफ़ कीं।   I cleaned the tables.',
            'मैंने सफ़ाई की।   I did the cleaning.',
            'गिनना → गिना, गिनी, गिने, गिनीं',
          ],
        },
      },
      { speak: { text: 'मैंने पैसे गिने', say: 'maiṅne paise gine · mai(n)-neh pai-seh gi-neh', means: 'I counted the money' } },
      { phrase: { text: 'मैंने मेज़ें साफ़ कीं', say: 'maiṅne mezeṅ sāf kīṅ · mai(n)-neh meh-zeh(n) saaf kee(n)', means: 'I cleaned the tables' } },
      { say: 'Why कीं? साफ़ करना is “to clean.” The thing, मेज़ें, is feminine and plural, so the verb करना takes its feminine plural: कीं.' },
      {
        say: 'The standards of a log. First, facts only. Write “a glass broke,” not “the new boy broke a glass.” If you do not know who, do not guess.',
        board: {
          title: 'Four standards for a log',
          lines: [
            '1. Facts, in order.',
            '2. No blame. “एक गिलास टूटा।”',
            '3. Nothing hidden: say what went wrong.',
            '4. Say what is still to do.',
          ],
        },
      },
      {
        check: {
          ask: 'Which log line follows the standards?',
          replies: ['नए लड़के ने गिलास तोड़ा, वह लापरवाह है', 'एक गिलास टूटा', 'कुछ नहीं हुआ'],
          right: 1,
          why: 'It states the fact and blames no one. The first guesses and judges, and the last hides that something broke. A log is useful because it is true.',
        },
      },
      { say: 'The third standard needs courage. If you made the mistake, write it plainly: मैंने गैस देर से बंद की. A hidden mistake hurts; a written one is fixed.' },
      { say: 'The last line of any handover is what remains: चीनी अभी नहीं आई, पैसों का हिसाब अभी नहीं हुआ. Say what is open as plainly as what is done.' },
      { speak: { text: 'मैंने गैस देर से बंद की', say: 'maiṅne gais der se band kī · mai(n)-neh gais dehr seh bund kee', means: 'I turned off the gas late' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I opened the shop at seven.', accept: [...dv('मैंने सात बजे दुकान खोली', 'सात बजे मैंने दुकान खोली', 'मैंने दुकान सात बजे खोली'), ...rom(MAINE, 'saat|sat', 'baje|bajay', 'dukaan|dukan', 'kholi|kholee'), ...rom('saat|sat', 'baje|bajay', MAINE, 'dukaan|dukan', 'kholi|kholee'), ...rom(MAINE, 'dukaan|dukan', 'saat|sat', 'baje|bajay', 'kholi|kholee')], hint: 'maine saat baje dukaan …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I counted the money.', accept: [...dv('मैंने पैसे गिने'), ...rom(MAINE, 'paise|paisay|paisey', 'gine|ginay|giney')], hint: 'maine paise …' } },
      { listen: { text: 'दोपहर में एक गिलास टूटा', ask: 'What did you hear?', replies: ['A glass broke in the afternoon', 'He broke a glass in the evening', 'A glass is broken now'], right: 0, why: 'दोपहर में is “in the afternoon,” and टूटा is the simple past of breaking. Nobody is named, which is just how a good log says it.' } },
      { explain: { ask: 'In your own words: why does a shift note leave out blame and feelings, and what must it always say?', look: ['facts', 'order', 'blame', 'next', 'true'], model: 'Because the next person has to act on it. It states what happened in order, plainly, without guessing at who or why, and says what is still to do. A hidden mistake can hurt people; a written one can be fixed.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A handover note is a flat story in order: सात बजे मैंने दुकान खोली, दूध आया, मैंने फ़्रिज देखा, एक गिलास टूटा.',
      'Hand-work takes ने and matches the thing: मैंने पैसे गिने, मैंने मेज़ें साफ़ कीं, मैंने सफ़ाई की; coming and breaking follow what came or broke.',
      'अभी नहीं means “not yet”: चीनी अभी नहीं आई.',
      'Standards of a log: facts, in order, no blame, nothing hidden, and what is still to do.',
    ],
    words: [
      { term: 'दुकान (dukān)', means: 'shop (f.)', say: 'du-kaan' },
      { term: 'खोलना (kholnā)', means: 'to open', say: 'khol-naa' },
      { term: 'चीनी (chīnī)', means: 'sugar (f.)', say: 'chee-nee' },
      { term: 'गिलास (gilās)', means: 'glass (m.)', say: 'gi-laas' },
      { term: 'टूटना (ṭūṭnā)', means: 'to break (by itself)', say: 'toot-naa' },
      { term: 'गिनना (ginnā)', means: 'to count', say: 'gin-naa' },
      { term: 'साफ़ करना (sāf karnā)', means: 'to clean', say: 'saaf kur-naa' },
      { term: 'अभी (abhī)', means: 'right now; yet', say: 'ub-hee' },
      { term: 'दोपहर (dopahar)', means: 'afternoon; noon', say: 'do-peh-hur' },
      { term: 'मेज़ (mez)', means: 'table (f.)', say: 'mehz' },
      { term: 'हिसाब (hisāb)', means: 'accounts; reckoning (m.)', say: 'hi-saab' },
    ],
    homework: {
      deed: 'Write a ten-line handover note for a real shift of yours',
      how: '1. Choose a real stretch of your day: a class, a job, a chore shift at home. 2. Write ten Hindi lines as a handover note: what you did first, next, last, using ने verbs and going verbs; one thing that has not happened yet (अभी नहीं); one thing that went wrong, stated plainly. 3. Check that there is no blame and no guessing. 4. Put it in a shared note or send it to a friend. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hind201-11',
    title: 'On the job: interviewing an elder for her life story',
    minutes: 14,
    goals: [
      'Ask the past politely, in आप forms, with the right ending for a man or a woman',
      'Keep to the standards of an interview: permission, respect, credit',
      'Turn her words into a short summary, changing मैं and हम to वे and उन्होंने',
    ],
    steps: [
      {
        say: 'People who collect life stories, oral historians and radio reporters, all ask about the past and listen. Today you do it in Hindi.',
        board: {
          title: 'HIND 201 · On the job: the interview',
          lines: [
            'The case: Sarla Aunty’s life story',
            'The tools: phone recorder, question list',
            'The standards: ask first, respect, credit',
            'The result: a short written summary',
          ],
        },
      },
      { say: 'Before any question comes permission. Say who you are, what you are doing, and ask to record. This phrase’s grammar comes in HIND 202.' },
      {
        say: 'Here is how an interview opens. Short, polite, and the question is ours: रिकॉर्ड करूँ? ठीक है?',
        board: {
          title: 'Ask first',
          lines: [
            'नमस्ते जी, मैं छात्र हूँ।',
            'मैं आपकी कहानी लिख रहा हूँ।',
            'रिकॉर्ड करूँ? ठीक है?',
            'रिकॉर्ड record · कहानी story',
          ],
        },
      },
      { phrase: { text: 'रिकॉर्ड करूँ? ठीक है?', say: 'rikārḍ karūṅ? ṭhīk hai? · ri-kord ka-roo(n)? theek hai', means: 'Shall I record? Is that all right?' } },
      { say: 'She may stop at any time, and you share nothing without asking. Laws on recording differ by place, so the safe rule is: always ask.' },
      {
        say: 'Now the questions. They use the verbs you know, with आप. For a man, रहते थे. For a woman, रहती थीं. The polite आप always takes the plural.',
        board: {
          title: 'Questions about the past',
          lines: [
            'आप बचपन में कहाँ रहते थे?',
            'आप क्या खेलते थे?',
            'आप शहर कब आए?',
            'आपने पहली चीज़ क्या ख़रीदी?',
            'a woman: रहती थीं · खेलती थीं · आईं',
          ],
        },
      },
      { phrase: { text: 'आप बचपन में कहाँ रहते थे?', say: 'āp bachpan meṅ kahāṅ rahte the? · aap buch-pun meh(n) ka-haa(n) reh-teh theh', means: 'Where did you live as a child? (to a man)' } },
      { speak: { text: 'आप शहर कब आए?', say: 'āp shahar kab āe? · aap sha-hur kub aa-eh', means: 'When did you come to the city? (to a man)' } },
      { phrase: { text: 'आपने पहली चीज़ क्या ख़रीदी?', say: 'āpne pahlī chīz kyā kharīdī? · aap-neh peh-lee cheez kyaa kha-ree-dee', means: 'What was the first thing you bought?' } },
      { say: 'In the last one, ख़रीदी matches चीज़, feminine, and the question word क्या stays out of the matching. आपने is ने, so the verb follows the thing.' },
      {
        check: {
          ask: 'Which question asks Sarla Aunty, a woman: “Where did you live as a child?”',
          replies: ['आप बचपन में कहाँ रहती थी?', 'आप बचपन में कहाँ रहती थीं?', 'आप बचपन में कहाँ रहते थे?'],
          right: 1,
          why: 'She is a woman, so the ती and the थीं are feminine, and आप is polite, so both are plural. थी would be singular, and रहते थे is for a man.',
        },
      },
      { say: 'Check your endings before you ask. A wrong ending to an elder sounds careless, and a right one sounds like respect.' },
      { speak: { text: 'आप क्या खेलते थे?', say: 'āp kyā khelte the? · aap kyaa khel-teh theh', means: 'What did you use to play? (to a man)' } },
      { say: 'Say the opening aloud three times before you go. Nerves shrink once the first sentence is familiar.' },
      { say: 'The real skill is the follow-up. Short questions open the story: फिर क्या हुआ? तब आपने क्या किया? ऐसा क्यों हुआ? Then stay quiet.' },
      { speak: { text: 'फिर क्या हुआ?', say: 'phir kyā huā? · fir kyaa hu-aa', means: 'And then what happened?' } },
      { say: 'Listen for the verbs. हम खेलते थे is a habit. एक दिन मैं गिरी is one event. Her tense tells you what kind of memory it is, and what to ask next.' },
      {
        say: 'After the interview you write a summary in the third person. Her मैं and हम become वे. Her ने sentences keep ने: मैंने becomes उन्होंने.',
        board: {
          title: 'From her words to your summary',
          lines: [
            'मैं गाँव में रहती थी। → वे गाँव में रहती थीं।',
            'मैं शहर आई। → वे शहर आईं।',
            'मैंने साइकिल ख़रीदी। → उन्होंने साइकिल ख़रीदी।',
            'ने verbs keep the thing’s ending.',
          ],
        },
      },
      { phrase: { text: 'वे गाँव में रहती थीं', say: 've gāṅv meṅ rahtī thīṅ · veh gaa(n)v meh(n) reh-tee thee(n)', means: 'She used to live in a village (with respect)' } },
      {
        check: {
          ask: 'Aunty said: “मैंने पहली साइकिल ख़रीदी.” Which summary line is right?',
          replies: ['उन्होंने पहली साइकिल ख़रीदी', 'वे पहली साइकिल ख़रीदीं', 'उन्होंने पहली साइकिल ख़रीदा'],
          right: 0,
          why: 'The ने stays, and the verb still matches साइकिल, feminine and one: ख़रीदी. Without ने the verb would follow her instead, and ख़रीदा is a masculine ending.',
        },
      },
      { say: 'Last standard: credit and care. Note the date and the name she allows, show her the summary first, and keep the recording private.' },
      {
        lab: {
          title: 'Interview Sarla Aunty',
          at: 1,
          intro: 'Come to the swing and sit by Sarla Aunty. Ask your permission, then ask about her past, and then write the summary line.',
          steps: [
            { do: 'Ask permission', see: 'You say your piece and ask: “रिकॉर्ड करूँ? ठीक है?” Aunty laughs and pats the swing: “ठीक है, बेटा. पूछो.” (All right, dear. Ask.)' },
            { do: 'Ask where she lived', see: 'She answers: “हम पहले गाँव में रहते थे. फिर मेरे पिता जी शहर आए, और हम भी आए.” (We lived in a village first. Then my father came to the city, and we came too.)' },
            {
              do: 'Think about आए',
              ask: 'She says “मेरे पिता जी शहर आए.” Why आए and not आया?',
              replies: ['Respect: the plural for a father', 'Because he came with many people', 'Because आए is always past'],
              right: 0,
              why: 'The plural verb gives a respected person, here her father, his due. It does not mean several people came.',
            },
            {
              do: 'Choose a follow-up',
              ask: 'Which follow-up best invites her to tell more?',
              replies: ['आप ख़ुश थीं या नहीं?', 'फिर क्या हुआ?', 'आपने सिर्फ़ यही किया?'],
              right: 1,
              why: 'फिर क्या हुआ? is open and asks for the next part. The other two push her toward a yes or a no.',
            },
            {
              do: 'Write the summary',
              ask: 'Aunty said “मैं गाँव में रहती थी.” Which is your summary?',
              replies: ['वे गाँव में रहती थीं', 'वे गाँव में रहता था', 'मैं गाँव में रहती थी'],
              right: 0,
              why: 'In a summary मैं becomes वे, and for one woman with respect both pieces are feminine plural: रहती थीं.',
            },
          ],
          record: 'In Hindi, write three questions you would ask a grandparent and the one follow-up you would use after each.',
          after: 'That is an interview. People remember the ones who really listened, and you just did it in Hindi.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Where did you live as a child? (polite, to a man)', accept: [...dv('आप बचपन में कहाँ रहते थे', 'आप बचपन में कहाँ रहा करते थे', 'आप बचपन में कहां रहते थे'), ...rom('aap', 'bachpan|bachpana', 'mein|me|men', 'kahan|kahaan|kaha', 'rehte|rahte', 'the|thay')], hint: 'aap bachpan mein kahan …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): When did you come to the city? (polite, to a woman)', accept: [...dv('आप शहर कब आईं', 'आप शहर कब आयीं', 'आप कब शहर आईं'), ...rom('aap', 'shehar|shahar|sheher', 'kab|kub', 'aayin|aain|aaeen|aayeen|aai|aayi'), ...rom('aap', 'kab|kub', 'shehar|shahar|sheher', 'aayin|aain|aaeen|aayeen|aai|aayi')], hint: 'aap shehar kab …' } },
      { listen: { text: 'उन्होंने पहली साइकिल ख़रीदी', ask: 'What did you hear?', replies: ['They rode their first bicycle', 'They bought their first bicycle', 'They sold their first bicycle'], right: 1, why: 'ख़रीदी is “bought,” with ने, and साइकिल is feminine. पहली is “first” and matches it too.' } },
      { note: { prompt: 'In Hindi, write five interview questions about someone’s past, in आप forms, for a man or a woman you know. Add one follow-up.', example: 'आप बचपन में क्या खेलते थे? फिर क्या हुआ?' } },
      { pause: PAUSE },
    ],
    recap: [
      'Ask permission first: रिकॉर्ड करूँ? ठीक है? The person may stop at any time, and nothing is shared without asking.',
      'Questions use आप and the polite plural: आप कहाँ रहते थे? to a man, आप कहाँ रहती थीं? to a woman; आपने क्या ख़रीदी? with ने.',
      'Follow-ups open the story: फिर क्या हुआ? तब आपने क्या किया? Then listen.',
      'A summary turns मैं and हम into वे and उन्होंने; ने verbs keep the ending of the thing.',
    ],
    words: [
      { term: 'छात्र (chhātra)', means: 'student (male)', say: 'chhaa-trah' },
      { term: 'रिकॉर्ड करना (rikārḍ karnā)', means: 'to record', say: 'ri-kord kur-naa' },
      { term: 'बचपन (bachpan)', means: 'childhood', say: 'buch-pun' },
      { term: 'चीज़ (chīz)', means: 'thing (f.)', say: 'cheez' },
      { term: 'साइकिल (sāikil)', means: 'bicycle (f.)', say: 'saa-i-kil' },
      { term: 'उम्र (umra)', means: 'age; years of life (f.)', say: 'um-r' },
      { term: 'फिर क्या हुआ? (phir kyā huā?)', means: 'and then what happened?', say: 'fir kyaa hu-aa' },
      { term: 'ऐसा क्यों? (aisā kyoṅ?)', means: 'why so?', say: 'ai-saa kyo(n)' },
      { term: 'बताना (batānā)', means: 'to tell; to say', say: 'ba-taa-naa' },
      { term: 'पूछना (pūchhnā)', means: 'to ask', say: 'poochh-naa' },
      { term: 'गिरना (girnā)', means: 'to fall', say: 'gir-naa' },
    ],
    homework: {
      deed: 'Interview someone about their past and write a five-sentence Hindi summary',
      how: '1. Choose a grandparent, an older relative or a neighbor, and ask permission first. 2. Write five questions in Hindi from the lesson, in आप forms for a man or a woman. 3. Talk for five to ten minutes, in whatever language they like. Record only if they say yes; otherwise take notes. 4. Write a five-sentence summary in Hindi in the third person, with वे and उन्होंने. Check each verb. 5. Show them the summary. Keep the page.',
      link: 'https://storycorps.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hind201-12',
    title: 'On the job: a translator’s check on a short account',
    minutes: 14,
    goals: [
      'Translate a short English account into Hindi, deciding ने and the ending for each verb',
      'Use a glossary sheet, a dictionary and a back-translation to check the draft',
      'Know the standards: honest about your level, certified help for documents that matter',
    ],
    steps: [
      {
        say: 'Schools, shops, clinics and offices everywhere need small texts put into Hindi. You can already do a small, honest version of this job.',
        board: {
          title: 'HIND 201 · On the job: translating',
          lines: [
            'The case: a school’s class-trip notice',
            'The tools: dictionary, glossary sheet, a draft',
            'The standards: accurate, honest, know your limit',
            'The result: the Hindi text and a note to the client',
          ],
        },
      },
      {
        say: 'A school sends you its short notice in English and asks for Hindi. Read it first, all the way through, before you translate a word.',
        board: {
          title: 'The client’s English',
          lines: [
            'Yesterday our class went to the museum.',
            'The children saw old coins.',
            'The teacher told the story of the coins.',
            'We ate lunch in the park. The bus came late.',
          ],
        },
      },
      { say: 'Step one: mark every verb. Is there an object? Who did it? That decides ने and the ending, and it takes one minute.' },
      {
        say: 'Here are the five verbs, marked. Look at which ones take ने, which do not, and which thing each verb follows.',
        board: {
          title: 'Step 1: mark the verbs',
          lines: [
            'went: कक्षा f. → गई (no ने)',
            'saw coins: सिक्के m. pl. → देखे (ने)',
            'told the story: कहानी f. → सुनाई (ने)',
            'ate lunch: खाना m. → खाया (ने)',
            'came: बस f. → आई (no ने)',
          ],
        },
      },
      { phrase: { text: 'कल हमारी कक्षा संग्रहालय गई', say: 'kal hamārī kakshā saṅgrahālay gaī · kul hum-aa-ree kuk-shaa sung-ra-haa-lai ga-ee', means: 'Yesterday our class went to the museum' } },
      { phrase: { text: 'बच्चों ने पुराने सिक्के देखे', say: 'bachchoṅ ne purāne sikke dekhe · buch-cho(n) neh pu-raa-neh sik-keh deh-kheh', means: 'The children saw old coins' } },
      { speak: { text: 'अध्यापिका ने सिक्कों की कहानी सुनाई', say: 'adhyāpikā ne sikkoṅ kī kahānī sunāī · u-dhyaa-pi-kaa neh sik-ko(n) kee ka-haa-nee su-naa-ee', means: 'The teacher told the story of the coins' } },
      { phrase: { text: 'हमने पार्क में खाना खाया', say: 'hamne pārk meṅ khānā khāyā · hum-neh park meh(n) khaa-naa khaa-yaa', means: 'We ate lunch in the park' } },
      { phrase: { text: 'बस देर से आई', say: 'bas der se āī · bus dehr seh aa-ee', means: 'The bus came late' } },
      { speak: { text: 'बस देर से आई', say: 'bas der se āī · bus dehr seh aa-ee', means: 'The bus came late' } },
      { speak: { text: 'बच्चों ने पुराने सिक्के देखे', say: 'bachchoṅ ne purāne sikke dekhe · buch-cho(n) neh pu-raa-neh sik-keh deh-kheh', means: 'The children saw old coins' } },
      { say: 'Step two: a glossary. Make a sheet in Google Sheets or Excel: English, Hindi, gender. Fill it before you write.' },
      {
        say: 'Look each noun up in a dictionary, such as Shabdkosh, before you trust memory. The gender column then saves you at every verb.',
        board: {
          title: 'The glossary sheet',
          lines: [
            'English | Hindi | gender',
            'museum | संग्रहालय | m.',
            'coin | सिक्का | m.',
            'story | कहानी | f.',
            'lunch | खाना | m.     bus | बस | f.',
          ],
        },
      },
      { say: 'Step three: a machine draft. A tool like Google Translate gives a quick first try. Treat it as a draft, never as the answer.' },
      { say: 'It can pick a wrong gender or ending, and it does not know your reader. You check every verb, every time.' },
      {
        check: {
          ask: 'A machine draft says “बच्चों ने सिक्के देखा.” Your glossary says सिक्का is masculine, and the coins are several. What do you do?',
          replies: ['Fix the verb to देखे', 'Leave it, the machine knows best', 'Take out ने'],
          right: 0,
          why: 'ने is right, but the verb must match the thing: सिक्के is masculine plural, so देखे. A draft is only a starting point; you check every verb.',
        },
      },
      { say: 'Step four: back-translate. Cover the English, read your Hindi, and say what it means. If it comes back different, something shifted along the way.' },
      { say: 'A fresh pair of eyes is better still. Ask a Hindi speaker to read your draft. Professional translators work in pairs this way too.' },
      { say: 'Now the standards. Be honest about your level. A client who knows you are learning can have your draft checked.' },
      { say: 'Documents where an error can hurt, such as medical, legal and immigration forms, are not yours. In the U.S., find a certified translator.' },
      {
        check: {
          ask: 'A neighbor asks you to translate her medical consent form into Hindi. What is the best answer?',
          replies: ['Do it quickly, it is only words', 'Say no kindly; a mistake could hurt. Suggest a certified translator', 'Use a machine draft and send it'],
          right: 1,
          why: 'Medical and legal documents need a professional. Your level is real but not enough for something where an error can harm. Saying no kindly is part of the work.',
        },
      },
      {
        lab: {
          title: 'Imran’s Hindi captions',
          at: 2,
          intro: 'Come to the film posters. Imran has English captions that need Hindi. Check each Hindi version before it is painted.',
          steps: [
            { do: 'Read the three captions', see: 'Imran holds up three lines: “The hero went to the station.” “The heroine bought a ticket.” “The train came late.” “Make them right,” he says. “Painting is hard to undo.”' },
            {
              do: 'Check caption one',
              ask: 'Which Hindi is right for “The hero went to the station”? (हीरो is masculine.)',
              replies: ['हीरो स्टेशन गया।', 'हीरो ने स्टेशन गया।', 'हीरो स्टेशन गई।'],
              right: 0,
              why: 'Going has no object and no ने; the verb follows the hero: गया. गई would be a woman’s.',
            },
            {
              do: 'Check caption two',
              ask: 'Which Hindi is right for “The heroine bought a ticket”? (टिकट is masculine.)',
              replies: ['नायिका ने टिकट ख़रीदी।', 'नायिका ने टिकट ख़रीदा।', 'नायिका टिकट ख़रीदी।'],
              right: 1,
              why: 'Buying takes ने, and the verb matches the ticket, not the heroine: टिकट is masculine, so ख़रीदा. A woman does not make the verb feminine here.',
            },
            {
              do: 'Check caption three',
              ask: 'Fill in: ट्रेन देर से ___।',
              replies: ['आया', 'आई', 'आए'],
              right: 1,
              why: 'ट्रेन is feminine and one, and आना follows what came: आई. There is no ने with coming.',
            },
            { do: 'Paint it', see: 'Imran dips his brush and writes the three lines, one by one, in his careful hand. “Now a person who reads Hindi can follow the story,” he says. “Only because you checked.”' },
          ],
          record: 'Write one English sentence about your day, translate it into Hindi, then back-translate it without looking.',
          after: 'Caption checking is the job. A small error painted in big letters is hard to miss.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): The children saw old coins.', accept: [...dv('बच्चों ने पुराने सिक्के देखे', 'बच्चों ने पुराने सिक्के देख लिए', 'बच्चों ने पुराने सिक्के देखे थे'), ...rom('bachchon|bachon|bacchon', 'ne|nay', 'purane|puraane', 'sikke|sikkay|sikkey', 'dekhe|dekhay|dekhey')], hint: 'bachchon ne purane …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Our class went to the museum.', accept: [...dv('हमारी कक्षा संग्रहालय गई', 'हमारी क्लास म्यूज़ियम गई', 'हमारी क्लास संग्रहालय गई', 'हमारी कक्षा म्यूज़ियम गई', 'हमारी कक्षा संग्रहालय गयी'), ...rom('hamari|humari', 'kaksha|class|klaas|clas', 'sangrahalay|museum|myuzium|myoozium', GAYI)], hint: 'hamari kaksha … gayi' } },
      { listen: { text: 'बस देर से आई', ask: 'What did you hear?', replies: ['The bus went late', 'The bus did not come', 'The bus came late'], right: 2, why: 'आई is “came,” following बस, which is feminine, and देर से is “late.” “Went late” would be गई, and “did not come” needs नहीं.' } },
      { note: { prompt: 'Write four English sentences about your day, then put them into Hindi. Next to each verb write: ने or no ने, and the thing it follows.', example: 'I went to class. → मैं कक्षा गया (no ने, follows me).' } },
      { pause: PAUSE },
    ],
    recap: [
      'Read the whole text, then mark every verb: object or not, who or what it follows. That settles ने and the ending.',
      'A glossary sheet with the gender of each noun saves you at every verb; check each noun in a dictionary.',
      'A machine draft is a starting point. Check every verb, back-translate, and ask a Hindi speaker to read it.',
      'Be honest about your level, and leave documents where an error can hurt, such as medical and legal ones, to certified translators.',
    ],
    words: [
      { term: 'कक्षा (kakshā)', means: 'class; classroom (f.)', say: 'kuk-shaa' },
      { term: 'संग्रहालय (saṅgrahālay)', means: 'museum (m.)', say: 'sung-ra-haa-lai' },
      { term: 'सिक्का (sikkā)', means: 'coin (m.)', say: 'sik-kaa' },
      { term: 'अध्यापिका (adhyāpikā)', means: 'teacher (female)', say: 'u-dhyaa-pi-kaa' },
      { term: 'अनुवाद (anuvād)', means: 'translation (m.)', say: 'u-nu-vaad' },
      { term: 'शब्दकोश (shabdkosh)', means: 'dictionary (m.)', say: 'shubd-kosh' },
      { term: 'सुनाना (sunānā)', means: 'to tell; to narrate', say: 'su-naa-naa' },
      { term: 'पार्क (pārk)', means: 'park (m.)', say: 'park' },
      { term: 'पुराना (purānā)', means: 'old (of things)', say: 'pu-raa-naa' },
      { term: 'टिकट (ṭikaṭ)', means: 'ticket (m.)', say: 'ti-kut' },
      { term: 'नायिका (nāyikā)', means: 'heroine', say: 'naa-yi-kaa' },
    ],
    homework: {
      deed: 'Translate a short English text into Hindi with a glossary and back-translation',
      how: '1. Write or choose four to six English sentences about something that really happened, such as your last outing. 2. Make a three-column glossary sheet (English, Hindi, gender) and fill it from a dictionary. 3. Translate into Hindi; mark each verb: ने or not, and the thing it follows. 4. Cover the English and translate your Hindi back; fix any shift. 5. Ask a Hindi speaker to read it if you can. Keep the sheet and the text.',
      link: 'https://www.shabdkosh.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hind201-13',
    title: 'Your project: plan one true story to tell in Hindi',
    minutes: 13,
    goals: [
      'Choose a small, true, safe story from your own life',
      'Plan it in four parts: scene, events, reason, ending',
      'Make a word sheet with each noun’s gender and each verb marked ने or not',
    ],
    steps: [
      {
        say: 'Unit four is one project, and it is yours to keep: a true story from your life, told in Hindi, written down and recorded. Four lessons, four sittings.',
        board: {
          title: 'HIND 201 · Your project: plan',
          lines: [
            'The project: one true story, 12 to 15 sentences',
            'Written in Hindi, and recorded in your voice',
            'Four sittings: plan, draft, check, finish',
            'Today: the plan',
          ],
        },
      },
      { say: 'Choose small. A trip, a first day, a mishap, a meal, a time you were late. A small, true story beats a big borrowed one every time.' },
      {
        say: 'Four tests for a good choice. Say yes four times and you have your story.',
        board: {
          title: 'Choosing the story',
          lines: [
            'Small: one place, one day',
            'True: it really happened',
            'Yours: you were there',
            'Safe: no one’s private troubles',
          ],
        },
      },
      { phrase: { text: 'मेरी कहानी छोटी है', say: 'merī kahānī chhoṭī hai · meh-ree ka-haa-nee chho-tee hai', means: 'My story is small' } },
      { speak: { text: 'मेरी कहानी सच्ची है', say: 'merī kahānī sachchī hai · meh-ree ka-haa-nee sach-chee hai', means: 'My story is true' } },
      { say: 'Now the shape. You already know it from the auto story: a scene, then events in order, then a reason, then an ending.' },
      {
        say: 'Count your sentences as you plan, so the story neither runs away nor stays too thin. Twelve to fifteen is the target.',
        board: {
          title: 'The four parts',
          lines: [
            'Scene: था, रहा था (2 or 3 sentences)',
            'Events: फिर, उसके बाद (6 to 8)',
            'Reason: क्योंकि or इसलिए (1 or 2)',
            'Ending: आख़िर में, and a feeling (1 or 2)',
          ],
        },
      },
      { phrase: { text: 'यह पिछले साल की बात है', say: 'yah pichhle sāl kī bāt hai · yeh pich-leh saal kee baat hai', means: 'This happened last year (a story opener)' } },
      { phrase: { text: 'उस दिन मौसम अच्छा था', say: 'us din mausam acchā thā · us din mau-sum uch-chhaa thaa', means: 'That day the weather was good' } },
      { say: 'Hindi storytellers often open with a line like यह पिछले साल की बात है. It tells the listener: sit back, a story is coming.' },
      { say: 'Pick a story you can tell from memory. If a photo or a diary page helps you remember the details, that is fine, and it helps the story.' },
      { phrase: { text: 'फिर बारिश शुरू हुई', say: 'phir bāriś shurū huī · fir baa-rish shu-roo hu-ee', means: 'Then the rain began' } },
      { speak: { text: 'आख़िर में मैं बहुत ख़ुश था', say: 'ākhir meṅ maiṅ bahut khush thā · aa-khir meh(n) mai(n) bu-hut khush thaa', means: 'In the end I was very happy' } },
      { speak: { text: 'उस दिन मैं आँगन में था', say: 'us din maiṅ āṅgan meṅ thā · us din mai(n) aa(n)-gun meh(n) thaa', means: 'That day I was in the courtyard' } },
      { say: 'Do not worry about the words you do not have yet. Today is a plan. Missing words go on the word sheet, to look up before you write.' },
      { say: 'Next the word sheet. List the fifteen nouns and verbs you will need. For each noun write its gender, and for each verb write whether it takes ने.' },
      {
        say: 'This sheet is the lesson 12 glossary again. It does the hard part, the endings, before you write a single sentence.',
        board: {
          title: 'The word sheet',
          lines: [
            'English | Hindi | m. or f.',
            'ticket | टिकट | m.',
            'rain | बारिश | f.',
            'go: जाना → गया, गई (no ने)',
            'buy: ख़रीदना → ख़रीदा, ख़रीदी (ने)',
          ],
        },
      },
      {
        check: {
          ask: 'In your plan you want “I reached the station.” What do you note beside the verb?',
          replies: ['ने; the verb follows the station', 'ने; the verb always stays masculine', 'no ने; the verb follows me: पहुँचा or पहुँची'],
          right: 2,
          why: 'पहुँचना has no object, so no ने, and the verb follows the person who arrives. Noting that now saves a fix later.',
        },
      },
      { say: 'Three promises: be honest, do not invent to sound better; be kind, leave out others’ private matters; be safe, no addresses or phone numbers.' },
      {
        check: {
          ask: 'Which story is the best choice for this project?',
          replies: ['The day my bus broke down on the way to my aunt’s', 'A story from the internet, told as if it were mine', 'A friend’s private family trouble, with real names'],
          right: 0,
          why: 'It is small, true, yours, and harmless to anyone else. The second is not honest, and the third shares what is not yours to share.',
        },
      },
      { say: 'Last, the time. Four sittings of twenty to thirty minutes. Put them on your calendar now, and the Quest Board will keep them for you.' },
      {
        lab: {
          title: 'Choose a story with Sarla Aunty',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty has three stories of her own and wants your help choosing the one to tell. Think like a planner.',
          steps: [
            { do: 'Hear her three stories', see: 'Aunty counts on her fingers: “मेरी शादी की कहानी, पूरी ज़िंदगी की कहानी, और उस दिन की कहानी जब पहली बारिश आई.” (My wedding story, my whole life, and the day the first rain came.)' },
            {
              do: 'Pick one',
              ask: 'Which would you pick for a first Hindi story?',
              replies: ['Her whole life', 'The day the first rain came', 'Her wedding, with every relative’s name'],
              right: 1,
              why: 'One day, one place, one change: small enough to finish. A whole life or a wedding with many names is too big, and adds other people’s details.',
            },
            { do: 'Hear her first line', see: 'Aunty starts: “उस दिन सुबह से बादल थे. मैं आँगन में थी.” (That day there were clouds since morning. I was in the courtyard.)' },
            {
              do: 'Name the part',
              ask: 'Aunty’s first two sentences use थे and थी. Which part of the story are they?',
              replies: ['The scene: how things were', 'One event that happened', 'The ending'],
              right: 0,
              why: 'था, थी and थे paint the scene: weather, place, who was there. The events come after, in the simple past.',
            },
            {
              do: 'Name the signpost',
              ask: 'Aunty goes on: “फिर बारिश शुरू हुई.” What does फिर do?',
              replies: ['Gives a reason', 'Moves the story to the next event', 'Sets the scene'],
              right: 1,
              why: 'फिर is “then.” It moves the story on to the next event. A reason would need क्योंकि or इसलिए.',
            },
          ],
          record: 'Write your four-part plan: one line for the scene, the events, the reason and the ending.',
          after: 'You chose small, you named the parts, and you used the signposts. That is a plan.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): This happened last year.', accept: [...dv('यह पिछले साल की बात है', 'ये पिछले साल की बात है', 'यह बात पिछले साल की है', 'यह बात पिछले साल की थी', 'यह पिछले साल की बात थी'), ...rom('yeh|yah|ye', 'pichhle|pichle|pichhale', 'saal|sal', 'ki', 'baat|bat', 'hai|hay|thi'), ...rom('yeh|yah|ye', 'baat|bat', 'pichhle|pichle|pichhale', 'saal|sal', 'ki', 'hai|hay|thi')], hint: 'yeh pichhle saal ki …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): That day the weather was good.', accept: [...dv('उस दिन मौसम अच्छा था', 'उस दिन मौसम बहुत अच्छा था', 'उस दिन मौसम अच्छा ही था'), ...rom('us', 'din', 'mausam|mosam|maosam', 'accha|achha|acha', 'tha|thaa'), ...rom('us', 'din', 'mausam|mosam|maosam', 'bahut', 'accha|achha|acha', 'tha|thaa')], hint: 'us din mausam …' } },
      { listen: { text: 'आख़िर में मैं बहुत ख़ुश था', ask: 'What did you hear?', replies: ['In the end I will be very happy', 'In the end I was very happy', 'In the end I was very tired'], right: 1, why: 'आख़िर में is “in the end,” ख़ुश is “happy,” and था puts it in the past. A good ending often names a feeling.' } },
      { note: { prompt: 'Write your four-part plan, in English or simple Hindi: one line each for the scene, the events, the reason and the ending.', example: 'Scene: it was raining, I was going to Nani’s. Events: the auto stopped; I walked. Reason: … Ending: …' } },
      { pause: PAUSE },
    ],
    recap: [
      'A good project story is small, true, yours and safe: one day, one place, no one’s private troubles.',
      'Plan four parts: the scene (था, रहा था), the events (फिर, उसके बाद), a reason (क्योंकि, इसलिए) and an ending (आख़िर में).',
      'The word sheet gives each noun’s gender and marks each verb ने or not, so the endings are decided before you write.',
      'Stories open with a line like यह पिछले साल की बात है, and close with a feeling: आख़िर में मैं बहुत ख़ुश था.',
    ],
    words: [
      { term: 'कहानी (kahānī)', means: 'story (f.)', say: 'ka-haa-nee' },
      { term: 'बात (bāt)', means: 'matter; thing said (f.)', say: 'baat' },
      { term: 'सच्चा (sachchā)', means: 'true; honest', say: 'sach-chaa' },
      { term: 'छोटा (chhoṭā)', means: 'small', say: 'chho-taa' },
      { term: 'योजना (yojanā)', means: 'plan (f.)', say: 'yo-ja-naa' },
      { term: 'कारण (kāran)', means: 'reason; cause (m.)', say: 'kaa-run' },
      { term: 'ख़ुश (khush)', means: 'happy', say: 'khush' },
      { term: 'बारिश (bāriś)', means: 'rain (f.)', say: 'baa-rish' },
      { term: 'चुनना (chunnā)', means: 'to choose; to pick', say: 'chun-naa' },
      { term: 'पिछला (pichhlā)', means: 'last; previous', say: 'pich-laa' },
    ],
    homework: {
      deed: 'Choose your story and write its four-part plan and word sheet',
      how: '1. Pick one small true story from your life, and check it against the four tests: small, true, yours, safe. 2. Write its plan: one line each for the scene, the events, the reason and the ending, in English or simple Hindi. 3. Make the word sheet: fifteen nouns and verbs, with each noun’s gender and each verb marked ने or no ने. Use a dictionary for any gender you do not know. 4. Put the next three sittings on your calendar. Keep the plan and the sheet.',
      link: 'https://www.shabdkosh.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hind201-14',
    title: 'Your project: write the first draft, sentence by sentence',
    minutes: 14,
    goals: [
      'Write twelve to fifteen sentences, scene first, then events, a reason and an ending',
      'Mark each verb as you write: ने or not, and what it follows',
      'Keep going past a missing word, and add details you saw with मैंने … देखा',
    ],
    steps: [
      {
        say: 'You have a plan and a word sheet. Today you write the first draft. A first draft is for getting the story out, not for getting it perfect.',
        board: {
          title: 'HIND 201 · Your project: draft',
          lines: [
            'Today: 12 to 15 sentences',
            'Two lines each: Devanagari, then Roman',
            'Mark each verb: ने or not',
            'Do not stop for every missing word',
          ],
        },
      },
      { say: 'Write each sentence twice. Devanagari on top, the real thing. Roman letters under it, so you can read it aloud later. Use your phone’s Hindi keyboard.' },
      {
        say: 'This is one line of a draft, with its note. The note is the habit that makes the checking easy tomorrow.',
        board: {
          title: 'A draft line, with its note',
          lines: [
            'पिछले साल मैं नानी के घर गया।',
            'pichhle saal main nani ke ghar gaya.',
            'गया: no ने, follows me',
            'मैंने ऑटो लिया।  लिया: ने, follows ऑटो m.',
          ],
        },
      },
      { phrase: { text: 'पिछले साल मैं नानी के घर गया', say: 'pichhle sāl maiṅ nānī ke ghar gayā · pich-leh saal mai(n) naa-nee keh ghur ga-yaa', means: 'Last year I went to Nani’s house' } },
      { say: 'Start with the scene: two or three sentences with था and रहा था. Where were you, what was the day like, who was there.' },
      {
        say: 'Here are some scene lines. Notice how the verb follows the thing or person each time: सड़कें are feminine plural, so थीं.',
        board: {
          title: 'Scene lines',
          lines: [
            'उस दिन सुबह से बारिश हो रही थी।',
            'सड़कें ख़ाली थीं।',
            'मैं स्टेशन जा रहा था।',
            'सड़क road · ख़ाली empty · सुबह से since morning',
          ],
        },
      },
      { phrase: { text: 'उस दिन सुबह से बारिश हो रही थी', say: 'us din subah se bāriś ho rahī thī · us din su-bah seh baa-rish ho ra-hee thee', means: 'That day it had been raining since morning' } },
      { phrase: { text: 'मैं स्टेशन जा रहा था', say: 'maiṅ sṭeshan jā rahā thā · mai(n) stay-shun jaa ra-haa thaa', means: 'I was going to the station' } },
      { say: 'Now the events: one event, one sentence, one verb. Going follows you; doing to something takes ने and follows the thing.' },
      { speak: { text: 'फिर मैंने ऑटो रोका', say: 'phir maiṅne oṭo rokā · fir mai(n)-neh o-to ro-kaa', means: 'Then I stopped an auto' } },
      { phrase: { text: 'उसके बाद मैं स्टेशन पहुँचा', say: 'uske bād maiṅ sṭeshan pahuṅchā · us-keh baad mai(n) stay-shun pa-hu(n)-chaa', means: 'After that I reached the station' } },
      {
        check: {
          ask: 'Which draft sentence says “After that I bought a ticket”? (टिकट is masculine.)',
          replies: ['उसके बाद मैंने टिकट ख़रीदी', 'उसके बाद मैंने टिकट ख़रीदा', 'उसके बाद मैं टिकट ख़रीदा'],
          right: 1,
          why: 'ने for buying, and the verb matches टिकट, masculine and one: ख़रीदा. The first matches a feminine thing, and the third leaves out ने.',
        },
      },
      { say: 'A missing word is the biggest trap. Do not stop. Write the English in brackets, such as (umbrella), and keep going. Fill the gaps at the end.' },
      {
        check: {
          ask: 'You are stuck for the Hindi word for “umbrella.” What does a good draft do?',
          replies: ['Stop and give up the project', 'Write “(umbrella)” in English in brackets and go on', 'Invent a Hindi word that sounds right'],
          right: 1,
          why: 'Brackets keep the flow and mark what to look up later. Inventing a word is a risk, and stopping loses the thread.',
        },
      },
      { say: 'Now one reason, where the story turns, with क्योंकि or इसलिए. Then the ending: आख़िर में, and a feeling or one thing you learned.' },
      {
        say: 'A reason, an ending and a lesson. The last line is where the listener feels the story close.',
        board: {
          title: 'Reason and ending',
          lines: [
            'मैं देर से पहुँचा क्योंकि बस देर से आई।',
            'आख़िर में मैंने नानी को फ़ोन किया।',
            'उस दिन मैंने एक बात सीखी।',
            'सीखना to learn → सीखा, सीखी (ने)',
          ],
        },
      },
      { speak: { text: 'उस दिन मैंने एक बात सीखी', say: 'us din maiṅne ek bāt sīkhī · us din mai(n)-neh ek baat see-khee', means: 'That day I learned one thing' } },
      { say: 'Keep each sentence short. A short sentence with the right ending beats a long one with a doubtful ending, and it is easier to say aloud.' },
      { say: 'Details make a story. They are things you saw or heard: मैंने एक लाल छाता देखा. One or two details are worth more than three more events.' },
      { speak: { text: 'मैंने एक लाल छाता देखा', say: 'maiṅne ek lāl chhātā dekhā · mai(n)-neh ek laal chhaa-taa deh-khaa', means: 'I saw a red umbrella' } },
      { say: 'Kind to others: use first names only if they agree, leave out private matters, and put no addresses or phone numbers in a story that you may share.' },
      { translate: { ask: 'Write in Hindi (romanization is fine): I saw a red umbrella.', accept: [...dv('मैंने एक लाल छाता देखा', 'मैंने लाल छाता देखा', 'मैंने एक लाल छतरी देखी', 'मैंने लाल छतरी देखी'), ...rom(MAINE, 'ek|aik', 'lal|laal', 'chhata|chata|chhaata', 'dekha|dekhaa'), ...rom(MAINE, 'lal|laal', 'chhata|chata|chhaata', 'dekha|dekhaa'), ...rom(MAINE, 'ek|aik', 'lal|laal', 'chhatri|chatri|chhatari', 'dekhi|dekhee')], hint: 'maine ek lal … dekha' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Then I took an auto.', accept: [...dv('फिर मैंने ऑटो लिया', 'फिर मैंने आटो लिया', 'फिर मैंने ऑटो ले लिया', 'उसके बाद मैंने ऑटो लिया'), ...rom(FIR, MAINE, 'auto|oto|aato', 'liya|liyaa'), ...rom('uske|uskay', 'baad|bad', MAINE, 'auto|oto|aato', 'liya|liyaa')], hint: 'phir maine auto …' } },
      { listen: { text: 'उसके बाद मैं स्टेशन पहुँचा', ask: 'What did you hear?', replies: ['Before that I left the station', 'Then I did not reach the station', 'After that I reached the station'], right: 2, why: 'उसके बाद is “after that,” and पहुँचा is “reached,” a going-type verb with no ने that follows me.' } },
      { explain: { ask: 'In your own words: how do you decide, for each verb in your draft, whether it takes ने and what it follows?', look: ['ne', 'object', 'thing', 'follows', 'going'], model: 'If the verb does something to a thing (ate, bought, saw), it takes ने and follows the thing. If it only goes, comes or arrives, there is no ने and it follows me. I note both beside every verb as I write.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Write two lines a sentence, Devanagari and Roman, and note beside each verb: ने or not, and what it follows.',
      'Scene first with था and रहा था, then the events with फिर and उसके बाद, then a reason, then an ending with a feeling or a lesson.',
      'Do not stop for a missing word: write it in English in brackets and go on. Fill the gaps at the end.',
      'A detail you saw, मैंने एक लाल छाता देखा, is worth more than another plain event; keep others’ private matters out.',
    ],
    words: [
      { term: 'छाता (chhātā)', means: 'umbrella (m.)', say: 'chhaa-taa' },
      { term: 'लाल (lāl)', means: 'red', say: 'laal' },
      { term: 'सड़क (saṛak)', means: 'road; street (f.)', say: 'su-duk, with a flap' },
      { term: 'ख़ाली (khālī)', means: 'empty', say: 'khaa-lee' },
      { term: 'अकेला (akelā)', means: 'alone (m.)', say: 'u-keh-laa' },
      { term: 'रोकना (roknā)', means: 'to stop (something); to hold up', say: 'rok-naa' },
      { term: 'सीखना (sīkhnā)', means: 'to learn', say: 'seekh-naa' },
      { term: 'सुबह से (subah se)', means: 'since morning', say: 'su-bah seh' },
    ],
    homework: {
      deed: 'Write the full first draft of your Hindi story, twelve to fifteen sentences',
      how: '1. Open your plan and word sheet. 2. Write twelve to fifteen sentences: the scene, the events, one reason, the ending, and one or two details you saw. 3. Two lines each: Devanagari and Roman. 4. Beside each verb note: ने or not, and what it follows. 5. For any missing word write the English in brackets and go on. 6. Save the draft as a file, and keep it for lesson 15.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hind201-15',
    title: 'Your project: check it, record it and make it better',
    minutes: 14,
    goals: [
      'Check your draft four ways: the audit, the swap test, reading aloud, and a second person',
      'Fix the usual slips: ने with going, a wrong ending, and a mismatched pair',
      'Ask a Hindi speaker for help well, and take what they say like a professional',
    ],
    steps: [
      {
        say: 'A draft is not a finished piece. Writers check it with tools they own, with their own voice, and with another person. Today you do all three.',
        board: {
          title: 'HIND 201 · Your project: check',
          lines: [
            '1. The audit: ने and endings',
            '2. The swap test',
            '3. Read aloud and record',
            '4. Ask a speaker',
          ],
        },
      },
      { say: 'First, the audit from lesson eight, now on your own draft. For every verb write: ने or not, what it follows, and what the ending should be.' },
      {
        say: 'Make the audit a small table, one row a sentence. It takes ten minutes for a whole draft, and it catches most mistakes.',
        board: {
          title: 'The audit sheet',
          lines: [
            'Sentence | ने? | follows | ending',
            'मैं स्टेशन पहुँचा | no | me | पहुँचा',
            'मैंने टिकट ख़रीदा | yes | टिकट m. | ख़रीदा',
            'बारिश हो रही थी | — | बारिश f. | रही थी',
          ],
        },
      },
      { phrase: { text: 'मैंने टिकट ख़रीदा', say: 'maiṅne ṭikaṭ kharīdā · mai(n)-neh ti-kut kha-ree-daa', means: 'I bought a ticket' } },
      { say: 'Second, the swap test. Say each line as the other gender. Going verbs change; ने verbs do not. If one misbehaves, you matched the wrong word.' },
      {
        check: {
          ask: 'Your draft says मैंने टिकट ख़रीदी. Your glossary says टिकट is masculine. What do you do?',
          replies: ['Change it to ख़रीदा', 'Change it to मैं टिकट ख़रीदी', 'Leave it, it sounds fine'],
          right: 0,
          why: 'The ने stays, and the verb matches the ticket, which is masculine: ख़रीदा. A sentence that merely sounds fine to you is exactly what the audit exists to question.',
        },
      },
      { say: 'Third, read it aloud and record it on your phone. Listen back and mark every stumble. A stumble often means an ending that does not match.' },
      { speak: { text: 'मैंने कहानी दो बार पढ़ी', say: 'maiṅne kahānī do bār paṛhī · mai(n)-neh ka-haa-nee doh baar pur-hee', means: 'I read the story twice' } },
      { say: 'Check the spelling too: the dots in ज़ and फ़, the nasal marks ँ and ं, the vowel signs. A wrong vowel sign can make a different word.' },
      {
        say: 'Before asking anyone, make sure each sentence stands on its own. Four things should be there, or be understood.',
        board: {
          title: 'Does each sentence stand?',
          lines: [
            'A doer: मैं, मैंने, माँ ने',
            'A thing, if the verb needs one',
            'The verb, usually last',
            'A time word, if it helps',
          ],
        },
      },
      { say: 'Keep the audit honest. If you are unsure of a gender, look the noun up. Guessing is how a wrong ending gets through every check.' },
      { phrase: { text: 'मैंने कहानी फिर से लिखी', say: 'maiṅne kahānī phir se likhī · mai(n)-neh ka-haa-nee fir seh li-khee', means: 'I wrote the story again' } },
      { speak: { text: 'मुझे थोड़ी मदद चाहिए', say: 'mujhe thoṛī madad chāhie · mu-jheh tho-ree mu-dud chaa-hi-eh', means: 'I need a little help' } },
      { speak: { text: 'कृपया मेरी कहानी देखिए', say: 'kripayā merī kahānī dekhiye · kri-pa-yaa meh-ree ka-haa-nee deh-khi-yeh', means: 'Please look at my story' } },
      {
        say: 'Fourth, ask a person. A friend or teacher who speaks Hindi, or a free site for language learners such as HiNative, or the r/hindi forum.',
        board: {
          title: 'Asking a speaker well',
          lines: [
            'Post only the story, no personal details',
            'Ask one clear question about a few sentences',
            '“Does this sound natural?”',
            'Thank them, and change what is clearly right',
          ],
        },
      },
      { phrase: { text: 'कृपया मेरी कहानी देखिए', say: 'kripayā merī kahānī dekhiye · kri-pa-yaa meh-ree ka-haa-nee deh-khi-yeh', means: 'Please look at my story' } },
      { phrase: { text: 'मुझे थोड़ी मदद चाहिए', say: 'mujhe thoṛī madad chāhie · mu-jheh tho-ree mu-dud chaa-hi-eh', means: 'I need a little help' } },
      { say: 'Speakers differ by region and family, and two good ones can disagree. Then ask a third person, and keep the version that is clear.' },
      {
        check: {
          ask: 'A forum reply says your sentence is understandable, but not how people usually say it. What do you do?',
          replies: ['Argue that you are right', 'Ask for the natural version, thank them and learn it', 'Delete the whole project'],
          right: 1,
          why: 'Asking for the natural version is how learners improve. Understandable is good; natural is better, and a polite thanks keeps the helper coming back.',
        },
      },
      { say: 'When a helper corrects you, copy the fixed sentence into your audit table with the reason. Next time the same mistake shows itself before you speak.' },
      { say: 'Last, improve. Count your signposts, your reasons and your details. Add what is missing, and cut any sentence that only repeats one before it.' },
      {
        lab: {
          title: 'The audit at the table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out four sentences from a student’s draft. Three have a mistake. Find them.',
          steps: [
            { do: 'Read the four sentences', see: 'On the sheet: 1. कल मैंने बाज़ार गया।  2. मैंने दो रोटियाँ खाया।  3. वह गाँव में रहता थी।  4. मैं कल बाज़ार गया।' },
            {
              do: 'Fix sentence one',
              ask: 'Sentence one has a mistake. Which is the corrected version?',
              replies: ['कल मैंने बाज़ार गई।', 'कल मैं बाज़ार गया।', 'कल मैंने बाज़ार गए।'],
              right: 1,
              why: 'Going has no object and no ने, so मैंने must go: कल मैं बाज़ार गया.',
            },
            {
              do: 'Fix sentence two',
              ask: 'Sentence two: मैंने दो रोटियाँ खाया. Which is right? (रोटियाँ is feminine plural.)',
              replies: ['मैंने दो रोटियाँ खाया।', 'मैंने दो रोटियाँ खाए।', 'मैंने दो रोटियाँ खाईं।'],
              right: 2,
              why: 'The thing is रोटियाँ, feminine and several, so the verb is खाईं. The first matches a masculine thing, and the second a masculine plural.',
            },
            {
              do: 'Fix sentence three',
              ask: 'Sentence three is about a man: वह गाँव में रहता थी. Which is right?',
              replies: ['वह गाँव में रहता था।', 'वह गाँव में रहती था।', 'वह गाँव में रहते थी।'],
              right: 0,
              why: 'The two pieces of a habit must match. For one man both are masculine singular: रहता था.',
            },
            {
              do: 'Find the correct one',
              ask: 'Which sentence on the sheet was already correct?',
              replies: ['Sentence one', 'None of them', 'Sentence four'],
              right: 2,
              why: 'मैं कल बाज़ार गया is a going verb that follows the man, with no ने. The audit confirms right sentences as well as catching wrong ones.',
            },
          ],
          record: 'Run the audit on your own first five sentences and write down each fix you made.',
          after: 'Three mistakes, three fixes, one clean sentence. That is how a draft gets better.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): I read the story twice.', accept: [...dv('मैंने कहानी दो बार पढ़ी', 'मैंने दो बार कहानी पढ़ी', 'मैंने कहानी दो बार पढ़ ली'), ...rom(MAINE, 'kahani|kahaani|kahanee', 'do', 'baar|bar', 'padhi|padhee|parhi'), ...rom(MAINE, 'do', 'baar|bar', 'kahani|kahaani|kahanee', 'padhi|padhee|parhi')], hint: 'maine kahani do baar …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please look at my story.', accept: [...dv('कृपया मेरी कहानी देखिए', 'कृपया मेरी कहानी देखें', 'कृपया मेरी कहानी देखिये', 'मेरी कहानी देखिए', 'मेरी कहानी देखिए, कृपया'), ...rom('kripya|kripaya|krupya|kirpya', 'meri|merii', 'kahani|kahaani|kahanee', 'dekhiye|dekhie|dekhiyega|dekhen|dekhein'), ...rom('meri|merii', 'kahani|kahaani|kahanee', 'dekhiye|dekhie|dekhiyega|dekhen|dekhein')], hint: 'kripya meri kahani …' } },
      { listen: { text: 'मैंने कहानी दो बार पढ़ी', ask: 'What did you hear?', replies: ['I wrote the story twice', 'I told the story twice', 'I read the story twice'], right: 2, why: 'पढ़ी is “read,” with ने, and कहानी is feminine. दो बार is “twice,” and the verb ends in ई to match the story.' } },
      { note: { prompt: 'Write the audit table for your first five sentences: the sentence, ने or not, what it follows, and the ending it needs. Mark any fix.', example: 'मैंने टिकट ख़रीदा | yes | टिकट m. | ख़रीदा' } },
      { pause: PAUSE },
    ],
    recap: [
      'Check four ways: the audit (ने, the thing, the ending), the swap test, reading aloud and recording, and asking a speaker.',
      'The usual slips: ने with a going verb, an ending that matches the doer, and a habit pair that does not match.',
      'Ask well: post only the story, ask one clear question, thank the helper, and keep what is clearly right.',
      'Then improve: count signposts, reasons and details, add what is missing, and cut what only repeats.',
    ],
    words: [
      { term: 'जाँचना (jāṅchnā)', means: 'to check; to test', say: 'jaa(n)ch-naa' },
      { term: 'सुधारना (sudhārnā)', means: 'to improve; to correct', say: 'su-dhaar-naa' },
      { term: 'मदद (madad)', means: 'help (f.)', say: 'mu-dud' },
      { term: 'आवाज़ (āvāz)', means: 'voice; sound (f.)', say: 'aa-vaaz' },
      { term: 'वाक्य (vākya)', means: 'sentence (m.)', say: 'vaa-kyuh' },
      { term: 'ग़लती (ghaltī)', means: 'mistake (f.)', say: 'ghul-tee' },
      { term: 'कृपया (kripayā)', means: 'please', say: 'kri-pa-yaa' },
      { term: 'फिर से (phir se)', means: 'again', say: 'fir seh' },
      { term: 'पढ़ना (paṛhnā)', means: 'to read; to study', say: 'pur-naa, with a flap' },
    ],
    homework: {
      deed: 'Audit, record and improve your Hindi story, with one speaker’s feedback',
      how: '1. Make the audit table for every sentence of your draft: ने or not, what it follows, the ending. Fix every mismatch. 2. Run the swap test. 3. Read the story aloud, record it on your phone, and listen back once. Mark each stumble and fix its sentence. 4. Ask a Hindi speaker, or post three sentences at the link below with no personal details, and ask “Does this sound natural?” 5. Write the second draft. Keep the audit table and the second draft.',
      link: 'https://hinative.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hind201-16',
    title: 'Your project: finish it, show it and say what you can do',
    minutes: 13,
    goals: [
      'Make a final page and a two-minute recording of your Hindi story',
      'Show it safely, and describe it honestly on a résumé, in a portfolio and in an interview',
      'Choose your next steps for learning Hindi after this class',
    ],
    steps: [
      {
        say: 'Finishing is a skill of its own. Today you make the final page and the final recording, and then you decide where it goes and what you call it.',
        board: {
          title: 'HIND 201 · Your project: finish',
          lines: [
            'The final page',
            'The recording',
            'Showing it, safely',
            'Naming it honestly, and what next',
          ],
        },
      },
      { say: 'The final page has a Hindi title, your first name, the date, your story in Devanagari with Roman letters beneath, and four hard words explained.' },
      {
        say: 'Credit whoever helped you check it. That is good manners, and every professional does it.',
        board: {
          title: 'The final page',
          lines: [
            'शीर्षक (title) · your name · date',
            'The story: Devanagari, with Roman below',
            'Four hard words, with their meanings',
            'Thanks: who helped you check it',
          ],
        },
      },
      { phrase: { text: 'यह मेरी कहानी है', say: 'yah merī kahānī hai · yeh meh-ree ka-haa-nee hai', means: 'This is my story' } },
      { say: 'The recording: a quiet room, the phone a hand’s length from your mouth, a steady pace. Two minutes is plenty. Take three tries and keep the best.' },
      { say: 'If you can, end with a retelling. Put the page down and say the story in your own words for thirty seconds. That is what telling really is.' },
      { phrase: { text: 'आप मेरी कहानी सुनिए', say: 'āp merī kahānī suniye · aap meh-ree ka-haa-nee su-ni-yeh', means: 'Please listen to my story' } },
      { phrase: { text: 'मैंने हिंदी में कहानी सुनाई', say: 'maiṅne hindī meṅ kahānī sunāī · mai(n)-neh hin-dee meh(n) ka-haa-nee su-naa-ee', means: 'I told a story in Hindi' } },
      { speak: { text: 'यह मेरी कहानी है', say: 'yah merī kahānī hai · yeh meh-ree ka-haa-nee hai', means: 'This is my story' } },
      { speak: { text: 'मैंने यह कहानी हिंदी में लिखी', say: 'maiṅne yah kahānī hindī meṅ likhī · mai(n)-neh yeh ka-haa-nee hin-dee meh(n) li-khee', means: 'I wrote this story in Hindi' } },
      { phrase: { text: 'मैंने यह कहानी रिकॉर्ड की', say: 'maiṅne yah kahānī rikārḍ kī · mai(n)-neh yeh ka-haa-nee ri-kord kee', means: 'I recorded this story' } },
      {
        check: {
          ask: 'You record your story and stumble on three words. What is the best next step?',
          replies: ['Delete the recording and quit', 'Post it as it is and hope', 'Practice those three words and record again'],
          right: 2,
          why: 'Three stumbles are three words to practice. Say each one three times, then record again. Finishing well takes a second try, not a perfect first one.',
        },
      },
      { speak: { text: 'धन्यवाद, आपने मेरी मदद की', say: 'dhanyavād, āpne merī madad kī · dhun-ya-vaad, aap-neh meh-ree mu-dud kee', means: 'Thank you, you helped me' } },
      {
        say: 'Showing it. Four places, from private to public. Start private, and go only as far as you are comfortable.',
        board: {
          title: 'Where to show it',
          lines: [
            'A folder on your computer',
            'A teacher, a friend, your family',
            'A portfolio page of your projects',
            'A public profile, with details removed',
          ],
        },
      },
      { say: 'A portfolio is just a page that shows your work to people who may help you: a teacher, a school, an employer. One honest small piece is a good start.' },
      { say: 'Before anything goes online, take out addresses, phone numbers, school names and others’ names unless they agreed. A good story needs none.' },
      {
        say: 'On a résumé, be exact. Do not write “fluent.” Say what you can do: a level you honestly judge, the word “self-assessed,” and the project.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: Hindi (beginner, self-assessed)',
            'Project: wrote and recorded a true story in Hindi',
            'Reviewed by a Hindi speaker (only if true)',
            'Practiced: past tense, interviews, checking a translation',
          ],
        },
      },
      { say: 'Some résumés use CEFR, a scale from A1 to C2. If you use it, say “self-assessed.” Honest and specific beats big and vague.' },
      {
        check: {
          ask: 'Which résumé line is honest for a student who has finished this class?',
          replies: ['Hindi: fluent', 'Hindi: beginner (self-assessed); wrote and recorded a short story in the past tense', 'Hindi: native-level reader and translator'],
          right: 1,
          why: 'It says the level, says how it was judged, and names the real work. The other two claim more than the class has taught, and an interviewer can check.',
        },
      },
      { say: 'In an interview, thirty seconds is enough: what you made, how you checked it, what you learned. For example: the verb follows the thing.' },
      { say: 'Next is HIND 202: the future and opinions. Meanwhile, read a Hindi picture book on StoryWeaver, follow a song’s words, or tell one new story a month.' },
      { translate: { ask: 'Write in Hindi (romanization is fine): This is my story.', accept: [...dv('यह मेरी कहानी है', 'ये मेरी कहानी है', 'यह मेरी कहानी है।'), ...rom('yeh|yah|ye', 'meri|merii', 'kahani|kahaani|kahanee', 'hai|hay')], hint: 'yeh meri …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Thank you, you helped me.', accept: [...dv('धन्यवाद, आपने मेरी मदद की', 'धन्यवाद आपने मेरी मदद की', 'शुक्रिया, आपने मेरी मदद की', 'आपने मेरी मदद की, धन्यवाद'), ...rom('dhanyavad|dhanyawad|dhanyvaad|shukriya', AAPNE, 'meri|merii', 'madad|madat', 'ki|kee'), ...rom(AAPNE, 'meri|merii', 'madad|madat', 'ki|kee', 'dhanyavad|dhanyawad|dhanyvaad|shukriya')], hint: 'dhanyavad, aapne meri …' } },
      { listen: { text: 'मैंने यह कहानी हिंदी में लिखी', ask: 'What did you hear?', replies: ['I read this story in Hindi', 'I wrote this story in Hindi', 'I heard this story in Hindi'], right: 1, why: 'लिखी is “wrote,” with ने, and कहानी is feminine. हिंदी में is “in Hindi.” Reading would be पढ़ी, and hearing सुनी.' } },
      { explain: { ask: 'In your own words: what are the parts of your finished project, and what is the honest way to name it on a résumé?', look: ['story', 'recording', 'honest', 'self-assessed', 'beginner'], model: 'A written story in Hindi with Roman letters, a recording, thanks to my reviewer, and a few hard words. On a résumé I say beginner, self-assessed, and name the project, wrote and recorded a true story in Hindi, instead of claiming fluent.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A finished project is a page (title, name, date, story, hard words, thanks) and a two-minute recording, ideally ending with a retelling.',
      'Show it safely: take out addresses, phone numbers and other people’s names before anything goes online.',
      'Name it honestly: “Hindi (beginner, self-assessed); wrote and recorded a true story in Hindi,” never “fluent.”',
      'In an interview: what you made, how you checked it, what you learned. Then pick a next step: HIND 202, a picture book, a song.',
    ],
    words: [
      { term: 'शीर्षक (shīrshak)', means: 'title; heading (m.)', say: 'sheer-shuk' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-ya-vaad' },
      { term: 'हिंदी (hindī)', means: 'Hindi', say: 'hin-dee' },
      { term: 'रिकॉर्डिंग (rikārḍiṅg)', means: 'recording (f.)', say: 'ri-kor-ding' },
      { term: 'सुनाना (sunānā)', means: 'to tell; to narrate', say: 'su-naa-naa' },
      { term: 'लिखना (likhnā)', means: 'to write', say: 'likh-naa' },
      { term: 'तारीख़ (tārīkh)', means: 'date (f.)', say: 'taa-reekh' },
      { term: 'बहुत (bahut)', means: 'very; much', say: 'bu-hut' },
    ],
    homework: {
      deed: 'Finish your story, record it, and write its résumé line and interview answer',
      how: '1. Make the final page: a Hindi title, your first name, the date, the story in Devanagari with Roman letters beneath, four hard words, and thanks to your reviewer. 2. Record about two minutes. Take three tries and keep the best. 3. Show it to at least one person. Take out any private details first. 4. Write one honest résumé line and a thirty-second interview answer: what you made, how you checked it, what you learned. 5. Write your next step for Hindi. Keep all of it as your portfolio piece.',
      link: 'https://storyweaver.org.in/',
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
  {
    ask: 'Which sentence says “The women used to sing every evening”?',
    replies: ['औरतें हर शाम गाते थे', 'औरतें हर शाम गाती थीं', 'औरतें हर शाम गाती थी', 'औरतें हर शाम गाई थीं'],
    right: 1,
    why: 'Several women, and a habit: both pieces are feminine plural, गाती थीं. गाते थे is for men, and गाती थी is singular.',
  },
  {
    ask: 'A brother and sister, a mixed pair, went to the park. Which sentence is right?',
    replies: ['भाई और बहन पार्क गई', 'भाई और बहन पार्क गया', 'भाई और बहन ने पार्क गए', 'भाई और बहन पार्क गए'],
    right: 3,
    why: 'A mixed group takes the masculine plural: गए. Going has no ने, and गई and गया are singular.',
  },
  {
    ask: 'Which sentence says “She cooked the vegetables”? (सब्ज़ी is feminine.)',
    replies: ['उसने सब्ज़ी बनाई', 'उसने सब्ज़ी बनाया', 'वह सब्ज़ी बनाई', 'उसने सब्ज़ी बनाईं'],
    right: 0,
    why: 'Cooking takes ने, and the verb matches सब्ज़ी, feminine and one: बनाई. बनाया is masculine, बनाईं is plural, and without ने the verb would follow the doer.',
  },
  {
    ask: 'A woman retells your story. Which of her sentences is word for word the same as a man’s? (टिकट is masculine.)',
    replies: ['मैं स्टेशन पहुँची', 'मैं घर गई', 'मैंने टिकट ख़रीदा', 'मैं पैदल चली'],
    right: 2,
    why: 'मैंने टिकट ख़रीदा has ने, so the verb follows the ticket, not the speaker. The other three are going verbs and follow her.',
  },
  {
    ask: 'On a customer desk, which ticket line follows the standards of a log?',
    replies: ['The customer is probably lying about the date.', 'On Tuesday the package reached the city.', 'The courier is lazy and always late.', 'It will certainly arrive tomorrow.'],
    right: 1,
    why: 'It is a checkable fact in order. The others guess at motives, judge a person or promise what no one can know.',
  },
  {
    ask: 'A customer on chat sends you his card PIN “to help.” What should a desk agent do?',
    replies: ['Save it in the ticket', 'Use it to check the payment', 'Ask for his OTP as well', 'Tell him not to share it, and never ask for it'],
    right: 3,
    why: 'A real support desk never asks for a PIN, a password or a payment OTP. Telling him not to share it protects him, and nothing should be saved.',
  },
  {
    ask: 'Which question politely asks an older woman, “When did you come to the city?”',
    replies: ['आप शहर कब आए?', 'आप शहर कब आईं?', 'आप शहर कब आई?', 'तुम शहर कब आया?'],
    right: 1,
    why: 'She is a woman, so the ending is feminine, and आप is polite, so it is plural: आईं. आए is for a man, and आई is singular.',
  },
  {
    ask: 'A machine draft says “बच्चों ने सिक्के देखा.” Your glossary says सिक्का is masculine, and the coins are several. What is the best action?',
    replies: ['Change देखा to देखे', 'Change बच्चों ने to बच्चे', 'Add a second ने', 'Leave it, machines are always right'],
    right: 0,
    why: 'ने is right, but the verb must match the thing, सिक्के, masculine plural: देखे. A machine draft is a start; you check every verb.',
  },
  {
    ask: 'Which is the best story to choose for a first project in Hindi?',
    replies: ['A story of your whole life from birth', 'A friend’s private trouble, with real names', 'A small true story from one day of your life', 'A story from the internet, told as if it were yours'],
    right: 2,
    why: 'It is small, true, yours, and harmless to others. The first is too big, the second shares what is not yours, and the fourth is not honest.',
  },
  {
    ask: 'Which résumé line is honest for a learner who has finished HIND 201?',
    replies: ['Hindi: fluent', 'Hindi: native-level', 'Hindi: expert translator', 'Hindi: beginner (self-assessed); wrote and recorded a short story'],
    right: 3,
    why: 'It names the level, says how it was judged, and shows real work. The others claim far more than one class teaches.',
  },
];

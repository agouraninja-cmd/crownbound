// ITAL 302 — Conversation & Culture. Professor Leandro Quattrocchi, the Trattoria
// Room, the Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The last Italian class: sounding like yourself. Choosing tu or Lei and moving from
// one to the other (diamoci del tu); the fillers and idioms of real talk (allora,
// cioè, boh, insomma, in bocca al lupo); what the common gestures mean, and how
// Italy changes from north to south in food, words and dialect; and one long dinner
// at the trattoria that gathers it all, with the tools for getting unstuck. It builds
// on ITAL 301 and on 201–202's past, opinions and polite forms. The stations: the
// demonstration table (0), the newsstand with Signor Tullio (1), the trattoria table
// with Fiammetta (2).
//
// Pronunciation lines ("say") follow ITAL 101–104, 201, 202 and 301: the stressed
// syllable in capitals; ah eh ee oh oo; ch as in "chin", j as in "jam", sh for sc
// before e and i, ky, ny, ly; a doubled consonant is held, so it is written doubled.
// The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital302-1',
    title: 'Diamoci del tu: moving from Lei to tu',
    minutes: 14,
    goals: [
      'Choose tu or Lei for the person in front of you',
      'Offer, accept and politely decline the switch to tu',
      'Change a whole conversation from Lei to tu: verbs, pronouns, possessives',
    ],
    steps: [
      {
        say: 'Buongiorno! Welcome to ITAL 302. You can read now. Today we start making you sound like yourself, with the smallest word of all.',
        board: {
          title: 'ITAL 302 · Lesson 1: Diamoci del tu',
          lines: [
            'Tu, Lei and voi: who gets which',
            'What changes: verbs, pronouns, possessives',
            'The offer: Possiamo darci del tu?',
            'Accepting, declining, and switching a whole talk',
          ],
        },
      },
      { say: 'Nothing marks a stranger faster than the wrong tu or Lei. And nothing warms a friendship faster than the moment someone says: diamoci del tu.' },
      {
        say: 'You know the basic rule from ITAL 101. Now the details: it depends on age, place and workplace. Here is the safe map.',
        board: {
          title: 'Who gets which',
          lines: [
            'Tu: friends, family, children, students, peers',
            'Lei: older strangers, officials, professors, doctors',
            'A boss: Lei, until you are told otherwise',
            'Voi: two or more people, formal or not',
            'When unsure: Lei, and let them offer tu',
          ],
        },
      },
      { say: 'Young people say tu to nearly everyone their own age at once. A small-town shop may stay formal for years. Watch the other person and follow.' },
      { say: 'Two helpers: salve is a neutral hello when you are unsure. A woman with a degree is often dottoressa, not signora, and a man with one is dottore.' },
      {
        say: 'Remember: Lei looks like “she,” but here it is a polite “you,” for anyone. It takes the lui or lei verb form. Every tu sentence has a Lei twin.',
        board: {
          title: 'The same sentence in tu and Lei',
          lines: [
            'Come ti chiami? · Come si chiama?',
            'Come stai? · Come sta?',
            'Di dove sei? · Di dov’è?',
            'Ti piace? · Le piace?',
            'Il tuo nome · Il Suo nome',
          ],
        },
      },
      { phrase: { text: 'Di dov’è, signora?', say: 'dee doh-VEH, seen-YOH-rah', means: 'Where are you from, ma’am? (Lei)' } },
      {
        say: 'It is not only the verb. The little pronouns and the possessives change too. People forget this part, and it gives them away.',
        board: {
          title: 'Pronouns and possessives',
          lines: [
            'Ti chiamo domani. · La chiamo domani.',
            'Ti do il mio numero. · Le do il mio numero.',
            'con te · con Lei',
            'il tuo caffè · il Suo caffè',
            'tuo, tua · Suo, Sua (capital in writing)',
          ],
        },
      },
      {
        check: {
          ask: 'You want to tell your professor: “I will call you tomorrow.” Which is right?',
          replies: ['Ti chiamo domani.', 'La chiamo domani.', 'Lei chiamo domani.', 'Le chiamo domani.'],
          right: 1,
          why: 'La is the polite “you” as an object. Ti is tu, and Lei is a subject word, not an object. Le chiamo would mean I call them (the women).',
        },
      },
      {
        say: 'Even small commands switch. These five come up every day. The Lei form borrows the present subjunctive, but you only need to memorize them.',
        board: {
          title: 'Small orders: tu · Lei',
          lines: [
            'Scusa! · Scusi!',
            'Senti… · Senta… = Listen…',
            'Guarda! · Guardi!',
            'Siediti. · Si sieda.',
            'Dimmi. · Mi dica. = Tell me.',
          ],
        },
      },
      { phrase: { text: 'Si accomodi, prego.', say: 'see ahk-KOH-moh-dee, PREH-goh', means: 'Please, make yourself comfortable. (Lei)' } },
      { speak: { text: 'Mi scusi, può aiutarmi?', say: 'mee SKOO-zee, PWOH ah-yoo-TAHR-mee', means: 'Excuse me, can you help me? (Lei)' } },
      {
        say: 'Now the switch. The person who is older or higher in rank usually offers it. If you are the younger or junior one, wait.',
        board: {
          title: 'The offer',
          lines: [
            'Possiamo darci del tu? = Can we use tu?',
            'Diamoci del tu! = Let’s use tu!',
            'Può darmi del tu. = You may use tu with me.',
            'Volentieri! · Con piacere! = Gladly!',
            'Dare del tu = to “give” someone the tu',
          ],
        },
      },
      { phrase: { text: 'Preferirei continuare con il Lei.', say: 'preh-feh-ree-REH-ee kohn-tee-noo-AH-reh kohn eel LEH-ee', means: 'I’d prefer to keep using Lei.' } },
      { say: 'Diamoci is diamo, “let’s give,” plus ci, “each other.” You will hear the same idea as ci diamo del tu? Both are friendly, and both are correct.' },
      { phrase: { text: 'Possiamo darci del tu?', say: 'pohs-SYAH-moh DAHR-chee dehl TOO', means: 'Can we use tu with each other?' } },
      {
        check: {
          ask: 'A friend’s father, about seventy, says: “Dammi pure del tu.” What do you do?',
          replies: ['Thank him and use tu from now on', 'Keep saying Lei, to be safe', 'Tell him you prefer Lei', 'Ask him to say it again'],
          right: 0,
          why: 'It is a warm invitation to use tu. Accept it with volentieri or grazie, and then use tu. Staying at Lei would sound cold.',
        },
      },
      { say: 'Once you are on tu, you do not go back. You can decline politely: Preferirei continuare con il Lei, se non Le dispiace. It is allowed, and rare.' },
      { say: 'For two or more people use voi, formal or friendly: Come state? Di dove siete? There is no polite plural that is different, at least in everyday talk.' },
      {
        lab: {
          title: 'Switching with Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta will pretend you are a stranger first. Answer with Lei, and see what happens.',
          steps: [
            { do: 'Hear her greeting', see: 'Fiammetta, teasing, speaks formally: “Buonasera. Come si chiama? E di dov’è?” She is using Lei with you, a stranger.' },
            {
              do: 'Answer and ask back',
              ask: 'You give your name, and then ask where she is from. Which question is right for Lei?',
              replies: ['E tu, di dove sei?', 'E Lei, di dov’è?', 'E di dove sei?'],
              right: 1,
              why: 'She used Lei, so you return it: E Lei, di dov’è? The other two are tu.',
            },
            { do: 'Hear the offer', see: 'Fiammetta waves a hand: “Ma dai, diamoci del tu! A tavola siamo tutti amici.” She just invited you to use tu.' },
            {
              do: 'Accept',
              ask: 'How do you accept?',
              replies: ['Preferisco il Lei.', 'Volentieri! Diamoci del tu.', 'Non capisco.'],
              right: 1,
              why: 'Volentieri is gladly, and diamoci del tu agrees. From now on you say tu.',
            },
            {
              do: 'Ask her a question in tu',
              ask: 'Ask what she thinks of the wine, now in tu.',
              replies: ['Che ne pensa del vino?', 'Che ne pensi del vino?', 'Che ne pensano del vino?'],
              right: 1,
              why: 'Tu takes pensi: che ne pensi? Pensa is Lei, and pensano is they.',
            },
            { do: 'Hear her toast', see: 'She raises her glass: “Cin cin! Vedi? Con il tu è più facile.” (Cheers! See? With tu it’s easier.)' },
          ],
          record: 'Write the same short request twice in Italian: once to a friend, once to your professor.',
          after: 'You went from stranger to friend in four lines. That is what real Italian conversation is like.',
        },
      },
      { translate: { ask: 'Write in Italian: Let’s use tu with each other.', accept: ['Diamoci del tu.', 'diamoci del tu', 'ci diamo del tu', 'possiamo darci del tu', 'diamoci pure del tu'], hint: 'dare del tu, with ci' } },
      { translate: { ask: 'Write in Italian: What is your name? (to a stranger, Lei)', accept: ['Come si chiama?', 'come si chiama', 'come si chiama lei', 'lei come si chiama'], hint: 'Come + si + the “he/she” verb' } },
      { translate: { ask: 'Write in Italian: Where are you from? (to a friend, tu)', accept: ['Di dove sei?', 'di dove sei', 'tu di dove sei', 'di dove sei tu'], hint: 'Di dove + the tu form of essere' } },
      { speak: { text: 'Volentieri! Diamoci del tu.', say: 'voh-lehn-TYEH-ree! DYAH-moh-chee dehl TOO', means: 'Gladly! Let’s use tu.' } },
      { speak: { text: 'Come si chiama? Come ti chiami?', say: 'KOH-meh see KYAH-mah? KOH-meh tee KYAH-mee', means: 'What’s your name? (Lei, then tu)' } },
      {
        listen: {
          text: 'Mi scusi, signora, può aiutarmi?',
          ask: 'Who is the speaker talking to?',
          replies: ['A friend, using tu', 'A woman he does not know, using Lei', 'A group, using voi'],
          right: 1,
          why: 'Mi scusi, signora, and può are Lei forms. A friend would hear scusa and puoi.',
        },
      },
      {
        note: {
          prompt: 'Write one question in Italian to a friend and the same question to a professor. Underline every word that changes.',
          example: 'Come stai? — Come sta? Ti piace il corso? — Le piace il corso?',
        },
      },
      { pause: 'Domande? Any questions about tu, Lei or switching? Ask me, hold V to talk or type it.' },
      { say: 'Next time: the little words of real talk, allora, cioè, boh, and the idioms Italians use. This is how a real conversation sounds.' },
    ],
    recap: [
      'Tu for friends, family and peers. Lei for older strangers, officials, professors and doctors. Voi for two or more people. When unsure, use Lei.',
      'Switch the verb, the pronouns (ti and La, Le), the possessives (tuo and Suo), and small orders (scusa and scusi).',
      'Offer the switch with Possiamo darci del tu? or Diamoci del tu! Accept with Volentieri! The older person usually offers first.',
      'Once you are on tu, you stay on tu. You may politely decline with Preferirei continuare con il Lei.',
    ],
    words: [
      { term: 'dare del tu', means: 'to use tu with someone', say: 'DAH-reh dehl TOO' },
      { term: 'dare del Lei', means: 'to use Lei with someone', say: 'DAH-reh dehl LEH-ee' },
      { term: 'volentieri', means: 'gladly', say: 'voh-lehn-TYEH-ree' },
      { term: 'scusi', means: 'excuse me (Lei)', say: 'SKOO-zee' },
      { term: 'scusa', means: 'excuse me (tu)', say: 'SKOO-zah' },
      { term: 'mi dica', means: 'tell me (Lei), how can I help?', say: 'mee DEE-kah' },
      { term: 'si accomodi', means: 'make yourself comfortable (Lei)', say: 'see ahk-KOH-moh-dee' },
      { term: 'salve', means: 'hello (neutral)', say: 'SAHL-veh' },
      { term: 'signora', means: 'ma’am, Mrs.', say: 'seen-YOH-rah' },
      { term: 'dottoressa', means: 'doctor (woman), also any graduate', say: 'doht-toh-REHS-sah' },
      { term: 'voi', means: 'you (all)', say: 'VOH-ee' },
      { term: 'con piacere', means: 'with pleasure', say: 'kohn pyah-CHEH-reh' },
      { term: 'pure', means: 'go ahead, feel free', say: 'POO-reh' },
    ],
    homework: {
      deed: 'Rewrite a Lei dialogue as tu, and mark every change',
      how: 'Write six lines in which a student meets an older neighbor and speaks Lei. Then rewrite the same six lines as two friends, in tu. Underline every verb, pronoun and possessive that changed. Read both versions aloud.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital302-2',
    title: 'Allora, cioè, boh: fillers and idioms',
    minutes: 14,
    goals: [
      'Use fillers like allora, cioè, boh and insomma in the right place',
      'React naturally: davvero?, ma dai!, macché!',
      'Use idioms whole, such as in bocca al lupo and mi raccomando',
    ],
    steps: [
      {
        say: 'Ciao! Real talk is not tidy. English has “um,” “well,” “you know.” Italian has its own small words, and they are the music of the language.',
        board: {
          title: 'ITAL 302 · Lesson 2: Allora, cioè, boh',
          lines: [
            'Starting and stalling: allora, dunque, beh, cioè',
            'Doubt and “no idea”: boh, mah, insomma, magari',
            'Reacting: davvero?, ma dai!, macché!',
            'Idioms: learn them whole',
          ],
        },
      },
      { say: 'A textbook sentence is correct and flat. Add one or two of these words and the same sentence sounds alive. Learn them like gestures, not like grammar.' },
      {
        say: 'First, the words that start a thought or give you time to think. You will hear allora a hundred times a day.',
        board: {
          title: 'Starting and stalling',
          lines: [
            'allora = so, well then (starting or restarting)',
            'dunque = so, therefore',
            'beh = well…',
            'cioè = I mean, that is',
            'diciamo = let’s say',
          ],
        },
      },
      { phrase: { text: 'Allora, che cosa prendiamo?', say: 'ahl-LOH-rah, keh KOH-zah prehn-DYAH-moh', means: 'So, what are we having?' } },
      { say: 'Allora alone, with a rising voice, is a question: “So? What’s the news?” And allora, dicevo… means “as I was saying.” It is a way back into a story.' },
      {
        say: 'Now the shrugs. Italians say boh with a shrug and open palms. It means “no idea.” Mah is a doubtful “well.” Insomma can mean so-so.',
        board: {
          title: 'Doubt and “no idea”',
          lines: [
            'Boh. = No idea. (a shrug in one word)',
            'Mah… = Hmm, I’m not sure…',
            'Insomma. = So-so. (How was the exam? Insomma.)',
            'Magari! = I wish! · Maybe',
            'Che ne so? = How should I know?',
          ],
        },
      },
      { say: 'Waiters say ecco, “here you are,” as they put your plate down. It also means “there it is” or “that’s it.” You say it back with a nod: Ecco, grazie.' },
      { speak: { text: 'Boh, non lo so.', say: 'BOH, nohn loh SOH', means: 'No idea, I don’t know.' } },
      { speak: { text: 'Com’è andato l’esame? — Insomma.', say: 'koh-MEH ahn-DAH-toh leh-ZAH-meh? een-SOHM-mah', means: 'How did the exam go? — So-so.' } },
      {
        check: {
          ask: 'Fiammetta asks how your exam went. You shrug and say “Insomma.” What did you say?',
          replies: ['It went great', 'It went so-so', 'It went terribly and I quit', 'I don’t know who took it'],
          right: 1,
          why: 'Insomma, with a shrug and a wobble of the hand, means so-so. It is a polite way to say not great, not terrible.',
        },
      },
      {
        say: 'Next, how to react. When someone tells you something, a short reaction keeps them talking. These six are everywhere.',
        board: {
          title: 'Reacting',
          lines: [
            'Davvero? = Really?',
            'Ma dai! = No way! · Come on!',
            'Macché! = No way! Not at all!',
            'Già. = Right. Yes, indeed.',
            'Vabbè = OK, never mind · Pazienza = oh well',
          ],
        },
      },
      { phrase: { text: 'Ma dai, davvero? Non ci credo!', say: 'mah DAH-ee, dah-VEHR-roh? nohn chee KREH-doh', means: 'No way, really? I don’t believe it!' } },
      {
        check: {
          ask: 'Your friend says she ran ten kilometers this morning. You are impressed. Best reaction?',
          replies: ['Pazienza.', 'Vabbè.', 'Ma dai, davvero?', 'Boh.'],
          right: 2,
          why: 'Ma dai, davvero? shows surprise and invites her to say more. Pazienza and vabbè are shrugs, and boh means you do not know.',
        },
      },
      {
        say: 'Now idioms. An idiom means something other than its words. Learn each one whole, with its meaning, and never translate it word for word.',
        board: {
          title: 'Idioms for every day',
          lines: [
            'In bocca al lupo! → Crepi! (good luck → thanks)',
            'Non vedo l’ora di… = I can’t wait to…',
            'Mi raccomando! = Please do · I’m counting on you',
            'Essere al verde = to be broke',
            'Costare un occhio della testa = to cost a fortune',
          ],
        },
      },
      { say: 'In bocca al lupo, “into the wolf’s mouth,” means good luck. The traditional answer is crepi, “may it die.” Grazie is said to bring bad luck.' },
      { phrase: { text: 'In bocca al lupo per l’esame! — Crepi!', say: 'een BOHK-kah ahl LOO-poh pehr leh-ZAH-meh! — KREH-pee', means: 'Good luck on the exam! — Thanks!' } },
      {
        check: {
          ask: 'Before your interview, a friend says “In bocca al lupo!” What do you answer?',
          replies: ['Crepi!', 'Grazie mille!', 'Salute!', 'Boh!'],
          right: 0,
          why: 'The reply is crepi, “may the wolf die.” It keeps the luck. A plain grazie is said to bring bad luck.',
        },
      },
      { phrase: { text: 'Non vedo l’ora di vederti!', say: 'nohn VEH-doh LOH-rah dee veh-DEHR-tee', means: 'I can’t wait to see you!' } },
      { say: 'Mi raccomando is useful everywhere: “please make sure,” “I’m counting on you.” You hear it at every goodbye: Ciao, e mi raccomando!' },
      { say: 'Use fillers sparingly: one a sentence at most. Young people add tipo, “like.” Do not open every sentence with one.' },
      {
        lab: {
          title: 'Chatting with Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta wants to chat, and nobody speaks to her in tidy sentences. Answer like a person, not a book.',
          steps: [
            { do: 'Hear her opening', see: 'Fiammetta leans in: “Allora? Com’è andata la settimana?” She said allora to start the talk and asked how your week went.' },
            {
              do: 'Answer so-so',
              ask: 'Your week was so-so. Which reply fits?',
              replies: ['Magari!', 'Insomma… così così.', 'Macché!'],
              right: 1,
              why: 'Insomma and così così both say so-so. Magari means I wish, and macché is a strong no.',
            },
            { do: 'Hear her story', see: 'She says: “Cioè, ho cominciato un corso di cucina, tipo due settimane fa.” Cioè and tipo are fillers here: “I mean, like two weeks ago.”' },
            {
              do: 'Say you don’t know',
              ask: 'She asks where her phone is. You have no idea. What do you say?',
              replies: ['Boh! Non lo so.', 'Davvero?', 'In bocca al lupo!'],
              right: 0,
              why: 'Boh, non lo so is the shrug: no idea. Davvero is a reaction to news, and in bocca al lupo wishes luck.',
            },
            {
              do: 'Wish her luck',
              ask: 'She has an exam tomorrow. Wish her luck.',
              replies: ['Mi raccomando!', 'In bocca al lupo!', 'Pazienza!'],
              right: 1,
              why: 'In bocca al lupo is the wish. Mi raccomando asks someone to be careful, and pazienza means oh well.',
            },
            { do: 'Hear her answer', see: 'She cries “Crepi!” and not grazie, and winks. “Hai imparato.” (You have learned.) Then she clinks her glass: “Cin cin!”' },
          ],
          record: 'Write a two-line chat in Italian that uses allora, insomma and one reaction like ma dai.',
          after: 'Listen to yourself: a few small words made you sound like someone who lives here.',
        },
      },
      { speak: { text: 'Allora, che cosa prendiamo?', say: 'ahl-LOH-rah, keh KOH-zah prehn-DYAH-moh', means: 'So, what are we having?' } },
      { translate: { ask: 'Write in Italian: Good luck! (the idiom)', accept: ['In bocca al lupo!', 'in bocca al lupo'], hint: 'in bocca … lupo' } },
      { translate: { ask: 'Write in Italian: I can’t wait to see you.', accept: ['Non vedo l’ora di vederti.', 'non vedo l’ora di vederti', 'non vedo l\'ora di vederti', 'non vedo lora di vederti', 'non vedo l’ora di rivederti', 'non vedo l’ora di vederla', 'non vedo l’ora di vedervi'], hint: 'Non vedo l’ora di + the infinitive' } },
      {
        listen: {
          text: 'Com’è il ristorante? — Insomma, niente di speciale.',
          ask: 'What does she think of the restaurant?',
          replies: ['It is nothing special', 'It is excellent', 'It is too expensive'],
          right: 0,
          why: 'Insomma, niente di speciale: so-so, nothing special. It is a gentle way to say it was not great.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you answer “in bocca al lupo” with “crepi,” and not “grazie”?',
          look: ['wolf', 'crepi', 'luck', 'grazie'],
          model: 'In bocca al lupo is a wish for good luck. The answer is crepi, “may the wolf die.” Saying grazie is believed to bring bad luck, so Italians never answer that way.',
        },
      },
      { pause: 'Domande? Any questions about fillers, reactions or idioms? Ask me, hold V to talk or type it.' },
      { say: 'Next time: the hands. Half of an Italian conversation is not in the words, and the other half changes from city to city.' },
    ],
    recap: [
      'To start or stall: allora, dunque, beh, cioè, diciamo. To shrug: boh, mah, insomma, magari. One filler a sentence is enough.',
      'To react: davvero?, ma dai!, macché!, già, vabbè, pazienza. A short reaction keeps people talking.',
      'Learn idioms whole: in bocca al lupo (answer: crepi), non vedo l’ora di, mi raccomando, al verde, un occhio della testa.',
      'Never answer in bocca al lupo with grazie. The answer is crepi.',
    ],
    words: [
      { term: 'allora', means: 'so, well then', say: 'ahl-LOH-rah' },
      { term: 'cioè', means: 'I mean, that is', say: 'choh-EH' },
      { term: 'boh', means: 'no idea', say: 'BOH' },
      { term: 'mah', means: 'hmm, I’m not sure', say: 'MAH' },
      { term: 'insomma', means: 'so-so, in short', say: 'een-SOHM-mah' },
      { term: 'magari', means: 'I wish, maybe', say: 'mah-GAH-ree' },
      { term: 'davvero', means: 'really', say: 'dahv-VEH-roh' },
      { term: 'ma dai', means: 'no way, come on', say: 'mah DAH-ee' },
      { term: 'vabbè', means: 'OK, never mind', say: 'vahb-BEH' },
      { term: 'pazienza', means: 'oh well', say: 'paht-SYEHN-tsah' },
      { term: 'in bocca al lupo', means: 'good luck', say: 'een BOHK-kah ahl LOO-poh' },
      { term: 'crepi', means: 'thanks (reply to good luck)', say: 'KREH-pee' },
      { term: 'non vedo l’ora di', means: 'I can’t wait to', say: 'nohn VEH-doh LOH-rah dee' },
      { term: 'mi raccomando', means: 'please make sure', say: 'mee rahk-koh-MAHN-doh' },
    ],
    homework: {
      deed: 'Tally the fillers in fifteen minutes of real Italian speech',
      how: 'Find an Italian interview, podcast or video online. Listen for fifteen minutes and tally every allora, cioè, boh, insomma, magari and dai. Then write three sentences of your own that use one filler each, and say them aloud.',
      link: 'https://www.raiplay.it/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital302-3',
    title: 'Gestures, regions and dialects: Italy north to south',
    minutes: 14,
    goals: [
      'Read and use common gestures, and avoid the rude ones',
      'Place famous cities and dishes from north to south',
      'Explain how standard Italian and the dialects live together',
    ],
    steps: [
      {
        say: 'Buongiorno! Look at the exhibit, the hands that talk. In Italy a gesture can be a whole sentence. Today you learn the hands, and then the map.',
        board: {
          title: 'ITAL 302 · Lesson 3: Hands, regions, dialects',
          lines: [
            'Gestures you will see every day',
            'Italy from north to south: cities, regions, food',
            'Standard Italian and the dialects',
            'Small differences in words',
          ],
        },
      },
      { say: 'Many Italians cannot say a long sentence with their hands still. It is not rude and it is not nervous. It is just how the language is spoken.' },
      {
        say: 'Here are five gestures you will see within an hour of arriving. I will name the words that go with each.',
        board: {
          title: 'Five gestures to read',
          lines: [
            'Fingertips pinched, bobbed: Che vuoi? / Ma che dici?',
            'Finger twisted in the cheek: Buonissimo!',
            'Kissed fingertips, opened: Perfetto! / Che bontà!',
            'Back of the fingers flicked under the chin: I don’t care',
            'Palm down, fingers scooping: Vieni qui. (come here)',
          ],
        },
      },
      { phrase: { text: 'Ma che dici?', say: 'mah keh DEE-chee', means: 'What are you saying? / What do you mean?' } },
      { phrase: { text: 'Che c’è? Che vuoi?', say: 'keh CHEH? keh VWOH-ee', means: 'What is it? What do you want?' } },
      { phrase: { text: 'Vieni qui!', say: 'VYEH-nee KWEE', means: 'Come here!' } },
      { say: 'Careful with the last one. Palm down and fingers scooping means “come here.” To an American it can look like “go away.” Watch the direction.' },
      { say: 'The horns, index and little finger raised, insult a person they point at. Pointed down, they ward off bad luck. Skip them until you are sure.' },
      {
        check: {
          ask: 'After your first bite of the soup, you twist a finger into your cheek. What are you saying?',
          replies: ['It is delicious', 'I am full', 'It is too hot', 'I don’t like it'],
          right: 0,
          why: 'A finger twisted into the cheek means the food is delicious. It is a compliment to the cook, the one the room exhibit mentions.',
        },
      },
      {
        lab: {
          title: 'Reading the hands',
          at: 0,
          intro: 'Come to the demonstration table. I will show you the gestures. You tell me what each one says, as you would on the street.',
          steps: [
            { do: 'Pinch your fingertips and bob your hand', see: 'Fiammetta, across the room, answers at once: “Che c’è? Che vuoi?” The gesture is a question: what do you want?' },
            {
              do: 'Read a driver’s gesture',
              ask: 'A driver bobs his pinched fingertips at another car. What is he saying?',
              replies: ['What do you want? What are you doing?', 'Thank you', 'Wait here'],
              right: 0,
              why: 'The pinched, bobbing hand asks what on earth you want or are doing. It is a question, and not a friendly one in traffic.',
            },
            {
              do: 'Flick the chin',
              ask: 'You ask a friend to pay. He flicks the back of his fingers under his chin. What now?',
              replies: ['He will gladly pay', 'He says no and does not care', 'He is thinking about it'],
              right: 1,
              why: 'The chin flick is a dismissal: no, I don’t care. It is not a rude insult between friends, but be careful with strangers.',
            },
            {
              do: 'Read a host’s hand',
              ask: 'Your host, palm down, scoops the air toward himself. What should you do?',
              replies: ['Go away', 'Come over', 'Stay still'],
              right: 1,
              why: 'Palm down with a scooping motion means come here. It is the way Italians wave someone over.',
            },
            { do: 'Kiss your fingertips', see: 'You kiss your fingertips and open them toward the plate. Fiammetta nods: “Perfetto! Un vero italiano.” (Perfect! A real Italian.)' },
          ],
          record: 'Write three gestures and what each means, in Italian if you can.',
          after: 'You can now read the hands of the room. Use them with a smile and with the words.',
        },
      },
      {
        say: 'Now the map. Italy has twenty regions, each with its own food, accent and pride. Italians even have a word for it: campanilismo.',
        board: {
          title: 'North to south',
          lines: [
            'North: Milano (Lombardia), Torino (Piemonte), Venezia (Veneto)',
            'Center: Firenze (Toscana), Roma (Lazio)',
            'South: Napoli (Campania), Bari (Puglia)',
            'Islands: Sicilia (Palermo), Sardegna (Cagliari)',
            'Il Mezzogiorno = the South',
          ],
        },
      },
      { say: 'Campanilismo comes from campanile, the bell tower. It means love for the town within sound of your own bells. Ask where the best ragù is, and watch.' },
      {
        say: 'Food changes by place. Traditionally the north leans on butter, rice and polenta, and the south on olive oil, tomatoes and dried pasta.',
        board: {
          title: 'A dish, a place',
          lines: [
            'Risotto alla milanese — Milano',
            'Pesto alla genovese — Genova',
            'Tortellini, tagliatelle — Bologna, Emilia-Romagna',
            'Carbonara — Roma',
            'Pizza margherita — Napoli',
          ],
        },
      },
      { phrase: { text: 'Di dove sei? — Sono di Napoli, ma abito a Milano.', say: 'dee DOH-veh SEH-ee? SOH-noh dee NAH-poh-lee, mah AH-bee-toh ah mee-LAH-noh', means: 'Where are you from? — I’m from Naples, but I live in Milan.' } },
      {
        check: {
          ask: 'Which pairing of dish and city is right?',
          replies: ['Pizza margherita — Genova', 'Pesto alla genovese — Roma', 'Risotto alla milanese — Milano', 'Carbonara — Torino'],
          right: 2,
          why: 'Risotto alla milanese is from Milan. Pesto is from Genoa, carbonara from Rome, and pizza margherita from Naples.',
        },
      },
      {
        lab: {
          title: 'The newsstand: papers from every city',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio has papers from all over Italy. A paper often says where its readers live.',
          steps: [
            { do: 'Look at the rack', see: 'Tullio shows four papers, each tied to a place: La Stampa is Turin’s, Il Mattino is Naples’, Il Gazzettino is Venice’s and Il Messaggero is Rome’s.' },
            {
              do: 'Pick a Neapolitan’s paper',
              ask: 'Which paper would a Neapolitan read at breakfast?',
              replies: ['Il Mattino', 'La Stampa', 'Il Gazzettino'],
              right: 0,
              why: 'Il Mattino is the paper of Naples. La Stampa is Turin’s, and Il Gazzettino belongs to Venice and the Veneto.',
            },
            {
              do: 'Place Rome',
              ask: 'Il Messaggero is the paper of Rome. In which part of Italy is Rome?',
              replies: ['The North', 'The Center', 'The South'],
              right: 1,
              why: 'Rome, in Lazio, is in central Italy. Milan and Turin are in the North, and Naples is in the South.',
            },
            { do: 'Hear his joke', see: 'Tullio smiles: “Il giornale che compri dice di dove sei.” (The paper you buy tells where you are from.) That is campanilismo, even at the newsstand.' },
          ],
          record: 'Choose an Italian city and write its region, one dish and the part of Italy it is in.',
          after: 'Cities, newspapers, dishes: the map is starting to have a taste.',
        },
      },
      {
        say: 'Now the language. Standard Italian grew from the Florentine of Dante, who finished the Divine Comedy around 1320. You can still read him.',
        board: {
          title: 'Italian and its dialects',
          lines: [
            'Standard Italian grew from Dante’s Florentine (about 1320)',
            'Dialects: Neapolitan, Sicilian, Venetian, Milanese…',
            'Italy became one country in 1861; school and TV spread Italian',
            'Words differ: anguria (north) · cocomero (center, south)',
            'babbo (Tuscany) · papà = dad',
          ],
        },
      },
      { say: 'Dialects are not bad Italian. They are local languages that grew from Latin beside it, and many are very different. Many people use both.' },
      { say: 'Even ciao is local: it comes from Venetian s-ciào, “your servant,” from the word for slave. It spread across Italy and then the world.' },
      {
        check: {
          ask: 'Your host in Naples says a phrase in dialect you do not understand. What is the best response?',
          replies: ['Tell him dialect is not real Italian', 'Smile and ask politely for it in Italian', 'Leave the table', 'Answer in English'],
          right: 1,
          why: 'Dialect is the host’s home language, and he will happily switch to Italian. A warm smile and a polite request is the right move.',
        },
      },
      { translate: { ask: 'Write in Italian: I am from Rome.', accept: ['Sono di Roma.', 'sono di roma', 'io sono di roma'], hint: 'Sono + di + the city' } },
      { translate: { ask: 'Write in Italian: Where are you from? (to a stranger, Lei)', accept: ['Di dov’è?', 'di dov’è', 'di dov\'è', 'di dove è', 'di dove e', 'lei di dov’è', 'lei di dove è', 'di dov’è lei', 'di dove è lei'], hint: 'Di + dove + è' } },
      { speak: { text: 'Buonissimo!', say: 'bwoh-NEES-see-moh', means: 'Delicious!' } },
      { speak: { text: 'Sono di Napoli, ma abito a Milano.', say: 'SOH-noh dee NAH-poh-lee, mah AH-bee-toh ah mee-LAH-noh', means: 'I’m from Naples, but I live in Milan.' } },
      { speak: { text: 'Che bontà!', say: 'keh bohn-TAH', means: 'How good it is!' } },
      {
        listen: {
          text: 'Al nord si mangia il risotto; al sud, la pasta.',
          ask: 'What is the speaker comparing?',
          replies: ['Food in the north and south', 'Cities and villages', 'Weather in winter'],
          right: 0,
          why: 'Al nord is in the north and al sud is in the south. Si mangia means one eats: rice in the north and pasta in the south, in the old stereotype.',
        },
      },
      {
        note: {
          prompt: 'Choose an Italian city you would like to visit. Write its region, one dish, and one gesture you could use there.',
          example: 'Napoli, Campania: pizza margherita. Gesture: kissed fingertips for Perfetto!',
        },
      },
      { pause: 'Domande? Any questions about gestures, regions or dialects? Ask me, hold V to talk or type it.' },
      { say: 'Next time is the last: a long dinner at the trattoria. Everything you have learned in the series, and what to do when you get stuck.' },
    ],
    recap: [
      'Gestures: pinched fingertips ask what you want, a cheek twist is delicious, a chin flick is I don’t care, palm-down scooping is come here.',
      'Twenty regions: North (Milano, Torino, Venezia), Center (Firenze, Roma), South (Napoli, Bari), the islands. Il Mezzogiorno is the South.',
      'Dishes follow places: risotto alla milanese, pesto alla genovese, carbonara in Roma, pizza in Napoli. Campanilismo is pride in your own town.',
      'Standard Italian grew from Florentine. Dialects are local languages beside it. Some words differ by region, like anguria and cocomero.',
    ],
    words: [
      { term: 'il gesto', means: 'the gesture', say: 'eel JEH-stoh' },
      { term: 'le mani', means: 'the hands', say: 'leh MAH-nee' },
      { term: 'buonissimo', means: 'delicious', say: 'bwoh-NEES-see-moh' },
      { term: 'la regione', means: 'the region', say: 'lah reh-JOH-neh' },
      { term: 'il Nord', means: 'the North', say: 'eel NOHRD' },
      { term: 'il Centro', means: 'the Center', say: 'eel CHEHN-troh' },
      { term: 'il Sud', means: 'the South', say: 'eel SOOD' },
      { term: 'il Mezzogiorno', means: 'the South of Italy', say: 'eel meht-tsoh-JOHR-noh' },
      { term: 'il dialetto', means: 'the dialect', say: 'eel dee-ah-LEHT-toh' },
      { term: 'il campanilismo', means: 'pride in one’s own town', say: 'eel kahm-pah-nee-LEEZ-moh' },
      { term: 'il cocomero', means: 'watermelon (center, south)', say: 'eel koh-KOH-meh-roh' },
      { term: 'l’anguria', means: 'watermelon (north)', say: 'lahn-GOO-ryah' },
      { term: 'babbo', means: 'dad (Tuscany)', say: 'BAHB-boh' },
      { term: 'ciao', means: 'hi, bye', say: 'CHAH-oh' },
    ],
    homework: {
      deed: 'Plan an Italian food trip from north to south',
      how: 'List five Italian cities from north to south. Beside each, write one traditional dish and its region, checking an Italian source. Write a sentence for each: “A Bologna mangio…” Then practice three gestures in a mirror and say the words that go with them.',
      link: 'https://www.italia.it/en',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital302-4',
    title: 'A real conversation: a long dinner at the trattoria',
    minutes: 14,
    goals: [
      'Hold a conversation through arriving, ordering, talking and paying',
      'Recover when you get stuck, and keep going in Italian',
      'Bring together tu and Lei, fillers, opinions, the past and plans',
    ],
    steps: [
      {
        say: 'Buonasera! This is the last lesson of the series. A long dinner is where Italians do much of their living. Nobody hurries. Use everything.',
        board: {
          title: 'ITAL 302 · Lesson 4: A long dinner',
          lines: [
            'When you are stuck: the tools',
            'The dinner, in order: arrive, order, toast, pay',
            'Your toolbox from every lesson',
            'A real dinner with Fiammetta',
          ],
        },
      },
      { say: 'The most important skill in a conversation is not perfect Italian. It is what you do the moment you get stuck. So I start there.' },
      {
        say: 'Here are five lifelines. Learn them first. Italians love to help, and these tell them how.',
        board: {
          title: 'When you are stuck',
          lines: [
            'Come si dice… in italiano? = How do you say… in Italian?',
            'Non ho capito. Puoi ripetere? (Lei: Può ripetere?)',
            'Più lentamente, per favore. = More slowly, please.',
            'Che cosa vuol dire…? = What does… mean?',
            'Non so come dirlo. Cioè… (then describe it)',
          ],
        },
      },
      { phrase: { text: 'Come si dice “fork” in italiano?', say: 'KOH-meh see DEE-cheh “fork” een ee-tah-LYAH-noh', means: 'How do you say “fork” in Italian?' } },
      { say: 'If the word will not come, describe it: Quella cosa che si usa per mangiare la pasta. Someone will say forchetta, and you have learned a word.' },
      { phrase: { text: 'Scusa, non ho capito. Puoi ripetere, per favore?', say: 'SKOO-zah, nohn oh kah-PEE-toh. PWOH-ee ree-peh-TEH-reh, pehr fah-VOH-reh', means: 'Sorry, I didn’t understand. Can you repeat, please?' } },
      {
        check: {
          ask: 'Your host speaks fast and you catch nothing. What do you say?',
          replies: ['Boh.', 'Scusa, non ho capito. Puoi ripetere più lentamente?', 'Magari!', 'Insomma.'],
          right: 1,
          why: 'Say what happened, and ask for help. Boh and insomma do not ask for anything, and magari means I wish.',
        },
      },
      {
        say: 'A dinner has a shape. Learn the words for each stage, and you will always know what comes next.',
        board: {
          title: 'The dinner, in order',
          lines: [
            'Arrive: Ho prenotato a nome… · Un tavolo per due',
            'Order: Per me… · Prendo… · Cosa mi consiglia?',
            'Toast: Buon appetito! — Altrettanto! · Cin cin! · Salute!',
            'Compliment: È squisito! · Complimenti al cuoco!',
            'Pay: Il conto, per favore. · Offro io! · Alla romana?',
          ],
        },
      },
      { phrase: { text: 'Cosa mi consiglia?', say: 'KOH-zah mee kohn-SEE-lyah', means: 'What do you recommend? (Lei)' } },
      { say: 'Small talk is family, travel, work and, above all, food. Mopping up sauce with bread, fare la scarpetta, is a compliment to the cook among friends.' },
      {
        say: 'And you already have a toolbox from the whole series. Use it. Say one thing from each part, and you are in a real conversation.',
        board: {
          title: 'Your toolbox',
          lines: [
            'The past: Ieri sono andato/a… · Ho mangiato… (ITAL 201)',
            'Opinions: Secondo me… · Sono d’accordo (ITAL 202)',
            'Plans, polite: Domani andrò… · Vorrei… (ITAL 202)',
            'Fillers: allora, cioè, insomma, magari (lesson 2)',
            'Tu or Lei: offer the switch (lesson 1)',
          ],
        },
      },
      { phrase: { text: 'Secondo me il tiramisù è il migliore. E tu, che ne pensi?', say: 'seh-KOHN-doh MEH eel tee-rah-mee-SOO EH eel meel-YOH-reh. eh TOO, keh neh PEHN-see', means: 'In my opinion tiramisù is the best. And you, what do you think?' } },
      {
        check: {
          ask: 'Fiammetta says: “Raccontami la tua giornata.” Which answer tells about today?',
          replies: ['Oggi ho studiato e sono andato in biblioteca.', 'Domani vado in biblioteca.', 'Studierò tutto il giorno.', 'Mi piace studiare.'],
          right: 0,
          why: 'She asks about your day, so use the past: ho studiato, sono andato. The others are the future or a general opinion.',
        },
      },
      { say: 'A good talk is half questions. Che ne pensi? E tu? Raccontami! Questions keep Italians talking, and they keep you learning.' },
      { say: 'Fillers help when you are stuck too. Allora, cioè… buy you a second to find the word. Use them as a bridge, not a crutch.' },
      { say: 'Paying has its own manners. Someone may say Offro io, “it’s on me.” Argue lightly, accept, and say: La prossima volta offro io. Next time it’s mine.' },
      {
        check: {
          ask: 'The bill arrives. A friend says “Facciamo alla romana.” What does he suggest?',
          replies: ['Everyone pays for their own dishes', 'He pays for everybody', 'Everyone pays an equal share', 'Nobody pays tonight'],
          right: 2,
          why: 'Alla romana means the bill is split equally, no matter who ate what. Offro io would be the treat.',
        },
      },
      { say: 'Go to the trattoria table. Fiammetta saved you a seat. The carafe is out. Treat it as a real dinner, and when you get stuck, use a lifeline.' },
      {
        lab: {
          title: 'A long dinner with Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta has a seat for you and the carafe is out. Treat it as a real dinner, and keep going.',
          steps: [
            {
              do: 'Arrive and sit',
              ask: 'Fiammetta says “Siediti, siediti!” What does she want you to do?',
              replies: ['Stand up', 'Hurry up', 'Sit down'],
              right: 2,
              why: 'Siediti is the tu command from sedersi: sit down. It is a warm welcome.',
            },
            {
              do: 'Order',
              ask: 'You want lasagna to start and fish after it. Which is right?',
              replies: ['Prendo le lasagne come primo e il pesce come secondo.', 'Prendo il pesce come primo e le lasagne come secondo.', 'Prendo le lasagne come dolce e il pesce come primo.'],
              right: 0,
              why: 'Pasta dishes like lasagne are the primo, and fish is a secondo. Only the first answer puts them in the right courses.',
            },
            {
              do: 'Tell her about your day',
              ask: 'Fiammetta asks: “Com’è andata la giornata?” Which answer sounds natural?',
              replies: ['Boh, non lo so mai.', 'Domani andrò in biblioteca.', 'Insomma… ho studiato tutto il giorno, ma tutto bene.'],
              right: 2,
              why: 'It uses the filler insomma and the past, ho studiato. The other answers are a shrug and the future.',
            },
            {
              do: 'Disagree about dessert',
              ask: 'She says tiramisù is the best dessert. You prefer panna cotta. How do you say so politely?',
              replies: ['Hai torto!', 'Capisco, ma per me la panna cotta è più buona.', 'Non lo so, boh.'],
              right: 1,
              why: 'Capisco, ma per me… shows you listened, then gives your view. Hai torto is blunt, and boh gives no opinion.',
            },
            {
              do: 'Get unstuck',
              ask: 'She says you must “fare la scarpetta.” You do not know it. What do you say?',
              replies: ['Non parlo italiano.', 'Che cosa vuol dire “scarpetta”?', 'Scarpetta, boh.'],
              right: 1,
              why: 'Che cosa vuol dire…? is the lifeline. Fare la scarpetta is mopping up the sauce with a piece of bread, and she will show you.',
            },
            {
              do: 'Pay',
              ask: 'The bill arrives. Fiammetta says “Offro io!” You want to be polite. What do you say?',
              replies: ['Va bene, ciao.', 'Grazie! La prossima volta offro io.', 'No, paga lui.'],
              right: 1,
              why: 'Thank her and promise the next one. It keeps the friendship going.',
            },
          ],
          record: 'Write three lines in Italian you would like to say at a real dinner in Italy.',
          after: 'That was a conversation, not an exercise. You were stuck once and kept going. That is what speaking a language is.',
        },
      },
      {
        code: {
          title: 'Write the dinner',
          kind: 'write',
          prompt: 'Write a short dinner conversation between you and Fiammetta, in tu. Include an order, an opinion, a story about your day in the past, and one lifeline for when you are stuck.',
          starter: 'Fiammetta: Siediti, siediti! Come stai?\nIo: ',
          tests: [
            { name: 'Between 45 and 160 words', words: [45, 160] },
            { name: 'Orders or asks (vorrei, prendo, per me)', uses: '\\b(vorrei|prendo|per me)\\b', flags: 'i' },
            { name: 'Gives an opinion (secondo me, per me, penso che)', uses: '\\b(secondo me|per me|penso che|credo che|a mio parere)', flags: 'i' },
            { name: 'Tells about your day in the past (ho studiato, sono andato)', uses: '\\b(ho|ha|abbiamo|sono|siamo) (?!capito\\b)(\\w+(ato|ata|uto|uta|ito|ita)|fatto|visto|letto|preso|scritto|detto|messo)\\b', flags: 'i' },
            { name: 'Gets unstuck (non ho capito, ripetere, vuol dire, come si dice)', uses: '(non ho capito|ripetere|vuol dire|come si dice)', flags: 'i' },
            { name: 'Stays in tu: no Lei, no scusi, no come sta', lacks: '\\b(lei|scusi|come sta)\\b', flags: 'i' },
          ],
          hints: [
            'Start with an order: “Vorrei le lasagne, per favore.”',
            'Add an opinion and a story: “Secondo me…” and “Oggi ho studiato in biblioteca e sono andato al mercato.”',
            'Add a lifeline: “Scusa, non ho capito: che cosa vuol dire “scarpetta”?”',
          ],
          solution: 'Fiammetta: Siediti, siediti! Come stai?\nIo: Bene, grazie! Vorrei le lasagne, per favore. Secondo me sono il piatto migliore del menu.\nFiammetta: Raccontami la tua giornata.\nIo: Allora, oggi ho studiato in biblioteca e poi sono andato al mercato con un amico.\nFiammetta: Ah, che bello! Vuoi anche un dolce?\nIo: Sì, ma scusa, non ho capito una parola: che cosa vuol dire “scarpetta”?\nFiammetta: Fare la scarpetta vuol dire pulire il piatto con il pane!',
          review: 'A good dialogue sounds like two friends: tu throughout, an order, an opinion, a story in the past, and a lifeline when stuck. Fillers like allora are a plus.',
          after: 'You just wrote a whole dinner in Italian. That is the real test of a language, and you passed it.',
        },
      },
      { translate: { ask: 'Write in Italian: The bill, please.', accept: ['Il conto, per favore.', 'il conto, per favore', 'il conto per favore', 'il conto per piacere', 'il conto, per piacere'], hint: 'il + the word for the bill + per favore' } },
      { translate: { ask: 'Write in Italian: It’s my treat!', accept: ['Offro io!', 'offro io', 'pago io', 'ti offro io', 'offro io stasera'], hint: 'offrire, io form, then io' } },
      { translate: { ask: 'Write in Italian: Can you repeat, please? (tu)', accept: ['Puoi ripetere, per favore?', 'puoi ripetere per favore', 'puoi ripetere', 'mi puoi ripetere per favore', 'puoi ripetere per piacere', 'mi puoi ripetere'], hint: 'Puoi + the infinitive of “to repeat”' } },
      { speak: { text: 'Offro io!', say: 'OHF-froh EE-oh', means: 'It’s on me!' } },
      { speak: { text: 'Complimenti al cuoco, è squisito!', say: 'kohm-plee-MEHN-tee ahl KWOH-koh, EH skwee-ZEE-toh', means: 'Compliments to the chef, it’s exquisite!' } },
      { speak: { text: 'Il conto, per favore.', say: 'eel KOHN-toh pehr fah-VOH-reh', means: 'The bill, please.' } },
      {
        listen: {
          text: 'Offro io stasera, tu paghi la prossima volta.',
          ask: 'What is the speaker proposing?',
          replies: ['They pay tonight and you pay next time', 'You pay tonight and they pay next time', 'Nobody will pay', 'They split the bill'],
          right: 0,
          why: 'Offro io stasera is I’ll pay tonight, and tu paghi la prossima volta is you pay next time.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what will you do the first time you are stuck in a real Italian conversation?',
          look: ['repeat', 'come si dice', 'describe', 'calm'],
          model: 'I will stay calm, say non ho capito and ask them to repeat more slowly, or ask come si dice…? If I cannot find a word, I will describe it with quella cosa che… and keep going.',
        },
      },
      { pause: 'Domande? Any last questions about the series, or about how to keep learning on your own? Ask me, hold V to talk or type it.' },
      { say: 'That ends ITAL 302 and the Italian series, from ciao to a long dinner. Go and have one in Italy with someone who corrects you. In bocca al lupo!' },
    ],
    recap: [
      'Lifelines: Come si dice…? Non ho capito, puoi ripetere? Più lentamente, per favore. Che cosa vuol dire…? Describe a word with quella cosa che…',
      'A dinner has a shape: arrive, order, toast, compliment, pay. Buon appetito, altrettanto, cin cin, offro io, alla romana.',
      'Use the toolbox: the past for your day, secondo me for opinions, vorrei to be polite, fillers like allora, and the switch to tu.',
      'Getting stuck is normal. Say what happened, ask for help, and keep going in Italian.',
    ],
    words: [
      { term: 'come si dice…?', means: 'how do you say…?', say: 'KOH-meh see DEE-cheh' },
      { term: 'non ho capito', means: 'I didn’t understand', say: 'nohn oh kah-PEE-toh' },
      { term: 'ripetere', means: 'to repeat', say: 'ree-peh-TEH-reh' },
      { term: 'più lentamente', means: 'more slowly', say: 'pyoo lehn-tah-MEHN-teh' },
      { term: 'il conto', means: 'the bill', say: 'eel KOHN-toh' },
      { term: 'offro io', means: 'it’s on me', say: 'OHF-froh EE-oh' },
      { term: 'alla romana', means: 'split equally', say: 'AHL-lah roh-MAH-nah' },
      { term: 'buon appetito', means: 'enjoy your meal', say: 'bwohn ahp-peh-TEE-toh' },
      { term: 'altrettanto', means: 'the same to you', say: 'ahl-treht-TAHN-toh' },
      { term: 'cin cin', means: 'cheers', say: 'cheen CHEEN' },
      { term: 'salute', means: 'cheers, bless you', say: 'sah-LOO-teh' },
      { term: 'squisito', means: 'exquisite', say: 'skwee-ZEE-toh' },
      { term: 'complimenti', means: 'congratulations, compliments', say: 'kohm-plee-MEHN-tee' },
      { term: 'la scarpetta', means: 'mopping up sauce with bread', say: 'lah skahr-PEHT-tah' },
    ],
    homework: {
      deed: 'Have a ten-minute conversation in Italian, with a partner or alone',
      how: 'Find an Italian speaker or a language-exchange partner, or record yourself playing both parts of a dinner. Include a greeting, the switch to tu, three fillers, one opinion, one story in the past and one come si dice. Afterward write down three places you got stuck and look them up.',
      link: 'https://www.wordreference.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ital302-5',
    title: 'Tu or Lei? The hard cases',
    minutes: 13,
    goals: [
      'Mirror the form a person uses with you, and know when to wait',
      'Keep every word in one form: verbs, pronouns, possessives, commands',
      'Write a formal note with Lei, and recover gracefully from a slip',
    ],
    steps: [
      {
        say: 'Buongiorno! In Unit 1 you learned the map of tu and Lei. Today you use it on the hard cases, the ones where real people hesitate.',
        board: {
          title: 'ITAL 302 · Lesson 5: Tu or Lei, hard cases',
          lines: [
            'The young boss, the in-laws, the doctor',
            'Mirror the other person',
            'Lei in writing: letters and emails',
            'The slips that give you away, and how to mend them',
          ],
        },
      },
      { say: 'Picture your first day at a café in Verona. Your boss, Marta, is twenty-eight. She smiles and says: “Ciao! Io sono Marta.” How do you answer?' },
      { say: 'Listen to how she speaks to you. If she says tu, you may say tu back. If she says Lei, you answer Lei. Mirror the other person.' },
      {
        say: 'Mirroring works for most people. Here are the cases where it needs a little more care.',
        board: {
          title: 'Hard cases: who gets what',
          lines: [
            'A young boss in a café or shop: mirror her',
            'Partner’s parents: Lei until they say “dammi del tu”',
            'Doctor, lawyer, official: Lei, always',
            'A child, a classmate, a teammate: tu',
            'An older boss who says tu to you: Lei until invited',
          ],
        },
      },
      { say: 'That last line surprises people. A senior person may say tu to you and still expect Lei back. If someone is much older or senior, wait for the offer.' },
      { phrase: { text: 'Può darmi del tu, se vuole.', say: 'PWOH DAHR-mee dehl TOO, seh VWOHL-leh', means: 'You may use tu with me, if you like. (Lei)' } },
      {
        say: 'Here is day one in the café. Watch how the boss’s form decides yours.',
        board: {
          title: 'Day one at the café',
          lines: [
            'Marta: Ciao! Io sono Marta. Tu come ti chiami?',
            'You: Ciao, Marta! Mi chiamo Luca. Piacere!',
            'Marta: Da quanto tempo studi italiano?',
            'You: Da due anni. Il mio italiano non è perfetto.',
            'She said tu, so you said tu: you mirrored her.',
          ],
        },
      },
      { say: 'If she had been formal, with Come si chiama? and Da quanto tempo studia italiano?, you would answer: Mi chiamo Luca Verdi. E Lei?' },
      {
        check: {
          ask: 'You meet a doctor, Dottoressa Neri, who says “Si accomodi.” Which reply is right?',
          replies: ['Grazie. Come stai, dottoressa?', 'Ciao, dottoressa! Tutto bene?', 'Grazie. Come sta, dottoressa?', 'Grazie, ti ringrazio.'],
          right: 2,
          why: 'A doctor gets Lei, and she used a Lei command herself. Come sta is Lei. Come stai, tutto bene and ti ringrazio are all tu.',
        },
      },
      {
        say: 'Now Lei in writing. A letter or an email to someone you do not know is formal, and the form is almost fixed.',
        board: {
          title: 'Lei in writing',
          lines: [
            'Gentile Dottoressa Neri, (Dear Dr. Neri,)',
            'Le scrivo per chiedere un appuntamento.',
            'La ringrazio per la Sua attenzione.',
            'Cordiali saluti, Luca Verdi',
            'To a friend: Ciao Marta, … A presto! Luca',
          ],
        },
      },
      { say: 'In formal letters Lei, La, Le and Suo are often written with a capital letter. A reader then sees at a glance that you mean “you,” not “she.”' },
      { phrase: { text: 'Le scrivo per chiedere un appuntamento.', say: 'leh SKREE-voh pehr KYEH-deh-reh oon ahp-poon-tah-MEHN-toh', means: 'I’m writing to you to ask for an appointment.' } },
      { phrase: { text: 'Cordiali saluti e buona giornata.', say: 'kohr-DYAH-lee sah-LOO-tee eh BWOH-nah johr-NAH-tah', means: 'Kind regards and have a good day.' } },
      {
        say: 'Even good students slip. The usual slips are small words. Here are four, with the fix.',
        board: {
          title: 'Four slips that give you away',
          lines: [
            '“Scusi, come ti chiami?” → Come si chiama?',
            '“Ti ringrazio” to a stranger → La ringrazio',
            '“Il tuo cognome” → il Suo cognome',
            '“Siediti, signora” → Si sieda, signora',
            'Catch them: read it back and hunt every ti, tuo and -i verb',
          ],
        },
      },
      {
        check: {
          ask: 'You ask an official you do not know: “What is your last name?” Which is right?',
          replies: ['Qual è il tuo cognome?', 'Qual è il Suo cognome?', 'Come ti chiami di cognome?', 'Qual è la sua cognome?'],
          right: 1,
          why: 'An official is Lei, so the possessive is Suo, with cognome, a masculine word. Tuo is tu, and the last two are not good Italian.',
        },
      },
      { say: 'And when you do slip, do not freeze. Say: Mi scusi, mi è scappato il tu. Smile, and go on in Lei. Nobody minds a slip you mend with a smile.' },
      { phrase: { text: 'Mi scusi, mi è scappato il tu.', say: 'mee SKOO-zee, mee EH skahp-PAH-toh eel TOO', means: 'Sorry, the tu slipped out.' } },
      { speak: { text: 'Come sta, dottoressa?', say: 'KOH-meh STAH, doht-toh-REHS-sah', means: 'How are you, doctor? (Lei)' } },
      { speak: { text: 'La ringrazio, è molto gentile.', say: 'lah reen-GRAHT-syoh, EH MOHL-toh jehn-TEE-leh', means: 'Thank you, you are very kind. (Lei)' } },
      { speak: { text: 'Con piacere, diamoci del tu!', say: 'kohn pyah-CHEH-reh, DYAH-moh-chee dehl TOO', means: 'With pleasure, let’s use tu!' } },
      {
        lab: {
          title: 'Four people, four forms',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta will introduce four people at her party. For each one, choose the right form.',
          steps: [
            {
              do: 'Greet the older neighbor',
              ask: 'Signora Rossi, seventy, says “Buonasera!” and nothing more. What do you say?',
              replies: ['Buonasera, signora. Come sta?', 'Ciao, Rossi! Come stai?', 'Buonasera, come stai?'],
              right: 0,
              why: 'She is an older stranger, so Lei: Come sta? The other two use tu, and the third mixes a Lei greeting with a tu verb.',
            },
            {
              do: 'Greet her grandson',
              ask: 'Her grandson Luca, ten years old, waves at you. What do you say?',
              replies: ['Salve, signor Luca, come sta?', 'Ciao, Luca! Come stai?', 'Buongiorno, Luca, come sta?'],
              right: 1,
              why: 'A child gets tu, always. Come stai is the tu form. The other two are Lei, which would be funny to a ten-year-old.',
            },
            {
              do: 'Ask the boss for a favor',
              ask: 'Dottor Greco, fifty-five, is your boss. You need Friday off. What do you say?',
              replies: ['Dottore, puoi darmi venerdì libero?', 'Ciao Greco, mi dai venerdì libero?', 'Dottore, potrei avere venerdì libero, se Lei è d’accordo?'],
              right: 2,
              why: 'A boss gets Lei, and potrei is the polite conditional. The first two are tu, which is too casual for a first request.',
            },
            {
              do: 'Answer his tu',
              ask: 'Dottor Greco says: “Tu sei nuovo, vero? Come ti chiami?” He used tu, from above. You answer:',
              replies: ['Mi chiamo Luca, dottore. E Lei, come sta?', 'Mi chiamo Luca. E tu, come stai, Greco?', 'Luca. Ciao! Tutto bene?'],
              right: 0,
              why: 'He may say tu to you, but a new employee waits for the offer and says Lei back. Keep dottore until he says diamoci del tu.',
            },
          ],
          record: 'Write one sentence you would say to a boss and one to a classmate. Underline the words that differ.',
          after: 'Four people, four forms, and you read each one in a second. That is the whole skill.',
        },
      },
      { translate: { ask: 'Write in Italian: I am writing to you to ask for an appointment. (Lei)', accept: ['Le scrivo per chiedere un appuntamento.', 'le scrivo per chiedere un appuntamento', 'le scrivo per fissare un appuntamento'], hint: 'Le scrivo per + the infinitive' } },
      { translate: { ask: 'Write in Italian: Thank you very much, doctor. (Lei)', accept: ['La ringrazio molto, dottore.', 'la ringrazio molto dottore', 'la ringrazio tanto, dottore', 'la ringrazio molto, dottoressa', 'la ringrazio tanto, dottoressa', 'la ringrazio molto'], hint: 'La + the io form of ringraziare' } },
      {
        listen: {
          text: 'Senta, scusi, mi può dire l’ora?',
          ask: 'Who is the speaker talking to?',
          replies: ['A stranger, politely', 'A close friend', 'A small child'],
          right: 0,
          why: 'Senta, scusi and può are all Lei forms. To a friend you would hear senti, scusa and puoi.',
        },
      },
      {
        note: {
          prompt: 'Think of three real people in your life. Write which form you would use in Italian with each, and why.',
          example: 'My landlord: Lei, older and a stranger. My teammate: tu. My doctor: Lei.',
        },
      },
      { pause: 'Domande? Any questions about the hard cases? Ask me, hold V to talk or type it.' },
      { say: 'Next time: the small words that join a long story together, però, quindi, comunque. Without them, you speak in single sentences.' },
    ],
    recap: [
      'Mirror the form the other person uses. If a much older or senior person says tu, wait for a clear offer before you drop Lei.',
      'Keep one form all the way through: Come sta, La ringrazio, il Suo cognome, Si sieda. A mixed sentence gives you away.',
      'Formal writing follows a fixed shape: Gentile…, Le scrivo per…, La ringrazio…, Cordiali saluti, often with a capital on Lei, La, Le and Suo.',
      'If tu slips out, say Mi scusi, mi è scappato il tu, smile and go on in Lei.',
    ],
    words: [
      { term: 'il capo', means: 'the boss', say: 'eel KAH-poh' },
      { term: 'la collega', means: 'the colleague (woman)', say: 'lah kohl-LEH-gah' },
      { term: 'i suoceri', means: 'the in-laws, a partner’s parents', say: 'ee swoh-CHEH-ree' },
      { term: 'il cognome', means: 'the last name', say: 'eel kohn-YOH-meh' },
      { term: 'gentile', means: 'kind, and “Dear” at the top of a letter', say: 'jehn-TEE-leh' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kohr-DYAH-lee sah-LOO-tee' },
      { term: 'mi è scappato', means: 'it slipped out (of me)', say: 'mee EH skahp-PAH-toh' },
      { term: 'rispecchiare', means: 'to mirror', say: 'ree-spehk-KYAH-reh' },
      { term: 'l’appuntamento', means: 'the appointment', say: 'lahp-poon-tah-MEHN-toh' },
      { term: 'la ringrazio', means: 'I thank you (Lei)', say: 'lah reen-GRAHT-syoh' },
      { term: 'formale', means: 'formal', say: 'fohr-MAH-leh' },
      { term: 'informale', means: 'informal', say: 'een-fohr-MAH-leh' },
    ],
    homework: {
      deed: 'Make your tu and Lei map, and write two short messages with it',
      how: '1. List ten people from your own life: a teacher, a neighbor, a boss, a friend, a doctor, a cousin, and so on. 2. Beside each, write tu or Lei as it would be in Italy, and one reason. 3. Pick two of them and write a four-line message to each in Italian, one in tu and one in Lei, with the formal opening and closing for the Lei one. 4. Read both aloud and underline every ti, tuo, La, Le and Suo. Keep the page.',
      link: 'https://www.wordreference.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ital302-6',
    title: 'Keeping the thread: però, quindi, comunque',
    minutes: 13,
    goals: [
      'Join sentences into a story with però, quindi, comunque and tra l’altro',
      'Show you are listening, and interrupt or take the floor politely',
      'Steer a talk back, change the subject and close it kindly',
    ],
    steps: [
      {
        say: 'Ciao! A beginner speaks in single sentences. A speaker who sounds like himself joins them. Today you learn the glue.',
        board: {
          title: 'ITAL 302 · Lesson 6: Keeping the thread',
          lines: [
            'The glue words: però, quindi, comunque, infatti',
            'Listening sounds: ah sì?, capisco, esatto',
            'Taking the floor, and interrupting politely',
            'Changing the subject and closing a talk',
          ],
        },
      },
      { say: 'Compare: “Volevo andare al mare. Pioveva. Sono rimasto a casa.” That is three flat sentences. Now watch the glue do its work.' },
      {
        say: 'Same story, with glue. Notice the tenses from ITAL 201: the imperfetto sets the scene, and the passato prossimo gives the events.',
        board: {
          title: 'A story with glue',
          lines: [
            'Volevo andare al mare, però pioveva,',
            'quindi sono rimasto a casa.',
            'Comunque, ho letto un libro, e tra l’altro',
            'era bellissimo!',
            'però = but · quindi = so · tra l’altro = besides',
          ],
        },
      },
      {
        say: 'Here is the whole kit. Learn each one with its job, because they are not all the same.',
        board: {
          title: 'The glue words',
          lines: [
            'però = but · quindi = so, therefore',
            'comunque = anyway, in any case',
            'infatti = indeed (it confirms what you said)',
            'anzi = no, rather (it corrects upward)',
            'a proposito = by the way',
          ],
        },
      },
      { say: 'Watch infatti. It is a false friend: it does not mean “in fact” in the English sense of “but actually.” It means “indeed, you are right.”' },
      { phrase: { text: 'Era stanco, infatti è andato a letto presto.', say: 'EH-rah STAHN-koh, een-FAHT-tee EH ahn-DAH-toh ah LEHT-toh PREH-stoh', means: 'He was tired, and indeed he went to bed early.' } },
      { phrase: { text: 'Non è caro, anzi, costa pochissimo.', say: 'nohn EH KAH-roh, AHN-tsee, KOH-stah poh-KEES-see-moh', means: 'It is not expensive, in fact it costs very little.' } },
      {
        check: {
          ask: 'Which sentence uses “quindi” correctly?',
          replies: ['Ho fame, quindi ho comprato un panino.', 'Ho fame, quindi ma non ho tempo.', 'Quindi ho fame, quindi.', 'Ho comprato un panino, quindi avevo fame.'],
          right: 0,
          why: 'Quindi gives a result: I’m hungry, so I bought a sandwich. The last sentence puts the cause after it, which reverses the logic.',
        },
      },
      {
        say: 'In an Italian talk, nobody waits in silence. Listeners make small sounds all the time. It is not rude. It tells the speaker to go on.',
        board: {
          title: 'Listening sounds',
          lines: [
            'Ah sì? · Davvero? · Ma dai!',
            'Capisco. · Ho capito. · Esatto!',
            'Eh già. = Yes, indeed.',
            'E poi? = And then?',
            'Che bello! · Che peccato! = How nice! · What a pity!',
          ],
        },
      },
      { say: 'Say them with feeling. A flat “ah sì” sounds bored, while a rising “ah sì?” with wide eyes says: tell me more, I am with you.' },
      { phrase: { text: 'Ah sì? E poi che cosa è successo?', say: 'ah SEE? eh POH-ee keh KOH-zah EH soot-CHEHS-soh', means: 'Oh yes? And then what happened?' } },
      {
        say: 'Talk overlaps in Italian, and you will need to enter it. These phrases let you take the floor without a fight.',
        board: {
          title: 'Taking the floor',
          lines: [
            'Scusa se ti interrompo, ma… (Lei: Scusi se La interrompo)',
            'Posso dire una cosa? = May I say something?',
            'Aspetta, lasciami finire. = Wait, let me finish.',
            'Come dicevo… = As I was saying…',
            'Tornando a… = Going back to…',
          ],
        },
      },
      { phrase: { text: 'Scusa se ti interrompo, ma posso dire una cosa?', say: 'SKOO-zah seh tee een-tehr-ROHM-poh, mah POHS-soh DEE-reh OO-nah KOH-zah', means: 'Sorry to interrupt, but may I say something?' } },
      { say: 'Practice makes the glue automatic. Say these two aloud, and notice that each starts with a glue word, then goes straight into the thought.' },
      { speak: { text: 'Comunque, tornando a ieri…', say: 'koh-MOON-kweh, tohr-NAHN-doh ah YEH-ree', means: 'Anyway, going back to yesterday…' } },
      { speak: { text: 'A proposito, hai visto Marco?', say: 'ah proh-POH-zee-toh, AH-ee VEE-stoh MAHR-koh', means: 'By the way, have you seen Marco?' } },
      {
        check: {
          ask: 'Your friend interrupts you in the middle of a story. You want to finish. What do you say?',
          replies: ['Boh, non lo so.', 'Aspetta, lasciami finire.', 'Scusa se ti interrompo.', 'Magari!'],
          right: 1,
          why: 'Aspetta, lasciami finire is the friendly way to keep the floor. Scusa se ti interrompo is what the interrupter says, and boh and magari do not fit.',
        },
      },
      {
        say: 'Finally, how a conversation ends. Italians do not just stop. They take a few turns to leave, and that is warm, not slow.',
        board: {
          title: 'Closing a talk',
          lines: [
            'Beh, devo andare. = Well, I have to go.',
            'È stato un piacere! · Che bello vederti!',
            'Ci sentiamo! = We’ll talk! (call or write)',
            'Ci vediamo presto! = See you soon!',
            'Salutami tua madre! = Say hello to your mother!',
          ],
        },
      },
      { say: 'One warning: do not start every sentence with one. Use one glue word where a thought changes direction, and let the others rest.' },
      { speak: { text: 'Era stanco, quindi è andato a letto.', say: 'EH-rah STAHN-koh, KWEEN-dee EH ahn-DAH-toh ah LEHT-toh', means: 'He was tired, so he went to bed.' } },
      { phrase: { text: 'Beh, devo andare. Ci sentiamo presto!', say: 'beh, DEH-voh ahn-DAH-reh. chee sehn-TYAH-moh PREH-stoh', means: 'Well, I have to go. We’ll talk soon!' } },
      {
        lab: {
          title: 'Joining a story with Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta tells you about her weekend, and you must keep the thread going.',
          steps: [
            { do: 'Hear her story', see: 'Fiammetta says: “Sabato volevo andare in montagna, però c’era la nebbia. Quindi sono rimasta in città.”' },
            {
              do: 'React to her',
              ask: 'You want her to go on. Which reaction is best?',
              replies: ['Ah sì? E poi che cosa hai fatto?', 'Boh.', 'Vabbè, pazienza.'],
              right: 0,
              why: 'Ah sì? E poi…? shows interest and asks for more. Boh and vabbè end the topic.',
            },
            { do: 'Hear the rest', see: 'She laughs: “Ho cucinato per otto persone, e tra l’altro nessuno ha pulito. Comunque, parliamo di te!”' },
            {
              do: 'Change the subject',
              ask: 'She turns the talk to you. You want to tell her something that just came to mind. How do you start?',
              replies: ['A proposito, ti racconto una cosa.', 'Quindi, anzi, infatti.', 'Aspetta, lasciami finire.'],
              right: 0,
              why: 'A proposito introduces a new thing that just came to mind. The second is just glue words with nothing between them.',
            },
          ],
          record: 'Write a four-line story about your weekend, using però, quindi and tra l’altro once each.',
          after: 'Allora, you kept the thread. That is the difference between answering questions and having a conversation.',
        },
      },
      { translate: { ask: 'Write in Italian: I wanted to go out, but it was raining, so I stayed home.', accept: ['Volevo uscire, ma pioveva, quindi sono rimasto a casa.', 'volevo uscire però pioveva quindi sono rimasto a casa', 'volevo uscire, però pioveva, quindi sono rimasta a casa', 'volevo uscire ma pioveva quindi sono rimasta a casa', 'volevo uscire, ma pioveva, quindi sono restato a casa'], hint: 'Imperfetto, then passato prossimo with essere' } },
      { translate: { ask: 'Write in Italian: Sorry to interrupt, but may I say something? (tu)', accept: ['Scusa se ti interrompo, ma posso dire una cosa?', 'scusa se ti interrompo ma posso dire una cosa', 'scusa se ti interrompo, posso dire una cosa', 'scusa se ti interrompo ma posso dire una cosa'], hint: 'Scusa se ti + the io form of interrompere' } },
      {
        listen: {
          text: 'Beh, devo andare. Ci sentiamo!',
          ask: 'What is the speaker doing?',
          replies: ['Starting a new topic', 'Saying goodbye and promising to be in touch', 'Interrupting someone'],
          right: 1,
          why: 'Beh, devo andare is “I have to go,” and ci sentiamo means we will talk soon, by phone or message.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences about yesterday and join them with però, quindi and comunque.',
          example: 'Volevo studiare, però ero stanco, quindi ho guardato un film. Comunque, domani studio.',
        },
      },
      { pause: 'Domande? Any questions about the glue words or the listening sounds? Ask me, hold V to talk or type it.' },
      { say: 'Next time: the small replies that fill every day, figurati, ci mancherebbe, meno male. Then you will never freeze after “thank you.”' },
    ],
    recap: [
      'Join sentences with però (but), quindi (so), comunque (anyway), anzi (rather) and tra l’altro (besides). Infatti means “indeed,” not “but actually.”',
      'Listening sounds like ah sì?, capisco and e poi? keep a talk alive. In Italy, a listener who stays silent can seem bored.',
      'Take the floor with Scusa se ti interrompo, ma… and keep it with Aspetta, lasciami finire. Steer back with Come dicevo… or Tornando a…',
      'Close a talk in a few warm turns: Beh, devo andare, È stato un piacere, Ci sentiamo, Ci vediamo presto.',
    ],
    words: [
      { term: 'però', means: 'but, however', say: 'peh-ROH' },
      { term: 'quindi', means: 'so, therefore', say: 'KWEEN-dee' },
      { term: 'comunque', means: 'anyway, in any case', say: 'koh-MOON-kweh' },
      { term: 'infatti', means: 'indeed', say: 'een-FAHT-tee' },
      { term: 'anzi', means: 'no, rather, in fact (to correct upward)', say: 'AHN-tsee' },
      { term: 'tra l’altro', means: 'besides, what is more', say: 'trah LAHL-troh' },
      { term: 'a proposito', means: 'by the way', say: 'ah proh-POH-zee-toh' },
      { term: 'capisco', means: 'I understand', say: 'kah-PEES-koh' },
      { term: 'esatto', means: 'exactly', say: 'eh-ZAHT-toh' },
      { term: 'ci sentiamo', means: 'we’ll talk, we’ll be in touch', say: 'chee sehn-TYAH-moh' },
      { term: 'come dicevo', means: 'as I was saying', say: 'KOH-meh dee-CHEH-voh' },
      { term: 'tornando a', means: 'going back to', say: 'tohr-NAHN-doh ah' },
    ],
    homework: {
      deed: 'Record a one-minute spoken story that uses four glue words',
      how: '1. Choose a real thing that happened to you this week. 2. Tell it aloud in Italian for one minute and record it on your phone. Use the imperfetto for the scene and the passato prossimo for events. 3. Include però, quindi, comunque and tra l’altro at least once each, and one listening sound if a friend is there. 4. Play it back. Write down which glue word you used too much and which you forgot. Keep the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ital302-7',
    title: 'Everyday replies: figurati, ci mancherebbe',
    minutes: 13,
    goals: [
      'Answer thanks, apologies and compliments the way Italians do',
      'Accept and decline invitations kindly, with a reason',
      'Respond to good and bad news with the right small phrase',
    ],
    steps: [
      {
        say: 'Buonasera! A conversation is mostly small replies. If you freeze after “thank you,” the talk goes cold. Today we fill those gaps.',
        board: {
          title: 'ITAL 302 · Lesson 7: Everyday replies',
          lines: [
            'Thanks and sorry: figurati, non fa niente',
            'Invitations: Ti va di…? Volentieri / Purtroppo no',
            'Good news, bad news: che bello, mi dispiace',
            'The same replies in tu and Lei',
          ],
        },
      },
      { say: 'Start with thanks. In Unit 1 you learned grazie and prego. Real Italians have a whole ladder of answers, from a nod up to a warm wave of the hand.' },
      {
        say: 'Here is the ladder. The first rungs are for strangers, and the last ones are for people you know.',
        board: {
          title: 'Answering “grazie”',
          lines: [
            'Prego. · Di niente. = You’re welcome.',
            'Figurati! (tu) · Si figuri! (Lei) = Don’t mention it.',
            'Ci mancherebbe! = Of course! It’s nothing!',
            'Non c’è di che. = It’s no trouble.',
            'Grazie a te! = Thank you!',
          ],
        },
      },
      { phrase: { text: 'Figurati, è stato un piacere!', say: 'fee-goo-RAH-tee, EH STAH-toh oon pyah-CHEH-reh', means: 'Don’t mention it, it was a pleasure!' } },
      { say: 'Si figuri is the Lei twin. To a shopkeeper who thanks you, say si figuri. To a friend, say figurati. Same idea, two forms, as in Lesson 5.' },
      {
        say: 'Now sorry. If someone apologizes, you reassure them. If you apologize, keep it short: scusa, scusami, or mi dispiace.',
        board: {
          title: 'Apologies and answers',
          lines: [
            'Scusa! · Scusami! · Mi dispiace tanto.',
            'Non fa niente. = It doesn’t matter.',
            'Tranquillo! (to a man) · Tranquilla! (to a woman)',
            'Nessun problema. = No problem.',
            'Capita. = It happens.',
          ],
        },
      },
      { say: 'If you are the one who is late or clumsy, keep your apology short and honest: Scusa il ritardo, or Scusami, che sbadato! (How careless of me!)' },
      { speak: { text: 'Non fa niente, tranquilla!', say: 'nohn FAH NYEHN-teh, trahn-KWEEL-lah', means: 'It doesn’t matter, don’t worry!' } },
      {
        check: {
          ask: 'A friend spills a little water on your table and says “Scusa!” What is the natural answer?',
          replies: ['Prego!', 'Non fa niente, tranquillo!', 'Ci mancherebbe!', 'Buon appetito!'],
          right: 1,
          why: 'Non fa niente answers an apology. Prego and ci mancherebbe answer thanks, and buon appetito is said before a meal.',
        },
      },
      {
        say: 'Next, invitations. Italians invite often, and a kind “no” always comes with a reason and a door left open.',
        board: {
          title: 'Invitations',
          lines: [
            'Ti va di venire? = Do you feel like coming?',
            'Volentieri! · Mi piacerebbe! = Gladly! · I’d love to!',
            'Purtroppo non posso. = Unfortunately I can’t.',
            'Sarà per la prossima volta. = Next time.',
            'No, grazie, sono a posto. = No thanks, I’m all set.',
          ],
        },
      },
      { phrase: { text: 'Ti va di cenare con noi sabato?', say: 'tee VAH dee cheh-NAH-reh kohn NOH-ee SAH-bah-toh', means: 'Do you feel like having dinner with us on Saturday?' } },
      { phrase: { text: 'Mi piacerebbe, ma purtroppo sabato lavoro.', say: 'mee pyah-cheh-REHB-beh, mah poor-TROHP-poh SAH-bah-toh lah-VOH-roh', means: 'I’d love to, but unfortunately I work on Saturday.' } },
      { say: 'Notice the shape of a kind no: thanks, the wish, the reason, the next time. Mi piacerebbe, ma… is the polite conditional you learned in ITAL 202.' },
      {
        check: {
          ask: 'You cannot go to a friend’s party, but you want to be kind. Which is best?',
          replies: ['No.', 'Non mi interessa.', 'Magari! Ma ho un esame lunedì, sarà per la prossima volta.', 'Boh, vediamo.'],
          right: 2,
          why: 'It thanks, gives a reason and keeps the door open. A bare no or non mi interessa is cold, and boh, vediamo sounds like you will not come and will not say so.',
        },
      },
      { say: 'Compliments come with the table. When someone praises you, do not deny it. Say: Grazie, sei gentile, or Grazie, troppo gentile! and move on.' },
      {
        say: 'Last, news. Good news gets a warm cry, and bad news gets a soft word. Then you ask a question, because that is what a friend does.',
        board: {
          title: 'Good news, bad news',
          lines: [
            'Che bello! · Che bella notizia! = What good news!',
            'Complimenti! Congratulazioni! = Well done!',
            'Che peccato! · Mi dispiace. = What a pity! · I’m sorry.',
            'Poverino! (him) · Poverina! (her) = Poor thing!',
            'Meno male! = Thank goodness! · Coraggio! = Chin up!',
          ],
        },
      },
      { say: 'Meno male is the great Italian sigh of relief. It fits when the bus is on time, the exam went fine, or a friend is no longer sick.' },
      { phrase: { text: 'Meno male che stai meglio!', say: 'MEH-noh MAH-leh keh STAH-ee MEHL-lyoh', means: 'Thank goodness you are feeling better!' } },
      { phrase: { text: 'Che peccato! Mi dispiace tanto.', say: 'keh pehk-KAH-toh! mee dee-SPYAH-cheh TAHN-toh', means: 'What a pity! I’m so sorry.' } },
      { speak: { text: 'Complimenti! Sono felicissimo per te!', say: 'kohm-plee-MEHN-tee! SOH-noh feh-lee-CHEES-see-moh pehr TEH', means: 'Congratulations! I’m so happy for you!' } },
      { speak: { text: 'Ci mancherebbe, non c’è problema!', say: 'chee mahn-keh-REHB-beh, nohn CHEH proh-BLEH-mah', means: 'Of course, it’s no problem!' } },
      {
        lab: {
          title: 'Replies at the table',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta will say four small things, and you must answer each with the right small reply.',
          steps: [
            {
              do: 'Hear her thanks',
              ask: 'You pass her the bread. She says “Grazie mille!” You answer:',
              replies: ['Figurati!', 'Scusa!', 'Poverina!'],
              right: 0,
              why: 'Figurati! answers thanks among friends. Scusa is an apology, and poverina is pity.',
            },
            {
              do: 'Hear her invitation',
              ask: 'She says “Ti va di venire al mare domenica?” You are free. You answer:',
              replies: ['Purtroppo non posso.', 'Volentieri! A che ora?', 'No, grazie, sono a posto.'],
              right: 1,
              why: 'Volentieri accepts, and a question about the time shows you mean it. The others decline.',
            },
            {
              do: 'Hear her bad news',
              ask: 'She sighs: “Ho perso l’autobus e sono arrivata tardi.” You say:',
              replies: ['Complimenti!', 'Che peccato! Capita.', 'Ci mancherebbe!'],
              right: 1,
              why: 'Che peccato and capita are the soft answers to a small bad thing. Complimenti is for good news.',
            },
            {
              do: 'Hear her good news',
              ask: 'She smiles: “Ho passato l’esame!” You say:',
              replies: ['Mi dispiace.', 'Complimenti! Che bella notizia!', 'Boh.'],
              right: 1,
              why: 'Complimenti and che bella notizia celebrate good news. Mi dispiace is for sorrow.',
            },
          ],
          record: 'Write the reply you would give to thanks, to an apology, to an invitation you accept, and to one you decline.',
          after: 'Four small replies, and not one silence. Real talk is made of exactly these.',
        },
      },
      { translate: { ask: 'Write in Italian: Don’t mention it! (to a friend)', accept: ['Figurati!', 'figurati', 'ci mancherebbe', 'di niente', 'non c’è di che', 'non c\'è di che'], hint: 'figurarsi, in the tu command' } },
      { translate: { ask: 'Write in Italian: Thank goodness! I’m so happy for you.', accept: ['Meno male! Sono così felice per te.', 'meno male sono così felice per te', 'meno male! sono felicissimo per te', 'meno male! sono felicissima per te', 'meno male sono felice per te', 'meno male! sono felice per te'], hint: 'Meno male, then felice per te' } },
      {
        listen: {
          text: 'Mi piacerebbe, ma purtroppo domani lavoro.',
          ask: 'What is the speaker doing?',
          replies: ['Kindly declining an invitation', 'Accepting an invitation', 'Giving thanks'],
          right: 0,
          why: 'Mi piacerebbe, ma purtroppo… is the polite way to say no, with a reason. He would like to, but he works tomorrow.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decline an invitation kindly in Italian, and why does it work?',
          look: ['grazie', 'motivo', 'reason', 'prossima volta', 'purtroppo'],
          model: 'You thank them or say you would love to, give a short reason with purtroppo, and leave the door open: sarà per la prossima volta. It works because it shows you care about them.',
        },
      },
      { pause: 'Domande? Any questions about thanks, sorry, invitations or news? Ask me, hold V to talk or type it.' },
      { say: 'Next time: Italy on the move, from aperitivo in Milan to arancini in Sicily, and how to talk about it all.' },
    ],
    recap: [
      'Answer thanks with prego, di niente, figurati (tu) or si figuri (Lei) and ci mancherebbe. Answer sorry with non fa niente or tranquillo.',
      'A kind no has four parts: thanks, a wish, a reason (purtroppo) and a door left open: sarà per la prossima volta.',
      'Good news gets che bello! or complimenti! Bad news gets che peccato! or mi dispiace. Relief is meno male. Then ask a question.',
      'Most of these switch between tu and Lei in the verb: figurati, si figuri, tranquillo.',
    ],
    words: [
      { term: 'figurati', means: 'don’t mention it (tu)', say: 'fee-goo-RAH-tee' },
      { term: 'si figuri', means: 'don’t mention it (Lei)', say: 'see fee-GOO-ree' },
      { term: 'ci mancherebbe', means: 'of course, it’s nothing', say: 'chee mahn-keh-REHB-beh' },
      { term: 'non fa niente', means: 'it doesn’t matter', say: 'nohn FAH NYEHN-teh' },
      { term: 'ti va di…?', means: 'do you feel like…?', say: 'tee VAH dee' },
      { term: 'purtroppo', means: 'unfortunately', say: 'poor-TROHP-poh' },
      { term: 'meno male', means: 'thank goodness', say: 'MEH-noh MAH-leh' },
      { term: 'che peccato', means: 'what a pity', say: 'keh pehk-KAH-toh' },
      { term: 'mi dispiace', means: 'I’m sorry', say: 'mee dee-SPYAH-cheh' },
      { term: 'complimenti', means: 'congratulations, well done', say: 'kohm-plee-MEHN-tee' },
      { term: 'sono a posto', means: 'I’m all set, no thank you', say: 'SOH-noh ah POH-stoh' },
      { term: 'coraggio', means: 'chin up, courage', say: 'koh-RAHD-joh' },
    ],
    homework: {
      deed: 'Write three short text messages in Italian and read them aloud',
      how: '1. Write a message thanking a friend for a favor, in tu. 2. Write a message kindly declining an invitation, with a reason and a next time. 3. Write a message answering a friend who just failed or passed an exam, with the right small reply and one question. 4. Read all three aloud twice, then check each ending against this lesson’s list. Keep the page, or send one to an Italian-speaking friend or language partner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ital302-8',
    title: 'Regions in practice: aperitivo, caffè, arancini',
    minutes: 13,
    goals: [
      'Talk about food and habits in different parts of Italy, with the right words',
      'Compare two places and give an opinion with secondo me',
      'Handle small differences in words and customs without embarrassment',
    ],
    steps: [
      {
        say: 'Buongiorno! In Unit 1 you met the map of Italy. Today you travel it by talking, because real talk is often: where are you from, and what do you eat?',
        board: {
          title: 'ITAL 302 · Lesson 8: Regions in practice',
          lines: [
            'Aperitivo in Milan, cicchetti in Venice',
            'Caffè and arancini: habits and words',
            'Comparing two places: più… di…',
            'A different word? Say so with a smile',
          ],
        },
      },
      { say: 'Italians love their own place. Ask where someone is from and you get a lecture on food, and it is wonderful. Be ready to ask and to answer.' },
      {
        say: 'Here are four habits you can use in a conversation. Each one belongs to a city, and each one is a topic.',
        board: {
          title: 'A habit, a place',
          lines: [
            'Milano: l’aperitivo, a drink with snacks before dinner',
            'Venezia: i cicchetti, small bites at a bacaro',
            'Napoli: il caffè sospeso, a coffee paid for a stranger',
            'Palermo: l’arancina, a fried rice ball',
            'Torino: il bicerin, coffee, chocolate and cream',
          ],
        },
      },
      { say: 'An aperitivo in Milan is a drink with snacks in the early evening. It is a social hour before dinner, not a full meal, so do not skip dinner after it.' },
      { phrase: { text: 'A Milano facciamo l’aperitivo alle sette.', say: 'ah mee-LAH-noh fah-CHAH-moh lah-peh-ree-TEE-voh AHL-leh SEHT-teh', means: 'In Milan we have an aperitivo at seven.' } },
      { say: 'In Naples, a caffè sospeso is a coffee you pay for in advance, so a stranger who cannot afford one can have it. People love to explain it.' },
      { phrase: { text: 'Due caffè, uno sospeso, per favore.', say: 'DOO-eh kahf-FEH, OO-noh soh-SPEH-zoh, pehr fah-VOH-reh', means: 'Two coffees, one of them suspended (paid for a stranger), please.' } },
      {
        say: 'Now a small test of words. The same thing can have a different name depending on where you are, and Italians know it and enjoy it.',
        board: {
          title: 'Same thing, different words',
          lines: [
            'Watermelon: anguria (north) · cocomero (Rome, Tuscany)',
            'Rice ball: arancina (Palermo) · arancino (Catania)',
            'Meeting a friend: ci vediamo · ci becchiamo (Rome, casual)',
            'Everyone understands standard Italian',
            'Ask: Come lo chiamate qui? = What do you call it here?',
          ],
        },
      },
      { phrase: { text: 'Come lo chiamate qui?', say: 'KOH-meh loh kyah-MAH-teh KWEE', means: 'What do you call it here?' } },
      {
        check: {
          ask: 'You are in Palermo and ask for “un arancino.” The man smiles and corrects you. What is the likely word in Palermo?',
          replies: ['Arancina', 'Anguria', 'Cocomero', 'Bicerin'],
          right: 0,
          why: 'In Palermo it is feminine, arancina. In Catania people say arancino. Anguria and cocomero are watermelon, and bicerin is a drink from Turin.',
        },
      },
      { say: 'You do not need to speak dialect. Standard Italian is welcome everywhere. If a local word appears, ask what it means and people will be pleased.' },
      { phrase: { text: 'Che cosa vuol dire questa parola?', say: 'keh KOH-zah vwohl DEE-reh KWEHS-tah pah-ROH-lah', means: 'What does this word mean?' } },
      {
        say: 'To compare two places, you need più… di… and secondo me. You met both in ITAL 202 and 104, so this is practice.',
        board: {
          title: 'Comparing and opinions',
          lines: [
            'A Roma fa più caldo che a Milano. (che, for two places)',
            'La pizza napoletana è più morbida di quella romana.',
            'Secondo me, il caffè è più buono al bar che a casa.',
            'Non sono d’accordo! Dipende da dove sei. (a friend)',
            'Dipende… = It depends…',
          ],
        },
      },
      { say: 'Careful with di and che. Use di before a noun or a person: più alto di me. Use che between two places or two verbs: più caldo a Roma che a Milano.' },
      {
        check: {
          ask: 'You compare two cities. Which sentence is right?',
          replies: ['Napoli è più grande di Torino.', 'Napoli è più grande che Torino.', 'Napoli è più grande da Torino.', 'Napoli è grande più di Torino.'],
          right: 0,
          why: 'Before a plain noun use di: più grande di Torino. Use che when comparing two places in a sentence, like a Roma che a Milano.',
        },
      },
      { say: 'Greetings shift too: many people say buongiorno until mid-afternoon, then buonasera. Listen to the first person you meet, and copy them.' },
      { say: 'One more custom. Many Italian bars make you pay first at the cassa, the till, then show the receipt at the counter. If unsure, watch the locals.' },
      { speak: { text: 'Secondo me, il caffè napoletano è il migliore.', say: 'seh-KOHN-doh MEH, eel kahf-FEH nah-poh-leh-TAH-noh EH eel mee-LYOH-reh', means: 'In my opinion, Neapolitan coffee is the best.' } },
      { speak: { text: 'Ho pagato alla cassa, ecco lo scontrino.', say: 'OH pah-GAH-toh AHL-lah KAHS-sah, EHK-koh loh skohn-TREE-noh', means: 'I paid at the till, here is the receipt.' } },
      { speak: { text: 'Di dove sei? Che cosa si mangia da voi?', say: 'dee DOH-veh SEH-ee? keh KOH-zah see MAHN-jah dah VOH-ee', means: 'Where are you from? What do people eat where you live?' } },
      {
        lab: {
          title: 'Four cities, one newsstand',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio sells papers from every city, and he loves to chat about where they come from.',
          steps: [
            { do: 'Hear Signor Tullio', see: 'He holds up a paper and says: “Io sono di Milano. Qui, la sera, facciamo sempre l’aperitivo. E voi, da dove venite?”' },
            {
              do: 'Answer and ask back',
              ask: 'You want to say you are from Rome and ask what people drink in Milan. Which is best?',
              replies: ['Di Roma. E che cosa bevete voi, a Milano?', 'Sono di Roma. Che cosa beve Lei?', 'Sono di Roma, non so.'],
              right: 0,
              why: 'The first answers the question and asks back about “you all” in Milan. The second is half Lei, and the third closes the talk.',
            },
            { do: 'Hear his opinion', see: 'He grins: “Secondo me, l’aperitivo di Milano è il migliore d’Italia. Ma a Venezia i cicchetti sono più buoni, dicono.”' },
            {
              do: 'Give your view',
              ask: 'You have never been to Venice. What do you say?',
              replies: ['Non sono d’accordo.', 'Dipende… io non ci sono mai stato. Che cosa sono i cicchetti?', 'Ci mancherebbe!'],
              right: 1,
              why: 'Dipende and a curious question keep the talk friendly. A flat non sono d’accordo from someone who has never been is rude.',
            },
          ],
          record: 'Write three sentences about a food or habit from your own town, as if explaining to an Italian.',
          after: 'You asked, answered, compared and stayed curious. That is how a real Italian conversation about home goes.',
        },
      },
      { translate: { ask: 'Write in Italian: What do you call it here?', accept: ['Come lo chiamate qui?', 'come lo chiamate qui', 'come lo chiamate da voi', 'come lo chiamate qua', 'come si chiama qui'], hint: 'Come lo + chiamate + qui' } },
      { translate: { ask: 'Write in Italian: In my opinion, Milan is bigger than Turin.', accept: ['Secondo me, Milano è più grande di Torino.', 'secondo me milano è più grande di torino', 'secondo me milano e più grande di torino', 'a mio parere milano è più grande di torino'], hint: 'Secondo me, then più grande di + the city' } },
      {
        listen: {
          text: 'A Napoli, il caffè costa pochissimo.',
          ask: 'What is the speaker talking about?',
          replies: ['The price of coffee in Naples', 'A fried rice ball', 'Weather in Turin'],
          right: 0,
          why: 'Il caffè costa pochissimo means coffee costs very little, and a Napoli is the place.',
        },
      },
      {
        note: {
          prompt: 'Choose two Italian cities. Write one sentence comparing them and one question you would ask a person from each.',
          example: 'Napoli è più rumorosa di Torino. Come lo chiamate qui? / Che cosa si mangia da voi?',
        },
      },
      { pause: 'Domande? Any questions about regions, habits or comparing? Ask me, hold V to talk or type it.' },
      { say: 'Unit 3 is next, and the Italian leaves the table and goes to work: an interview, a phone call, a hotel desk and helping two people understand.' },
    ],
    recap: [
      'Habits make good topics: aperitivo in Milan, cicchetti in Venice, caffè sospeso in Naples. Ask Di dove sei? and Che cosa si mangia da voi?',
      'Words change by place: anguria or cocomero, arancina or arancino. Ask Come lo chiamate qui? and smile.',
      'Compare with più… di… before a noun, and più… che… between two places or two verbs. Soften opinions with secondo me and dipende.',
      'Many bars ask you to pay at the cassa first and show the scontrino at the counter. Watch the locals when unsure.',
    ],
    words: [
      { term: 'l’aperitivo', means: 'a pre-dinner drink with snacks', say: 'lah-peh-ree-TEE-voh' },
      { term: 'il bacaro', means: 'a small Venetian wine bar', say: 'eel BAH-kah-roh' },
      { term: 'il cicchetto', means: 'a small bite served in Venice', say: 'eel cheek-KEHT-toh' },
      { term: 'l’arancina', means: 'a fried rice ball (Palermo)', say: 'lah-rahn-CHEE-nah' },
      { term: 'il caffè sospeso', means: 'a coffee paid for in advance', say: 'eel kahf-FEH soh-SPEH-zoh' },
      { term: 'l’anguria', means: 'watermelon (northern word)', say: 'lahn-GOO-ryah' },
      { term: 'il cocomero', means: 'watermelon (Rome, Tuscany)', say: 'eel koh-KOH-meh-roh' },
      { term: 'la cassa', means: 'the till, the cash desk', say: 'lah KAHS-sah' },
      { term: 'lo scontrino', means: 'the receipt', say: 'loh skohn-TREE-noh' },
      { term: 'secondo me', means: 'in my opinion', say: 'seh-KOHN-doh MEH' },
      { term: 'dipende', means: 'it depends', say: 'dee-PEHN-deh' },
      { term: 'tipico', means: 'typical, traditional', say: 'TEE-pee-koh' },
    ],
    homework: {
      deed: 'Record a one-minute talk about a region of Italy and its habits',
      how: '1. Pick one region of Italy and read one page about its food and customs on the official tourism site. 2. Write five Italian sentences: where it is, one dish or drink, one habit, one word that differs, and an opinion with secondo me. 3. Say them aloud as a one-minute talk and record it. 4. Add one question you would ask a person from there. Keep the notes and the recording.',
      link: 'https://www.italia.it/en',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ital302-9',
    title: 'The job interview: il colloquio di lavoro',
    minutes: 14,
    goals: [
      'Prepare an Italian CV and read a job ad like cercasi',
      'Answer the usual interview questions in Lei, with proof and honesty',
      'Write a short thank-you email to the interviewer',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit 3 takes your Italian to work. Today: a job interview, il colloquio, at a bilingual café in Bologna.',
        board: {
          title: 'ITAL 302 · Lesson 9: Il colloquio di lavoro',
          lines: [
            'The job: a bilingual café in Bologna',
            'The papers: il CV and the cover email',
            'The interview: Lei, and the past for experience',
            'The thank-you email afterward',
          ],
        },
      },
      { say: 'The ad says: Cercasi cameriere o cameriera, italiano e inglese, part-time, fine settimana. Cercasi means “wanted.” You are the person they want.' },
      { say: 'One real-world note first. To work in Italy you need the legal right to do so. Check the rules for your passport before you apply for a real job.' },
      {
        say: 'First the papers. In Italy a CV is called il curriculum, and it is short and plain.',
        board: {
          title: 'The curriculum',
          lines: [
            'Dati personali · Esperienza · Istruzione · Lingue',
            'One or two pages, newest job first',
            'Europass: a free, common European format',
            'Privacy line: “Autorizzo il trattamento dei dati personali”',
            'A photo is optional, not required',
          ],
        },
      },
      { say: 'Dates use Italian months, day first: 12 giugno 2024. And under Lingue, be honest: say your real level, not a wish.' },
      { phrase: { text: 'Il mio italiano è di livello intermedio.', say: 'eel MEE-oh ee-tah-LYAH-noh EH dee lee-VEHL-loh een-tehr-MEH-dyoh', means: 'My Italian is at an intermediate level.' } },
      { phrase: { text: 'Le allego il mio curriculum.', say: 'leh ahl-LEH-goh eel MEE-oh koor-REE-koo-loom', means: 'I am attaching my CV for you.' } },
      {
        check: {
          ask: 'You can handle everyday talk in Italian, with some mistakes. What do you write under Lingue?',
          replies: ['Italiano: madrelingua', 'Italiano: perfetto', 'Italiano: livello base (A1)', 'Italiano: livello intermedio (B1)'],
          right: 3,
          why: 'Write the level you really have. Madrelingua means native speaker and perfetto is a claim an interviewer tests in a minute. A1 would undersell you.',
        },
      },
      { say: 'Manner matters. Arrive a few minutes early, shake hands, say buongiorno, and use Lei until the manager says otherwise.' },
      {
        say: 'Now the questions. You will hear Lei forms, and you answer about yourself with io and the past tense for experience.',
        board: {
          title: 'Common interview questions',
          lines: [
            'Mi parli di Lei. = Tell me about yourself.',
            'Ha già lavorato in un bar?',
            'Perché vuole lavorare da noi?',
            'Quando può iniziare?',
            'Ha delle domande? = Do you have any questions?',
          ],
        },
      },
      {
        check: {
          ask: 'The manager asks: “Perché vuole lavorare da noi?” Which answer fits an interview?',
          replies: ['Perché mi servono i soldi, boh.', 'Perché sì!', 'Perché mi piace parlare con le persone e voglio migliorare il mio italiano.', 'Perché tu sei simpatica.'],
          right: 2,
          why: 'It gives a real reason in a polite, honest tone. Boh and perché sì sound careless, and tu is wrong for a manager.',
        },
      },
      {
        say: 'A strong answer has a shape. Say who you are, give proof, say what you offer, and say when. Keep fillers few.',
        board: {
          title: 'The shape of a strong answer',
          lines: [
            'Who: Mi chiamo Luca e studio lingue.',
            'Proof: Ho lavorato due estati in un caffè.',
            'Offer: Sono puntuale e disponibile.',
            'When: Posso iniziare da lunedì.',
            'Lei for them, io for you, few fillers',
          ],
        },
      },
      { phrase: { text: 'Ho lavorato per due estati in un bar.', say: 'oh lah-voh-RAH-toh pehr DOO-eh eh-STAH-tee een oon BAHR', means: 'I worked in a bar for two summers.' } },
      { phrase: { text: 'Sono disponibile a lavorare nei fine settimana.', say: 'SOH-noh dee-spoh-NEE-bee-leh ah lah-voh-RAH-reh NEH-ee FEE-neh seht-tee-MAH-nah', means: 'I am available to work on weekends.' } },
      { say: 'Be ready to describe your work in plain verbs. Servire ai tavoli, preparare il caffè, usare la cassa: these three cover most of a café job.' },
      { say: 'At the end, ask a question. It shows interest. Come sono i turni? asks what the shifts are like. Do not ask about pay in the first minute.' },
      { speak: { text: 'Mi chiamo Luca e studio lingue.', say: 'mee KYAH-moh LOO-kah eh STOO-dyoh LEEN-gweh', means: 'My name is Luca and I study languages.' } },
      { speak: { text: 'Posso iniziare da lunedì.', say: 'POHS-soh ee-nee-TSYAH-reh dah loo-neh-DEE', means: 'I can start on Monday.' } },
      { speak: { text: 'Come sono i turni di lavoro?', say: 'KOH-meh SOH-noh ee TOOR-nee dee lah-VOH-roh', means: 'What are the work shifts like?' } },
      {
        say: 'After the interview, send a short email within a day. It is polite, and it keeps your name in front of her.',
        board: {
          title: 'The thank-you email',
          lines: [
            'Oggetto: Grazie per il colloquio',
            'Gentile Signora Bianchi,',
            'La ringrazio per il tempo che mi ha dedicato.',
            'Resto a disposizione per ogni informazione.',
            'Cordiali saluti, Luca Verdi',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening fits an email to a manager you met once?',
          replies: ['Ciao Bianchi!', 'Gentile Signora Bianchi,', 'Cara Bianchi,', 'Ehi, signora!'],
          right: 1,
          why: 'Gentile plus the title is the formal opening, with Lei in the body. Ciao and cara are for friends, and ehi is far too casual.',
        },
      },
      {
        lab: {
          title: 'A mock interview',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta plays Signora Bianchi, the café manager, with your CV in her hand.',
          steps: [
            {
              do: 'Greet the manager',
              ask: 'Signora Bianchi says: “Buongiorno, si accomodi.” You answer:',
              replies: ['Ciao Bianchi, grazie!', 'Buongiorno, signora Bianchi. Piacere, e grazie.', 'Salve, come stai?'],
              right: 1,
              why: 'Buongiorno, her title and a thanks are right for a manager, and the reply stays polite. The other two are casual or use tu.',
            },
            { do: 'Hear her first question', see: 'She glances at your CV and says: “Mi parli di Lei, Luca.”' },
            {
              do: 'Tell her about you',
              ask: 'Which opening is best?',
              replies: ['Mi chiamo Luca, studio lingue e ho lavorato due estati in un caffè.', 'Boh, cioè, sono Luca, insomma.', 'Sono un perfetto madrelingua.'],
              right: 0,
              why: 'It names you, your studies and your proof in one breath. Boh, cioè and insomma are three fillers in a row, and madrelingua is a claim you cannot support.',
            },
            {
              do: 'Say when you can start',
              ask: 'She asks: “Quando può iniziare?” You are free from Monday.',
              replies: ['Posso iniziare da lunedì.', 'Puoi chiamarmi domani.', 'Boh, vediamo.'],
              right: 0,
              why: 'It answers in the io form with a clear date. Puoi is tu, and boh, vediamo is no answer.',
            },
            {
              do: 'Ask your question',
              ask: 'She says: “Ha delle domande?” Which is best?',
              replies: ['Come sono i turni di lavoro?', 'Quanto guadagna Lei?', 'No, niente, ciao.'],
              right: 0,
              why: 'A question about the work shows interest. Asking what she earns is rude, and a flat no, ciao ends on a dull note.',
            },
          ],
          record: 'Write your own answer to “Mi parli di Lei” in four short sentences.',
          after: 'That is a whole interview, in Lei, with proof and a question. Real managers hear exactly this.',
        },
      },
      { translate: { ask: 'Write in Italian: I worked in a café for two summers.', accept: ['Ho lavorato in un caffè per due estati.', 'ho lavorato in un caffe per due estati', 'ho lavorato in un bar per due estati', 'ho lavorato per due estati in un caffè', 'ho lavorato per due estati in un bar'], hint: 'Ho lavorato + per due estati' } },
      { translate: { ask: 'Write in Italian: I can start on Monday.', accept: ['Posso iniziare lunedì.', 'posso iniziare da lunedì', 'posso cominciare lunedì', 'posso cominciare da lunedì', 'posso iniziare lunedi'], hint: 'Posso + the infinitive of “to start”' } },
      {
        listen: {
          text: 'Ha già lavorato in un bar?',
          ask: 'What is she asking?',
          replies: ['Whether you have worked in a café before', 'Whether you want a drink', 'When you are free'],
          right: 0,
          why: 'Ha già lavorato in un bar? uses Lei, and già means already: have you worked in a bar before?',
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the parts of a strong interview answer in Italian?',
          look: ['who', 'proof', 'experience', 'offer', 'when', 'available'],
          model: 'Say who you are, give proof of experience with the past tense, say what you offer, such as being punctual, and say when you can start. Use Lei for the manager and keep fillers few.',
        },
      },
      { pause: 'Domande? Any questions about the CV, the interview or the email? Ask me, hold V to talk or type it.' },
      { say: 'Next time: the telephone. No face, no hands, only your voice, and names that must be spelled letter by letter.' },
    ],
    recap: [
      'An Italian CV (curriculum) is short: dati personali, esperienza, istruzione, lingue, with Italian months and a privacy line. A photo is optional.',
      'In an interview, answer in io with the past for proof: Ho lavorato… Say your real level, never madrelingua if it is not true.',
      'A strong answer says who you are, gives proof, says what you offer, and says when you can start. Ask one question at the end.',
      'Send a short thank-you email: Gentile…, La ringrazio…, Resto a disposizione, Cordiali saluti.',
    ],
    words: [
      { term: 'il colloquio', means: 'the interview', say: 'eel kohl-LOHK-kwyoh' },
      { term: 'il curriculum', means: 'the CV, the résumé', say: 'eel koor-REE-koo-loom' },
      { term: 'cercasi', means: 'wanted (in an ad)', say: 'CHEHR-kah-zee' },
      { term: 'l’esperienza', means: 'experience', say: 'leh-speh-RYEHN-tsah' },
      { term: 'disponibile', means: 'available', say: 'dee-spoh-NEE-bee-leh' },
      { term: 'puntuale', means: 'punctual', say: 'poon-too-AH-leh' },
      { term: 'il turno', means: 'the shift', say: 'eel TOOR-noh' },
      { term: 'il datore di lavoro', means: 'the employer', say: 'eel dah-TOH-reh dee lah-VOH-roh' },
      { term: 'assumere', means: 'to hire', say: 'ahs-SOO-meh-reh' },
      { term: 'lo stipendio', means: 'the pay, the salary', say: 'loh stee-PEHN-dyoh' },
      { term: 'il livello', means: 'the level', say: 'eel lee-VEHL-loh' },
      { term: 'madrelingua', means: 'native speaker, mother tongue', say: 'mah-dreh-LEEN-gwah' },
    ],
    homework: {
      deed: 'Draft your CV in Italian and write five interview answers',
      how: '1. Open a document and set out your real CV in Italian under four headings: Dati personali, Esperienza, Istruzione, Lingue. Use Italian month names and give your honest level of Italian. 2. Leave out anything private, such as your home address, if you ever share it. 3. Write five answers in Italian to: Mi parli di Lei, Perché vuole lavorare da noi, Ha già lavorato…, Quando può iniziare, Ha delle domande. 4. Say each answer aloud once. Keep the file; you do not need to send it anywhere.',
      link: 'https://europass.europa.eu/en',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ital302-10',
    title: 'Phone and email at work: Pronto, qui è…',
    minutes: 13,
    goals: [
      'Answer a work call, hold a caller and take a message in Italian',
      'Spell a name with the Italian city alphabet and read numbers back',
      'Write a clear work email to a client and to a colleague',
    ],
    steps: [
      {
        say: 'Buongiorno! A phone has no face and no hands, so every word must be clear. Today you do the telephone and the work email.',
        board: {
          title: 'ITAL 302 · Lesson 10: Phone and email',
          lines: [
            'Answering and asking for someone',
            'Taking a message and spelling a name',
            'Emails to a client and to a colleague',
            'Facts first: who, number, what, when',
          ],
        },
      },
      { say: 'You are an intern at a small travel agency in Turin. The boss is out, and the phone rings. Today you answer, take a message and write it up.' },
      {
        say: 'Here is the call, line by line. Notice that at work, you name the firm first.',
        board: {
          title: 'On the phone',
          lines: [
            'Agenzia Bellavista, buongiorno, sono Luca.',
            'Chi parla? = Who is speaking?',
            'Vorrei parlare con il dottor Ferri.',
            'Un attimo, glielo passo. · Resti in linea.',
            'Non c’è. Vuole lasciare un messaggio?',
          ],
        },
      },
      { say: 'Pronto means “ready,” and people say it when they answer a call at home. At work, say the name of the firm, then buongiorno, then your name.' },
      { phrase: { text: 'Agenzia Bellavista, buongiorno, sono Luca.', say: 'ah-jehn-TSEE-ah behl-lah-VEE-stah, bwohn-JOHR-noh, SOH-noh LOO-kah', means: 'Bellavista Agency, good morning, Luca speaking.' } },
      { phrase: { text: 'Un attimo, glielo passo.', say: 'oon AHT-tee-moh, LYEH-loh PAHS-soh', means: 'One moment, I’ll put him on.' } },
      { phrase: { text: 'Mi dispiace, non c’è. Vuole lasciare un messaggio?', say: 'mee dee-SPYAH-cheh, nohn CHEH. VWOH-leh lah-SHAH-reh oon mehs-SAHD-joh', means: 'I’m sorry, he’s not in. Would you like to leave a message?' } },
      {
        check: {
          ask: 'A client asks for Dottor Ferri, who is out. What do you say?',
          replies: ['Ciao, richiama tu!', 'Boh, non lo so.', 'Un attimo, glielo passo.', 'Mi dispiace, non c’è. Vuole lasciare un messaggio?'],
          right: 3,
          why: 'He is out, so you offer to take a message, in Lei. Glielo passo would put on a person who is not there.',
        },
      },
      {
        say: 'Names get lost on the phone. Italians spell with the names of cities, and you should have the list by your desk.',
        board: {
          title: 'Spelling with cities',
          lines: [
            'A come Ancona · B come Bologna · C come Como',
            'D come Domodossola · E come Empoli · F come Firenze',
            'G come Genova · I come Imola · L come Livorno',
            'M come Milano · N come Napoli · O come Otranto',
            'P Palermo · R Roma · S Savona · T Torino · V Venezia',
          ],
        },
      },
      { say: 'Verdi, for example: V come Venezia, E come Empoli, R come Roma, D come Domodossola, I come Imola. Say the letter, then the city.' },
      { speak: { text: 'V come Venezia, E come Empoli.', say: 'VOO KOH-meh veh-NEH-tsyah, EH KOH-meh EHM-poh-lee', means: 'V as in Venice, E as in Empoli.' } },
      {
        say: 'Now write the message. A good note has four facts: who called, the number, what they want, and when. Nothing else.',
        board: {
          title: 'The message note',
          lines: [
            'Per: dottor Ferri · Da: signora Rossi',
            'Numero: 011 555 0147',
            'Messaggio: richiama oggi per il viaggio a Lisbona',
            'Preso da: Luca, ore 10:15',
            'Facts only: no guesses, no opinions',
          ],
        },
      },
      { say: 'Always read the name and the number back. It takes ten seconds and saves a lost client. If you cannot hear, say so plainly.' },
      { phrase: { text: 'Ripeto il numero, per sicurezza.', say: 'ree-PEH-toh eel NOO-meh-roh, pehr see-koo-REHT-tsah', means: 'Let me repeat the number, to be sure.' } },
      { say: 'If you cannot hear a caller well, do not guess. A phone makes every sound smaller, and a guessed name is a lost client.' },
      { speak: { text: 'Può parlare più lentamente, per favore?', say: 'PWOH pahr-LAH-reh PYOO lehn-tah-MEHN-teh, pehr fah-VOH-reh', means: 'Can you speak more slowly, please?' } },
      { speak: { text: 'Vorrei parlare con il dottor Ferri.', say: 'vohr-REH-ee pahr-LAH-reh kohn eel doht-TOHR FEHR-ree', means: 'I would like to speak to Dr. Ferri.' } },
      {
        say: 'Now the email. It is formal for a client, and it is looser for a colleague. Same skeleton, different warmth.',
        board: {
          title: 'A work email',
          lines: [
            'Oggetto: Richiesta di preventivo (a quote)',
            'Buongiorno, signora Rossi, · Ciao Marco,',
            'In allegato trova il programma del viaggio.',
            'Resto a disposizione per ogni chiarimento.',
            'Cordiali saluti, Luca · A presto, Luca',
          ],
        },
      },
      { say: 'Tu or Lei, as in Lesson 5: a client gets Lei, and colleagues often get tu. For a group, Buongiorno a tutti is a safe opening.' },
      {
        check: {
          ask: 'You send the trip program to a client as a file. Which sentence fits?',
          replies: ['Allegata la tua casa, grazie.', 'In allegato trova il programma del viaggio.', 'Il programma è allegato di te.', 'Sotto in trovi il programma.'],
          right: 1,
          why: 'In allegato is the standard way to say “attached,” and trova is the Lei verb. The other three are not good Italian.',
        },
      },
      {
        lab: {
          title: 'A call at the agency',
          at: 0,
          intro: 'Come to the demonstration table. The phone rings, and Fiammetta plays the caller. You are the intern.',
          steps: [
            { do: 'Hear the ring', see: 'The phone rings. A voice says: “Pronto? Vorrei parlare con il dottor Ferri, per favore.”' },
            {
              do: 'Answer the call',
              ask: 'The caller is a stranger and the boss is out. How do you start?',
              replies: ['Agenzia Bellavista, buongiorno, sono Luca.', 'Pronto, chi sei?', 'Boh? Chi è?'],
              right: 0,
              why: 'At work, say the firm, then buongiorno, then your name. The other two are rude or use tu.',
            },
            { do: 'Hear her name', see: 'She says: “Sono la signora Rossi, il mio numero è 011 555 0147. Può chiedergli di richiamarmi oggi per il viaggio a Lisbona?”' },
            {
              do: 'Ask for the spelling',
              ask: 'You want her name spelled. What do you say?',
              replies: ['Come si scrive il cognome, per favore?', 'Chi sei tu?', 'Non capisco, boh.'],
              right: 0,
              why: 'Come si scrive…? asks for a spelling politely, and the sentence is clear.',
            },
            { do: 'Hear her spell it', see: 'She spells: “R come Roma, O come Otranto, S come Savona, S come Savona, I come Imola.” Rossi.' },
            {
              do: 'Close the call',
              ask: 'How do you finish politely?',
              replies: ['Ripeto il numero, per sicurezza. Il dottor Ferri La richiamerà oggi. Buona giornata!', 'Ciao, ciao!', 'Non c’è, boh.'],
              right: 0,
              why: 'It reads back the number, promises the next step and ends kindly. The other two give her nothing.',
            },
          ],
          record: 'Write the message note for this call: who, number, what and when.',
          after: 'Name, number, message, read back. A boss who finds this on his desk knows exactly what to do.',
        },
      },
      { translate: { ask: 'Write in Italian: One moment, I’ll put him on. (to a client)', accept: ['Un attimo, glielo passo.', 'un attimo glielo passo', 'un momento, glielo passo', 'un momento glielo passo', 'resti in linea, glielo passo'], hint: 'Un attimo, + glielo + passo' } },
      { translate: { ask: 'Write in Italian: You will find the program attached. (to a client)', accept: ['In allegato trova il programma.', 'in allegato trova il programma', 'in allegato trova il programma del viaggio', 'in allegato le invio il programma', 'le invio in allegato il programma'], hint: 'In allegato + the Lei verb trovare' } },
      {
        listen: {
          text: 'Resti in linea, La passo al dottor Ferri.',
          ask: 'What is the speaker doing?',
          replies: ['Asking you to hold and putting you through', 'Hanging up on you', 'Taking a message'],
          right: 0,
          why: 'Resti in linea means stay on the line, and La passo is “I am putting you through,” both Lei.',
        },
      },
      {
        note: {
          prompt: 'Write your own message note for a call: who called, the number, what they want and when. Facts only.',
          example: 'Per: Sofia · Da: Paolo · Numero: 333 555 0182 · Chiede di richiamare domani mattina.',
        },
      },
      { pause: 'Domande? Any questions about phone calls, spelling or emails? Ask me, hold V to talk or type it.' },
      { say: 'Next time: a hotel desk at night. A guest arrives, you check her in, and you leave a note for the morning.' },
    ],
    recap: [
      'At work, answer with the firm, buongiorno and your name: Agenzia Bellavista, buongiorno, sono Luca. Hold a caller with Un attimo or Resti in linea.',
      'Spell a name with cities: V come Venezia, E come Empoli. Read the name and the number back: Ripeto il numero, per sicurezza.',
      'A message note holds four facts: who, the number, what and when. No guesses and no opinions.',
      'An email has an oggetto, Lei for a client, tu for a friendly colleague, In allegato… and Cordiali saluti or A presto.',
    ],
    words: [
      { term: 'pronto', means: 'hello (answering a call), ready', say: 'PROHN-toh' },
      { term: 'un attimo', means: 'one moment', say: 'oon AHT-tee-moh' },
      { term: 'resti in linea', means: 'stay on the line (Lei)', say: 'REH-stee een LEE-neh-ah' },
      { term: 'il messaggio', means: 'the message', say: 'eel mehs-SAHD-joh' },
      { term: 'richiamare', means: 'to call back', say: 'ree-kyah-MAH-reh' },
      { term: 'in allegato', means: 'attached', say: 'een ahl-leh-GAH-toh' },
      { term: 'l’oggetto', means: 'the subject line', say: 'lohd-JEHT-toh' },
      { term: 'il preventivo', means: 'the quote, the estimate', say: 'eel preh-vehn-TEE-voh' },
      { term: 'il chiarimento', means: 'the clarification', say: 'eel kyah-ree-MEHN-toh' },
      { term: 'resto a disposizione', means: 'I remain at your disposal', say: 'REH-stoh ah dee-spoh-zee-TSYOH-neh' },
      { term: 'come si scrive?', means: 'how is it spelled?', say: 'KOH-meh see SKREE-veh' },
      { term: 'per sicurezza', means: 'to be sure', say: 'pehr see-koo-REHT-tsah' },
    ],
    homework: {
      deed: 'Spell your name with cities, record it, and write a work email',
      how: '1. Write your full name and the city where you live, and spell each with the Italian city alphabet from this lesson. 2. Say it aloud and record it on your phone. Then play it back and check that every letter is clear. 3. Write one short email in Italian from an intern to a client, with an oggetto, Lei, one thing attached and a closing. 4. Write one more to a friendly colleague in tu. Keep the recording and both emails.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ital302-11',
    title: 'Front of house: a hotel desk at night',
    minutes: 14,
    goals: [
      'Check a guest in, ask for a document and explain the floors and breakfast',
      'Protect a guest’s privacy and apologize before you fix a problem',
      'Write a short handoff note for the next shift',
    ],
    steps: [
      {
        say: 'Buonasera! Italy lives on hospitality, and many jobs for a speaker of Italian are at a desk like this one. Today you work the night shift.',
        board: {
          title: 'ITAL 302 · Lesson 11: Front of house',
          lines: [
            'The job: night desk at a small hotel in Florence',
            'Check-in: booking, ID, the key',
            'Information: breakfast, floors, check-out',
            'The handoff note to the morning shift',
          ],
        },
      },
      { say: 'It is ten at night at the Hotel Arno. A tired guest arrives. Your job is to welcome her, check her in, and leave a note for the morning.' },
      {
        say: 'First the check-in. Use Lei with every guest, and keep each sentence short and warm.',
        board: {
          title: 'Check-in',
          lines: [
            'Buonasera! Ha una prenotazione?',
            'A nome di chi? = Under what name?',
            'Mi serve un documento, per favore.',
            'Ecco la chiave della camera quattro.',
            'La Sua camera è al secondo piano.',
          ],
        },
      },
      { say: 'In Italy a hotel must register each guest from an ID document. It is the law, not a doubt about her. Ask politely, and keep the document private.' },
      { phrase: { text: 'Buonasera! Ha una prenotazione?', say: 'bwoh-nah-SEH-rah! AH OO-nah preh-noh-tah-TSYOH-neh', means: 'Good evening! Do you have a reservation?' } },
      { phrase: { text: 'Mi serve un documento, per favore.', say: 'mee SEHR-veh oon doh-koo-MEHN-toh, pehr fah-VOH-reh', means: 'I need an ID document, please.' } },
      {
        say: 'Next the information guests always need. One of these will confuse an American, so say it clearly.',
        board: {
          title: 'Floors, breakfast, check-out',
          lines: [
            'Piano terra = ground floor',
            'Primo piano = the floor ABOVE the ground floor',
            'La colazione è dalle sette alle dieci.',
            'Il check-out è entro le undici.',
            'La tassa di soggiorno = the city tax, per night',
          ],
        },
      },
      { say: 'In an Italian building, primo piano is one flight up from the ground, which an American calls the second floor. Say it, and point to the stairs.' },
      { say: 'Many cities charge a small tourist tax, la tassa di soggiorno, per person per night. Hotels often collect it at check-in or at check-out.' },
      { phrase: { text: 'La colazione è dalle sette alle dieci.', say: 'lah koh-lah-TSYOH-neh EH DAHL-leh SEHT-teh AHL-leh DYEH-chee', means: 'Breakfast is from seven to ten.' } },
      {
        check: {
          ask: 'A guest asks for the “primo piano.” Where in an Italian building is it?',
          replies: ['The ground floor', 'The floor above the ground floor', 'The basement', 'The roof'],
          right: 1,
          why: 'The ground floor is piano terra, and the primo piano is the first floor above it. That is the American second floor.',
        },
      },
      {
        say: 'Now manner, which is half the job. Guests remember how you made them feel, more than your grammar.',
        board: {
          title: 'Manner and privacy',
          lines: [
            'Lei with every guest: Come posso aiutarla?',
            'Offer more: Desidera altro? = Anything else?',
            'Apologize first, then fix: Mi scusi, controllo subito.',
            'Never give a guest’s room to a stranger',
            'A smile is part of the service',
          ],
        },
      },
      { say: 'Privacy is an ethic of the job. If a stranger asks for a guest’s room, do not give it. Offer to take a message instead.' },
      { phrase: { text: 'Mi dispiace, non posso dare informazioni sugli ospiti.', say: 'mee dee-SPYAH-cheh, nohn POHS-soh DAH-reh een-fohr-mah-TSYOH-nee SOO-lyee OH-spee-tee', means: 'I’m sorry, I can’t give information about guests.' } },
      { speak: { text: 'Ecco la chiave della camera quattro.', say: 'EHK-koh lah KYAH-veh DEHL-lah KAH-meh-rah KWAHT-troh', means: 'Here is the key to room four.' } },
      { speak: { text: 'Desidera altro? Mi dica pure.', say: 'deh-ZEE-deh-rah AHL-troh? mee DEE-kah POO-reh', means: 'Would you like anything else? Go ahead and tell me.' } },
      { speak: { text: 'Mi scusi, controllo subito.', say: 'mee SKOO-zee, kohn-TROHL-loh SOO-bee-toh', means: 'Excuse me, I’ll check right away.' } },
      {
        check: {
          ask: 'A caller asks: “Che camera ha il signor Neri?” What do you do?',
          replies: ['Mi dispiace, non posso dare informazioni. Vuole lasciare un messaggio?', 'Camera sette, primo piano.', 'Boh, controllo.', 'Gliela dico volentieri.'],
          right: 0,
          why: 'A stranger does not get a guest’s room. You protect the guest and offer a message. The other replies give the room away or sound careless.',
        },
      },
      {
        say: 'Before you go home, you write the handoff, il passaggio di consegne. The morning shift must be able to work without calling you.',
        board: {
          title: 'Passaggio di consegne',
          lines: [
            'Camera 4: arrivo alle 22:10, documento registrato',
            'Colazione richiesta alle 8:00',
            'Sveglia alle 6:30 (wake-up call)',
            'Problema: il Wi-Fi della camera 2 non funziona',
            'Da fare: chiamare il tecnico',
          ],
        },
      },
      { say: 'A handoff has four parts: who is here, what they asked for, what is broken, and what to do. Short lines. The next person must not have to ask you.' },
      {
        check: {
          ask: 'Which line is the most useful in a handoff to the morning shift?',
          replies: ['Tutto bene, boh.', 'La signora è simpatica.', 'Camera 4: colazione alle 8, sveglia alle 6:30.', 'Ho fatto un sacco di cose.'],
          right: 2,
          why: 'It names the room and gives two facts the morning shift can act on. The other lines give no useful information.',
        },
      },
      {
        lab: {
          title: 'Check-in at the Hotel Arno',
          at: 0,
          intro: 'Come to the demonstration table. It is the front desk, and Fiammetta arrives as a tired guest with a suitcase.',
          steps: [
            { do: 'Hear the guest', see: 'Fiammetta puts down her suitcase: “Buonasera. Ho prenotato a nome Smith, per due notti.”' },
            {
              do: 'Greet and find the booking',
              ask: 'How do you greet her and confirm the booking?',
              replies: ['Buonasera! Un attimo, controllo. Smith, due notti, giusto?', 'Ciao! Chi sei?', 'Boh, non lo so.'],
              right: 0,
              why: 'It welcomes her, takes a moment and repeats the facts. The others use tu or give her nothing.',
            },
            {
              do: 'Ask for her ID',
              ask: 'You need her passport. How do you ask?',
              replies: ['Dammi il passaporto.', 'Mi serve un documento, per favore. Serve per la registrazione.', 'Documento!'],
              right: 1,
              why: 'A polite request with the reason, because the law requires it. The others are blunt or use tu.',
            },
            {
              do: 'Show her the room',
              ask: 'Her room is the secondo piano, two floors above the ground floor, with a lift on the right. What do you say?',
              replies: ['Boh, in alto.', 'Il primo piano, sì.', 'La Sua camera è al secondo piano, c’è l’ascensore a destra.'],
              right: 2,
              why: 'It gives the floor, correctly, and the way to go. Boh, in alto helps nobody, and primo piano would be the wrong floor.',
            },
            {
              do: 'Answer about breakfast',
              ask: 'She asks about breakfast. You say:',
              replies: ['La colazione è dalle sette alle dieci, al piano terra.', 'Non lo so.', 'Fai colazione quando vuoi, ciao.'],
              right: 0,
              why: 'It gives the time and the place in Lei. The other replies are unhelpful or use tu.',
            },
          ],
          record: 'Write a four-line welcome you could say to any guest at the desk.',
          after: 'Welcome, document, room, breakfast. A guest who hears this goes up to bed happy.',
        },
      },
      { translate: { ask: 'Write in Italian: Do you have a reservation, madam?', accept: ['Ha una prenotazione, signora?', 'ha una prenotazione signora', 'ha una prenotazione?', 'ha prenotato, signora?'], hint: 'Ha + una + the word for reservation' } },
      { translate: { ask: 'Write in Italian: Breakfast is from seven to ten.', accept: ['La colazione è dalle sette alle dieci.', 'la colazione è dalle 7 alle 10', 'la colazione e dalle sette alle dieci', 'la colazione è dalle sette alle 10', 'la colazione è dalle 7 alle dieci'], hint: 'La colazione è dalle … alle …' } },
      {
        listen: {
          text: 'Il check-out è entro le undici.',
          ask: 'What is the guest told?',
          replies: ['She must leave the room by eleven', 'Breakfast ends at eleven', 'The hotel opens at eleven'],
          right: 0,
          why: 'Il check-out è entro le undici means the check-out is by eleven o’clock.',
        },
      },
      {
        note: {
          prompt: 'Write a five-line handoff note in Italian for an invented shift: who, requests, a problem and a thing to do.',
          example: 'Camera 3: signor Bruno, sveglia alle 6. Problema: acqua calda. Da fare: chiamare il tecnico.',
        },
      },
      { pause: 'Domande? Any questions about check-in, the floors, privacy or the handoff? Ask me, hold V to talk or type it.' },
      { say: 'Next time: standing between two people who share no language, and how to do it fairly.' },
    ],
    recap: [
      'At a front desk, use Lei: Ha una prenotazione?, Mi serve un documento, per favore. A hotel registers every guest from an ID and keeps it private.',
      'Primo piano is the floor above the piano terra. Say breakfast hours as dalle sette alle dieci and check-out as entro le undici.',
      'Protect privacy: never give a guest’s room to a stranger. Apologize, then fix: Mi scusi, controllo subito.',
      'A handoff note says who is here, what they asked for, what is broken and what to do, in short lines.',
    ],
    words: [
      { term: 'la prenotazione', means: 'the reservation', say: 'lah preh-noh-tah-TSYOH-neh' },
      { term: 'il documento', means: 'the ID document', say: 'eel doh-koo-MEHN-toh' },
      { term: 'la chiave', means: 'the key', say: 'lah KYAH-veh' },
      { term: 'il piano terra', means: 'the ground floor', say: 'eel PYAH-noh TEHR-rah' },
      { term: 'il primo piano', means: 'the first floor above the ground', say: 'eel PREE-moh PYAH-noh' },
      { term: 'la colazione', means: 'breakfast', say: 'lah koh-lah-TSYOH-neh' },
      { term: 'la tassa di soggiorno', means: 'the city tourist tax', say: 'lah TAHS-sah dee sohd-JOHR-noh' },
      { term: 'l’ascensore', means: 'the lift, the elevator', say: 'lah-shehn-SOH-reh' },
      { term: 'l’ospite', means: 'the guest', say: 'LOH-spee-teh' },
      { term: 'il passaggio di consegne', means: 'the handoff, the shift report', say: 'eel pahs-SAHD-joh dee kohn-SEHN-yeh' },
      { term: 'la sveglia', means: 'the wake-up call, the alarm', say: 'lah ZVEH-lyah' },
      { term: 'il turno di notte', means: 'the night shift', say: 'eel TOOR-noh dee NOHT-teh' },
    ],
    homework: {
      deed: 'Write a one-page welcome sheet in Italian for a guest at your home',
      how: '1. Imagine an Italian-speaking friend is visiting you for two nights. 2. Write a one-page welcome sheet in Italian in tu, or voi for two or more friends: a greeting, the Wi-Fi name, the bathroom and the kitchen, breakfast time, when to leave and who to call. 3. Add a line about the floors if your building has stairs. 4. Read it aloud and fix every stumble. Keep the page, and show it to a friend if you can.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ital302-12',
    title: 'Between two languages: helping people understand',
    minutes: 14,
    goals: [
      'Pass on what was said faithfully, in short pieces, and ask when you are unsure',
      'Know when a task needs a professional interpreter or translator',
      'Give a short, factual summary to the person who needed the help',
    ],
    steps: [
      {
        say: 'Buongiorno! Sooner or later someone will ask you to help two people understand each other. Today you learn to do that fairly.',
        board: {
          title: 'ITAL 302 · Lesson 12: Between two languages',
          lines: [
            'The job: helping two people understand',
            'Interprete or traduttore: speaking or writing',
            'Faithful, short and honest: the ethics',
            'The summary you give afterward',
          ],
        },
      },
      { say: 'You are at a market stall in Bologna. A tourist cannot ask for cheese, and the seller cannot answer her. You step in, and you want to do it properly.' },
      { say: 'Two jobs, two words. An interprete works with speech, in the moment. A traduttore works with written text, and has time. The skills overlap.' },
      {
        say: 'Here are the rules of a go-between. They are the same for a volunteer and for a professional.',
        board: {
          title: 'Rules of a go-between',
          lines: [
            'Say what was said: do not add, cut or soften',
            'Short pieces: one idea at a time',
            'If you do not know a word, say so',
            'Stay neutral: you are a bridge, not a side',
            'Medical, legal, police: get a professional',
          ],
        },
      },
      { say: 'For informal help, “She says that…” is fine: La signora dice che… A professional speaks in the first person. Choose one way and keep to it.' },
      { phrase: { text: 'La signora dice che vorrebbe un pezzo di parmigiano.', say: 'lah seen-YOH-rah DEE-cheh keh vohr-REHB-beh oon PEHT-tsoh dee pahr-mee-JAH-noh', means: 'The lady says she would like a piece of Parmesan.' } },
      { phrase: { text: 'Il signore chiede quanto costa.', say: 'eel seen-YOH-reh KYEH-deh KWAHN-toh KOH-stah', means: 'The gentleman is asking how much it costs.' } },
      {
        say: 'Next, the tools. A good go-between is organized, and nobody minds if you use them in the open.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'A pocket dictionary or app, used openly',
            'A glossary: your word list for the topic',
            'A notebook: names, numbers and dates',
            'Ask to repeat: Può ripetere, per favore?',
            'Check: Ho capito bene? = Did I understand right?',
          ],
        },
      },
      { say: 'Numbers, names, prices and dates are where mistakes cost money. Write them down, and read them back to both people.' },
      { phrase: { text: 'Ho capito bene? Cinque euro all’etto?', say: 'oh kah-PEE-toh BEH-neh? CHEEN-kweh EH-oo-roh ahl-LEHT-toh', means: 'Did I understand right? Five euros per hundred grams?' } },
      {
        check: {
          ask: 'A stallholder says the cheese is “cinque euro all’etto.” What does that mean?',
          replies: ['Five euros per kilo', 'Five euros per 100 grams', 'Five euros each piece', 'Five euros for the whole stall'],
          right: 1,
          why: 'An etto is 100 grams, so five euros all’etto is fifty euros a kilo. Many markets price this way, so check the unit.',
        },
      },
      {
        say: 'Now the hard limit. Some jobs are not for a friend with a good dictionary, however kind he is.',
        board: {
          title: 'When you must not go it alone',
          lines: [
            'A doctor’s visit or a medicine’s dose',
            'A police or legal matter',
            'A contract or an official form',
            'A sworn translation (traduzione giurata)',
            'Say: Serve un interprete professionista.',
          ],
        },
      },
      { say: 'A wrong word in a dose or a contract can hurt a person. Offering to help find a professional is not failure. It is the ethic of the work.' },
      { phrase: { text: 'Serve un interprete professionista.', say: 'SEHR-veh oon een-TEHR-preh-teh proh-fehs-syoh-NEE-stah', means: 'A professional interpreter is needed.' } },
      {
        check: {
          ask: 'A tourist feels unwell and wants you to explain her symptoms to a pharmacist and choose the dose. What do you do?',
          replies: ['Guess the dose and say it', 'Walk away', 'Make up words for the symptoms', 'Pass on her words faithfully; leave the dose to the pharmacist'],
          right: 3,
          why: 'You can carry her words faithfully, but a dose is the pharmacist’s decision. Guessing or inventing words could harm her.',
        },
      },
      {
        say: 'After the help, you tell the tourist what happened. A good summary is short, factual and in order.',
        board: {
          title: 'The summary afterward',
          lines: [
            'In breve: la signora vuole 300 grammi di parmigiano.',
            'Prezzo: cinque euro all’etto, quindici euro in tutto.',
            'Da ricordare: lo vuole sottovuoto (vacuum-packed).',
            'Il venditore chiede: ha bisogno d’altro?',
            'Facts first. No opinions.',
          ],
        },
      },
      { say: 'Notice that the summary opens with In breve and gives numbers. Your opinion of the seller, or a joke, does not belong in it.' },
      { speak: { text: 'Il signore vuole trecento grammi, tre etti.', say: 'eel seen-YOH-reh VWOH-leh treh-CHEHN-toh GRAHM-mee, TREH EHT-tee', means: 'The gentleman wants three hundred grams, three etti.' } },
      { speak: { text: 'Può ripetere più lentamente, per favore?', say: 'PWOH ree-peh-TEH-reh PYOO lehn-tah-MEHN-teh, pehr fah-VOH-reh', means: 'Can you repeat that more slowly, please?' } },
      { speak: { text: 'In breve, costa quindici euro in tutto.', say: 'een BREH-veh, KOH-stah KWEEN-dee-chee EH-oo-roh een TOOT-toh', means: 'In short, it costs fifteen euros in all.' } },
      {
        lab: {
          title: 'Helping at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio sells papers, and Fiammetta plays a tourist who speaks only English.',
          steps: [
            { do: 'Hear the tourist', see: 'Fiammetta asks in English: “How much is this paper, and do you have a map of Bologna?” Signor Tullio waits for you.' },
            {
              do: 'Pass it on in Italian',
              ask: 'Which is the faithful version for Signor Tullio?',
              replies: ['La signora chiede quanto costa il giornale e se avete una mappa di Bologna.', 'La signora vuole un caffè.', 'Boh, parla inglese.'],
              right: 0,
              why: 'It keeps both questions and adds nothing. The others change or drop what she said.',
            },
            { do: 'Hear his answer', see: 'Signor Tullio says: “Il giornale costa due euro e cinquanta. La mappa è gratuita, la trova qui.”' },
            {
              do: 'Pass it back',
              ask: 'What must you tell the tourist?',
              replies: ['The paper costs 2.50 euros, and the map is free', 'The paper is free', 'The map costs 2.50 euros'],
              right: 0,
              why: 'Il giornale costa due euro e cinquanta, and la mappa è gratuita. The other two swap the facts.',
            },
            {
              do: 'Handle a number you missed',
              ask: 'He says another price quickly and you did not catch it. What do you do?',
              replies: ['Ask him to repeat: Può ripetere? Ho capito bene?', 'Guess a number', 'Say nothing'],
              right: 0,
              why: 'Never guess a number. Ask him to repeat, and read it back before you pass it on.',
            },
          ],
          record: 'Write a three-line summary in Italian of this exchange: who asked what, the price, and what is free.',
          after: 'You carried both sides, kept the numbers right and guessed nothing. That is how a go-between earns trust.',
        },
      },
      { translate: { ask: 'Write in Italian: The lady says she would like a piece of cheese.', accept: ['La signora dice che vorrebbe un pezzo di formaggio.', 'la signora dice che vorrebbe un pezzo di formaggio', 'la signora dice che vuole un pezzo di formaggio', 'la signora dice che vorrebbe un pezzo di parmigiano'], hint: 'La signora dice che + vorrebbe' } },
      { translate: { ask: 'Write in Italian: Did I understand right? Five euros per hundred grams?', accept: ['Ho capito bene? Cinque euro all’etto?', 'ho capito bene cinque euro all’etto', 'ho capito bene? cinque euro all\'etto?', 'ho capito bene cinque euro all\'etto', 'ho capito bene cinque euro ogni cento grammi', 'ho capito bene? cinque euro ogni cento grammi?'], hint: 'Ho capito bene? + all’etto' } },
      {
        listen: {
          text: 'Può ripetere, per favore? Non ho capito il prezzo.',
          ask: 'What does the speaker need?',
          replies: ['The price repeated', 'A bigger piece', 'A map'],
          right: 0,
          why: 'Può ripetere means can you repeat, and il prezzo is the price. He did not catch it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must a go-between pass on exactly what was said, and when should he call a professional?',
          look: ['add', 'cut', 'neutral', 'professional', 'medical', 'legal'],
          model: 'A go-between must not add, cut or soften, because both people trust him to carry the meaning. For a doctor, a dose, the police, a contract or an official form, he should say a professional is needed.',
        },
      },
      { pause: 'Domande? Any questions about interpreting, translating or the limits? Ask me, hold V to talk or type it.' },
      { say: 'Unit 4 is yours. You will plan, hold, check and show one real ten-minute conversation in Italian. Bring a partner if you can.' },
    ],
    recap: [
      'An interprete works with speech, a traduttore with writing. Both say what was said, in short pieces, without adding, cutting or softening.',
      'Write down numbers, names and prices and read them back: Ho capito bene? Remember that an etto is 100 grams.',
      'A doctor’s dose, a police or legal matter, a contract or an official form needs a professional: Serve un interprete professionista.',
      'Give a short factual summary afterward: In breve… with the key facts, in order, and no opinions.',
    ],
    words: [
      { term: 'l’interprete', means: 'the interpreter (speech)', say: 'leen-TEHR-preh-teh' },
      { term: 'il traduttore', means: 'the translator (writing)', say: 'eel trah-doot-TOH-reh' },
      { term: 'la traduzione', means: 'the translation', say: 'lah trah-doo-TSYOH-neh' },
      { term: 'fedele', means: 'faithful', say: 'feh-DEH-leh' },
      { term: 'il glossario', means: 'the glossary, a word list', say: 'eel glohs-SAH-ryoh' },
      { term: 'l’etto', means: 'a hundred grams', say: 'LEHT-toh' },
      { term: 'in breve', means: 'in short', say: 'een BREH-veh' },
      { term: 'ho capito bene?', means: 'did I understand right?', say: 'oh kah-PEE-toh BEH-neh' },
      { term: 'ripetere', means: 'to repeat', say: 'ree-PEH-teh-reh' },
      { term: 'neutrale', means: 'neutral', say: 'neh-oo-TRAH-leh' },
      { term: 'giurato', means: 'sworn (a sworn translation)', say: 'joo-RAH-toh' },
      { term: 'il pezzo', means: 'the piece', say: 'eel PEHT-tsoh' },
    ],
    homework: {
      deed: 'Summarize a real Italian notice in English with a glossary',
      how: '1. Find a real notice in Italian on a public website, such as a museum’s opening hours or a town’s market notice. 2. Write a five-line summary in English: what it is, the days and hours, the prices and anything to bring. 3. Make a glossary of eight Italian words from it, with meanings. 4. Mark anything you are not sure of with a question mark. This is a learning exercise, not an official translation. Keep the page.',
      link: 'https://www.uffizi.it/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ital302-13',
    title: 'Plan it: a partner, twelve cards and ten minutes',
    minutes: 14,
    goals: [
      'Choose a partner safely and ask permission to record',
      'Write question cards that cover the past, opinions and plans',
      'Set clear goals for take one and book the date',
    ],
    steps: [
      {
        say: 'Benvenuto to Unit 4. For four lessons you carry one real project: a ten-minute conversation in Italian, recorded, checked, improved and shown.',
        board: {
          title: 'ITAL 302 · Lesson 13: Plan your conversation',
          lines: [
            'The project: one ten-minute talk, recorded twice',
            'Choose a partner and stay safe',
            'Choose topics and write question cards',
            'Set the goals you will check',
          ],
        },
      },
      { say: 'Why this project? Nobody asks for your grade. They ask: can you talk? A recording is real proof, and you can hear your own progress.' },
      {
        say: 'Today is the plan. A good plan is half the talk. First, who will you talk with?',
        board: {
          title: 'Choose a partner',
          lines: [
            'A friend or classmate who speaks Italian',
            'A tutor on a language platform',
            'A local conversation group or Italian club',
            'A language-exchange partner: you help with English',
            'No partner? A solo recording, labeled as solo',
          ],
        },
      },
      { say: 'Be careful online. Use the platform’s own chat, keep your address, phone and school private, never send money, and do not meet a stranger alone.' },
      { say: 'A partner does not have to be perfect. A kind friend who speaks Italian slowly, and who will say “again, please,” is worth more than a stern expert.' },
      { say: 'If you really have nobody, use a voice-message exchange, or record both parts of a dinner as in Lesson 4, and label it solo. It is still practice.' },
      { phrase: { text: 'Ti va di fare conversazione in italiano?', say: 'tee VAH dee FAH-reh kohn-vehr-sah-TSYOH-neh een ee-tah-LYAH-noh', means: 'Do you feel like having a conversation in Italian?' } },
      { phrase: { text: 'Ti dispiace se registro la conversazione?', say: 'tee dee-SPYAH-cheh seh reh-JEES-troh lah kohn-vehr-sah-TSYOH-neh', means: 'Do you mind if I record the conversation?' } },
      { say: 'Always ask before you record, and keep the file private unless your partner agrees to more. Asking is polite, and in some places it is also the law.' },
      {
        check: {
          ask: 'You want to record the conversation with your partner. What do you do first?',
          replies: ['Record in secret, to be natural', 'Ask: Ti dispiace se registro?', 'Post it online at once', 'Skip the recording'],
          right: 1,
          why: 'Ask permission first. A secret recording is rude and may be illegal, and posting it needs your partner’s agreement too.',
        },
      },
      {
        say: 'Now the topics. A ten-minute talk needs more than small talk. Plan a mix, and use what you learned in the whole series.',
        board: {
          title: 'Choose topics',
          lines: [
            'About you: family, studies, work, a typical day',
            'The past: a trip or a funny story',
            'Opinions and plans: secondo me…, l’anno prossimo…',
            'Culture: food, cities, a song or a film',
            'Tu or Lei: agree it at the start',
          ],
        },
      },
      { say: 'Write twelve question cards, one question on each: three about the past, three opinions, three plans and three open ones. They are your safety net.' },
      { phrase: { text: 'Che cosa hai fatto di bello questo weekend?', say: 'keh KOH-zah AH-ee FAHT-toh dee BEHL-loh KWEHS-toh WEE-kehnd', means: 'What nice thing did you do this weekend?' } },
      { phrase: { text: 'Quando ci sentiamo? Sabato alle cinque va bene?', say: 'KWAHN-doh chee sehn-TYAH-moh? SAH-bah-toh AHL-leh CHEEN-kweh vah BEH-neh', means: 'When shall we talk? Is Saturday at five all right?' } },
      {
        say: 'Last, goals. A talk is not good or bad. It either did the things you planned, or it did not. So write the list now.',
        board: {
          title: 'Your checklist for take one',
          lines: [
            'Ten minutes of real talk',
            'The switch to tu, or a clear Lei',
            'Three glue words and three listening sounds',
            'One story in the past, one opinion, one plan',
            'One idiom, and a lifeline when you get stuck',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a good goal for your recorded conversation?',
          replies: ['Speak with no mistakes at all', 'Memorize a speech and read it', 'Avoid every difficult word', 'Talk for ten minutes, use a lifeline when stuck, and tell one story in the past'],
          right: 3,
          why: 'A good goal is something you can count. No mistakes is impossible, and a read speech or avoiding hard words is not a conversation.',
        },
      },
      { say: 'Fix a date. Send a message with the day, the time and the length, and put it in your calendar. A date makes it real. Plan take one for this week.' },
      { speak: { text: 'Possiamo parlare per dieci minuti?', say: 'pohs-SYAH-moh pahr-LAH-reh pehr DYEH-chee mee-NOO-tee', means: 'Can we talk for ten minutes?' } },
      { speak: { text: 'Diamoci del tu, va bene?', say: 'DYAH-moh-chee dehl TOO, vah BEH-neh', means: 'Let’s use tu, all right?' } },
      { speak: { text: 'Se non capisco, ti chiedo di ripetere.', say: 'seh nohn kah-PEE-skoh, tee KYEH-doh dee ree-peh-TEH-reh', means: 'If I don’t understand, I’ll ask you to repeat.' } },
      {
        lab: {
          title: 'Booking the partner',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta plays a possible partner who has just answered your message.',
          steps: [
            { do: 'Hear her answer', see: 'Fiammetta says: “Ciao! Sì, volentieri. Quando e per quanto tempo?”' },
            {
              do: 'Propose a time',
              ask: 'You propose a time and a length. Which message is best?',
              replies: ['Sabato alle 17, per dieci o quindici minuti. Va bene?', 'Boh, quando vuoi.', 'Sempre!'],
              right: 0,
              why: 'It gives a day, a time and a length, and asks for a yes. Boh, quando vuoi leaves her to guess, and sempre is not a plan.',
            },
            { do: 'Hear her offer', see: 'She says: “Va bene. Parliamo in italiano, ma ti correggo se sbagli?”' },
            {
              do: 'Choose how to be corrected',
              ask: 'You want to be corrected only at the end. What do you say?',
              replies: ['Correggimi pure, ma alla fine, per favore.', 'Non correggermi mai.', 'Boh, come vuoi.'],
              right: 0,
              why: 'It welcomes help and sets the time for it, so the talk stays smooth. Never correct me shuts out useful help.',
            },
          ],
          record: 'Write the message you will really send your partner, with the day, the time and the length.',
          after: 'A date, a length and a way to be corrected. That is a plan a real partner will say yes to.',
        },
      },
      { translate: { ask: 'Write in Italian: Do you mind if I record the conversation? (tu)', accept: ['Ti dispiace se registro la conversazione?', 'ti dispiace se registro la conversazione', 'ti dispiace se registro?', 'ti va bene se registro la conversazione?', 'posso registrare la conversazione?'], hint: 'Ti dispiace se + the io form of registrare' } },
      { translate: { ask: 'Write in Italian: Can we speak for ten minutes?', accept: ['Possiamo parlare per dieci minuti?', 'possiamo parlare per dieci minuti', 'possiamo parlare dieci minuti', 'possiamo parlare per 10 minuti'], hint: 'Possiamo + parlare + per dieci minuti' } },
      {
        listen: {
          text: 'Ti correggo solo alla fine, va bene?',
          ask: 'What does the speaker offer?',
          replies: ['To correct you only at the end', 'To stop speaking', 'To record the call'],
          right: 0,
          why: 'Ti correggo solo alla fine means I’ll correct you only at the end. Va bene? asks if that is all right.',
        },
      },
      {
        note: {
          prompt: 'Write three question cards in Italian: one about the past, one opinion and one plan.',
          example: 'Che cosa hai fatto ieri? Secondo te, qual è il cibo italiano migliore? Dove vuoi andare l’anno prossimo?',
        },
      },
      { pause: 'Domande? Any questions about the plan, the partner or the cards? Ask me, hold V to talk or type it.' },
      { say: 'Next time you do it: ten minutes of real Italian, and a recording. You already have every tool you need.' },
    ],
    recap: [
      'Choose a partner you trust: a friend, tutor, group or exchange partner. Online, keep details private, send no money and never meet a stranger alone.',
      'Always ask first: Ti dispiace se registro la conversazione? Keep the recording private unless your partner agrees.',
      'Plan topics from your own life (the past, opinions, plans, culture) and write twelve question cards as a safety net.',
      'Write a checklist you can count, book the date with a day, a time and a length, and agree when to be corrected.',
    ],
    words: [
      { term: 'la conversazione', means: 'the conversation', say: 'lah kohn-vehr-sah-TSYOH-neh' },
      { term: 'lo scambio linguistico', means: 'a language exchange', say: 'loh SKAHM-byoh leen-GWEE-stee-koh' },
      { term: 'registrare', means: 'to record', say: 'reh-jee-STRAH-reh' },
      { term: 'la registrazione', means: 'the recording', say: 'lah reh-jee-strah-TSYOH-neh' },
      { term: 'l’obiettivo', means: 'the goal', say: 'loh-byeht-TEE-voh' },
      { term: 'la scheda', means: 'the card, the slip', say: 'lah SKEH-dah' },
      { term: 'correggere', means: 'to correct', say: 'kohr-REHD-jeh-reh' },
      { term: 'fissare', means: 'to fix, to book (a date)', say: 'fees-SAH-reh' },
      { term: 'la domanda', means: 'the question', say: 'lah doh-MAHN-dah' },
      { term: 'il tema', means: 'the topic, the theme', say: 'eel TEH-mah' },
    ],
    homework: {
      deed: 'Plan your ten-minute conversation: partner, cards, goals, date',
      how: '1. Choose your partner (or decide on a solo version) and write the message asking them, in Italian, with the day, the time, the length and the request to record. 2. Write twelve question cards in Italian: three about the past, three opinions, three plans and three open ones. 3. Write your five-line checklist of goals for take one. 4. Put the date in your calendar. Send the message if you have a real partner, and keep the cards and the checklist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ital302-14',
    title: 'Do it: hold the ten minutes',
    minutes: 14,
    goals: [
      'Open a conversation, keep it going by asking back, and paraphrase to check',
      'Use a lifeline the moment you are stuck, and stay in Italian',
      'Close the talk warmly, ask for one tip and save the recording',
    ],
    steps: [
      {
        say: 'Buongiorno! This is the doing lesson. Everything you built is a tool now. The goal is not perfect Italian. It is ten minutes of real talk.',
        board: {
          title: 'ITAL 302 · Lesson 14: Hold the conversation',
          lines: [
            'Before: test the sound and warm up',
            'Open: greeting, tu or Lei, small talk',
            'Keep going: ask back, follow up, paraphrase',
            'Stuck? Use a lifeline, then carry on',
          ],
        },
      },
      { say: 'Before you begin, test the recording. Say a sentence, play it back, and check the volume. Put the phone on the table between you, microphone free.' },
      { say: 'Your first minute will feel stiff. That is normal, and the recording will sound better than you fear. Nobody is natural in the first minute.' },
      {
        say: 'Here is the opening. It is short on purpose, so you can say it even when you are nervous.',
        board: {
          title: 'The opening',
          lines: [
            'Ciao! Come va? · Buongiorno! Come sta?',
            'Diamoci del tu, va bene? (or stay in Lei)',
            'Ti dispiace se registro? (if not asked yet)',
            'Allora, di che cosa parliamo?',
            'Warm up with one minute about your day',
          ],
        },
      },
      { phrase: { text: 'Allora, di che cosa parliamo?', say: 'ahl-LOH-rah, dee keh KOH-zah pahr-LYAH-moh', means: 'So, what shall we talk about?' } },
      {
        say: 'Now the habit that carries a conversation. Whatever you say, hand it back. Then follow up on the answer.',
        board: {
          title: 'Keeping it going',
          lines: [
            'Ask back: E tu? · E a te? · E Lei?',
            'Follow up: Davvero? E poi? Perché?',
            'Paraphrase: Cioè, vuoi dire che…?',
            'Share: A me piace… · Secondo me…',
            'Use your hands. Smile.',
          ],
        },
      },
      { say: 'The best habit is to ask back. After each answer of yours, add E tu? and the talk keeps itself going. That one small word can carry five minutes.' },
      { phrase: { text: 'Davvero? E poi che cosa hai fatto?', say: 'dahv-VEH-roh? eh POH-ee keh KOH-zah AH-ee FAHT-toh', means: 'Really? And then what did you do?' } },
      { phrase: { text: 'Cioè, vuoi dire che non vieni alla festa?', say: 'choh-EH, VWOH-ee DEE-reh keh nohn VYEH-nee AHL-lah FEH-stah', means: 'So, do you mean you aren’t coming to the party?' } },
      {
        check: {
          ask: 'Your partner says a long sentence, and you caught most of it. How do you check?',
          replies: ['Boh, non lo so.', 'Ci sentiamo!', 'Cioè, vuoi dire che non vieni alla festa?', 'Complimenti!'],
          right: 2,
          why: 'Cioè, vuoi dire che…? says back what you understood, so your partner can say yes or fix it. The other replies do not check anything.',
        },
      },
      {
        say: 'You will get stuck. It is certain. The skill is what you do next, and you already know the five lifelines from Lesson 4.',
        board: {
          title: 'When you are stuck',
          lines: [
            'Come si dice… in italiano?',
            'Non so come dirlo. Cioè… (then describe it)',
            'Puoi ripetere più lentamente?',
            'Che cosa vuol dire…?',
            'English is the last resort. Then back to Italian.',
          ],
        },
      },
      { say: 'If a word will not come, describe around it: quella cosa che si usa quando piove. It is a real skill. Remember the stuck spot, and look it up later.' },
      { speak: { text: 'E tu? Che cosa ne pensi?', say: 'eh TOO? keh KOH-zah neh PEHN-see', means: 'And you? What do you think about it?' } },
      { speak: { text: 'Non so come dirlo, cioè…', say: 'nohn soh KOH-meh DEER-loh, choh-EH', means: 'I don’t know how to say it, that is…' } },
      { speak: { text: 'È stato bello parlare con te. Ci sentiamo!', say: 'EH STAH-toh BEHL-loh pahr-LAH-reh kohn TEH. chee sehn-TYAH-moh', means: 'It was nice talking with you. We’ll talk soon!' } },
      {
        check: {
          ask: 'It is minute six, and you cannot find the word for “umbrella.” What is the best move?',
          replies: ['Stop the talk', 'Say it in English and go silent', 'Pretend you did not hear', 'Describe it: quella cosa che si usa quando piove'],
          right: 3,
          why: 'Describing the thing keeps you in Italian, and your partner will often hand you the word. Stopping or going silent loses the thread.',
        },
      },
      {
        say: 'Now the ending. A good ending is warm, and it gets you one useful thing: a tip from your partner.',
        board: {
          title: 'Closing the talk',
          lines: [
            'Beh, abbiamo parlato dieci minuti!',
            'Grazie, è stato un piacere!',
            'Che cosa potevo dire meglio?',
            'Ci sentiamo per la seconda registrazione.',
            'Stop the recording, save it with the date',
          ],
        },
      },
      { say: 'Pace yourself against the clock. Ten minutes is long. If you run dry at minute five, pull a question card, and ask your partner about their week.' },
      { say: 'Ask for one tip, not ten, and take the answer calmly. Then stop the recording, and put the date in the file name so take one stays take one.' },
      { phrase: { text: 'Che cosa potevo dire meglio?', say: 'keh KOH-zah poh-TEH-voh DEE-reh MEHL-lyoh', means: 'What could I have said better?' } },
      {
        lab: {
          title: 'Dress rehearsal with Fiammetta',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta is your partner for a short dress rehearsal, so use your lifelines.',
          steps: [
            { do: 'Hear her start', see: 'Fiammetta says: “Allora, di che cosa parliamo? Io ieri sono andata al mercato e ho comprato troppe pesche!”' },
            {
              do: 'Show interest',
              ask: 'You want her to say more. What do you say?',
              replies: ['Davvero? E che cosa ne hai fatto?', 'Pazienza.', 'Boh.'],
              right: 0,
              why: 'Davvero? and a question show interest and ask for more. Pazienza and boh close the topic.',
            },
            { do: 'Hear a new word', see: 'She laughs: “Poi ho incontrato un’amica, tutta imbronciata, e abbiamo mangiato le pesche insieme!”' },
            {
              do: 'Use a lifeline',
              ask: 'You do not know the word imbronciata. What do you do?',
              replies: ['Che cosa vuol dire “imbronciata”?', 'Nod and say nothing', 'Change the subject quickly'],
              right: 0,
              why: 'Che cosa vuol dire…? is the lifeline for a word you do not know. Nodding or changing the subject hides it and teaches you nothing.',
            },
            {
              do: 'Take your turn',
              ask: 'Now it is your turn. Which answer tells about your day and asks back?',
              replies: ['Oggi ho studiato tanto. E tu, com’è andata la giornata?', 'Boh. Niente.', 'Studio.'],
              right: 0,
              why: 'It gives a real sentence in the past tense and hands the talk back with E tu. The others stop it.',
            },
            {
              do: 'Close the talk',
              ask: 'It is time to finish. Which is best?',
              replies: ['Beh, è stato un piacere! Che cosa potevo dire meglio?', 'Ciao, ciao!', 'Basta così!'],
              right: 0,
              why: 'It is warm, and it asks for the one tip. Ciao, ciao and basta così end the talk without anything left to learn.',
            },
          ],
          record: 'Write down two lifelines you will really use in your own conversation.',
          after: 'Start, show interest, use a lifeline, take your turn, close. That is the shape of ten good minutes.',
        },
      },
      { translate: { ask: 'Write in Italian: And you? What do you think about it? (tu)', accept: ['E tu? Che cosa ne pensi?', 'e tu che cosa ne pensi', 'e tu? che ne pensi?', 'e tu che ne pensi', 'e a te? che cosa ne pensi?'], hint: 'E tu? + che cosa + ne + pensi' } },
      { translate: { ask: 'Write in Italian: What could I have said better?', accept: ['Che cosa potevo dire meglio?', 'che cosa potevo dire meglio', 'cosa potevo dire meglio', 'che potevo dire meglio'], hint: 'potevo + dire + meglio' } },
      {
        listen: {
          text: 'Davvero? E poi che cosa hai fatto?',
          ask: 'What is the speaker doing?',
          replies: ['Showing interest and asking for more', 'Saying goodbye', 'Declining an invitation'],
          right: 0,
          why: 'Davvero? shows surprise and E poi…? asks what came next. It is a friend’s way to keep you talking.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do you do when you get stuck in a real conversation, and why not simply stop?',
          look: ['describe', 'ask', 'repeat', 'lifeline', 'Italian'],
          model: 'I use a lifeline: I ask come si dice, I ask them to repeat, or I describe the thing in other words. Stopping loses the thread, and a partner is glad to help.',
        },
      },
      { pause: 'Domande? Any questions before you hold your own conversation? Ask me, hold V to talk or type it.' },
      { say: 'Next time you listen to your recording with a pen, and find exactly what to improve. Buona conversazione!' },
    ],
    recap: [
      'Test the recording, warm up for a minute, and open with a greeting, tu or Lei, and Allora, di che cosa parliamo?',
      'Keep the talk going: add E tu? after your answers, follow up with Davvero? E poi?, and check with Cioè, vuoi dire che…?',
      'When stuck, use a lifeline: Come si dice…?, Puoi ripetere?, Che cosa vuol dire…?, or describe the thing. Stay in Italian as long as you can.',
      'Close warmly, ask Che cosa potevo dire meglio?, then stop the recording and save it with the date.',
    ],
    words: [
      { term: 'il microfono', means: 'the microphone', say: 'eel mee-KROH-foh-noh' },
      { term: 'il riscaldamento', means: 'the warm-up', say: 'eel ree-skahl-dah-MEHN-toh' },
      { term: 'parafrasare', means: 'to paraphrase', say: 'pah-rah-frah-ZAH-reh' },
      { term: 'bloccarsi', means: 'to freeze, to get stuck', say: 'blohk-KAHR-see' },
      { term: 'descrivere', means: 'to describe', say: 'deh-SKREE-veh-reh' },
      { term: 'il consiglio', means: 'the tip, the advice', say: 'eel kohn-SEE-lyoh' },
      { term: 'la pausa', means: 'the pause', say: 'lah POW-zah' },
      { term: 'vuoi dire', means: 'you mean (tu)', say: 'VWOH-ee DEE-reh' },
      { term: 'imbronciato', means: 'sulky, pouting', say: 'eem-brohn-CHAH-toh' },
      { term: 'ascoltare', means: 'to listen', say: 'ah-skohl-TAH-reh' },
    ],
    homework: {
      deed: 'Hold and record your ten-minute conversation in Italian',
      how: '1. With your partner, or alone if you planned a solo version, hold your ten-minute conversation in Italian. Test the sound first, ask permission to record, and keep your cards and checklist beside you. 2. Open with a greeting and the choice of tu or Lei, keep going by asking back, and use at least one lifeline when stuck. 3. Close warmly and ask your partner one tip: Che cosa potevo dire meglio? 4. Stop the recording and save it with today’s date in the file name. Do not judge it yet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ital302-15',
    title: 'Check and improve: listen, mark, fix',
    minutes: 14,
    goals: [
      'Listen to your own recording and mark five kinds of slip',
      'Transcribe two minutes and tally your fillers',
      'Choose three fixes and turn each into a rule you can practice',
    ],
    steps: [
      {
        say: 'Buongiorno! You have a recording. Now you are your own teacher. The goal is not to feel bad. It is to find three things that make take two better.',
        board: {
          title: 'ITAL 302 · Lesson 15: Check and improve',
          lines: [
            'Listen once, with a pen',
            'Mark five kinds of slip',
            'Choose three fixes, not thirty',
            'Practice them, then test again',
          ],
        },
      },
      { say: 'First listen once without stopping, to hear it as your partner did. Then listen again with a pen, and press pause at every slip.' },
      {
        say: 'Know what you are hunting. Most slips fall into five kinds, and each has a different cure.',
        board: {
          title: 'Five kinds of slip',
          lines: [
            '1. Grammar: agreement, essere or avere, tenses',
            '2. Tu and Lei mixed in one sentence',
            '3. Too many fillers in a row',
            '4. Stuck points: how did you get out?',
            '5. Sounds: double letters and stress',
          ],
        },
      },
      { say: 'Doubled letters matter. Sete is thirst, sette is seven. Caro is dear, carro is a cart. Pala is a shovel, palla a ball. Hold the double.' },
      { phrase: { text: 'Ho sete e ho comprato sette bottiglie.', say: 'oh SEH-teh eh oh kohm-PRAH-toh SEHT-teh boht-TEE-lyeh', means: 'I’m thirsty and I bought seven bottles.' } },
      { phrase: { text: 'Questa pala non è una palla.', say: 'KWEHS-tah PAH-lah nohn EH OO-nah PAHL-lah', means: 'This shovel is not a ball.' } },
      { phrase: { text: 'Questo carro non è caro.', say: 'KWEHS-toh KAHR-roh nohn EH KAH-roh', means: 'This cart is not expensive.' } },
      {
        check: {
          ask: 'You mean “I’m thirsty” but hold the t too long: “Ho sette.” What does a listener hear?',
          replies: ['I’m thirsty', 'I have seven', 'I’m tired', 'Nothing, they sound the same'],
          right: 1,
          why: 'Sette is seven, and sete is thirst. The held t makes a different word.',
        },
      },
      {
        say: 'Now mark it properly. Do not transcribe the whole ten minutes. Two minutes is enough, and it teaches more than an hour of listening.',
        board: {
          title: 'Mark it like this',
          lines: [
            'Write the first two minutes, word for word',
            'Underline each slip, and write the fix above it',
            'Count fillers: one tally line for each minute',
            'Note the time of each stuck point',
            'Ask: did I keep tu or Lei all the way?',
          ],
        },
      },
      { say: 'Count the fillers. One or two a minute is natural. Six a minute is a habit. That tally is your own evidence, not my opinion.' },
      { say: 'Listen kindly. Your own voice always sounds strange at first. Hear it as a teacher hears a student: what is good, and what is next?' },
      { phrase: { text: 'Ascolto la registrazione con la penna.', say: 'ah-SKOHL-toh lah reh-jee-strah-TSYOH-neh kohn lah PEHN-nah', means: 'I listen to the recording with a pen.' } },
      {
        check: {
          ask: 'You find eleven fillers in one minute. What is the best fix?',
          replies: ['Replace most with a pause or a breath, and keep one or two', 'Delete every filler forever', 'Add more to sound Italian', 'Ignore it'],
          right: 0,
          why: 'Fillers are natural in small numbers. A short pause is better than a stack of them, and keeping one or two keeps your voice natural.',
        },
      },
      {
        say: 'Next, choose. You cannot fix thirty slips this week. Fix three, and make each one a rule.',
        board: {
          title: 'Choose three fixes',
          lines: [
            'Rank your slips: how often, how confusing?',
            'Pick the top three. Write each as a rule',
            'Rule: “Pesche are feminine: buone, not buoni”',
            'Practice each rule in five new sentences',
            'Say them aloud, then record them again',
          ],
        },
      },
      { say: 'A rule is better than a worry. “Feminine plural, -e” is a rule you can use tomorrow. “I am bad at agreement” is only a worry, and it helps nobody.' },
      { speak: { text: 'Le pesche sono buone, non buoni.', say: 'leh PEH-skeh SOH-noh BWOH-neh, nohn BWOH-nee', means: 'The peaches are good, not “buoni.”' } },
      { speak: { text: 'Scusi, come si chiama? Sempre Lei!', say: 'SKOO-zee, KOH-meh see KYAH-mah? SEHM-preh LEH-ee', means: 'Excuse me, what is your name? Always Lei!' } },
      { speak: { text: 'Sete e sette: due parole diverse.', say: 'SEH-teh eh SEHT-teh: DOO-eh pah-ROH-leh dee-VEHR-seh', means: 'Sete and sette: two different words.' } },
      {
        check: {
          ask: 'You can fix only three things this week. How do you choose?',
          replies: ['The rarest slips, because they are interesting', 'All thirty at once', 'The ones that happen most or confuse your listener most', 'The ones that sound prettiest'],
          right: 2,
          why: 'The most frequent and the most confusing slips pay off fastest. Rare ones can wait, and trying everything at once fixes nothing.',
        },
      },
      { say: 'Do not fix a slip by saying it right once. Say the right form five times, aloud, in five different sentences, until your mouth does it by itself.' },
      { say: 'Ask your partner too, with one question: Che cosa potevo dire meglio? Compare the answer with your list. If you both name the same slip, start there.' },
      {
        lab: {
          title: 'Marking a transcript',
          at: 1,
          intro: 'Come to the newsstand. Signor Tullio keeps a transcript of a student’s talk, with four marked lines, and he wants your eye.',
          steps: [
            { do: 'Read the four lines', see: 'Line 1: Ieri sono andato al mercato. Line 2: Ho comprato le pesche. Erano molto buoni. Line 3: Scusi, come ti chiami? Line 4: Allora, cioè, boh, insomma, ero stanco.' },
            {
              do: 'Mark line 2',
              ask: 'What is wrong with “Erano molto buoni” after “le pesche”?',
              replies: ['Pesche is feminine plural, so it is buone', 'Comprato should be comprata', 'Erano should be era'],
              right: 0,
              why: 'Pesche is feminine and plural, so the adjective is buone. Comprato and erano are fine.',
            },
            {
              do: 'Mark line 3',
              ask: 'The student says it to an older stranger: “Scusi, come ti chiami?” What is wrong?',
              replies: ['It mixes Lei (scusi) with tu (ti chiami)', 'Nothing is wrong', 'Scusi should be scusa'],
              right: 0,
              why: 'Scusi is Lei, and ti chiami is tu. For a stranger it is Scusi, come si chiama? all the way through.',
            },
            {
              do: 'Mark line 4',
              ask: 'Line 4 has four fillers in one breath. What is the fix?',
              replies: ['Keep one, and let the thought stand alone', 'Add more fillers', 'Delete the whole line'],
              right: 0,
              why: 'One filler is natural, and four in a row hides the thought. A short pause does the same job.',
            },
          ],
          record: 'Write the one rule you would make from each marked line.',
          after: 'Agreement, tu and Lei, fillers. Three marks, three rules. That is how an hour of listening becomes progress.',
        },
      },
      { translate: { ask: 'Write in Italian: I am thirsty.', accept: ['Ho sete.', 'ho sete'], hint: 'avere, not essere' } },
      { translate: { ask: 'Write in Italian: The peaches are good.', accept: ['Le pesche sono buone.', 'le pesche sono buone'], hint: 'Feminine plural: buon- and which ending?' } },
      {
        listen: {
          text: 'Ho sette bottiglie.',
          ask: 'What did she say?',
          replies: ['She has seven bottles', 'She is thirsty', 'She has one bottle'],
          right: 0,
          why: 'Sette is seven, with a held t. Sete, with one t, would be thirst.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn a recording of your talk into a short list of fixes?',
          look: ['listen', 'pen', 'transcribe', 'tally', 'three', 'rule'],
          model: 'I listen once, then again with a pen and mark slips. I transcribe two minutes, tally the fillers, rank the slips by how often and how confusing, and turn the top three into rules to practice.',
        },
      },
      { pause: 'Domande? Any questions about marking your recording or choosing the fixes? Ask me, hold V to talk or type it.' },
      { say: 'Next time is take two, the one-page portfolio and how to say it all honestly on a résumé and in an interview.' },
    ],
    recap: [
      'Listen once through, then again with a pen. Mark five kinds of slip: grammar, tu and Lei mixed, fillers, stuck points and sounds.',
      'Transcribe only two minutes, underline each slip with its fix above, and tally the fillers by the minute. One or two a minute is natural.',
      'Doubled letters change words: sete and sette, caro and carro, pala and palla. Hold the double consonant.',
      'Choose three fixes, the ones that are frequent or confusing, and write each as a rule you can practice in five new sentences.',
    ],
    words: [
      { term: 'la trascrizione', means: 'the transcript', say: 'lah trah-skree-TSYOH-neh' },
      { term: 'l’errore', means: 'the mistake', say: 'lehr-ROH-reh' },
      { term: 'la correzione', means: 'the correction, the fix', say: 'lah kohr-reht-TSYOH-neh' },
      { term: 'la regola', means: 'the rule', say: 'lah REH-goh-lah' },
      { term: 'sottolineare', means: 'to underline', say: 'soht-toh-lee-neh-AH-reh' },
      { term: 'la pronuncia', means: 'the pronunciation', say: 'lah proh-NOON-chah' },
      { term: 'la doppia', means: 'the double consonant', say: 'lah DOHP-pyah' },
      { term: 'migliorare', means: 'to improve', say: 'mee-lyoh-RAH-reh' },
      { term: 'l’accordo', means: 'the agreement (grammar)', say: 'lahk-KOHR-doh' },
      { term: 'la penna', means: 'the pen', say: 'lah PEHN-nah' },
    ],
    homework: {
      deed: 'Mark your recording, tally the fillers and choose three fixes',
      how: '1. Listen to your recording once without stopping, and once with a pen. 2. Write down the first two minutes word for word, underline each slip and write the fix above it. 3. Tally the fillers for each minute. 4. Rank your slips by how often and how confusing, choose the top three and write each as a rule with five new sentences. Also ask your partner Che cosa potevo dire meglio? Keep the marked transcript and the three rules.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ital302-16',
    title: 'Finish and show: take two and your portfolio',
    minutes: 14,
    goals: [
      'Record take two with your fixes, and compare it with take one by the numbers',
      'Build a one-page portfolio and state your level honestly',
      'Say what you did on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Buongiorno! This is the last lesson of the series, and it makes the project yours. You finish it, and you learn how to show it truthfully.',
        board: {
          title: 'ITAL 302 · Lesson 16: Finish and show',
          lines: [
            'Take two: the talk again, with your fixes',
            'Compare take one and take two',
            'Your portfolio page and your honest level',
            'Résumé, interview and what to learn next',
          ],
        },
      },
      { say: 'For take two, use the same partner if you can, on a new topic or the same one. Aim for ten minutes. Practice your three fixes aloud first.' },
      { say: 'Compare, do not judge. Play the first minute of take one and of take two. Count the fillers and the slips in each. Numbers show what changed.' },
      {
        say: 'Now the portfolio. One page is enough, and a stranger should understand it in a minute.',
        board: {
          title: 'Your one-page portfolio',
          lines: [
            'Title: Una conversazione di dieci minuti',
            'The recordings: take one and take two',
            'Five lines of transcript, one slip and its fix',
            'Your three fixes, written as rules',
            'Your level, with the proof for it',
          ],
        },
      },
      {
        say: 'The level is the hard part, and it must be honest. Europe describes language levels in six steps, A1 to C2. Here is the map.',
        board: {
          title: 'Your level, honestly',
          lines: [
            'A1–A2: basic, simple everyday phrases',
            'B1–B2: independent, most topics in real talk',
            'C1–C2: proficient, fluent and precise',
            'Self-assessed means you judge it yourself',
            'An exam (CELI, CILS, PLIDA) proves it',
          ],
        },
      },
      { say: 'Choose the level you can show. A ten-minute recording, slips and all, is real evidence. If unsure, take the lower level and show the recording.' },
      { phrase: { text: 'Il mio livello di italiano è B1, per autovalutazione.', say: 'eel MEE-oh lee-VEHL-loh dee ee-tah-LYAH-noh EH BEE OO-noh, pehr ow-toh-vah-loo-tah-TSYOH-neh', means: 'My level of Italian is B1, by self-assessment.' } },
      {
        say: 'Now the résumé. Say what you really did, in your own words, and never borrow a name or a certificate you do not have.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: Italian · intermediate (B1, self-assessed)',
            'Say what you did: held and recorded a 10-minute talk',
            'Use your own words, not the game’s names',
            'Never claim a certificate you do not have',
            'In Italian: Lingue: italiano, livello B1',
          ],
        },
      },
      { say: 'One line is enough under Languages. In a portfolio you can link the recording, if your partner agreed. Let the proof do the talking.' },
      {
        check: {
          ask: 'Which résumé line is honest and useful?',
          replies: ['Italian: fluent', 'Italian: B1 (self-assessed). Held and recorded a ten-minute conversation.', 'Italian: native speaker', 'Italian: certified C2'],
          right: 1,
          why: 'It names a level, says it is your own judgment and points to proof. Fluent and native are claims, and C2 certified is false without an exam.',
        },
      },
      {
        say: 'In an interview you have one minute. Tell it like a story with four parts: the problem, what you did, how you checked, and what changed.',
        board: {
          title: 'Say it in one minute',
          lines: [
            'The problem: I studied Italian and wanted to talk',
            'The action: I planned, held and recorded a talk',
            'The check: I marked slips and chose three fixes',
            'The result: take two had fewer fillers and slips',
            'In Italian: Ho tenuto una conversazione di dieci minuti.',
          ],
        },
      },
      { phrase: { text: 'Ho tenuto una conversazione di dieci minuti.', say: 'oh teh-NOO-toh OO-nah kohn-vehr-sah-TSYOH-neh dee DYEH-chee mee-NOO-tee', means: 'I held a ten-minute conversation.' } },
      { phrase: { text: 'Ho migliorato la mia pronuncia delle doppie.', say: 'oh mee-lyoh-RAH-toh lah MEE-ah proh-NOON-chah DEHL-leh DOHP-pyeh', means: 'I improved my pronunciation of double consonants.' } },
      { phrase: { text: 'Ho segnato i miei errori e ho scelto tre correzioni.', say: 'oh sehn-YAH-toh ee mee-EH-ee ehr-ROH-ree eh oh SHEHL-toh treh kohr-reht-TSYOH-nee', means: 'I marked my mistakes and chose three corrections.' } },
      { say: 'What next? Keep a rhythm: fifteen minutes a day, one conversation a week. Read an Italian news site, watch a film with subtitles, hear a podcast.' },
      {
        say: 'Here is a short list for after the series. Pick one thing and put it in your calendar this week.',
        board: {
          title: 'What to do next',
          lines: [
            'A weekly conversation with the same partner',
            'Fifteen minutes a day: news, a podcast, a film',
            'A local group, or a Dante Alighieri Society committee',
            'An exam if you need proof: CELI, CILS or PLIDA',
            'A trip, or a language course in Italy',
          ],
        },
      },
      {
        check: {
          ask: 'Take one had nine fillers a minute, and take two had four. What do you write in your portfolio?',
          replies: ['Take two is perfect', 'Nine and four are the same', 'I should hide take one', 'Fillers fell from nine to four a minute: my fix worked'],
          right: 3,
          why: 'Real numbers from your own recordings are the best evidence. Hiding take one throws away the proof of progress.',
        },
      },
      { speak: { text: 'Ho migliorato molto dalla prima registrazione.', say: 'oh mee-lyoh-RAH-toh MOHL-toh DAHL-lah PREE-mah reh-jee-strah-TSYOH-neh', means: 'I improved a lot since the first recording.' } },
      { speak: { text: 'Il mio prossimo obiettivo è parlare ogni settimana.', say: 'eel MEE-oh PROHS-see-moh oh-byeht-TEE-voh EH pahr-LAH-reh OH-nyee seht-tee-MAH-nah', means: 'My next goal is to speak every week.' } },
      { speak: { text: 'Grazie per la conversazione, è stato un piacere!', say: 'GRAH-tsyeh pehr lah kohn-vehr-sah-TSYOH-neh, EH STAH-toh oon pyah-CHEH-reh', means: 'Thank you for the conversation, it was a pleasure!' } },
      {
        check: {
          ask: 'A form asks for proof of Italian, and you have no certificate. What do you do?',
          replies: ['Offer the recording and state your level honestly', 'Say you have a CELI certificate', 'Say your teacher will confirm it', 'Leave the form unsigned and walk away'],
          right: 0,
          why: 'A recording and an honest level are real proof. Claiming a certificate you lack is a lie that a check will reveal.',
        },
      },
      {
        lab: {
          title: 'The one-minute pitch',
          at: 2,
          intro: 'Come to the trattoria table. Fiammetta plays an interviewer who wants to hear about your project, in Italian.',
          steps: [
            { do: 'Hear the question', see: 'Fiammetta says: “Mi parli di un progetto che ha fatto.”' },
            {
              do: 'Open your answer',
              ask: 'You answer in Italian. Which opening is best?',
              replies: ['Ho tenuto una conversazione di dieci minuti in italiano e l’ho registrata.', 'Boh, niente di speciale.', 'Sono madrelingua, quindi era facile.'],
              right: 0,
              why: 'It says what you did in one clear sentence. Boh undersells it, and madrelingua is a claim you cannot support.',
            },
            {
              do: 'Say what you learned',
              ask: 'She asks: “E che cosa ha imparato?” You say:',
              replies: ['Ho imparato a scegliere tre correzioni e a esercitarle.', 'Ho imparato tutto.', 'Boh, non ricordo.'],
              right: 0,
              why: 'It names a method and a result. Everything and boh give her nothing to remember.',
            },
            {
              do: 'State your level',
              ask: 'She asks about your level. You say:',
              replies: ['Il mio livello è B1, per autovalutazione, e ho la registrazione.', 'Sono perfetto.', 'Non lo so, boh.'],
              right: 0,
              why: 'It gives a level, says it is your own judgment and offers proof. The other two are a boast and a shrug.',
            },
            {
              do: 'Finish and thank her',
              ask: 'You finish. Which is best?',
              replies: ['La ringrazio per l’ascolto. Buona giornata!', 'Ciao, ciao!', 'Basta così.'],
              right: 0,
              why: 'It thanks her in Lei and ends warmly. Ciao, ciao is for friends, and basta così sounds abrupt.',
            },
          ],
          record: 'Write your one-minute pitch in Italian, in five lines.',
          after: 'A project, a method and an honest level. That is a story an employer remembers.',
        },
      },
      { translate: { ask: 'Write in Italian: I held a ten-minute conversation in Italian.', accept: ['Ho tenuto una conversazione di dieci minuti in italiano.', 'ho tenuto una conversazione di dieci minuti in italiano', 'ho fatto una conversazione di dieci minuti in italiano', 'ho avuto una conversazione di dieci minuti in italiano'], hint: 'Ho tenuto + una conversazione' } },
      { translate: { ask: 'Write in Italian: My level of Italian is intermediate.', accept: ['Il mio livello di italiano è intermedio.', 'il mio livello di italiano è intermedio', 'il mio italiano è di livello intermedio', 'il mio italiano e di livello intermedio', 'il mio livello di italiano e intermedio'], hint: 'Il mio livello di italiano è…' } },
      {
        listen: {
          text: 'Ho segnato i miei errori e ho scelto tre correzioni.',
          ask: 'What did the speaker do?',
          replies: ['Marked his mistakes and chose three fixes', 'Bought three books', 'Lost his recording'],
          right: 0,
          why: 'Ho segnato i miei errori is I marked my mistakes, and ho scelto tre correzioni is I chose three corrections.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line for Italian, honestly, and the proof you could show for it.',
          example: 'Italian: B1 (self-assessed). Proof: a recorded ten-minute conversation, two takes, with a marked transcript.',
        },
      },
      { pause: 'Domande? Any questions about the portfolio, your level or what to do next? Ask me, hold V to talk or type it.' },
      { say: 'That is the end of the Italian series. Arrivederci, and in bocca al lupo for everything you do with it!' },
    ],
    recap: [
      'Take two uses your three fixes. Compare the first minute of each take by counting fillers and slips: numbers show what changed.',
      'A one-page portfolio holds the title, the two recordings, a short transcript with a fix, your three rules and your level with proof.',
      'State your level honestly: A1–A2 basic, B1–B2 independent, C1–C2 proficient. Self-assessed is fine if you say so. Never claim a certificate you lack.',
      'Say it in a minute: the problem, what you did, how you checked, what changed. Then keep going: a weekly talk, and daily reading or listening.',
    ],
    words: [
      { term: 'il progetto', means: 'the project', say: 'eel proh-JEHT-toh' },
      { term: 'il confronto', means: 'the comparison', say: 'eel kohn-FROHN-toh' },
      { term: 'il risultato', means: 'the result', say: 'eel ree-zool-TAH-toh' },
      { term: 'la prova', means: 'the proof, the evidence', say: 'lah PROH-vah' },
      { term: 'il certificato', means: 'the certificate', say: 'eel chehr-tee-fee-KAH-toh' },
      { term: 'l’autovalutazione', means: 'self-assessment', say: 'low-toh-vah-loo-tah-TSYOH-neh' },
      { term: 'intermedio', means: 'intermediate', say: 'een-tehr-MEH-dyoh' },
      { term: 'avanzato', means: 'advanced', say: 'ah-vahn-TSAH-toh' },
      { term: 'l’obiettivo', means: 'the goal', say: 'loh-byeht-TEE-voh' },
      { term: 'migliorare', means: 'to improve', say: 'mee-lyoh-RAH-reh' },
    ],
    homework: {
      deed: 'Record take two and finish your one-page portfolio',
      how: '1. Practice your three fixes aloud, then record take two with your partner (or alone, if solo). Aim for ten minutes. 2. Compare the first minute of each take: count the fillers and the slips in both. 3. Write your one-page portfolio: a title, the two recordings, five lines of transcript with one slip and its fix, your three rules, and your honest level with the proof. 4. Write your résumé line for Italian, and write and say a one-minute pitch of the project. Show the page to one real person.',
      link: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
    },
  },
];

export const EXAM = [
  {
    ask: 'A new professor says: “Possiamo darci del tu?” What is she offering?',
    replies: ['To use tu with each other', 'To give you a present', 'To use voi', 'To call you tomorrow'],
    right: 0,
    why: 'Darsi del tu means using tu with each other. Accept it with volentieri, then use tu.',
  },
  {
    ask: 'You ask a stranger the way to the station. Which question is right?',
    replies: ['Scusa, sai dov’è la stazione?', 'Scusate, sapete dov’è la stazione?', 'Scusi, sa dov’è la stazione?', 'Scusi, sai dov’è la stazione?'],
    right: 2,
    why: 'A stranger is Lei, so use scusi and sa. Scusa and sai are tu, scusate and sapete are for a group, and the last mixes Lei with tu.',
  },
  {
    ask: 'You ask a friend where your keys are. She shrugs and says “Boh!” What does she mean?',
    replies: ['They are on the table', 'She is angry', 'She is thanking you', 'She has no idea'],
    right: 3,
    why: 'Boh is the one-word shrug: no idea. It is informal, so use it with friends.',
  },
  {
    ask: 'Before your driving test, a friend says “In bocca al lupo!” What do you answer?',
    replies: ['Grazie!', 'Crepi!', 'Salute!', 'Magari!'],
    right: 1,
    why: 'The answer is crepi. Grazie is said to bring bad luck, salute is a toast, and magari means I wish.',
  },
  {
    ask: 'Which gesture goes with “Che vuoi?” (What do you want?)',
    replies: ['Pinched fingertips bobbing up and down', 'A finger twisted into the cheek', 'Kissing the fingertips', 'Palm down with fingers scooping'],
    right: 0,
    why: 'The pinched, bobbing fingertips ask what you want. The cheek twist is delicious, the kiss is perfect, and the scoop is come here.',
  },
  {
    ask: 'Which pairing of a dish and its city is right?',
    replies: ['Pizza margherita — Torino', 'Risotto alla milanese — Roma', 'Pesto alla genovese — Genova', 'Carbonara — Venezia'],
    right: 2,
    why: 'Pesto alla genovese is from Genoa. Pizza margherita is from Naples, risotto alla milanese from Milan, and carbonara from Rome.',
  },
  {
    ask: 'Which statement about Italian dialects is right?',
    replies: ['They are all broken Italian', 'They are local languages that grew from Latin beside Italian', 'They are only spoken in the north', 'They were invented by television'],
    right: 1,
    why: 'Dialects grew from Latin too, alongside standard Italian, which came from Florentine. Many people speak both.',
  },
  {
    ask: 'You cannot remember the Italian word for “fork.” What do you say?',
    replies: ['Boh.', 'Mi scusi, mi dia del tu.', 'Insomma.', 'Come si dice “fork” in italiano?'],
    right: 3,
    why: 'Ask for the word: come si dice…? It is a lifeline. Boh and insomma ask for nothing, and the other reply is about tu and Lei.',
  },
  {
    ask: 'The bill arrives. A friend says “Facciamo alla romana.” What does he suggest?',
    replies: ['That he pays alone', 'That each pays only for his own dishes', 'That everyone pays an equal share', 'That you leave a big tip'],
    right: 2,
    why: 'Alla romana means splitting the bill equally. Offro io would be the treat.',
  },
  {
    ask: 'A shopkeeper says “Mi dica!” What is she doing?',
    replies: ['Politely asking, with Lei, what you want', 'Saying goodbye to a friend', 'Excusing herself to a friend', 'Wishing you good luck'],
    right: 0,
    why: 'Mi dica is the Lei command of dire: tell me. It means how can I help you? A friend would hear dimmi.',
  },
  {
    ask: 'You write to an official you have never met. Which sentence is right?',
    replies: ['Ciao Rossi, ti scrivo per un appuntamento.', 'Caro Rossi, ti scrivo per un appuntamento.', 'Gentile Signor Rossi, Le scrivo per un appuntamento.', 'Gentile Signor Rossi, ti scrivo per un appuntamento.'],
    right: 2,
    why: 'An official gets the formal opening and Lei all the way through: Gentile… and Le scrivo. The last reply mixes a formal opening with a tu verb.',
  },
  {
    ask: 'Which sentence joins ideas correctly with però and quindi?',
    replies: ['Volevo uscire, però pioveva, quindi sono rimasto a casa.', 'Volevo uscire, quindi pioveva, però sono rimasto a casa.', 'Però volevo, quindi, uscire pioveva.', 'Quindi volevo uscire però.'],
    right: 0,
    why: 'Però marks the obstacle and quindi marks the result. In the second sentence, the logic runs the wrong way around.',
  },
  {
    ask: 'A friend thanks you for lending her a book. Which reply is natural?',
    replies: ['Mi dispiace tanto.', 'Complimenti!', 'Purtroppo no.', 'Figurati!'],
    right: 3,
    why: 'Figurati! answers thanks among friends. Mi dispiace is an apology, complimenti is for good news, and purtroppo no is a refusal.',
  },
  {
    ask: 'Which two words are two regional names for the same thing?',
    replies: ['Arancina and anguria', 'Anguria and cocomero', 'Cassa and caffè', 'Aperitivo and bicerin'],
    right: 1,
    why: 'Anguria (north) and cocomero (Rome, Tuscany) both mean watermelon. Arancina is a rice ball, and a bicerin is a drink from Turin.',
  },
  {
    ask: 'At an interview the manager asks: “Quando può iniziare?” You are free from Monday. Which is best?',
    replies: ['Boh, quando vuoi.', 'Puoi chiamarmi dopo.', 'Posso iniziare da lunedì.', 'Sempre, ciao.'],
    right: 2,
    why: 'It answers in the io form with a clear date. Boh is no answer, and puoi is tu, which is wrong for a manager.',
  },
  {
    ask: 'You answer the phone at your firm. What is the usual way to start?',
    replies: ['The firm’s name, buongiorno, then your name', 'Ciao, then the caller’s name', 'Pronto, then hang up', 'Your name only'],
    right: 0,
    why: 'At work you name the firm first, then say buongiorno and your name. Pronto is what people say answering at home.',
  },
  {
    ask: 'A guest is told her room is on the “primo piano.” Where is it?',
    replies: ['In the basement', 'On the ground floor', 'On the roof', 'One flight above the ground floor'],
    right: 3,
    why: 'The ground floor is the piano terra, and the primo piano is the first floor above it. An American would call it the second floor.',
  },
  {
    ask: 'A stallholder says the cheese costs “tre euro all’etto.” What do you pay for 300 grams?',
    replies: ['3 euros', '9 euros', '30 euros', '90 euros'],
    right: 1,
    why: 'An etto is 100 grams, so 300 grams is three etti at three euros each: nine euros.',
  },
  {
    ask: 'You marked twenty slips in your transcript. What is the best plan?',
    replies: ['Pick the three most frequent or confusing, write a rule for each and practice', 'Fix all twenty this week', 'Ignore them and record again', 'Delete the recording'],
    right: 0,
    why: 'Three fixes written as rules can really be practiced. Trying all twenty fixes none, and ignoring the slips wastes the recording.',
  },
  {
    ask: 'Which résumé line is honest for a self-taught speaker with no exam?',
    replies: ['Italiano: madrelingua', 'Italiano: certificato C2', 'Italiano: B1 (autovalutazione), con registrazione di una conversazione', 'Italiano: perfetto'],
    right: 2,
    why: 'It names a level, says it is self-assessed and points to proof. The other lines are claims you cannot support.',
  },
];

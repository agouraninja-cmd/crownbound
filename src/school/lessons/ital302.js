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
];

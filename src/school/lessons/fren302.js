// FREN 302 — Conversation & Culture. Professor Aïssatou Kouyaté, the Salon, the French
// House (Manytongues, the Language Campus). The room speaks fr-FR.
// The eighth French class, and the last: how to sound like yourself. Tu and vous and the
// graceful switch (tutoyer, vouvoyer, on se tutoie ?); spoken French (the dropped ne,
// t’as and chais pas, on for nous, bah, du coup, enfin, quoi, genre); everyday idioms, a
// little slang and French beyond France (Belgium, Switzerland, Quebec, the Francophonie);
// and a whole conversation, a dinner, with repair phrases for when you are stuck.
// The stations: the demonstration table (0), the bookstall with Monsieur Lucien (1),
// the dinner table with Maëlle (2).
//
// Pronunciation lines ("say") follow FREN 101: lower case, hyphens between syllables,
// a capital N after a vowel for a nasal, "ew" for the French u, "uh" for eu and the
// weak e, "zh" for j. Everything from FREN 101–301 is allowed to come back: the
// conditional and the subjunctive (FREN 202), the passé composé (FREN 201), reading
// (FREN 301). The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren302-1',
    title: 'On se tutoie? Moving from vous to tu',
    minutes: 13,
    goals: [
      'Choose between tu and vous for the person in front of you',
      'Propose or accept the switch gracefully: on se tutoie ?',
      'Change every tu or vous form together: verbs, ton and votre, te and toi',
    ],
    steps: [
      {
        say: 'Bonjour. You know tu and vous from your first lesson. Today is the hard part: not the forms, but when to use which, and how to change.',
        board: {
          title: 'FREN 302 · Lesson 1: On se tutoie ?',
          lines: [
            'Who gets tu, who gets vous',
            'Proposing the switch',
            'Changing every form together',
            'Fixing a slip',
          ],
        },
      },
      { say: 'In English, you is one word. In French the choice says something about the relationship: closeness, respect, age, setting. No one rule fits all.' },
      {
        say: 'Here is the usual picture. Learn it as a starting point, and watch what the people around you actually do.',
        board: {
          title: 'Tu or vous?',
          lines: [
            'TU: family, friends, children, pets, classmates',
            'TU: young people meeting in a casual setting',
            'VOUS: strangers, shop staff, officials',
            'VOUS: people clearly older than you, a first meeting',
            'VOUS: always, for two or more people',
          ],
        },
      },
      { say: 'The last line surprises English speakers. Vous is also the plural. Speaking to two close friends, you still say vous. The singular tu has no plural.' },
      { say: 'When in doubt, use vous. A vous that is too formal is easy to fix. A tu that is too friendly to a stranger can sound rude, and is harder to undo.' },
      { say: 'To switch is tutoyer, to say tu. To stay formal is vouvoyer, to say vous. Both are real verbs, and both come up in everyday talk.' },
      { phrase: { text: 'On se tutoie ?', say: 'ohN suh tew-twah', means: 'Shall we use tu with each other?' } },
      { phrase: { text: 'On peut se tutoyer ?', say: 'ohN puh suh tew-twah-yay', means: 'Can we say tu to each other?' } },
      { speak: { text: 'On se tutoie ?', say: 'ohN suh tew-twah', means: 'Shall we use tu with each other?' } },
      {
        say: 'Who proposes the switch? Usually the older person, or the one with more standing. A younger person waits to be invited. It is a real moment, so smile.',
        board: {
          title: 'Proposing and accepting',
          lines: [
            'On se tutoie ? · On peut se tutoyer ?',
            'Vous pouvez me tutoyer.  Tu peux me tutoyer.',
            'Avec plaisir ! · Volontiers ! · Oui, bien sûr.',
            'Pardon, je vous ai tutoyé !  (a slip)',
          ],
        },
      },
      { phrase: { text: 'Vous pouvez me tutoyer.', say: 'voo poo-vay muh tew-twah-yay', means: 'You can use tu with me.' } },
      { phrase: { text: 'Pardon, je vous ai tutoyé !', say: 'pahr-dohN, zhuh voo zay tew-twah-yay', means: 'Sorry, I used tu with you!' } },
      { say: 'If you slip, do not panic. Say pardon, smile, and carry on. People in France forgive the learner who tries the polite way, and it is a small thing.' },
      { say: 'Once you switch, you switch all of it. Verbs, possessives and pronouns change together. Mixing them, like tu with votre, sounds like a mistake.' },
      {
        say: 'Here is the whole pattern side by side. It is the table to know cold.',
        board: {
          title: 'Switching every form',
          lines: [
            'tu es · vous êtes      tu as · vous avez',
            'tu peux · vous pouvez    tu veux · vous voulez',
            'ton, ta, tes · votre, vos',
            'te, toi · vous',
            'Entre ! Assieds-toi ! · Entrez ! Asseyez-vous !',
          ],
        },
      },
      {
        check: {
          ask: 'Your new friend says “Appelle-moi Claire, on se tutoie.” You answer “Vous avez votre téléphone ?” What is wrong?',
          replies: ['Nothing, vous is still safest', 'You should now say tu: Tu as ton téléphone ?', 'You should say Madame Claire', 'You should say only toi'],
          right: 1,
          why: 'Once she offers the switch, everything changes: tu as ton téléphone ? Keeping vous after she invited tu feels cold, and mixing tu with votre is a mistake.',
        },
      },
      { say: 'Setting matters. At work it depends on the company: some use tu from day one, a traditional one keeps vous for a boss. Copy what the room does.' },
      { say: 'Between students, tu is normal from the first hello. With a professor, vous. In a shop, vous. Online, with strangers of your age, tu. Watch and match.' },
      {
        check: {
          ask: 'You are talking to two friends at once. “Vous avez faim ?” or “Tu as faim ?” Which is right?',
          replies: ['Tu as faim ?, because they are friends', 'Vous avez faim ?, because it is plural', 'Either, it does not matter', 'Neither, you must use on'],
          right: 1,
          why: 'Tu is only for one person. For two or more, vous is the form, however close you are. Between friends, vous also works as the plural.',
        },
      },
      {
        lab: {
          title: 'Three cards: tu or vous?',
          at: 0,
          intro: 'Come to the demonstration table. I have three cards, each a person you might meet. Decide which form you would use, and say why.',
          steps: [
            { do: 'Turn the first card', see: 'Card 1: a classmate your age, at a university café. She says: « Salut ! Tu as un stylo ? » She is smiling and holding a notebook.' },
            {
              do: 'Answer her',
              ask: 'Which reply fits Card 1?',
              replies: ['Oui, vous pouvez prendre le mien.', 'Oui, tu peux prendre le mien.', 'Oui, on peut prendre le mien.'],
              right: 1,
              why: 'Classmates say tu from the start, so tu peux. Vous would sound oddly formal, and on peut does not answer her.',
            },
            { do: 'Turn the second card', see: 'Card 2: a man in his seventies on a train platform. You do not know him, and you want to ask where the station exit is.' },
            {
              do: 'Ask him',
              ask: 'Which sentence fits Card 2?',
              replies: ['Tu sais où est la sortie ?', 'Pardon, monsieur, vous savez où est la sortie ?', 'Où est la sortie, toi ?'],
              right: 1,
              why: 'A stranger, and older: vous, with Pardon, monsieur. Tu to a stranger of that age would seem familiar, even rude.',
            },
            {
              do: 'Turn the third card',
              ask: 'Card 3: your friend’s mother says “Tu peux me tutoyer.” What do you do from now on?',
              replies: ['Keep vous, to be safe', 'Switch to tu, and keep it', 'Use tu once, then vous again'],
              right: 1,
              why: 'She invited it, so accept: tu from then on, and do not slide back. Going back and forth is the real mistake.',
            },
          ],
          record: 'Write the three people you speak French with, or hope to, and which form you would use for each, with a reason.',
          after: 'You chose by setting, age and invitation. That is what a French speaker does without thinking.',
        },
      },
      { speak: { text: 'Vous pouvez me tutoyer.', say: 'voo poo-vay muh tew-twah-yay', means: 'You can use tu with me.' } },
      { speak: { text: 'Tu as ton téléphone ?', say: 'tew ah tohN tay-lay-fohn', means: 'Do you have your phone?' } },
      { translate: { ask: 'Write in French: Shall we use tu with each other?', accept: ['on se tutoie', 'on peut se tutoyer', 'on se dit tu', 'est-ce qu’on se tutoie', 'est-ce qu’on peut se tutoyer', 'on peut se tutoyer ?', 'est-ce qu’on peut se dire tu'], hint: 'On se …' } },
      { translate: { ask: 'Change to tu: « Vous avez votre carte ? »', accept: ['tu as ta carte', 'as-tu ta carte', 'as tu ta carte', 'est-ce que tu as ta carte'], hint: 'Tu as … carte ?' } },
      {
        listen: {
          text: 'On peut se tutoyer, si vous voulez.',
          ask: 'What does she propose?',
          replies: ['To use tu with each other', 'To stay with vous', 'To speak English'],
          right: 0,
          why: 'Se tutoyer is to say tu to each other. Si vous voulez is if you like, and it is still vous, since the switch has not happened yet.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide between tu and vous, and how a switch from vous to tu usually happens.',
          look: ['vous', 'tu', 'tutoyer'],
          model: 'Tu is for family, friends and peers; vous is for strangers, older people and plural. When unsure, use vous. The older or higher-standing person usually proposes the switch with on se tutoie ? and then everything changes to tu.',
        },
      },
      { pause: 'Des questions ? Ask about a real situation you are in, or tell me whom you would say tu to. Hold V to talk, or type it.' },
      { say: 'Next time you are in doubt, wait one beat. People will show you. Next lesson: the sound of real French, as against what textbooks write.' },
    ],
    recap: [
      'Tu is for family, friends, children, pets and peers. Vous is for strangers, officials, older people, and for two or more people always.',
      'When in doubt, vous. The older or higher-standing person usually offers the switch: on se tutoie ? Accept with avec plaisir, and keep it.',
      'Once you switch, change everything: tu es, ton, te and toi. Never slide back and forth.',
      'At work and online, watch what others do, and match. A slip is fixed with a smile: pardon, je vous ai tutoyé !',
    ],
    words: [
      { term: 'tutoyer', means: 'to say tu to someone', say: 'tew-twah-yay' },
      { term: 'vouvoyer', means: 'to say vous to someone', say: 'voo-vwah-yay' },
      { term: 'le tutoiement', means: 'using tu', say: 'luh tew-twah-mahN' },
      { term: 'le vouvoiement', means: 'using vous', say: 'luh voo-vwah-mahN' },
      { term: 'on se tutoie ?', means: 'shall we use tu?', say: 'ohN suh tew-twah' },
      { term: 'poli', means: 'polite', say: 'poh-lee' },
      { term: 'familier', means: 'informal, casual', say: 'fah-meel-yay' },
      { term: 'un inconnu', means: 'a stranger', say: 'uhN naN-koh-new' },
      { term: 'un collègue', means: 'a colleague', say: 'uhN koh-lehg' },
      { term: 'proposer', means: 'to suggest, to offer', say: 'proh-poh-zay' },
      { term: 'volontiers', means: 'gladly, with pleasure', say: 'voh-lohN-tyay' },
      { term: 'à l’aise', means: 'comfortable, at ease', say: 'ah lehz' },
    ],
    homework: {
      deed: 'Watch a French interview and note who says tu and who says vous',
      how: 'Watch ten minutes of a French interview, talk show or video with two or more speakers. Every time someone says tu or vous to another, write it down with who the two people are. Decide if the choice fits the picture in this lesson, and write down any surprise.',
      link: 'https://www.youtube.com/results?search_query=interview+en+fran%C3%A7ais',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren302-2',
    title: 'Spoken French: no ne, on for nous, bah and du coup',
    minutes: 13,
    goals: [
      'Understand spoken negation without ne, and shortened forms like t’as',
      'Use on for nous the way people really speak',
      'Follow and use small fillers: bah, du coup, enfin, quoi',
    ],
    steps: [
      {
        say: 'Bonjour. Here is a secret: textbook French and spoken French are cousins. Today you learn what people actually say, so dinner does not lose you.',
        board: {
          title: 'FREN 302 · Lesson 2: Spoken French',
          lines: [
            'Spoken negation: no ne',
            'Shortened forms: t’as, t’es, chais pas',
            'On for nous',
            'Fillers: bah, du coup, enfin, quoi',
          ],
        },
      },
      { say: 'Writing stays careful, and so does formal speech. But with friends, at a table, people drop and squeeze things. Learn to hear it first.' },
      {
        say: 'First, the negative. In careful French it has two parts: ne and pas. In everyday speech, ne very often disappears and only pas is left.',
        board: {
          title: 'Spoken negation',
          lines: [
            'Careful: Je ne sais pas. · Ce n’est pas grave.',
            'Spoken:  Je sais pas.   · C’est pas grave.',
            'Careful: Je n’ai pas le temps.',
            'Spoken:  J’ai pas le temps.',
            'Written French keeps ne.',
          ],
        },
      },
      { say: 'Keep ne in anything you write, and in formal talk. Drop it when you speak with friends, or you will sound like a book.' },
      { phrase: { text: 'C’est pas grave.', say: 'seh pah grahv', means: 'It’s no big deal. (careful: Ce n’est pas grave.)' } },
      { phrase: { text: 'Chais pas.', say: 'sheh pah', means: 'I dunno. (je sais pas, said fast)' } },
      { speak: { text: 'C’est pas grave.', say: 'seh pah grahv', means: 'It’s no big deal.' } },
      {
        say: 'Next, squeezed forms. Small words melt together when spoken fast. You will hear them everywhere, and rarely see them in a textbook.',
        board: {
          title: 'Squeezed forms',
          lines: [
            'tu as → t’as · tu es → t’es',
            'je suis → j’suis (often chui) · je sais pas → chais pas',
            'il y a → y a · il faut → faut',
            'tu vas où ? · tu viens ? (the question is the tune)',
          ],
        },
      },
      { say: 'You may be tempted to copy it all at once. Do not. First learn to hear t’as and chais pas. Then use one or two with friends, and see how it feels.' },
      { phrase: { text: 'T’as faim ?', say: 'tah faN', means: 'Are you hungry?' } },
      { say: 'The tune carries the question. Tu viens ? with a rising voice asks you to come. Everyday speech often skips est-ce que.' },
      {
        check: {
          ask: 'A friend says “J’ai pas le temps.” What is the careful, written version?',
          replies: ['Je ne ai pas le temps.', 'Je n’ai pas le temps.', 'Je n’ai pas de le temps.', 'Je pas ai le temps.'],
          right: 1,
          why: 'The careful negative has ne before the verb and pas after. Ne becomes n’ before a vowel: je n’ai pas le temps. Spoken, the ne is dropped.',
        },
      },
      {
        say: 'Now on. In careful French, nous means we. In speech, almost everyone says on, with the il verb. On va au cinéma: we are going to the movies.',
        board: {
          title: 'On for nous',
          lines: [
            'Nous allons au cinéma. → On va au cinéma.',
            'Nous mangeons ici. → On mange ici.',
            'On est fatigués.  (the adjective can be plural)',
            'On y va ?  Shall we go?',
          ],
        },
      },
      { say: 'The verb is third-person singular: on a, on est, on peut. Nous is for formal speech and writing. At dinner, few say nous allons, except as a joke.' },
      { phrase: { text: 'On va au ciné ce soir.', say: 'ohN vah oh see-nay suh swahr', means: 'We’re going to the movies tonight.' } },
      { speak: { text: 'On y va ?', say: 'ohN nee vah', means: 'Shall we go?' } },
      {
        say: 'Finally, fillers. Small words that buy time and show how you feel. Used lightly they make you sound alive. Used on every sentence they get tiring.',
        board: {
          title: 'Fillers',
          lines: [
            'bah, ben = well · bon = right, OK',
            'du coup = so, as a result',
            'enfin = I mean · quoi = you know (end of line)',
            'en fait = actually · genre = like',
            'ouais = yeah · ça marche = OK, sounds good',
          ],
        },
      },
      { say: 'Du coup is the big one. It means so, so then, and it is everywhere. Genre is like, popular with the young. Use both lightly. Quoi goes at the end.' },
      {
        check: {
          ask: 'A friend says: “Bah, du coup, on mange ici ?” What is the filler doing, and what is the question?',
          replies: ['Bah and du coup are fillers: So, shall we eat here?', 'She is refusing to eat', 'She asks where the café is', 'She says they ate already'],
          right: 0,
          why: 'Bah is well, du coup is so, then. Take them away: On mange ici ? Shall we eat here? The rest is color.',
        },
      },
      {
        lab: {
          title: 'Maëlle talks fast',
          at: 2,
          intro: 'Come to the dinner table. Maëlle is chatting with her mouth full and no ne in sight. Follow what she says.',
          steps: [
            { do: 'Listen to her', see: 'Maëlle, fast: « Bah, chais pas, du coup on a pas réservé, quoi. On y va quand même ? » She waves a fork.' },
            {
              do: 'Get the meaning',
              ask: 'What is she saying, without the fillers?',
              replies: ['I don’t know, so we didn’t book. Shall we go anyway?', 'I booked, so we should go', 'I know, we’re going home'],
              right: 0,
              why: 'Chais pas is I don’t know, du coup is so, on a pas réservé is we didn’t book, and on y va quand même is shall we go anyway. Bah and quoi are only color.',
            },
            {
              do: 'Write it carefully',
              ask: 'How would a careful written version say “on a pas réservé”?',
              replies: ['Nous avons pas réservé.', 'Nous n’avons pas réservé.', 'Nous n’a pas réservé.'],
              right: 1,
              why: 'In writing, nous goes with its own form and with ne: nous n’avons pas réservé. The others are half spoken and half written.',
            },
            { do: 'Answer her', see: 'You say: « Ouais, on y va. Ça marche ! » Maëlle laughs: « Voilà, vous parlez comme nous ! » She pours you a glass.' },
          ],
          record: 'Write three lines you might say to a friend about plans for tonight, in spoken French: no ne, with on and one filler.',
          after: 'You heard through the filler to the point. That is half of understanding native speech.',
        },
      },
      { speak: { text: 'Du coup, on fait quoi ?', say: 'dew koo, ohN feh kwah', means: 'So, what do we do?' } },
      { translate: { ask: 'Write in spoken French (with on): We’re going to the movies.', accept: ['on va au cinéma', 'on va au ciné', 'on va au cine', 'on y va, au cinéma', 'on va au cinéma ce soir'], hint: 'On … au ciné' } },
      { translate: { ask: 'Write, as a friend would say it, without ne: I don’t know.', accept: ['je sais pas', 'j’sais pas', 'chais pas', 'chai pas', 'sais pas', 'chépa', 'ché pas'], hint: 'Je sais …' } },
      {
        listen: {
          text: 'On a pas le temps, du coup on part.',
          ask: 'What is the plan?',
          replies: ['They have no time, so they leave', 'They have time, so they stay', 'They leave tomorrow'],
          right: 0,
          why: 'On a pas le temps is we don’t have time, du coup is so, and on part is we leave. The ne is missing, and the meaning is clear.',
        },
      },
      {
        note: {
          prompt: 'Write three things you would say with friends the spoken way, and the careful version of each.',
          example: 'J’ai pas faim → Je n’ai pas faim.',
        },
      },
      { pause: 'Des questions ? Ask about a phrase you have heard in a film or a song. Hold V to talk, or type it.' },
      { say: 'Next lesson: idioms, a little slang, and French beyond France. Spoken French is the sound of a place, and the place is bigger than Paris.' },
    ],
    recap: [
      'Spoken negation drops ne: je sais pas, c’est pas grave. Keep ne in anything written or formal: je ne sais pas.',
      'Fast speech squeezes words: t’as, t’es, j’suis, chais pas, y a, faut. The question is often only the tune: tu viens ?',
      'On replaces nous in speech, with the il verb: on va, on mange, on est. Nous sounds formal.',
      'Fillers are fine in small doses: bah, du coup, enfin, quoi, en fait. Take them out, and the sentence is simple.',
    ],
    words: [
      { term: 'c’est pas grave', means: 'it’s no big deal', say: 'seh pah grahv' },
      { term: 'chais pas', means: 'I dunno (je sais pas)', say: 'sheh pah' },
      { term: 'on y va ?', means: 'shall we go?', say: 'ohN nee vah' },
      { term: 'on', means: 'we (in speech)', say: 'ohN' },
      { term: 'bah, ben', means: 'well', say: 'bah, baN' },
      { term: 'du coup', means: 'so, as a result', say: 'dew koo' },
      { term: 'enfin', means: 'I mean; well', say: 'ahN-faN' },
      { term: 'quoi', means: 'you know (at line end)', say: 'kwah' },
      { term: 'genre', means: 'like (filler)', say: 'zhahNr' },
      { term: 'en fait', means: 'actually', say: 'ahN feht' },
      { term: 'ouais', means: 'yeah', say: 'weh' },
      { term: 'ça marche', means: 'OK, sounds good', say: 'sah mahrsh' },
    ],
    homework: {
      deed: 'Listen to a short French video and write down the fillers and the missing ne',
      how: 'Watch five minutes of an everyday French video, such as a vlog or an interview. Every time you hear du coup, bah, enfin or quoi, tally it. Write down three sentences that dropped the ne, and write them out the careful way, with ne.',
      link: 'https://www.youtube.com/results?search_query=vlog+fran%C3%A7ais+quotidien',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren302-3',
    title: 'Idioms, and French beyond France',
    minutes: 14,
    goals: [
      'Understand and use a few common idioms, and not translate them word for word',
      'Recognize a little everyday slang and verlan',
      'Name where French is spoken, and a few differences: Belgium, Switzerland, Quebec',
    ],
    steps: [
      {
        say: 'Bonjour. You can now speak and listen. Today the color: idioms, the pictures French speakers paint with words, and the many places where French lives.',
        board: {
          title: 'FREN 302 · Lesson 3: Idioms and the Francophonie',
          lines: [
            'Idioms: the picture, then the meaning',
            'A little slang, and verlan',
            'French beyond France',
            'Differences: Belgium, Switzerland, Quebec',
          ],
        },
      },
      { say: 'An idiom is a fixed phrase whose meaning is not in its words. English has them: “raining cats and dogs” has no cats. Never translate word for word.' },
      {
        say: 'Here are five that French speakers use every week. Learn the picture, because the picture is what makes it stick.',
        board: {
          title: 'Five idioms',
          lines: [
            'Il pleut des cordes = it’s pouring (raining ropes)',
            'Avoir le cafard = to feel down (a cockroach)',
            'Poser un lapin = to stand someone up (a rabbit)',
            'Coûter les yeux de la tête = to cost a fortune',
            'Ce n’est pas la mer à boire = it’s not so hard',
          ],
        },
      },
      { phrase: { text: 'Il pleut des cordes.', say: 'eel pluh day kohrd', means: 'It’s pouring.' } },
      { phrase: { text: 'J’ai le cafard.', say: 'zhay luh kah-fahr', means: 'I’m feeling down.' } },
      { speak: { text: 'Il pleut des cordes.', say: 'eel pluh day kohrd', means: 'It’s pouring.' } },
      { phrase: { text: 'Il m’a posé un lapin.', say: 'eel mah poh-zay uhN lah-paN', means: 'He stood me up.' } },
      { say: 'One more, whose picture does not help: tomber dans les pommes, literally to fall into the apples, means to faint. Learn it whole.' },
      {
        check: {
          ask: 'A friend says: “Elle est tombée dans les pommes.” (Literally, she fell into the apples.) What happened?',
          replies: ['She was picking apples', 'She went shopping', 'She fainted', 'She fell asleep happily'],
          right: 2,
          why: 'Tomber dans les pommes is to faint. The picture does not help with the meaning, so learn the phrase as a whole: tomber dans les pommes.',
        },
      },
      {
        say: 'Now a little slang. It changes fast and it depends on the speaker, so recognize it, and do not force it. Listen for these first.',
        board: {
          title: 'A little slang',
          lines: [
            'un truc = a thing · un boulot = a job',
            'bosser = to work · un pote = a buddy',
            'ouf = crazy (verlan of fou)',
            'meuf = woman (verlan of femme)',
            'le verlan = words with the syllables flipped',
          ],
        },
      },
      { say: 'Verlan is slang that flips the syllables: l’envers, the reverse, becomes verlan. Fou becomes ouf. It is playful and local. Use it only with friends.' },
      { say: 'A rule of thumb: slang with friends your age, never in a formal letter or an interview. If in doubt, leave it out. Plain French is always safe.' },
      { say: 'The last idiom on the board is a comfort for a learner. When a friend says ce n’est pas la mer à boire, they mean: do not worry, it is not that hard.' },
      { speak: { text: 'Ce n’est pas la mer à boire.', say: 'suh neh pah lah mehr ah bwahr', means: 'It’s not so hard.' } },
      {
        say: 'Now the bigger picture. French is spoken on five continents. The places that share it are called la Francophonie, roughly 300 million speakers.',
        board: {
          title: 'French beyond France',
          lines: [
            'Belgium, Switzerland, Luxembourg, Monaco',
            'Quebec and other parts of Canada',
            'Senegal, Côte d’Ivoire, Morocco, Algeria, Tunisia',
            'Haiti, with Haitian Creole beside it',
            'DR Congo: Kinshasa, among the largest French-speaking cities',
          ],
        },
      },
      { say: 'The French you learn is the common core. Each place adds its own words and rhythm. None of it is wrong. It is French, as it is spoken there.' },
      {
        say: 'Here are the differences you will notice first. Some are numbers, some are meals. Learn two or three, and you will be ready.',
        board: {
          title: 'Same language, different words',
          lines: [
            'Belgium, Switzerland: septante = 70, nonante = 90',
            '   (France: soixante-dix, quatre-vingt-dix)',
            'Quebec: déjeuner = breakfast, dîner = lunch, souper = supper',
            'Quebec: un courriel = an email · magasiner = to shop',
            '   (France: un mail, faire les magasins)',
          ],
        },
      },
      { say: 'In some Swiss cantons, 80 is huitante. In France and Belgium it is quatre-vingts. When you travel, listen to how people count.' },
      { phrase: { text: 'En Belgique, on dit septante.', say: 'ahN behl-zheek, ohN dee sehp-tahNt', means: 'In Belgium, people say septante.' } },
      {
        check: {
          ask: 'A Quebec friend says “On soupe à six heures.” What is happening at six?',
          replies: ['They are having breakfast', 'They are having lunch', 'They are having supper, the evening meal', 'They are going to a soup festival'],
          right: 2,
          why: 'In Quebec souper is supper, the evening meal. The day goes déjeuner (breakfast), dîner (lunch), souper (supper). In France lunch is déjeuner and dinner is dîner.',
        },
      },
      {
        lab: {
          title: 'The book of sayings',
          at: 1,
          intro: 'Come to the bookstall. Monsieur Lucien has a worn little book of French sayings, with a map of the French-speaking world pinned inside the cover.',
          steps: [
            { do: 'Open the book', see: 'The first page has a drawing of a man holding a rabbit and an empty chair. Under it: « Poser un lapin. » Monsieur Lucien chuckles: « Ça m’est arrivé hier. »' },
            {
              do: 'Read the saying',
              ask: 'Monsieur Lucien says: “Mon client m’a posé un lapin.” What happened to him?',
              replies: ['The customer gave him a rabbit', 'The customer did not show up', 'The customer ordered a rabbit'],
              right: 1,
              why: 'Poser un lapin is to stand someone up: the rabbit never comes. Monsieur Lucien waited, and the customer did not appear.',
            },
            { do: 'Look at the map', see: 'The map has pins on Belgium, Switzerland, Quebec, Senegal, Morocco and Haiti. A little card says: « En Belgique, septante ; en France, soixante-dix. »' },
            {
              do: 'Count the Belgian way',
              ask: 'A Belgian baker says “Ça fait nonante euros.” How much is it?',
              replies: ['70 euros', '90 euros', '19 euros'],
              right: 1,
              why: 'Nonante is 90 in Belgium and Switzerland. In France it is quatre-vingt-dix. Septante is 70, and in France that is soixante-dix.',
            },
          ],
          record: 'Write an idiom you liked today, and one situation in your own life where you would use it.',
          after: 'You read the pictures behind the words and saw how far French reaches. That is a big, friendly world.',
        },
      },
      { speak: { text: 'J’ai le cafard.', say: 'zhay luh kah-fahr', means: 'I’m feeling down.' } },
      { translate: { ask: 'Write in French the idiom for “It’s pouring” (raining ropes).', accept: ['il pleut des cordes', 'il tombe des cordes'], hint: 'Il pleut des …' } },
      { translate: { ask: 'Write the Belgian and Swiss French word for 70 (one word).', accept: ['septante'], hint: 'It starts with sept-' } },
      {
        listen: {
          text: 'Il m’a posé un lapin hier soir.',
          ask: 'What happened?',
          replies: ['He stood me up last night', 'He gave me a rabbit last night', 'He lent me a rabbit last night'],
          right: 0,
          why: 'Poser un lapin is the idiom for standing someone up. Hier soir is last night. The rabbit is only the picture.',
        },
      },
      {
        note: {
          prompt: 'Write two idioms from today in your own words, with the picture, the meaning and a time you would use each.',
          example: 'Avoir le cafard: the cockroach, feeling down, on a gray Monday.',
        },
      },
      { pause: 'Des questions ? Ask about a saying you heard, or where a word comes from. Hold V to talk, or type it.' },
      { say: 'Next lesson is the last one. You will sit at a long table, and the talk will be everything you have learned in French, all at once.' },
    ],
    recap: [
      'Idioms are fixed phrases: il pleut des cordes, avoir le cafard, poser un lapin, tomber dans les pommes. Learn the whole, not the words.',
      'Slang is for friends, never for a letter or an interview: un truc, un boulot, bosser, un pote, ouf (verlan). Plain French is always safe.',
      'The Francophonie is about 300 million speakers on five continents. French in each place adds its own words.',
      'Belgium and Switzerland: septante, nonante. Quebec: déjeuner, dîner, souper (breakfast, lunch, supper) and courriel.',
    ],
    words: [
      { term: 'le cafard', means: 'the cockroach; the blues', say: 'luh kah-fahr' },
      { term: 'un lapin', means: 'a rabbit', say: 'uhN lah-paN' },
      { term: 'une corde', means: 'a rope', say: 'ewn kohrd' },
      { term: 'un truc', means: 'a thing (casual)', say: 'uhN trewk' },
      { term: 'un boulot', means: 'a job (casual)', say: 'uhN boo-loh' },
      { term: 'bosser', means: 'to work (casual)', say: 'boh-say' },
      { term: 'un pote', means: 'a buddy (casual)', say: 'uhN poht' },
      { term: 'ouf', means: 'crazy (verlan of fou)', say: 'oof' },
      { term: 'le verlan', means: 'backward slang', say: 'luh vehr-lahN' },
      { term: 'la Francophonie', means: 'the French-speaking world', say: 'lah frahN-koh-foh-nee' },
      { term: 'septante', means: 'seventy (Belgium, Switzerland)', say: 'sehp-tahNt' },
      { term: 'nonante', means: 'ninety (Belgium, Switzerland)', say: 'noh-nahNt' },
    ],
    homework: {
      deed: 'Learn three idioms and one French-speaking place beyond France',
      how: 'Choose three idioms from this lesson, or find new ones. For each write the picture, the meaning and a sentence of your own. Then pick one French-speaking place beyond France (Quebec, Senegal, Belgium, Haiti…) and spend ten minutes reading or listening to something from there. Write three things that surprised you.',
      link: 'https://apprendre.tv5monde.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren302-4',
    title: 'A real conversation: a dinner where everyone argues',
    minutes: 14,
    goals: [
      'Take part in a long conversation: join in, give an opinion with a reason, and politely interrupt',
      'Repair a conversation when you are stuck: ask for a repeat, ask for a word, explain around it',
      'Close an evening with a compliment and a graceful thank-you',
    ],
    steps: [
      {
        say: 'Bonjour. This is the last lesson of the French series. The table is laid, and everything you have learned comes together at a dinner.',
        board: {
          title: 'FREN 302 · Lesson 4: The dinner',
          lines: [
            'Join in: opinion and a reason',
            'Interrupt politely',
            'Repair: when you get stuck',
            'Close: compliments and thanks',
          ],
        },
      },
      { say: 'At many French tables, a lively argument shows interest, not anger. People disagree about food and films, and enjoy it. You need not win.' },
      {
        say: 'A conversation has a shape. Learn it, and you always know your next move: open, give a view with a reason, react, ask, repair, close.',
        board: {
          title: 'The shape of a conversation',
          lines: [
            '1. Open: Santé ! · Alors, ça va ?',
            '2. A view: Je pense que… parce que…',
            '3. React: Oui, mais… · Ah bon ? · C’est vrai !',
            '4. Ask: Et toi ? · Qu’est-ce que tu en penses ?',
            '5. Close: C’était délicieux, merci !',
          ],
        },
      },
      { say: 'In a real dinner, you do not need clever French. You need small, kind phrases at the right moment: cheers, a question, thanks, a laugh.' },
      { phrase: { text: 'Santé !', say: 'sahN-tay', means: 'Cheers!' } },
      { say: 'When you clink glasses in France, look each person in the eye. It is the usual courtesy. Avoiding the eyes while you toast is said to bring bad luck.' },
      { phrase: { text: 'Je peux dire quelque chose ?', say: 'zhuh puh deer kehl-kuh shohz', means: 'May I say something?' } },
      { say: 'Two small tools help most. One, a question that invites the other person: et toi ? Two, a short reaction that shows you listen: ah bon ? c’est vrai ?' },
      { phrase: { text: 'Attends, laisse-moi finir.', say: 'ah-tahN, lehs mwah fee-neer', means: 'Wait, let me finish.' } },
      {
        say: 'Next, how to interrupt, and how to hold your place. Both are part of the game, and both can be polite.',
        board: {
          title: 'Taking the floor',
          lines: [
            'Excuse-moi, je peux dire quelque chose ?',
            'Attends, laisse-moi finir. (hold your place)',
            'Désolé, je t’ai coupé la parole. (a slip)',
            'Bon, on change de sujet ? (move on)',
          ],
        },
      },
      { speak: { text: 'Je peux dire quelque chose ?', say: 'zhuh puh deer kehl-kuh shohz', means: 'May I say something?' } },
      {
        say: 'Now the safety net. Every learner gets stuck. A good speaker does not freeze, because a good speaker has the repair phrases ready.',
        board: {
          title: 'Repair phrases',
          lines: [
            'Pardon ? Vous pouvez répéter ?',
            'Tu peux parler plus lentement ?',
            'Comment dit-on « fork » en français ?',
            'Je ne sais pas comment dire… c’est un truc pour…',
            'Qu’est-ce que ça veut dire ?',
          ],
        },
      },
      { say: 'Match the person: Vous pouvez répéter ? to a new host, Tu peux répéter ? to a friend who has said tu. Keep the same form all evening.' },
      { say: 'The last one is a skill. If you lack a word, explain around it: c’est un truc pour ouvrir les bouteilles. A native speaker will give you the word.' },
      { phrase: { text: 'Comment dit-on « fork » en français ?', say: 'koh-mahN dee-tohN fohrk ahN frahN-seh', means: 'How do you say “fork” in French?' } },
      { speak: { text: 'Tu peux parler plus lentement ?', say: 'tew puh pahr-lay plew lahNt-mahN', means: 'Can you speak more slowly?' } },
      {
        check: {
          ask: 'You did not catch what your host said, and you want her to say it again. What is the best thing to say?',
          replies: ['Oui, oui.', 'Quoi ?!', 'Pardon ? Vous pouvez répéter ?', 'Je ne comprends rien.'],
          right: 2,
          why: 'Pardon ? Vous pouvez répéter ? is polite and clear. Nodding along hides the problem, quoi ?! is blunt, and je ne comprends rien gives her nothing to fix.',
        },
      },
      { say: 'At the end of a meal come thanks and compliments. Say it was delicious. If you are offered more and you are full, refuse kindly and give a reason.' },
      {
        check: {
          ask: 'Your host offers more cheese. You are full, and you want to refuse kindly. What do you say?',
          replies: ['Non.', 'Berk, non !', 'Non merci, c’était délicieux, mais j’ai assez mangé.', 'Oui, oui, je veux bien (but you are full)'],
          right: 2,
          why: 'Non merci plus a compliment and a reason is warm and clear. A bare non is cold, berk is rude, and a yes you do not mean traps you.',
        },
      },
      {
        lab: {
          title: 'The dinner where everyone argues',
          at: 2,
          intro: 'Come to the dinner table. Maëlle has poured the wine, six places are laid, and everyone is about to disagree about cheese. Join in.',
          steps: [
            { do: 'Take your seat', see: 'Maëlle fills your glass: « Santé ! » You clink and look her in the eye. Then she smiles: « On se tutoie, non ? » You say: « Avec plaisir ! »' },
            {
              do: 'Give your view',
              ask: 'She asks: “Tu manges le fromage avant ou après le dessert ?” Which reply gives a view and a reason, with no slip back to vous?',
              replies: ['Je pense que vous avez raison, parce que c’est la tradition.', 'Moi, je le mange avant le dessert, parce que c’est la tradition.', 'Tu as tort.'],
              right: 1,
              why: 'It gives a view (moi, je le mange avant) and a reason with parce que, and stays in tu. The first slips back into vous, and the last is a bare, blunt no.',
            },
            { do: 'Hear the argument', see: 'A neighbor says loudly: « Bah, chais pas, du coup on mange le fromage avec la salade, quoi ! » Everybody protests at once. Maëlle laughs and refills your glass.' },
            {
              do: 'Join in politely',
              ask: 'Everyone is talking loudly. You want to speak. What do you say?',
              replies: ['Tais-toi !', 'Excuse-moi, je peux dire quelque chose ?', 'Chut ! Écoutez-moi !'],
              right: 1,
              why: 'Excuse-moi, je peux dire quelque chose ? asks for the floor politely, in tu. Tais-toi and chut are commands, and rude at any table.',
            },
            {
              do: 'You are stuck on a word',
              ask: 'You forget the word for “cheese knife.” What is the best repair?',
              replies: ['Say nothing and point', 'Je ne sais pas comment dire… c’est un couteau pour le fromage.', 'Switch to English, loudly'],
              right: 1,
              why: 'Naming what you do not know and explaining around it keeps the conversation moving. Maëlle will probably give you the word: un couteau à fromage.',
            },
            { do: 'Close the evening', see: 'You say: « C’était délicieux, merci ! » Maëlle: « Tu reviens quand tu veux. » The whole table raises glasses: « À la prochaine ! »' },
          ],
          record: 'In your own words: which repair phrase do you think you will use most often when talking with a native speaker?',
          after: 'You took part, took the floor, and recovered from a gap. That is what a real conversation asks. Bravo.',
        },
      },
      { say: 'And keep your tu or vous steady. Whichever you chose at the start, stay with it for the whole evening, unless someone invites the switch.' },
      { speak: { text: 'C’était délicieux, merci !', say: 'seh-teh day-lee-syuh, mehr-see', means: 'It was delicious, thank you!' } },
      { translate: { ask: 'Write in French: Can you repeat, please? (use vous)', accept: ['vous pouvez répéter, s’il vous plaît', 'vous pouvez répéter s’il vous plaît', 'pouvez-vous répéter, s’il vous plaît', 'pouvez-vous répéter s’il vous plaît', 'pouvez vous répéter s’il vous plaît', 'vous pouvez répéter', 'pouvez-vous répéter', 'pouvez vous répéter', 'répétez, s’il vous plaît', 'pardon, vous pouvez répéter, s’il vous plaît', 'vous pourriez répéter, s’il vous plaît', 'pourriez-vous répéter, s’il vous plaît', 'pourriez vous répéter s’il vous plaît'], hint: 'Vous pouvez …' } },
      { translate: { ask: 'Write in French: How do you say “fork” in French?', accept: ['comment dit-on fork en français', 'comment dit on fork en français', 'comment dit-on fork en français ?', 'comment dire fork en français', 'comment dit-on « fork » en français', 'comment on dit fork en français'], hint: 'Comment dit-on … en français ?' } },
      {
        listen: {
          text: 'Je ne sais pas comment dire… c’est un truc pour ouvrir.',
          ask: 'What is the speaker doing?',
          replies: ['Describing around a word she does not know', 'Asking for the check', 'Refusing to talk'],
          right: 0,
          why: 'Je ne sais pas comment dire says I do not know how to say it, and c’est un truc pour… explains around the word. It is the best repair a learner has.',
        },
      },
      {
        explain: {
          ask: 'Explain what you do in French when you are stuck on a word or did not catch something.',
          look: ['répéter', 'comment dire', 'truc'],
          model: 'Ask for a repeat with pardon, vous pouvez répéter ? or ask for slower speech. If I lack a word I say je ne sais pas comment dire and explain it with c’est un truc pour… or ask comment dit-on… ?',
        },
      },
      { pause: 'Des questions ? Ask about anything from the series, or tell me how your first real conversation will go. Hold V to talk, or type it.' },
      { say: 'Bravo. You can read real French and talk with real people. The next step is to find them. French belongs to everyone who tells a good story in it.' },
    ],
    recap: [
      'A conversation has a shape: open (santé !), a view with a reason, a reaction, a question (et toi ?), and a close (c’était délicieux).',
      'Take the floor politely: excuse-moi, je peux dire quelque chose ? Hold your place: attends, laisse-moi finir.',
      'Repair, do not freeze: pardon ? vous pouvez répéter ? · plus lentement · comment dit-on… ? · je ne sais pas comment dire… c’est un truc pour…',
      'Refuse more food with a compliment and a reason. Switch to tu when invited, and keep it.',
    ],
    words: [
      { term: 'santé !', means: 'cheers!', say: 'sahN-tay' },
      { term: 'le débat', means: 'the debate', say: 'luh day-bah' },
      { term: 'répéter', means: 'to repeat', say: 'ray-pay-tay' },
      { term: 'plus lentement', means: 'more slowly', say: 'plew lahNt-mahN' },
      { term: 'comment dit-on…', means: 'how do you say…', say: 'koh-mahN dee-tohN' },
      { term: 'couper la parole', means: 'to interrupt', say: 'koo-pay lah pah-rohl' },
      { term: 'changer de sujet', means: 'to change the subject', say: 'shahN-zhay duh sew-zheh' },
      { term: 'délicieux', means: 'delicious', say: 'day-lee-syuh' },
      { term: 'rassasié', means: 'full, satisfied', say: 'rah-sah-zyay' },
      { term: 'reprendre', means: 'to take more, have seconds', say: 'ruh-prahNdr' },
      { term: 'un couteau', means: 'a knife', say: 'uhN koo-toh' },
      { term: 'à la prochaine', means: 'until next time', say: 'ah lah proh-shehn' },
    ],
    homework: {
      deed: 'Have a ten-minute conversation in French with a real person',
      how: 'Find one French speaker: a classmate, a tutor, or a language-exchange partner online. First write the repair phrases on a card: répéter, plus lentement, comment dit-on…, je ne sais pas comment dire. Then talk for ten minutes, by video or in person, and use at least three of them. Afterward, write down one thing that went well and one word you were missing.',
      link: 'https://www.conversationexchange.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'You are 20 and meet your friend’s father, about 60, for the first time. Which is the best way to begin?',
    replies: ['Salut ! Tu vas bien ?', 'Bonjour, monsieur. Vous allez bien ?', 'Coucou ! Ça roule ?', 'Tu peux me tutoyer.'],
    right: 1,
    why: 'A first meeting with an older man calls for vous. Wait for him to propose tu: on se tutoie ? Starting with tu would feel too familiar.',
  },
  {
    ask: 'Change to tu: « Vous avez votre téléphone ? »',
    replies: ['Tu avez votre téléphone ?', 'Tu as votre téléphone ?', 'Vous as ton téléphone ?', 'Tu as ton téléphone ?'],
    right: 3,
    why: 'Everything changes together: vous avez becomes tu as, and votre becomes ton. Mixing tu with votre, or avez with tu, is a mistake.',
  },
  {
    ask: 'You are talking to two close friends at once. Which is correct?',
    replies: ['Vous avez faim ?', 'Tu as faim ?', 'On as faim ?', 'Ils ont faim ?'],
    right: 0,
    why: 'Tu is for one person only. For two or more people, vous is the form, even between close friends.',
  },
  {
    ask: 'A friend says “C’est pas grave.” What is the careful written version?',
    replies: ['Ce pas est grave.', 'Ce ne pas est grave.', 'Ce n’est pas grave.', 'C’est ne pas grave.'],
    right: 2,
    why: 'The written negative has ne before the verb and pas after it. Ne becomes n’ before a vowel: ce n’est pas grave. Spoken French drops the ne.',
  },
  {
    ask: 'Which sentence uses on the way people really say “we” in speech?',
    replies: ['Nous allons au cinéma ce soir.', 'On vais au cinéma ce soir.', 'On va au cinéma ce soir.', 'On allons au cinéma ce soir.'],
    right: 2,
    why: 'In speech on replaces nous, with the il verb: on va. Nous allons is correct but formal. On vais and on allons mix the forms.',
  },
  {
    ask: 'A friend says: “Du coup, on mange ici ?” What does du coup do in the sentence?',
    replies: ['It means “so” and links to what came before', 'It means “tomorrow”', 'It makes the sentence negative', 'It means “at the corner”'],
    right: 0,
    why: 'Du coup means so, as a result. It is a very common connector in spoken French: So, shall we eat here?',
  },
  {
    ask: 'It is raining very hard. A French speaker would most naturally say…',
    replies: ['Il pleut des chats et des chiens.', 'Il pleut des lapins.', 'Il pleut des pommes.', 'Il pleut des cordes.'],
    right: 3,
    why: 'Il pleut des cordes, it’s raining ropes, is the French idiom for pouring rain. English’s cats and dogs does not translate.',
  },
  {
    ask: 'A friend tells you: “Il m’a posé un lapin hier soir.” What happened?',
    replies: ['He gave her a rabbit as a gift', 'He stood her up', 'He cooked a rabbit for her', 'He told her a joke'],
    right: 1,
    why: 'Poser un lapin is the idiom for standing someone up. The rabbit is only the picture, and the meaning is the person who never came.',
  },
  {
    ask: 'A friend from Quebec says “On soupe à six heures et on dîne à midi.” What does she mean?',
    replies: ['Supper is at 6 and lunch at noon', 'Breakfast is at 6 and lunch at noon', 'Lunch is at 6 and dinner at noon', 'Soup is at 6 and breakfast at noon'],
    right: 0,
    why: 'In Quebec souper is supper, the evening meal, and dîner is lunch. In France, dîner is the evening meal.',
  },
  {
    ask: 'At a dinner, you did not catch what your host said. Which is the best reply?',
    replies: ['Quoi ?!', 'Oui, oui.', 'Je ne comprends rien.', 'Pardon ? Vous pouvez répéter, s’il vous plaît ?'],
    right: 3,
    why: 'Pardon ? Vous pouvez répéter ? is polite and specific. Nodding hides the problem, quoi ?! is blunt, and je ne comprends rien gives her nothing to repeat.',
  },
];

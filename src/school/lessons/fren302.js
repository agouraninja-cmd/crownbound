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
      { translate: { ask: 'Write in French: Shall we use tu with each other?', accept: ['On se tutoie ?', 'on peut se tutoyer', 'on se dit tu', 'est-ce qu’on se tutoie', 'est-ce qu’on peut se tutoyer', 'on peut se tutoyer ?', 'est-ce qu’on peut se dire tu'], hint: 'On se …' } },
      { translate: { ask: 'Change to tu: « Vous avez votre carte ? »', accept: ['Tu as ta carte ?', 'as-tu ta carte', 'as tu ta carte', 'est-ce que tu as ta carte'], hint: 'Tu as … carte ?' } },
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
      { translate: { ask: 'Write in spoken French (with on): We’re going to the movies.', accept: ['On va au cinéma.', 'on va au ciné', 'on va au cine', 'on y va, au cinéma', 'on va au cinéma ce soir'], hint: 'On … au ciné' } },
      { translate: { ask: 'Write, as a friend would say it, without ne: I don’t know.', accept: ['Je sais pas.', 'j’sais pas', 'chais pas', 'chai pas', 'sais pas', 'chépa', 'ché pas'], hint: 'Je sais …' } },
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
      { translate: { ask: 'Write in French the idiom for “It’s pouring” (raining ropes).', accept: ['Il pleut des cordes.', 'il tombe des cordes'], hint: 'Il pleut des …' } },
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
      { translate: { ask: 'Write in French: Can you repeat, please? (use vous)', accept: ['Vous pouvez répéter, s’il vous plaît ?', 'vous pouvez répéter s’il vous plaît', 'pouvez-vous répéter, s’il vous plaît', 'pouvez-vous répéter s’il vous plaît', 'pouvez vous répéter s’il vous plaît', 'vous pouvez répéter', 'pouvez-vous répéter', 'pouvez vous répéter', 'répétez, s’il vous plaît', 'pardon, vous pouvez répéter, s’il vous plaît', 'vous pourriez répéter, s’il vous plaît', 'pourriez-vous répéter, s’il vous plaît', 'pourriez vous répéter s’il vous plaît'], hint: 'Vous pouvez …' } },
      { translate: { ask: 'Write in French: How do you say “fork” in French?', accept: ['Comment dit-on « fork » en français ?', 'comment dit-on fork en français', 'comment dit on fork en français', 'comment dire fork en français', 'comment on dit fork en français'], hint: 'Comment dit-on … en français ?' } },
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
  {
    "id": "fren302-5",
    "title": "Practice: tu, vous and the slip that gives you away",
    "minutes": 13,
    "goals": [
      "Choose tu or vous for six realistic people by asking three questions",
      "Turn whole sentences from tu to vous, imperatives and reflexives included",
      "Find and fix a mixed tu and vous form in your own French"
    ],
    "steps": [
      {
        "say": "Bonjour. In lesson 1 you learned the picture. Today you work cases until the choice is automatic, and until you can catch your own slips.",
        "board": {
          "title": "FREN 302 · Lesson 5: Practice",
          "lines": [
            "Three questions before you speak",
            "Imperatives and hidden tu forms",
            "Writing it down",
            "Checking your own work"
          ]
        }
      },
      {
        "say": "Notice where the question comes from. It is not about grammar, it is about people, and people change from one hour to the next."
      },
      {
        "say": "Slips are rarely in the verb you are thinking about. They hide in the little words: a te, a ton, a toi. So we practice on exactly those."
      },
      {
        "say": "Before you speak, ask yourself three quick questions. It takes a second, and it works in a shop, an office or a family kitchen.",
        "board": {
          "title": "Three questions",
          "lines": [
            "1. How many people am I talking to?",
            "2. Who are they to me: age, rank, closeness?",
            "3. What has already been said or offered?",
            "One person, one form, all evening."
          ]
        }
      },
      {
        "say": "Question three is the one beginners forget. If she invites tu, you answer tu. If she keeps vous, so do you, even after an hour of laughing."
      },
      {
        "phrase": {
          "text": "Tu peux m’aider ?",
          "say": "tew puh may-day",
          "means": "Can you help me? (tu)"
        }
      },
      {
        "phrase": {
          "text": "Vous pouvez m’aider ?",
          "say": "voo poo-vay may-day",
          "means": "Can you help me? (vous)"
        }
      },
      {
        "say": "Say both aloud, one after the other. Only the pronoun and the verb ending change, so your mouth can learn the pair as a pair."
      },
      {
        "phrase": {
          "text": "Je te présente mon ami.",
          "say": "zhuh tuh pray-zahNt mohN nah-mee",
          "means": "Let me introduce my friend. (tu)"
        }
      },
      {
        "say": "One caution. Some bosses say tu to a young employee and still expect vous back. Watch the room, and copy the people who have been there longest."
      },
      {
        "say": "Now the imperative, where slips hide. Verb, pronoun and every little word change together. Learn these pairs as pairs.",
        "board": {
          "title": "The imperative, tu and vous",
          "lines": [
            "Viens ! · Venez !",
            "Assieds-toi · Asseyez-vous",
            "Dis-moi · Dites-moi",
            "Ne t’inquiète pas · Ne vous inquiétez pas"
          ]
        }
      },
      {
        "check": {
          "ask": "Turn to vous: « Assieds-toi, je t’en prie. » Which is right?",
          "replies": [
            "Assieds-vous, je vous en prie.",
            "Asseyez-toi, je t’en prie.",
            "Asseyez-vous, je vous en prie.",
            "Asseyez-vous, je te prie."
          ],
          "right": 2,
          "why": "Every part changes: asseyez-vous, and je vous en prie. Mixing, like asseyez-toi or je te prie, is the classic slip."
        }
      },
      {
        "say": "The hidden forms are toi, te, ton, ta, tes and the -s on tu verbs. They sit inside phrases, so they are easy to miss.",
        "board": {
          "title": "Hidden tu forms",
          "lines": [
            "avec toi · avec vous",
            "chez toi · chez vous",
            "ta sœur · votre sœur · tes amis · vos amis",
            "Je te présente · Je vous présente"
          ]
        }
      },
      {
        "say": "A surprise: vous to one person keeps singular adjectives. Vous êtes fatiguée, to one woman. Vous êtes fatigués is for several people."
      },
      {
        "phrase": {
          "text": "Vous êtes fatiguée ?",
          "say": "voo zeht fah-tee-gay",
          "means": "Are you tired? (to one woman)"
        }
      },
      {
        "check": {
          "ask": "You say « Tu peux me donner votre numéro ? » to a new colleague. What is wrong?",
          "replies": [
            "Nothing, it is polite",
            "Tu and votre are mixed; use tu with ton or vous with votre",
            "Numéro should be numéros",
            "You should use on"
          ],
          "right": 1,
          "why": "Tu peux goes with ton numéro, and vous pouvez with votre numéro. Mixing makes a listener wonder which one you meant."
        }
      },
      {
        "say": "In writing the choice is more visible. A first email to a company says Bonjour Madame and Cordialement. A friend gets Salut and Bises.",
        "board": {
          "title": "In writing",
          "lines": [
            "First email: Bonjour Madame Roux, …",
            "Close: Cordialement · Bien à vous",
            "A friend: Salut Léa ! … À bientôt · Bises",
            "Keep one form from top to bottom"
          ]
        }
      },
      {
        "lab": {
          "title": "Six cards, six choices",
          "at": 0,
          "intro": "Come to the demonstration table. I have six cards of people you might meet. Pick the form, then fix a sentence that slipped.",
          "steps": [
            {
              "do": "Turn the first card",
              "see": "Card 1: your landlord, about sixty, whom you have met twice. He says « Bonjour, ça va ? » Card 2: a classmate who says « Tu viens ? »"
            },
            {
              "do": "Answer card 1",
              "ask": "Which reply to your landlord?",
              "replies": [
                "Oui, et toi ?",
                "Oui, et vous ?",
                "Oui, et ton appartement ?"
              ],
              "right": 1,
              "why": "An older person you barely know gets vous, so et vous ? Toi would sound too familiar, and it ignores his question."
            },
            {
              "do": "Answer card 2",
              "ask": "Your classmate says « Tu viens ? » What fits?",
              "replies": [
                "Oui, j’arrive. Tu m’attends ?",
                "Oui, j’arrive. Vous m’attendez ?",
                "Oui, j’arrive. Attendez-moi."
              ],
              "right": 0,
              "why": "She said tu and she is your peer, so tu in reply, and tu m’attends ? Vous would be stiff, and attendez-moi is vous."
            },
            {
              "do": "Turn the third card",
              "see": "Card 3, a message you wrote to your professor: « Bonjour Madame, tu as reçu mon devoir ? Merci pour ton aide. »"
            },
            {
              "do": "Fix the message",
              "ask": "Which version fixes it?",
              "replies": [
                "Vous avez reçu mon devoir ? Merci pour votre aide.",
                "Tu as reçu mon devoir ? Merci pour votre aide.",
                "Vous avez reçu mon devoir ? Merci pour ton aide."
              ],
              "right": 0,
              "why": "A professor gets vous throughout: vous avez, votre aide. The other two still mix a tu or a ton into the sentence."
            }
          ],
          "record": "Write one tu or vous slip you have made, in any language class, and the corrected sentence.",
          "after": "Three questions, one form, every word. That habit is what a careful speaker has."
        }
      },
      {
        "speak": {
          "text": "Tu peux m’aider ?",
          "say": "tew puh may-day",
          "means": "Can you help me?"
        }
      },
      {
        "speak": {
          "text": "Asseyez-vous, je vous en prie.",
          "say": "ah-say-yay-voo, zhuh voo zahN pree",
          "means": "Please sit down. (vous)"
        }
      },
      {
        "speak": {
          "text": "Assieds-toi, je t’en prie.",
          "say": "ah-syeh-twah, zhuh tahN pree",
          "means": "Please sit down. (tu)"
        }
      },
      {
        "translate": {
          "ask": "Write in French (vous): Do you have your card?",
          "accept": [
            "Vous avez votre carte ?",
            "Avez-vous votre carte ?",
            "Est-ce que vous avez votre carte ?"
          ],
          "hint": "Vous … carte ?"
        }
      },
      {
        "translate": {
          "ask": "Write in French (tu): Come with me, please.",
          "accept": [
            "Viens avec moi, s’il te plaît.",
            "Viens avec moi s’il te plaît",
            "Viens avec moi"
          ],
          "hint": "Viens …"
        }
      },
      {
        "listen": {
          "text": "Pardon, vous pouvez m’aider ?",
          "ask": "Which form is she using to you?",
          "replies": [
            "Tu",
            "Vous",
            "On"
          ],
          "right": 1,
          "why": "Vous pouvez is the vous form of pouvoir. She is polite, or does not know you yet, so you answer with vous too."
        }
      },
      {
        "note": {
          "prompt": "Write a short checklist of your own: the three questions you will ask before choosing tu or vous.",
          "example": "How many people? Who are they to me? What have they said to me?"
        }
      },
      {
        "pause": "Des questions ? Tell me about a real person you speak or write French to, and we will choose together. Hold V to talk, or type it."
      },
      {
        "say": "Next time you reread a message in any language, ask the same question: who is this person to me? The form follows the answer."
      },
      {
        "say": "To check your own work, reread any French you write and underline every you word: tu, te, ton, toi, vous, votre. They must all be one family."
      }
    ],
    "recap": [
      "Ask three questions before speaking: how many people, who are they to me, and what has already been said.",
      "The imperative and the hidden words (te, toi, ton, ta, tes, votre, vos) change together with the verb.",
      "Vous to one person stays singular in adjectives: vous êtes fatiguée.",
      "To check your own work, underline every you word. All should be tu words or all vous words."
    ],
    "words": [
      {
        "term": "l’impératif",
        "means": "the command form",
        "say": "lahN-peh-rah-teef"
      },
      {
        "term": "asseyez-vous",
        "means": "sit down (vous)",
        "say": "ah-say-yay-voo"
      },
      {
        "term": "assieds-toi",
        "means": "sit down (tu)",
        "say": "ah-syeh-twah"
      },
      {
        "term": "je vous en prie",
        "means": "please; you’re welcome",
        "say": "zhuh voo zahN pree"
      },
      {
        "term": "un devoir",
        "means": "a homework assignment",
        "say": "uhN duh-vwahr"
      },
      {
        "term": "cordialement",
        "means": "kind regards",
        "say": "kohr-dyahl-mahN"
      },
      {
        "term": "bises",
        "means": "hugs (end of a message)",
        "say": "beez"
      },
      {
        "term": "fatigué(e)",
        "means": "tired",
        "say": "fah-tee-gay"
      },
      {
        "term": "mélanger",
        "means": "to mix up",
        "say": "may-lahN-zhay"
      }
    ],
    "homework": {
      "deed": "Write six French sentences, three with tu and three with vous",
      "how": "1. Pick six situations from your own life: a friend, a teacher, a shop, a boss, a neighbor, two people at once.\n2. Write one short French sentence for each, asking for help or making a plan.\n3. Underline every you word in each sentence and check that all are tu or all are vous.\n4. Fix any mixed sentence. Save the six sentences in a note you can show."
    }
  },
  {
    "id": "fren302-6",
    "title": "Practice: hearing fast French and writing it down",
    "minutes": 14,
    "goals": [
      "Turn fast spoken French back into careful written French",
      "Spot the dropped ne, y a, faut and chais pas in what you hear",
      "Keep up with a speaker by listening for the verb first"
    ],
    "steps": [
      {
        "say": "Bonjour. In lesson 2 you met the shortcuts. Today you train your ear: hear fast speech, then write it down in careful French, as a secretary would.",
        "board": {
          "title": "FREN 302 · Lesson 6: Hearing fast French",
          "lines": [
            "Listen for the verb",
            "Rebuild the careful sentence",
            "The mistakes ears make",
            "Your own listening log"
          ]
        }
      },
      {
        "say": "The skill has two halves. First you catch the sounds, then you rebuild the sentence behind them. The second half is a puzzle, and you can practice it."
      },
      {
        "say": "Here is a method that works. Do not try to catch every word. Find the verb, find who is doing it, and let the little words fall into place.",
        "board": {
          "title": "A method for listening",
          "lines": [
            "1. Find the verb: va, a, veut, faut",
            "2. Find who does it: je, on, ça",
            "3. Add the missing little words",
            "4. Say the careful version aloud"
          ]
        }
      },
      {
        "phrase": {
          "text": "Y a plus de pain.",
          "say": "ee ah plew duh paN",
          "means": "There’s no more bread. (il n’y a plus de pain)"
        }
      },
      {
        "say": "Y a is il y a, squeezed. Faut is il faut. Plus de, with the ne gone, is still no more. The meaning is in the verb and in plus."
      },
      {
        "phrase": {
          "text": "Faut pas oublier.",
          "say": "foh pah oo-blee-ay",
          "means": "We mustn’t forget. (il ne faut pas oublier)"
        }
      },
      {
        "say": "Here is a worked case. Maëlle says: « T’sais, j’suis pas sûre que ça marche. » We rebuild it step by step, starting with the verb.",
        "board": {
          "title": "Worked case",
          "lines": [
            "T’sais, j’suis pas sûre que ça marche.",
            "Tu sais, je ne suis pas sûre que ça marche.",
            "You know, I’m not sure it works.",
            "Dropped: u of tu, e of je, ne"
          ]
        }
      },
      {
        "check": {
          "ask": "A friend says « J’sais pas, j’ai pas envie. » What is the careful version?",
          "replies": [
            "Je ne sais pas, je n’ai pas envie.",
            "Je sais pas, je ai envie.",
            "Je ne sais, j’ai pas envie.",
            "Je ne sais pas, je ne ai envie."
          ],
          "right": 0,
          "why": "Both negatives lose their ne in speech, so the careful form puts ne back: je ne sais pas, je n’ai pas envie. It means: I don’t know, I don’t feel like it."
        }
      },
      {
        "say": "The ear makes the same mistakes again and again. The first is hearing one long word where there are three short ones.",
        "board": {
          "title": "Mistakes ears make",
          "lines": [
            "chais pas = je sais pas (three words)",
            "chui = je suis · t’es = tu es",
            "ça = cela, said with one beat",
            "y a, il y a: not a word of its own"
          ]
        }
      },
      {
        "say": "A second mistake is a word you hear and cannot place. Do not stop for it. Keep listening, because the next three words usually explain it."
      },
      {
        "say": "Notice what is easy to hear: numbers, names and the words that carry the news, like retard or fini. Grab those first and let the glue words go."
      },
      {
        "say": "Practice with one clip a day, a minute long. Play it once for the gist, once for the verbs, and once with a pen. Three plays is plenty."
      },
      {
        "phrase": {
          "text": "J’sais pas trop.",
          "say": "zhseh pah troh",
          "means": "I’m not too sure."
        }
      },
      {
        "phrase": {
          "text": "C’est pas faux.",
          "say": "seh pah foh",
          "means": "It’s not wrong. (a common way to agree)"
        }
      },
      {
        "lab": {
          "title": "A voice message from Maëlle",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle has left a voice message for the group. Follow it, and rebuild what she says.",
          "steps": [
            {
              "do": "Play her message",
              "see": "Maëlle, fast: « Salut ! Chais pas si j’vais pouvoir venir. J’ai pas fini mon boulot, du coup j’serai en retard, quoi. »"
            },
            {
              "do": "Catch the main point",
              "ask": "What is the news?",
              "replies": [
                "She will be late, her work is not finished",
                "She cannot come because she is sick",
                "She finished work and is on her way"
              ],
              "right": 0,
              "why": "Pas fini and en retard carry it. J’ai pas fini mon boulot is I haven’t finished my work, and j’serai en retard is I’ll be late."
            },
            {
              "do": "Rebuild a line",
              "ask": "What is the careful version of « J’ai pas fini mon boulot » ?",
              "replies": [
                "Je n’ai pas fini mon boulot.",
                "Je ne ai pas fini mon boulot.",
                "J’ai ne pas fini mon boulot."
              ],
              "right": 0,
              "why": "Ne sits before the auxiliary, and it becomes n’ before a vowel: je n’ai pas fini. A passé composé negative wraps the auxiliary."
            },
            {
              "do": "Read the filler",
              "ask": "What does « du coup » do in her message?",
              "replies": [
                "It says: so, as a result",
                "It says: although",
                "It says: finally"
              ],
              "right": 0,
              "why": "Du coup links cause and result: work not finished, so I’ll be late. Take it away and the meaning stays."
            }
          ],
          "record": "Write what she said in careful French, with every ne put back.",
          "after": "You caught the verbs, rebuilt the sentence and read the filler. That is how fast French stops being fast."
        }
      },
      {
        "say": "The sound j’vais for je vais, and j’serai for je serai, is the same trick: the e of je melts away. Rebuild it every time you meet it."
      },
      {
        "say": "When you are not sure, say what you heard back to the speaker: Tu dis que tu seras en retard ? It is a real habit, and nobody minds it."
      },
      {
        "speak": {
          "text": "Chais pas si j’vais pouvoir venir.",
          "say": "sheh pah see zhveh poo-vwahr vuh-neer",
          "means": "I don’t know if I’ll be able to come."
        }
      },
      {
        "check": {
          "ask": "You hear « Y a pas de problème, on s’en occupe. » Which sentence is the same thing in careful French?",
          "replies": [
            "Il y a pas de problème.",
            "Il n’y a pas de problème, on s’en occupe.",
            "Il ne y a pas de problème.",
            "Il n’y a pas problème, on occupe."
          ],
          "right": 1,
          "why": "Y a is il y a, and the ne comes back with n’y: il n’y a pas de problème. It means: there’s no problem, we’ll take care of it."
        }
      },
      {
        "speak": {
          "text": "Je suis en retard.",
          "say": "zhuh swee zahN ruh-tahr",
          "means": "I’m late."
        }
      },
      {
        "speak": {
          "text": "Faut pas oublier.",
          "say": "foh pah oo-blee-ay",
          "means": "We mustn’t forget."
        }
      },
      {
        "translate": {
          "ask": "Write the careful French: I don’t know.",
          "accept": [
            "Je ne sais pas.",
            "Je ne sais pas"
          ],
          "hint": "Je ne … pas"
        }
      },
      {
        "translate": {
          "ask": "Write the careful French: There is no more bread.",
          "accept": [
            "Il n’y a plus de pain.",
            "Il n’y a plus de pain"
          ],
          "hint": "Il n’y …"
        }
      },
      {
        "listen": {
          "text": "Chuis pas sûr, y a trop de monde.",
          "ask": "What does he say?",
          "replies": [
            "I’m not sure, there are too many people",
            "I’m sure there are enough people",
            "I’m not here, there is a crowd outside"
          ],
          "right": 0,
          "why": "Chuis is je suis, pas sûr is not sure, y a is il y a, trop de monde is too many people. Rebuild: Je ne suis pas sûr, il y a trop de monde."
        }
      },
      {
        "explain": {
          "ask": "Explain how you follow a fast speaker who drops the ne and squeezes words.",
          "look": [
            "verb",
            "ne",
            "careful"
          ],
          "model": "I listen for the verb and who does it, then rebuild the careful sentence in my head, putting back the ne and the squeezed little words."
        }
      },
      {
        "pause": "Des questions ? Ask me about a sentence you could not catch in a video or song. Hold V to talk, or type it."
      },
      {
        "say": "Keep a small listening log. Each day write two fast sentences you heard, and the careful version beside each. It beats hours of vague listening."
      }
    ],
    "recap": [
      "Listen for the verb and who does it first. The little words fall into place after.",
      "Fast forms like chais pas, chui, y a and faut are squeezed words, so rebuild them: je sais pas, je suis, il y a, il faut.",
      "A spoken negative has pas only. The careful form puts ne back, before the verb or the auxiliary.",
      "A short daily listening log, with the careful version beside each line, trains the ear."
    ],
    "words": [
      {
        "term": "une réunion",
        "means": "a meeting",
        "say": "ewn ray-ew-nyohN"
      },
      {
        "term": "en retard",
        "means": "late",
        "say": "ahN ruh-tahr"
      },
      {
        "term": "du coup",
        "means": "so, as a result",
        "say": "dew koo"
      },
      {
        "term": "un boulot",
        "means": "a job (familiar)",
        "say": "uhN boo-loh"
      },
      {
        "term": "j’sais pas",
        "means": "I don’t know",
        "say": "zhseh pah"
      },
      {
        "term": "chui",
        "means": "I am (je suis, squeezed)",
        "say": "shwee"
      },
      {
        "term": "y a",
        "means": "there is (il y a, squeezed)",
        "say": "ee ah"
      },
      {
        "term": "trop de monde",
        "means": "too many people",
        "say": "troh duh mohNd"
      },
      {
        "term": "oublier",
        "means": "to forget",
        "say": "oo-blee-ay"
      }
    ],
    "homework": {
      "deed": "Write down six fast French sentences and rebuild each one",
      "how": "1. Watch or listen to a short French video, a podcast clip or a song with the lyrics hidden.\n2. Write down six short sentences exactly as you hear them, even if they are spelled wrong.\n3. Beside each, write the careful version with every ne put back.\n4. Check each against subtitles or a transcript if there is one. Keep the list.",
      "link": "https://francaisfacile.rfi.fr"
    }
  },
  {
    "id": "fren302-7",
    "title": "Practice: idioms in context, and why not to translate them",
    "minutes": 13,
    "goals": [
      "Work out an idiom’s meaning from the sentence around it",
      "Use five new everyday idioms with the right level of informality",
      "Avoid the word-for-word translation trap"
    ],
    "steps": [
      {
        "say": "Bonjour. In lesson 3 you met idioms. Today you learn the skill behind them: working one out from context, and using it at the right moment.",
        "board": {
          "title": "FREN 302 · Lesson 7: Idioms in practice",
          "lines": [
            "Guess from the sentence",
            "Five more idioms",
            "Formal or familiar?",
            "Do not translate word for word"
          ]
        }
      },
      {
        "say": "You will meet idioms you were never taught. You cannot learn them all, so you need a method for the next unknown one."
      },
      {
        "say": "Here is the method. Read the sentence, find the picture, then ask what meaning fits the situation. The situation almost always gives it away.",
        "board": {
          "title": "Guessing an idiom",
          "lines": [
            "1. Do not translate it word for word",
            "2. What is happening in the situation?",
            "3. Which meaning fits?",
            "4. Check it with the speaker"
          ]
        }
      },
      {
        "say": "A worked case. A friend looks at a heavy exam and says: « C’est du gâteau ! » Is she talking about cake? No, she is calm. Meaning: it’s easy."
      },
      {
        "phrase": {
          "text": "C’est du gâteau !",
          "say": "seh dew gah-toh",
          "means": "It’s a piece of cake!"
        }
      },
      {
        "check": {
          "ask": "Your friend yawns on Sunday and says: « J’ai la flemme de sortir. » What is she feeling?",
          "replies": [
            "She is cold",
            "She cannot be bothered to go out",
            "She is in a hurry to go out",
            "She is lost"
          ],
          "right": 1,
          "why": "Avoir la flemme is to feel too lazy for something. It is familiar speech, fine with friends, and not for a formal letter."
        }
      },
      {
        "say": "Here are five more for your pocket. Each has a picture and a level. A familiar idiom with friends is fine, and the same one with a boss is a risk.",
        "board": {
          "title": "Five more idioms",
          "lines": [
            "C’est du gâteau = it’s easy (familiar)",
            "Avoir la flemme = can’t be bothered (familiar)",
            "Ça fait un bail = it’s been ages (familiar)",
            "Être dans la lune = to daydream, head in the clouds"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ça fait un bail !",
          "say": "sah feh uhN bahy",
          "means": "It’s been ages!"
        }
      },
      {
        "phrase": {
          "text": "J’ai la pêche aujourd’hui !",
          "say": "zhay lah pehsh oh-zhoor-dwee",
          "means": "I’m full of energy today!"
        }
      },
      {
        "say": "Avoir la pêche, to have the peach, means to feel full of energy. Said in the morning, it tells people you slept well. Familiar and friendly."
      },
      {
        "phrase": {
          "text": "Il est dans la lune.",
          "say": "eel eh dahN lah lewn",
          "means": "He’s daydreaming."
        }
      },
      {
        "say": "Two are neutral for most people: avoir un chat dans la gorge, a frog in the throat, and ça m’est égal, I don’t mind. When unsure, pick neutral."
      },
      {
        "say": "The trap is word-for-word translation. Say, I have the peach, and a French friend smiles: she hears an idiom gone wrong. The idiom is the unit.",
        "board": {
          "title": "The trap",
          "lines": [
            "Avoir la pêche ≠ to have the peach",
            "It means: to feel full of energy",
            "Learn the idiom as one block",
            "Check: does my picture make sense in French?"
          ]
        }
      },
      {
        "say": "Many idioms come in a family. Avoir la pêche has a cousin, avoir la banane, also energetic. Notice families, because they help a new idiom stick."
      },
      {
        "say": "When you hear an idiom you do not know, do not freeze. Smile and ask: Ça veut dire quoi, ça ? Native speakers love to explain their own sayings."
      },
      {
        "say": "Last tip: an idiom used well is a small gift. Used badly, it is a small joke on you. When unsure of the level, wait and watch the people around you."
      },
      {
        "check": {
          "ask": "A shop owner says, smiling, « Ça m’est égal, prenez ce que vous voulez. » What does she mean?",
          "replies": [
            "She is angry at you",
            "She does not mind which you choose",
            "She wants you to leave",
            "The price is the same"
          ],
          "right": 1,
          "why": "Ça m’est égal is I don’t mind, it’s all the same to me. It is neutral and polite, and it fits a shop with vous."
        }
      },
      {
        "lab": {
          "title": "Guess it from the sentence",
          "at": 0,
          "intro": "Come to the demonstration table. I have four sentences with an idiom in each. Use the situation to find the meaning.",
          "steps": [
            {
              "do": "Read the first card",
              "see": "Card 1: « Salut ! Ça fait un bail ! Qu’est-ce que tu deviens ? » Two old friends meet in the street after three years."
            },
            {
              "do": "Guess the meaning",
              "ask": "What does « ça fait un bail » mean here?",
              "replies": [
                "It has been a long time",
                "It is a good deal",
                "It is a good price"
              ],
              "right": 0,
              "why": "Two friends meet after three years, so it has been ages is the only meaning that fits. Bail is a lease, but the situation says time."
            },
            {
              "do": "Read the second card",
              "see": "Card 2: Maëlle’s brother stares out of the window and does not hear his name. « Il est complètement dans la lune ! » says his mother."
            },
            {
              "do": "Guess again",
              "ask": "What is he doing?",
              "replies": [
                "Looking at the moon",
                "Daydreaming, not paying attention",
                "Sleeping on the sofa"
              ],
              "right": 1,
              "why": "Être dans la lune is to be daydreaming. He does not hear his name, so the situation confirms it, and no moon is needed."
            },
            {
              "do": "Choose the level",
              "ask": "Your boss, whom you call vous, asks if you are ready. Which reply is safest?",
              "replies": [
                "Oui, c’est du gâteau !",
                "Oui, ça va être facile, ne vous inquiétez pas.",
                "Oui, j’ai la flemme !"
              ],
              "right": 1,
              "why": "With a boss, plain French is safest. C’est du gâteau is familiar, and j’ai la flemme would be a disaster."
            }
          ],
          "record": "Write one idiom from this lesson in a sentence of your own, and say if it is familiar or neutral.",
          "after": "You used the situation, not the words. That is how native speakers learn idioms too."
        }
      },
      {
        "speak": {
          "text": "Ça m’est égal.",
          "say": "sah meh-tay-gahl",
          "means": "I don’t mind."
        }
      },
      {
        "speak": {
          "text": "J’ai un chat dans la gorge.",
          "say": "zhay uhN shah dahN lah gohrzh",
          "means": "I have a frog in my throat."
        }
      },
      {
        "speak": {
          "text": "Ça fait un bail !",
          "say": "sah feh uhN bahy",
          "means": "It’s been ages!"
        }
      },
      {
        "translate": {
          "ask": "Write in French: It’s a piece of cake!",
          "accept": [
            "C’est du gâteau !",
            "C’est du gâteau"
          ],
          "hint": "C’est du …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I don’t mind.",
          "accept": [
            "Ça m’est égal.",
            "Ça m’est égal",
            "Cela m’est égal",
            "Ça m’est complètement égal"
          ],
          "hint": "Ça m’est …"
        }
      },
      {
        "listen": {
          "text": "Ce soir, j’ai la flemme de cuisiner.",
          "ask": "How does she feel?",
          "replies": [
            "She is too tired or lazy to cook",
            "She is excited to cook",
            "She is afraid of the oven"
          ],
          "right": 0,
          "why": "La flemme is laziness, the can’t-be-bothered feeling. De cuisiner is to cook, so she would rather not cook tonight."
        }
      },
      {
        "note": {
          "prompt": "Pick two idioms from today and write when you would say each, and to whom. Mark each familiar or neutral.",
          "example": "Ça fait un bail: to an old friend, familiar."
        }
      },
      {
        "pause": "Des questions ? Tell me an idiom you heard and could not place, and we will work out its picture together. Hold V to talk, or type it."
      },
      {
        "say": "Keep an idiom page: the French, the picture, the meaning, and a mark for familiar or neutral. Add one a week, and in a year you own fifty."
      }
    ],
    "recap": [
      "To guess a new idiom, find the situation, then the picture, then the meaning that fits. Never translate word for word.",
      "Learn an idiom as one block: c’est du gâteau, ça fait un bail, avoir la flemme, être dans la lune, avoir la pêche.",
      "Mark each idiom familiar or neutral. With a boss or a stranger, plain French is safest.",
      "An idiom page with the picture, meaning and level grows into a real stock."
    ],
    "words": [
      {
        "term": "une expression",
        "means": "an expression, idiom",
        "say": "ewn ehk-spreh-syohN"
      },
      {
        "term": "la flemme",
        "means": "laziness, can’t-be-bothered",
        "say": "lah flehm"
      },
      {
        "term": "un bail",
        "means": "a lease; a long time (idiom)",
        "say": "uhN bahy"
      },
      {
        "term": "la lune",
        "means": "the moon",
        "say": "lah lewn"
      },
      {
        "term": "la pêche",
        "means": "the peach; energy (idiom)",
        "say": "lah pehsh"
      },
      {
        "term": "égal",
        "means": "equal, all the same",
        "say": "ay-gahl"
      },
      {
        "term": "une gorge",
        "means": "a throat",
        "say": "ewn gohrzh"
      },
      {
        "term": "facile",
        "means": "easy",
        "say": "fah-seel"
      },
      {
        "term": "le gâteau",
        "means": "the cake",
        "say": "luh gah-toh"
      }
    ],
    "homework": {
      "deed": "Start an idiom page with six entries and use two of them aloud",
      "how": "1. Open a note or a sheet of paper with four columns: the idiom, the picture, the meaning, familiar or neutral.\n2. Fill in six idioms from lessons 3 and 7.\n3. Say two of them aloud in a sentence of your own, as if talking to a friend.\n4. Record yourself on your phone saying them, and keep the page and the clip."
    }
  },
  {
    "id": "fren302-8",
    "title": "Practice: the follow-up question and the back-channel",
    "minutes": 14,
    "goals": [
      "Keep a conversation going with follow-up questions and short reactions",
      "Agree and disagree softly with a reason",
      "Avoid the dead end of a one-word answer"
    ],
    "steps": [
      {
        "say": "Bonjour. Real conversation is a rally, like tennis. Today you practice the two moves that keep it going: the follow-up and the short reaction.",
        "board": {
          "title": "FREN 302 · Lesson 8: Keep it going",
          "lines": [
            "Follow-up questions",
            "Back-channel reactions",
            "Agreeing and disagreeing softly",
            "Never end on a one-word answer"
          ]
        }
      },
      {
        "say": "Think of a dead end. She asks, Tu as aimé le film ? You say, Oui. Silence. A good answer gives one reason and returns the ball."
      },
      {
        "say": "First, the follow-up. Take what the other person said and ask about it. It shows you listened, and it is easier than inventing a new topic.",
        "board": {
          "title": "Follow-up questions",
          "lines": [
            "Ah bon ? Pourquoi ?",
            "C’est-à-dire ?  (meaning?)",
            "Et alors ? Qu’est-ce qui s’est passé ?",
            "Et toi ? · Et vous ?"
          ]
        }
      },
      {
        "say": "Notice the pattern. The listener does half the work of the talk, and in French that work is noisy and warm. Silence is not polite, it is distance."
      },
      {
        "say": "In English a nod is enough. In French, say something aloud, even a short ouais. People take your sound as proof that you follow."
      },
      {
        "say": "A last move is the echo: she says, J’ai passé un week-end fou ! You say, Un week-end fou ? Ah bon ! Repeating her words is a free way to ask for more."
      },
      {
        "phrase": {
          "text": "Ah bon ? Pourquoi ?",
          "say": "ah bohN? poor-kwah",
          "means": "Really? Why?"
        }
      },
      {
        "phrase": {
          "text": "Tu veux dire quoi par là ?",
          "say": "tew vuh deer kwah pahr lah",
          "means": "What do you mean by that?"
        }
      },
      {
        "phrase": {
          "text": "C’est-à-dire ?",
          "say": "seh-tah-deer",
          "means": "Meaning what? That is to say?"
        }
      },
      {
        "say": "Second, the back-channel: the small sounds a listener makes while another speaks. In French they are mm, ouais, d’accord, exactement, carrément.",
        "board": {
          "title": "Back-channel reactions",
          "lines": [
            "Mm · Ouais · D’accord",
            "Exactement ! · Carrément ! · Tout à fait !",
            "C’est vrai ? · Sérieux ?",
            "Les Français disent « ben oui » aussi"
          ]
        }
      },
      {
        "say": "Say them in rhythm, without stealing the floor. A silent listener can seem bored, and a soft ouais, d’accord shows you are with her."
      },
      {
        "check": {
          "ask": "Your friend says, “J’ai fini mon projet hier.” Which reply keeps the talk going best?",
          "replies": [
            "Ouais.",
            "Super ! C’était long ? Il parle de quoi ?",
            "Bon.",
            "Je ne sais pas."
          ],
          "right": 1,
          "why": "Super is a reaction, and the two questions give her something to answer. A bare ouais or bon ends the exchange."
        }
      },
      {
        "say": "Now agreeing and disagreeing. In French, disagreement is normal at a table, but a soft opening and a reason keep it friendly.",
        "board": {
          "title": "Agree and disagree softly",
          "lines": [
            "Je suis d’accord. · Tout à fait.",
            "Pas tout à fait… · Oui, mais…",
            "Je ne suis pas sûr, parce que…",
            "Je vois ce que tu veux dire, mais…"
          ]
        }
      },
      {
        "phrase": {
          "text": "Je ne suis pas sûr, parce que…",
          "say": "zhuh nuh swee pah sewr, pahr-kuh",
          "means": "I’m not sure, because…"
        }
      },
      {
        "say": "Another tool is the small admission: Je ne connais pas bien, mais… It lowers the temperature, and people like who admits what they do not know."
      },
      {
        "say": "The pattern is opinion, a soft opener, and one reason: Pas tout à fait, parce que c’est trop cher. A reason turns a clash into a conversation."
      },
      {
        "check": {
          "ask": "A friend says “Ce restaurant est génial.” You are not sure. Which reply is soft and useful?",
          "replies": [
            "Non.",
            "C’est nul.",
            "Pas tout à fait, il est un peu cher, non ?",
            "Je ne parle pas."
          ],
          "right": 2,
          "why": "Pas tout à fait is a soft opener, and the reason gives her something to answer. Non and c’est nul are blunt and end the talk."
        }
      },
      {
        "lab": {
          "title": "Keep the rally going",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle will say things, and you must keep the talk alive without ever giving a dead end.",
          "steps": [
            {
              "do": "Hear Maëlle",
              "see": "Maëlle: « J’ai passé le week-end à la campagne. C’était super, mais je suis fatiguée. »"
            },
            {
              "do": "Choose a reaction",
              "ask": "Which reaction fits best?",
              "replies": [
                "Ah bon ? Tu as fait quoi, à la campagne ?",
                "Ouais.",
                "Je suis fatigué aussi."
              ],
              "right": 0,
              "why": "Ah bon plus a question about what she said keeps the rally going. Ouais alone leaves her with nothing, and your tiredness changes the subject."
            },
            {
              "do": "Hear her opinion",
              "see": "Maëlle: « Franchement, la ville, c’est trop bruyant. On devrait tous vivre à la campagne. »"
            },
            {
              "do": "Disagree softly",
              "ask": "You like cities. What do you say?",
              "replies": [
                "Pas tout à fait, j’adore la ville, parce qu’il y a toujours quelque chose à faire.",
                "Non, c’est faux.",
                "Je ne sais pas."
              ],
              "right": 0,
              "why": "A soft opener and a reason: pas tout à fait… parce que… The other two end the rally, and one even calls her wrong."
            },
            {
              "do": "Return the ball",
              "ask": "Which question hands it back to her?",
              "replies": [
                "Et toi, tu préfères quoi ?",
                "Bon, alors.",
                "Voilà."
              ],
              "right": 0,
              "why": "Et toi ? asks her to answer, and the rally goes on. Bon, alors and voilà are closings, not questions."
            }
          ],
          "record": "Write two follow-up questions you could ask any friend about their weekend.",
          "after": "You reacted, disagreed kindly and returned the ball. That is the whole game of conversation."
        }
      },
      {
        "speak": {
          "text": "Ah bon ? Pourquoi ?",
          "say": "ah bohN? poor-kwah",
          "means": "Really? Why?"
        }
      },
      {
        "speak": {
          "text": "Tout à fait !",
          "say": "too tah feh",
          "means": "Exactly!"
        }
      },
      {
        "speak": {
          "text": "Pas tout à fait, parce que c’est cher.",
          "say": "pah too tah feh, pahr-kuh seh shehr",
          "means": "Not quite, because it’s expensive."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Not quite, because it is too noisy.",
          "accept": [
            "Pas tout à fait, parce que c’est trop bruyant.",
            "Pas tout à fait, parce que c’est trop bruyant",
            "Pas tout à fait, car c’est trop bruyant"
          ],
          "hint": "Pas tout à fait, …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: And you, what do you think?",
          "accept": [
            "Et toi, qu’est-ce que tu en penses ?",
            "Et toi, tu en penses quoi ?",
            "Et vous, qu’est-ce que vous en pensez ?",
            "Et toi, qu’en penses-tu ?"
          ],
          "hint": "Et toi, …"
        }
      },
      {
        "listen": {
          "text": "Carrément ! Et en plus, c’est pas cher.",
          "ask": "What is she doing?",
          "replies": [
            "Agreeing strongly and adding a point",
            "Refusing the idea",
            "Asking for the price"
          ],
          "right": 0,
          "why": "Carrément is a strong yes, absolutely. Et en plus adds a point, and c’est pas cher is it’s not expensive."
        }
      },
      {
        "explain": {
          "ask": "Explain how to keep a French conversation going when the other person says something short.",
          "look": [
            "question",
            "react",
            "reason"
          ],
          "model": "I react with a short word like ah bon, ask a follow-up about what was said, give a reason for my view, and hand the ball back with et toi."
        }
      },
      {
        "pause": "Des questions ? Tell me about a conversation that went quiet, and we will find a follow-up for it. Hold V to talk, or type it."
      },
      {
        "say": "Practice this on yourself. Next time you answer a question in any language, add one reason and one question back. In French it soon feels natural."
      }
    ],
    "recap": [
      "Keep a rally going with follow-up questions: ah bon ? pourquoi ? c’est-à-dire ? et toi ?",
      "Listeners make small sounds in French too: mm, ouais, d’accord, exactement, carrément.",
      "Disagree softly with an opener and a reason: pas tout à fait, parce que…",
      "Never end on a one-word answer. Give one reason and hand the ball back."
    ],
    "words": [
      {
        "term": "franchement",
        "means": "frankly, honestly",
        "say": "frahN-shuh-mahN"
      },
      {
        "term": "carrément",
        "means": "absolutely, totally",
        "say": "kah-ray-mahN"
      },
      {
        "term": "tout à fait",
        "means": "exactly, quite",
        "say": "too tah feh"
      },
      {
        "term": "exactement",
        "means": "exactly",
        "say": "ehg-zahk-tuh-mahN"
      },
      {
        "term": "c’est-à-dire",
        "means": "that is to say",
        "say": "seh-tah-deer"
      },
      {
        "term": "pourquoi",
        "means": "why",
        "say": "poor-kwah"
      },
      {
        "term": "bruyant",
        "means": "noisy",
        "say": "brwee-yahN"
      },
      {
        "term": "sérieux",
        "means": "seriously",
        "say": "say-ryuh"
      },
      {
        "term": "je vois",
        "means": "I see",
        "say": "zhuh vwah"
      }
    ],
    "homework": {
      "deed": "Have a five-minute talk and use three follow-up questions",
      "how": "1. Find a French speaker or fellow learner: a classmate, a language-exchange partner or a tutor. If nobody is available, talk to a recording of yourself and answer both sides.\n2. Ask about their weekend, and keep a count on paper.\n3. Use at least three follow-up questions and two back-channel words.\n4. Afterwards, write down which follow-up worked best and keep the note.",
      "link": "https://www.tandem.net"
    }
  },
  {
    "id": "fren302-9",
    "title": "On the job: your first day at a French office",
    "minutes": 13,
    "goals": [
      "Greet colleagues and a manager correctly on a first day",
      "Make small talk at the coffee machine in plain French",
      "Write a short email to a manager with a subject line and a proper close"
    ],
    "steps": [
      {
        "say": "Bonjour. Today is a work case. You are a stagiaire, an intern, at a company’s Lyon office. Your manager is Madame Durand. It is your first morning.",
        "board": {
          "title": "FREN 302 · Lesson 9: First day at work",
          "lines": [
            "Greeting people",
            "Small talk at the machine à café",
            "A short email to your manager",
            "What to say when you are lost"
          ]
        }
      },
      {
        "say": "This is what bilingual staff, interns and exchange students do every day: speak politely, fit in, and write a clear short email. We do all three."
      },
      {
        "say": "Start with the greeting. With a manager you have just met, use vous and her title. A handshake is the safe first move, so offer your hand.",
        "board": {
          "title": "Greeting at work",
          "lines": [
            "Bonjour, Madame Durand. Enchanté(e).",
            "Je suis le nouveau stagiaire / la nouvelle stagiaire.",
            "Vous (manager) · tu (colleagues who offer it)",
            "Handshake first; la bise only if they lean in"
          ]
        }
      },
      {
        "say": "La bise is the cheek kiss. Some offices do it, others never. Customs differ by region and company, so wait for the other person to start."
      },
      {
        "say": "Notice the title. In France you say Madame or Monsieur plus the family name, never the first name. It suits a manager, a client or a teacher."
      },
      {
        "phrase": {
          "text": "Enchanté, Madame Durand.",
          "say": "ahN-shahN-tay, mah-dahm dew-rahN",
          "means": "Pleased to meet you, Madame Durand."
        }
      },
      {
        "phrase": {
          "text": "Je suis stagiaire au service marketing.",
          "say": "zhuh swee stah-zhyehr oh sehr-vees mahr-keh-teeng",
          "means": "I’m an intern in the marketing department."
        }
      },
      {
        "say": "A colleague your age says, On se tutoie ? You know that line. Say yes, and use tu with him from then on, but still vous with the manager."
      },
      {
        "phrase": {
          "text": "Où est la salle de réunion ?",
          "say": "oo eh lah sahl duh ray-ew-nyohN",
          "means": "Where is the meeting room?"
        }
      },
      {
        "say": "Asking where things are is not a weakness on day one. People expect it. Say, Pardon, où est la salle de réunion ? and they will walk you there."
      },
      {
        "check": {
          "ask": "Madame Durand has not offered tu. Her colleague Marc, your age, has. Which is right?",
          "replies": [
            "Tu with both, since you are all young",
            "Vous with both, to be safe",
            "Vous with Madame Durand, tu with Marc",
            "Tu with Madame Durand, vous with Marc"
          ],
          "right": 2,
          "why": "Follow each person’s offer. Marc offered tu, so tu with him. Madame Durand is your manager and has not, so vous, even if she is friendly."
        }
      },
      {
        "say": "Now small talk at the coffee machine. It is a short daily ritual. People ask about your weekend or the weather, and never about your salary.",
        "board": {
          "title": "The machine à café",
          "lines": [
            "On prend un café ?",
            "Tu as passé un bon week-end ?",
            "Tu es arrivé quand ? · Tu viens d’où ?",
            "Ça se passe bien pour l’instant ?"
          ]
        }
      },
      {
        "phrase": {
          "text": "On prend un café ?",
          "say": "ohN prahN uhN kah-fay",
          "means": "Shall we have a coffee?"
        }
      },
      {
        "say": "If you cannot follow a fast sentence, say so once and early: Pardon, vous pouvez parler un peu plus lentement ? People help a polite newcomer."
      },
      {
        "say": "Keep your answers short, with one detail and a question back: Oui, très bien, j’ai visité la vieille ville. Et toi ? That is all a coffee break needs."
      },
      {
        "say": "Now the email. You write to Madame Durand to thank her and ask for your schedule. A French work email has the same four parts each time.",
        "board": {
          "title": "A short work email",
          "lines": [
            "Objet : Mon planning de la semaine",
            "Bonjour Madame Durand,",
            "Je vous remercie de votre accueil. Pourriez-vous…",
            "Cordialement, Sam Cole"
          ]
        }
      },
      {
        "say": "The subject box in a French email program is labeled Objet. Bonjour and her name open the message, Cordialement closes it, and vous runs through."
      },
      {
        "check": {
          "ask": "Which closing is right for a first email to your manager?",
          "replies": [
            "Bises",
            "À plus !",
            "Cordialement",
            "Salut, bisous"
          ],
          "right": 2,
          "why": "Cordialement, kind regards, is the standard close. Bises and bisous are for friends, and à plus is a text-message goodbye."
        }
      },
      {
        "lab": {
          "title": "Draft the first email",
          "at": 0,
          "intro": "Come to the demonstration table. A blank email is open on the screen. Build the right email, piece by piece.",
          "steps": [
            {
              "do": "Read the situation",
              "see": "The screen shows: To: Madame Durand. You need to ask for your schedule for the week, and to thank her for the welcome this morning."
            },
            {
              "do": "Choose the subject",
              "ask": "Which subject line is best?",
              "replies": [
                "Objet : Mon planning de la semaine",
                "Objet : Salut !",
                "Objet : Urgent !!!"
              ],
              "right": 0,
              "why": "A clear subject says what the email is about: Objet : Mon planning de la semaine. Salut is not a subject, and urgent is false."
            },
            {
              "do": "Choose the opening",
              "ask": "Which opening fits?",
              "replies": [
                "Salut Madame,",
                "Bonjour Madame Durand,",
                "Coucou Durand,"
              ],
              "right": 1,
              "why": "Bonjour plus Madame and her name is the polite opening. Salut and coucou are far too familiar for a manager."
            },
            {
              "do": "Choose the request",
              "ask": "Which request is polite and clear?",
              "replies": [
                "Je veux mon planning.",
                "Pourriez-vous m’envoyer mon planning de la semaine ?",
                "Tu peux m’envoyer mon planning ?"
              ],
              "right": 1,
              "why": "Pourriez-vous, the conditional, is a polite request, in vous. Je veux is blunt, and tu peux breaks the vous."
            }
          ],
          "record": "Write in French your own two-line version: one line of thanks and one request, in vous.",
          "after": "You chose the subject, the greeting and the request. That is a real work email, ready to send."
        }
      },
      {
        "speak": {
          "text": "Bonjour, Madame Durand.",
          "say": "bohN-zhoor, mah-dahm dew-rahN",
          "means": "Hello, Madame Durand."
        }
      },
      {
        "speak": {
          "text": "Pourriez-vous m’envoyer mon planning ?",
          "say": "poo-ryay-voo mahN-voy-yay mohN plah-neeng",
          "means": "Could you send me my schedule?"
        }
      },
      {
        "speak": {
          "text": "Je vous remercie de votre accueil.",
          "say": "zhuh voo ruh-mehr-see duh voh-truh ah-kuhy",
          "means": "Thank you for your welcome."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I am an intern in the marketing department.",
          "accept": [
            "Je suis stagiaire au service marketing.",
            "Je suis stagiaire dans le service marketing",
            "Je suis stagiaire au marketing",
            "Je suis stagiaire dans le service du marketing"
          ],
          "hint": "Je suis stagiaire …"
        }
      },
      {
        "translate": {
          "ask": "Write in French (vous): Thank you for your welcome.",
          "accept": [
            "Je vous remercie de votre accueil.",
            "Merci pour votre accueil.",
            "Merci de votre accueil",
            "Je vous remercie pour votre accueil"
          ],
          "hint": "Je vous … de votre accueil."
        }
      },
      {
        "listen": {
          "text": "La réunion est à dix heures, salle trois.",
          "ask": "Where and when is the meeting?",
          "replies": [
            "Room three at 10",
            "Room ten at 3",
            "The cafeteria at 10"
          ],
          "right": 0,
          "why": "À dix heures is at 10 o’clock, and salle trois is room three. Numbers and places are the first things to catch at work."
        }
      },
      {
        "note": {
          "prompt": "Write the first three sentences you would say to a new manager and a new colleague on day one.",
          "example": "Enchanté, Madame Durand. Je suis stagiaire au marketing."
        }
      },
      {
        "pause": "Des questions ? Tell me about your own work or study setting, and we will adjust the greetings. Hold V to talk, or type it."
      },
      {
        "say": "Tonight, save the email you wrote as a template. A real office runs on small templates, and a good one saves you ten minutes every day."
      }
    ],
    "recap": [
      "Greet a manager with vous, her title and a handshake. Switch to tu only with the person who offers it.",
      "Small talk at the machine à café is short: a question, one detail, a question back.",
      "A work email has four parts: Objet, Bonjour plus her name, the request in vous, and Cordialement.",
      "Wait and watch before you do la bise. Customs differ by company and region."
    ],
    "words": [
      {
        "term": "un stagiaire",
        "means": "an intern",
        "say": "uhN stah-zhyehr"
      },
      {
        "term": "un responsable",
        "means": "a manager",
        "say": "uhN rehs-pohN-sahbl"
      },
      {
        "term": "le service",
        "means": "the department",
        "say": "luh sehr-vees"
      },
      {
        "term": "un planning",
        "means": "a schedule",
        "say": "uhN plah-neeng"
      },
      {
        "term": "l’objet",
        "means": "the subject (of an email)",
        "say": "lohb-zheh"
      },
      {
        "term": "l’accueil",
        "means": "the welcome",
        "say": "lah-kuhy"
      },
      {
        "term": "la machine à café",
        "means": "the coffee machine",
        "say": "lah mah-sheen ah kah-fay"
      },
      {
        "term": "une salle de réunion",
        "means": "a meeting room",
        "say": "ewn sahl duh ray-ew-nyohN"
      },
      {
        "term": "la bise",
        "means": "the cheek kiss",
        "say": "lah beez"
      }
    ],
    "homework": {
      "deed": "Write a first-day email to a manager in French",
      "how": "1. Imagine you start a job or an internship at a French company. Choose a manager’s name.\n2. In a document or an email draft, write a subject line, an opening, two lines (thanks and a request) and a close, all in vous.\n3. Check that no tu or ton slipped in.\n4. Save it as a template and keep it for your portfolio."
    }
  },
  {
    "id": "fren302-10",
    "title": "On the job: taking a phone call and a message",
    "minutes": 14,
    "goals": [
      "Answer a business call politely and ask for a name to be spelled",
      "Read an email address and a phone number aloud in French",
      "Write a clear message for a colleague"
    ],
    "steps": [
      {
        "say": "Bonjour. Today you answer the phone at Monsieur Lucien’s bookshop. Phone French is hard, because you cannot see a face. So we learn a routine.",
        "board": {
          "title": "FREN 302 · Lesson 10: The phone",
          "lines": [
            "Answering and holding",
            "Spelling a name",
            "Email and phone numbers",
            "Writing the message"
          ]
        }
      },
      {
        "say": "Phone French is faster than classroom French, and the line blurs it. So slow the call down yourself, politely, and the caller will follow."
      },
      {
        "say": "The case: a customer phones to ask whether the shop has a book, and to leave her details. Your job is to take them down exactly and pass them on."
      },
      {
        "say": "A shop answers with its name and a greeting, and not with allô. Allô is for a private phone. Then you ask how to help, in vous.",
        "board": {
          "title": "Answering the phone",
          "lines": [
            "Librairie Lucien, bonjour.",
            "Que puis-je faire pour vous ?",
            "Ne quittez pas. · Je vous passe Monsieur Lucien.",
            "Je vous rappelle. · Je note."
          ]
        }
      },
      {
        "phrase": {
          "text": "Librairie Lucien, bonjour.",
          "say": "lee-breh-ree lew-syaN, bohN-zhoor",
          "means": "Lucien’s bookshop, hello."
        }
      },
      {
        "say": "When you must leave the line, say it and mean it. Ne quittez pas, then check and come back. A caller left in silence thinks you have hung up."
      },
      {
        "phrase": {
          "text": "Ne quittez pas, s’il vous plaît.",
          "say": "nuh kee-tay pah, seel voo pleh",
          "means": "Please hold the line."
        }
      },
      {
        "phrase": {
          "text": "Je vous passe Monsieur Lucien.",
          "say": "zhuh voo pahs muh-syuh lew-syaN",
          "means": "I’ll put you through to Monsieur Lucien."
        }
      },
      {
        "say": "Je vous passe means I put you through. Say it before you transfer a call, so the caller knows what is happening and who will speak next."
      },
      {
        "say": "Now the most useful phone skill: spelling. When you cannot hear a name, you ask, and the caller spells it with a name for each letter.",
        "board": {
          "title": "Spelling a name",
          "lines": [
            "Vous pouvez épeler votre nom ?",
            "A comme Anatole · B comme Berthe",
            "C comme Célestin · D comme Désiré",
            "E comme Eugène · M comme Marcel · T comme Thérèse"
          ]
        }
      },
      {
        "say": "These names are a custom, and any clear word works: D comme Dijon is fine. The point is a word that you cannot mishear."
      },
      {
        "say": "On the phone, ask again without shame. Pardon, je n’ai pas bien entendu is a normal sentence for a receptionist, and it is better than a wrong note."
      },
      {
        "check": {
          "ask": "A caller says: « Mon nom, c’est Bernard, B comme Berthe, E comme Eugène. » Which letters do you write first?",
          "replies": [
            "D, E",
            "B, E",
            "A, B",
            "E, T"
          ],
          "right": 1,
          "why": "B comme Berthe is the letter B, and E comme Eugène is E. The names in the middle are only there to make the letters clear."
        }
      },
      {
        "phrase": {
          "text": "Vous pouvez épeler votre nom ?",
          "say": "voo poo-vay ay-play voh-truh nohN",
          "means": "Can you spell your name?"
        }
      },
      {
        "say": "An email address has its own words. The @ is arobase, the dot is point, the hyphen is tiret and the underscore is tiret du bas.",
        "board": {
          "title": "Reading an email address",
          "lines": [
            "@ = arobase · . = point",
            "- = tiret · _ = tiret du bas",
            "marie.dupont@mail.fr",
            "marie point dupont arobase mail point f r"
          ]
        }
      },
      {
        "say": "Phone numbers are read in pairs. 06 12 34 56 78 is zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit. You know these numbers."
      },
      {
        "check": {
          "ask": "How do you read the end of an address: sam-cole@mail.com?",
          "replies": [
            "sam point cole arobase mail point com",
            "sam tiret cole arobase mail point com",
            "sam tiret du bas cole arobase mail com",
            "sam arobase cole tiret mail com"
          ],
          "right": 1,
          "why": "The hyphen is tiret, and the dot before com is point. Sam tiret cole arobase mail point com. The underscore would be tiret du bas."
        }
      },
      {
        "lab": {
          "title": "Take a customer’s details",
          "at": 1,
          "intro": "Come to the bookstall. The shop phone rings. Monsieur Lucien looks at you. Take the call, and write it all down.",
          "steps": [
            {
              "do": "Pick up the phone",
              "see": "Caller, in a hurry: « Bonjour. Je voudrais réserver un livre. Mon nom, c’est Léa Dubois, D comme Désiré, U comme Ursule, B comme Berthe, O comme Oscar, I comme Irma, S comme Suzanne. »"
            },
            {
              "do": "Take the name",
              "ask": "How does she spell her last name?",
              "replies": [
                "DUBOIS",
                "DEBOIS",
                "DUBOUS"
              ],
              "right": 0,
              "why": "D, U, B, O, I, S: Dubois. The names confirm each letter, and the common mistake is writing the vowels you expect rather than the ones you hear."
            },
            {
              "do": "Take the number",
              "see": "She says: « Mon numéro, c’est le zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit. »"
            },
            {
              "do": "Write the number",
              "ask": "Which number did you write?",
              "replies": [
                "06 12 34 56 78",
                "06 21 43 65 87",
                "06 12 34 65 78"
              ],
              "right": 0,
              "why": "Pairs: zéro six = 06, douze = 12, trente-quatre = 34, cinquante-six = 56, soixante-dix-huit = 78. Read it back to her to be sure."
            },
            {
              "do": "Close the call",
              "ask": "Which sentence closes the call best?",
              "replies": [
                "Je vous rappelle demain, Madame Dubois. Bonne journée.",
                "Oui, oui. Au revoir.",
                "Salut, à plus !"
              ],
              "right": 0,
              "why": "You repeat the next step, use her name, and close politely in vous. The other two are too casual for a shop."
            }
          ],
          "record": "Write the message note for Monsieur Lucien: name, number, book, and what to do next.",
          "after": "You took the name, the number and the next step. That is the whole job of a phone message."
        }
      },
      {
        "speak": {
          "text": "Vous pouvez épeler votre nom ?",
          "say": "voo poo-vay ay-play voh-truh nohN",
          "means": "Can you spell your name?"
        }
      },
      {
        "speak": {
          "text": "Je vous rappelle demain.",
          "say": "zhuh voo rah-pehl duh-maN",
          "means": "I’ll call you back tomorrow."
        }
      },
      {
        "speak": {
          "text": "Mon adresse e-mail, c’est…",
          "say": "mohN nah-drehs ee-mehl, seh",
          "means": "My email address is…"
        }
      },
      {
        "translate": {
          "ask": "Write in French (vous): Can you spell your name?",
          "accept": [
            "Vous pouvez épeler votre nom ?",
            "Pouvez-vous épeler votre nom ?",
            "Pourriez-vous épeler votre nom ?",
            "Vous pouvez épeler votre nom"
          ],
          "hint": "Vous pouvez …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: Please hold the line.",
          "accept": [
            "Ne quittez pas, s’il vous plaît.",
            "Ne quittez pas",
            "Veuillez patienter, s’il vous plaît",
            "Patientez, s’il vous plaît"
          ],
          "hint": "Ne … pas"
        }
      },
      {
        "listen": {
          "text": "Mon courriel, c’est jean tiret martin arobase mail point fr.",
          "ask": "What is the address?",
          "replies": [
            "jean-martin@mail.fr",
            "jean_martin@mail.fr",
            "jeanmartin@mail.com"
          ],
          "right": 0,
          "why": "Tiret is the hyphen, so jean-martin, then arobase is @, mail point fr is mail.fr. Tiret du bas would have been an underscore."
        }
      },
      {
        "explain": {
          "ask": "Explain how you take down a name and an email address by phone in French, so nothing is mistaken.",
          "look": [
            "épeler",
            "répéter",
            "arobase"
          ],
          "model": "I ask her to spell her name, with a name for each letter, write it, and read it back. For an email I use arobase, point and tiret, then repeat it."
        }
      },
      {
        "pause": "Des questions ? Tell me about a call you have to make or take in French, and we will practice it. Hold V to talk, or type it."
      },
      {
        "say": "A last standard: repeat every name and number back, and never give one caller’s details to another. A note holds only what the colleague needs."
      }
    ],
    "recap": [
      "A shop answers with its name and bonjour, not allô. Use vous, and say ne quittez pas to hold.",
      "Ask for a name to be spelled, and write the letters from the spelling words: A comme Anatole.",
      "Read an email aloud with arobase, point, tiret and tiret du bas, and a phone number in pairs.",
      "A good message note gives who, what, the number and the next step, and keeps customers’ details private."
    ],
    "words": [
      {
        "term": "épeler",
        "means": "to spell",
        "say": "ay-play"
      },
      {
        "term": "un numéro",
        "means": "a number",
        "say": "uhN new-may-roh"
      },
      {
        "term": "une adresse e-mail",
        "means": "an email address",
        "say": "ewn ah-drehs ee-mehl"
      },
      {
        "term": "arobase",
        "means": "at sign (@)",
        "say": "ah-roh-bahz"
      },
      {
        "term": "tiret",
        "means": "hyphen",
        "say": "tee-reh"
      },
      {
        "term": "tiret du bas",
        "means": "underscore",
        "say": "tee-reh dew bah"
      },
      {
        "term": "ne quittez pas",
        "means": "hold the line",
        "say": "nuh kee-tay pah"
      },
      {
        "term": "rappeler",
        "means": "to call back",
        "say": "rah-play"
      },
      {
        "term": "un message",
        "means": "a message",
        "say": "uhN meh-sahzh"
      },
      {
        "term": "noter",
        "means": "to note down",
        "say": "noh-tay"
      }
    ],
    "homework": {
      "deed": "Role-play a phone call in French and write the message note",
      "how": "1. With a friend, a classmate or on a recording, role-play a customer calling a shop to reserve a book. The caller invents a name, an email and a phone number.\n2. Take the call in vous: ask for the spelling, repeat everything back.\n3. Write the message note: who, what, number, email, next step.\n4. Save the note, and a recording if you made one.",
      "link": "https://apprendre.tv5monde.com"
    }
  },
  {
    "id": "fren302-11",
    "title": "On the job: welcoming a guest and fixing a problem",
    "minutes": 14,
    "goals": [
      "Check a guest in using the vocabulary of a small hotel",
      "Handle a complaint politely: apologize, propose, escalate",
      "Write a handoff note for the next shift"
    ],
    "steps": [
      {
        "say": "Bonjour. Today you work the front desk of a small hotel. A French guest checks in and later has a problem. It is hospitality work, and all vous.",
        "board": {
          "title": "FREN 302 · Lesson 11: The front desk",
          "lines": [
            "Checking a guest in",
            "A complaint: the broken shower",
            "Apologize, propose, escalate",
            "The handoff note"
          ]
        }
      },
      {
        "say": "The guest is Madame Laurent, played by Maëlle. She is polite and tired. A good receptionist makes the guest feel that someone is in charge."
      },
      {
        "say": "Welcome the guest with a smile in the voice. Bonsoir, Madame, bienvenue ! costs nothing and sets the tone for everything after."
      },
      {
        "say": "Check-in has a standard script. Greet, find the booking, confirm the details, give the key and say when breakfast is. Learn the words and the order.",
        "board": {
          "title": "Check-in",
          "lines": [
            "Bonjour, vous avez une réservation ?",
            "À quel nom ? · Votre pièce d’identité, s’il vous plaît.",
            "Voici votre carte-clé. Chambre 12, au premier étage.",
            "Le petit-déjeuner est servi de 7 h à 10 h."
          ]
        }
      },
      {
        "phrase": {
          "text": "Vous avez une réservation ?",
          "say": "voo zah-vay ewn ray-zehr-vah-syohN",
          "means": "Do you have a reservation?"
        }
      },
      {
        "phrase": {
          "text": "Bienvenue à l’hôtel, Madame.",
          "say": "byaN-vuh-new ah loh-tehl, mah-dahm",
          "means": "Welcome to the hotel, Madame."
        }
      },
      {
        "phrase": {
          "text": "Voici votre clé, chambre douze.",
          "say": "vwah-see voh-truh klay, shahN-bruh dooz",
          "means": "Here is your key, room twelve."
        }
      },
      {
        "say": "A privacy habit of the trade: write the room number on the key folder and say it quietly. Do not call it across the lobby."
      },
      {
        "say": "Many hotels in France ask a foreign guest for a passport or an ID at check-in. Say what you do with it, and give it back quickly."
      },
      {
        "check": {
          "ask": "A guest hands you her passport at check-in. What do you say?",
          "replies": [
            "Merci, je la garde pour toujours.",
            "Merci, Madame. Je note les informations et je vous la rends tout de suite.",
            "Pas besoin de papiers.",
            "Tu peux la poser là."
          ],
          "right": 1,
          "why": "You thank her, say what you do and when she gets it back, in vous. That respects her ID, and the others are wrong or in the wrong register."
        }
      },
      {
        "say": "Tone matters more than words here. Speak slowly and lower your voice a little. A calm voice tells an upset guest that someone is in charge."
      },
      {
        "say": "Two hours later the guest calls the desk. The shower does not work. Now the skill is staying calm and warm while you fix it.",
        "board": {
          "title": "The complaint",
          "lines": [
            "La douche ne marche pas.",
            "Il n’y a pas d’eau chaude.",
            "Je suis vraiment désolé(e).",
            "Je vais voir ça tout de suite."
          ]
        }
      },
      {
        "phrase": {
          "text": "Je suis désolé, Madame.",
          "say": "zhuh swee day-zoh-lay, mah-dahm",
          "means": "I’m sorry, Madame."
        }
      },
      {
        "say": "Use three steps in this order. First, apologize and show you heard. Second, propose something. Third, if you cannot fix it, pass it up.",
        "board": {
          "title": "Apologize, propose, escalate",
          "lines": [
            "1. Je suis désolé. Je comprends.",
            "2. Je vous propose une autre chambre.",
            "3. Je préviens mon responsable.",
            "Never blame the guest. Never promise too much."
          ]
        }
      },
      {
        "say": "Never promise what you cannot do. Say, Je vais voir ce que je peux faire, not c’est réglé if it is not. A kept small promise beats a broken big one."
      },
      {
        "say": "Also write it down at once. A problem written is a problem that will be fixed, and a problem remembered tends to be forgotten at the end of the shift."
      },
      {
        "check": {
          "ask": "The guest says: « Il n’y a pas d’eau chaude. » What is the best reply?",
          "replies": [
            "C’est normal, Madame.",
            "Je suis désolée, Madame. Je vous propose une autre chambre, tout de suite.",
            "Ce n’est pas ma faute.",
            "Prenez une douche froide."
          ],
          "right": 1,
          "why": "Apologize, then propose a concrete solution. Telling a guest it is normal or not your fault only makes the problem bigger."
        }
      },
      {
        "lab": {
          "title": "The broken shower",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle plays Madame Laurent at your desk, with a problem in room 12. Handle it well.",
          "steps": [
            {
              "do": "Hear the guest",
              "see": "Maëlle, a little cross: « Bonsoir. La douche de la chambre douze ne marche pas, et je dois partir dans vingt minutes. »"
            },
            {
              "do": "Open your reply",
              "ask": "What do you say first?",
              "replies": [
                "Je suis vraiment désolé(e), Madame. Je comprends.",
                "Vous avez essayé de l’allumer ?",
                "Ce n’est pas possible."
              ],
              "right": 0,
              "why": "Apologize and show you understand before anything else. Asking whether she tried is accusing her, and calling it impossible helps no one."
            },
            {
              "do": "Propose a fix",
              "ask": "Which proposal is concrete and honest?",
              "replies": [
                "Je vous propose la chambre quinze, elle est prête, voici la clé.",
                "On verra demain.",
                "Ça va passer."
              ],
              "right": 0,
              "why": "A real room with a real key solves her problem now. On verra demain and ça va passer solve nothing in twenty minutes."
            },
            {
              "do": "Escalate",
              "ask": "You also need to tell the manager. What is the right moment?",
              "replies": [
                "Right away, after you fix her problem",
                "Never, it is only a shower",
                "Only if she asks for a refund"
              ],
              "right": 0,
              "why": "A broken shower is a repair job, so the manager or technician must know. Fix the guest’s problem first, and report at once."
            }
          ],
          "record": "Write the three sentences you would say: sorry, a fix, and the next step.",
          "after": "Sorry, a fix, a report. That is how a hotel keeps a guest who had a bad hour."
        }
      },
      {
        "speak": {
          "text": "Je suis vraiment désolé(e), Madame.",
          "say": "zhuh swee vray-mahN day-zoh-lay, mah-dahm",
          "means": "I’m really sorry, Madame."
        }
      },
      {
        "speak": {
          "text": "Je vous propose une autre chambre.",
          "say": "zhuh voo proh-pohz ewn oh-truh shahN-bruh",
          "means": "I suggest another room."
        }
      },
      {
        "speak": {
          "text": "Je préviens mon responsable.",
          "say": "zhuh pray-vyaN mohN rehs-pohN-sahbl",
          "means": "I’ll tell my manager."
        }
      },
      {
        "translate": {
          "ask": "Write in French (vous): Do you have a reservation?",
          "accept": [
            "Vous avez une réservation ?",
            "Avez-vous une réservation ?",
            "Est-ce que vous avez une réservation ?",
            "Vous avez une réservation"
          ],
          "hint": "Vous avez …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I suggest another room.",
          "accept": [
            "Je vous propose une autre chambre.",
            "Je vous propose une autre chambre",
            "Je peux vous proposer une autre chambre",
            "Je vous propose une chambre différente"
          ],
          "hint": "Je vous … une autre chambre."
        }
      },
      {
        "listen": {
          "text": "Le petit-déjeuner est servi de sept heures à dix heures.",
          "ask": "When is breakfast?",
          "replies": [
            "7 to 10",
            "10 to 7",
            "7 to 12"
          ],
          "right": 0,
          "why": "De sept heures à dix heures is from seven to ten. Times like this are the first thing guests ask at a desk."
        }
      },
      {
        "note": {
          "prompt": "Write a handoff note for the next shift: room, problem, what you did, what is left. Use short lines.",
          "example": "Chambre 12: douche en panne. Client changé en 15. Technicien à prévenir."
        }
      },
      {
        "pause": "Des questions ? Tell me about a work or service situation you might face, and we will find the phrases. Hold V to talk, or type it."
      },
      {
        "say": "The handoff note is a real document of four lines: room, problem, action taken, what is left. A reader should grasp it in ten seconds."
      }
    ],
    "recap": [
      "Check-in follows a script: greet, find the booking, confirm details, give the key, mention breakfast. Always in vous.",
      "Complaints have three steps in order: apologize, propose a real fix, and pass it up if you cannot solve it.",
      "Never blame the guest and never promise what you cannot do.",
      "A handoff note gives room, problem, action taken and what is left, so the next shift knows in seconds."
    ],
    "words": [
      {
        "term": "une réservation",
        "means": "a reservation",
        "say": "ewn ray-zehr-vah-syohN"
      },
      {
        "term": "une chambre",
        "means": "a room",
        "say": "ewn shahN-bruh"
      },
      {
        "term": "la clé",
        "means": "the key",
        "say": "lah klay"
      },
      {
        "term": "le petit-déjeuner",
        "means": "breakfast",
        "say": "luh puh-tee day-zhuh-nay"
      },
      {
        "term": "la douche",
        "means": "the shower",
        "say": "lah doosh"
      },
      {
        "term": "en panne",
        "means": "broken down",
        "say": "ahN pahn"
      },
      {
        "term": "désolé(e)",
        "means": "sorry",
        "say": "day-zoh-lay"
      },
      {
        "term": "proposer",
        "means": "to suggest, offer",
        "say": "proh-poh-zay"
      },
      {
        "term": "prévenir",
        "means": "to warn, to notify",
        "say": "pray-vuh-neer"
      },
      {
        "term": "un client",
        "means": "a customer, a guest",
        "say": "uhN klee-ahN"
      }
    ],
    "homework": {
      "deed": "Write a French complaint reply and a handoff note",
      "how": "1. Imagine a guest at a small hotel with one problem: no hot water, a noisy room, or a lost key.\n2. Write in French three sentences you would say to her: sorry, a fix, a next step. Use vous throughout.\n3. Write a four-line handoff note: room, problem, action, what is left.\n4. Read both aloud once, and keep the page."
    }
  },
  {
    "id": "fren302-12",
    "title": "On the job: a video meeting with a French team",
    "minutes": 14,
    "goals": [
      "Handle the first minute of a video call: sound, screen, turns to speak",
      "Give a short update and ask for a deadline in French",
      "Write a three-part meeting summary: participants, decisions, actions"
    ],
    "steps": [
      {
        "say": "Bonjour. Today you join a video call with a French partner team, on Zoom, Teams or Meet. Here tu, vous, fast speech and politeness all meet.",
        "board": {
          "title": "FREN 302 · Lesson 12: A video meeting",
          "lines": [
            "The first minute: sound and screen",
            "Speaking in turn",
            "Updates, questions and deadlines",
            "The compte rendu"
          ]
        }
      },
      {
        "say": "The case: your team works with a company in Lyon. This week’s call has five people, and you must give a two-sentence update and agree on a deadline."
      },
      {
        "say": "Every call starts with the same technical minute. Learn these phrases, because the first minute is where most of the stress happens.",
        "board": {
          "title": "The first minute",
          "lines": [
            "Vous m’entendez ? · On vous entend bien.",
            "On vous entend mal. · Votre micro est coupé.",
            "Je partage mon écran.",
            "Vous voyez mon écran ?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Pardon, vous pouvez répéter ?",
          "say": "pahr-dohN, voo poo-vay ray-pay-tay",
          "means": "Sorry, can you repeat?"
        }
      },
      {
        "phrase": {
          "text": "Vous m’entendez bien ?",
          "say": "voo mahN-tahN-day byaN",
          "means": "Can you hear me well?"
        }
      },
      {
        "phrase": {
          "text": "Je partage mon écran.",
          "say": "zhuh pahr-tahzh mohN ay-krahN",
          "means": "I’m sharing my screen."
        }
      },
      {
        "say": "If the sound is poor, do not guess. Ask for a repeat or type the question in the chat. In a call, a typed line is a normal way to be sure."
      },
      {
        "say": "Tu or vous in a meeting? Inside one team, tu is common. With a client or someone senior, vous. In a mixed group, follow the most senior person."
      },
      {
        "say": "Time is written the French way: jeudi à 15 h, or jeudi à quinze heures. The 24-hour clock is normal, and you will often see 14 h or 18 h 30."
      },
      {
        "check": {
          "ask": "Five people join the call. Two are clients you do not know. Which form do you use for the whole group?",
          "replies": [
            "Tu, it is a video call",
            "Vous, because it is a group and two are clients",
            "On, to avoid choosing",
            "Tu, then vous"
          ],
          "right": 1,
          "why": "Vous is also the plural, and it is safe with clients. You may switch to tu with one colleague later, if that person offers."
        }
      },
      {
        "say": "Now speaking in turn. A call is easy to talk over, so use a few small signals: ask to speak, wait for the break, and say clearly when you are done.",
        "board": {
          "title": "Speaking in turn",
          "lines": [
            "Je peux dire un mot ?",
            "Pardon, je vous ai coupé la parole.",
            "Voilà, j’ai terminé. Des questions ?",
            "Vous pouvez répéter, s’il vous plaît ?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Je peux dire un mot ?",
          "say": "zhuh puh deer uhN moh",
          "means": "May I say a word?"
        }
      },
      {
        "say": "Your update has two parts: what is done and what comes next. Keep it to two or three sentences, and skip the long preamble.",
        "board": {
          "title": "A short update",
          "lines": [
            "Cette semaine, j’ai terminé le rapport.",
            "La semaine prochaine, je prépare la présentation.",
            "J’ai besoin de vos chiffres d’ici jeudi.",
            "Est-ce que c’est possible ?"
          ]
        }
      },
      {
        "say": "Also useful: Je m’en occupe means I’ll take care of it. Qui s’en occupe ? means who takes care of it. Those two sentences give every action an owner."
      },
      {
        "say": "Keep the meeting kind to everyone. Thank people at the end: Merci à tous, bonne journée ! It is short, and it leaves a good last impression."
      },
      {
        "say": "Notice d’ici jeudi, by Thursday. Pour jeudi means for Thursday. A deadline with a day and the word d’ici is what turns a hope into a plan."
      },
      {
        "check": {
          "ask": "You need the figures by Thursday, 3 p.m. Which request is clearest and polite?",
          "replies": [
            "Envoyez-moi ça vite.",
            "Pourriez-vous m’envoyer les chiffres d’ici jeudi, 15 h ?",
            "J’ai besoin de chiffres.",
            "Les chiffres, c’est quand ?"
          ],
          "right": 1,
          "why": "It names the thing, the deadline with day and hour, and uses the polite pourriez-vous. The others are vague or too abrupt."
        }
      },
      {
        "lab": {
          "title": "The Thursday call",
          "at": 0,
          "intro": "Come to the demonstration table. The call is on the screen: five faces, one muted. Run your part of it.",
          "steps": [
            {
              "do": "Open the call",
              "see": "You join. A colleague in Lyon says: « Bonjour ! On vous entend très mal. » The others nod."
            },
            {
              "do": "Fix the sound",
              "ask": "What do you say?",
              "replies": [
                "Désolé, je vérifie mon micro. Vous m’entendez mieux ?",
                "Ce n’est pas ma faute.",
                "Bonjour à tous, au revoir."
              ],
              "right": 0,
              "why": "You apologize, say what you do, and check again. It is calm and in vous. The others waste the group’s time."
            },
            {
              "do": "Give the update",
              "ask": "Which update is best?",
              "replies": [
                "J’ai terminé le rapport. La semaine prochaine, je prépare la présentation.",
                "Je ne sais pas, c’est compliqué.",
                "Tout va bien, voilà."
              ],
              "right": 0,
              "why": "It says what is done and what is next, in two short sentences. The others say nothing a team could act on."
            },
            {
              "do": "Ask for the deadline",
              "ask": "Which request gets you what you need?",
              "replies": [
                "Pourriez-vous m’envoyer vos chiffres d’ici jeudi ?",
                "Vos chiffres sont en retard.",
                "J’attends."
              ],
              "right": 0,
              "why": "A polite request with a deadline. Saying the figures are late is a reproach, and j’attends names nothing."
            }
          ],
          "record": "Write your two-sentence update in French, and your deadline request.",
          "after": "Sound, update, deadline. You ran the three parts of nearly every real meeting."
        }
      },
      {
        "speak": {
          "text": "Vous m’entendez bien ?",
          "say": "voo mahN-tahN-day byaN",
          "means": "Can you hear me well?"
        }
      },
      {
        "speak": {
          "text": "J’ai terminé le rapport.",
          "say": "zhay tehr-mee-nay luh rah-pohr",
          "means": "I’ve finished the report."
        }
      },
      {
        "speak": {
          "text": "Pourriez-vous envoyer les chiffres d’ici jeudi ?",
          "say": "poo-ryay-voo ahN-vwah-yay lay sheef-ruh dee-see zhuh-dee",
          "means": "Could you send the figures by Thursday?"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I am sharing my screen.",
          "accept": [
            "Je partage mon écran.",
            "Je partage mon écran",
            "Je partage l’écran",
            "Je vais partager mon écran"
          ],
          "hint": "Je partage …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I have finished the report.",
          "accept": [
            "J’ai terminé le rapport.",
            "J’ai fini le rapport",
            "J’ai terminé le rapport",
            "Le rapport est terminé"
          ],
          "hint": "J’ai … le rapport."
        }
      },
      {
        "listen": {
          "text": "Votre micro est coupé, on ne vous entend pas.",
          "ask": "What is the problem?",
          "replies": [
            "Your microphone is off",
            "Your camera is off",
            "Your screen is frozen"
          ],
          "right": 0,
          "why": "Micro is the microphone, and coupé is cut or off. On ne vous entend pas is we cannot hear you. Turn it on, and say pardon."
        }
      },
      {
        "explain": {
          "ask": "Explain how you give a short update and ask for a deadline on a French video call.",
          "look": [
            "fini",
            "prochaine",
            "d’ici"
          ],
          "model": "I say what is done and what comes next in two sentences, then I politely ask for what I need with a day and hour, using d’ici and pourriez-vous."
        }
      },
      {
        "pause": "Des questions ? Tell me about a meeting you will attend, in French or about French speakers, and we will plan it. Hold V to talk, or type it."
      },
      {
        "say": "After the call, write the compte rendu: who was there, what was decided, and who does what by when. Five lines are enough. Send it the same day."
      }
    ],
    "recap": [
      "Start a call with the sound check: vous m’entendez ? On vous entend mal. Je partage mon écran.",
      "With clients or a mixed group, use vous. Move to tu only with someone who offers it.",
      "A short update says what is done and what comes next. Ask for what you need with a day and hour: d’ici jeudi.",
      "A compte rendu has three parts: participants, decisions, and actions with who and when."
    ],
    "words": [
      {
        "term": "une réunion",
        "means": "a meeting",
        "say": "ewn ray-ew-nyohN"
      },
      {
        "term": "un écran",
        "means": "a screen",
        "say": "uhN ay-krahN"
      },
      {
        "term": "un micro",
        "means": "a microphone",
        "say": "uhN mee-kroh"
      },
      {
        "term": "un rapport",
        "means": "a report",
        "say": "uhN rah-pohr"
      },
      {
        "term": "un chiffre",
        "means": "a figure, a number",
        "say": "uhN sheef-ruh"
      },
      {
        "term": "d’ici jeudi",
        "means": "by Thursday",
        "say": "dee-see zhuh-dee"
      },
      {
        "term": "un délai",
        "means": "a deadline, a time limit",
        "say": "uhN day-leh"
      },
      {
        "term": "un compte rendu",
        "means": "a summary, minutes",
        "say": "uhN kohNt rahN-dew"
      },
      {
        "term": "terminer",
        "means": "to finish",
        "say": "tehr-mee-nay"
      }
    ],
    "homework": {
      "deed": "Write a French meeting summary of five lines",
      "how": "1. Watch any 10-minute French video with two or more people talking, such as an interview or a panel. Or hold a short practice call with a friend in French.\n2. Write a compte rendu of five lines: who was there, one decision or main point, and two actions with who and by when.\n3. Use vous or tu consistently, and write dates the French way.\n4. Save the summary to show."
    }
  },
  {
    "id": "fren302-13",
    "title": "Your project: plan a ten-minute French conversation",
    "minutes": 13,
    "goals": [
      "Choose a real conversation partner and a safe way to meet",
      "Decide tu or vous, topics and a few questions in advance",
      "Build a one-page preparation card and ask permission to record"
    ],
    "steps": [
      {
        "say": "Bonjour. For four lessons you carry one project: a real ten-minute conversation in French, recorded, studied and shown. Today is the plan.",
        "board": {
          "title": "FREN 302 · Lesson 13: Plan the project",
          "lines": [
            "The project in four steps",
            "Choosing a partner, safely",
            "The preparation card",
            "Asking to record"
          ]
        }
      },
      {
        "say": "The four steps are plan, do, improve and show. It is how anyone gets better at a skill: try it in real life, look at it, and fix one thing."
      },
      {
        "say": "First, the partner. You need someone who speaks French and will talk with you for ten minutes. Several real options are free or nearly free.",
        "board": {
          "title": "Who can you talk to?",
          "lines": [
            "A language-exchange partner (an app or site)",
            "A conversation table at a library or Alliance Française",
            "Your French teacher or a French-speaking classmate",
            "A French-speaking friend or neighbor"
          ]
        }
      },
      {
        "say": "With any stranger online, stay safe. Use the app’s own voice or video, keep your address, phone and passwords private, and stop if anyone pushes."
      },
      {
        "say": "Some people feel shy about asking a stranger to talk. Remember that language partners are looking for you too. Most are glad to be asked."
      },
      {
        "phrase": {
          "text": "Bonjour, je m’appelle Sam. J’apprends le français.",
          "say": "bohN-zhoor, zhuh mah-pehl sahm. zhah-prahN luh frahN-seh",
          "means": "Hello, I’m Sam. I’m learning French."
        }
      },
      {
        "phrase": {
          "text": "Je voudrais pratiquer mon français.",
          "say": "zhuh voo-dreh prah-tee-kay mohN frahN-seh",
          "means": "I’d like to practice my French."
        }
      },
      {
        "say": "Tu or vous? Decide before you meet, using lesson 5’s three questions. A learner your age: tu. A teacher or much older person: vous, until invited."
      },
      {
        "say": "Put your first message in writing, short and warm. Say who you are, what you are learning, and what you propose: ten minutes on a day and an hour."
      },
      {
        "check": {
          "ask": "You have found a language partner your age, on an app. You have never met. Which form to open with?",
          "replies": [
            "Vous, always",
            "Tu, since you are peers on a language app",
            "On, to avoid choosing",
            "Neither, you start in English"
          ],
          "right": 1,
          "why": "Language-exchange users are peers who expect tu. If you are unsure, ask: On se tutoie ? It is a normal first question, and you know the answer."
        }
      },
      {
        "say": "Next, the preparation card. One page, five parts. You will not read it out, but writing it puts the French in your head before the call.",
        "board": {
          "title": "The preparation card",
          "lines": [
            "1. Tu or vous: my choice",
            "2. Two openers · 3. Five questions to ask",
            "4. Three repair phrases · two idioms to try",
            "5. Topics I can talk about for a minute each"
          ]
        }
      },
      {
        "say": "Choose topics from your real life: your studies, your week, a trip, a film. You can talk longest about what you know. A real topic beats a clever one."
      },
      {
        "say": "Fix the day and time at once, and write down the time zone if you are in different places. A time left vague is a time that does not happen."
      },
      {
        "phrase": {
          "text": "On peut parler dix minutes ?",
          "say": "ohN puh pahr-lay dee mee-new",
          "means": "Can we talk for ten minutes?"
        }
      },
      {
        "say": "Last, permission. You must ask before you record, and say what it is for. Never record anyone in secret. If the answer is no, take notes instead.",
        "board": {
          "title": "Asking to record",
          "lines": [
            "Je peux t’enregistrer ?",
            "C’est juste pour m’entraîner.",
            "Je ne le partage avec personne.",
            "Si c’est non, aucun problème."
          ]
        }
      },
      {
        "phrase": {
          "text": "Je peux t’enregistrer ? C’est juste pour m’entraîner.",
          "say": "zhuh puh tahN-ruh-zhees-tray? seh zhewst poor mahN-treh-nay",
          "means": "May I record you? It’s just for practice."
        }
      },
      {
        "check": {
          "ask": "Your partner says non, she would rather not be recorded. What do you do?",
          "replies": [
            "Record anyway, you will not tell",
            "Say no problem, and take notes after the call",
            "Cancel the whole project",
            "Ask five more times"
          ],
          "right": 1,
          "why": "Her no is final, and you respect it. You can still do the project: record yourself afterwards, summarizing the talk aloud in French."
        }
      },
      {
        "lab": {
          "title": "Build the card",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle has agreed to play your partner. Build your preparation card with her, piece by piece.",
          "steps": [
            {
              "do": "Pick a partner and a form",
              "see": "Maëlle: « Salut ! On se tutoie, bien sûr, on a le même âge. » She waits for your opening line."
            },
            {
              "do": "Open the call",
              "ask": "Which opening fits a peer who offered tu?",
              "replies": [
                "Salut Maëlle ! Ça va ? Merci pour ton temps.",
                "Bonjour Madame, vous allez bien ?",
                "Allô, c’est qui ?"
              ],
              "right": 0,
              "why": "Tu throughout: salut, ça va, ton temps. Madame and vous would be cold after she offered tu, and allô is for answering a phone."
            },
            {
              "do": "Choose a question",
              "ask": "Which question works best for a first conversation?",
              "replies": [
                "Qu’est-ce que tu fais dans la vie ?",
                "Oui ou non ?",
                "Tu parles ?"
              ],
              "right": 0,
              "why": "An open question needs more than yes or no and invites a story. The other two give her little to work with."
            },
            {
              "do": "Ask to record",
              "ask": "Which sentence asks permission well?",
              "replies": [
                "Je peux t’enregistrer ? C’est juste pour m’entraîner.",
                "Je t’enregistre.",
                "Tu es enregistrée."
              ],
              "right": 0,
              "why": "It asks, and says what it is for. The other two announce or declare, with no choice offered to her."
            }
          ],
          "record": "Write your own card: tu or vous, two openers, five questions, three repair phrases, topics.",
          "after": "You have a partner, a form, an opening, questions and permission. The plan is ready."
        }
      },
      {
        "speak": {
          "text": "Salut ! Merci pour ton temps.",
          "say": "sah-lew! mehr-see poor tohN tahN",
          "means": "Hi! Thanks for your time."
        }
      },
      {
        "speak": {
          "text": "Je voudrais pratiquer mon français.",
          "say": "zhuh voo-dreh prah-tee-kay mohN frahN-seh",
          "means": "I’d like to practice my French."
        }
      },
      {
        "speak": {
          "text": "Je peux t’enregistrer ?",
          "say": "zhuh puh tahN-ruh-zhees-tray",
          "means": "May I record you?"
        }
      },
      {
        "translate": {
          "ask": "Write in French (tu): Can I record you? It is just for practice.",
          "accept": [
            "Je peux t’enregistrer ? C’est juste pour m’entraîner.",
            "Je peux t’enregistrer ? C’est juste pour pratiquer.",
            "Je peux t’enregistrer, c’est juste pour m’entraîner",
            "Est-ce que je peux t’enregistrer ? C’est juste pour m’entraîner."
          ],
          "hint": "Je peux t’… ?"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I would like to practice my French.",
          "accept": [
            "Je voudrais pratiquer mon français.",
            "Je voudrais m’entraîner en français",
            "J’aimerais pratiquer mon français",
            "Je voudrais pratiquer le français"
          ],
          "hint": "Je voudrais …"
        }
      },
      {
        "listen": {
          "text": "Oui, avec plaisir. On peut commencer samedi à dix heures ?",
          "ask": "What does she propose?",
          "replies": [
            "Starting Saturday at ten",
            "Starting Sunday at ten",
            "Starting Saturday at two"
          ],
          "right": 0,
          "why": "Avec plaisir is gladly, and samedi à dix heures is Saturday at 10. Always repeat the day and time back: Samedi, dix heures, parfait."
        }
      },
      {
        "note": {
          "prompt": "Write your plan: your partner, tu or vous, the day and time, and the topic you hope to talk about longest.",
          "example": "Maëlle, tu, samedi à 10 h, my studies and a trip."
        }
      },
      {
        "pause": "Des questions ? Tell me who you could really talk to, and we will plan the safest way to do it. Hold V to talk, or type it."
      },
      {
        "say": "Your homework is the plan itself, done in real life. Finish the card, find the partner, fix the time, and ask the recording question in French."
      }
    ],
    "recap": [
      "The project has four steps: plan, do, improve, show. Today is the plan.",
      "Choose a real partner, keep online meetings in the app’s own call, and never share your address, phone or passwords.",
      "A preparation card holds tu or vous, openers, questions, repair phrases, idioms and topics.",
      "Ask permission to record and say why. Never record in secret, and if the answer is no, take notes instead."
    ],
    "words": [
      {
        "term": "un partenaire",
        "means": "a partner",
        "say": "uhN pahr-tuh-nehr"
      },
      {
        "term": "pratiquer",
        "means": "to practice",
        "say": "prah-tee-kay"
      },
      {
        "term": "s’entraîner",
        "means": "to practice, train",
        "say": "sahN-treh-nay"
      },
      {
        "term": "enregistrer",
        "means": "to record",
        "say": "ahN-ruh-zhees-tray"
      },
      {
        "term": "avec plaisir",
        "means": "gladly",
        "say": "ah-vehk pleh-zeer"
      },
      {
        "term": "un sujet",
        "means": "a topic, a subject",
        "say": "uhN sew-zheh"
      },
      {
        "term": "une carte",
        "means": "a card",
        "say": "ewn kahrt"
      },
      {
        "term": "préparer",
        "means": "to prepare",
        "say": "pray-pah-ray"
      },
      {
        "term": "une question",
        "means": "a question",
        "say": "ewn kehs-tyohN"
      },
      {
        "term": "prévoir",
        "means": "to plan ahead",
        "say": "pray-vwahr"
      }
    ],
    "homework": {
      "deed": "Plan your French conversation: partner, time, card and permission",
      "how": "1. Choose a real partner: an exchange partner, a conversation table, a teacher, a classmate or a French-speaking friend. Keep the first call inside the app or on a video call you set up yourself, and share no address, phone or passwords.\n2. Fix a day and a time for a ten-minute talk.\n3. Write your one-page preparation card: tu or vous, two openers, five questions, three repair phrases, two idioms, topics.\n4. Write in French the sentence you will use to ask permission to record, and send it to your partner.",
      "link": "https://www.tandem.net"
    }
  },
  {
    "id": "fren302-14",
    "title": "Your project: hold the conversation",
    "minutes": 14,
    "goals": [
      "Open, steer and close a ten-minute conversation in French",
      "Use repair phrases and follow-ups when you are stuck",
      "Log what happened right after the call"
    ],
    "steps": [
      {
        "say": "Bonjour. Today is the day of the call, or the night before. We practice the three moments: the opening, the middle and the close. Then the quick log.",
        "board": {
          "title": "FREN 302 · Lesson 14: Do the project",
          "lines": [
            "The opening: first 60 seconds",
            "The middle: steer and repair",
            "The close",
            "The log, right after"
          ]
        }
      },
      {
        "say": "Nerves are normal. Everyone who learns a language has frozen at the start. A script for the first minute means you never start from nothing."
      },
      {
        "say": "The opening has four parts, and you can say them nearly without thinking. Greet, check the sound, thank, and ask the first question.",
        "board": {
          "title": "The first minute",
          "lines": [
            "1. Salut ! Ça va ? Tu m’entends bien ?",
            "2. Merci pour ton temps.",
            "3. Je peux t’enregistrer ? (if agreed)",
            "4. Alors, parle-moi de ta semaine !"
          ]
        }
      },
      {
        "say": "Say the greeting out loud once or twice before the call. Your mouth should know the first sentence by itself, even if your head is nervous."
      },
      {
        "phrase": {
          "text": "Salut ! Tu m’entends bien ?",
          "say": "sah-lew! tew mahN-tahN byaN",
          "means": "Hi! Can you hear me well?"
        }
      },
      {
        "phrase": {
          "text": "Parle-moi de ta semaine.",
          "say": "pahrl-mwah duh tah suh-mehn",
          "means": "Tell me about your week."
        }
      },
      {
        "say": "In the middle, you have three jobs: ask, react and add. Ask an open question, react to the answer with a short word, and add one thing about yourself.",
        "board": {
          "title": "The middle",
          "lines": [
            "Ask: Pourquoi ? Comment ? Qu’est-ce que… ?",
            "React: Ah bon ? C’est vrai ? Super !",
            "Add: Moi aussi, j’ai… · Moi, je…",
            "Keep each turn to 2 or 3 sentences"
          ]
        }
      },
      {
        "say": "A good middle also has a little silence in it. A pause of two seconds is not a failure. Take a breath, and let the other person fill it or help you."
      },
      {
        "say": "If you get stuck, do not freeze. Use a repair phrase, and use it early. Asking for help is part of the skill, and people enjoy helping."
      },
      {
        "check": {
          "ask": "You do not know the French word for lawyer. What is the best move?",
          "replies": [
            "Stop talking",
            "Switch to English for the rest of the call",
            "Say: c’est la personne qui défend les gens au tribunal, ça se dit comment ?",
            "Say: je ne sais pas, and wait"
          ],
          "right": 2,
          "why": "You explain around the word and ask for it. Your partner gives you avocat, and you have learned it for good. That is what repair phrases are for."
        }
      },
      {
        "phrase": {
          "text": "Comment ça se dit en français ?",
          "say": "koh-mahN sah suh dee tahN frahN-seh",
          "means": "How do you say that in French?"
        }
      },
      {
        "phrase": {
          "text": "Je peux reformuler ?",
          "say": "zhuh puh ruh-fohr-mew-lay",
          "means": "May I rephrase?"
        }
      },
      {
        "say": "If she corrects you, say merci, repeat the right form once, and go on. That is a gift, not an insult, and repeating it helps it stick."
      },
      {
        "say": "Do not translate word for word in your head. Say the simplest thing you know. A short correct sentence is better than a long wrong one."
      },
      {
        "say": "At the close, thank her and name something you liked. Then propose a next time, which turns one call into a habit.",
        "board": {
          "title": "The close",
          "lines": [
            "Merci, c’était super !",
            "J’ai bien aimé parler de…",
            "On se reparle la semaine prochaine ?",
            "Bonne soirée ! · À bientôt !"
          ]
        }
      },
      {
        "say": "Jot down any new word you hear while she talks, on paper beside you. Three or four words in a call become part of next week’s French."
      },
      {
        "check": {
          "ask": "The call ends. Which close is warm and ends with a plan?",
          "replies": [
            "Bon, ciao.",
            "Merci, c’était vraiment sympa ! On se reparle la semaine prochaine ?",
            "C’est fini ?",
            "Au revoir, merci pour rien."
          ],
          "right": 1,
          "why": "A thank-you, a compliment and a proposal. Ciao is abrupt, and the last two are odd or rude."
        }
      },
      {
        "lab": {
          "title": "Rehearse the call",
          "at": 2,
          "intro": "Come to the dinner table. Maëlle will run your first minute and your close with you. Take it one move at a time.",
          "steps": [
            {
              "do": "Start the call",
              "see": "Maëlle smiles: « Allô ? Salut ! Tu m’entends ? Alors, on y va ? »"
            },
            {
              "do": "Greet and open",
              "ask": "Which opening do you say?",
              "replies": [
                "Salut Maëlle ! Oui, je t’entends bien. Alors, parle-moi de ta semaine.",
                "Bonjour Madame, comment allez-vous ?",
                "Oui. Non. Je ne sais pas."
              ],
              "right": 0,
              "why": "Tu, a sound check and an open question. Madame would break the tu she offered, and the last reply ends the call before it begins."
            },
            {
              "do": "Get stuck",
              "see": "She says a long sentence with « un truc pour couper le fromage » and waits."
            },
            {
              "do": "Repair",
              "ask": "You did not follow her. What do you say?",
              "replies": [
                "Pardon, tu peux parler plus lentement ?",
                "Oui, oui, je comprends.",
                "Je ne parle pas français."
              ],
              "right": 0,
              "why": "A clear request with tu, early. Saying oui when you did not follow hides the problem, and the last line is false and ends the call."
            },
            {
              "do": "Close",
              "ask": "Which close does the job?",
              "replies": [
                "Merci, c’était super ! On se reparle bientôt ?",
                "Voilà.",
                "Je dois partir."
              ],
              "right": 0,
              "why": "Thanks, a compliment and a next time. Voilà and je dois partir end the call coldly and give no reason to meet again."
            }
          ],
          "record": "Write the three sentences you will say as your opening, your repair and your close.",
          "after": "You can open, repair and close. The middle is just asking, reacting and adding, for ten minutes."
        }
      },
      {
        "speak": {
          "text": "Salut ! Je t’entends bien.",
          "say": "sah-lew! zhuh tahN-tahN byaN",
          "means": "Hi! I can hear you well."
        }
      },
      {
        "speak": {
          "text": "Tu peux parler plus lentement ?",
          "say": "tew puh pahr-lay plew lahNt-mahN",
          "means": "Can you speak more slowly?"
        }
      },
      {
        "speak": {
          "text": "On se reparle la semaine prochaine ?",
          "say": "ohN suh ruh-pahrl lah suh-mehn proh-shehn",
          "means": "Shall we talk again next week?"
        }
      },
      {
        "translate": {
          "ask": "Write in French (tu): How do you say that in French?",
          "accept": [
            "Comment ça se dit en français ?",
            "Comment ça se dit en français",
            "Comment dit-on ça en français ?",
            "Comment tu dis ça en français ?"
          ],
          "hint": "Comment ça se …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: It was great! Shall we talk again next week?",
          "accept": [
            "C’était super ! On se reparle la semaine prochaine ?",
            "C’était génial ! On se reparle la semaine prochaine ?",
            "C’était super, on se reparle la semaine prochaine",
            "C’était super ! On se parle la semaine prochaine ?"
          ],
          "hint": "C’était super ! On se …"
        }
      },
      {
        "listen": {
          "text": "Bah, j’ai pas trop compris, tu peux reformuler ?",
          "ask": "What is she asking?",
          "replies": [
            "For you to rephrase",
            "For you to stop",
            "For you to speak English"
          ],
          "right": 0,
          "why": "Reformuler is to say it another way. She did not quite follow, and asks for a different wording. Try simpler words and a shorter sentence."
        }
      },
      {
        "explain": {
          "ask": "Explain how you open, steer and close a ten-minute conversation in French, and what you do when stuck.",
          "look": [
            "ask",
            "react",
            "repair"
          ],
          "model": "I greet and check the sound, ask open questions, react, add a bit about me, and use a repair phrase early when stuck. I close with thanks and a next time."
        }
      },
      {
        "pause": "Des questions ? Tell me what scares you most about the call, and we will make a plan for it. Hold V to talk, or type it."
      },
      {
        "say": "Right after the call, write the log: date, who, length, one success, one place you got stuck, three new words. Five minutes, while it is fresh."
      }
    ],
    "recap": [
      "Open with greet, sound check, thanks and a first question. Never start from nothing.",
      "In the middle: ask an open question, react, and add one thing about you. Keep turns to two or three sentences.",
      "When stuck, use a repair phrase early: comment ça se dit ? je peux reformuler ? plus lentement.",
      "Close with thanks, a compliment and a next time. Then log the call in five minutes while it is fresh."
    ],
    "words": [
      {
        "term": "reformuler",
        "means": "to rephrase",
        "say": "ruh-fohr-mew-lay"
      },
      {
        "term": "un avocat",
        "means": "a lawyer",
        "say": "uhN nah-voh-kah"
      },
      {
        "term": "un tribunal",
        "means": "a court",
        "say": "uhN tree-bew-nahl"
      },
      {
        "term": "sympa",
        "means": "nice, friendly (familiar)",
        "say": "saN-pah"
      },
      {
        "term": "génial",
        "means": "great, brilliant",
        "say": "zhay-nyahl"
      },
      {
        "term": "lentement",
        "means": "slowly",
        "say": "lahNt-mahN"
      },
      {
        "term": "un journal",
        "means": "a log, a diary",
        "say": "uhN zhoor-nahl"
      },
      {
        "term": "prochain(e)",
        "means": "next",
        "say": "proh-shaN"
      },
      {
        "term": "se reparler",
        "means": "to talk again",
        "say": "suh ruh-pahr-lay"
      },
      {
        "term": "un mot",
        "means": "a word",
        "say": "uhN moh"
      }
    ],
    "homework": {
      "deed": "Hold a ten-minute French conversation, record it, and log it",
      "how": "1. At the time you set, hold your conversation with your partner, using your preparation card. Keep it in the app’s own call, share no personal details, and ask permission before you record.\n2. Aim for ten minutes. If it is shorter, that is fine. Use your repair phrases when stuck.\n3. Right afterwards, write your log: date, who, length, one success, one place you were stuck, three new words.\n4. Save the recording and the log in a folder named for the project.",
      "link": "https://www.hellotalk.com"
    }
  },
  {
    "id": "fren302-15",
    "title": "Your project: listen back, find three gaps, redo",
    "minutes": 14,
    "goals": [
      "Review a recording by transcribing two minutes and tallying what happened",
      "Pick three gaps and fix each with a short plan",
      "Redo part of the conversation and compare the two"
    ],
    "steps": [
      {
        "say": "Bonjour. This lesson turns a call into progress. You listen to yourself, find three things to fix, and try again. It sounds hard, but it is simple.",
        "board": {
          "title": "FREN 302 · Lesson 15: Improve the project",
          "lines": [
            "Listen once for the gist",
            "Transcribe two minutes and tally",
            "Choose three gaps",
            "Redo it and compare"
          ]
        }
      },
      {
        "say": "Most people never listen to their own recording, because it is uncomfortable. That is exactly why those who do improve faster than those who do not."
      },
      {
        "say": "Do not judge yourself. Measure. A judgment says, I was bad. A measurement says, I stalled four times, on missing words. Only the second helps.",
        "board": {
          "title": "Measure, do not judge",
          "lines": [
            "Listen once all the way through, for the gist",
            "Then pick two minutes and write them out",
            "Tally: slips · stalls · dead ends · fillers",
            "Then choose three, no more"
          ]
        }
      },
      {
        "say": "Start with the right attitude. Your partner already heard your French and did not mind. The one who will judge it most is you, so judge it fairly."
      },
      {
        "phrase": {
          "text": "J’ai fait une erreur.",
          "say": "zhay feh ewn eh-ruhr",
          "means": "I made a mistake."
        }
      },
      {
        "phrase": {
          "text": "Je me corrige : je voulais dire…",
          "say": "zhuh muh koh-reezh: zhuh voo-leh deer",
          "means": "Let me correct myself: I meant…"
        }
      },
      {
        "say": "Here is the tally sheet. In your two transcribed minutes, count each kind of event. Four columns, one tick each time.",
        "board": {
          "title": "The tally sheet",
          "lines": [
            "Slips: tu and vous mixed, wrong word",
            "Stalls: a long silence while I looked for a word",
            "Dead ends: one-word answers with no question back",
            "Fillers: too many bah, du coup, quoi"
          ]
        }
      },
      {
        "say": "Write the transcript by hand or in a note. It takes longer than you expect, maybe twenty minutes, and that slowness is the point: you really hear it."
      },
      {
        "check": {
          "ask": "In your transcript, you find you answered five questions with only « oui » or « non ». What kind of event is it?",
          "replies": [
            "A slip",
            "A filler",
            "A dead end",
            "A pronunciation problem"
          ],
          "right": 2,
          "why": "A dead end is an answer that gives the other person nothing to continue with. The fix from lesson 8 is one reason and one question back."
        }
      },
      {
        "say": "A slip is a wrong form, like tu with votre. A stall is a silence. A dead end is a short answer. Too many bah are fillers. Each has a fix you know."
      },
      {
        "phrase": {
          "text": "Je ne suis pas sûr de ce mot.",
          "say": "zhuh nuh swee pah sewr duh suh moh",
          "means": "I’m not sure about this word."
        }
      },
      {
        "say": "Look up each word you were unsure of, and write it on your card in a sentence. A word used in a sentence you wrote yourself is a word you keep."
      },
      {
        "say": "Now choose three gaps. Not ten, which is overwhelming, and not one, which wastes the data. For each gap write one sentence: what I will do next time.",
        "board": {
          "title": "Three gaps, three fixes",
          "lines": [
            "Gap: stalls on food words → learn 10 food words",
            "Gap: one-word answers → add a reason and et toi ?",
            "Gap: I mixed tu and votre → reread the pairs",
            "Write each as: Next time, I will…"
          ]
        }
      },
      {
        "phrase": {
          "text": "Je n’ai pas trouvé le mot.",
          "say": "zhuh nay pah troo-vay luh moh",
          "means": "I could not find the word."
        }
      },
      {
        "say": "Make each fix small and testable: ten food words, one repair phrase said aloud five times. Small, specific and a little fun works best."
      },
      {
        "check": {
          "ask": "Which gap statement is a good, usable fix?",
          "replies": [
            "I need to be better at French",
            "Next time, when I stall, I will say: comment ça se dit ?",
            "My accent is bad",
            "I will never talk again"
          ],
          "right": 1,
          "why": "It names a moment, a tool and an action. Be better and my accent is bad are not actions, and the last one is a decision to quit."
        }
      },
      {
        "say": "Practice on a sample first. A transcript that is not yours is easier to read coolly, and the skill carries straight over to your own."
      },
      {
        "lab": {
          "title": "Read a transcript",
          "at": 0,
          "intro": "Come to the demonstration table. A two-minute transcript is on the card. Find what happened, as if it were your own.",
          "steps": [
            {
              "do": "Read the card",
              "see": "Partner: « Tu fais quoi dans la vie ? » You: « Euh… étudiant. » P: « Et tu étudies quoi ? » You: « Euh… le business. » P: « Ça te plaît ? » You: « Oui. »"
            },
            {
              "do": "Name the pattern",
              "ask": "What is the main pattern in these turns?",
              "replies": [
                "Dead ends: very short answers, no question back",
                "Slips: tu mixed with vous",
                "Too many fillers"
              ],
              "right": 0,
              "why": "Étudiant, le business and oui are one- or two-word answers, and none returns a question. The fix is a reason and et toi ?"
            },
            {
              "do": "Rewrite one turn",
              "ask": "Which rewrite fixes the last one?",
              "replies": [
                "Oui, beaucoup, parce que j’aime les projets en équipe. Et toi ?",
                "Oui, oui.",
                "Je ne sais pas."
              ],
              "right": 0,
              "why": "It answers, gives a reason, and returns the ball. Oui, oui and je ne sais pas leave her at the same dead end."
            },
            {
              "do": "Choose the first gap",
              "ask": "You can fix only one gap this week. Which?",
              "replies": [
                "The pattern that appears most often",
                "The one that sounds worst",
                "All of them"
              ],
              "right": 0,
              "why": "Fix what happens most. A repeated gap costs you the most, and fixing it shows in the next call right away."
            }
          ],
          "record": "Write the three gaps from your own recording, each as a sentence: Next time, I will…",
          "after": "You measured, named the pattern and made one fix. Do the same with your own recording."
        }
      },
      {
        "speak": {
          "text": "Je me corrige : je voulais dire…",
          "say": "zhuh muh koh-reezh: zhuh voo-leh deer",
          "means": "Let me correct myself: I meant…"
        }
      },
      {
        "speak": {
          "text": "Je n’ai pas trouvé le mot.",
          "say": "zhuh nay pah troo-vay luh moh",
          "means": "I could not find the word."
        }
      },
      {
        "speak": {
          "text": "La prochaine fois, je vais mieux me préparer.",
          "say": "lah proh-shehn fwah, zhuh veh myuh muh pray-pah-ray",
          "means": "Next time, I’ll prepare myself better."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Next time, I will ask more questions.",
          "accept": [
            "La prochaine fois, je vais poser plus de questions.",
            "La prochaine fois, je poserai plus de questions.",
            "La prochaine fois, je pose plus de questions",
            "La prochaine fois, je vais poser davantage de questions"
          ],
          "hint": "La prochaine fois, …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I could not find the word.",
          "accept": [
            "Je n’ai pas trouvé le mot.",
            "Je n’ai pas su trouver le mot",
            "Je ne trouvais pas le mot",
            "Je n’arrivais pas à trouver le mot"
          ],
          "hint": "Je n’ai pas …"
        }
      },
      {
        "listen": {
          "text": "Là, tu as fait une petite erreur, mais c’est très bien.",
          "ask": "What is the speaker doing?",
          "replies": [
            "Pointing out a small mistake kindly",
            "Refusing to continue",
            "Asking for the price"
          ],
          "right": 0,
          "why": "Une petite erreur is a small mistake, and très bien is very good. Native speakers usually correct gently, because they want you to go on."
        }
      },
      {
        "explain": {
          "ask": "Explain how you review a recording of yourself and decide what to fix.",
          "look": [
            "tally",
            "three",
            "next time"
          ],
          "model": "I listen once, transcribe two minutes, tally slips, stalls, dead ends and fillers, pick three gaps and write each fix as a sentence beginning next time, I will."
        }
      },
      {
        "pause": "Des questions ? Tell me what you found in your recording, and we will choose the three gaps together. Hold V to talk, or type it."
      },
      {
        "say": "Then redo it. Hold a short second talk, three to five minutes, and tally the same four things. If a number fell, you have proof you improved."
      }
    ],
    "recap": [
      "Measure, do not judge: listen once, transcribe two minutes, and tally slips, stalls, dead ends and fillers.",
      "Choose three gaps, no more, and write each as a usable sentence: next time, I will…",
      "Fix what happens most often first, using tools you already know: repair phrases, a reason and et toi ?",
      "Redo part of the talk and tally again. A number that fell is proof of progress."
    ],
    "words": [
      {
        "term": "une erreur",
        "means": "a mistake",
        "say": "ewn eh-ruhr"
      },
      {
        "term": "se corriger",
        "means": "to correct oneself",
        "say": "suh koh-ree-zhay"
      },
      {
        "term": "je voulais dire",
        "means": "I meant to say",
        "say": "zhuh voo-leh deer"
      },
      {
        "term": "la prochaine fois",
        "means": "next time",
        "say": "lah proh-shehn fwah"
      },
      {
        "term": "un progrès",
        "means": "progress",
        "say": "uhN proh-greh"
      },
      {
        "term": "écouter",
        "means": "to listen",
        "say": "ay-koo-tay"
      },
      {
        "term": "une transcription",
        "means": "a transcript",
        "say": "ewn trahN-skreep-syohN"
      },
      {
        "term": "mieux",
        "means": "better",
        "say": "myuh"
      },
      {
        "term": "un point faible",
        "means": "a weak point",
        "say": "uhN pwaN fehbl"
      },
      {
        "term": "refaire",
        "means": "to redo",
        "say": "ruh-fehr"
      }
    ],
    "homework": {
      "deed": "Listen back, transcribe two minutes, tally, and pick three gaps",
      "how": "1. Listen to your recording once, all the way through, without stopping.\n2. Choose two minutes from the middle and write out what was said, in French as best you can.\n3. Tally four things in those two minutes: slips, stalls, dead ends and fillers.\n4. Write three gaps as sentences beginning La prochaine fois, je… If you can, hold a three-minute second talk and tally again. Keep the transcript and the tallies."
    }
  },
  {
    "id": "fren302-16",
    "title": "Your project: finish it and show it",
    "minutes": 13,
    "goals": [
      "Assemble a one-page Conversation File from your project",
      "Describe your French honestly on a résumé and in an interview",
      "Choose what to learn next"
    ],
    "steps": [
      {
        "say": "Bonjour. This is the last lesson of this class. You have a recording, a transcript, a tally and three fixes. Now show them.",
        "board": {
          "title": "FREN 302 · Lesson 16: Show the project",
          "lines": [
            "The Conversation File",
            "One résumé line, honestly",
            "Saying it in an interview",
            "What to learn next"
          ]
        }
      },
      {
        "say": "Showing the work matters. A line on a résumé says what you claim. A file proves what you did, and an employer or a teacher trusts proof more."
      },
      {
        "say": "The Conversation File is one page. Five parts, short and clear. Put it in a document or a folder that you can send to someone in one click.",
        "board": {
          "title": "The Conversation File",
          "lines": [
            "1. A short French summary of the talk",
            "2. A two-line transcript excerpt (first names only)",
            "3. Before and after: one sentence you improved",
            "4. Three gaps and what you did",
            "5. The tally numbers, before and after"
          ]
        }
      },
      {
        "say": "Protect your partner’s privacy. Use first names only, ask before sharing their voice or words, and never post a recording publicly."
      },
      {
        "say": "If you share the file with a teacher or an employer, put it in a clean document with your name and the date. A tidy page shows care."
      },
      {
        "phrase": {
          "text": "Voici mon projet de conversation.",
          "say": "vwah-see mohN proh-zheh duh kohN-vehr-sah-syohN",
          "means": "Here is my conversation project."
        }
      },
      {
        "phrase": {
          "text": "J’ai tenu une conversation de dix minutes.",
          "say": "zhay tuh-new ewn kohN-vehr-sah-syohN duh dee mee-new",
          "means": "I held a ten-minute conversation."
        }
      },
      {
        "say": "Now the résumé line. Be honest about your level. A line you cannot defend in an interview does more harm than none. Say what you did.",
        "board": {
          "title": "A résumé line, honestly",
          "lines": [
            "French: conversational (self-assessed, about B1)",
            "Held a recorded 10-minute conversation, reviewed it",
            "CEFR levels: A1 A2 B1 B2 C1 C2",
            "Never write fluent or native without proof"
          ]
        }
      },
      {
        "say": "B1 and B2 come from the European framework that language exams use. To prove a level, take an official exam, such as the DELF."
      },
      {
        "check": {
          "ask": "You have held a ten-minute conversation, but have taken no exam. Which résumé line is honest and strong?",
          "replies": [
            "Fluent in French",
            "Conversational French, self-assessed, with a recorded conversation to show",
            "DELF B2 certified",
            "Native-level French"
          ],
          "right": 1,
          "why": "It states your level modestly, says it is self-assessed, and points to proof. The other three claim more than you can show."
        }
      },
      {
        "say": "Next, the interview. A manager may ask, in French: Parlez-moi de votre expérience en français. Prepare three short sentences.",
        "board": {
          "title": "In an interview",
          "lines": [
            "J’apprends le français depuis…",
            "J’ai tenu une conversation de dix minutes.",
            "Je me suis amélioré en… Je veux continuer.",
            "Short, true, and ending with a goal"
          ]
        }
      },
      {
        "phrase": {
          "text": "Je veux continuer à progresser.",
          "say": "zhuh vuh kohN-tee-new-ay ah proh-greh-say",
          "means": "I want to keep improving."
        }
      },
      {
        "say": "Practice the answer aloud three times, ideally recorded. The first sounds stiff, the third sounds like you, and that is the one you will give."
      },
      {
        "phrase": {
          "text": "J’apprends le français depuis un an.",
          "say": "zhah-prahN luh frahN-seh deh-pwee uhN nahN",
          "means": "I’ve been learning French for a year."
        }
      },
      {
        "say": "Two sentences are better than ten. Say what you did, what you learned, and what you will do next. Then stop, smile and let the other person speak."
      },
      {
        "say": "If the interviewer speaks too fast, say, Pardon, pourriez-vous répéter plus lentement ? It shows the skill you practiced, not a weakness."
      },
      {
        "check": {
          "ask": "In an interview, you are asked about your French in French. What is the best approach?",
          "replies": [
            "Refuse, and answer in English",
            "Say three short true sentences and a goal, then stop",
            "Invent a long story to impress",
            "Say you are fluent"
          ],
          "right": 1,
          "why": "Short, true and ending in a goal is credible. Inventing or claiming fluency is a risk, because the next question may test it."
        }
      },
      {
        "lab": {
          "title": "Choose the line",
          "at": 1,
          "intro": "Come to the bookstall. Monsieur Lucien has a pile of résumés. Help him pick the honest line for each, one at a time.",
          "steps": [
            {
              "do": "Read the first résumé",
              "see": "Résumé 1: « French: fluent. » The candidate has taken a year of classes and has never spoken with a native speaker."
            },
            {
              "do": "Judge it",
              "ask": "What is wrong with this line?",
              "replies": [
                "It claims fluency, and nothing shows it",
                "It is too short",
                "It is in the wrong order"
              ],
              "right": 0,
              "why": "Fluent is a strong claim, and an interviewer may test it in French on the spot. A modest honest line with proof is safer."
            },
            {
              "do": "Read the second résumé",
              "see": "Résumé 2: « French: conversational (self-assessed, B1). Recorded and reviewed a 10-minute talk with a French speaker. »"
            },
            {
              "do": "Judge it",
              "ask": "Why is this line strong?",
              "replies": [
                "It is modest, says self-assessed, and names real proof",
                "It lists every French word known",
                "It says nothing about level"
              ],
              "right": 0,
              "why": "It names a level with a caveat and gives a real project. An employer can ask about it, and you will be able to talk about it."
            },
            {
              "do": "Next step",
              "ask": "Which is the best next learning step after this class?",
              "replies": [
                "Prepare for an official exam such as the DELF B1",
                "Stop, since you are done",
                "Memorize a dictionary"
              ],
              "right": 0,
              "why": "An exam gives an official level that you can write without a caveat. Stopping loses what you built, and a dictionary is not practice."
            }
          ],
          "record": "Write your own résumé line and three interview sentences in French.",
          "after": "You compared the claims and picked the honest one. That is what makes a résumé line last."
        }
      },
      {
        "speak": {
          "text": "J’apprends le français depuis un an.",
          "say": "zhah-prahN luh frahN-seh deh-pwee uhN nahN",
          "means": "I’ve been learning French for a year."
        }
      },
      {
        "speak": {
          "text": "J’ai tenu une conversation de dix minutes.",
          "say": "zhay tuh-new ewn kohN-vehr-sah-syohN duh dee mee-new",
          "means": "I held a ten-minute conversation."
        }
      },
      {
        "speak": {
          "text": "Je veux continuer à progresser.",
          "say": "zhuh vuh kohN-tee-new-ay ah proh-greh-say",
          "means": "I want to keep improving."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I have been learning French for a year.",
          "accept": [
            "J’apprends le français depuis un an.",
            "J’apprends le français depuis un an",
            "Ça fait un an que j’apprends le français.",
            "J’étudie le français depuis un an"
          ],
          "hint": "J’apprends … depuis …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I want to keep improving.",
          "accept": [
            "Je veux continuer à progresser.",
            "Je veux continuer à m’améliorer",
            "Je veux continuer de progresser",
            "Je souhaite continuer à progresser"
          ],
          "hint": "Je veux continuer …"
        }
      },
      {
        "listen": {
          "text": "Parlez-moi de votre expérience en français.",
          "ask": "What is the interviewer asking?",
          "replies": [
            "About your experience with French",
            "About your salary",
            "About your hobbies in general"
          ],
          "right": 0,
          "why": "Expérience en français is experience with French. It is an open request, so answer with three short true sentences, not a long speech."
        }
      },
      {
        "note": {
          "prompt": "Write your Conversation File’s five parts as a list, and the one résumé line you will use.",
          "example": "Summary, excerpt, before/after, three gaps, tally; French: conversational, self-assessed B1."
        }
      },
      {
        "pause": "Des questions ? Ask about your project, an exam, or what to study next, and we will plan it. Hold V to talk, or type it."
      },
      {
        "say": "What next? Prepare for the DELF at your level, watch French films, read Le Petit Prince, join an Alliance Française table, or study abroad."
      }
    ],
    "recap": [
      "A Conversation File of one page, with summary, excerpt, before and after, three gaps and tallies, turns practice into proof.",
      "Describe your French honestly: conversational, self-assessed, with the project to show. Never claim fluent or native without proof.",
      "In an interview give three short true sentences and a goal, then stop and listen.",
      "Next steps: an official exam such as the DELF, French films, reading, a conversation table, or study abroad."
    ],
    "words": [
      {
        "term": "un projet",
        "means": "a project",
        "say": "uhN proh-zheh"
      },
      {
        "term": "une expérience",
        "means": "an experience",
        "say": "ewn ehk-spay-ryahNs"
      },
      {
        "term": "progresser",
        "means": "to make progress",
        "say": "proh-greh-say"
      },
      {
        "term": "s’améliorer",
        "means": "to improve",
        "say": "sah-may-lyoh-ray"
      },
      {
        "term": "le niveau",
        "means": "the level",
        "say": "luh nee-voh"
      },
      {
        "term": "un résumé",
        "means": "a résumé",
        "say": "uhN ray-zew-may"
      },
      {
        "term": "un entretien",
        "means": "an interview (job)",
        "say": "uhN nahN-truh-tyaN"
      },
      {
        "term": "depuis",
        "means": "since, for",
        "say": "duh-pwee"
      },
      {
        "term": "tenir",
        "means": "to hold, keep",
        "say": "tuh-neer"
      },
      {
        "term": "un diplôme",
        "means": "a diploma",
        "say": "uhN dee-plohm"
      }
    ],
    "homework": {
      "deed": "Finish your Conversation File and your résumé line",
      "how": "1. In one document, write the five parts: a short French summary of your talk (5 sentences), a two-line excerpt (first names only), one before-and-after sentence, your three gaps and what you did, and your tally numbers.\n2. Write your honest résumé line, and three sentences you could say in a French interview.\n3. Ask your partner’s permission before sharing anything with their words or voice.\n4. Save the file where you can send it in one click.",
      "link": "https://www.france-education-international.fr"
    }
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
  {
    "ask": "A colleague who offered tu gets your message: « Tu peux m’envoyer votre rapport ? » Which version fixes it?",
    "replies": [
      "Vous peux m’envoyer votre rapport ?",
      "Tu peux m’envoyer ton rapport ?",
      "Tu peux m’envoyer vos rapports ?",
      "Peux-tu m’envoyer le votre rapport ?"
    ],
    "right": 1,
    "why": "Tu goes with ton, so ton rapport. Mixing tu peux with votre makes the listener wonder which person you mean. Keep every you word in one family."
  },
  {
    "ask": "A friend says fast: « J’sais pas, y a pas de place. » What is the careful written version?",
    "replies": [
      "Je sais pas, il a pas de place.",
      "Je ne sais, il y a pas de place.",
      "Je ne sais pas, il y a pas de place.",
      "Je ne sais pas, il n’y a pas de place."
    ],
    "right": 3,
    "why": "Both negatives get their ne back: je ne sais pas, and il n’y a pas de place. Y a is il y a squeezed, so it needs n’y in the negative."
  },
  {
    "ask": "An old friend you have not seen for three years says: « Ça fait un bail ! » What does she mean?",
    "replies": [
      "It has been ages since we last met",
      "It is a good deal",
      "The rent is due",
      "This is a nice place"
    ],
    "right": 0,
    "why": "Ça fait un bail is an idiom: it has been ages. Bail also means a lease, but the situation, old friends meeting, shows which meaning fits."
  },
  {
    "ask": "Your friend says: « Je suis allée au Maroc cet été. » Which reply keeps the conversation going best?",
    "replies": [
      "Oui.",
      "Bon.",
      "Ah bon ? Tu as visité quelles villes ?",
      "Moi, je n’aime pas voyager."
    ],
    "right": 2,
    "why": "A short reaction plus a follow-up question hands the ball back to her. A bare oui or bon is a dead end, and talking only about yourself changes the subject."
  },
  {
    "ask": "On the phone you cannot catch a customer’s name. What do you say?",
    "replies": [
      "Quoi ?",
      "Vous pouvez épeler votre nom, s’il vous plaît ?",
      "Je ne comprends pas.",
      "Rappelez plus tard."
    ],
    "right": 1,
    "why": "Ask for the spelling politely, in vous, then read it back. Quoi is blunt, je ne comprends pas gives nothing to fix, and sending her away loses the customer."
  },
  {
    "ask": "A hotel guest says her shower is broken. Which reply follows the right steps?",
    "replies": [
      "Check that she has paid, then apologize",
      "Explain why it is not your fault, then offer to fix it",
      "Propose a fix, then blame the plumber",
      "Apologize, propose a real fix, and tell the manager"
    ],
    "right": 3,
    "why": "The order is apologize, propose, escalate. Excuses and blame make a guest feel worse, and checking payment first is the wrong priority."
  },
  {
    "ask": "On a video call you need figures from the partner team. Which request is clearest and polite?",
    "replies": [
      "Pourriez-vous m’envoyer les chiffres d’ici jeudi, 15 h ?",
      "Envoyez les chiffres.",
      "J’attends vos chiffres depuis toujours.",
      "Les chiffres, vite !"
    ],
    "right": 0,
    "why": "It names the thing and the deadline, with day and hour, in the polite conditional and vous. The others are vague, abrupt or a reproach."
  },
  {
    "ask": "Before you record a conversation with a language partner, what must you do?",
    "replies": [
      "Nothing, it is for your own use",
      "Record in secret to keep it natural",
      "Ask permission and say what it is for",
      "Post it online to get feedback"
    ],
    "right": 2,
    "why": "Always ask first and say why. If the answer is no, you take notes instead. Recording in secret or posting it publicly breaks the person’s trust."
  },
  {
    "ask": "You have a recording of your ten-minute conversation. What is the most useful first step in reviewing it?",
    "replies": [
      "Count every mistake and feel bad",
      "Listen once, then transcribe two minutes and tally slips, stalls and dead ends",
      "Delete it if it sounds bad",
      "Listen only for the words you got right"
    ],
    "right": 1,
    "why": "Measure, do not judge. A transcript and a tally show the pattern, and then you can choose three gaps to fix. Feeling bad fixes nothing."
  },
  {
    "ask": "You can hold a ten-minute conversation but have taken no exam. Which résumé line is honest?",
    "replies": [
      "Conversational French (self-assessed), with a recorded conversation to show",
      "Fluent in French",
      "DELF B2 certified",
      "Native-level French"
    ],
    "right": 0,
    "why": "It states your level modestly and points to real proof. Fluent and native are claims you cannot show, and DELF B2 is only true if you passed that exam."
  },
];

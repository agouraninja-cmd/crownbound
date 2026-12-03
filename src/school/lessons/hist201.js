// HIST 201 — Ancient Greece & Rome. Professor Amara Ejiofor, the Map Room (the
// Atheneum). The Greek city-states and the polis; Athens, Sparta and the great
// wars to the Peloponnesian War; Rome from republic to empire; and daily life,
// law and the fall of the western empire. Its stations: 0 the demonstration
// table (Dara’s cards and finds), 1 the great globe, 2 the timeline wall. The
// medieval heirs of Rome are HIST 202; the earliest cities and the empires in
// outline are HIST 101. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  {
    id: 'hist201-1',
    title: 'Greek city-states and the idea of the polis',
    minutes: 13,
    goals: [
      'Explain how Greece’s land and sea shaped its many small states',
      'Define the polis and say who was and was not a citizen',
      'Name what the Greek states shared despite being separate',
    ],
    steps: [
      {
        say: 'Welcome to Ancient Greece and Rome. We begin with a puzzle: why was Greece never one country, but hundreds of tiny ones?',
        board: {
          title: 'HIST 201 · Lesson 1: The polis',
          lines: [
            'Greece: mountains, islands and a long coastline',
            'Hundreds of small independent states, each a polis',
            'A polis: a city, its land and its citizens',
            'Many states, one shared Greek culture',
          ],
        },
      },
      {
        say: 'Look at the shape of the land. Mountains cut the mainland into small valleys, and the sea reaches almost everywhere.',
        board: {
          title: 'The land behind the city-states',
          lines: [
            'Mountains divide the mainland into small valleys',
            'Thin soil: grain is scarce; olives and grapes grow well',
            'The Aegean Sea links islands and coasts: the sea is the road',
            'Result: small communities, strong local pride, much trade',
          ],
        },
      },
      {
        say: 'Travel by ship was easier than by foot. The story starts in the Bronze Age. Minoans on Crete and Mycenaeans on the mainland built palaces.',
      },
      { say: 'Around 1200 BCE the palace societies of the mainland collapsed.' },
      {
        say: 'Writing faded for centuries. Around 800 BCE Greeks borrowed the Phoenician alphabet and added vowels.',
        board: {
          title: 'From palaces to poleis',
          lines: [
            'About 1900–1200 BCE: Minoan and Mycenaean palaces',
            'About 1200 BCE: the palaces collapse; writing fades',
            'About 800 BCE: the Greek alphabet, from Phoenician',
            'About 700 BCE: Homer’s epics; the polis takes shape',
          ],
        },
      },
      { say: 'Soon after came the epics of Homer, the Iliad and the Odyssey.' },
      {
        check: {
          ask: 'Which date is earliest?',
          replies: [
            'The Greek alphabet, about 800 BCE',
            'Homer’s epics, about 700 BCE',
            'The Mycenaean palaces, about 1400 BCE',
            'The first Olympics, 776 BCE',
          ],
          right: 2,
          why: 'BCE dates count down toward zero, so the bigger number is earlier. 1400 BCE comes long before 800, 776 or 700 BCE.',
        },
      },
      {
        say: 'Now the key word. Polis, plural poleis, is the Greek city-state.',
        board: {
          title: 'What is a polis?',
          lines: [
            'A city plus its countryside, ruled by its own laws',
            'Acropolis: the high, defensible hill with temples',
            'Agora: the open square for markets, talk and politics',
            'Our words “politics” and “police” come from polis',
          ],
        },
      },
      {
        say: 'It means the city, the farmland around it and the people together, a community that governs itself.',
      },
      { say: 'A typical polis had a few thousand to tens of thousands of people.' },
      {
        say: 'Citizens knew each other by sight. Politics was personal in a way that is hard for us to imagine.',
      },
      {
        say: 'But who counted as a citizen? In most poleis, only free adult men born there. The rest of the people living in the city were left out.',
        board: {
          title: 'Who was in, who was out',
          lines: [
            'Citizens: free adult men born to citizen parents',
            'Women: legally protected, but without a vote',
            'Metics: foreigners living in the city, who paid tax',
            'Enslaved people: owned, without rights; bought or captured',
          ],
        },
      },
      {
        check: {
          ask: 'A merchant from Phoenicia has lived in a Greek polis for twenty years and pays taxes. Was he a citizen?',
          replies: [
            'Yes, after ten years',
            'Yes, because he paid taxes',
            'No, he was a resident foreigner (metic) without the vote',
            'No, because merchants were enslaved',
          ],
          right: 2,
          why: 'Citizenship usually came by birth to citizen parents. Long-term foreign residents were metics: welcome to work and pay tax, but outside politics.',
        },
      },
      {
        say: 'Citizens were also the army. Soldiers called hoplites bought their own armor and spear and fought shoulder to shoulder in a block called a phalanx.',
      },
      {
        lab: {
          title: 'The great globe: Greek colonies',
          at: 1,
          intro: 'Come to the great globe. Between about 750 and 550 BCE Greeks sailed out and founded new poleis. Let us find them.',
          steps: [
            {
              do: 'Find Greece on the globe',
              see: 'Look how small it is, a thumb of land and scattered islands. Even Athens and its whole countryside were smaller than Rhode Island.',
            },
            {
              do: 'Turn to Sicily and southern Italy',
              ask: 'Greeks founded cities here, such as Syracuse. Why leave home?',
              replies: [
                'To find farmland and trade as populations grew',
                'Because Persia ordered them to',
                'To attack Rome',
              ],
              right: 0,
              why: 'Poor soil and growing populations pushed people out. Colonies gave land and new trade partners. Rome was barely a village then.',
            },
            {
              do: 'Find Marseille and the Black Sea',
              see: 'Greeks founded Massalia, today’s Marseille, about 600 BCE, and cities on the Black Sea such as Byzantion, later Constantinople. Plato said Greeks lived around the sea like frogs around a pond.',
            },
            {
              do: 'Ask what a colony was',
              ask: 'Was a new colony ruled by its mother city?',
              replies: [
                'Yes, it was a province',
                'No: it was a new independent polis, tied by religion and trade',
                'Yes, but only at war',
              ],
              right: 1,
              why: 'Colonies were separate states with their own laws. They kept ties of religion, language and trade with the mother city but were not provinces.',
            },
            {
              do: 'Trace the spread',
              see: 'From Spain’s coast to the Black Sea, Greek was spoken and written. The poleis never united, yet a shared language and culture spread across the whole Mediterranean.',
            },
          ],
          record: 'In your own words: how did geography both divide the Greeks and spread them out?',
          after: 'Good. Mountains divided them, but the sea carried their language and ideas around the Mediterranean.',
        },
      },
      {
        say: 'Despite their divisions, Greeks felt like one people. They spoke Greek, honored the same gods and consulted Apollo’s oracle at Delphi.',
      },
      {
        say: 'The Olympic Games, traditionally begun in 776 BCE, brought citizens of rival poleis together. A truce let athletes travel safely to the games.',
      },
      {
        explain: {
          ask: 'In your own words: what was a polis, and who counted as a citizen?',
          look: ['polis', 'city', 'citizen', 'men', 'women', 'slaves'],
          model: 'A polis was a self-governing city-state: a city, its farmland and its people. Citizens were free men born to citizen parents. Women, resident foreigners and enslaved people lived there but had no political rights.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Define the polis',
          kind: 'write',
          prompt: 'Write three to six sentences telling a friend what a polis was. Use the word polis, say who was a citizen and name one thing the Greek poleis shared.',
          starter: 'Greece had cities.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 140 words', words: [35, 140] },
            { name: 'Uses the word polis (or poleis)', uses: 'poli(s|eis)', flags: 'i' },
            { name: 'Says who was a citizen', uses: 'citizen', flags: 'i' },
            {
              name: 'Names something shared or excluded',
              uses: 'language|gods|olymp|delphi|alphabet|women|slave|metic',
              flags: 'i',
            },
          ],
          hints: [
            'Begin with the definition: a polis was a city-state, with its land and its people.',
            'Next: who was a citizen? Free adult men born to citizen parents. Who was left out?',
            'End with what bound the separate poleis together: language, gods, the Olympic Games.',
          ],
          solution: 'A polis was a self-governing city-state: a city, the farmland around it and its people. Citizens were free adult men born to citizen parents, while women, foreign residents and enslaved people had no vote. Mountains and sea kept the poleis small and separate. Still, they shared the Greek language, the same gods and festivals like the Olympic Games.',
          review: 'Look for the polis defined as a self-governing community, citizens defined narrowly, and one shared tie. Praise an example of someone excluded; ask for the missing piece if the definition is only “a city.”',
          after: 'Clear. Remember that word. Next time we watch two poleis, Athens and Sparta, take opposite roads.',
        },
      },
    ],
    recap: [
      'Mountains and sea divided Greece into hundreds of small, independent city-states.',
      'A polis was a city, its countryside and its people, governing themselves.',
      'Citizens were free adult men born to citizen parents; women, metics and the enslaved had no vote.',
      'Greeks colonized the Mediterranean and shared a language, gods and the Olympic Games.',
    ],
    words: [
      {
        term: 'polis',
        means: 'a Greek city-state: a city, its land and its people governing themselves',
      },
      { term: 'acropolis', means: 'the high fortified hill of a Greek city, with its main temples' },
      { term: 'agora', means: 'the open square of a Greek city for markets and public life' },
      {
        term: 'citizen',
        means: 'a member of a polis with political rights; in Greece, a free man born to citizens',
      },
      { term: 'metic', means: 'a foreigner living in a Greek city, free but without political rights' },
      {
        term: 'hoplite',
        means: 'a citizen soldier who fought in a tight formation with spear and shield',
      },
    ],
    homework: {
      deed: 'Find three English words that come from Greek polis or demos',
      how: 'Use a dictionary or etymology site. Look up words like politics, police, metropolis, democracy and demographic. Write each with its Greek root and what it meant. Then write one sentence on how a Greek idea is still in everyday speech.',
    },
  },
  {
    id: 'hist201-2',
    title: 'Athens, Sparta and the great wars',
    minutes: 14,
    goals: [
      'Compare how Athens and Sparta were governed and how they lived',
      'Describe the Persian Wars and the Peloponnesian War and their results',
      'Read an ancient historian with care',
    ],
    steps: [
      {
        say: 'Athens and Sparta were both Greek, and they built opposite societies. They fought together against Persia, then against each other.',
        board: {
          title: 'HIST 201 · Lesson 2: Athens and Sparta',
          lines: [
            'Athens: citizens govern through assembly and juries',
            'Sparta: a military state built on enslaved helots',
            'Together they beat Persia (480–479 BCE)',
            'Then they fight each other (431–404 BCE)',
          ],
        },
      },
      {
        say: 'First Athens. Solon’s reforms in 594 BCE cancelled debts that had enslaved farmers, and in 508 BCE Cleisthenes set up democracy.',
        board: {
          title: 'How Athenian democracy worked',
          lines: [
            'Assembly: every male citizen could speak and vote on laws',
            'Council of 500: chosen by lot, prepared the agenda',
            'Juries: large panels of citizens, picked by lot',
            'Ostracism: citizens could vote a leader into ten years’ exile',
          ],
        },
      },
      {
        say: 'Notice the lot, a lottery. Ordinary citizens chosen by chance filled many offices, so no one family could rule.',
      },
      {
        check: {
          ask: 'Why did Athens fill many offices by lottery rather than by election?',
          replies: [
            'Elections had not been invented',
            'It let any citizen serve and kept powerful families from taking over',
            'Lotteries picked the most experienced men',
            'The gods required it',
          ],
          right: 1,
          why: 'Athenians feared that elections favored the rich and famous. Choosing by lot gave ordinary citizens a turn and spread power around.',
        },
      },
      {
        say: 'Remember last lesson’s limits. Women, metics and the enslaved had no say: it was democracy for free adult men only.',
      },
      {
        say: 'Sparta chose a different path. Spartan citizens ruled over a huge population of helots, people tied to the land and forced to farm for them.',
        board: {
          title: 'Sparta',
          lines: [
            'Two kings and a council of elders; five ephors held checks',
            'Spartiates (full citizens) lived for the army',
            'Boys left home for the agoge, state training, at about age seven',
            'Helots: enslaved workers who outnumbered their masters',
          ],
        },
      },
      {
        say: 'Spartan soldiers had great fame. They trained all their lives. Fear of a helot revolt shaped Spartan life, and the state was organized for war.',
      },
      {
        check: {
          ask: 'A Spartan citizen spends his days training with other men instead of farming. Who grows his food?',
          replies: [
            'Traders from Athens',
            'Spartan women alone',
            'Helots, enslaved workers tied to the land',
            'Free peasant owners',
          ],
          right: 2,
          why: 'Helots, enslaved by the Spartan state, farmed the land and fed the citizens. That labor freed Spartiates to be full-time soldiers.',
        },
      },
      {
        say: 'Persia entered the picture. In 490 BCE King Darius sent an army to punish Athens. The Athenians met it at Marathon and won.',
        board: {
          title: 'The Persian Wars',
          lines: [
            '490 BCE: Athens wins at Marathon against Darius’s army',
            '480 BCE: Xerxes invades; a small Greek force holds Thermopylae',
            '480 BCE: the Greek fleet wins at Salamis',
            '479 BCE: the Greeks win at Plataea; Persia leaves',
          ],
        },
      },
      {
        say: 'At Thermopylae a small allied force under the Spartan king Leonidas held a narrow pass against the Persian host. Their stand became legend.',
      },
      {
        lab: {
          title: 'The timeline wall: dates before the common era',
          at: 2,
          intro: 'Come to the timeline wall. BCE dates run backward, and they trip everyone up. Dara has marked this century in red. Let us practice.',
          steps: [
            {
              do: 'Find Cleisthenes’s democracy',
              see: 'A red mark at 508 BCE: the Athenian democracy begins. Everything marked to its right is later, closer to us.',
            },
            {
              do: 'Compare Marathon and Salamis',
              ask: 'Marathon was 490 BCE; Salamis was 480 BCE. Which came first, and how far apart?',
              replies: ['Marathon, ten years earlier', 'Salamis, ten years earlier', 'They were the same year'],
              right: 0,
              why: 'The bigger BCE number is earlier. 490 BCE came ten years before 480 BCE. That is the whole trick.',
            },
            {
              do: 'Find the Parthenon',
              see: 'A mark between about 447 and 432 BCE. Athens built the Parthenon on its acropolis, partly with money its allies had paid to fund the war against Persia.',
            },
            {
              do: 'Measure democracy’s age before the war',
              ask: 'From Cleisthenes (508 BCE) to the start of the Peloponnesian War (431 BCE): how many years?',
              replies: ['77 years', '939 years', '27 years'],
              right: 0,
              why: '508 minus 431 is 77. Athens’s democracy was still young, under eighty years old, when the war began.',
            },
            {
              do: 'Look at the war’s span',
              see: 'The red bar from 431 to 404 BCE is the Peloponnesian War, the longest and bloodiest Greek war, and it ends Athens’s golden age.',
            },
          ],
          record: 'In your own words: why do BCE numbers shrink as time moves forward?',
          after: 'Good. Count BCE dates backward from zero and you will never mix them up again.',
        },
      },
      {
        say: 'After the Persian war Athens led an alliance, the Delian League. Its members paid for a fleet, and Athens came to treat it as an empire.',
      },
      {
        say: 'Sparta and its allies took alarm, and in 431 BCE the war began. A plague soon killed many Athenians, including Pericles.',
        board: {
          title: 'The Peloponnesian War, 431–404 BCE',
          lines: [
            'Sparta (and allies) against Athens (and its empire)',
            '430 BCE: plague in Athens; Pericles dies in 429',
            '415–413 BCE: Athens’s failed expedition to Sicily',
            '404 BCE: Athens surrenders; Sparta leads Greece, for a time',
          ],
        },
      },
      {
        solve: {
          title: 'How long was the war?',
          prompt: 'The Peloponnesian War began in 431 BCE and ended in 404 BCE. About how many years did it last?',
          answer: 27,
          unit: 'years',
          hints: [
            'Both dates are BCE, so subtract the smaller number from the larger.',
            '431 minus 404.',
            'Try 431 − 400 = 31, then subtract 4 more.',
          ],
          solution: 'Both years are BCE, so subtract: 431 − 404 = 27 years. A whole generation of Greeks grew up at war.',
          after: 'Twenty-seven years. Many who started the war never saw it end.',
        },
      },
      {
        say: 'We know this war mostly from Thucydides, an Athenian general who tried to report what happened and why, without blaming the gods.',
      },
      {
        say: 'Read him carefully: he said his speeches were his best reconstruction of what was said. He was also Athenian, and that is a viewpoint.',
      },
      {
        check: {
          ask: 'Thucydides says the speeches in his history capture the general sense of what was said. How should a modern reader treat them?',
          replies: [
            'As exact transcripts',
            'As his careful reconstruction, to be weighed with other evidence',
            'As worthless inventions',
            'As the words of the gods',
          ],
          right: 1,
          why: 'He tells us he reconstructed them. A good historian uses them as evidence of his view and of the ideas of the time, but not as word-for-word records.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how were Athens and Sparta different, and what happened when they fought?',
          look: ['Athens', 'Sparta', 'democracy', 'helots', 'navy', 'war'],
          model: 'Athens was a democracy of male citizens with a strong navy and trade empire. Sparta was a military state living off enslaved helots. They joined against Persia, then fought the Peloponnesian War, which Sparta won in 404 BCE after plague and defeat wore Athens down.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Athens and Sparta side by side',
          kind: 'write',
          prompt: 'Write three to six sentences comparing Athens and Sparta: how each was governed and who did its work. Name both cities and use the word helots.',
          starter: 'Athens and Sparta were different.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 150 words', words: [40, 150] },
            { name: 'Names Athens', uses: 'athen', flags: 'i' },
            { name: 'Names Sparta', uses: 'sparta', flags: 'i' },
            { name: 'Uses the word helots', uses: 'helot', flags: 'i' },
            {
              name: 'Mentions democracy, assembly, army or navy',
              uses: 'democra|assembly|army|soldier|navy|fleet',
              flags: 'i',
            },
          ],
          hints: [
            'Start with Athens: its citizens made decisions together in an assembly. That is democracy for men.',
            'Next Sparta: its citizens were soldiers, and helots did the farming.',
            'End with one result: they fought together against Persia, then against each other.',
          ],
          solution: 'Athens was a democracy where male citizens voted in an assembly and served on juries, and its strength was its navy and trade. Sparta was a military state where citizens trained as soldiers from childhood. Helots, enslaved by the state, grew its food. The two cities fought together against Persia, then fought each other in the Peloponnesian War.',
          review: 'Look for a real contrast in government and in who works, not just “one was strong.” Praise noting that Athenian democracy excluded women and the enslaved; ask for a concrete detail if the contrast is vague.',
          after: 'That is a real comparison: two answers to the same problem of how a polis should live.',
        },
      },
    ],
    recap: [
      'Athens developed democracy: assembly, juries and offices by lot, for free adult men only.',
      'Sparta was a military state whose citizens lived off the labor of enslaved helots.',
      'The Greeks beat Persia at Marathon, Salamis and Plataea, 490–479 BCE.',
      'Athens and Sparta fought the Peloponnesian War, 431–404 BCE; Thucydides is our main source for it.',
    ],
    words: [
      {
        term: 'democracy',
        means: 'rule by the people; in Athens, direct rule by male citizens in assembly',
      },
      { term: 'helot', means: 'an enslaved farm worker of Sparta, owned by the state' },
      { term: 'ostracism', means: 'Athens’s vote to send a leader into ten years’ exile' },
      { term: 'phalanx', means: 'a block of hoplites fighting shoulder to shoulder with spears' },
      { term: 'Delian League', means: 'the alliance against Persia that Athens turned into an empire' },
      { term: 'Thucydides', means: 'the Athenian general who wrote a history of the Peloponnesian War' },
    ],
    homework: {
      deed: 'Hold a lottery-style “assembly” for one real decision',
      how: 'With two or three people, pick a small decision (dinner, a movie). Run it two ways: everyone argues and votes, then pick one person by drawing names. Afterward write three sentences: which felt fairer, and why an Athenian might have liked the lottery.',
    },
  },
  {
    id: 'hist201-3',
    title: 'Rome from republic to empire',
    minutes: 14,
    goals: [
      'Describe how the Roman Republic was governed',
      'Explain how Rome conquered the Mediterranean and what that did to the Republic',
      'Say how Julius Caesar and Augustus ended the Republic',
    ],
    steps: [
      {
        say: 'Now to Rome, a city on the Tiber that grew from a small town into ruler of the Mediterranean. How did a republic become an empire?',
        board: {
          title: 'HIST 201 · Lesson 3: Rome',
          lines: [
            'A republic from 509 BCE: no king, shared power',
            'Conquest: Italy, then Carthage, then the Mediterranean',
            'Conquest strains the Republic: war, land, generals',
            'Caesar and Augustus: the empire, 27 BCE',
          ],
        },
      },
      {
        say: 'Tradition says Rome was founded in 753 BCE and ruled by kings. About 509 BCE the Romans drove out the last one and made a republic.',
        board: {
          title: 'How the Republic was governed',
          lines: [
            'Two consuls, elected yearly: one checks the other',
            'The Senate: elder statesmen who advised and held the purse',
            'Assemblies of citizens voted on laws and elected officials',
            'Tribunes of the plebs could veto: a voice for ordinary people',
          ],
        },
      },
      {
        say: 'Early Rome was split between patricians, old noble families, and plebeians, everyone else. The plebs struggled for decades to get a share of power.',
      },
      {
        say: 'One victory was the Twelve Tables, around 450 BCE: Rome’s first written laws, displayed publicly so that everyone could know them.',
      },
      {
        check: {
          ask: 'Why did Romans insist on elected consuls who served only one year, two at a time?',
          replies: [
            'To make the Senate stronger than the law',
            'So that no single man could hold power for long',
            'Because there were only two roads',
            'To follow the Greek alphabet',
          ],
          right: 1,
          why: 'Having overthrown a king, Romans feared one-man rule. Two consuls checked each other and left office after a year.',
        },
      },
      {
        say: 'Rome grew by conquest. It won Italy, often giving defeated peoples a lesser Roman status in return for soldiers. Then came Carthage.',
      },
      {
        lab: {
          title: 'The great globe: Rome against Carthage',
          at: 1,
          intro: 'Come to the great globe. Carthage, a trading city in today’s Tunisia, was Rome’s rival. Let us follow the wars across the sea.',
          steps: [
            {
              do: 'Find Rome and Carthage',
              see: 'Italy points toward Africa like a boot. Carthage lies on the African coast, about 600 kilometers from Rome across the sea, with Sicily in between.',
            },
            {
              do: 'Find the First Punic War',
              see: 'From 264 to 241 BCE the two fought over Sicily. Rome, a land power, built a fleet and won. Sicily became its first overseas province.',
            },
            {
              do: 'Trace Hannibal’s march',
              ask: 'In 218 BCE the Carthaginian general Hannibal left Spain and crossed the Alps with an army. Why not sail?',
              replies: ['Rome’s fleet controlled the sea', 'Boats had not been invented', 'The Alps were flat'],
              right: 0,
              why: 'Rome’s navy was strong, so Hannibal went overland, through Spain, Gaul and the Alps, and surprised Rome from the north.',
            },
            {
              do: 'Find Cannae and Zama',
              see: 'At Cannae in 216 BCE Hannibal destroyed a Roman army. Rome refused to quit, and in 202 BCE Scipio beat Hannibal at Zama, in Africa. The Second Punic War ended.',
            },
            {
              do: 'Mark the end of Carthage',
              ask: 'In 146 BCE, after a third war, Rome destroyed Carthage. What did Rome now control?',
              replies: ['Most of the western Mediterranean', 'Only Italy', 'All of Asia'],
              right: 0,
              why: 'After Carthage fell, Rome ruled Spain, North Africa and Sicily and was entering the Greek East. No rival power remained in the western Mediterranean.',
            },
          ],
          record: 'In your own words: what might winning so much so fast do to a government built for a small city?',
          after: 'Hold that question. Victory is what began to break the Republic.',
        },
      },
      {
        say: 'Conquest brought riches and slaves. Rich Romans built giant farms worked by the enslaved, and many small farmer-soldiers lost their land.',
      },
      {
        say: 'Landless men then joined the army for pay, and they looked to their general, not the Senate, for reward. That is a dangerous change.',
        board: {
          title: 'Why the Republic cracked',
          lines: [
            'Huge conquests, huge new wealth and enslaved labor',
            'Small farmers lose land; more poor men join the army',
            'Soldiers become loyal to their generals',
            'Reformers like the Gracchi are killed; politics turns violent',
            'Generals fight each other: Marius, Sulla, Pompey, Caesar',
          ],
        },
      },
      {
        check: {
          ask: 'Soldiers who owned no land fought for a general who promised them farms. Whom would they most likely obey?',
          replies: ['The Senate', 'Their general', 'The consuls of the year', 'The Greek poleis'],
          right: 1,
          why: 'Their pay and land came from the general, so loyalty shifted from the state to him. That is how generals became rivals to the Republic.',
        },
      },
      { say: 'Julius Caesar, a general, conquered Gaul and became hugely popular.' },
      {
        say: 'In 49 BCE he crossed the Rubicon with his army against the Senate’s orders, and civil war began.',
      },
      {
        say: 'He won and became dictator. On March 15, 44 BCE, senators who feared he would be king stabbed him. They did not restore the Republic.',
      },
      {
        say: 'His heir, Octavian, defeated Mark Antony and Cleopatra at Actium in 31 BCE. In 27 BCE the Senate gave him the name Augustus, and the empire began.',
        board: {
          title: 'From republic to empire',
          lines: [
            '49 BCE: Caesar crosses the Rubicon; civil war',
            '44 BCE: Caesar assassinated, March 15',
            '31 BCE: Octavian wins at Actium',
            '27 BCE: Octavian becomes Augustus, the first emperor',
          ],
        },
      },
      {
        say: 'Augustus kept the old offices, the Senate and the forms, but held the real power. This brought peace after a century of civil war, the Pax Romana.',
      },
      {
        say: 'Read this critically. Tacitus, a Roman, gave a British chief the line “They make a desert and call it peace,” but he wrote that speech himself.',
      },
      {
        explain: {
          ask: 'In your own words: why did the Republic turn into an empire?',
          look: ['conquest', 'generals', 'army', 'Caesar', 'Augustus', 'civil war'],
          model: 'Conquest brought wealth and slaves, small farmers lost land and poor soldiers followed their generals. Generals fought civil wars, and after Caesar was killed, Augustus won and kept the Republic’s forms while holding the power himself.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'The Republic’s fall',
          kind: 'write',
          prompt: 'Write three to six sentences on why the Roman Republic ended. Name Caesar or Augustus, and give one cause such as generals, armies or conquest.',
          starter: 'Rome became an empire.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 150 words', words: [40, 150] },
            { name: 'Names Caesar or Augustus', uses: 'caesar|augustus|octavian', flags: 'i' },
            {
              name: 'Gives a cause: generals, army, conquest, civil war',
              uses: 'general|army|armies|soldier|conquest|civil war',
              flags: 'i',
            },
            { name: 'Mentions the Republic', uses: 'republic', flags: 'i' },
          ],
          hints: [
            'Start with the Republic: consuls, a Senate, power shared on purpose.',
            'Next the strain: conquest made generals powerful and soldiers loyal to them.',
            'End with Caesar, civil war and Augustus, the first emperor, in 27 BCE.',
          ],
          solution: 'The Roman Republic shared power among consuls, the Senate and the assemblies so that no one could rule alone. But conquest made some generals very powerful, and soldiers began to follow their commanders instead of the state. Caesar crossed the Rubicon in 49 BCE and started a civil war. After his murder, Augustus won and became the first emperor in 27 BCE.',
          review: 'Look for a cause chain: conquest, loyal armies, civil war, one-man rule. Praise a precise date; ask for a cause if the answer only lists events.',
          after: 'Good. The Republic did not end in a single day: your paragraph shows the slow slide.',
        },
      },
    ],
    recap: [
      'Rome became a republic around 509 BCE, with consuls, a Senate and assemblies sharing power.',
      'The Punic Wars (264–146 BCE) made Rome master of the western Mediterranean.',
      'Conquest, lost farms and soldiers loyal to generals pushed the Republic into civil war.',
      'Caesar’s murder in 44 BCE and Octavian’s win ended it; he became Augustus in 27 BCE.',
    ],
    words: [
      { term: 'republic', means: 'a state with no king, where power is shared among elected officials' },
      { term: 'consul', means: 'one of two Roman officials elected for one year to lead the state' },
      { term: 'Senate', means: 'Rome’s council of elder statesmen who advised and guided the state' },
      { term: 'plebeian', means: 'an ordinary Roman citizen, as opposed to a noble patrician' },
      { term: 'tribune', means: 'a Roman official who could veto to protect ordinary citizens' },
      { term: 'Punic Wars', means: 'three wars between Rome and Carthage, 264–146 BCE' },
    ],
    homework: {
      deed: 'Map Rome’s growth on a blank sketch of the Mediterranean',
      how: 'Draw a rough outline of the Mediterranean (trace one from an atlas or maps site). Mark and label Rome, Carthage, Sicily, Spain, Gaul and Egypt. Add these dates beside what Rome took: Sicily 241 BCE, Carthage 146 BCE, Gaul about 50 BCE and Egypt 30 BCE. Write one sentence on the pattern you see.',
    },
  },
  {
    id: 'hist201-4',
    title: 'Daily life, law and the fall of the western empire',
    minutes: 14,
    goals: [
      'Describe how ordinary Romans lived, worked and were governed by law',
      'Say how Roman law and Greek and Roman ideas still shape the world',
      'Outline the end of the western empire and why historians still argue about it',
    ],
    steps: [
      {
        say: 'We have followed kings, generals and emperors.',
        board: {
          title: 'HIST 201 · Lesson 4: Life, law and fall',
          lines: [
            'Ordinary life: homes, work, bread and games',
            'Slavery was everywhere in the Roman world',
            'Roman law: written, public, and still in use as a model',
            'The western empire ends in 476 CE; the east goes on',
          ],
        },
      },
      {
        say: 'Today we look at ordinary people, then at the law Rome left behind, and then at how the western empire ended.',
      },
      {
        say: 'By about 100 CE Rome itself was perhaps a million people, among the biggest cities in the world.',
        board: {
          title: 'Daily life in Rome',
          lines: [
            'Rich: a domus, a house around a courtyard',
            'Poor: a rented room in an insula, several storeys high',
            'Bread, olive oil and wine; free grain for citizens in need',
            'Public baths, markets, theaters and the Colosseum (80 CE)',
          ],
        },
      },
      { say: 'Most lived in apartment blocks called insulae, often crowded and risky for fire.' },
      {
        say: 'A Roman poet said the people wanted only “bread and circuses.” Emperors did give free grain and spectacles, partly to keep the city calm.',
      },
      {
        say: 'Slavery was central. Captives from conquest, children born to enslaved parents and others worked in homes, farms, mines and workshops.',
        board: {
          title: 'Slavery in the Roman world',
          lines: [
            'Enslaved people: captives, the children of slaves, the sold',
            'Worked in homes, farms, mines, workshops and as teachers',
            'Could be freed; freedmen and their children gained citizenship',
            'Slaves rose in revolt: Spartacus, 73–71 BCE',
          ],
        },
      },
      { say: 'Some were freed and became freedmen.' },
      {
        check: {
          ask: 'A wealthy Roman household has teachers, cooks and farm workers who are all enslaved. What does this say about the Roman economy?',
          replies: [
            'It ran mostly without money',
            'It depended heavily on enslaved labor',
            'It had no cities',
            'It was entirely rural',
          ],
          right: 1,
          why: 'Enslaved people did a large share of the work in homes, farms and mines. Ancient writers describe it, and archaeology confirms it.',
        },
      },
      {
        lab: {
          title: 'The demonstration table: Pompeii',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid out finds from Pompeii, a town buried in a volcano’s ash in 79 CE. It is a snapshot of ordinary life.',
          steps: [
            {
              do: 'Read the wall writing',
              see: 'Pompeii’s walls carry election slogans, shop ads, jokes, insults and love notes scratched by ordinary people. No emperor wrote any of it.',
            },
            {
              do: 'Look at the bakery',
              see: 'Brick ovens, grinding mills and carbonized loaves, still round and scored. A bakery made bread for the street, and its ruins show how Romans fed a town.',
            },
            {
              do: 'Compare with Tacitus',
              ask: 'Historians like Tacitus wrote about emperors and wars. What does Pompeii show that he does not?',
              replies: ['Details of ordinary people’s daily lives', 'Why Caesar was killed', 'The plans of the Senate'],
              right: 0,
              why: 'Written histories focus on the powerful. Objects and walls from a town like Pompeii show how bakers, shopkeepers and families lived.',
            },
            {
              do: 'Read the eyewitness',
              see: 'Pliny the Younger watched the eruption from across the bay and described it in letters to Tacitus. He wrote them years later, from memory, so he may have gotten details wrong.',
            },
            {
              do: 'Weigh the two kinds of evidence',
              ask: 'Which gives a more complete picture of Pompeii’s eruption?',
              replies: [
                'Only Pliny’s letters',
                'Only the ash and ruins',
                'Both: the letters tell what he saw and the ruins check and add to it',
              ],
              right: 2,
              why: 'Texts and objects check each other. A letter can be mistaken or biased; ruins cannot explain themselves, but they show what was physically there.',
            },
          ],
          record: 'In your own words: what can ordinary objects tell us that famous writers leave out?',
          after: 'Good. A historian uses both: the author’s words, and what the ground itself remembers.',
        },
      },
      { say: 'Now law, Rome’s lasting gift. The Twelve Tables began it, written and public.' },
      { say: 'Later jurists, trained legal thinkers, wrote opinions that shaped how laws were applied.' },
      {
        say: 'Roman courts held that an accuser must prove the charge. In 212 CE the emperor Caracalla granted citizenship to nearly all free people in the empire.',
        board: {
          title: 'What Roman law left us',
          lines: [
            'Written, public laws; trained jurists; the accuser must prove',
            'About 530 CE: Emperor Justinian’s code gathers the old law',
            'Roman law is the base of the legal systems of much of Europe',
            'Latin legal words in use today: habeas corpus, pro bono',
          ],
        },
      },
      {
        say: 'In the 200s CE the empire reeled: civil wars, plague, invasions. From 286 the emperor Diocletian shared the rule with a co-emperor.',
      },
      { say: 'Constantine ended the persecution of Christians in 313.' },
      {
        say: 'He later moved the capital east, to Constantinople, in 330.',
        board: {
          title: 'The empire divides and the west falls',
          lines: [
            '235–284 CE: crisis; from 286 Diocletian shares rule',
            '330 CE: Constantine founds Constantinople as a capital',
            '395 CE: the empire divides permanently, east and west',
            '410 CE: Visigoths sack Rome; 476 CE: last western emperor out',
          ],
        },
      },
      {
        say: 'By 380 the emperor Theodosius made Christianity the state religion. In 395 the empire split for good, east and west.',
      },
      {
        check: {
          ask: 'In 476 CE the last emperor in the west was removed. Did the Roman Empire end everywhere that year?',
          replies: [
            'Yes, entirely',
            'No: the eastern empire, with its capital at Constantinople, lasted until 1453',
            'No: it had ended earlier',
            'No: Rome ruled until 1066',
          ],
          right: 1,
          why: 'Only the western half fell. The eastern empire, later called Byzantine, kept going for nearly a thousand more years.',
        },
      },
      {
        say: 'Why did the west fall? Historians weigh many causes: civil wars, invasions by peoples such as the Goths and Vandals, economic strain and weak rulers.',
      },
      { say: 'They still argue about how much each mattered.' },
      {
        say: 'That is a good lesson in itself. “The fall of Rome” is not one fact but a debate. Ask what evidence supports each cause before you pick one.',
      },
      {
        note: {
          prompt: 'In your own words: name one thing from Greece or Rome that is still part of daily life, and say what it shows about how long ideas last.',
          example: 'Courts that require the accuser to prove a charge trace to Roman legal thinking.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Why did the west fall?',
          kind: 'write',
          prompt: 'Write three to six sentences on why the western empire fell. Give two causes, say historians still debate it and name 476 CE or the eastern empire.',
          starter: 'Rome fell.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 150 words', words: [40, 150] },
            {
              name: 'Names two causes (invasion, civil war, economy, weak rulers)',
              count: 'invad|invasion|goth|vandal|civil war|econom|weak|plague',
              flags: 'i',
              min: 2,
            },
            { name: 'Says it is debated', uses: 'debat|argue|disagree|historians|some think', flags: 'i' },
            {
              name: 'Mentions 476 or the eastern empire',
              uses: '476|eastern|east|constantinople|byzantine',
              flags: 'i',
            },
          ],
          hints: [
            'Begin with two causes: invasions by peoples like the Goths, and civil wars or weak rulers.',
            'Next say that historians still debate how much each cause mattered.',
            'End with what lasted: the eastern empire carried on after 476 CE.',
          ],
          solution: 'The western empire fell after many pressures at once, including invasions by peoples such as the Goths and Vandals and long civil wars that weakened its armies. Economic strain and weak rulers also played a part. Historians still debate which cause mattered most. The last western emperor was deposed in 476 CE, but the eastern empire continued from Constantinople for nearly a thousand more years.',
          review: 'Look for two named causes, honesty that the cause is debated, and the east’s survival. Praise cautious wording like “historians debate”; ask for a second cause if only one appears.',
          after: 'Good, careful history: more than one cause, and honesty about what is still argued.',
        },
      },
    ],
    recap: [
      'Ordinary Romans lived in crowded insulae and relied on bread, baths and public spectacles; slavery was central.',
      'Pompeii’s ruins show daily life that written histories skip; good historians use texts and objects together.',
      'Roman law (written, public, shaped by jurists, gathered by Justinian) is the base of many legal systems.',
      'The western empire fell in 476 CE after many pressures; the east lasted until 1453.',
    ],
    words: [
      { term: 'insula', means: 'a Roman apartment block, often several storeys high' },
      { term: 'freedman', means: 'a formerly enslaved person who had been freed' },
      { term: 'jurist', means: 'a trained legal thinker whose opinions shaped Roman law' },
      {
        term: 'Justinian’s code',
        means: 'the collection of Roman law gathered about 530 CE by Emperor Justinian',
      },
      { term: 'Constantinople', means: 'the eastern capital founded in 330 CE; today’s Istanbul' },
      { term: 'Byzantine Empire', means: 'the eastern Roman Empire, which lasted until 1453' },
    ],
    homework: {
      deed: 'Find ten Latin or Greek roots in a page of today’s news',
      how: 'Open a news article. Underline ten words that come from Latin or Greek (look at prefixes and roots such as pre-, trans-, -ology). Look each up and write its root and meaning. Then write one sentence about how much of your daily English comes from these two ancient languages.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why did ancient Greece develop as many small city-states rather than one kingdom?',
    replies: [
      'Mountains and sea divided the land into small separate communities',
      'Greeks did not speak a common language',
      'The Persians forbade unity',
      'Greece had no farming',
    ],
    right: 0,
    why: 'Mountains broke the mainland into valleys and the sea linked islands and coasts. Small communities grew proud and independent, though they shared a language and culture.',
  },
  {
    ask: 'A foreign merchant has lived in Athens for thirty years and pays taxes. What was his standing?',
    replies: [
      'A full citizen who could vote',
      'A metic, free but without political rights',
      'A slave',
      'A member of the Council of 500',
    ],
    right: 1,
    why: 'Citizenship was by birth to citizen parents. Resident foreigners were metics: free, taxed and useful, but outside politics.',
  },
  {
    ask: 'Athens filled many offices and juries by lot. What was the main idea behind that practice?',
    replies: [
      'It guaranteed the wisest were chosen',
      'It saved money',
      'It let ordinary citizens serve and kept any family from dominating',
      'It was a religious ritual with no political purpose',
    ],
    right: 2,
    why: 'Athenians thought elections favored the rich and well known. A lottery gave every citizen a chance and spread power widely.',
  },
  {
    ask: 'Why could Spartan citizens spend their lives training for war?',
    replies: [
      'They had no need for food',
      'Athens fed them',
      'Their women farmed alone',
      'Enslaved helots farmed the land for them',
    ],
    right: 3,
    why: 'Helots, enslaved by the Spartan state, did the farm work. That labor freed Spartan citizens to be full-time soldiers.',
  },
  {
    ask: 'Which pair of battles belongs to the Persian Wars?',
    replies: ['Marathon and Salamis', 'Cannae and Zama', 'Actium and Philippi', 'Leuctra and Chaeronea'],
    right: 0,
    why: 'Marathon (490 BCE) and Salamis (480 BCE) were Greek victories over Persia. Cannae and Zama are from Rome’s war with Carthage.',
  },
  {
    ask: 'The Peloponnesian War began in 431 BCE and ended in 404 BCE. About how long did it last?',
    replies: ['17 years', '35 years', '77 years', '27 years'],
    right: 3,
    why: 'Both years are BCE, so subtract: 431 − 404 = 27 years.',
  },
  {
    ask: 'Why was the Roman Republic set up with two consuls, each serving one year?',
    replies: [
      'To save on salaries',
      'To make sure no single person could hold power for long',
      'Because Rome had two cities',
      'To copy Athens’s lottery',
    ],
    right: 1,
    why: 'Having driven out a king, Romans feared one-man rule. Two consuls checked each other, and each left office after a year.',
  },
  {
    ask: 'After Rome’s conquests, many soldiers owned no land and fought for pay and for promised farms. What was a dangerous result?',
    replies: [
      'The Senate gained more control',
      'Carthage was rebuilt',
      'Soldiers became loyal to their generals instead of the state',
      'Roman law was abandoned',
    ],
    right: 2,
    why: 'When a general provided pay and land, his army followed him. That let ambitious generals challenge the Republic itself.',
  },
  {
    ask: 'Tacitus gave a British chief the words “They make a desert and call it peace.” How should a historian treat that speech?',
    replies: [
      'As the chief’s exact words, recorded on the spot',
      'As worthless because Tacitus was a Roman',
      'As proof that Britain was never conquered',
      'As evidence of one Roman writer’s criticism, written by Tacitus himself',
    ],
    right: 3,
    why: 'Ancient historians composed speeches. This one shows that a Roman could criticize Roman conquest, but it is Tacitus’s voice, not a transcript.',
  },
  {
    ask: 'The last emperor of the western empire was deposed in 476 CE. What is the most accurate statement about Rome after that?',
    replies: [
      'Rome ceased to exist everywhere',
      'The eastern empire continued for nearly a thousand years',
      'The Republic returned',
      'Constantinople was abandoned',
    ],
    right: 1,
    why: 'Only the western half ended. The eastern empire, with its capital at Constantinople, lasted until 1453.',
  },
];

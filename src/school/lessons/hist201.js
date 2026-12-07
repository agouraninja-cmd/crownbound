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
        say: 'First Athens. Solon’s reforms in 594 BCE canceled debts that had enslaved farmers, and in 508 BCE Cleisthenes set up democracy.',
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
            'Poor: a rented room in an insula, several stories high',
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
      { term: 'insula', means: 'a Roman apartment block, often several stories high' },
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
  {
    id: 'hist201-5',
    title: 'Reading an ancient source: author, audience, aim',
    minutes: 13,
    goals: [
      'Ask three questions of any ancient text: who wrote it, for whom and why',
      'Tell a source written at the time from one written long after',
      'Check one source against another before trusting it',
    ],
    steps: [
      {
        say: 'Unit one told you what happened. Unit two is practice, and we start with the skill under all of history: how do we know?',
        board: {
          title: 'HIST 201 · Lesson 5: Reading a source',
          lines: [
            'Every claim about the past comes from a source',
            'Three questions: author, audience, aim',
            'Close to the events, or far from them?',
            'Never trust one source alone',
          ],
        },
      },
      {
        say: 'A source is anything that survives from the past: a book, a coin, a letter, words scratched on a wall. Historians ask three questions of all of them.',
      },
      {
        say: 'Who made this? Who was it made for? And what did the maker want the audience to think or do?',
        board: {
          title: 'The three questions',
          lines: [
            'Author: who was this person, and what did they know?',
            'Audience: who was it made for? Senators? The public?',
            'Aim: what did they want readers to believe or do?',
            'Distance: how long after the events was it written?',
          ],
        },
      },
      {
        say: 'Let us try them on a famous case. Augustus, the first emperor, wrote his own account of his life. We call it the Res Gestae, “the things done.”',
      },
      {
        say: 'It was to be carved on bronze pillars before his tomb in Rome. Copies were cut in stone across the empire; the best one survives in Ankara.',
        board: {
          title: 'The Res Gestae of Augustus',
          lines: [
            'Author: Augustus himself, near the end of his life',
            'Audience: Romans and the people of the provinces',
            'Aim: to show his rule as service to the Republic',
            'Carved in public: nobody could answer back',
          ],
        },
      },
      {
        check: {
          ask: 'In the Res Gestae Augustus says he gave the state back to the Senate and people. What is the best way to use this claim?',
          replies: [
            'As proof that he gave up all power',
            'As worthless, because it is old',
            'As proof of what he wanted Romans to believe about his rule',
            'As a record kept by a neutral clerk',
          ],
          right: 2,
          why: 'He wrote it himself, for the public, to look good. It is strong evidence of his message and weak evidence that he really gave up power.',
        },
      },
      {
        say: 'Notice what a carved text does. It is public, it is permanent, and it is written by the one man nobody dared contradict there.',
      },
      {
        say: 'Now a different voice. Tacitus, a Roman senator, wrote about Augustus around a hundred years after he died. He did not know him.',
      },
      {
        say: 'Suetonius, an imperial secretary, wrote lives of the emperors about the same time, with gossip and facts mixed. Both used older records we have lost.',
        board: {
          title: 'Close or far from the events?',
          lines: [
            'Livy: wrote under Augustus, about Rome’s earliest age',
            'Polybius: lived through Rome’s rise; a Greek hostage in Rome',
            'Tacitus, Suetonius: about a century after Augustus died',
            'Later is not always worse: it depends what they could see',
          ],
        },
      },
      {
        lab: {
          title: 'The demonstration table: three sources on Augustus',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid out three sources about the same man. Let us put the three questions to each.',
          steps: [
            {
              do: 'Read Augustus’s own words',
              see: 'He says that after the civil wars he handed the state to the Senate and people, and that he excelled all in influence while holding no more official power than his colleagues.',
            },
            {
              do: 'Read Tacitus on the same years',
              see: 'Tacitus says Augustus won over the soldiers with gifts, the people with grain and everyone with the sweetness of peace, and little by little gathered the powers of the state into his own hands.',
            },
            {
              do: 'Compare the two',
              ask: 'They describe the same years but sound very different. What explains it?',
              replies: [
                'Different authors with different aims and distance',
                'One of them was certainly lying about everything',
                'They are about different emperors',
              ],
              right: 0,
              why: 'Augustus wrote to present his rule as service. Tacitus, writing a century later under emperors, distrusted one-man rule. Each shows a viewpoint.',
            },
            {
              do: 'Pick up the silver coin',
              see: 'Coins were struck in Augustus’s name with his portrait and slogans. They went hand to hand across the empire and show how he wanted to be seen.',
            },
            {
              do: 'Ask what each source is best for',
              ask: 'Which sources best show the picture Augustus wanted Romans to see?',
              replies: [
                'Tacitus alone',
                'His own Res Gestae and his coins',
                'A modern film about him',
              ],
              right: 1,
              why: 'Both were made by or for Augustus himself, in public. Tacitus is better for how a later senator judged him.',
            },
          ],
          record: 'In your own words: why can two honest-sounding sources disagree about the same ruler?',
          after: 'Good. Disagreement is not a problem to hide; it is where the historian’s work begins.',
        },
      },
      {
        say: 'So what do we do with these clashing voices? We do not pick a favorite. We ask what each one is good for.',
      },
      {
        say: 'The fix for any single viewpoint is corroboration: look for a second source, made independently, that says the same thing.',
        board: {
          title: 'Corroboration',
          lines: [
            'One source: a claim. Two independent sources: a stronger one',
            'Independent: not copied from each other',
            'Objects can check texts: coins, ruins, inscriptions',
            'Where they disagree, say so, and say why it may be',
          ],
        },
      },
      {
        check: {
          ask: 'Two later writers both tell the same story, but one copied the other. How much does the second add?',
          replies: [
            'A lot: two writers is always twice the evidence',
            'Almost nothing about the event: it is still one source',
            'It proves the story',
            'It proves the story is false',
          ],
          right: 1,
          why: 'A copy is not independent. Agreement counts when the sources could not have borrowed from each other, like a text and a coin.',
        },
      },
      {
        say: 'Three mistakes to avoid. First, treating a speech or a boast as a transcript. Second, thinking “it is old, so it is true.”',
        board: {
          title: 'Common mistakes',
          lines: [
            'Taking a boast or a speech as a neutral record',
            'Thinking old means reliable',
            'Throwing a source out because its author had a view',
            'Trusting a claim because you like it',
          ],
        },
      },
      {
        say: 'Third, throwing a source away because its author had a viewpoint. Everyone has one. Ask what the viewpoint can and cannot tell you.',
      },
      {
        explain: {
          ask: 'In your own words: what are the three questions, and why do they matter when you read an ancient text?',
          look: ['author', 'audience', 'aim', 'source', 'viewpoint', 'check'],
          model: 'I ask who wrote it, who it was for and what the writer wanted. Those answers show the viewpoint. Then I check the claim against a second, independent source, like another text or an object.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Weigh the Res Gestae',
          kind: 'write',
          prompt: 'Augustus wrote that he handed the state back to the Senate and people. In four to six sentences say who wrote it, for whom, why, and how you would check it.',
          starter: 'Augustus said he gave power back.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names Augustus', uses: 'augustus', flags: 'i' },
            { name: 'Says who it was for', uses: 'audience|readers|romans|public|senate|provinces', flags: 'i' },
            { name: 'Says what he wanted', uses: 'wanted|aim|purpose|hoped|image|persuade|show', flags: 'i' },
            { name: 'Says how to check it', uses: 'check|compare|other|evidence|sources|corroborat', flags: 'i' },
          ],
          hints: [
            'Start with the author: Augustus wrote it about himself.',
            'Next the audience and the aim: Romans and provincials, and a picture of his rule as service.',
            'End with the check: compare it with Tacitus, coins and other evidence.',
          ],
          solution: 'Augustus wrote the Res Gestae himself, so it is his own account of his life. He meant it for the Roman public and the people of the provinces, who would read it carved in stone. He wanted them to see his rule as service to the Republic. A historian should therefore treat it as evidence of his message. To test the claim that he gave power back, I would compare it with Tacitus, coins and other sources.',
          review: 'Look for author, audience and aim kept apart, and a real check by another source. Praise noticing that the text is still valuable as evidence of his message; ask for a named second source if the check is vague.',
          after: 'Good. You treated it as evidence of a viewpoint, neither gospel nor rubbish.',
        },
      },
    ],
    recap: [
      'Ask three questions of every source: who wrote it, for whom and why.',
      'Distance matters, but later is not always worse; ask what the author could know.',
      'Corroborate: a second, independent source or an object makes a claim stronger.',
      'A viewpoint is not a reason to discard a source; it tells you how to use it.',
    ],
    words: [
      { term: 'primary source', means: 'evidence made at the time, such as a letter, coin or inscription' },
      { term: 'secondary source', means: 'a later account by someone studying the evidence' },
      { term: 'audience', means: 'the people a text or object was made for' },
      { term: 'corroborate', means: 'to confirm a claim with a second, independent source' },
      { term: 'Res Gestae', means: 'the account of his own deeds that Augustus had carved in public' },
    ],
    homework: {
      deed: 'Fill out a three-question source card for one ancient passage',
      how: '1) Find a short passage, a paragraph or less, from an ancient author in a free translation, such as Thucydides on his speeches or the opening of Herodotus. 2) Make a note with the headings Author, Audience, Aim, Distance. 3) Fill each in, using a reference such as an encyclopedia for facts about the author. 4) Add one thing the passage can tell us and one thing it cannot. 5) Save the note.',
      link: 'https://www.perseus.tufts.edu/',
    },
  },
  {
    id: 'hist201-6',
    title: 'Dates, timelines and cause chains',
    minutes: 13,
    goals: [
      'Do BCE and CE date arithmetic without the missing-year-zero mistake',
      'Build a timeline that shows spans, not just points',
      'Separate a deep cause from a trigger in a chain of events',
    ],
    steps: [
      {
        say: 'Dates are history’s skeleton: get one wrong and a story shifts. Today we practice counting years, placing events and tracing causes.',
        board: {
          title: 'HIST 201 · Lesson 6: Dates and causes',
          lines: [
            'BCE counts down to 1 BCE, then 1 CE: there is no year 0',
            'Centuries are numbered the same way',
            'A timeline shows spans as well as points',
            'Causes: deep ones, triggers and results',
          ],
        },
      },
      {
        say: 'Year one is 1 CE, and the year before it is 1 BCE. There is no year zero. That one fact causes most date mistakes across the BCE and CE line.',
        board: {
          title: 'Counting across BCE and CE',
          lines: [
            'Both BCE: bigger number is earlier; subtract',
            'Both CE: bigger number is later; subtract',
            'Across the line: add the two, then subtract 1',
            'Example: 27 BCE to 14 CE is 27 + 14 − 1 = 40 years',
          ],
        },
      },
      {
        say: 'Why subtract one? Count from 27 BCE to 1 BCE: that is 26 years. One more year gets you to 1 CE. Then 13 more to reach 14 CE. 26 + 1 + 13 is 40.',
      },
      {
        say: 'Centuries work the same way. The 5th century BCE is the years 500 to 401 BCE. The 1st century CE is the years 1 to 100.',
        board: {
          title: 'Centuries',
          lines: [
            '5th century BCE: 500–401 BCE (Athens’s golden age)',
            '4th century BCE: 400–301 BCE',
            '1st century BCE: 100–1 BCE (Caesar, Augustus)',
            '1st century CE: 1–100 CE (the Colosseum opens, 80 CE)',
          ],
        },
      },
      {
        check: {
          ask: 'Which year belongs to the 4th century BCE?',
          replies: ['431 BCE', '404 BCE', '338 BCE', '476 CE'],
          right: 2,
          why: 'The 4th century BCE runs from 400 to 301 BCE. 431 and 404 BCE are in the 5th century BCE; 476 CE is in the 5th century CE.',
        },
      },
      {
        solve: {
          title: 'How long did the western empire last?',
          prompt: 'Count from 27 BCE, when Augustus became emperor, to 476 CE, when the last western emperor was deposed. How many years is that?',
          answer: 502,
          unit: 'years',
          hints: [
            'The dates are on opposite sides of the BCE and CE line.',
            'Add 27 and 476, then subtract 1 because there is no year 0.',
            '27 + 476 = 503. Subtract 1.',
          ],
          solution: 'The dates cross the BCE/CE line, so add them and subtract 1 for the missing year zero: 27 + 476 − 1 = 502 years.',
          after: 'Five centuries. Notice that forgetting the missing zero would have made it 503.',
        },
      },
      {
        say: 'A span and a date are different things. “The Republic lasted 482 years” uses 509 BCE and 27 BCE. Always know which two dates you used.',
      },
      {
        lab: {
          title: 'The timeline wall: building a timeline',
          at: 2,
          intro: 'Come to the timeline wall. Dara has pinned cards in a jumble. Let us put them in order and spot what is wrong.',
          steps: [
            {
              do: 'Order three cards',
              ask: 'Cards read: Marathon 490 BCE, Caesar killed 44 BCE, Peloponnesian War starts 431 BCE. Which order is earliest to latest?',
              replies: [
                'Marathon, Peloponnesian War, Caesar',
                'Caesar, Marathon, Peloponnesian War',
                'Peloponnesian War, Marathon, Caesar',
              ],
              right: 0,
              why: 'Bigger BCE number first: 490, then 431, then 44. Caesar’s murder comes more than four centuries after Marathon.',
            },
            {
              do: 'Measure the Second Punic War’s turning point',
              ask: 'Hannibal won at Cannae in 216 BCE and lost at Zama in 202 BCE. How many years between?',
              replies: ['14 years', '18 years', '418 years'],
              right: 0,
              why: 'Both BCE: 216 − 202 = 14 years. Fourteen years from Hannibal’s greatest win to his defeat.',
            },
            {
              do: 'Spot the wrong card',
              ask: 'One pin says: Hannibal crosses the Alps, 218 CE. What is wrong?',
              replies: [
                'It should be 218 BCE, long before the empire',
                'It should be 218 CE, but later',
                'Nothing: Hannibal lived under emperors',
              ],
              right: 0,
              why: 'Hannibal fought Rome in the 200s BCE. A missing letter moves an event by more than four centuries. Always write BCE or CE.',
            },
            {
              do: 'Draw a span, not a dot',
              see: 'Dara stretches red thread from 431 to 404 BCE. A war is a span. A thread shows overlaps, such as the plague that struck Athens in 430 BCE falling inside the war.',
            },
          ],
          record: 'In your own words: why is a timeline of spans more useful than a list of dates?',
          after: 'Good. Spans show what overlapped, and overlaps are where causes hide.',
        },
      },
      {
        say: 'Now to practice the other skill. Dates tell you when. Causes tell you why, and why is the harder question.',
      },
      {
        say: 'Now causes. A good historian separates deep causes from triggers. A deep cause builds for years. A trigger is the spark that sets it off.',
        board: {
          title: 'Cause chains',
          lines: [
            'Deep cause: a long-running pressure',
            'Trigger: the event that sets things off',
            'Result: what happened next',
            'Arrows should show how, not just “and then”',
          ],
        },
      },
      {
        say: 'Try this on a story you know. A fire starts from a spark, but it spreads because the wood was dry. Both matter, in different ways.',
      },
      {
        say: 'Thucydides did this. He wrote that the truest cause of the Peloponnesian War was the growth of Athenian power and the fear it caused in Sparta.',
      },
      {
        say: 'The quarrels at Corcyra and Potidaea were the open disputes that pulled the cities into war. Spark, not the deep cause.',
      },
      {
        check: {
          ask: 'A drought alone did not cause a famine, but it hit a country already short of grain. In a cause chain, the drought is most like what?',
          replies: [
            'A deep cause that built over years',
            'A trigger that set off an existing problem',
            'The result',
            'A source',
          ],
          right: 1,
          why: 'The shortage was the deep cause. The drought was the spark that turned it into a crisis. Two causes, two different jobs.',
        },
      },
      {
        say: 'Three traps. “After this, so because of this” confuses sequence with cause. One-cause stories ignore the rest. Hindsight makes it look inevitable.',
        board: {
          title: 'Cause-chain traps',
          lines: [
            'After does not mean because',
            'Real events have many causes, not one',
            'Hindsight: it was not inevitable to the people living it',
            'Test: remove a cause. Would the result still happen?',
          ],
        },
      },
      {
        say: 'You can test a chain by taking one link out. If the war still happens without the trigger, the trigger was only a spark among many.',
      },
      {
        note: {
          prompt: 'In your own words: pick one event from this course and name a deep cause, a trigger and a result.',
          example: 'Caesar crossing the Rubicon: deep cause loyal armies, trigger the Senate’s order, result civil war.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Separate the spark from the fuel',
          kind: 'write',
          prompt: 'In four to six sentences explain why the Peloponnesian War began. Name a deep cause and a trigger, and keep them apart.',
          starter: 'The war began because of a fight.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names Athens and Sparta', count: 'athen|sparta', flags: 'i', min: 2 },
            { name: 'Gives the deep cause: power, fear, rivalry', uses: 'fear|power|growth|rival', flags: 'i' },
            { name: 'Names a trigger or spark', uses: 'trigger|spark|immediate|Corcyra|Potidaea|dispute', flags: 'i' },
          ],
          hints: [
            'Start with the deep cause: Athens grew stronger and Sparta feared it.',
            'Next the trigger: disputes over Corcyra and Potidaea.',
            'End by saying why the spark mattered only because the fuel was there.',
          ],
          solution: 'Thucydides argued that the truest cause of the Peloponnesian War was the growth of Athenian power and the fear it caused in Sparta. That was the deep cause. The immediate triggers were disputes over Corcyra and Potidaea, which pulled both sides toward war. Neither quarrel alone would have led to a war of 27 years. The spark mattered only because the fuel was already there.',
          review: 'Look for the deep cause and the trigger kept apart and named. Praise pointing out that the war was not inevitable; ask for a trigger if the answer names only the underlying fear.',
          after: 'Good. Spark and fuel: that is how a historian talks about causes.',
        },
      },
    ],
    recap: [
      'There is no year 0: across BCE and CE, add the years and subtract 1.',
      'The 5th century BCE is 500 to 401 BCE; always write BCE or CE.',
      'A timeline of spans shows what overlapped, and overlaps suggest causes.',
      'Separate deep causes from triggers, and test a cause by removing it.',
    ],
    words: [
      { term: 'BCE', means: 'before the common era; the counting of years backward to 1 BCE' },
      { term: 'CE', means: 'the common era; the years from 1 CE forward' },
      { term: 'century', means: 'one hundred years; the 5th century BCE is 500–401 BCE' },
      { term: 'span', means: 'a stretch of time with a start and an end, like a war' },
      { term: 'deep cause', means: 'a long-running pressure that makes an event likely' },
      { term: 'trigger', means: 'the event that sets off a crisis already building' },
    ],
    homework: {
      deed: 'Build a ten-event timeline with spans and one cause arrow',
      how: '1) Open a spreadsheet or take a sheet of paper and list ten events from lessons 1 to 4 with their dates, writing BCE or CE every time. 2) Put them in order, earliest first. 3) Add a column for how many years each lies after the one before, using the rule from today. 4) Mark at least two spans, such as the Peloponnesian War. 5) Draw one arrow from a deep cause to a trigger to a result. 6) Save it.',
    },
  },
  {
    id: 'hist201-7',
    title: 'Comparing Athens, Sparta and Rome with evidence',
    minutes: 14,
    goals: [
      'Compare two or three societies on the same criteria',
      'Weigh how good the evidence is for each side of a comparison',
      'Avoid stereotypes and unfair pairings',
    ],
    steps: [
      {
        say: 'Comparison is the most common thing history students are asked to do, and the easiest to do badly. Today we do it well, with evidence.',
        board: {
          title: 'HIST 201 · Lesson 7: Fair comparison',
          lines: [
            'Pick criteria first, then look at each case',
            'Weigh the evidence for each side',
            'Compare like with like',
            'Watch for stereotypes',
          ],
        },
      },
      {
        say: 'A bad comparison picks facts that suit a view. A good one chooses the questions first and asks every case the same ones.',
        board: {
          title: 'A method for comparing',
          lines: [
            '1. Choose criteria: who, how, why',
            '2. Gather evidence for each case on each criterion',
            '3. Rate how strong that evidence is',
            '4. Say what is alike, what differs, and why',
          ],
        },
      },
      {
        say: 'Let us practice the method on one criterion, and then on the quality of the evidence behind it.',
      },
      {
        say: 'Keep each criterion narrow. “Who could vote” is a question evidence can answer. “Which was the better society” is not.',
      },
      {
        say: 'Our criterion today: who could become a citizen? At Athens, a law proposed by Pericles in 451 BCE said a man needed two Athenian parents.',
      },
      {
        say: 'Notice the word “two.” It made Athenian citizenship a matter of birth, and it shut out the children of foreign mothers.',
      },
      {
        say: 'Rome did differently. It often gave defeated Italian peoples citizenship, partial or full, and freed slaves became citizens, with some limits.',
      },
      {
        say: 'In 212 CE Caracalla extended citizenship to almost every free person in the empire. Spartans, by contrast, guarded a small circle of full citizens.',
        board: {
          title: 'Who could become a citizen?',
          lines: [
            'Athens: two Athenian parents (Pericles’s law, 451 BCE)',
            'Athens: freed slaves became metics, not citizens',
            'Sparta: a small circle of Spartiates by birth and training',
            'Rome: grew by adding peoples; freedmen’s sons could be citizens',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is a fair comparison of Athens and Rome on citizenship?',
          replies: [
            'Rome was better than Athens',
            'Athens limited citizenship by birth, while Rome kept adding new citizens as it grew',
            'Athens was a democracy and Rome was not interesting',
            'Both let everyone vote',
          ],
          right: 1,
          why: 'A fair comparison names the same criterion for both and states a difference evidence supports. “Better” is a verdict, not a comparison.',
        },
      },
      {
        solve: {
          title: 'How old was Pericles’s law?',
          prompt: 'Pericles’s citizenship law dates to 451 BCE. The Peloponnesian War began in 431 BCE. How many years before the war was the law?',
          answer: 20,
          unit: 'years',
          hints: [
            'Both dates are BCE, so subtract the smaller from the larger.',
            '451 minus 431.',
          ],
          solution: 'Both years are BCE, so subtract: 451 − 431 = 20 years. The law was passed a generation before the war, at Athens’s height.',
          after: 'Twenty years: Athens was already narrowing citizenship before the war began.',
        },
      },
      {
        say: 'Now evidence quality. Sparta is the hard case: most of what we read was written by outsiders, mostly Athenians, or by Greeks long after.',
      },
      {
        say: 'Plutarch wrote of the lawgiver Lycurgus centuries after. Historians speak of a “Spartan mirage,” a tidy image that outsiders built.',
        board: {
          title: 'Rating the evidence',
          lines: [
            'Insider or outsider? A Spartan’s own voice is rare',
            'At the time, or centuries after?',
            'Praise or criticism: what did the author want?',
            'Objects and inscriptions can check the texts',
          ],
        },
      },
      {
        check: {
          ask: 'A writer says every Spartan child was raised exactly as one famous text describes. What should you ask first?',
          replies: [
            'Whether it sounds exciting',
            'Who wrote it, when, and what they could know about Sparta',
            'How many pages it takes',
            'Whether Athens agrees',
          ],
          right: 1,
          why: 'Distance and viewpoint come first. A late, outside writer can still be useful, but the claim needs checking against other evidence.',
        },
      },
      {
        lab: {
          title: 'The great globe: comparing like with like',
          at: 1,
          intro: 'Come to the great globe. Size is part of any comparison, and it is easy to compare the wrong things. Let us look.',
          steps: [
            {
              do: 'Find Attica and Laconia',
              see: 'Athens’s land, Attica, is a small peninsula. Sparta’s land, Laconia, lies in the south, and Sparta also conquered Messenia to the west, so it held far more land than Athens.',
            },
            {
              do: 'Ask what more land meant',
              ask: 'What did Sparta gain by holding Messenia’s land?',
              replies: [
                'More farmland worked by helots, freeing citizens for the army',
                'A great harbor for a fleet',
                'Control of Persia',
              ],
              right: 0,
              why: 'The conquered Messenians became helots and farmed for Sparta. That labor is what let Spartan citizens train full time.',
            },
            {
              do: 'Find the Roman Empire around 117 CE',
              see: 'At its largest the empire ringed the Mediterranean, from Britain to Mesopotamia. Romans called the Mediterranean “our sea.”',
            },
            {
              do: 'Check the pairing',
              ask: 'Which comparison is unfair?',
              replies: [
                'Athens in 430 BCE with the whole Roman Empire in 117 CE',
                'Athens’s empire with Rome’s empire',
                'Athens’s citizenship rules with Rome’s',
              ],
              right: 0,
              why: 'A single city-state and a world empire differ in size and age. Compare the city of Athens with the city of Rome, or empire with empire.',
            },
          ],
          record: 'In your own words: what makes a pairing unfair, and how do you fix it?',
          after: 'Good. Choose cases that can really be set side by side.',
        },
      },
      {
        say: 'Three traps. Stereotypes, like “Spartans all warriors.” Unequal sources. And false symmetry, as if every difference counted equally.',
        board: {
          title: 'Checklist: is my comparison fair?',
          lines: [
            'Same criteria for every case?',
            'Evidence named for each side?',
            'Weak evidence admitted, not hidden?',
            'Differences explained, not just listed?',
          ],
        },
      },
      {
        say: 'Fair comparison does not mean agreeing that every society was alike. It means the differences you claim are ones the evidence can support.',
      },
      {
        explain: {
          ask: 'In your own words: how do you build a fair comparison of two ancient societies?',
          look: ['criteria', 'evidence', 'same', 'source', 'stereotype', 'difference'],
          model: 'Choose the questions first, ask every society the same ones, gather evidence for each, rate how good the evidence is, and explain why the differences exist. Avoid stereotypes and unfair pairings.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Compare citizenship at Athens and Rome',
          kind: 'write',
          prompt: 'In four to six sentences compare how Athens and Rome treated citizenship. Name both cities, give one likeness or difference, and say what evidence you would use.',
          starter: 'Athens and Rome had citizens.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 40 and 140 words', words: [40, 140] },
            { name: 'Names Athens and Rome', count: 'athens|rome|roman', flags: 'i', min: 2 },
            { name: 'Uses the word citizen', uses: 'citizen', flags: 'i' },
            { name: 'Says how they differ or are alike', uses: 'whereas|while|but|however|unlike|both|alike|differ', flags: 'i' },
            { name: 'Names evidence or a source', uses: 'law|evidence|source|inscription|Pericles|Caracalla|text', flags: 'i' },
          ],
          hints: [
            'Say what each city required of a citizen.',
            'Use a contrast word such as “whereas” to set the two side by side.',
            'End with the evidence: Pericles’s law for Athens, Caracalla’s edict for Rome.',
          ],
          solution: 'Athens limited citizenship to men born to two Athenian parents, a rule Pericles’s law set in 451 BCE. Rome, however, kept adding citizens as it grew, and freed slaves’ sons could become citizens. Both cities used citizenship to decide who joined public life, but Rome opened it far wider. The evidence comes from laws and from later writers, so I would check each claim against more than one source.',
          review: 'Look for the same criterion applied to both and a concrete difference. Praise naming the kind of evidence; ask for a contrast word or a source if the paragraph only lists facts side by side.',
          after: 'That is a fair comparison: same question, evidence named, a difference explained.',
        },
      },
    ],
    recap: [
      'Choose criteria first, then ask every case the same questions.',
      'Athens narrowed citizenship by birth, while Rome kept adding citizens as it grew.',
      'Rate the evidence: Sparta is mostly seen through outsiders and later writers.',
      'Compare like with like, and avoid stereotypes and false symmetry.',
    ],
    words: [
      { term: 'criterion', means: 'a question you ask of every case in a comparison' },
      { term: 'stereotype', means: 'a simple, fixed picture of a whole group that ignores the facts' },
      { term: 'Spartan mirage', means: 'historians’ name for the tidy image of Sparta built by outsiders' },
      { term: 'Pericles’s law', means: 'the 451 BCE rule that Athenian citizens needed two Athenian parents' },
      { term: 'edict of Caracalla', means: 'the 212 CE grant of citizenship to nearly all free people' },
    ],
    homework: {
      deed: 'Write a fair comparison table of Athens, Sparta and Rome',
      how: '1) In a spreadsheet or on paper, make a table with three columns, Athens, Sparta and Rome. 2) Make four rows of criteria: who could be a citizen, who did the farm work, how decisions were made, how it grew. 3) Fill each cell from your notes, naming the source. 4) Mark each cell strong, medium or weak evidence. 5) Write three sentences: one likeness, one difference, and which cell you trust least and why.',
    },
  },
  {
    id: 'hist201-8',
    title: 'Numbers, maps and what evidence cannot say',
    minutes: 14,
    goals: [
      'Handle the numbers in ancient sources with care',
      'Read a map’s scale and shape without being fooled',
      'Say what the evidence cannot tell us, not only what it can',
    ],
    steps: [
      {
        say: 'Ancient writers love big numbers. Today we learn to check numbers, read maps and admit what we do not know.',
        board: {
          title: 'HIST 201 · Lesson 8: Numbers and gaps',
          lines: [
            'Ancient numbers are often exaggerated',
            'Ask: who counted, and how could they know?',
            'Maps stretch some shapes and shrink others',
            'Silence is not proof, and survival is not random',
          ],
        },
      },
      {
        say: 'Herodotus says Xerxes led an army of millions into Greece. Modern historians think it was far smaller. The supplies alone could not have fed millions.',
      },
      {
        say: 'Why exaggerate? Big numbers made a victory greater and a defeat easier to bear. A writer’s aim shapes the figures, as it shapes everything else.',
      },
      {
        say: 'Look at the Battle of Marathon. Herodotus says 6,400 Persians died and 192 Athenians. Let us work out what that says.',
      },
      {
        solve: {
          title: 'The Marathon ratio',
          prompt: 'Herodotus gives 6,400 Persian dead and 192 Athenian dead at Marathon. About how many Persian dead for each Athenian one? Round to a whole number.',
          answer: 33,
          tolerance: 0.5,
          unit: 'to 1',
          hints: [
            'Divide the Persian dead by the Athenian dead.',
            '6,400 ÷ 192.',
            '192 × 30 = 5,760. How many more times does 192 fit into the rest?',
          ],
          solution: '6,400 ÷ 192 = 33.3, so about 33 Persian dead for every Athenian dead. A ratio that lopsided is a warning sign: it suits a victory story.',
          after: 'Thirty-three to one. When a number is that neat and that flattering, ask who gave it and why.',
        },
      },
      {
        say: 'So the habit is simple: read a number, then ask who counted. A number is a claim, and it needs checking like any other.',
      },
      {
        say: 'We cannot say the figure is false. It may rest on a count of the dead the Athenians made. But the exact figures and the tidy ratio call for care.',
        board: {
          title: 'A checklist for ancient numbers',
          lines: [
            'Who gave the number, and what could they know?',
            'Is it round, huge or suspiciously exact?',
            'Does it flatter the author’s side?',
            'Can other evidence check it: food, ships, ground?',
          ],
        },
      },
      {
        check: {
          ask: 'An ancient writer says an enemy army had five million men. What is the best first step?',
          replies: [
            'Accept it because he was there',
            'Reject it because it is old',
            'Ask how such a number could be counted and fed, and look for other evidence',
            'Add it to a total with the other sources',
          ],
          right: 2,
          why: 'Test a number against what could be counted, fed and moved. It may point to a large army without being a true count.',
        },
      },
      {
        say: 'Some numbers are better. Augustus’s Res Gestae reports counts of Roman citizens: 4,063,000 in 28 BCE and 4,937,000 in 14 CE.',
      },
      {
        say: 'Even these have a catch. Scholars still debate who was counted, men only, or women and children too. So we use the change cautiously.',
      },
      {
        solve: {
          title: 'The growth of the count',
          prompt: 'Augustus reports 4,063,000 citizens counted in 28 BCE and 4,937,000 in 14 CE. By how many did the count grow?',
          answer: 874000,
          unit: 'citizens',
          hints: [
            'Subtract the earlier count from the later one.',
            '4,937,000 minus 4,063,000.',
            'Subtract the millions and then the thousands.',
          ],
          solution: '4,937,000 − 4,063,000 = 874,000. The count grew by about 874,000 over some 41 years, but how the counts were made is debated.',
          after: 'A useful number, with a warning label: what was counted?',
        },
      },
      {
        say: 'Numbers are one place to be careful. Maps are another.',
      },
      {
        say: 'Maps have their own tricks. The great globe shows the true shape of the Earth, but flat maps stretch things. Scale tells you how far a line really is.',
        board: {
          title: 'Reading a map',
          lines: [
            'Scale: how many real kilometers a centimeter stands for',
            'Projection: a flat map must distort some shapes or sizes',
            'Ancient maps were often sketches, not measured surveys',
            'Trust measured distances more than a map’s drawing',
          ],
        },
      },
      {
        lab: {
          title: 'The great globe: scale and distance',
          at: 1,
          intro: 'Come to the great globe. Dara has a length of string and a flat map beside the globe. Let us measure.',
          steps: [
            {
              do: 'Find Rome and Carthage',
              see: 'Rome and Carthage face each other across the sea, about 600 kilometers apart, with Sicily in the middle.',
            },
            {
              do: 'Use the flat map’s scale',
              ask: 'The flat map says 1 centimeter is 150 kilometers. How long a string for 600 kilometers?',
              replies: ['4 centimeters', '9 centimeters', '90 centimeters'],
              right: 0,
              why: '600 ÷ 150 = 4. Divide the real distance by the scale to get the length on the map.',
            },
            {
              do: 'Compare Greenland and Africa on the flat map',
              see: 'On the common flat map Greenland looks as big as Africa, though Africa is about fourteen times larger. Flat maps stretch the far north and south.',
            },
            {
              do: 'Choose a tool for the job',
              ask: 'To compare the true sizes of lands, which is better?',
              replies: [
                'The globe, or a map made to keep areas true',
                'Any flat map',
                'A sketch from memory',
              ],
              right: 0,
              why: 'Every flat map bends something. Pick a map built for the question: true area, true direction or true distance.',
            },
          ],
          record: 'In your own words: why do you need to read a map’s scale and type before you trust its picture?',
          after: 'Good. A map is an argument about the world, so ask what it chose to keep true.',
        },
      },
      {
        say: 'Now what evidence cannot say. Silence is a trap: a writer who never mentions something has not shown it did not happen.',
      },
      {
        say: 'Roman authors say little about women’s work. Yet at Pompeii an inscription names Eumachia, a priestess, who paid for a large building in the forum.',
        board: {
          title: 'What evidence cannot say',
          lines: [
            'Silence is not proof of absence',
            'What survived is not a fair sample: stone outlasts papyrus',
            'The rich and powerful left most of the records',
            'Say “we do not know” when that is true',
          ],
        },
      },
      {
        check: {
          ask: 'Most surviving ancient writing was made by educated, wealthy men. What is the risk?',
          replies: [
            'None: they wrote about everyone equally',
            'We may mistake their view for everyone’s',
            'Their writing was not copied',
            'It proves they were wrong',
          ],
          right: 1,
          why: 'Survival is uneven. Ordinary lives show up in objects and scratched walls, so a careful historian says whose voice we hear and whose is missing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you treat a number or a silence in an ancient source?',
          look: ['number', 'check', 'silence', 'evidence', 'survive', 'know'],
          model: 'I ask who gave the number and how they could know, then check it against other evidence. Silence does not prove something did not happen, and what survives is a lopsided sample. I say when we do not know.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'What can we not say?',
          kind: 'write',
          prompt: 'Herodotus says 6,400 Persians and 192 Athenians died at Marathon. In four to six sentences say how far you trust it, why, and what would help check it.',
          starter: 'The number is true.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Names Herodotus', uses: 'herodotus', flags: 'i' },
            { name: 'Says how far to trust it', uses: 'trust|doubt|cautious|careful|uncertain|suspicious|estimate', flags: 'i' },
            { name: 'Gives a reason', uses: 'because|neat|exact|victory|flatter|lopsided|count', flags: 'i' },
            { name: 'Names a way to check', uses: 'check|other|evidence|archaeolog|compare|source', flags: 'i' },
          ],
          hints: [
            'Say that Herodotus is our main source but not an eyewitness count.',
            'Explain why the numbers are suspicious: very exact, very lopsided, flattering to the winners.',
            'End with a check: archaeology, such as the burial mound at Marathon, or other writers.',
          ],
          solution: 'Herodotus is our main source for Marathon, but I would trust his casualty numbers only with caution. The figures are very exact and very lopsided, and they flatter the winners, which makes me suspicious that they are an estimate. Nobody can say how they were counted. To check them I would compare other writers and look at archaeological evidence such as the burial mound at Marathon. Until then I would say the battle was a clear Greek victory and leave the exact count open.',
          review: 'Look for measured trust, a reason tied to the numbers, and a named way to check. Praise saying what can still be claimed; ask for a reason if the answer only says “I doubt it.”',
          after: 'Good. You kept what the evidence supports and left open what it cannot.',
        },
      },
    ],
    recap: [
      'Ask who gave an ancient number and how they could know; huge, neat or flattering numbers call for care.',
      'Even useful figures, like Augustus’s census counts, carry debates about what was counted.',
      'Read a map’s scale and projection: every flat map distorts something.',
      'Silence proves nothing, and survival is uneven, so say what we do not know.',
    ],
    words: [
      { term: 'scale', means: 'how a distance on a map matches the real distance' },
      { term: 'projection', means: 'the method that flattens the globe onto a map, and bends some shapes' },
      { term: 'argument from silence', means: 'wrongly concluding that something did not happen because a source is silent' },
      { term: 'survival bias', means: 'the skew from only some things lasting, so the record is lopsided' },
      { term: 'census', means: 'an official count of the people of a state' },
    ],
    homework: {
      deed: 'Fact-check one big number about ancient Greece or Rome',
      how: '1) Find a number in a popular article, book or film about Sparta or Rome, such as an army size, a crowd or a population. 2) Write down exactly what it claims. 3) Find what an ancient source says and what a modern reference book or encyclopedia says. 4) Note whether they agree and why they may not. 5) Write three sentences: how far you trust the number and what would help check it. 6) Save the note.',
      link: 'https://www.britannica.com/',
    },
  },
  {
    id: 'hist201-9',
    title: 'The museum educator: writing a gallery label',
    minutes: 13,
    goals: [
      'Read a museum’s catalogue entry for a Greek or Roman object',
      'Write a short, plain, accurate gallery label with a credit line',
      'Say honestly what is known and what is not, including provenance',
    ],
    steps: [
      {
        say: 'Unit three is about work. Today you are a museum educator, the person who turns a scholar’s notes into words a visitor will actually read.',
        board: {
          title: 'HIST 201 · Lesson 9: The gallery label',
          lines: [
            'The job: turn a curator’s record into a short label',
            'Tools: the catalogue entry, a style guide, a credit line',
            'Standards: plain words, accurate, honest about doubt',
            'Result: a label and a note back to the curator',
          ],
        },
      },
      {
        say: 'Your case: the curator sends a record for a clay jar made in Athens, painted with a warrior and the goddess Athena. It goes in a case Monday.',
      },
      {
        say: 'A catalogue record is the museum’s file on one object. It holds a handful of fields, and every label starts from them.',
        board: {
          title: 'A catalogue entry',
          lines: [
            'Title and accession number: the object’s ID in the museum',
            'Culture and place: Greek, made in Athens',
            'Date: “ca. 520 BCE”, where ca. means circa, “around”',
            'Medium: terracotta, which is baked clay',
            'Provenance: the object’s record of owners over time',
          ],
        },
      },
      {
        say: 'The style is called black-figure: figures drawn in black on red clay, with details scratched through. Athens led this craft in the 500s BCE.',
      },
      {
        say: 'Now the style rules. Most labels run fifty to seventy-five words. Visitors read standing up, often in dim light, with a group waiting behind them.',
        board: {
          title: 'Label standards',
          lines: [
            'About 50–75 words; one main idea',
            'Start with what the visitor sees or does, not the date',
            'Short sentences, active verbs, no unexplained jargon',
            'Say “may have” where the evidence is not certain',
            'Credit line: object, date, place, how the museum got it',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line best suits a gallery label for the jar?',
          replies: [
            'This amazing masterpiece is simply beautiful.',
            'Black-figure ware is an Attic ceramic fabric of the late Archaic period.',
            'The painter scratched Athena’s spear into the black paint with a sharp tool.',
            'Catalogue number twelve.',
          ],
          right: 2,
          why: 'It starts with something a visitor can see, uses plain words and tells how it was made. The first line is hype, the second is jargon, the last tells nothing.',
        },
      },
      {
        lab: {
          title: 'The demonstration table: a catalogue entry',
          at: 0,
          intro: 'Come to the demonstration table. Dara has the jar’s catalogue card. Let us read it the way a museum educator does.',
          steps: [
            {
              do: 'Read the date line',
              see: 'It says “ca. 520 BCE.” Ca. means circa, “around.” Style gives a range, not a birthday, so museums hedge the date.',
            },
            {
              do: 'Read the medium line',
              ask: 'The card says terracotta. What does that tell the visitor?',
              replies: ['It is a fired clay object', 'It is carved marble', 'It is cast bronze'],
              right: 0,
              why: 'Terracotta means baked clay, the usual material for Greek jars and cups. Say “clay” on the label.',
            },
            {
              do: 'Read the provenance line',
              see: 'Provenance lists the owners over time, from a collector to the museum’s purchase. Gaps in that history are a red flag the curator must explain.',
            },
            {
              do: 'Weigh a claim for the label',
              ask: 'The card says “possibly used at drinking parties called symposia.” How should the label say it?',
              replies: [
                'It was used at symposia.',
                'It may have been used at drinking parties called symposia.',
                'Nobody knows anything about it.',
              ],
              right: 1,
              why: 'Keep the card’s hedge. “May have” says what the evidence supports and no more.',
            },
          ],
          record: 'In your own words: why does a museum write “ca.” and “may have” rather than flat statements?',
          after: 'Good. Honest hedging is not weakness; it is exactly what the evidence allows.',
        },
      },
      {
        say: 'Before we write, one more habit: read the record twice. The first time for facts, the second for every place it says “possibly.”',
      },
      {
        say: 'One more thing a museum owes visitors: honesty about where an object came from. Looted antiquities are a real problem.',
      },
      {
        say: 'A 1970 UNESCO convention set rules against the illicit trade in cultural property. Museums now check provenance, and say “unknown” when it is.',
      },
      {
        check: {
          ask: 'The record’s provenance field is empty for the years before 1990. What does a careful educator do?',
          replies: [
            'Leave the gap off the label and tell nobody',
            'Write a plausible history to fill it',
            'Flag the gap to the curator and never invent a past',
            'Remove the object from the case',
          ],
          right: 2,
          why: 'An invented history is a falsehood. The educator flags the gap, and the curator and registrar decide what can be said.',
        },
      },
      {
        solve: {
          title: 'How far before Marathon?',
          prompt: 'The jar is dated ca. 520 BCE. The Battle of Marathon was in 490 BCE. About how many years before Marathon was the jar made?',
          answer: 30,
          unit: 'years',
          hints: [
            'Both dates are BCE, so subtract the smaller number from the larger.',
            '520 minus 490.',
          ],
          solution: 'Both years are BCE, so subtract: 520 − 490 = 30 years. A visitor might like to know the jar was made in the generation before the Persian wars.',
          after: 'Thirty years. A good label gives visitors something to hang the date on.',
        },
      },
      {
        say: 'Why does this matter to a museum? Because a label is a public statement, and thousands of people will take it as true.',
      },
      {
        say: 'So an educator treats a label like a small piece of reporting: sourced, checked and signed off by someone who knows the object.',
      },
      {
        say: 'Mistakes labels often make: a precise date where the record says “ca.,” a guess stated as fact, and jargon the visitor cannot look up.',
      },
      {
        say: 'When the draft is done, you send it to the curator with a short note listing what you used and what you want checked.',
        board: {
          title: 'The handoff note',
          lines: [
            'The label text and its word count',
            'The fields you drew each fact from',
            'What you hedged, and why',
            'Questions for the curator: date range, provenance',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: what makes a label good, and what is one thing a good educator will not write?',
          example: 'Plain words, one idea, honest hedging. She will not invent a provenance.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the label',
          kind: 'write',
          prompt: 'Write a gallery label of 45 to 85 words for a two-handled clay jar made in Athens about 520 BCE, painted in black figures with a warrior and Athena. Plain words, no hype.',
          starter: 'A nice old vase.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 45 and 85 words', words: [45, 85] },
            { name: 'Gives the date with BCE', uses: 'BCE', flags: 'i' },
            { name: 'Names Athens or Greek', uses: 'athens|greek', flags: 'i' },
            { name: 'Says how it was made or used', uses: 'painted|made|clay|used|shows|jar|vase', flags: 'i' },
            { name: 'No hype words', lacks: 'amazing|stunning|masterpiece|breathtaking', flags: 'i' },
          ],
          hints: [
            'Open with something a visitor can see: the jar, its painting.',
            'Add how it was made and one thing it shows, in short sentences.',
            'Give the date with “about” or “ca.” and end with what the evidence cannot tell us.',
          ],
          solution: 'This clay jar was made in Athens about 520 BCE. Its painter drew a warrior and the goddess Athena in black figures on red clay, then scratched in the details with a sharp tool. Jars of this shape held wine, oil or water. The scene shows what Athenians chose to honor: strength and their city’s own goddess. We do not know who owned it. The museum’s records can tell us only a little about its first owners.',
          review: 'Look for plain words, the date hedged, something visible to start with and honesty about what is unknown. Praise the label that avoids hype; ask for a date or a material if one is missing.',
          after: 'That would read well in a case. Short, plain and honest.',
        },
      },
    ],
    recap: [
      'A label starts from the catalogue entry: culture, date, medium and provenance.',
      'Write about 50–75 words, in plain words, starting with what the visitor can see.',
      'Hedge where the record hedges: “ca.” and “may have”, never an invented fact.',
      'Provenance matters: flag gaps to the curator and never invent a history.',
    ],
    words: [
      { term: 'catalogue entry', means: 'the museum’s record of one object: its date, material and history' },
      { term: 'accession number', means: 'the unique ID a museum gives each object it acquires' },
      { term: 'circa', means: 'Latin for “around”, written ca. before an uncertain date' },
      { term: 'terracotta', means: 'baked clay, the usual material of Greek jars and cups' },
      { term: 'black-figure', means: 'Greek vase style: black painted figures on red clay' },
      { term: 'provenance', means: 'the recorded history of an object’s owners and finds' },
    ],
    homework: {
      deed: 'Write a 60-word label for a real Greek or Roman museum object',
      how: '1) Open an online museum collection, such as the Metropolitan Museum’s, and pick one Greek or Roman object with a photo. 2) Copy its date, material, culture and accession number into a note. 3) Write a label of 50 to 75 words that starts with what a visitor sees, in plain words, hedging where the record does. 4) Add a credit line. 5) Check whether the record lists provenance and note what it says or lacks. 6) Save the label and the note.',
      link: 'https://www.metmuseum.org/art/collection',
    },
  },
  {
    id: 'hist201-10',
    title: 'The site guide: planning a walking tour',
    minutes: 14,
    goals: [
      'Plan a timed walking tour with stops, stories and questions',
      'Keep legend and evidence apart when speaking to the public',
      'Plan for safety, access and honest answers to visitors',
    ],
    steps: [
      {
        say: 'Today you work as a site guide at a heritage site. Your job is to take a group of strangers through an ancient place and leave them glad they came.',
        board: {
          title: 'HIST 201 · Lesson 10: The site guide',
          lines: [
            'The job: a timed tour with stops, stories and questions',
            'Tools: a site plan, a run sheet, a stopwatch',
            'Standards: honest history, safety, access for all',
            'Result: a script and a run sheet for the team',
          ],
        },
      },
      {
        say: 'Think of a tour as a short story told on foot. It needs a beginning, a middle and an end, and a reason to keep walking.',
      },
      {
        say: 'Imagine your case. You have twenty minutes at the Roman Forum with a group of twenty visitors, four stops, and two minutes of walking between each.',
      },
      {
        say: 'Speakers talk at about 130 words a minute when they are telling a story to a group. So time on your feet decides how much script you can write.',
      },
      {
        solve: {
          title: 'How many words a stop?',
          prompt: 'A 20-minute tour has 4 stops and 3 walks of 2 minutes between them. You speak at 130 words a minute for the rest of the time. How many words for each stop?',
          answer: 455,
          unit: 'words',
          hints: [
            'First find how many minutes are left for talking after the walks.',
            '20 − (3 × 2) = 14 minutes of talk. Then 14 × 130 words.',
            '14 × 130 = 1,820 words in all. Divide among the 4 stops.',
          ],
          solution: 'Walking takes 3 × 2 = 6 minutes, leaving 14 minutes. 14 × 130 = 1,820 words. 1,820 ÷ 4 = 455 words a stop. In real life you would write less, to leave room for questions.',
          after: 'About 455 words, at most. Real guides write shorter and leave room for visitors.',
        },
      },
      {
        say: 'Time is the first thing beginners get wrong. They write too much, run late and rush the last stop, which should be the best.',
      },
      {
        say: 'So build the clock before the script. Work out how many words each stop can really hold.',
      },
      {
        say: 'Each stop has four parts: a place to stand, something to look at, a short story, and a question that gets the group thinking.',
        board: {
          title: 'One stop on the tour',
          lines: [
            'Where to stand: and where the group can see',
            'What to look at: one thing, not ten',
            'The story: 60–100 words, one main idea',
            'A question for the group, then a pause',
          ],
        },
      },
      {
        check: {
          ask: 'Your script says Rome was founded by Romulus in 753 BCE. What is the honest way to say it?',
          replies: [
            'Rome was founded by Romulus in 753 BCE.',
            'Roman tradition says Romulus founded the city in 753 BCE, but that is legend.',
            'Nobody lived here before Julius Caesar.',
            'Skip Rome’s beginnings entirely.',
          ],
          right: 1,
          why: 'Tell the story and label it. “Tradition says” keeps the legend while keeping you honest. Visitors like both the tale and the truth.',
        },
      },
      {
        say: 'Then come safety and access. Ancient ground is uneven, hot, steep and crowded. A good guide plans for shade, water, rest and a step-free route.',
        board: {
          title: 'Safety and access',
          lines: [
            'Count your group at every stop; keep them together',
            'Shade and water breaks; warn of uneven stone and steps',
            'Stay out of roped areas; never climb on ruins',
            'Offer a step-free route and speak facing the group',
            'Know where the first-aid point and the exits are',
          ],
        },
      },
      {
        lab: {
          title: 'The demonstration table: reading a site plan',
          at: 0,
          intro: 'Come to the demonstration table. Dara has a site plan with a scale bar and a legend. Guides plan their routes on sheets like this.',
          steps: [
            {
              do: 'Read the scale bar',
              ask: 'The bar says 2 centimeters is 50 meters. Two stops are 6 centimeters apart on the plan. How far apart are they?',
              replies: ['150 meters', '15 meters', '300 meters'],
              right: 0,
              why: '6 cm is three bars of 2 cm. Three times 50 meters is 150 meters.',
            },
            {
              do: 'Work out the walking time',
              ask: 'A group walks about 60 meters a minute. How long is 150 meters?',
              replies: ['About 2.5 minutes', 'About 25 minutes', 'About 1 minute'],
              right: 0,
              why: '150 ÷ 60 = 2.5 minutes. Add a little for a headcount, and your two-minute plan is already too tight.',
            },
            {
              do: 'Read the legend',
              see: 'Dashed lines mark roped-off areas, a blue square is drinking water and a green patch is shade. A good route runs between shade stops.',
            },
            {
              do: 'Spot a problem',
              ask: 'Stop three sits at the top of a flight of steps. What should the plan add?',
              replies: [
                'A step-free alternative or a viewpoint at the bottom',
                'Nothing: everyone can climb',
                'A shorter script',
              ],
              right: 0,
              why: 'Everyone should see the story. Plan a step-free option so no one is left at the bottom, waiting.',
            },
          ],
          record: 'In your own words: what can a site plan tell a guide that a script cannot?',
          after: 'Good. A script is words; a plan tells you where your group can actually stand.',
        },
      },
      {
        say: 'Beyond the plan comes the live work: reading faces, adjusting the pace and keeping a group of strangers together.',
      },
      {
        say: 'Visitors will ask questions you cannot answer. It happens to every guide, and how you handle it is part of the job.',
      },
      {
        check: {
          ask: 'A visitor asks something you do not know. What is the best reply?',
          replies: [
            'Make up a likely answer',
            'Change the subject',
            'Say it is a silly question',
            'Say you do not know and offer to find out or point to a source',
          ],
          right: 3,
          why: 'Visitors trust a guide who says “I don’t know.” A made-up answer spreads a falsehood. Offering to look it up is part of the service.',
        },
      },
      {
        say: 'The same honesty covers the site. Touch nothing fragile, and never let anyone take a stone or tile, which is illegal almost everywhere.',
      },
      {
        say: 'The last piece is the run sheet, a single page that lets a colleague lead your tour if you are ill. It is a handoff, like the museum’s note.',
        board: {
          title: 'The run sheet',
          lines: [
            'Stops in order, with a time for each',
            'Where to stand and what to point at',
            'One-line story and the question to ask',
            'Safety notes and the step-free option',
            'Who to call: site office, first aid',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what goes into one stop of a good tour, and how does a guide stay honest?',
          look: ['stop', 'story', 'question', 'tradition', 'legend', 'time'],
          model: 'Each stop has a place to stand, one thing to look at, a short story and a question. I time it so the whole tour fits. I say “tradition says” for legend, and “I don’t know” when I do not.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Script one stop',
          kind: 'write',
          prompt: 'Write the spoken script for the first stop of a Roman Forum tour, 60 to 120 words: what visitors see, one story with legend marked as legend, and a question to end.',
          starter: 'This is the Forum.',
          tests: [
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Between 60 and 120 words', words: [60, 120] },
            { name: 'Says what they see: forum, market, square, temple', uses: 'forum|market|square|temple|senate|stones', flags: 'i' },
            { name: 'Marks legend as legend', uses: 'tradition|legend|according|historians|archaeolog|story says', flags: 'i' },
            { name: 'Ends with a question to the group', uses: '\\?', flags: '' },
          ],
          hints: [
            'Start by telling visitors where they are and what to look at.',
            'Tell one story, using “tradition says” where it is legend.',
            'Finish with a question that makes them look: why here, why this shape?',
          ],
          solution: 'Look around you: this open space was the Forum, the center of Roman public life. Citizens came here to trade, to hear speeches and to watch the business of the Senate spill out into the open. Tradition says Rome began on the hill behind us, founded by Romulus, but historians treat that tale as legend. What they can show is that people lived on these hills early. Now look at the stones under your feet. Why do you think the Romans put their meeting place in a low, central valley?',
          review: 'Look for something visible to start with, a clear marking of legend, a story short enough to speak and a real question. Praise a good transition; ask for a question if the script ends on a statement.',
          after: 'Good. That is a stop you could speak aloud in under a minute, and the group would answer the question.',
        },
      },
    ],
    recap: [
      'A tour is timed: subtract the walking, then divide the talking time among the stops.',
      'Each stop has a place to stand, one thing to look at, a short story and a question.',
      'Say “tradition says” for legend and “I don’t know” when you do not.',
      'Plan for safety and access, and give a colleague a one-page run sheet.',
    ],
    words: [
      { term: 'run sheet', means: 'a one-page plan listing stops, times, places and safety notes' },
      { term: 'site plan', means: 'a scaled drawing of a place, with a legend and a scale bar' },
      { term: 'scale bar', means: 'a drawn line that shows how long a real distance is on the plan' },
      { term: 'legend', means: 'the key on a plan or map that explains its symbols' },
      { term: 'tradition says', means: 'a phrase marking a story handed down but not proven' },
      { term: 'step-free route', means: 'a way around a site that avoids steps, for wheelchairs and tired legs' },
    ],
    homework: {
      deed: 'Write a three-stop, five-minute tour script and a run sheet',
      how: '1) Choose the Roman Forum or the Athenian Agora and read a short reference page about it. 2) Pick three stops. 3) For each, write a place to stand, one thing to look at, a 60-word story with legend marked as legend, and a question. 4) Budget the time: five minutes in all, with one minute of walking, at about 130 words a minute. 5) Add a safety note and a step-free option. 6) Save the script and the run sheet as one page.',
      link: 'https://en.wikipedia.org/wiki/Roman_Forum',
    },
  },
  {
    id: 'hist201-11',
    title: 'The teacher: planning one 45-minute lesson',
    minutes: 13,
    goals: [
      'Plan a lesson backward from a measurable objective',
      'Build in an activity, an exit ticket and a time budget',
      'Hand a plan to someone else who can run it',
    ],
    steps: [
      {
        say: 'Today you are a social studies teacher. Your task: plan one lesson on Athens and Sparta for ninth graders, forty-five minutes long.',
        board: {
          title: 'HIST 201 · Lesson 11: The lesson plan',
          lines: [
            'The job: plan one lesson others can run',
            'Tools: standards, a plan template, an exit ticket',
            'Standards: clear goals, fair, honest history',
            'Result: a one-page plan for a substitute',
          ],
        },
      },
      {
        say: 'Most beginners plan the other way: they find a fun activity, then wonder what it was for. That produces busy classes that teach little.',
      },
      {
        say: 'Teachers plan backward. Start with the end: what should students be able to do when the bell rings? Then build the lesson to get them there.',
      },
      {
        say: 'This is sometimes called backward design. The question comes first, then the evidence of learning, and only then the activities.',
        board: {
          title: 'A lesson plan, in order',
          lines: [
            '1. Objective: what students will be able to do',
            '2. Evidence: how you will know, such as an exit ticket',
            '3. Activities: opening, teaching, practice, closing',
            '4. Time budget, materials, help for students who need it',
          ],
        },
      },
      {
        say: 'A good objective names something you can see a student do. “Compare,” “list,” “explain.” “Understand” is too vague to check.',
      },
      {
        check: {
          ask: 'Which is the best objective for the lesson?',
          replies: [
            'Students will compare how Athens and Sparta were governed, using two sources.',
            'Students will understand Greece.',
            'Students will enjoy history.',
            'Students will be exposed to Sparta.',
          ],
          right: 0,
          why: 'It names an action students can show, the topic and the evidence they will use. The others cannot be checked at the end of class.',
        },
      },
      {
        say: 'Your evidence is an exit ticket: one or two questions each student answers on a slip. You sort them into got it, almost and not yet.',
      },
      {
        say: 'Those piles tell you what to teach tomorrow. That is the point: a lesson plan is not paperwork, it is the first half of a loop.',
      },
      {
        solve: {
          title: 'The time budget',
          prompt: 'The lesson is 45 minutes: 5 for the opening, 10 for teaching, 15 for the source activity and 5 for the exit ticket. Three transitions take 2 minutes each. How many minutes are left for discussion?',
          answer: 4,
          unit: 'minutes',
          hints: [
            'Add the planned parts: 5 + 10 + 15 + 5.',
            'That is 35. Transitions cost 3 × 2 = 6 minutes.',
            '45 − 35 − 6.',
          ],
          solution: 'Planned parts: 5 + 10 + 15 + 5 = 35 minutes. Transitions: 3 × 2 = 6 minutes. 45 − 35 − 6 = 4 minutes for discussion. That is why teachers cut the plan, not the exit ticket.',
          after: 'Four minutes. Real time vanishes in transitions, so cut something before class, not during it.',
        },
      },
      {
        say: 'Pairs help because students talk to one person before they must talk to the room. More students then have something to say.',
      },
      {
        say: 'Plan for every student. Some have a learning plan, an IEP or a 504 plan. Some are learning English. Short excerpts and sentence starters help.',
        board: {
          title: 'Help for every learner',
          lines: [
            'Shorter excerpts and a list of key words',
            'Sentence starters: “Athens was … but Sparta was …”',
            'Pairs, not only a cold call to the whole class',
            'Never name a student or their plan in a shared document',
          ],
        },
      },
      {
        check: {
          ask: 'Your activity uses a short excerpt from Thucydides. What should the plan include?',
          replies: [
            'The whole book, to be thorough',
            'Nothing: students will work it out',
            'A film clip instead of the source',
            'A short excerpt, who wrote it, and a question that uses the three questions from lesson 5',
          ],
          right: 3,
          why: 'Students need a short excerpt and a way into it. Author, audience and aim from lesson 5 give them one without lecturing.',
        },
      },
      {
        say: 'Fairness belongs in the plan too. Show both cities in their strengths and their harm, and say who was left out of each.',
      },
      {
        say: 'Then the content must be right. Teachers are trusted. Check what you will say, and drop myths, such as that “three hundred Spartans” stood alone.',
      },
      {
        say: 'Last, the plan is a handoff. A substitute must run it cold, so write the times, the materials and what to do if the class runs fast or slow.',
        board: {
          title: 'Substitute-ready',
          lines: [
            'Times for each part, and the objective at the top',
            'Materials and where they are',
            'If ahead: an extension. If behind: what to cut',
            'The exit ticket and how to sort it',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: why do teachers plan backward from the exit ticket, rather than start with activities?',
          example: 'Because the exit ticket shows whether the objective was met, so everything else should lead to it.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Plan the lesson',
          kind: 'write',
          prompt: 'Write your 45-minute plan in five to eight sentences: a measurable objective, the main activity with its minutes, and one exit-ticket question.',
          starter: 'We will learn about Athens and Sparta.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Has a measurable objective', uses: 'students will|students can|objective', flags: 'i' },
            { name: 'Gives times in minutes', count: '\\d+ minutes?', min: 2, flags: 'i' },
            { name: 'Has an exit ticket', uses: 'exit ticket|exit slip|exit question', flags: 'i' },
            { name: 'Names the topic', uses: 'athens|sparta', flags: 'i' },
          ],
          hints: [
            'Begin with the objective: “Students will compare…”.',
            'Give the activity and how many minutes each part takes.',
            'End with the exit-ticket question students will answer.',
          ],
          solution: 'Objective: students will compare how Athens and Sparta were governed, using two short sources. We open with a 5 minute question about who should make the rules. I then teach for 10 minutes, using a chart of the two cities. In the main activity, pairs read two excerpts and fill in a comparison table for 15 minutes. We finish with a 5 minute exit ticket, and the rest of the time goes to moving between steps and a short talk. The exit ticket asks: name one way Athens and Sparta were governed differently and give one piece of evidence.',
          review: 'Look for an objective with an action verb, a time for each part and an exit question that tests it. Praise a time budget that adds up; ask for minutes if parts have none.',
          after: 'Good. A substitute could run that tomorrow, and you would know by the exit tickets whether it worked.',
        },
      },
    ],
    recap: [
      'Plan backward: objective first, then evidence of learning, then activities.',
      'A good objective names something students can show, like comparing or listing.',
      'An exit ticket tells you tomorrow’s lesson; budget the minutes, transitions included.',
      'Plan for all learners, check the history, and write the plan so a substitute can run it.',
    ],
    words: [
      { term: 'objective', means: 'what students will be able to do by the end of the lesson' },
      { term: 'backward design', means: 'planning a lesson starting from the goal and the evidence of it' },
      { term: 'exit ticket', means: 'a short question answered at the end of class to check learning' },
      { term: 'transition', means: 'the time spent moving from one part of a lesson to the next' },
      { term: 'IEP', means: 'individualized education program, a legal plan for a student with a disability' },
      { term: 'excerpt', means: 'a short passage taken from a longer text' },
    ],
    homework: {
      deed: 'Write a one-page 45-minute lesson plan with an exit ticket',
      how: '1) Choose one topic from this course, such as Athens and Sparta or the fall of the Republic. 2) Write a measurable objective that starts “Students will…”. 3) Pick a short excerpt, a paragraph or less, from a free translation of an ancient author and write two questions on it. 4) Make a time budget that adds up to 45 minutes, transitions included. 5) Write an exit-ticket question and its answer key. 6) Note one help for a student who needs it. 7) Fit it on one page and save it. Teach it to a friend if you like, but no real class is needed.',
    },
  },
  {
    id: 'hist201-12',
    title: 'The fact-checker: testing a claim before it prints',
    minutes: 14,
    goals: [
      'Check one claim at a time against good sources',
      'Rate claims on a clear scale and say how sure you are',
      'Report the result to an editor in a short, fair note',
    ],
    steps: [
      {
        say: 'Our last job is one every magazine and site needs: the fact-checker. A writer has filed a draft, and you make sure what prints is true.',
        board: {
          title: 'HIST 201 · Lesson 12: The fact-checker',
          lines: [
            'The job: test each claim before it prints',
            'Tools: reference works, books, the ancient text itself',
            'Standards: two good sources, a clear verdict, fairness',
            'Result: a short note to the editor with fixes',
          ],
        },
      },
      {
        say: 'Your case: a freelancer’s “ten facts about ancient Rome,” and an editor who wants three checked. Online “facts” are often copied from site to site.',
      },
      {
        say: 'You check one claim at a time, never the article as a whole. Mark every statement that could be true or false, then work down the list.',
        board: {
          title: 'The fact-check process',
          lines: [
            '1. Mark each checkable claim in the draft',
            '2. Find the best source: ancient text or specialist book',
            '3. Find a second source that is independent',
            '4. Give a verdict and your confidence',
            '5. Suggest a fix and note your sources',
          ],
        },
      },
      {
        say: 'Claim one: Romans built “vomitoriums” so they could be sick at feasts and keep eating. This is very widely repeated. It is also a myth.',
      },
      {
        say: 'In Latin, a vomitorium was a passage in a theater or amphitheater that let crowds pour out. The idea of rooms for being sick at dinner came later.',
      },
      {
        say: 'Claim two: Caesar gasped “Et tu, Brute?” as he fell. Those are Shakespeare’s words, centuries later. We need a verdict scale.',
        board: {
          title: 'A verdict scale',
          lines: [
            'True: well supported by good sources',
            'Mostly true: right in the main, needs a small fix',
            'Misleading: a true fact framed in a way that misleads',
            'Unsupported: no good evidence either way',
            'False: contradicted by good evidence',
          ],
        },
      },
      {
        say: 'The Roman biographer Suetonius says some reported Greek words, “you too, child,” while others said he spoke none.',
      },
      {
        check: {
          ask: 'The draft says Caesar’s last words were “Et tu, Brute?” What is the best verdict?',
          replies: [
            'True: everyone knows it',
            'Unsupported or misleading: it is Shakespeare’s line, and ancient writers disagree',
            'False: Caesar never spoke',
            'Mostly true: only the language is wrong',
          ],
          right: 1,
          why: 'The line comes from a play. The ancient sources disagree, so nobody can state his last words as fact. A fix is to attribute it, “in Shakespeare’s play.”',
        },
      },
      {
        say: 'Claim three: “Only 300 Spartans held Thermopylae against the Persian army.” The 300 Spartans were real, but they were not alone.',
      },
      {
        say: 'Herodotus says several thousand Greeks from other cities were there. Most left before the end, but some stayed. So the claim is misleading.',
      },
      {
        solve: {
          title: 'How much of the draft needs a change?',
          prompt: 'The draft has 14 checkable claims. You find 9 accurate. The rest are misleading, unsupported or false. What percent need a change? Round to one decimal.',
          answer: 35.7,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'First find how many claims need a change: 14 − 9.',
            'Divide that number by 14, then multiply by 100.',
            '5 ÷ 14 is about 0.357.',
          ],
          solution: '14 − 9 = 5 claims need a change. 5 ÷ 14 = 0.357, or 35.7 percent. More than a third of the draft needs a fix before it prints.',
          after: 'Over a third. This is why every claim is checked, not just the ones that look wrong.',
        },
      },
      {
        say: 'Where do you look? Start with the ancient text, then reference works like the Oxford Classical Dictionary, then books by classicists.',
        board: {
          title: 'Sources, best first',
          lines: [
            'The ancient text, in a good translation',
            'Reference works: encyclopedias, classical dictionaries',
            'Books by specialists, from university presses',
            'Museum and university sites; avoid listicles and blogs',
          ],
        },
      },
      {
        check: {
          ask: 'A website says Rome fell because of lead poisoning from its water pipes. What is the best verdict?',
          replies: [
            'True: lead is poisonous',
            'False: Rome had no pipes',
            'Mostly true: it was the main cause',
            'Oversimplified: historians weigh many causes, and no good evidence makes lead the main one',
          ],
          right: 3,
          why: 'Lead was used, but historians weigh many causes, as lesson 4 said. A single-cause claim without strong evidence is unsupported.',
        },
      },
      {
        say: 'Notice that the check is about the claim, not the person. A good fact-checker is a friend to the writer, not a prosecutor.',
      },
      {
        say: 'Fairness matters. You are checking claims, not accusing a writer. State your finding, give your evidence and say how sure you are.',
      },
      {
        say: 'Then you send the editor a short note, with the claim, your verdict, the evidence and a suggested fix. Anyone should be able to read it and act.',
        board: {
          title: 'The fact-check note',
          lines: [
            'The claim, quoted exactly',
            'Verdict and your confidence: high, medium or low',
            'The evidence in one or two sentences',
            'Sources used, and a suggested fix to the text',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you fact-check a claim about the ancient world, and what goes in your note?',
          look: ['claim', 'source', 'verdict', 'evidence', 'independent', 'fix'],
          model: 'I take one claim at a time, find the best source and a second independent one, give a verdict on a scale and say how sure I am. My note quotes the claim, gives the verdict and evidence, names my sources and suggests a fix.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the note to the editor',
          kind: 'write',
          prompt: 'Write the note for this claim: “Romans built vomitoriums so they could be sick and keep eating at feasts.” Give the verdict, the evidence and a fix, in four to six sentences.',
          starter: 'This claim is wrong.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Gives a verdict', uses: 'false|incorrect|wrong|not true|myth|verdict', flags: 'i' },
            { name: 'Gives the evidence: theater, crowds, exit', uses: 'theater|theatre|amphitheater|crowd|exit|passage', flags: 'i' },
            { name: 'Suggests a fix', uses: 'suggest|recommend|replace|change|instead|cut', flags: 'i' },
          ],
          hints: [
            'Open with the verdict on the claim.',
            'Give the evidence: a vomitorium was a passage for crowds in a theater.',
            'End with a fix and the kinds of source you used.',
          ],
          solution: 'Verdict: false. A vomitorium was a passage in a theater or amphitheater that let crowds spill out quickly, and Roman writers use the word that way. I found no ancient evidence for rooms made for vomiting at feasts, and reference works call it a myth. I recommend cutting the claim or replacing it with: the vomitoria were the exits of a Roman amphitheater. The sources I used are an encyclopedia entry and a classics reference work. My confidence is high.',
          review: 'Look for a clear verdict, evidence that explains what the word really meant, and a usable fix. Praise stating confidence and sources; ask for a fix if the note only says the claim is wrong.',
          after: 'Good. An editor could act on that note in a minute.',
        },
      },
    ],
    recap: [
      'Check one claim at a time: mark them, find a good source, then an independent second.',
      'Give a verdict on a clear scale and say how confident you are.',
      'Famous “facts” such as vomitoriums and “Et tu, Brute?” fail on the evidence.',
      'Send the editor a short note: claim, verdict, evidence, sources and a fix.',
    ],
    words: [
      { term: 'fact-check', means: 'to test each claim in a piece against good sources before it prints' },
      { term: 'verdict', means: 'your rating of a claim, such as true, misleading or false' },
      { term: 'vomitorium', means: 'a passage in a Roman theater that let crowds out, not a room for vomiting' },
      { term: 'independent source', means: 'a source that did not copy from the first' },
      { term: 'oversimplified', means: 'reduced to one cause or fact when the truth is more complex' },
      { term: 'confidence', means: 'how sure you are of a verdict: high, medium or low' },
    ],
    homework: {
      deed: 'Fact-check three popular “ancient facts” and write the note',
      how: '1) Find three “amazing facts” about ancient Greece or Rome from a listicle or a video. 2) Write each claim down exactly. 3) For each, find two independent, reliable sources, such as an encyclopedia and a book or the ancient text itself. 4) Give each a verdict on the five-step scale and a confidence level. 5) Write a short note to an imaginary editor: claim, verdict, evidence, sources and a suggested fix. 6) Save the note.',
      link: 'https://www.britannica.com/',
    },
  },
  {
    id: 'hist201-13',
    title: 'Your project, part 1: plan a three-stop field guide',
    minutes: 14,
    goals: [
      'Choose three real stops where Greece or Rome shows up near you',
      'Turn them into one question, one reader and a four-sitting plan',
      'Plan fieldwork that is safe, legal and respectful',
    ],
    steps: [
      {
        say: 'Unit four is a project, one you carry through four lessons and keep. It is a pocket field guide to the ancient world in your own town.',
        board: {
          title: 'HIST 201 · Lesson 13: Plan your field guide',
          lines: [
            'The project: a three-stop guide to Greece and Rome near you',
            'Four sittings: plan, do, check, finish',
            'Today: choose stops, a question and a reader',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      {
        say: 'Before choosing, a word on scale. Three stops is deliberate: enough to see a pattern, few enough to check every fact in a few short sittings.',
      },
      {
        say: 'A stop is a real thing you can see or use that traces back to Greece or Rome. Many are closer than you think.',
      },
      {
        say: 'Look at buildings with columns, words, mottoes, names of towns, courts and juries. Each one is a trace of the ancient world.',
        board: {
          title: 'Where to find a stop',
          lines: [
            'Buildings: courthouses, banks, libraries with columns',
            'Words and mottoes: a Latin phrase on a coin or a seal',
            'Names: towns such as Athens, Rome, Troy, Syracuse',
            'Institutions: a senate, a jury, a republic, the Olympics',
          ],
        },
      },
      {
        say: 'Pick stops with these tests. Can you see it from a public place? Can you find two good sources? Can you tell its story in eighty words?',
        board: {
          title: 'Tests for a stop',
          lines: [
            'See it: you can visit or look at it yourself',
            'Source it: two reliable sources exist',
            'Tell it: one idea in about 80 words',
            'Public: you can see it from a public place',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best stop for a beginner’s guide?',
          replies: [
            'Everything in my country that is democratic',
            'The columns on a town building I can photograph from the sidewalk',
            'A statue inside a private house I have not entered',
            'A story I heard but cannot trace',
          ],
          right: 1,
          why: 'It is visible, public, specific and easy to source. The first is too big, the third is not yours to visit and the last cannot be checked.',
        },
      },
      {
        say: 'Next, a question that links your stops. A guide with no question is a list. A good question gives it a spine.',
      },
      {
        say: 'For example: what did later people borrow from Greece and Rome, and what did they change? Every stop can answer part of that.',
      },
      {
        say: 'Then your reader. Write for one real person, such as a friend or a younger cousin, who knows nothing. That choice decides your words.',
      },
      {
        lab: {
          title: 'The timeline wall: placing stops in time',
          at: 2,
          intro: 'Come to the timeline wall. Dara has pinned some stops a student might choose. Placing a stop in time is the first step in planning it.',
          steps: [
            {
              do: 'Find the Parthenon',
              see: 'Athens began building the Parthenon in 447 BCE. Greek temples like it, with rows of columns, are the model many later buildings copied.',
            },
            {
              do: 'Find a modern building',
              ask: 'A town courthouse with Greek-style columns was finished in 1905. What does that tell you?',
              replies: [
                'It copies an ancient style in modern times',
                'It was built by the ancient Greeks',
                'It is 2,000 years old',
              ],
              right: 0,
              why: 'A 1905 building cannot be ancient. It borrows the look, often called Neoclassical or Greek Revival. A guide must keep ancient and borrowed apart.',
            },
            {
              do: 'Find the motto on a coin',
              see: 'Many U.S. coins carry “E pluribus unum,” Latin for “out of many, one.” The words are Roman in language, but the coin is modern.',
            },
            {
              do: 'Write the question for these stops',
              ask: 'Which question could link a courthouse and a coin’s motto?',
              replies: [
                'What did later people borrow from Rome and Greece, and what did they change?',
                'Who built the Parthenon?',
                'What is the best coin to collect?',
              ],
              right: 0,
              why: 'It fits both stops and asks for a comparison. The others fit only one stop or have nothing to do with the project.',
            },
          ],
          record: 'In your own words: why does a field guide need a question as well as stops?',
          after: 'Good. The question turns three separate stops into one story.',
        },
      },
      {
        solve: {
          title: 'The gap in years',
          prompt: 'The Parthenon was begun in 447 BCE. A courthouse with columns like it was finished in 1905 CE. How many years between them?',
          answer: 2351,
          tolerance: 0.5,
          unit: 'years',
          hints: [
            'The dates are on opposite sides of the BCE and CE line.',
            'Add 447 and 1905, then subtract 1 because there is no year 0.',
            '447 + 1905 = 2352.',
          ],
          solution: 'The dates cross the BCE/CE line, so add them and subtract 1: 447 + 1,905 − 1 = 2,351 years. That is the distance your guide’s “borrowed” has to span.',
          after: 'Over twenty-three centuries. That is a lot of borrowing.',
        },
      },
      {
        say: 'Now how you will work. Plan four sittings of homework: plan, do the fieldwork and drafting, check and improve, finish and show.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: three stops, a question, a reader, a schedule',
            '14 Do: visit, photograph, log sources, draft each stop',
            '15 Check: fact-check, cut, test it on a reader',
            '16 Finish: layout, share, and put it on a résumé',
          ],
        },
      },
      {
        say: 'Safety and respect come first. Photograph from public places, stay off private property and away from traffic, and never climb a monument.',
      },
      {
        say: 'If people are in a photo, ask or leave them out. A library or town hall is easiest in open hours: staff often love to help.',
      },
      {
        check: {
          ask: 'You want a close photo of a courthouse’s front columns. What is the right way?',
          replies: [
            'Climb the steps behind the barrier for a closer shot',
            'Stand on the public sidewalk, or ask staff during open hours',
            'Go in at night through a side door',
            'Skip the stop and invent the description',
          ],
          right: 1,
          why: 'Public places are yours to use, and staff can say what is allowed inside. Barriers and closed hours mean stay out.',
        },
      },
      {
        say: 'Last, a stop card. One card for each stop will hold everything: the name, where it is, the ancient link, two sources and what changed.',
        board: {
          title: 'A stop card',
          lines: [
            'Name and place of the stop',
            'The ancient link: Greek or Roman, and how',
            'What changed between then and now',
            'Two sources to check, with where to find them',
            'One question a visitor could ask',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a good stop, and what should the whole guide have?',
          look: ['stop', 'see', 'source', 'question', 'reader', 'public'],
          model: 'A good stop is something I can see from a public place, source with two reliable references and tell in about eighty words. The whole guide has one question, one reader and a plan of four sittings.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in four to six sentences: name your three stops, your guide’s question (ending with a question mark) and who the reader is.',
          starter: 'My project is about Rome.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Mentions three stops', uses: 'three|3', flags: 'i' },
            { name: 'Has a guiding question', uses: '\\?', flags: '' },
            { name: 'Names the reader', uses: 'reader|friend|audience|cousin|sister|brother|for', flags: 'i' },
          ],
          hints: [
            'Name each of your three stops in the first or second sentence.',
            'Write the guiding question and end it with a question mark.',
            'Say who the reader is and how long each stop will be.',
          ],
          solution: 'My field guide has three stops: the columns on our town’s old courthouse, the Latin motto on a coin and the word “senate” in my state’s government. The big question is: what did later people borrow from Greece and Rome, and what did they change? My reader is a friend who has never studied history. Each stop will be about 80 words, with one photo or sketch and two sources. I will photograph only from public places. The whole guide will fit on one page.',
          review: 'Look for three named, visitable stops, a real question and one reader. Praise a plan with a stated limit; ask for the reader or the question if either is missing.',
          after: 'Good. You have a plan another person could follow, and that is half the project.',
        },
      },
    ],
    recap: [
      'A stop is a real, visible, sourceable trace of Greece or Rome near you.',
      'One question links the stops, and one real reader decides how you write.',
      'Plan four sittings: plan, do, check, finish.',
      'Photograph from public places, stay off private property, and never climb a monument.',
    ],
    words: [
      { term: 'field guide', means: 'a short guide to things you can find and recognize in the real world' },
      { term: 'stop', means: 'one place or object that your guide covers' },
      { term: 'Neoclassical', means: 'a modern style of building that copies Greek and Roman forms' },
      { term: 'stop card', means: 'a note that gathers a stop’s place, ancient link, sources and changes' },
      { term: 'guiding question', means: 'the one question that ties all the stops together' },
    ],
    homework: {
      deed: 'Plan your field guide: three stop cards, a question and a schedule',
      how: '1) Look around your town, home, school or screen for three traces of Greece or Rome, such as a building with columns, a Latin motto or a place name. 2) Make a stop card for each: its name and place, the ancient link, what changed, and two sources you will find. 3) Write one guiding question that links them. 4) Name your reader. 5) Plan the next three sittings with a date for each. 6) Check each stop can be seen from a public place. Save it as “Field guide plan.”',
    },
  },
  {
    id: 'hist201-14',
    title: 'Your project, part 2: collect evidence and draft the stops',
    minutes: 14,
    goals: [
      'Keep an observation log and a source log as you work',
      'Read the evidence at each stop, from cornerstones to mottoes',
      'Draft each stop in plain, honest words',
    ],
    steps: [
      {
        say: 'Your plan is done. Today’s sitting is the heart of the project: look closely, gather two sources a stop and write a first draft of each.',
        board: {
          title: 'HIST 201 · Lesson 14: Do the fieldwork',
          lines: [
            'Observe: look closely and log what you see',
            'Source: two reliable references for each stop',
            'Draft: about 60–90 words a stop',
            'Keep ancient and modern apart',
          ],
        },
      },
      {
        say: 'Fieldwork sounds grand, but it is only careful looking with a notebook. You do not need special tools: a phone and a pencil are enough.',
      },
      {
        say: 'Start with your eyes. Look for a cornerstone date, a plaque, an inscription, an architect’s name. These are primary sources you can read right there.',
        board: {
          title: 'The observation log',
          lines: [
            'Date and place of your visit',
            'What you see, and any words or dates written on it',
            'A photo or a sketch, with a caption',
            'Questions you cannot answer by looking',
          ],
        },
      },
      {
        say: 'Sketching is allowed, and it often beats a photo. Drawing a column forces you to notice its top, its base and how many there are.',
      },
      {
        say: 'Take three views of a stop: the whole thing, one detail and its surroundings. A sketch works as well as a photo, and it makes you look harder.',
      },
      {
        lab: {
          title: 'The timeline wall: reading a stop’s evidence',
          at: 2,
          intro: 'Come to the timeline wall. Dara has a sample log for a courthouse stop. Let us read it the way you will read your own.',
          steps: [
            {
              do: 'Read the cornerstone',
              see: 'It reads “1905” and a committee’s name. A cornerstone is a primary source for when the building was begun and who paid for it.',
            },
            {
              do: 'Identify the style',
              ask: 'The courthouse has tall columns, a triangular gable and a stone base. Which tradition is it borrowing from?',
              replies: [
                'Greek and Roman temples',
                'Medieval castles',
                'Egyptian pyramids',
              ],
              right: 0,
              why: 'Rows of columns and a triangular gable, the pediment, are the hallmarks of Greek and Roman temples. Later architects borrowed them on purpose.',
            },
            {
              do: 'Tell the column types apart',
              ask: 'The tops of the columns have plain, flat stone cushions. Which Greek style is that?',
              replies: ['Corinthian', 'Doric', 'Ionic'],
              right: 1,
              why: 'Doric columns are the plainest, with a simple cushion on top. Ionic have scrolls and Corinthian have carved leaves.',
            },
            {
              do: 'Log what you cannot yet say',
              see: 'The log ends with questions: who designed it, and why Greek columns were chosen? Those go on your source list to look up.',
            },
          ],
          record: 'In your own words: what can you learn by reading a stop closely before you read any book?',
          after: 'Good. Looking first means your sources answer real questions.',
        },
      },
      {
        say: 'Now sources. For each stop you want two: the object itself or a local record, and a reliable reference. Log every one as you go.',
        board: {
          title: 'The source log',
          lines: [
            'Author or organization, and the title',
            'Where you found it: book, site or the stop itself',
            'The date, and the date you looked',
            'What it told you, in one line',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair gives a stop two good, independent sources?',
          replies: [
            'Two blog posts that copy each other',
            'The building’s cornerstone and an encyclopedia entry on its style',
            'A friend’s memory and a rumor',
            'The same website twice',
          ],
          right: 1,
          why: 'The cornerstone is the object speaking, and the encyclopedia is a separate reference. Copies of each other, or rumors, are not independent.',
        },
      },
      {
        say: 'Do not copy a source’s sentences into your draft. Read, close the page, then write the fact in your own words and note where it came from.',
      },
      {
        say: 'Your town’s library or historical society may keep a file on the building. Ask a librarian: it is their job, and they are often delighted to be asked.',
      },
      {
        say: 'Now draft. Use what you learned in lesson 9 for labels: plain words, one main idea, short sentences, honest hedging.',
        board: {
          title: 'One stop, drafted',
          lines: [
            'What you see and where',
            'The ancient link: what was borrowed, and from whom',
            'What changed between then and now',
            'The source for the key fact',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence states the ancient link most honestly?',
          replies: [
            'This courthouse is a Greek temple.',
            'The Greeks built this courthouse in 1905.',
            'This 1905 courthouse borrows a Greek temple’s columns to suggest law and order.',
            'Columns are only decoration and mean nothing.',
          ],
          right: 2,
          why: 'It says the building is modern and names what it borrowed and why. The others claim it is ancient or dismiss the link altogether.',
        },
      },
      {
        say: 'Another habit: write one sentence per fact. A draft built from short single-fact sentences is easy to check in the next lesson.',
      },
      {
        say: 'Keep ancient and modern apart in every sentence. “Inspired by,” “borrows” and “copies the style of” are honest. “Is” and “was built by” are not.',
      },
      {
        solve: {
          title: 'The sitting’s time budget',
          prompt: 'You have 45 minutes. Each of 3 stops takes 4 minutes to observe and 6 minutes to research. How many minutes are left to draft each stop, equally?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'Find the time for one stop: 4 + 6.',
            'Three stops take 3 × 10 = 30 minutes. Subtract from 45.',
            '45 − 30 = 15 minutes, shared by 3 stops.',
          ],
          solution: 'One stop takes 4 + 6 = 10 minutes. Three stops take 30. 45 − 30 = 15 minutes left, and 15 ÷ 3 = 5 minutes of drafting a stop. Short drafts now, polish next sitting.',
          after: 'Five minutes a stop. A rough draft is enough today; you will polish it in the next lesson.',
        },
      },
      {
        say: 'Do not worry if the draft is rough. Today’s goal is facts gathered and sentences down; the polishing comes in the next lesson.',
      },
      {
        note: {
          prompt: 'In your own words: what is one thing at your first stop you could learn only by looking closely?',
          example: 'The cornerstone date shows the building is much younger than its Greek columns.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Draft one stop',
          kind: 'write',
          prompt: 'Draft one stop in 60 to 100 words: what is there, its Greek or Roman link, and what changed. If you have no stop yet, use a county courthouse built in 1905 with Greek-style columns.',
          starter: 'A building with columns.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 55 and 100 words', words: [55, 100] },
            { name: 'Says what is there', uses: 'built|made|carved|column|motto|word|stone|building', flags: 'i' },
            { name: 'Names the ancient link', uses: 'greek|roman|latin|greece|rome|ancient|parthenon|athens', flags: 'i' },
            { name: 'Says it borrows, not is', uses: 'copy|copies|borrow|inspired|style', flags: 'i' },
            { name: 'Says what changed', uses: 'changed|today|modern|now|instead|while', flags: 'i' },
          ],
          hints: [
            'Open with what stands there and when it was built.',
            'Name the ancient link, and use a word like “borrows” or “copies the style of.”',
            'Finish with what changed: its purpose now compared with then.',
          ],
          solution: 'The county courthouse on Main Street was built in 1905 and has a row of tall stone columns across its front. The columns copy the Greek temple style, such as the Parthenon in Athens, begun in 447 BCE. The builders borrowed the look to suggest law, order and a link to the first democracy. What changed: the Greeks put temples to gods behind columns like these, while this building holds courtrooms and offices. The cornerstone gives the date, and a city history gives the architect’s name.',
          review: 'Look for the modern thing kept apart from the ancient one, a verb like “borrows,” and a clear change. Praise a source named for a key fact; ask for what changed if the draft only describes.',
          after: 'Good. That is a stop a stranger could read in thirty seconds.',
        },
      },
    ],
    recap: [
      'Observe first: read cornerstones, plaques and mottoes, and log photos or sketches.',
      'Get two independent sources for each stop and log them as you go.',
      'Draft in plain words: what is there, the ancient link and what changed.',
      'Keep ancient and modern apart: say “borrows” or “copies the style of,” not “is.”',
    ],
    words: [
      { term: 'cornerstone', means: 'a laid stone, often dated, that marks the start of a building' },
      { term: 'pediment', means: 'the triangular gable above the columns of a Greek or Roman temple front' },
      { term: 'Doric', means: 'the plainest Greek column style, with a simple flat top' },
      { term: 'Ionic', means: 'a Greek column style whose top ends in two scrolls' },
      { term: 'Corinthian', means: 'the most ornate Greek column style, topped with carved leaves' },
      { term: 'source log', means: 'a list of each source you used, with where and when you found it' },
    ],
    homework: {
      deed: 'Do the fieldwork and draft all three stops',
      how: '1) For each stop, visit it or look at it and fill in an observation log: the date, what you see, any words or dates written on it, and a photo or sketch. Stay on public ground. 2) Find two sources per stop and fill in a source log: author, title, where, the date you looked, and one line of what it told you. 3) Write a 60 to 90-word first draft of each stop: what is there, the ancient link and what changed. 4) Save your logs, photos and drafts together.',
      link: 'https://www.britannica.com/',
    },
  },
  {
    id: 'hist201-15',
    title: 'Your project, part 3: check, cut and test your guide',
    minutes: 13,
    goals: [
      'Fact-check each claim in your draft against two sources',
      'Cut your guide to fit one page without losing the point',
      'Test it on a real reader and fix what trips them up',
    ],
    steps: [
      {
        say: 'You have three drafts. Today you wear two hats: the fact-checker from lesson twelve, and an editor with a pair of scissors.',
        board: {
          title: 'HIST 201 · Lesson 15: Check and improve',
          lines: [
            'Pass 1: check every claim against two sources',
            'Pass 2: keep ancient and modern apart; hedge honestly',
            'Pass 3: cut to fit one page',
            'Pass 4: a real reader tests it',
          ],
        },
      },
      {
        say: 'Most errors in student projects are small: a wrong date, a name misspelled, a “first” or “only” that cannot be proved. This pass finds them.',
      },
      {
        say: 'Pass one is claims. Mark everything in your draft that could be true or false: a date, a name, a number, a cause.',
        board: {
          title: 'Your claim table',
          lines: [
            'Claim, quoted exactly from your draft',
            'Source one and source two',
            'Verdict: true, mostly true, misleading, unsupported, false',
            'The fix to your sentence',
          ],
        },
      },
      {
        check: {
          ask: 'Your draft says the courthouse “is an exact copy of the Parthenon.” What is the best verdict?',
          replies: [
            'True: both have columns',
            'False: nothing is like the Parthenon',
            'Misleading: it uses a similar style but is not an exact copy',
            'Unsupported, so leave it as it is',
          ],
          right: 2,
          why: 'Borrowing a style is not copying a building. A fair fix is “inspired by Greek temples such as the Parthenon.”',
        },
      },
      {
        lab: {
          title: 'The demonstration table: checking a claim',
          at: 0,
          intro: 'Come to the demonstration table. Dara has three column models. A student’s draft makes claims about them, and we will check each one.',
          steps: [
            {
              do: 'Look at the plain column',
              see: 'It has no base and a plain, flat cushion on top. That is the Doric style, used on the Parthenon.',
            },
            {
              do: 'Look at the scrolled column',
              ask: 'This column’s top ends in two curling scrolls. Which Greek style is it?',
              replies: ['Doric', 'Ionic', 'Corinthian'],
              right: 1,
              why: 'Ionic columns are known for the scrolls, called volutes. They are slimmer and more graceful than Doric.',
            },
            {
              do: 'Look at the leafy column',
              ask: 'This top is carved with curling acanthus leaves. A draft says it is Doric. Verdict?',
              replies: [
                'Right: all Greek columns are Doric',
                'Wrong: this is Corinthian, the leafy style',
                'Unknown: columns cannot be identified',
              ],
              right: 1,
              why: 'Leaves mean Corinthian. A claim you can check by looking is a gift: the object is your second source.',
            },
            {
              do: 'Write the fix',
              see: 'The note reads: “Change ‘Doric columns’ to ‘Corinthian columns,’ identified by the carved leaves on the capitals. Confidence high.”',
            },
          ],
          record: 'In your own words: how can the object itself help you check a claim?',
          after: 'Good. Where the evidence is in front of you, trust your eyes and write down what you saw.',
        },
      },
      {
        say: 'Notice that finding a mistake is a good result. It means the checking worked, and your reader will never see the error.',
      },
      {
        say: 'Pass two is wording. Look for every “is,” “was” and “always.” Replace them with “borrows,” “about,” “may have” where the evidence only goes that far.',
      },
      {
        say: 'Cutting hurts, because every sentence cost you effort. But a short guide that is read beats a long one that is not.',
      },
      {
        say: 'Pass three is the cut. Your guide must fit one page with photos. A page holds far fewer words than people think.',
      },
      {
        solve: {
          title: 'How much to cut',
          prompt: 'Your draft has 3 stops of 95 words each, an introduction of 40 words and a closing of 30 words. One page holds 300 words with photos. How many words must you cut?',
          answer: 55,
          unit: 'words',
          hints: [
            'First find the total: 3 × 95 words, plus the introduction and closing.',
            '3 × 95 = 285. Then add 40 and 30.',
            'The total is 355. Subtract the page limit, 300.',
          ],
          solution: 'The stops are 3 × 95 = 285 words. Adding 40 and 30 gives 355. The page holds 300, so cut 355 − 300 = 55 words.',
          after: 'Fifty-five words. That is about fifteen words from each part.',
        },
      },
      {
        say: 'Cut like an editor. Drop the second example, drop adjectives, keep the verbs, and cut any sentence that does not serve your guiding question.',
        board: {
          title: 'How to cut',
          lines: [
            'Cut the second example, keep the best',
            'Cut adjectives and “very,” keep verbs',
            'Cut any line that does not answer your question',
            'Read it aloud: cut where you run out of breath',
          ],
        },
      },
      {
        say: 'Pass four is the test reader. Give the guide to someone who knows nothing about the subject, and watch their face while they read.',
      },
      {
        say: 'Do not explain. Ask them to tell you in one sentence what each stop says. Where they stumble, the text is the problem, not the reader.',
      },
      {
        check: {
          ask: 'Your test reader says, “I didn’t get stop two.” What is the best response?',
          replies: [
            'Explain stop two aloud until they understand',
            'Tell them to read more slowly',
            'Drop stop two',
            'Ask where they got lost, then fix the text so it stands on its own',
          ],
          right: 3,
          why: 'A guide has to work when you are not there. Find the sentence that lost them and rewrite it, rather than explain it.',
        },
      },
      {
        say: 'You will be tempted to skip the test reader because it feels risky. That is exactly why it works: it shows what you cannot see yourself.',
      },
      {
        say: 'Last, small things that decide whether a page is usable: text at least twelve points, a caption or a description for each photo, and strong contrast.',
        board: {
          title: 'The improvement checklist',
          lines: [
            'Every claim has two sources and a verdict',
            'Ancient and modern kept apart; hedges kept honest',
            'One page; text at least 12 point; photos captioned',
            'A stranger could read it and say what it is about',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what are the four passes, and why is the reader test the one you cannot skip?',
          look: ['claims', 'sources', 'cut', 'reader', 'hedge', 'page'],
          model: 'First I check every claim with two sources, then fix wording to keep ancient and modern apart and hedge honestly, then cut to one page, then test it on a real reader. The reader shows what I cannot see in my own writing.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a check note',
          kind: 'write',
          prompt: 'Write a check note on this claim from a draft: “Our courthouse’s columns are an exact copy of the Parthenon’s.” In four to six sentences give the verdict, evidence and a fix.',
          starter: 'That is wrong.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Gives a verdict', uses: 'misleading|false|overstated|unsupported|mostly|not exact|verdict', flags: 'i' },
            { name: 'Gives evidence about the style', uses: 'style|doric|order|columns|proportion|copy|borrow', flags: 'i' },
            { name: 'Suggests a fix', uses: 'suggest|recommend|replace|change|instead|say', flags: 'i' },
          ],
          hints: [
            'Start with the verdict: copying a style is not copying a building.',
            'Give the evidence: the columns follow the Greek style but are not the Parthenon’s exact size.',
            'End with a fix and how sure you are.',
          ],
          solution: 'Verdict: misleading. The courthouse’s columns follow the Greek style, but a copy of the Parthenon’s would match its exact size, number and proportions, which almost no modern building does. I would check the cornerstone and an architect’s record before saying more. I recommend replacing “exact copy” with “inspired by Greek temples such as the Parthenon.” My confidence is medium until I see the records.',
          review: 'Look for a verdict with a reason about style versus an exact copy, and a fix that can be pasted in. Praise stating confidence; ask for evidence if the note only says the claim is wrong.',
          after: 'Good. You can apply that note to your own guide today.',
        },
      },
    ],
    recap: [
      'Check each claim in a table: the claim, two sources, a verdict and a fix.',
      'Fix wording so ancient and modern stay apart and hedges stay honest.',
      'Cut by adding up the words and trimming to the page, keeping verbs and the best example.',
      'Test it on a real reader without explaining; where they stumble, fix the text.',
    ],
    words: [
      { term: 'claim table', means: 'a list of each claim with its sources, verdict and fix' },
      { term: 'volute', means: 'the scroll on the top of an Ionic column' },
      { term: 'acanthus', means: 'the leafy plant carved on Corinthian columns' },
      { term: 'hedge', means: 'a careful word like “may” or “about” that fits the evidence' },
      { term: 'test reader', means: 'someone new to the subject who reads your work and shows where it fails' },
    ],
    homework: {
      deed: 'Check, cut and test your guide, then revise it',
      how: '1) Make a claim table: list every checkable claim in your three drafts, find two sources for each and give each a verdict and a fix. 2) Change your wording so ancient and modern stay apart. 3) Add up your words and cut your guide to fit one page. 4) Give it to one person who knows nothing about the subject and ask them to say in one sentence what each stop says. Do not explain. 5) Fix the places where they stumbled. 6) Save the revised guide and the claim table.',
    },
  },
  {
    id: 'hist201-16',
    title: 'Your project, part 4: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Lay out, credit and share your guide as one page',
      'Describe the project honestly on a résumé or in a portfolio',
      'Tell the project as a short interview story and pick what to learn next',
    ],
    steps: [
      {
        say: 'This is the last sitting. A project nobody sees is half a project, so today you finish it, share it and learn to tell people what it shows.',
        board: {
          title: 'HIST 201 · Lesson 16: Finish and show',
          lines: [
            'Finish: layout, credits and a PDF',
            'Show: send it to a real person and ask one question',
            'Use it: a résumé line, a portfolio entry, a story',
            'Next: where to read and learn more',
          ],
        },
      },
      {
        say: 'Layout first. Keep it simple: a title, your guiding question, three stops each with a photo and a caption, and a sources list at the bottom.',
        board: {
          title: 'One-page layout',
          lines: [
            'Title and your one guiding question at the top',
            'Three stops: photo, caption, about 70 words each',
            'A one-line closing that answers the question',
            'Sources and photo credits at the foot, in small type',
          ],
        },
      },
      {
        say: 'Credits matter. Your own photos and sketches are yours. For anyone else’s image you need permission or a license, and you give the credit.',
      },
      {
        say: 'Wikimedia Commons, for one, lists a license and a credit line beside each image. When in doubt, draw it or leave it out.',
      },
      {
        check: {
          ask: 'You find a great photo of the Parthenon on a random website. What is the right move?',
          replies: [
            'Copy it: it is online, so it is free',
            'Use it and skip the credit',
            'Find an image with a clear license and credit it, or use your own',
            'Crop the watermark off',
          ],
          right: 2,
          why: 'Being online does not make a picture free. A clear license and a credit keep you honest and out of trouble.',
        },
      },
      {
        say: 'Then export to PDF. Share the PDF rather than an editable file, give it a plain file name, and open it once to check nothing moved.',
      },
      {
        say: 'Check what is in the file, too: no home address, no phone number and no faces you did not have permission to use.',
      },
      {
        say: 'Now show it. Send it to one real person with a short message: what it is, why you made it and one specific question you want answered.',
        board: {
          title: 'The sharing message',
          lines: [
            'What it is: a one-page guide to Greece and Rome here',
            'Why: I made it for a history class',
            'The ask: which stop was clearest, and which was not?',
            'Thank them, and say what you will do with the answer',
          ],
        },
      },
      {
        say: 'Then, the résumé. A project line has an action verb, what you made, its scope and what you can honestly say about it. No invented numbers.',
        board: {
          title: 'Naming the project',
          lines: [
            'Start with a verb: researched, wrote, designed, checked',
            'Say what and how much: a three-stop, one-page guide',
            'Say the method: each claim checked against two sources',
            'Portfolio: title, one image, three sentences, a link',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is the most honest and useful?',
          replies: [
            'Expert historian who wrote an award-winning guide',
            'Did a history project',
            'Wrote a book on Greek and Roman history',
            'Researched and wrote a three-stop guide, checking each claim against two sources',
          ],
          right: 3,
          why: 'It names the action, the scope and the method, and claims nothing untrue. The others overclaim or say nothing.',
        },
      },
      {
        say: 'Interviews often ask, “Tell me about a project.” A good answer follows a simple story: the situation, your task, what you did and the result.',
      },
      {
        say: 'This is the STAR method. Keep it to four or five sentences, and name real skills: research, checking sources, writing for a reader and time.',
      },
      {
        solve: {
          title: 'Count your honest hours',
          prompt: 'Your four sittings took 35, 40, 45 and 30 minutes. How many hours of work did the project take in all?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Add the four sittings in minutes first.',
            '35 + 40 + 45 + 30.',
            'The total is 150 minutes. Divide by 60.',
          ],
          solution: '35 + 40 + 45 + 30 = 150 minutes. 150 ÷ 60 = 2.5 hours. An honest number like that is better on a résumé than a rounded-up one.',
          after: 'Two and a half hours. Use true numbers; interviewers can tell.',
        },
      },
      {
        say: 'And next? The course ends, the subject does not. HIST 202 follows the medieval heirs of Rome, and HIST 301 teaches historians’ methods.',
      },
      {
        say: 'To read on, try Mary Beard’s SPQR on Rome and the Landmark Herodotus and Thucydides. A historical society or museum may welcome a volunteer.',
        board: {
          title: 'What to do next',
          lines: [
            'HIST 202 Medieval Worlds: what came after Rome',
            'HIST 301 Historical Methods: sources in depth',
            'Read: Beard’s SPQR; Herodotus and Thucydides, Landmark',
            'Volunteer: a local historical society or museum',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you describe your field guide to an employer, honestly, in two or three sentences?',
          look: ['guide', 'researched', 'sources', 'checked', 'reader', 'finished'],
          model: 'I researched and wrote a three-stop guide to Greek and Roman traces in my town. I checked every claim against two sources, tested it on a reader and fixed what confused them. The result was a one-page guide I shared as a PDF.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Résumé line and interview story',
          kind: 'write',
          prompt: 'Write one résumé line that starts with a verb, then a four-sentence interview story: situation, task, what you did and the result. Five to seven sentences in all.',
          starter: 'I did a history project.',
          tests: [
            { name: 'Five to seven sentences', sentences: [5, 7] },
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Starts with an action verb', uses: '^\\s*(researched|wrote|designed|built|created|planned|compiled|produced|checked|photographed)', flags: 'i' },
            { name: 'Mentions checking or sources', uses: 'sources|checked|verified|checking', flags: 'i' },
            { name: 'Gives a result', uses: 'finished|shared|result|friend|pdf|one page|used', flags: 'i' },
          ],
          hints: [
            'Begin the first sentence with a verb such as “Researched” or “Wrote.”',
            'Tell the story in order: why you did it, what you did, what happened.',
            'End with the result: the finished guide and who used or read it.',
          ],
          solution: 'Researched and wrote a three-stop field guide to Greek and Roman influence in my town, checking each claim against two sources. I wanted to learn how history shows up in everyday places, so I set a four-sitting plan. I photographed three local sites from public places, logged my sources and drafted each stop in plain words. When a friend could not follow one stop, I rewrote it, and I cut the guide to one page. The finished PDF went to my friend, who used it on a walk through town.',
          review: 'Look for a verb-led line with scope and method, then a story in order with a real result. Praise honest, specific details; ask for a result if the story stops at what was done.',
          after: 'Good. You can say that in an interview and every word of it is true.',
        },
      },
    ],
    recap: [
      'Finish with a simple one-page layout, credited images and a PDF with no private details.',
      'Share it with a real person and ask one specific question.',
      'On a résumé, start with a verb and state scope, method and true numbers only.',
      'Tell it in an interview as a short story: situation, task, action, result.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your finished work that you can show to others' },
      { term: 'photo credit', means: 'a line naming who made an image and under what license' },
      { term: 'STAR method', means: 'telling a story as situation, task, action and result' },
      { term: 'action verb', means: 'a strong verb like researched or wrote that opens a résumé line' },
      { term: 'license', means: 'permission, with conditions, to use someone else’s work' },
    ],
    homework: {
      deed: 'Finish the guide, share it and write your résumé line and story',
      how: '1) Lay out your guide as one page: title, question, three stops with photos and captions, a closing line and a sources list. Use only your own images or ones with a clear license, and credit them. 2) Export it as a PDF and open it once to check. 3) Send it to one person with a short message and one specific question. Note their answer. 4) Write one résumé line starting with a verb, a portfolio entry of three sentences and a four-sentence interview story. 5) Name one book or class to try next. Save everything in one folder.',
      link: 'https://commons.wikimedia.org/',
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
  {
    ask: 'A ruler had his own account of his deeds carved on pillars in public. What is the best way for a historian to use it?',
    replies: [
      'As a neutral record of exactly what happened',
      'As worthless, because he wrote it himself',
      'As strong evidence of the message he wanted people to believe, to be checked against other sources',
      'As a copy of another writer’s work',
    ],
    right: 2,
    why: 'Author, audience and aim all point to a public message. It shows how he wanted to be seen, and other evidence must test what it claims.',
  },
  {
    ask: 'The Roman Republic lasted from 509 BCE to 27 BCE. How many years is that?',
    replies: ['482 years', '536 years', '509 years', '27 years'],
    right: 0,
    why: 'Both dates are BCE, so subtract the smaller from the larger: 509 − 27 = 482. Adding them, 536, is the mistake across the BCE and CE line.',
  },
  {
    ask: 'Thucydides called the growth of Athenian power and Sparta’s fear of it the truest cause of the Peloponnesian War. How does a historian label the quarrels at Corcyra and Potidaea?',
    replies: [
      'The deep cause',
      'The result of the war',
      'Irrelevant to the war',
      'Triggers that set off a conflict already building',
    ],
    right: 3,
    why: 'The long-running rivalry was the deep cause. The disputes were sparks that pulled the cities in. Separating the two is how to build a cause chain.',
  },
  {
    ask: 'You are comparing how Athens and Rome treated citizenship. Which approach gives a fair comparison?',
    replies: [
      'Pick facts that show Rome was better',
      'Ask the same question of both and use evidence for each, saying what is alike and different',
      'Compare Athens in 430 BCE with the whole Roman Empire in 117 CE',
      'Describe only Athens in detail',
    ],
    right: 1,
    why: 'A fair comparison sets one criterion, uses evidence for each side and compares like with like. Verdict-first and unequal pairings are the usual faults.',
  },
  {
    ask: 'An ancient historian says 6,400 enemy soldiers and only 192 of his own side died in a battle. What is the best response?',
    replies: [
      'Accept the exact figures because he was there',
      'Throw the account out entirely',
      'Average it with other numbers',
      'Treat it with caution, ask how it was counted and look for other evidence such as archaeology',
    ],
    right: 3,
    why: 'Neat, lopsided numbers that flatter the winners need checking. The battle may well have been a clear victory without the exact count being reliable.',
  },
  {
    ask: 'A museum record says a jar is dated “ca. 520 BCE” and “possibly used at symposia.” How should the label write it?',
    replies: [
      'Made about 520 BCE; it may have been used at drinking parties called symposia',
      'Made in exactly 520 BCE and used at symposia',
      'Made at some unknown time for an unknown purpose',
      'Made in 520 CE by Romans',
    ],
    right: 0,
    why: 'A label keeps the record’s hedges: “about” for a date range and “may have” for a guess. Anything stronger claims more than the evidence gives.',
  },
  {
    ask: 'A tour has 8 minutes of talking time in all, spoken at 130 words a minute. About how many words can the whole script hold?',
    replies: ['780 words', '1,300 words', '1,040 words', '8 words'],
    right: 2,
    why: '8 × 130 = 1,040 words. Beginners write too much and forget that the time on their feet sets the limit.',
  },
  {
    ask: 'Which learning objective could a teacher actually check with an exit ticket?',
    replies: [
      'Students will understand ancient Greece.',
      'Students will compare how Athens and Sparta were governed.',
      'Students will enjoy the lesson.',
      'Students will be exposed to Sparta.',
    ],
    right: 1,
    why: 'It names an action students can show. “Understand,” “enjoy” and “be exposed to” cannot be checked at the end of class.',
  },
  {
    ask: 'A draft says Romans built “vomitoriums” to be sick and keep eating. What should a fact-checker report?',
    replies: [
      'False: a vomitorium was a passage that let crowds leave a theater; suggest cutting or correcting the claim',
      'True: it is widely known',
      'Mostly true: only the spelling is wrong',
      'Unsupported: nobody can check Latin words',
    ],
    right: 0,
    why: 'Reference works show the word meant a crowd exit. A good note gives the verdict, the evidence, the sources and a fix.',
  },
  {
    ask: 'For your field guide, which résumé line is honest and useful?',
    replies: [
      'Master historian who wrote a famous book',
      'Did a project about Rome',
      'Studied everything about Greece',
      'Researched and wrote a three-stop guide to ancient traces in my town, checking claims against two sources',
    ],
    right: 3,
    why: 'It starts with a verb, states scope and method and claims nothing untrue. The others overclaim or say too little to be useful.',
  },
];

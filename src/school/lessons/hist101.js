// HIST 101 — World History I. Professor Amara Ejiofor, the Map Room (the
// Atheneum). From the first farms to about 1500: why farming led to cities and
// states, the great empires of Persia, India, China and Rome (with Aksum and the
// Maya beside them), trade, faith and the world religions, and the world around
// 1500 — Ming China, Mali, the Ottomans, the Aztec and Inca, and the first
// collisions across the oceans. Its stations: 0 the demonstration table
// (Dara's route cards), 1 the great globe, 2 the timeline wall (thirty meters,
// ten thousand years a meter). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hist101-1',
    title: 'The first farmers, cities and states',
    minutes: 13,
    goals: [
      'Explain how a farm surplus led to specialists, cities and rulers',
      'Name the early river-valley civilizations and what each left behind',
      'Say what a state is and why early writing began as bookkeeping',
    ],
    steps: [
      {
        say: "Welcome to the Map Room. I'm Professor Ejiofor, and this is World History I: the story from the first farms to about 1500.",
        board: {
          title: 'HIST 101 · Lesson 1: Farms, cities, states',
          lines: [
            'Foragers: people who live on wild food',
            'Farming: a new way to eat, and a new way to live',
            'Surplus: more food than the farmers need',
            'Cities, writing and rulers follow the surplus',
          ],
        },
      },
      { say: 'My grandmother used to say every town begins with someone deciding to stay put. She was closer to the truth than she knew.' },
      {
        say: 'For at least 300,000 years our species lived by gathering plants and hunting. Small bands, always moving after the food.',
        board: {
          title: 'Foragers and farmers',
          lines: [
            'Foragers: small bands, move with the seasons, few goods',
            'Farmers: stay near their fields, store grain, own more',
            'Farming began about 10,000 years ago',
            'Writing began about 5,000 years ago',
          ],
        },
      },
      { say: 'Then the last ice age ended. The climate warmed and steadied, and in several places people began planting seeds and keeping animals.' },
      {
        say: 'Notice the word several. Farming was not invented once and copied. It began again and again, each time with whatever grew wild nearby.',
        board: {
          title: 'Where farming began on its own',
          lines: [
            'Fertile Crescent (Southwest Asia): wheat, barley, sheep, goats',
            'China: rice and millet',
            'Mesoamerica (Mexico): maize, beans, squash',
            'Andes (South America): potatoes, llamas',
            'Sahel (Africa): sorghum and millet',
          ],
        },
      },
      {
        check: {
          ask: 'Maize farmers in Mexico and wheat farmers in Iraq never met each other. What does that show?',
          replies: ['Farming spread from Iraq to Mexico by ship', 'Maize is just another kind of wheat', 'Farming was invented more than once, in different places'],
          right: 2,
          why: 'With no contact between them, each group had to work it out alone. Farming arose independently in several parts of the world.',
        },
      },
      { say: 'Farming had a price. A field feeds more people, but farmers worked harder, ate a narrower diet and caught diseases from their animals.' },
      {
        say: 'But a good harvest could be bigger than the farmers could eat. That extra grain is a surplus, and it is the hinge of this whole lesson.',
        board: {
          title: 'The chain that starts with a surplus',
          lines: [
            '1. Farmers grow more grain than they eat',
            '2. Grain can be stored, so some people stop farming',
            '3. Specialists appear: potters, priests, soldiers, scribes',
            '4. Someone must guard and share out the store: rulers',
            '5. Rulers take a share: taxes. Villages grow into cities',
          ],
        },
      },
      { say: 'Stored grain must be counted and guarded. So early writing was not poetry. In Sumer, about 5,000 years ago, it was receipts: grain, sheep, beer.' },
      {
        check: {
          ask: 'A temple stores barley and owes workers a daily ration. What problem does writing solve for the temple?',
          replies: ['It makes the barley grow faster', 'It keeps a lasting record of who is owed what', 'It lets the workers sing together'],
          right: 1,
          why: 'Memory fails and disputes start. A clay tablet is a record both sides can check. The first writing was bookkeeping.',
        },
      },
      {
        say: 'Look at where the first big cities rose. Each stands on a river that floods and leaves rich soil, and each needed organized work to water the fields.',
        board: {
          title: 'The first river-valley civilizations',
          lines: [
            'Mesopotamia (Tigris, Euphrates): Sumer, cuneiform, 3200 BCE',
            'Egypt (Nile): one kingdom about 3100 BCE, hieroglyphs',
            'Indus: Harappa, Mohenjo-daro, about 2600 BCE; planned streets',
            'China (Yellow River): Shang kings, about 1600 BCE, oracle bones',
          ],
        },
      },
      { say: 'BCE means before the common era. Those numbers count down toward zero, so 3500 BCE is earlier than 2600 BCE. It trips everyone up the first week.' },
      {
        say: 'Now a definition. A state is a government with power over a territory. Cities that ruled their villages became the first states.',
        board: {
          title: 'What is a state?',
          lines: [
            'A government that rules a territory',
            'Laws, officials, taxes, an army',
            'Early rulers claimed the gods stood behind them',
            'Egypt: the pharaoh, a god-king. China: the Mandate of Heaven',
          ],
        },
      },
      { say: 'About 1750 BCE, King Hammurabi of Babylon had nearly 300 laws carved in stone. Law brought order, but it fixed rank: rich and poor paid differently.' },
      {
        check: {
          ask: 'We cannot yet read the writing of the Indus cities. How do historians still know Mohenjo-daro had planned streets and drains?',
          replies: ['From Egyptian books about the Indus', 'They do not know; they guess', 'From the ruins themselves, uncovered by archaeologists'],
          right: 2,
          why: 'Writing is only one kind of evidence. Excavated streets, drains, weights and seals tell us much that no text does.',
        },
      },
      {
        lab: {
          title: 'The timeline wall: how long is history?',
          at: 2,
          intro: 'Come to the timeline wall. It is thirty meters long. Each meter stands for 10,000 years. Let us see where the stories we tell fall.',
          steps: [
            {
              do: 'Walk the whole wall',
              see: 'The wall is painted pale from the far end almost to the door. That whole stretch is our species, at least 300,000 years of it, thirty meters.',
            },
            {
              do: 'Find the first farms',
              ask: 'Farming began about 10,000 years ago. How far from the right-hand end is its mark?',
              replies: ['1 meter', '10 meters', '10 centimeters'],
              right: 0,
              why: 'Each meter is 10,000 years, so 10,000 years is one meter back from the present. Farming is the last thirtieth of the wall.',
            },
            {
              do: 'Find the first writing',
              see: 'Writing, about 5,000 years ago, is half a meter from the end. Every city and empire in this course is crowded into less than an arm’s length.',
            },
            {
              do: 'Look at the pale stretch',
              see: 'Before writing, people spoke, made art, buried their dead and shaped tools for some 295,000 years. We learn of them from bones, tools, paintings and DNA, not texts.',
            },
            {
              do: 'Work out the share',
              ask: 'About what share of our species’ time is the age of writing?',
              replies: ['About 2 percent', 'About 20 percent', 'About half'],
              right: 0,
              why: '5,000 is about 1.7 percent of 300,000. Written history is a thin slice. That is why archaeology matters so much.',
            },
          ],
          record: 'In your own words: why is it a mistake to think history is only what was written down?',
          after: 'Keep that wall in your head. Everything we study is recent, and almost all of it left a trace we can still read.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did a farm surplus lead to cities and states?',
          look: ['surplus', 'specialists', 'rulers', 'tax', 'city'],
          model: 'Farmers grew more food than they needed. Stored grain let some people stop farming and become potters, priests, soldiers or scribes. Rulers guarded the store and took a share as tax, and villages grew into cities and states.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'From surplus to state',
          kind: 'write',
          prompt: 'Write three to six sentences telling the chain: a farm surplus, then specialists, then rulers and tax. Use the words surplus and specialists.',
          starter: 'People farmed.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 140 words', words: [35, 140] },
            { name: 'Uses the word surplus', uses: 'surplus', flags: 'i' },
            { name: 'Uses the word specialists (or specialist)', uses: 'specialist', flags: 'i' },
            { name: 'Names rulers, kings or a government', uses: 'ruler|king|government|state|chief', flags: 'i' },
          ],
          hints: [
            'Begin with the grain: farmers grew more than they could eat. That is the surplus.',
            'Next sentence: because grain could be stored, some people did other work. Call them specialists and name two kinds.',
            'End with who guarded the store and took a share, and what that share is called.',
          ],
          solution: 'Farmers learned to grow more grain than they could eat, a surplus. Because the grain could be stored, some people no longer farmed and became specialists, such as potters, priests and scribes. Someone had to guard and share out the store, so rulers rose. They took a share as tax, and their villages grew into cities and states.',
          review: 'Look for the cause-and-effect order: surplus first, then specialists, then rulers and taxes. Praise a concrete example of a specialist; ask for the missing link if one step is skipped.',
          after: 'That is the oldest story in history, and you just told it in your own words.',
        },
      },
      { say: 'Next time: what happens when a state grows so big it has to rule many peoples at once. Empires.' },
    ],
    recap: [
      'Farming began on its own in several places about 10,000 years ago, each with its own crops.',
      'A surplus let some people specialize, and rulers who guarded the store took taxes.',
      'The first states rose on river valleys; early writing began as bookkeeping.',
      'Written history is only about 2 percent of our species’ time; archaeology covers the rest.',
    ],
    words: [
      { term: 'surplus', means: 'more food than the people who grew it need' },
      { term: 'specialist', means: 'a person who does one kind of work, such as a potter or scribe, instead of farming' },
      { term: 'state', means: 'a government with power over a territory: laws, taxes, officials, an army' },
      { term: 'civilization', means: 'a society with cities, rulers, specialists and usually writing' },
      { term: 'BCE', means: 'before the common era; the years count down toward year 1' },
      { term: 'archaeology', means: 'the study of the past from what people left behind: ruins, tools, bones' },
    ],
    homework: {
      deed: 'Draw the 30-meter timeline to scale on paper',
      how: 'Tape sheets of paper into a long strip, or use a hallway with sticky notes. Let 1 meter equal 10,000 years (1 centimeter, 100 years). Mark today, the first writing (50 cm back), the first farms (1 meter back) and the year you were born. Write down what surprised you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hist101-2',
    title: 'Empires: Persia, India, China and Rome',
    minutes: 14,
    goals: [
      'Say what an empire is and the tools it uses to hold land together',
      'Compare Persia, the Maurya, Qin and Han China, and Rome',
      'Count dates across BCE and CE correctly',
    ],
    steps: [
      {
        say: 'Last time, cities grew into states. Now the states keep growing. When one state rules many peoples by conquest, we call it an empire.',
        board: {
          title: 'HIST 101 · Lesson 2: Empires',
          lines: [
            'Empire: one state ruling many peoples',
            'The problem: how to hold a huge, mixed land together',
            'Four answers: Persia, Maurya India, Qin–Han China, Rome',
            'Look for the tools each one used',
          ],
        },
      },
      {
        say: 'We begin in Persia. Around 550 BCE, Cyrus the Great took power and built the largest empire the world had yet seen.',
        board: {
          title: 'The Persian (Achaemenid) Empire, 550–330 BCE',
          lines: [
            'Cyrus the Great founds it, about 550 BCE',
            'Darius I: provinces run by governors called satraps',
            'The Royal Road: over 1,500 miles, Sardis to Susa',
            'Standard coins, and local gods and customs left alone',
          ],
        },
      },
      { say: 'The Persian trick was a light touch. Pay your tribute, keep the peace, and you could keep your own gods, language and laws.' },
      {
        say: 'Next, India. About 321 BCE Chandragupta built the Maurya Empire. His grandson Ashoka ruled most of the subcontinent.',
        board: {
          title: 'The Maurya Empire, about 321–185 BCE',
          lines: [
            'Chandragupta; capital at Pataliputra, on the Ganges',
            'Ashoka, about 268–232 BCE',
            'After a bloody war in Kalinga he turned to Buddhism',
            'Edicts carved on rocks and pillars, in local languages',
          ],
        },
      },
      { say: 'Ashoka’s edicts still stand. They say he regretted the war, and they urge kindness, honesty and tolerance. An empire trying to rule with a conscience.' },
      { say: 'Later, under the Gupta, from about 320 CE, Indian scholars developed place-value numbers with a zero. That is the system you use today.' },
      {
        check: {
          ask: 'A ruler conquers a land with different gods and a different language. Which approach is Persia’s?',
          replies: ['Force everyone to adopt Persian gods at once', 'Let people keep their customs if they pay tribute and keep order', 'Leave the land and never return'],
          right: 1,
          why: 'Persia ruled lightly: governors, tribute, roads, and local customs left alone. That kept rebellions down across a huge, mixed territory.',
        },
      },
      {
        say: 'Now China. In 221 BCE the state of Qin beat its rivals and made one empire. Its ruler named himself First Emperor.',
        board: {
          title: 'Qin and Han China',
          lines: [
            'Qin, 221 BCE: one script, one coinage, one set of weights',
            'Han, 202 BCE–220 CE: officials trained in Confucian texts',
            'The Han send envoys west: the Silk Roads open',
            'Paper in use by about 100 CE',
          ],
        },
      },
      {
        check: {
          ask: 'A ruler orders one writing system, one coin and one set of weights across lands that speak many dialects. What is the aim?',
          replies: ['To end all trade', 'To make rule, tax and trade work the same everywhere', 'To make the army smaller'],
          right: 1,
          why: 'A shared script and common measures let officials in distant provinces read the same orders and count taxes the same way.',
        },
      },
      {
        say: 'Rome began as a city that threw out its kings about 509 BCE and ruled itself as a republic. In 27 BCE, Augustus became its first emperor.',
        board: {
          title: 'Rome',
          lines: [
            'Republic from about 509 BCE; first emperor Augustus, 27 BCE',
            'Greatest extent about 117 CE: Britain to Mesopotamia',
            'Roads, law, Latin, citizenship spread to conquered people',
            'Western empire ends 476 CE; the eastern half lasts to 1453',
          ],
        },
      },
      { say: 'Rome and the Han were about the same age and size, and knew little of each other. Silk reached Roman streets; Roman glass and coins reached China.' },
      { say: 'Africa had empires too. Aksum, in today’s Ethiopia, held the Red Sea port of Adulis and its trade. Its king Ezana took up Christianity in the 300s.' },
      { say: 'In the Americas, the Maya built great city-states with writing and a precise calendar, about 250 to 900 CE. Many cities, not one empire.' },
      {
        say: 'Put them together and a pattern shows: every empire solved the same problem with the same toolbox.',
        board: {
          title: 'The empire toolbox',
          lines: [
            'Roads and a fast messenger service',
            'An army, and officials loyal to the ruler',
            'Taxes, coins and common measures',
            'A shared script, law or belief to bind people',
          ],
        },
      },
      { say: 'A common ending: too big, too costly, split by fights over who rules. The Han fell in 220 CE, Rome’s west in 476. Roads and laws often stayed.' },
      {
        lab: {
          title: 'The great globe: where the empires stood',
          at: 1,
          intro: 'Come to the great globe. I want you to see where these four empires sat, because it explains something about all of them.',
          steps: [
            {
              do: 'Find Rome on the globe',
              see: 'Rome sits on the Italian peninsula at about 42 degrees north, in the middle of the Mediterranean, where ships could reach every coast of the empire.',
            },
            {
              do: 'Turn to Persepolis, in Iran',
              see: 'About 30 degrees north, on a high plateau. From here Persian roads ran west to the Aegean and east toward the Indus.',
            },
            {
              do: 'Find Pataliputra and Chang’an',
              see: 'Pataliputra, now Patna, on the Ganges at about 26 degrees north. Chang’an, near today’s Xi’an, on the Wei River at about 34 degrees north.',
            },
            {
              do: 'Compare the four',
              ask: 'What do these four heartlands have in common?',
              replies: ['All sit on the equator', 'All stand on islands far from neighbors', 'Good farmland near rivers or seas, in the middle latitudes'],
              right: 2,
              why: 'All four sit between roughly 25 and 42 degrees north, with farmland watered by rivers, rain or irrigation, and rivers or seas to carry goods. Farms feed armies and taxes.',
            },
            {
              do: 'Compare the globe with a flat map',
              see: 'Dara holds a flat Mercator map beside the globe. On it Greenland looks as big as Africa. On the globe it is a small island; Africa is about fourteen times bigger. Flat maps stretch the poles.',
            },
            {
              do: 'Stretch a string from Rome to Chang’an',
              see: 'It is thousands of miles, across mountains and deserts. No state ever ruled both ends. Silk crossed that gap in many hands, which is the next lesson’s story.',
            },
          ],
          record: 'In your own words: why do you think large empires grew where there was good farmland and water?',
          after: 'Geography does not decide history, but it sets the stage. Good maps make the cause and effect easier to see.',
        },
      },
      {
        solve: {
          title: 'How long did the Persian Empire last?',
          prompt: 'Cyrus the Great founded the Persian Empire about 550 BCE. It ended when Darius III died in 330 BCE after Alexander the Great’s conquest. About how many years was that?',
          answer: 220,
          unit: 'years',
          hints: [
            'BCE counts down toward zero, so subtract the smaller number from the larger: the empire’s start minus its end.',
            '550 − 330 = ?',
          ],
          solution: 'Both dates are BCE, so the years count down. 550 − 330 = 220 years. (Only when a span crosses from BCE to CE do you add and then take one off, since there is no year zero.)',
          after: 'Over two centuries. Persia outlasted most states of its day.',
        },
      },
      {
        note: {
          prompt: 'Pick one empire from today. Write two tools it used to hold its land together, and one reason it might have ended.',
          example: 'Han China: one script and officials trained in the same texts; it ended in 220 CE after rebellions and fights over power.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, what traveled across all those roads besides armies: goods, ideas, faiths and disease.' },
    ],
    recap: [
      'An empire is one state ruling many peoples. Every empire needed ways to hold them together.',
      'Persia ruled lightly with satraps and the Royal Road. Ashoka carved edicts. Qin standardized script and measures. Rome spread law and Latin.',
      'Their toolbox: roads, army, officials, taxes, common measures and a shared script, law or belief.',
      'Empires fell to overstretch and quarrels, but their roads, laws and ideas often outlived them.',
    ],
    words: [
      { term: 'empire', means: 'a state that rules many different peoples, usually after conquest' },
      { term: 'satrap', means: 'a governor of a province in the Persian Empire' },
      { term: 'tribute', means: 'payment a conquered people gives to its ruler' },
      { term: 'edict', means: 'an official public order, such as Ashoka’s carved on pillars' },
      { term: 'republic', means: 'a state ruled by elected officials, not a king; Rome before 27 BCE' },
      { term: 'CE', means: 'common era; the years from year 1 forward' },
    ],
    homework: {
      deed: 'Compare two empires in a four-row table',
      how: 'Pick two empires from today (Persia, Maurya, Han China, Rome). On paper, make a table with the rows: How was it ruled? How was it paid for? What held people together? Why did it end? Fill in each box in one sentence. Then write which one you would have rather lived in and why.',
      link: 'https://www.khanacademy.org/humanities/world-history',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hist101-3',
    title: 'Trade, faith and the great world religions',
    minutes: 14,
    goals: [
      'Describe the Silk Roads, the Indian Ocean and the Sahara trade',
      'Name the great world religions, where each began and how they spread',
      'Explain how trade also carried disease, such as the Black Death',
    ],
    steps: [
      {
        say: 'A merchant’s mule carries more than cargo. Today: what moved along the world’s trade routes, and why goods were only part of it.',
        board: {
          title: 'HIST 101 · Lesson 3: Trade and faith',
          lines: [
            'Three great networks of trade',
            'Goods, ideas, faiths… and germs',
            'The great religions: where they began',
            'How they spread along the routes',
          ],
        },
      },
      {
        say: 'There were three great networks. They overlapped, and many merchants used more than one.',
        board: {
          title: 'Three networks',
          lines: [
            'Silk Roads: overland and sea, China to the Mediterranean',
            'Indian Ocean: Africa, Arabia, India, Southeast Asia, China',
            'Trans-Saharan: camels, gold and salt, West Africa',
            'Silk Roads open about 130 BCE; busy for 1,500 years',
          ],
        },
      },
      { say: 'The Silk Roads were many routes, not one road. A Han envoy named Zhang Qian rode west about 138 BCE, and the roads opened after him.' },
      { say: 'The Indian Ocean ran on the monsoon. In winter the wind blows from the northeast, in summer from the southwest. Sailors timed whole voyages by it.' },
      { say: 'Across the Sahara, camel caravans carried salt south and West African gold north. Those caravans made kingdoms like Ghana and Mali rich.' },
      {
        check: {
          ask: 'A merchant wants to sail from India to East Africa and back in a year. Winter wind blows from the northeast, summer wind from the southwest. Her plan?',
          replies: ['Sail out and back in the same season', 'Wait until the wind stops', 'Sail out with the winter wind and come home with the summer wind'],
          right: 2,
          why: 'A northeast wind pushes ships southwest, toward Africa. When it reverses in summer it pushes them home. The monsoon is a built-in round-trip ticket.',
        },
      },
      {
        say: 'Faiths traveled with the merchants. Here is where the great religions began, a sketch to copy down.',
        board: {
          title: 'Where the great religions began',
          lines: [
            'Judaism: Middle East, about 3,000 years ago',
            'Hinduism: South Asia, no single founder',
            'Buddhism: north India, about 2,500 years ago',
            'Christianity: Roman Judea, 1st century CE',
            'Islam: Arabia, 600s CE; the Hijra, 622 CE',
          ],
        },
      },
      { say: 'In China, Confucius (551–479 BCE) taught duty, family, learning and good rule. It is more an ethic than a church; the Han made it state teaching.' },
      { say: 'Religions spread four ways: merchants, who carried them; monks and missionaries, who taught them; kings, who adopted them; and sometimes conquest.' },
      {
        say: 'Take Buddhism. Ashoka sent monks. Along the Silk Roads it reached Central Asia, then China by about the 1st century CE, then Korea and Japan.',
        board: {
          title: 'Buddhism on the move',
          lines: [
            'Born in north India; Siddhartha Gautama, the Buddha',
            'Ashoka sends monks abroad',
            'Silk Roads: Central Asia, then China',
            'Korea and Japan by the 500s CE',
            'Grew across Asia while fading in much of India',
          ],
        },
      },
      {
        say: 'Islam grew fastest in its first century. After Muhammad died in 632, caliphates ruled from Spain to the Indus within about a hundred years.',
        board: {
          title: 'Islam and the Indian Ocean',
          lines: [
            'Muhammad died 632; caliphs lead the community',
            'By 750: lands from Spain to the Indus valley',
            'Baghdad: a center of learning in the 800s',
            'Merchants carry it to East Africa, India, Indonesia, West Africa',
          ],
        },
      },
      { say: 'Scholars there translated Greek and Indian books and added their own. The word algebra comes from al-jabr, in a book by al-Khwarizmi in the 800s.' },
      { say: 'Christianity grew inside Rome despite persecution. Constantine ended it in 313; by 380 it was the state religion. Armenia and Aksum did so first.' },
      { say: 'Faiths also split. Catholic and Orthodox churches divided in 1054. Sunni and Shia Muslims differ over who should have led after Muhammad.' },
      { say: 'The roads carried a darker cargo. In 1347 plague reached the Mediterranean on ships. The Black Death killed perhaps a third or more of Europe.' },
      {
        check: {
          ask: 'Why did the Black Death spread so fast along the trade routes?',
          replies: ['Merchants spread it on purpose', 'Infected rats and fleas rode in ships and caravans, so busy routes carried it quickly', 'The disease only lives in deserts'],
          right: 1,
          why: 'Plague bacteria live in fleas on rats. Ships and caravans carried them to new ports. The same networks that move goods and ideas move germs.',
        },
      },
      {
        lab: {
          title: 'The silk road at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid out route cards. We are going to follow one bolt of silk from China to the Mediterranean.',
          steps: [
            {
              do: 'Lay the cards in order',
              see: 'Chang’an, then the oasis town of Dunhuang, then Samarkand, then Persian cities, then the Mediterranean port of Antioch. Five stops; thousands of miles.',
            },
            {
              do: 'Follow the silk',
              ask: 'Almost no merchant traveled the whole way. How did the silk get across?',
              replies: ['One merchant carried it all the way', 'It passed from trader to trader, sold on at each stage', 'It was floated down a single river'],
              right: 1,
              why: 'Goods moved in relays. Each merchant bought at one market and sold at the next, so a bolt of silk changed hands many times, and its price rose each time.',
            },
            {
              do: 'Add the goods coming back',
              see: 'Cards go the other way: glass, horses, wool, silver coins. Next to them Dara puts a monk with a scroll. Texts and beliefs also traveled.',
            },
            {
              do: 'Look at Samarkand',
              ask: 'What would a route like this do for a town like Samarkand?',
              replies: ['It stayed a small village', 'It grew rich as a market where languages and faiths met', 'It was ruined by the traffic'],
              right: 1,
              why: 'Towns where roads met became markets, banks and meeting places. Wealth and ideas piled up in those crossroads.',
            },
            {
              do: 'Add one more card',
              see: 'A sick traveler. In the 1340s the same road system helped carry plague. Dara says connection brings wealth, and risk.',
            },
          ],
          record: 'In your own words: how was a bolt of silk like a religion, and how was it unlike one, as it traveled?',
          after: 'A trade route is a road for everything. The goods are only what the merchants wrote down.',
        },
      },
      {
        note: {
          prompt: 'Choose one religion from the board. Write where it began, one way it spread, and one place it ended up.',
          example: 'Buddhism: began in north India; Ashoka sent monks and the Silk Roads carried it; it reached China, Korea and Japan.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'One route, one effect',
          kind: 'write',
          prompt: 'Write four to eight sentences. Choose one route (the Silk Roads, the Indian Ocean or the Sahara). Name what moved along it and describe one effect it had.',
          starter: 'Trade mattered.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 50 and 170 words', words: [50, 170] },
            { name: 'Names a route', uses: 'silk road|silk roads|indian ocean|sahara|trans-saharan|monsoon', flags: 'i' },
            { name: 'Names something that moved: goods, religion, ideas or disease', uses: 'silk|gold|salt|spice|paper|glass|horse|buddhis|islam|christian|idea|religion|plague|disease', flags: 'i' },
            { name: 'Says what effect it had', uses: 'because|so |led to|caused|result|as a result|grew|spread', flags: 'i' },
          ],
          hints: [
            'Pick a route and name it in your first sentence.',
            'Name at least one thing carried: a good, a faith, an idea, a disease.',
            'Finish with an effect, using a word like because, so or led to.',
          ],
          solution: 'The Indian Ocean was a trade network that linked East Africa, Arabia, India and Southeast Asia. Ships sailed out and back with the monsoon winds. They carried cloth, spices, gold and ivory. They also carried Islam, because Muslim merchants settled in port towns along the way. As a result, Swahili coast cities such as Kilwa grew rich and became centers of both trade and learning.',
          review: 'Look for a named route, at least one thing that traveled, and a real effect tied to it with because or led to. Do not demand a particular route.',
          after: 'Routes, cargo, effect: that is how a historian writes about trade.',
        },
      },
      { say: 'Next, the world around 1500, when the regions that had been trading by land and sea met oceans and each other in a new way.' },
    ],
    recap: [
      'Three networks, the Silk Roads, the Indian Ocean (run by the monsoon) and the Sahara, carried goods in relays.',
      'Judaism, Hinduism, Buddhism, Christianity and Islam began in different places and spread by merchants, monks, kings and sometimes conquest.',
      'Buddhism moved from India to East Asia; Islam moved to Spain, the Indus, East Africa and beyond.',
      'Roads that carry goods and ideas also carry disease, as the Black Death showed in 1347.',
    ],
    words: [
      { term: 'Silk Roads', means: 'the web of land and sea routes linking China, India, Persia and the Mediterranean' },
      { term: 'monsoon', means: 'a wind that reverses by season, which sailors used to cross the Indian Ocean' },
      { term: 'caravan', means: 'a group of traders and animals traveling together across a desert' },
      { term: 'missionary', means: 'a person who travels to teach a religion' },
      { term: 'caliphate', means: 'the Muslim state ruled by a caliph, the successor to Muhammad as leader' },
      { term: 'Black Death', means: 'the plague that killed a huge share of Europe’s people from 1347' },
    ],
    homework: {
      deed: 'Trace one everyday object’s journey on a map',
      how: 'Pick a thing you own: a shirt, a phone, a spice in the kitchen. Look at the label or search where its parts or plants come from. Mark each place on a printed world map or a free online map, and draw the route in order. In two sentences, say how it is like a bolt of silk.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hist101-4',
    title: 'The world around 1500: connections and collisions',
    minutes: 14,
    goals: [
      'Describe the major powers and regions in the world around 1500',
      'Explain why Europeans, the Aztec and the Inca met in such a violent collision',
      'Read a timeline and a map together to place events within a lifetime',
    ],
    steps: [
      {
        say: 'We end where History II begins. By 1500, the world’s regions were more tied together than ever, and about to be tied together by force.',
        board: {
          title: 'HIST 101 · Lesson 4: The world around 1500',
          lines: [
            'Many powers, none in charge of all',
            'Ming China, Ottomans, Mali and Songhai, Aztec and Inca',
            'Europe’s voyages open the oceans',
            'Connection, and then collision',
          ],
        },
      },
      {
        say: 'Start with the Mongols, because they set the stage. Genghis Khan united them in 1206, and their empire became the largest land empire ever.',
        board: {
          title: 'The world around 1450',
          lines: [
            'Ming China: 1368–1644, after the Mongols were driven out',
            'Ottoman Empire: took Constantinople in 1453',
            'Mali and Songhai: West African gold and learning',
            'Aztec and Inca: two great empires in the Americas',
            'Europe: small, rival kingdoms; printing from the 1450s',
          ],
        },
      },
      { say: 'For a century the Mongols kept roads safe from China to the Black Sea. Merchants, ideas and plague moved faster. By 1500 the empire had split apart.' },
      { say: 'The Ming sent giant fleets. Admiral Zheng He made seven voyages, from 1405 to 1433, to India, Arabia and East Africa. Then the court called them off.' },
      { say: 'Mali’s ruler Mansa Musa made a pilgrimage to Mecca in 1324 with so much gold that people talked of it for generations. Timbuktu drew scholars.' },
      { say: 'Songhai rose after Mali, peaking under Askia Muhammad, about 1493 to 1528. Farther south, Great Zimbabwe was a stone city in the gold trade.' },
      {
        check: {
          ask: 'Which sentence best describes the world around 1450?',
          replies: ['Europe ruled most of it', 'Several strong regions had their own trade, empires and learning; none dominated all', 'Only China had cities'],
          right: 1,
          why: 'Ming China, the Ottomans, West African kingdoms and the Americas were each powerful. Europe was one region among many, not yet the center.',
        },
      },
      {
        say: 'Across the Atlantic stood two huge states that did not know Europe existed. The Aztec, or Mexica, ruled from Tenochtitlan, on an island in a lake.',
        board: {
          title: 'The Aztec and Inca',
          lines: [
            'Aztec: capital Tenochtitlan, founded 1325; a triple alliance',
            'Demanded tribute from conquered towns',
            'Inca: capital Cusco; spread along the Andes after 1438',
            'Roads and runners; records kept on knotted cords (quipu)',
            'Inca: no script, no iron. Aztec: picture-writing, books',
          ],
        },
      },
      { say: 'Tenochtitlan may have held around 200,000 people, larger than most European cities. The Inca built thousands of miles of road through mountains.' },
      { say: 'Both empires were young and ruled through tribute and fear. Many of their subjects resented it, and that would matter very soon.' },
      {
        say: 'Now Europe. Portugal sailed down the African coast. Dias rounded the southern tip in 1488. Da Gama reached India in 1498. Spain backed Columbus.',
        board: {
          title: 'Seven decades that joined the world',
          lines: [
            '1453: Ottomans take Constantinople',
            '1488: Dias rounds southern Africa',
            '1492: Columbus lands in the Caribbean',
            '1498: Da Gama reaches India',
            '1519: Cortés lands in Mexico',
          ],
        },
      },
      { say: 'Why? Money from spices and gold, rivalry between kings, and new tools: sturdier ships, the compass, better maps. And printing spread the news.' },
      { say: 'Columbus thought the world was smaller than it is, and that Asia lay close. He never knew he had found continents unknown to Europe.' },
      {
        say: 'Then came the worst collision. Eurasians had lived for ages with herd animals and each other’s germs. In the Americas, no one had met smallpox.',
        board: {
          title: 'Why the collision was so lopsided',
          lines: [
            'Smallpox and measles: no earlier exposure, no immunity',
            'Epidemics ran ahead of the invaders',
            'Local rivals of the Aztec and Inca became allies',
            'Plus steel, guns and horses. And civil strife among the Inca',
            'Tenochtitlan fell 1521; Pizarro took Cusco 1533',
          ],
        },
      },
      {
        check: {
          ask: 'Why did epidemics hit the peoples of the Americas so hard in the 1500s?',
          replies: ['Europeans had a vaccine and they kept it back', 'The diseases only hurt people who farmed', 'They had never been exposed to these diseases, so had no immunity'],
          right: 2,
          why: 'Diseases such as smallpox had never reached the Americas. With no earlier exposure, nobody had any immunity, and the death toll was enormous.',
        },
      },
      { say: 'Beware of one-cause stories. Spain won through disease, local allies, weapons and its enemies’ divisions, all at once. No one was destined to win.' },
      {
        lab: {
          title: 'The timeline wall: a few decades that changed everything',
          at: 2,
          intro: 'Back to the timeline wall. This time we zoom in on a few decades, about 1450 to 1530. On this wall they are a stripe narrower than your finger.',
          steps: [
            {
              do: 'Mark 1453, 1492 and 1498',
              see: 'You pin Constantinople to the Ottomans in 1453, Columbus’s landfall in the Caribbean in 1492, and da Gama’s arrival in India in 1498. All three fit within 45 years.',
            },
            {
              do: 'Add Cortés in 1519',
              ask: 'How many years after Columbus’s landfall did Cortés land in Mexico?',
              replies: ['17 years', '27 years', '37 years'],
              right: 1,
              why: '1519 − 1492 = 27. Two generations of contact had not even passed before the Aztec capital was in Spanish hands, in 1521.',
            },
            {
              do: 'Choose a lifetime',
              ask: 'A woman born in 1470 lives to 1530. What did she see in her lifetime?',
              replies: ['Columbus’s landfall at age 22, and Tenochtitlan’s fall at age 51', 'The first printed Bible at age 15', 'Da Gama’s voyage when she was 8'],
              right: 0,
              why: 'The Gutenberg Bible dates to the 1450s, before her birth, and da Gama’s voyage was in 1498, when she was 28. Only the first answer fits her life.',
            },
            {
              do: 'Look at the wall to the right',
              see: 'The painted wall just goes on. This stripe is where History II starts, with oceans, empires and the first global trade.',
            },
          ],
          record: 'In your own words: why does it matter that these events happened so close together in time?',
          after: 'That is how you read a timeline: not each date alone, but how close they sit to each other.',
        },
      },
      {
        solve: {
          title: 'The fleets that did not stay',
          prompt: 'Zheng He’s last voyage ended in 1433, and Vasco da Gama reached India in 1498. How many years passed between the end of China’s last treasure voyage and da Gama’s arrival in India?',
          answer: 65,
          unit: 'years',
          hints: [
            'Both dates are CE, so subtract the earlier from the later.',
            '1498 − 1433 = ?',
          ],
          solution: '1498 − 1433 = 65 years. Chinese fleets had crossed the Indian Ocean decades before Portuguese ships did. The difference was not who could sail, but who kept sending ships.',
          after: 'Sixty-five years. The Ming court ended its treasure fleets; the Portuguese kept sending theirs. Remember that for History II.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why were the Aztec and Inca so vulnerable to the Spanish, even though they were powerful empires?',
          look: ['disease', 'smallpox', 'allies', 'immunity', 'weapons'],
          model: 'Smallpox and other diseases they had never met killed huge numbers before and during the fighting. Spain also gained local allies who resented Aztec tribute, and had steel weapons, guns and horses. Divisions among the Inca helped too.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A connection and a collision',
          kind: 'write',
          prompt: 'Write four to eight sentences about the world around 1500. Give one connection between regions (trade, faith or travel) and one collision (an invasion, disease or conquest).',
          starter: 'The world changed.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 50 and 170 words', words: [50, 170] },
            { name: 'Uses the word connection or connected', uses: 'connect', flags: 'i' },
            { name: 'Uses the word collision or collided', uses: 'collid|collision', flags: 'i' },
            { name: 'Names a place or people from the lesson', uses: 'ming|ottoman|mali|songhai|aztec|inca|spain|spanish|portug|china|africa|america', flags: 'i' },
          ],
          hints: [
            'Start with a connection: a route, a faith or a voyage that joined two regions.',
            'Then say what happened when two peoples met who had never met before. Use the word collision.',
            'End with one reason the collision went the way it did.',
          ],
          solution: 'By 1500 the regions of the world were more connected than ever. The Silk Roads, the Indian Ocean and the Sahara carried goods, faiths and ideas between Asia, Africa and Europe. Then Portuguese and Spanish ships crossed the oceans. A violent collision followed when Spain met the Aztec and Inca empires. Smallpox, local allies who hated Aztec tribute, and steel weapons together helped Spain conquer them within a few decades.',
          review: 'Look for a real connection and a real collision with a cause for the outcome. Praise any use of disease, allies or weapons as multiple causes rather than one.',
          after: 'Connections and collisions. Hold on to those words; they carry us into History II.',
        },
      },
    ],
    recap: [
      'Around 1450, Ming China, the Ottomans, Mali and Songhai, the Aztec and Inca were all powerful. No region ruled the world.',
      'Zheng He’s fleets sailed to East Africa and stopped in 1433; the Portuguese reached India in 1498 and kept going.',
      'Columbus (1492), da Gama (1498) and Cortés (1519) came within one lifetime.',
      'Smallpox with no immunity, local allies and weapons together explain the fall of the Aztec and Inca; no single cause tells it all.',
    ],
    words: [
      { term: 'Ming', means: 'the Chinese dynasty that ruled from 1368 to 1644' },
      { term: 'Ottoman Empire', means: 'the Turkish-led Muslim empire that took Constantinople in 1453' },
      { term: 'Aztec', means: 'the people of central Mexico whose empire was centered on Tenochtitlan' },
      { term: 'Inca', means: 'the Andean empire centered on Cusco, linked by roads' },
      { term: 'immunity', means: 'the body’s ability to resist a disease it has met before' },
      { term: 'tribute', means: 'payment a conquered people gives to its ruler' },
    ],
    homework: {
      deed: 'Make a timeline from 1300 to 1550 with eight events',
      how: 'Use the lesson’s events (Mansa Musa 1324, Tenochtitlan 1325, Zheng He 1405–1433, Constantinople 1453, Columbus 1492, da Gama 1498, Cortés 1519, Tenochtitlan 1521) and add two you look up. Draw them to scale on one strip of paper and color each by region. Circle any two that were close together and write one sentence on why that matters.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A region grows far more grain than its farmers can eat. Which development is most likely to follow?',
    replies: ['Full-time specialists and rulers who collect a share', 'The end of farming', 'A return to foraging', 'The immediate invention of paper money'],
    right: 0,
    why: 'A stored surplus frees some people from farming and gives rulers something to guard and tax. That is how villages became cities and states.',
  },
  {
    ask: 'Which date is the earliest?',
    replies: ['200 BCE', '100 BCE', '1 CE', '300 BCE'],
    right: 3,
    why: 'BCE years count down toward zero, so a larger BCE number is earlier. 300 BCE comes before 200 BCE, 100 BCE and 1 CE.',
  },
  {
    ask: 'The Persian Empire ruled lands with many languages and gods. What was its main approach?',
    replies: ['Remove all local customs', 'Governors, roads and tribute, with local customs mostly left alone', 'Relocate every population to the capital', 'Rule only through the army'],
    right: 1,
    why: 'Persia used satraps, the Royal Road and tribute, but let people keep their own gods and laws. That kept the peace across a vast land.',
  },
  {
    ask: 'After the war at Kalinga, what did the Maurya emperor Ashoka do?',
    replies: ['Conquered China', 'Abandoned his throne and left India', 'Turned toward Buddhism and carved edicts urging kindness and tolerance', 'Built the Great Wall'],
    right: 2,
    why: 'Ashoka regretted the bloodshed and inscribed edicts on rocks and pillars. They are among the oldest deciphered writing in India.',
  },
  {
    ask: 'The First Emperor of Qin ordered one script, one coinage and one set of weights. What was the main effect?',
    replies: ['It made trade impossible', 'It was a sign of weakness', 'It ended the Han dynasty', 'It helped officials rule and tax far-apart provinces the same way'],
    right: 3,
    why: 'Common script and measures let officials in distant provinces use the same rules. Standardizing tools is a classic way to hold a big land together.',
  },
  {
    ask: 'A bolt of silk leaves Chang’an. How does it most likely reach the Mediterranean?',
    replies: ['It is passed from trader to trader in stages', 'One merchant carries it the whole way', 'It sails straight there by the shortest route', 'It is made again in Rome'],
    right: 0,
    why: 'Silk Road goods moved in relays. Each trader sold to the next, so the cargo changed hands many times and grew in price.',
  },
  {
    ask: 'In which direction do monsoon winds blow in the Indian Ocean in summer?',
    replies: ['From the northeast', 'From the southwest', 'They do not blow in summer', 'Straight north to south'],
    right: 1,
    why: 'In summer the wind blows from the southwest, and in winter from the northeast. Sailors used the reversal to sail out and home.',
  },
  {
    ask: 'Why did epidemics devastate the peoples of the Americas after 1492?',
    replies: ['The diseases were new to them, so they had no immunity', 'They refused to wash', 'Europeans poisoned the water everywhere', 'They had too many doctors'],
    right: 0,
    why: 'Smallpox and measles had never reached the Americas. Without earlier exposure, people had no immunity, and the epidemics killed huge numbers.',
  },
  {
    ask: 'On a common Mercator map, Greenland looks about as large as Africa. About how much bigger is Africa really?',
    replies: ['About the same size', 'About twice as big', 'About fourteen times as big', 'About a hundred times as big'],
    right: 2,
    why: 'The Mercator map stretches shapes near the poles. Africa is about fourteen times bigger than Greenland. Only a globe shows true sizes.',
  },
  {
    ask: 'How would a historian best describe the world around 1450?',
    replies: ['Dominated by Europe', 'Dominated by the Aztec', 'Made of several strong regions, each with its own trade and states', 'Entirely without cities'],
    right: 2,
    why: 'Ming China, the Ottomans, Mali and Songhai, the Aztec and the Inca were each powerful. Europe was not yet in the lead.',
  },
];

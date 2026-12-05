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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hist101-5',
    title: 'Maps and timelines: scale, dates and distance',
    minutes: 13,
    goals: [
      'Turn a map scale and a speed into a distance and a travel time',
      'Count years correctly across BCE and CE',
      'Place events on a timeline drawn to scale',
    ],
    steps: [
      {
        say: 'Welcome back to the Map Room. Unit one gave you the story. Now we practice the skills that let you check a story for yourself, starting with numbers.',
        board: {
          title: 'HIST 101 · Lesson 5: Scale, dates, distance',
          lines: [
            'A map scale turns centimeters on paper into miles on land',
            'A speed turns miles into days of travel',
            'BCE and CE need one special rule when you cross zero',
            'Always check: does the answer make sense?',
          ],
        },
      },
      { say: 'Historians do arithmetic all the time. How long did a reign last? How far did the news travel? Could a caravan really make that trip in a month?' },
      { say: 'Today’s skills are small, but they are the ones that catch mistakes in other people’s work, and in your own.' },
      { say: 'Today’s skills are small, but they are the ones that catch mistakes in other people’s work, and in your own.' },
      { say: 'Today’s skills are small, but they are the ones that catch mistakes in other people’s work, and in your own.' },
      {
        say: 'First, map scale. A scale such as 1 cm = 500 km says one centimeter on the page stands for 500 kilometers of ground. Multiply for distance.',
        board: {
          title: 'Reading a map scale',
          lines: [
            'Scale: 1 cm = 500 km',
            'Measure with a ruler: say 6 cm',
            'Distance = 6 × 500 = 3,000 km',
            'A line on a flat map is a straight-line distance only',
          ],
        },
      },
      { say: 'That last line matters. Roads wind, rivers bend, and seas have to be sailed around. The real trip is almost always longer than the straight line.' },



      {
        check: {
          ask: 'On a map with the scale 1 cm = 200 km, two cities are 4.5 cm apart. About how far apart are they in a straight line?',
          replies: ['450 km', '900 km', '90 km'],
          right: 1,
          why: 'Multiply the measured length by the scale: 4.5 × 200 = 900 km. A road between them would likely be longer.',
        },
      },
      {
        say: 'Now travel time: days equal distance divided by speed. A loaded camel caravan might manage roughly 20 miles a day, and a walker about the same.',
        board: {
          title: 'Distance, speed, time',
          lines: [
            'Days = miles ÷ miles per day',
            'The Royal Road: about 1,500 miles',
            'A caravan at 20 miles a day: 1,500 ÷ 20 = 75 days',
            'Rest days and bad weather make it longer',
          ],
        },
      },
      {
        solve: {
          title: 'The caravan’s trip',
          prompt: 'A caravan must cover 1,200 miles along a trade route and travels 15 miles on each day it moves. How many days of travel is that, not counting rest days?',
          answer: 80,
          unit: 'days',
          hints: [
            'Days equals miles divided by miles per day.',
            'Divide 1,200 by 15.',
          ],
          solution: 'Days = distance ÷ speed = 1,200 ÷ 15 = 80 days of travel. Rest days would add more.',
          after: 'Eighty days. No wonder few merchants went the whole way and goods passed hand to hand.',
        },
      },
      { say: 'Next, dates. BCE years count down toward the start of the common era, and CE years count up. And here is the trap: there is no year zero.' },
      {
        say: 'The calendar goes from 1 BCE straight to 1 CE. So when a span crosses that line, you add the two numbers and subtract one.',
        board: {
          title: 'Counting across BCE and CE',
          lines: [
            'Both BCE: larger minus smaller. 550 − 330 = 220 years',
            'Both CE: later minus earlier. 476 − 117 = 359 years',
            'Crossing the line: add the two, then subtract 1',
            'Han Empire, 202 BCE to 220 CE: 202 + 220 − 1 = 421 years',
          ],
        },
      },
      {
        check: {
          ask: 'About how many years from 50 BCE to 50 CE, counting with no year zero?',
          replies: ['100 years', '101 years', '99 years'],
          right: 2,
          why: 'Crossing the line: 50 + 50 − 1 = 99. Between 1 BCE and 1 CE no year passes, which is why you subtract one.',
        },
      },
      {
        solve: {
          title: 'Across the line',
          prompt: 'The Roman Republic is traditionally dated from 509 BCE, and the last western emperor was removed in 476 CE. About how many years is that? Use the rule for crossing BCE and CE.',
          answer: 984,
          unit: 'years',
          hints: [
            'The span crosses from BCE to CE, so add the two numbers.',
            'Add 509 and 476, then subtract 1.',
          ],
          solution: '509 + 476 = 985, minus 1 for the missing year zero = 984 years. Many books just say about 1,000 years.',
          after: 'Right. Rome’s long story, from republic to the fall of the west, is nearly a thousand years.',
        },
      },
      { say: 'A habit worth keeping: ask whether each answer is sensible. If your caravan crosses a continent in four days, you divided wrong.' },
      { say: 'Ancient travelers did not have speedometers, so we use rough averages like these. They are estimates, and a good historian says so out loud.' },
      { say: 'The next time you read “the journey took three months,” try the arithmetic yourself. You will learn whether the claim is believable.' },
      { say: 'Ancient travelers did not have speedometers, so we use rough averages like these. They are estimates, and a good historian says so out loud.' },
      { say: 'The next time you read “the journey took three months,” try the arithmetic yourself. You will learn whether the claim is believable.' },
      { say: 'Ancient travelers did not have speedometers, so we use rough averages like these. They are estimates, and a good historian says so out loud.' },
      { say: 'The next time you read “the journey took three months,” try the arithmetic yourself. You will learn whether the claim is believable.' },
      {
        lab: {
          title: 'The timeline wall: place events to scale',
          at: 2,
          intro: 'Come to the timeline wall. This time we zoom in: one centimeter stands for 100 years. Our year is 2026. Let us place events.',
          steps: [
            {
              do: 'Set the scale',
              see: 'You mark the right-hand end as 2026 CE. Every centimeter you move left goes back 100 years. A 30-centimeter ruler reaches back about 3,000 years.',
            },
            {
              do: 'Place the fall of Rome in the west, 476 CE',
              ask: 'About how far from the right-hand end is 476 CE?',
              replies: ['About 15.5 cm', 'About 4.8 cm', 'About 155 cm'],
              right: 0,
              why: '2026 minus 476 is 1,550 years, and 1,550 ÷ 100 is 15.5 cm. Both dates are CE, so just subtract.',
            },
            {
              do: 'Place Columbus’s landfall, 1492',
              see: '1492 is 534 years back, about 5.3 centimeters from the end. The 1492 mark sits very near the present on a strip this long.',
            },
            {
              do: 'Place the start of the Han, 202 BCE',
              ask: 'How many years back is 202 BCE from 2026 CE, with no year zero?',
              replies: ['2,227 years', '2,228 years', '1,824 years'],
              right: 1,
              why: 'Crossing the line: 2,026 + 202 − 1 = 2,227 years. Add the two years, then subtract one for the missing year zero.',
            },
            {
              do: 'Step back and look at the strip',
              see: 'The Han, Rome, and Persia fall inside one arm’s length. The distances between them look small, but they were real centuries of lived time.',
            },
          ],
          record: 'In your own words: what did placing events to scale show you that a plain list of dates does not?',
          after: 'A timeline to scale lets you see gaps and overlaps. A list cannot.',
        },
      },
      {
        note: {
          prompt: 'Write the three-step recipe you will use for any distance or date question in this course.',
          example: 'Distance: measure, multiply by the scale. Time: divide by speed. Dates: subtract, and subtract one more if I cross BCE to CE.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we practice cause and effect: not just what happened, but how to explain why, without pretending there was only one reason.' },
    ],
    recap: [
      'A map scale multiplies measured centimeters into real distance; the real route is usually longer than the straight line.',
      'Travel time is distance divided by speed. Check that the answer is sensible.',
      'There is no year zero: crossing BCE to CE, add the two years and subtract one.',
      'A timeline drawn to scale shows gaps and overlaps that a list hides.',
    ],
    words: [
      { term: 'scale', means: 'the rule on a map that says how much real distance a centimeter stands for' },
      { term: 'straight-line distance', means: 'the shortest way between two points, ignoring roads and seas' },
      { term: 'caravan', means: 'a group of travelers and pack animals journeying together' },
      { term: 'common era (CE)', means: 'the years counted forward from year 1' },
      { term: 'span', means: 'the number of years between two dates' },
    ],
    homework: {
      deed: 'Measure three real distances on a map and time the trips',
      how: '1. Open any map (a printed atlas or a map on your computer) that shows a scale bar. 2. Choose three places a few hundred miles apart. 3. Measure each straight-line distance with a ruler or the map’s own measuring tool and multiply by the scale. 4. For each, work out how many days it would take at 20 miles a day. 5. Write one sentence on how the real road might differ. Keep your page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hist101-6',
    title: 'Cause and effect: explaining why it happened',
    minutes: 13,
    goals: [
      'Separate long-term causes from the trigger that set events off',
      'Explain an event with more than one cause, in order',
      'Spot the difference between a cause and a coincidence',
    ],
    steps: [
      {
        say: 'Students think history is dates. It is really cause and effect: why did this happen, and why then? Today we practice answering that question well.',
        board: {
          title: 'HIST 101 · Lesson 6: Why did it happen?',
          lines: [
            'Long-term causes: slow conditions that built up',
            'Trigger: the event that set things off',
            'Effect: what followed, short and long term',
            'Rarely one cause; usually several, working together',
          ],
        },
      },
      { say: 'Think of a match and a dry forest. The dry forest is a long-term condition and the match is the trigger. You need both for a fire.' },
      {
        say: 'Our case is the end of the Han in 220 CE. A weak answer says the emperors were bad. A strong answer lists the causes and puts them in order.',
        board: {
          title: 'Why the Han fell: a worked case',
          lines: [
            'Long term: child emperors and fighting court factions',
            'Long term: rich families gather land; poor farmers suffer',
            'Trigger: the Yellow Turban rebellion, 184 CE',
            'Effect: generals raised private armies and became warlords',
            'Result: the last emperor gave up the throne in 220 CE',
          ],
        },
      },
      { say: 'Notice what that list does. It does not blame one villain. It shows conditions, then a spark, then a chain of results that nobody fully controlled.' },
      { say: 'That is the shape of a good answer to any why question: conditions first, a spark, then consequences. We will reuse it all unit.' },
      { say: 'That is the shape of a good answer to any why question: conditions first, a spark, then consequences. We will reuse it all unit.' },
      { say: 'That is the shape of a good answer to any why question: conditions first, a spark, then consequences. We will reuse it all unit.' },
      { say: 'Try it on a news story tonight. Ask what slow conditions made it possible, and what the spark was. The pattern fits far more than ancient history.' },
      {
        check: {
          ask: 'In the Han case, which item is best described as the trigger?',
          replies: ['Wealthy families gathering land over decades', 'The Yellow Turban rebellion of 184 CE', 'The final emperor giving up the throne in 220 CE'],
          right: 1,
          why: 'The rebellion set things off and pushed generals to raise armies. The land problem was a long-term cause, and the final abdication was an effect.',
        },
      },
      {
        say: 'Now a trap: confusing a cause with a coincidence. Two things happening at the same time does not mean one caused the other.',
        board: {
          title: 'Cause or coincidence?',
          lines: [
            'Ask: could the effect have happened without it?',
            'Ask: did it come first? A cause cannot come after',
            'Ask: is there a link we can show, not just guess?',
            'Words like “because” demand evidence',
          ],
        },
      },
      {
        check: {
          ask: 'A town grows rich the same decade a new temple is built. Which claim needs the most evidence?',
          replies: ['The town grew rich in that decade', 'A temple was built in that decade', 'The temple caused the town’s wealth'],
          right: 2,
          why: 'The first two are facts you can look up. Saying the temple caused the wealth is a claim about cause, and it needs a shown link, not just timing.',
        },
      },
      {
        say: 'A second case, one you met in unit one: why did Spain defeat the Aztec Empire so fast? Name each cause, then rank them: which mattered most?',
        board: {
          title: 'Ranking causes: Spain and the Aztec, 1519–1521',
          lines: [
            'Smallpox: no immunity, huge deaths in Tenochtitlan',
            'Local allies who resented Aztec tribute',
            'Steel weapons, horses and a siege by water',
            'Historians weigh these differently; they all mattered',
          ],
        },
      },
      { say: 'Ranking is where your own judgment comes in. You may name the strongest cause, if you give reasons and admit the others.' },
      { say: 'Historians really do disagree about the weight of each cause for the Aztec fall. You are joining a live argument, not reciting an answer key.' },
      { say: 'Historians really do disagree about the weight of each cause for the Aztec fall. You are joining a live argument, not reciting an answer key.' },
      { say: 'Historians really do disagree about the weight of each cause for the Aztec fall. You are joining a live argument, not reciting an answer key.' },
      {
        say: 'One more tool: a chain of effects. A led to B, and B led to C. Tracing the chain, step by step, makes an explanation clear and checkable.',
        board: {
          title: 'The “because” chain',
          lines: [
            'Pattern: A happened, so B, which led to C',
            'Each link needs a reason, not just a word',
            'Test each link by saying “because” out loud',
            'A weak link is where an argument can be challenged',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “the emperors were bad” a weak explanation of the Han’s fall?',
          look: ['one cause', 'conditions', 'evidence', 'several', 'rebellion'],
          model: 'It names one cause and one person, and gives no evidence. A strong explanation shows several causes, such as court factions, land problems and the Yellow Turban rebellion, and how they led to the fall.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Explain a fall with more than one cause',
          kind: 'write',
          prompt: 'In four to seven sentences, explain why the Han dynasty fell in 220 CE. Name at least two long-term causes, the trigger, and an effect. Use the word because.',
          starter: 'The Han fell because the emperors were bad.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Uses the word because', uses: 'because', flags: 'i' },
            { name: 'Names the trigger: the Yellow Turban rebellion', uses: 'yellow turban|rebellion|rebel', flags: 'i' },
            { name: 'Names court trouble, land or child emperors', uses: 'child|court|faction|land|famil', flags: 'i' },
            { name: 'Names an effect: generals, warlords or armies', uses: 'general|warlord|army|armies', flags: 'i' },
          ],
          hints: [
            'Begin with the slow conditions: the court was split by factions around child emperors, and rich families held more and more land.',
            'Next, the trigger: the Yellow Turban rebellion of 184 CE. Say what it set off.',
            'End with the effect: generals raised private armies, and in 220 CE the last emperor gave up the throne.',
          ],
          solution: 'The Han dynasty fell because several problems built up over time. Child emperors left the court split between rival factions, and wealthy families gathered land while poorer farmers suffered. Then the Yellow Turban rebellion of 184 CE set the crisis off, because the government needed armies to put it down. Generals raised private armies and became warlords, and in 220 CE the last emperor gave up the throne.',
          review: 'Look for a clear order: slow conditions, then the trigger, then the effect. Praise any use of because that links two real events. Ask for a missing link if the writer only lists causes.',
          after: 'That is a real historical explanation: causes in order, with the links shown.',
        },
      },
      { say: 'Next time we practice reading a source: what a document actually tells you, and what it only wants you to believe.' },
    ],
    recap: [
      'A good explanation separates long-term causes from the trigger and the effects.',
      'Timing alone is not cause: ask whether a link can be shown.',
      'Several causes usually work together; you may rank them if you give reasons.',
      'Say “because” for each link in the chain, and test it with evidence.',
    ],
    words: [
      { term: 'cause', means: 'something that helps bring an event about' },
      { term: 'trigger', means: 'the event that sets a long-building situation off' },
      { term: 'effect', means: 'what follows from a cause' },
      { term: 'coincidence', means: 'two things happening together with no shown link' },
      { term: 'warlord', means: 'a military leader who rules an area with his own army' },
    ],
    homework: {
      deed: 'Write a cause-and-effect explanation of one event',
      how: '1. Pick one event from this course (the fall of Rome in the west, the spread of the Black Death, or the Spanish conquest of the Inca). 2. Look it up in a library book or an encyclopedia. 3. Write on paper two long-term causes, the trigger and two effects. 4. Write four sentences explaining it using the word because. 5. Circle the cause you think mattered most and write why.',
      link: 'https://www.britannica.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hist101-7',
    title: 'Reading a primary source with care',
    minutes: 14,
    goals: [
      'Tell a primary source from a secondary source',
      'Ask who made a source, for whom and why',
      'Say what a source proves and what it only claims',
    ],
    steps: [
      {
        say: 'Everything in this course came from somewhere. Today you learn to read the evidence itself, the way a historian does, with a few good questions.',
        board: {
          title: 'HIST 101 · Lesson 7: Reading a source',
          lines: [
            'Primary source: made at the time, by someone there',
            'Secondary source: written later, about the past',
            'Ask: who, when, for whom, why?',
            'A source can be true, biased, or both',
          ],
        },
      },
      { say: 'A primary source is a witness from the time: an edict, a receipt, a letter, a coin. A secondary source explains it later, like your textbook.' },
      {
        say: 'Our test case is Ashoka’s Major Rock Edict 13, carved about 260 BCE. The king looks back on the war in Kalinga. I will paraphrase it.',
        board: {
          title: 'The edict, in short',
          lines: [
            'Ashoka says he feels deep remorse for conquering Kalinga',
            'He says about 100,000 were killed and 150,000 deported',
            'He says he now values the Dharma: right living',
            'He asks his sons and grandsons not to seek new conquests',
          ],
        },
      },
      { say: 'Those numbers are what the king himself says. Historians treat them as his claim, not a count anyone checked.' },
      { say: 'Archaeologists have not dug up a count of the dead at Kalinga. So the numbers stay a claim from the person with the most reason to shape the story.' },
      { say: 'Archaeologists have not dug up a count of the dead at Kalinga. So the numbers stay a claim from the person with the most reason to shape the story.' },
      { say: 'Archaeologists have not dug up a count of the dead at Kalinga. So the numbers stay a claim from the person with the most reason to shape the story.' },
      {
        say: 'Here is the toolkit. Four questions will unlock almost any source: who made it, when, for whom, and for what purpose?',
        board: {
          title: 'The four questions',
          lines: [
            'WHO made it? A king, a clerk, a stranger?',
            'WHEN? How close to the events?',
            'FOR WHOM? Who was meant to read or hear it?',
            'WHY? What did the maker want people to think or do?',
          ],
        },
      },
      {
        check: {
          ask: 'A king has a message carved on a pillar by a public road. Who was the likely audience?',
          replies: ['Only the king’s private advisers', 'Travelers and local people, who could read or hear it read aloud', 'Historians twenty centuries later'],
          right: 1,
          why: 'A road and a pillar are public. The king wanted his subjects to see it. That tells us the edict was also a message to his people.',
        },
      },
      {
        say: 'Now apply them to Edict 13. Who: Ashoka. For whom: his people and officials. Why: to explain a new policy and show a ruler who changed.',
        board: {
          title: 'Edict 13, run through the questions',
          lines: [
            'Who: the emperor Ashoka himself',
            'When: about 260 BCE, soon after the war',
            'For whom: subjects and officials across the empire',
            'Why: to explain a change of policy and set an example',
          ],
        },
      },
      { say: 'Does that mean he lied? Not necessarily. A source can be sincere and still serve a purpose. The skill is noticing both.' },
      { say: 'Be fair to old writers. They were not trying to help you. They had their own reasons, and your job is to understand them.' },
      { say: 'Be fair to old writers. They were not trying to help you. They had their own reasons, and your job is to understand them.' },
      { say: 'Be fair to old writers. They were not trying to help you. They had their own reasons, and your job is to understand them.' },
      {
        check: {
          ask: 'Ashoka says 100,000 people died at Kalinga. What is the most careful way to use that number?',
          replies: ['Treat it as certain, because a king said it', 'Throw it out, because kings always lie', 'Report it as the king’s own claim and look for other evidence'],
          right: 2,
          why: 'A source is evidence, not a verdict. Say what it claims, who made the claim and why, and check it against other sources and archaeology.',
        },
      },
      {
        lab: {
          title: 'The route cards: three sources, one question',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid out three route cards, each with a different kind of source. Let us run the four questions on each.',
          steps: [
            {
              do: 'Read card one: a royal edict on a pillar',
              see: 'It praises the king’s mercy and commands officials to be fair. It was meant for everyone to see. It shows what the king wanted known, not everything he did.',
            },
            {
              do: 'Read card two: a merchant’s receipt on clay',
              see: 'It lists jars of oil, a price, and two witnesses. Nobody meant it for history. It is dull and very reliable about what it records.',
            },
            {
              do: 'Read card three: a traveler’s account written years later',
              see: 'It describes a far city with wonder and some exaggeration. The writer may have heard it from others. It was written for readers back home.',
            },
            {
              do: 'Choose the best source for a market price',
              ask: 'Which card is best for what oil really cost in that market?',
              replies: ['The royal edict', 'The merchant’s receipt', 'The traveler’s account'],
              right: 1,
              why: 'The receipt was made at the time, by someone paying, for a business purpose. An edict or a traveler’s wonder tells you something else.',
            },
            {
              do: 'Pick the best source for a king’s public image',
              ask: 'Which card tells you most about the image the ruler wanted?',
              replies: ['The merchant’s receipt', 'The traveler’s account', 'The royal edict'],
              right: 2,
              why: 'A public edict is the ruler’s own message. It is poor evidence for prices but excellent evidence for how he wanted to be seen.',
            },
          ],
          record: 'In your own words: why is no source “best” until you know what question you are asking?',
          after: 'Exactly. The question decides which source helps. Good historians use several and compare.',
        },
      },
      { say: 'Next, a habit. Read the source twice. The first time, for what it says. The second time, for what it leaves out and what the writer wanted.' },
      { say: 'Also check the translation. Most ancient sources reach us in a modern language, and a translator’s word choices can shift the meaning a little.' },
      { say: 'Also check the translation. Most ancient sources reach us in a modern language, and a translator’s word choices can shift the meaning a little.' },
      { say: 'Also check the translation. Most ancient sources reach us in a modern language, and a translator’s word choices can shift the meaning a little.' },
      {
        note: {
          prompt: 'Write the four source questions in your own words, with one example of a source and its purpose.',
          example: 'Who, when, for whom, why. A public edict: made by the king, for his people, to show he is a just ruler.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Analyze a source in a paragraph',
          kind: 'write',
          prompt: 'Imagine an inscription in which a king says that his generous gifts made all his people happy. In three to five sentences, say who made it, who it was for, and why it may not be the whole truth. Use the word claim.',
          starter: 'The king said everyone was happy.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Uses the word claim', uses: 'claim', flags: 'i' },
            { name: 'Says who made it: the king', uses: 'king|ruler|emperor', flags: 'i' },
            { name: 'Mentions the audience or purpose', uses: 'audience|for whom|meant|wanted|purpose|subjects|people who', flags: 'i' },
            { name: 'Suggests checking other evidence', uses: 'other|another|check|compare|evidence', flags: 'i' },
          ],
          hints: [
            'Start with who made the inscription and what it claims.',
            'Next say who was meant to read it, and what the king wanted them to think.',
            'End by saying what other evidence you would check, such as records, other writers or archaeology.',
          ],
          solution: 'The inscription is a claim by the king that his gifts made everyone happy. The king made it for his own subjects, who passed it on a public road. He wanted them to see him as generous and just. It may not be the whole truth, because a king rarely carves his failures in stone. To check it, I would compare tax records, other writers and what archaeology shows.',
          review: 'Look for who, for whom and why, and a check against other evidence. Praise anyone who separates what the source says from whether it is true.',
          after: 'That is source analysis. Four questions, one careful paragraph.',
        },
      },
      { say: 'Next time we practice comparing two empires and making a claim you can defend with evidence.' },
    ],
    recap: [
      'A primary source was made at the time; a secondary source explains the past later.',
      'Ask who made it, when, for whom and why.',
      'A source can be sincere and still serve a purpose: report it as a claim, then check it.',
      'No source is best until you know your question; use several and compare.',
    ],
    words: [
      { term: 'primary source', means: 'evidence made at the time of the events by someone who was there' },
      { term: 'secondary source', means: 'a later account that explains or interprets the past' },
      { term: 'edict', means: 'an official order or proclamation from a ruler' },
      { term: 'audience', means: 'the people a source was made for' },
      { term: 'bias', means: 'a leaning that shapes what a source says and leaves out' },
      { term: 'inscription', means: 'writing carved or stamped into stone, metal or clay' },
    ],
    homework: {
      deed: 'Analyze one primary source with the four questions',
      how: '1. Open the Internet History Sourcebooks (link) and pick one short ancient source, or choose an old letter or label from your own home. 2. Read it twice. 3. Write answers to who, when, for whom, why. 4. Write one sentence on what it proves and one on what it only claims. 5. Name one other source you would check it against.',
      link: 'https://sourcebooks.fordham.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hist101-8',
    title: 'Comparing empires and making a claim',
    minutes: 13,
    goals: [
      'Compare two states on the same points, not one at a time',
      'Write a claim that says something you can defend',
      'Back a claim with specific evidence',
    ],
    steps: [
      {
        say: 'Historians do not only tell stories. They argue. They make a claim and defend it with evidence. Today we practice both, using Han China and Rome.',
        board: {
          title: 'HIST 101 · Lesson 8: Compare and claim',
          lines: [
            'Compare: line up the same points for both',
            'Find similarities and differences',
            'Claim: a sentence someone could disagree with',
            'Evidence: facts that support the claim',
          ],
        },
      },
      { say: 'Why Han and Rome? They were about the same age and size, they never met, and they solved the same problems differently.' },
      { say: 'Historians call this the comparative method. Two cases side by side often show what one alone hides.' },
      { say: 'Historians call this the comparative method. Two cases side by side often show what one alone hides.' },
      { say: 'Historians call this the comparative method. Two cases side by side often show what one alone hides.' },
      {
        say: 'Step one is a table. Put the same questions to both empires. Do not describe one, then the other, then hope a pattern appears.',
        board: {
          title: 'Han China and Rome, side by side',
          lines: [
            'Dates: Han 202 BCE–220 CE; Roman empire 27 BCE–476 CE (west)',
            'People: both ruled tens of millions, estimates vary',
            'Held together by roads, taxes, an army and standard measures',
            'Han: officials trained in Confucian texts',
            'Rome: law, Latin and citizenship spread to conquered peoples',
          ],
        },
      },
      { say: 'In 212 CE the emperor Caracalla gave citizenship to nearly all free people in the empire. In Han China the bond was the civil service.' },
      { say: 'Keep the dates in your table too. They let you compare how long each state lasted, and a number is the best kind of evidence.' },
      {
        check: {
          ask: 'Which pair is a real similarity between Han China and Rome?',
          replies: ['Both used roads, taxes and common measures to hold a vast land together', 'Both made Latin the language of government', 'Both gave citizenship to all free people'],
          right: 0,
          why: 'Both empires used the toolbox from lesson 2. Latin and citizenship were Rome’s; Confucian-trained officials were the Han’s.',
        },
      },
      {
        say: 'Step two: turn the table into a claim. A claim is not a fact like “both had roads.” It is a statement that someone could reasonably argue against.',
        board: {
          title: 'Fact versus claim',
          lines: [
            'Fact: The Han census of 2 CE counted about 58 million',
            'Weak claim: Rome and Han were both empires',
            'Strong claim: Rome bound people by law, Han by schooling',
            'A strong claim is specific and arguable',
          ],
        },
      },
      { say: 'The weak claim is true, but nobody would argue with it. A strong claim takes a risk. That risk is what makes it interesting.' },
      { say: 'Read your own claim aloud and ask: would a smart classmate disagree? If everyone would nod and move on, push it further.' },
      { say: 'Read your own claim aloud and ask: would a smart classmate disagree? If everyone would nod and move on, push it further.' },
      { say: 'Read your own claim aloud and ask: would a smart classmate disagree? If everyone would nod and move on, push it further.' },
      { say: 'Do not worry that a claim might be wrong. A claim you can test is useful even if the evidence later changes your mind.' },
      {
        check: {
          ask: 'Which sentence is the strongest claim about Persia and Rome?',
          replies: ['Persia and Rome were both big', 'Persia ruled mainly by letting customs stand, while Rome spread its own law and language', 'Persia was in Asia and Rome was in Europe'],
          right: 1,
          why: 'It compares them on one point, makes a specific statement, and could be argued with. The others are too plain to defend or dispute.',
        },
      },
      {
        say: 'Step three: evidence. Every claim needs at least two or three specific facts: a date, a law, an officeholder. General words like “many” do not count.',
        board: {
          title: 'Backing a claim',
          lines: [
            'Claim: Rome bound people by law and citizenship',
            'Evidence 1: Caracalla’s citizenship grant, 212 CE',
            'Evidence 2: Roman roads and the use of Latin law courts',
            'Say how each fact supports the claim; do not just list',
          ],
        },
      },
      {
        solve: {
          title: 'How much longer?',
          prompt: 'Persia’s empire lasted about 220 years (550–330 BCE). The Han lasted 421 years. About how many times longer did the Han last than Persia? Round to one decimal.',
          answer: 1.9,
          tolerance: 0.05,
          hints: [
            'Divide the longer span by the shorter span.',
            '421 ÷ 220 is just under 2.',
          ],
          solution: '421 ÷ 220 = 1.91, so about 1.9 times as long. A number like this is evidence a claim about “lasting power” can use.',
          after: 'Almost twice as long. Numbers like that turn a hunch into evidence.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes a claim strong rather than weak?',
          look: ['specific', 'argue', 'evidence', 'disagree', 'risk'],
          model: 'A strong claim is specific and someone could reasonably disagree with it. It is backed by particular evidence, such as dates, laws or numbers, not just general words.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a claim and back it',
          kind: 'write',
          prompt: 'In three to five sentences, compare Han China and Rome. Start with a claim sentence, then give two specific pieces of evidence (a date, law, or number).',
          starter: 'Han China and Rome were both big empires.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 130 words', words: [40, 130] },
            { name: 'Mentions both Han and Rome', uses: '(?=[\\s\\S]*han)(?=[\\s\\S]*rome)', flags: 'i' },
            { name: 'Uses at least one date or number', uses: '\\d{2,}' },
            { name: 'Uses a comparison word: while, but, whereas or both', uses: 'while|but|whereas|both|however', flags: 'i' },
          ],
          hints: [
            'First sentence: one claim that compares the two, such as how each held its people together.',
            'Second: a specific fact for Rome, such as Caracalla’s citizenship grant in 212 CE.',
            'Third: a specific fact for Han China, such as officials trained in Confucian texts or the census of 2 CE.',
          ],
          solution: 'Both empires held a huge land together, but Rome did it through law and citizenship, while Han China did it through schooled officials. In 212 CE the emperor Caracalla gave citizenship to nearly all free people in the Roman empire. In the Han, officials trained in Confucian texts ran the provinces, and a census in 2 CE counted about 58 million people.',
          review: 'Look for a claim that could be argued, then specific evidence for each empire. Praise comparison words and dates. Ask for a fact where a vague word like many appears.',
          after: 'A claim, two facts, and a comparison. That is the skeleton of every history essay.',
        },
      },
      { say: 'Next, unit three: how people paid to work with history do their jobs today, starting with a museum wall label.' },



    ],
    recap: [
      'Compare empires on the same points in a table, not one after the other.',
      'A strong claim is specific and arguable; “both were empires” is only a fact.',
      'Back a claim with particular evidence such as dates, laws and numbers.',
      'Numbers like “1.9 times longer” turn a hunch into evidence.',
    ],
    words: [
      { term: 'claim', means: 'a statement that someone could reasonably argue for or against' },
      { term: 'evidence', means: 'facts and sources that support or test a claim' },
      { term: 'compare', means: 'to look at two things on the same points to find likenesses and differences' },
      { term: 'citizenship', means: 'full legal membership in a state, with rights and duties' },
      { term: 'census', means: 'an official count of a population' },
    ],
    homework: {
      deed: 'Write a claim that compares two empires, with two facts',
      how: '1. Pick two states from this course (Persia and Maurya India, or any two). 2. Make a small table with four rows: dates, size, how it ruled, how it ended. Fill it from a library book or an encyclopedia. 3. Write one strong claim comparing them. 4. Write two sentences of specific evidence. 5. Ask a friend: could someone disagree? If not, make it bolder.',
      link: 'https://www.worldhistory.org/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hist101-9',
    title: 'The museum label: a story in sixty words',
    minutes: 13,
    goals: [
      'Describe how a museum turns an object into a short, readable label',
      'Write a label with one big idea in plain words',
      'Say what a museum must know about where an object came from',
    ],
    steps: [
      {
        say: 'Unit three is about the work. Today you are a museum assistant. Your manager sends you an email, and by lunch she needs a label for a case.',
        board: {
          title: 'HIST 101 · Lesson 9: The museum label',
          lines: [
            'The request: a wall label for one object',
            'Tools: the object record, a style guide, a reading check',
            'The result: about 50 to 75 words, plain and true',
            'The handoff: send it with notes for the curator',
          ],
        },
      },
      { say: 'Here is her email: “We have a silk fragment from a Silk Roads exhibit. Visitors give each label about ten seconds. Can you draft it by noon?”' },
      { say: 'Her email is short, and it is full of constraints: one object, a tiny reader’s attention and a deadline. Real work usually looks like that.' },
      {
        say: 'Ten seconds is the first fact of the job. People walk past. So a label has one big idea, in words a thirteen-year-old could follow.',
        board: {
          title: 'What a good label does',
          lines: [
            'One big idea, not five',
            'Plain words; explain any term the first time',
            'Roughly 50 to 75 words; many museums aim near 50',
            'Large type, high contrast, easy to read standing up',
          ],
        },
      },
      { say: 'Before writing, open the object record: the file for one object, with what it is, its date, where it was made, its size and how the museum got it.' },
      {
        say: 'Museums keep these records in a collections database. Many fields you know from history: who, when, where, and why it matters.',
        board: {
          title: 'The object record',
          lines: [
            'Title or name; date; place of origin',
            'Materials and size',
            'Provenance: the chain of owners and where it was found',
            'Credit line: who gave or lent it',
          ],
        },
      },
      { say: 'Provenance matters most for ethics. If an object was dug up illegally or taken in war, a responsible museum must know, and be honest about it.' },
      {
        check: {
          ask: 'A museum is offered a carved stone with no record of where it was found. What is the responsible first step?',
          replies: ['Put it on display at once', 'Research its provenance before accepting or showing it', 'Clean it so it looks older'],
          right: 1,
          why: 'Without a known history the object may be looted or fake. Responsible museums check provenance first and are honest when they cannot be sure.',
        },
      },
      {
        say: 'Now the writing. A formula many museum teams use: say what it is, what it shows, and why a visitor should care. Three moves, in order.',
        board: {
          title: 'A label in three moves',
          lines: [
            '1. WHAT: name the object, its date and place',
            '2. SHOW: one thing visible in it, a clue to look for',
            '3. SO WHAT: what it tells us about people’s lives',
            'Cut anything that does not serve the big idea',
          ],
        },
      },
      {
        say: 'Take a different object, a clay lamp. “Oil lamp, used for light” tells nobody anything. Better: what it burned, who used it, and why it matters.',
        board: {
          title: 'Weak and stronger',
          lines: [
            'Weak: “Oil lamp, clay, 200 CE. Used for light.”',
            'Better: “A family’s evening light. Burning olive oil, a lamp',
            'like this let people work after dark in Roman towns.”',
            'Notice: a concrete image, then the meaning',
          ],
        },
      },
      {
        check: {
          ask: 'Which label opening best serves a ten-second reader?',
          replies: ['“Provenance: Private collection, 1932 acquisition.”', '“This woven silk traveled thousands of miles before anyone wore it.”', '“Fragment 14B, textile.”'],
          right: 1,
          why: 'It gives one vivid idea at once. The first and third are records for the museum, useful but not for the wall.',
        },
      },
      { say: 'Truth in a label means careful words. If nobody knows who made an object, write “probably” or “may have.” Never guess louder than the evidence.' },
      {
        lab: {
          title: 'The route cards: draft the label',
          at: 0,
          intro: 'Come to the demonstration table. Dara has pinned a silk fragment’s record beside the route cards. Let us build its label, one move at a time.',
          steps: [
            {
              do: 'Read the object record',
              see: 'It says: silk fragment, patterned, about 700 CE, found in a dry desert town on the Silk Roads. Provenance: excavated and exported legally, with papers.',
            },
            {
              do: 'Choose the big idea',
              ask: 'Which big idea fits ten seconds best?',
              replies: ['Silk came from China', 'A thread of silk can show how far goods and ideas traveled', 'Silk is a fiber made by silkworms'],
              right: 1,
              why: 'It ties the object to the exhibit’s theme: trade networks. The other two are true but do not say why this fragment matters.',
            },
            {
              do: 'Draft the “what” line',
              see: 'You write: “Patterned silk, about 700 CE. Found in a desert town on the Silk Roads.” It is short, dated and placed. Honest, with no guessing.',
            },
            {
              do: 'Check a risky word',
              ask: 'Nobody knows who wove it. Which phrase is honest?',
              replies: ['“Woven by a master in Chang’an”', '“Woven by Roman weavers”', '“Probably woven in China or Central Asia”'],
              right: 2,
              why: 'The record does not name the maker, so a careful label hedges with “probably” and gives a range it can support.',
            },
            {
              do: 'Count the words',
              see: 'Your full draft comes to 58 words. It fits in ten seconds of reading, in large type, with room to spare.',
            },
          ],
          record: 'In your own words: what is the difference between what the museum must know about an object and what goes on the wall?',
          after: 'The record is for the museum. The label is for the visitor. Keep them separate.',
        },
      },
      {
        note: {
          prompt: 'Write the three moves of a label in your own words, and one phrase you would use when you are not certain.',
          example: 'What it is, what to look at, why it matters. When unsure: “probably” or “may have been.”',
        },
      },
      { say: 'A last piece of the job: accessibility. Large type, good contrast, a seat nearby, and large-print or audio copies for visitors who need them.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a wall label',
          kind: 'write',
          prompt: 'Write a label of 40 to 75 words for this object: a pair of bronze weights from a Mesopotamian market, about 2000 BCE, used to weigh silver and grain. Say what it is, what it shows, and why it matters.',
          starter: 'These are weights.',
          tests: [
            { name: 'Between 40 and 75 words', words: [40, 75] },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Names the object: weights', uses: 'weight', flags: 'i' },
            { name: 'Gives a date or era', uses: 'bce|bc|2000|years ago|4,000', flags: 'i' },
            { name: 'Says why it matters: trade, fair, markets or trust', uses: 'trade|fair|market|trust|silver|grain|buyer|seller', flags: 'i' },
            { name: 'No more than one dash or semicolon', count: '[;—]', max: 1 },
          ],
          hints: [
            'Open with the object, its date and the place it is from.',
            'Next, one thing a visitor can look for or imagine: a buyer and a seller weighing silver.',
            'End with why it matters: fair weights let strangers trade and trust each other.',
          ],
          solution: 'These bronze weights come from a Mesopotamian market about 4,000 years ago. A merchant placed silver on one side of a scale and a weight on the other, so a buyer and a seller could agree on a fair price. Standard weights like these made trade between strangers possible. Honest measures are one of the oldest tools of a working city.',
          review: 'Look for one clear idea, plain words, and a date. Praise concrete images such as a buyer and seller at a scale. Ask the writer to cut anything not serving the main idea.',
          after: 'That is a real label: one idea, plain words, under a minute of reading.',
        },
      },
      { say: 'Send it with a short note: the draft, the word count, any doubts about facts, and who should check them. A curator would be glad of that email.' },
      { say: 'Notice what you did not do: invent a story to make the object exciting. A label that is plain and true beats one that is vivid and false.' },
    ],
    recap: [
      'A museum label has one big idea, plain words and about 50 to 75 words.',
      'The object record holds the facts and the provenance; the label is only what visitors need.',
      'Write what it is, what to look at, and why it matters; hedge with “probably” when unsure.',
      'Provenance and honesty are part of the job; accessible type is too.',
    ],
    words: [
      { term: 'provenance', means: 'the recorded history of an object’s owners and where it was found' },
      { term: 'curator', means: 'the person who researches and chooses what a museum shows' },
      { term: 'object record', means: 'the museum file of facts about one object' },
      { term: 'credit line', means: 'the line naming who gave or lent an object' },
      { term: 'accessibility', means: 'making something usable by as many people as possible' },
    ],
    homework: {
      deed: 'Rewrite a real museum label in sixty words',
      how: '1. Visit a museum, or open an online collection such as the Met’s (link). 2. Pick one object from before 1500. 3. Copy its label and count the words. 4. Write your own label of 50 to 70 words using what, show, so what. 5. Write two sentences on what you changed and why. Keep the page.',
      link: 'https://www.metmuseum.org/art/collection',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hist101-10',
    title: 'The lesson plan: teaching a class of thirty',
    minutes: 14,
    goals: [
      'Plan a 45-minute lesson from the goal backward',
      'Write a clear objective and a quick check for understanding',
      'Budget classroom time so the lesson actually fits',
    ],
    steps: [
      {
        say: 'Some historians work in classrooms. Your case today: a principal asks a new teacher for a 45-minute lesson on the Silk Roads for ninth graders.',
        board: {
          title: 'HIST 101 · Lesson 10: The lesson plan',
          lines: [
            'The request: one 45-minute class, thirty students',
            'Tools: a lesson plan, a source, an exit ticket',
            'Standards: what the state says students must learn',
            'The result: a plan another teacher could use',
          ],
        },
      },
      { say: 'Most teachers use backward design. Do not start with fun activities. Start with what students should be able to do at the end, then build back.' },
      {
        say: 'Step one is the objective: what students will be able to do, with a visible verb like explain, compare or list. “Understand” is too vague to check.',
        board: {
          title: 'Writing an objective',
          lines: [
            'Pattern: “By the end, students will be able to …”',
            'Use a verb you can observe: explain, compare, map',
            'Weak: Students will understand the Silk Roads',
            'Better: Students will explain two goods besides silk that moved',
          ],
        },
      },
      { say: 'In the U.S., states publish learning standards that schools follow. Check your own state’s world history standards before writing a real plan.' },
      { say: 'Standards are a floor, not a script. They say what students must learn. How you teach it, and with what sources, is your craft.' },
      {
        check: {
          ask: 'Which objective can a teacher actually check at the end of class?',
          replies: ['Students will appreciate trade', 'Students will explain how monsoon winds helped sailors', 'Students will think about the world'],
          right: 1,
          why: '“Explain” is something a student can do and a teacher can see in an answer. The others describe feelings or vague thinking.',
        },
      },
      {
        say: 'Step two is the check: an exit ticket. One or two questions students answer on paper before they leave, so you learn what actually stuck.',
        board: {
          title: 'The exit ticket',
          lines: [
            'One or two questions, answered in 3 to 5 minutes',
            'Matches the objective exactly',
            'Collected, not graded for a mark',
            'Tells the teacher what to reteach tomorrow',
          ],
        },
      },
      {
        say: 'Step three is the activity: students work with a source, like Silk Roads cards or a map. The students do the thinking, not just the teacher.',
        board: {
          title: 'A 45-minute plan',
          lines: [
            '5 min  Warm-up question on the board',
            '10 min  Mini-lesson with the map',
            '20 min  Groups work with source cards',
            '5 min  Exit ticket',
            '5 min  Transitions: moving, handing out, wrapping up',
          ],
        },
      },
      { say: 'That last line is easy to forget. Handing out papers and moving desks eat real minutes. A plan with no transition time runs over, every time.' },
      {
        solve: {
          title: 'Budget the class period',
          prompt: 'A class lasts 45 minutes. You plan a 5-minute warm-up, a 12-minute mini-lesson, a 20-minute group activity and a 5-minute exit ticket. How many minutes are left for transitions?',
          answer: 3,
          unit: 'minutes',
          hints: [
            'Add the four planned parts first.',
            '5 + 12 + 20 + 5 = 42. Subtract from 45.',
          ],
          solution: '5 + 12 + 20 + 5 = 42 minutes planned. 45 − 42 = 3 minutes left for transitions. That is tight, so a careful teacher would shorten something.',
          after: 'Three minutes is thin. A good teacher trims the activity a little.',
        },
      },
      {
        check: {
          ask: 'You have 30 students and want groups of 5 for the source cards. How many groups?',
          replies: ['5 groups', '6 groups', '7 groups'],
          right: 1,
          why: '30 ÷ 5 = 6 groups. Always do this arithmetic early, so you have 6 sets of source cards printed, not 5.',
        },
      },
      { say: 'Teachers also differentiate. Some students read slowly, some are learning English, some finish early. A good plan has a way in for each.' },
      {
        say: 'Last piece: the handoff. Write the plan so another teacher could run it if you are out sick: clear steps, a materials list and an answer key.',
        board: {
          title: 'A plan another teacher can use',
          lines: [
            'Objective and standard',
            'Materials: maps, cards, printed ticket',
            'Minute-by-minute steps',
            'Exit ticket and what a good answer looks like',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do teachers plan backward from the objective instead of starting with an activity?',
          look: ['objective', 'end', 'check', 'goal', 'activity'],
          model: 'Starting with what students should be able to do tells you what to check and what activity actually builds that skill. An activity chosen first may be fun but miss the goal.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write an objective and an exit ticket',
          kind: 'write',
          prompt: 'For a lesson on the Silk Roads, write one objective that starts “By the end of class, students will be able to” and uses an observable verb. Then write two exit ticket questions.',
          starter: 'Students will understand the Silk Roads.',
          tests: [
            { name: 'Starts with the objective pattern', uses: 'by the end of class,? students will be able to', flags: 'i' },
            { name: 'Uses an observable verb', uses: 'explain|compare|list|describe|map|identify|name', flags: 'i' },
            { name: 'Avoids the vague verb understand', lacks: 'understand|appreciate', flags: 'i' },
            { name: 'Has two questions', count: '\\?', min: 2 },
            { name: 'Between 30 and 100 words', words: [30, 100] },
          ],
          hints: [
            'Begin: By the end of class, students will be able to … and pick a verb you can observe.',
            'Use something from the lesson: a trade good besides silk, or how the monsoon helped sailors.',
            'Write two short questions that check exactly that skill.',
          ],
          solution: 'By the end of class, students will be able to explain two things besides silk that traveled along the Silk Roads. Exit ticket: 1. What are two things besides silk that traveled between Asia and the Mediterranean? 2. Why did most merchants trade in stages instead of traveling the whole route?',
          review: 'Look for an observable verb, a specific target and questions that match it. Praise matching; point out vague words such as understand.',
          after: 'Objective, check, match. That is the core of any good lesson plan.',
        },
      },
      { say: 'Send the plan to the principal with one line on what you will do if the activity runs long. That is how a professional email reads.' },
      { say: 'A good teacher also keeps a spare five-minute task in the pocket, such as a map to label, for the day the class finishes early.' },
    ],
    recap: [
      'Plan backward: write an objective with a verb you can observe, then the check, then the activity.',
      'An exit ticket tells the teacher what stuck and what to reteach.',
      'Budget every minute, including transitions, and do the group arithmetic early.',
      'Write the plan so another teacher could run it.',
    ],
    words: [
      { term: 'objective', means: 'a statement of what students will be able to do by the end of a lesson' },
      { term: 'exit ticket', means: 'a short question answered at the end of class to check learning' },
      { term: 'standards', means: 'the list of what a state says students should learn' },
      { term: 'differentiate', means: 'to adjust a lesson so students with different needs can learn it' },
      { term: 'transition', means: 'the time spent moving between parts of a lesson' },
    ],
    homework: {
      deed: 'Write and teach a 15-minute mini-lesson to one person',
      how: '1. Pick one idea from unit one (such as surplus or the monsoon). 2. Write an objective with an observable verb. 3. Plan three parts with minutes: hook, explain with a map or drawing, a check question. 4. Teach it to a friend or family member. 5. Write what they got right and what you would change.',
      link: 'https://www.loc.gov/programs/teachers/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hist101-11',
    title: 'The fact-check: is that claim true?',
    minutes: 13,
    goals: [
      'Break a claim into parts that can be checked',
      'Find and rank sources by reading across several pages',
      'Write a short verdict with evidence a reader can follow',
    ],
    steps: [
      {
        say: 'Historians also work as editors and researchers. Your case: a magazine editor sends a line from a draft and asks, “Is this true? Back by Friday.”',
        board: {
          title: 'HIST 101 · Lesson 11: The fact-check',
          lines: [
            'The claim: “Everyone in the Middle Ages thought Earth was flat.”',
            'Tools: library catalog, encyclopedias, a primary source',
            'The standard: rate it, show the evidence, name the sources',
            'The result: a short note to the editor',
          ],
        },
      },
      { say: 'First, break the claim into pieces. “Everyone” is a big word, “thought” is about belief, and “the Middle Ages” spans a thousand years.' },
      { say: 'Two or three small checkable pieces are much easier to test than one big sentence. Fact-checkers always start by slicing.' },
      {
        say: 'Next, find the best sources: reference works first, then historians’ books and articles, then the primary sources they cite.',
        board: {
          title: 'Where to look, in order',
          lines: [
            'Encyclopedia or reference work: a first map',
            'Books and journal articles by historians',
            'Primary sources they cite: a medieval text itself',
            'Library databases and librarians: ask for help',
          ],
        },
      },
      { say: 'A trick pros use is lateral reading. When a page makes a claim, open other tabs and see what other trusted sources say about the page and the claim.' },
      { say: 'It feels backward, since you leave the page you are checking. But a polished site can say anything. The outside view tells you whether to trust it.' },
      {
        check: {
          ask: 'A website makes a bold claim about history. What is the best first move?',
          replies: ['Read the whole site carefully', 'Open other sources and see what they say about it', 'Share it if it sounds right'],
          right: 1,
          why: 'Lateral reading checks the claim and the site from outside. Staying on one page lets that page decide what you believe.',
        },
      },
      {
        say: 'Now the evidence. Educated medieval Europeans, like the English monk Bede around 700 CE, wrote that Earth was a sphere, an idea from Greek scholars.',
        board: {
          title: 'What the evidence shows',
          lines: [
            'Eratosthenes, about 240 BCE, estimated Earth’s size',
            'Bede, about 700 CE: Earth is round like a ball',
            'Medieval university texts taught a spherical Earth',
            'Some people held other ideas; the claim is “everyone”',
          ],
        },
      },
      { say: 'Fact-checkers use a rating scale. True. Mostly true. Misleading. False. The rating should be the simple end of a longer, careful explanation.' },
      {
        check: {
          ask: 'Educated medieval writers taught that Earth was round. Which rating fits “everyone thought Earth was flat”?',
          replies: ['True', 'Mostly true', 'False'],
          right: 2,
          why: 'The evidence shows many educated people knew Earth was round. “Everyone” is wrong. Some may have held other ideas, but the claim as written fails.',
        },
      },
      {
        say: 'Now the write-up, which is where the work lives. State the claim, the verdict, the two or three best pieces of evidence, and how sure you are.',
        board: {
          title: 'A fact-check note',
          lines: [
            'Claim: quote it exactly',
            'Verdict: false, misleading, mostly true, true',
            'Evidence: two or three named sources, with dates',
            'Fix: a better sentence for the writer',
          ],
        },
      },
      { say: 'Always offer a fix. Instead of only “False,” give a sentence the editor can paste in: “Most educated people in the Middle Ages knew Earth was round.”' },
      {
        lab: {
          title: 'The great globe: how people knew Earth was round',
          at: 1,
          intro: 'Come to the great globe. Dara says this is the best tool for this claim. We will see why a round Earth was easy to know long before engines.',
          steps: [
            {
              do: 'Watch a ship leave on the globe',
              see: 'As a toy ship sails away, its hull slips from view before its mast. On a flat table both would shrink together. Sailors saw this for centuries.',
            },
            {
              do: 'Check the clue',
              ask: 'A ship’s hull vanishes before its mast. What does that suggest?',
              replies: ['The sea is curved', 'The ship is sinking', 'The sailors are tired'],
              right: 0,
              why: 'Curved water hides the low part first. This everyday clue helped ancient sailors and scholars see that Earth is round.',
            },
            {
              do: 'Watch a lunar eclipse model',
              see: 'Earth’s shadow on the model moon is always round, from any angle. Only a sphere always casts a round shadow. Greek writers used this point.',
            },
            {
              do: 'Rate the claim',
              ask: 'Which rating, with a reason, best fits “everyone in the Middle Ages thought Earth was flat”?',
              replies: ['True, because ordinary people never traveled', 'False, because educated people knew it was round', 'Mostly true, because books were rare'],
              right: 1,
              why: 'The evidence reaches back to ancient Greece and is repeated by medieval scholars. Rare books do not make the whole claim true.',
            },
          ],
          record: 'In your own words: why is “everyone” a risky word in a historical claim?',
          after: 'One counterexample is enough to break “everyone.” Careful writers use words like “most” or “some.”',
        },
      },
      {
        note: {
          prompt: 'Write the four parts of a fact-check note, and one risky word to watch for.',
          example: 'Claim, verdict, evidence, a fix sentence. Risky word: “everyone,” “always,” or “never.”',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the note to the editor',
          kind: 'write',
          prompt: 'Write a short note to an editor about the claim “Everyone in the Middle Ages believed Earth was flat.” Give a verdict, two pieces of evidence, and a corrected sentence. Keep it to 50 to 120 words.',
          starter: 'This claim is wrong.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Gives a verdict', uses: 'false|misleading|incorrect|not true|wrong', flags: 'i' },
            { name: 'Names evidence: Bede, Eratosthenes, Greek or scholars', uses: 'bede|eratosthenes|greek|scholar|university|sailor', flags: 'i' },
            { name: 'Offers a corrected sentence', uses: 'suggest|instead|better|correct|replace|fix', flags: 'i' },
            { name: 'Does not use the word always or never', lacks: '\\b(always|never)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the verdict in one plain word or phrase.',
            'Name two pieces of evidence, such as Bede’s writing about 700 CE and the Greek estimates of Earth’s size.',
            'End with a better sentence the editor can paste in: most educated people knew Earth was round.',
          ],
          solution: 'This claim is false. Educated people in the Middle Ages generally knew Earth was a sphere. The English monk Bede wrote about a round Earth around 700 CE, and the Greek scholar Eratosthenes had estimated its size about 240 BCE. I suggest instead: “Most educated people in the Middle Ages knew Earth was round.”',
          review: 'Look for a clear verdict, named evidence and a usable fix. Praise careful words such as most. Point out any broad words such as everyone in the writer’s own sentences.',
          after: 'Verdict, evidence, fix. An editor would be glad to get that on Thursday.',
        },
      },
      { say: 'Keep your notes. If the writer pushes back, you can show exactly where each fact came from. That is how you earn trust in this job.' },
      { say: 'And be willing to change your verdict. If a better source shows up, you say so. Fact-checkers follow the evidence, not their first guess.' },
    ],
    recap: [
      'Break a claim into parts, and watch risky words such as everyone, always and never.',
      'Use reference works first, then historians, then primary sources; read laterally.',
      'Rate the claim, show two or three named pieces of evidence, and offer a fix sentence.',
      'Keep your notes so every fact can be traced back to a source.',
    ],
    words: [
      { term: 'fact-check', means: 'to test a claim against reliable evidence before it is published' },
      { term: 'lateral reading', means: 'leaving a page to see what other sources say about it' },
      { term: 'verdict', means: 'the rating a fact-checker gives a claim' },
      { term: 'myth', means: 'a popular belief that is false or unsupported' },
      { term: 'counterexample', means: 'one case that shows a broad claim is wrong' },
    ],
    homework: {
      deed: 'Fact-check one history claim and write the note',
      how: '1. Find a claim about history in a post, video or ad (for example about Vikings or medieval life). 2. Break it into parts and circle any risky word. 3. Check it in an encyclopedia and one book or article by a historian. 4. Write a note of 60 to 120 words: claim, verdict, two named sources, and a fixed sentence. 5. Keep your links.',
      link: 'https://www.britannica.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hist101-12',
    title: 'The archive desk: cataloging a record',
    minutes: 13,
    goals: [
      'Handle and describe an old document the way archives do',
      'Fill in the standard fields of a catalog record',
      'Explain why archives keep donor, privacy and provenance records',
    ],
    steps: [
      {
        say: 'Last case: a donor arrives at the archive desk with a shoebox of her grandmother’s letters and photos. You are the assistant who catalogs it.',
        board: {
          title: 'HIST 101 · Lesson 12: The archive desk',
          lines: [
            'The request: save and describe a donated box',
            'Tools: accession log, catalog record, acid-free folders',
            'Rules: handling, privacy, donor agreement',
            'The result: a record anyone can search',
          ],
        },
      },
      { say: 'Archives are a community’s memory, and history starts there. Sumerian clay receipts were among the first archives, and the purpose is the same today.' },
      { say: 'Every book you read in this course rests on someone who saved a document and described it well enough to be found again.' },
      {
        say: 'Step one is accessioning: giving the donation an official number and writing down who gave it, when, and on what terms. That number never changes.',
        board: {
          title: 'Accession first',
          lines: [
            'Accession number, for example 2026.14',
            'Donor name, date, and signed donor agreement',
            'A short note on what the box holds',
            'The agreement says who owns it and who may copy it',
          ],
        },
      },
      { say: 'The donor agreement is not paperwork for its own sake. It says the archive may keep the papers and who may read them, and it protects both sides.' },
      { say: 'Ask the donor about the story too. A note such as “Anna’s letters, kept in her trunk since 1950” becomes part of the provenance.' },
      {
        check: {
          ask: 'A donor brings a box of papers. What does an archive do first, before reading or sorting?',
          replies: ['Throw out what looks unimportant', 'Accession it: assign a number and record the donor and terms', 'Put the papers on display'],
          right: 1,
          why: 'Accessioning gives the donation an identity and a paper trail. Sorting or discarding before that can lose track of where things came from.',
        },
      },
      {
        say: 'Handling rules are strict. Clean dry hands, pencil only, no tape or glue, rusting metal clips removed, papers stored flat in acid-free folders.',
        board: {
          title: 'Handling old paper',
          lines: [
            'Clean, dry hands; pencil only near the papers',
            'No tape, glue, staples or rubber bands',
            'Remove rusting metal clips carefully',
            'Acid-free folders and boxes, stored flat and cool',
          ],
        },
      },
      { say: 'Why pencil? Ink can leak or smear, and pencil can be erased. A mistake in ink on a hundred-year-old letter is permanent.' },
      { say: 'Archivists never fix a document. They preserve it as it is, torn corner and all, and write down its condition instead of improving it.' },
      {
        say: 'Step two is the catalog record. Each item or folder gets the same fields, so a researcher in another city can find it. Consistency is the whole point.',
        board: {
          title: 'The catalog record',
          lines: [
            'Title: a short description you write',
            'Creator and date, or an estimated date',
            'Format and extent: 3 letters, 1 photograph',
            'Description, condition, and where it is stored',
          ],
        },
      },
      {
        check: {
          ask: 'A letter has no date, but mentions “the new bridge opened last week.” What do you put for its date?',
          replies: ['Leave the field blank', 'An estimated date or range, marked as estimated, with your reason in a note', 'The date you cataloged it'],
          right: 1,
          why: 'Archivists estimate and say so. Brackets or “circa” mark a guess, and a note explains the clue. Using your own date would mislead researchers.',
        },
      },
      { say: 'Privacy is a real concern. Letters may hold health news, living people’s names or family secrets. Archives often restrict access for set years.' },
      {
        solve: {
          title: 'Plan the cataloging time',
          prompt: 'The box holds 4 folders with 25 letters each. You can catalog 15 letters an hour. How many hours will the letters take? Round to one decimal.',
          answer: 6.7,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            'First find the total number of letters: 4 × 25.',
            'Divide 100 by 15.',
          ],
          solution: '4 × 25 = 100 letters. 100 ÷ 15 = 6.67 hours, about 6.7. Plan across a few shifts, since careful work is slow.',
          after: 'Nearly seven hours. Archives are patient work, and managers need honest time estimates.',
        },
      },
      {
        lab: {
          title: 'The route cards: catalog three items',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid out three items from a family box. Let us catalog them with the standard fields.',
          steps: [
            {
              do: 'Describe the first item: a photograph',
              see: 'A small studio portrait of two children in their best clothes. On the back, in pencil, someone wrote “Anna and Pavel, 1923.” Your title: “Portrait of Anna and Pavel.”',
            },
            {
              do: 'Choose the date field',
              ask: 'The back says “1923” in someone’s handwriting. What goes in the date field?',
              replies: ['1923', '[1923], date from handwriting on the back', '2026'],
              right: 1,
              why: 'The date comes from a note, not the maker, so brackets and a note about the source tell researchers how much to trust it.',
            },
            {
              do: 'Describe the second item: a ticket',
              see: 'A steamship ticket stub, creased, with a faint stain. Format: 1 ticket. Condition: fair, stained at one corner. You note it in the condition field.',
            },
            {
              do: 'Check a privacy question',
              ask: 'A letter names a living relative’s medical problem. What does the archive do?',
              replies: ['Publish it online immediately', 'Flag it and follow the donor agreement on restricted access', 'Remove the page'],
              right: 1,
              why: 'Archives protect privacy by restricting access under the agreement, not by destroying records or posting everything.',
            },
          ],
          record: 'In your own words: why do archives use the same fields for every item?',
          after: 'Same fields mean a researcher anywhere can search and compare. That consistency is the product.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an archive record where an item came from and who gave it?',
          look: ['provenance', 'trust', 'donor', 'source', 'history'],
          model: 'Knowing who made, owned and donated a record tells researchers how far to trust it and protects the donor’s rights. Without that history, the record is just an object with no story.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a catalog description',
          kind: 'write',
          prompt: 'Write a catalog description of 30 to 80 words for this item: a folded letter, three pages, undated, in blue ink, from a woman to her sister about a harvest, with a torn corner. Include format, an estimated-date note and condition.',
          starter: 'A letter.',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Names the format: letter and three pages', uses: '(?=[\\s\\S]*letter)(?=[\\s\\S]*(three|3))', flags: 'i' },
            { name: 'Says the date is unknown or estimated', uses: 'undated|estimated|circa|probably|date', flags: 'i' },
            { name: 'Notes the condition', uses: 'torn|condition|corner|fair|fragile', flags: 'i' },
            { name: 'Mentions the subject: harvest or sister', uses: 'harvest|sister', flags: 'i' },
          ],
          hints: [
            'Begin with the format: a three-page letter in blue ink.',
            'Say it is undated and that a date would be an estimate, not a fact.',
            'End with the condition: a torn corner, and what it is about.',
          ],
          solution: 'Letter, three pages, in blue ink, from a woman to her sister, describing the harvest and the family’s work. Undated; any date would be an estimate based on handwriting and paper. Condition: fair, with a torn corner on page one and light folding creases. Stored flat in an acid-free folder.',
          review: 'Look for format, date handling, subject and condition in plain words. Praise any clear sign that the date is a guess. Point out missing fields.',
          after: 'Short, consistent, honest. Catalog records read exactly like that.',
        },
      },
      { say: 'Send the record to your supervisor with the number of items done and a list of anything you were unsure about. That is a professional handoff.' },
    ],
    recap: [
      'Accession first: a permanent number, the donor, and a signed agreement.',
      'Handle paper with clean hands and pencil, no tape or staples, and store it flat in acid-free folders.',
      'A catalog record uses the same fields every time; estimate dates and say they are estimates.',
      'Privacy and the donor agreement shape who can see a record.',
    ],
    words: [
      { term: 'archive', means: 'a place or collection that keeps records of lasting value' },
      { term: 'accession', means: 'the official recording of a new donation under a permanent number' },
      { term: 'catalog record', means: 'a standard description of one item so that others can find it' },
      { term: 'acid-free', means: 'paper or board made not to yellow and damage what it holds' },
      { term: 'donor agreement', means: 'the signed paper that says who owns a gift and how it may be used' },
    ],
    homework: {
      deed: 'Catalog three items from your home in a spreadsheet',
      how: '1. Choose three safe, ordinary items such as a photo, a ticket and a letter or card. Do not use anything private about other people. 2. Make a spreadsheet with columns: number, title, date, format, description, condition, storage. 3. Fill one row each, and mark guessed dates as estimated. 4. Store items flat in a clean folder. 5. Save the file.',
      link: 'https://www.loc.gov/preservation/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hist101-13',
    title: 'Project, step one: choose a thing and plan its story',
    minutes: 14,
    goals: [
      'Choose a traded good that you can really research',
      'Turn it into a question with a clear scope',
      'Plan four sittings and a four-page layout',
    ],
    steps: [
      {
        say: 'Unit four is one project, carried through four lessons: a four-page illustrated guide called “The Biography of a Thing.” Today we plan it.',
        board: {
          title: 'HIST 101 · Lesson 13: Plan your project',
          lines: [
            'Project: a 4-page guide to one thing traded before 1500',
            'Page 1: the question. Page 2: the route map',
            'Page 3: the timeline. Page 4: what changed, and sources',
            'Four sittings: plan, do, check, finish',
          ],
        },
      },
      { say: 'Pick an everyday thing that people carried far before 1500: salt, silk, paper, pepper, cotton, iron, glass or horses. You will tell its life story.' },
      {
        say: 'Not every thing makes a good project. Use three tests before you commit. If it fails one, pick another.',
        board: {
          title: 'Three tests for a good thing',
          lines: [
            'Traded before 1500, and moved between two regions or more',
            'You can find three sources: two books and one older source',
            'You care about it. You will spend four sittings on it',
            'Not too broad: “food” is too big, “pepper” is workable',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice passes the three tests best for a four-sitting project?',
          replies: ['“Money”', '“Pepper from India to Europe”', '“Everything on the Silk Roads”'],
          right: 1,
          why: 'Pepper is one thing with a known route and plenty of sources. The other two are far too broad to finish in four sittings.',
        },
      },
      { say: 'Next, a question. “What is salt?” can be answered in one line. A good question needs a story and a reason: how, why, or what changed.' },
      {
        say: 'A strong question joins the thing to a place, a period and an effect. It makes you collect evidence instead of copying a definition.',
        board: {
          title: 'From topic to question',
          lines: [
            'Topic: salt',
            'Narrower: salt in the Sahara trade',
            'Q: How did Saharan salt help build West African towns?',
            'A good question starts with how or why',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best research question?',
          replies: ['What is silk?', 'Why did Chinese silk matter so much to buyers in Rome?', 'Silk is soft and shiny'],
          right: 1,
          why: 'It begins with why, names a place, and can be answered with evidence. The first has a one-line answer; the third is not a question.',
        },
      },
      { say: 'Scope means deciding what is in and what is out. You cannot tell all of silk’s story in four pages. Choose one route and one period.' },
      { say: 'A narrow project done well beats a huge one left half done. You can always widen it later, in a longer paper.' },
      {
        say: 'Here is the layout. Four pages is short, so every page has a job. Plan the words too: about 600 in all, plus a map and a timeline.',
        board: {
          title: 'The four pages',
          lines: [
            '1. Title and question, plus a short intro (about 90 words)',
            '2. Route map with a caption (about 220 words)',
            '3. Timeline of 6 to 8 events, to scale',
            '4. What changed, a closing, and your sources (about 190 words)',
          ],
        },
      },
      {
        solve: {
          title: 'The word budget',
          prompt: 'Your guide is about 600 words. The intro uses 90, the route page 220 and the “what changed” page 190. How many words are left for your closing paragraph?',
          answer: 100,
          unit: 'words',
          hints: [
            'Add the three planned parts first.',
            '90 + 220 + 190 = 500. Subtract from 600.',
          ],
          solution: '90 + 220 + 190 = 500 words planned. 600 − 500 = 100 words for the closing. Short writing needs careful budgeting.',
          after: 'A hundred words. A closing has to be sharp, so plan it now.',
        },
      },
      {
        lab: {
          title: 'The great globe: trace your thing’s road',
          at: 1,
          intro: 'Come to the great globe. Dara keeps colored string beside it. Let us practice finding where your thing came from and where it went.',
          steps: [
            {
              do: 'Pin the place where it begins',
              see: 'You pin the source on the globe. Pepper starts on the southwest coast of India, and salt for West Africa starts in desert mines. The pin makes the origin concrete.',
            },
            {
              do: 'Stretch string to the main buyer',
              see: 'You run string from the source to a faraway market. The curve of the globe shows a shorter path than a flat map would, and the string shows where it must pass land or sea.',
            },
            {
              do: 'Check the route for a barrier',
              ask: 'The string crosses a desert, a sea and a mountain range. What should your plan say?',
              replies: ['Ignore them; the string is the route', 'Name how traders crossed each barrier, and who profited along the way', 'Pick a thing with no barriers'],
              right: 1,
              why: 'Barriers and middlemen are the story: camels for deserts, monsoon ships for seas, towns that taxed the passing goods.',
            },
            {
              do: 'Write the one-line question',
              ask: 'Which question fits a route you just traced?',
              replies: ['What is pepper?', 'How did pepper reach European kitchens, and who gained along the way?', 'Pepper is hot'],
              right: 1,
              why: 'It names the route and the people, and can be answered with sources. The others would end on page one.',
            },
          ],
          record: 'In your own words: what did the globe show you about your thing’s route that a list of places would not?',
          after: 'A route is a story of places and people. Keep that string in your mind when you plan.',
        },
      },
      {
        note: {
          prompt: 'Write your chosen thing, your research question, and the three tests it passed.',
          example: 'Pepper. How did pepper reach European kitchens, and who gained along the way? Traded, sources exist, I am curious.',
        },
      },
      { say: 'Finally, plan the sources. Aim for two books or articles by historians and one older source, such as a traveler’s account, in translation.' },
      { say: 'Your public library is the best tool here. Librarians help people find sources every day, and it costs nothing to ask.' },
      { say: 'And schedule four sittings of 30 to 45 minutes each. Write them on a calendar today. A project with no dates usually has no ending.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write your project plan in four to six sentences: the thing you chose, your research question, the route or period you will cover, and two sources you will look for.',
          starter: 'My project is about salt.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Has a research question', count: '\\?', min: 1 },
            { name: 'Starts the question with how or why', uses: '\\b(how|why)\\b[^.?!]*\\?', flags: 'i' },
            { name: 'Names a source to find', uses: 'book|article|source|library|account|encyclopedia', flags: 'i' },
          ],
          hints: [
            'First sentence: the thing you chose and one reason you care about it.',
            'Next: your question, beginning with how or why, naming a route or a place.',
            'End with the two sources you will look for and when you will start.',
          ],
          solution: 'I chose pepper because I love cooking and want to know where the spice came from. My question is: how did pepper from India’s coast reach European kitchens, and who gained along the way? I will cover the route by sea and land from about 1200 to 1500. I will look for two books by historians, one library article, and a traveler’s account in translation. I will begin at the library on Saturday.',
          review: 'Look for a how or why question, a limited scope and named sources. Praise a plan with a date. Ask for narrowing if the topic is too broad.',
          after: 'A thing, a question, a scope and sources. That is a real research plan.',
        },
      },
      { say: 'Next time you do the work: gathering evidence, keeping notes you can trust, and drafting the first pages.' },
    ],
    recap: [
      'Choose a thing that was traded before 1500, has sources, and that you care about.',
      'A strong research question begins with how or why and names a place and period.',
      'Scope means deciding what is out; plan four pages, a word budget and four sittings.',
      'Plan sources early: two books or articles and one older source.',
    ],
    words: [
      { term: 'research question', means: 'a question that your project will answer with evidence' },
      { term: 'scope', means: 'the limits of what a project covers' },
      { term: 'route', means: 'the path goods and people followed between places' },
      { term: 'middleman', means: 'a trader who buys from one person and sells to another, taking a profit' },
      { term: 'source plan', means: 'a list of the kinds of sources you will look for' },
    ],
    homework: {
      deed: 'Choose your thing, write your question, and schedule four sittings',
      how: '1. List three possible things and test each against the three tests. 2. Choose one. 3. Write a research question beginning with how or why. 4. Look it up in an encyclopedia and write down three place names on its route. 5. Write your four-page layout with a word budget. 6. Put four sittings on a real calendar. Keep the page.',
      link: 'https://www.britannica.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hist101-14',
    title: 'Project, step two: gather evidence and draft',
    minutes: 14,
    goals: [
      'Take notes that keep each fact tied to its source',
      'Paraphrase honestly and avoid plagiarism',
      'Draft a paragraph with a claim, evidence and explanation',
    ],
    steps: [
      {
        say: 'Today is the working sitting. You will gather evidence for your thing and write the first draft of your pages. Notes first, then writing.',
        board: {
          title: 'HIST 101 · Lesson 14: Gather and draft',
          lines: [
            'Take notes with the source written beside each fact',
            'Paraphrase in your own words; quote only when needed',
            'Draft in paragraphs: claim, evidence, explanation',
            'Mark every doubt, to check in lesson 15',
          ],
        },
      },
      { say: 'Good notes decide whether the project works. Notes that lose their source are useless, because you cannot check a fact you cannot trace.' },
      { say: 'Many students lose points and trust here. They paste facts into a document, forget where they came from, and cannot defend them later.' },
      {
        say: 'Use a simple note format. One fact per note, the source beside it, a page number if there is one, and a mark if it is a quote or your own words.',
        board: {
          title: 'A note you can trust',
          lines: [
            'Fact: pepper grown on India’s southwest coast',
            'Source: author, title, page',
            'Mark: P for paraphrase, Q for a direct quote',
            'Doubt: write “check” if two sources disagree',
          ],
        },
      },
      { say: 'Now the honesty rule. Plagiarism is using someone’s words or ideas as if they were your own. It includes copying a paragraph and changing a few words.' },
      { say: 'Credit is not only a rule. It is a courtesy to the people whose work you build on, and a trail that lets readers check you.' },
      {
        say: 'A paraphrase puts the idea in your own words and sentence shape, and still names the source. A quotation keeps the exact words, in quote marks.',
        board: {
          title: 'Quote or paraphrase',
          lines: [
            'Quote: exact words, in quotation marks, with the source',
            'Paraphrase: your own words and structure, with the source',
            'Swapping a few words is not a paraphrase',
            'Common knowledge (Earth is round) needs no source',
          ],
        },
      },
      {
        check: {
          ask: 'You copy a sentence and change two words. What have you done?',
          replies: ['A paraphrase', 'Plagiarism: the sentence is still the author’s', 'Common knowledge'],
          right: 1,
          why: 'Changing a couple of words keeps the author’s structure and phrasing. Rewrite the idea from scratch, or quote it exactly and give the source.',
        },
      },
      {
        say: 'Now weigh your sources. A historian’s book with notes beats an unsigned web page. A traveler’s account is a witness, not the truth.',
        board: {
          title: 'Weighing your sources',
          lines: [
            'Author named and qualified? Publisher or university?',
            'Does it cite its own sources?',
            'Is it from the time (primary) or later (secondary)?',
            'Do two sources agree? Mark any disagreement',
          ],
        },
      },
      {
        check: {
          ask: 'Two books disagree on the date a trade route opened. What do you do?',
          replies: ['Pick the date you like better', 'Leave the date out entirely', 'Note both dates and sources, and say historians differ'],
          right: 2,
          why: 'Honest research shows the disagreement. Noting both, with sources, keeps your guide accurate and shows the reader how the evidence stands.',
        },
      },
      {
        say: 'Time to write. A paragraph with three parts: a claim, the evidence for it, and a sentence that explains how the evidence proves the claim.',
        board: {
          title: 'A paragraph that works',
          lines: [
            'Claim: Salt made Saharan trade towns rich',
            'Evidence: slabs mined at Taghaza went south by camel for gold',
            'Explain: merchants taxed the passing goods, so towns grew',
            'One idea per paragraph, in the order of the story',
          ],
        },
      },
      {
        lab: {
          title: 'The timeline wall: place your thing’s events',
          at: 2,
          intro: 'Come to the timeline wall. Page three of your guide is a timeline. Let us practice with a sample thing: salt in the Sahara trade.',
          steps: [
            {
              do: 'Choose a scale for the strip',
              see: 'Your events fall between about 800 and 1500 CE, so you let one centimeter stand for 25 years. A 30-centimeter strip then covers 750 years.',
            },
            {
              do: 'Place 1324, Mansa Musa’s pilgrimage',
              ask: 'The strip begins at 800. How far along is 1324 at 25 years a centimeter?',
              replies: ['About 21 cm', 'About 52 cm', 'About 5 cm'],
              right: 0,
              why: '1324 − 800 = 524 years, and 524 ÷ 25 ≈ 21 cm. Doing the arithmetic keeps the spacing honest.',
            },
            {
              do: 'Place two events close together',
              see: 'You place events at 1324 and 1325 almost on top of each other. You label one above the line and one below so both stay readable.',
            },
            {
              do: 'Check the spacing',
              ask: 'A long gap with no events appears on your strip. What should you do?',
              replies: ['Move events so the gap closes', 'Leave it; the gap is information', 'Remove the whole strip'],
              right: 1,
              why: 'A timeline to scale shows real quiet stretches. Squeezing events together would give the reader a false picture.',
            },
          ],
          record: 'In your own words: why is a timeline drawn to scale better than a simple list for your guide?',
          after: 'A scaled strip tells the truth about spacing. Use it for your page three.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a paraphrase and plagiarism?',
          look: ['own words', 'source', 'copy', 'structure', 'credit'],
          model: 'A paraphrase puts the idea in your own words and sentence shape and still names the source. Plagiarism uses someone else’s words or ideas without credit, even with a few words changed.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Paraphrase a source honestly',
          kind: 'write',
          prompt: 'Read this: “In the Sahara, slabs of salt from mines such as Taghaza were carried south by camel caravan and traded for gold.” Write a paraphrase of 15 to 45 words in your own words. Do not reuse the phrases “slabs of salt” or “camel caravan”.',
          starter: 'In the Sahara, slabs of salt were carried south by camel caravan and traded for gold.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Keeps the idea: salt', uses: 'salt', flags: 'i' },
            { name: 'Keeps the idea: gold', uses: 'gold', flags: 'i' },
            { name: 'Does not copy “slabs of salt”', lacks: 'slabs of salt', flags: 'i' },
            { name: 'Does not copy “camel caravan”', lacks: 'camel caravan', flags: 'i' },
            { name: 'Does not copy “carried south”', lacks: 'carried south', flags: 'i' },
          ],
          hints: [
            'Say the same fact with different words: where the salt came from and what it bought.',
            'Try “Traders hauled salt from desert mines to the south by camel, and swapped it for gold.”',
            'Keep the facts: salt, desert mines, travel south, trade for gold. Change the sentence shape.',
          ],
          solution: 'Traders hauled salt from desert mines such as Taghaza to lands in the south by camel, and swapped it there for gold. (Source: your note, with the page.)',
          review: 'Look for the same facts in new words and a new sentence shape. Praise any note of the source. Point out copied phrases or the same structure with a few words swapped.',
          after: 'Same facts, your voice, and the source named. That is honest research.',
        },
      },
      { say: 'Draft your intro and your route paragraphs after this lesson. Rough is fine; lesson 15 is where you improve it.' },
      { say: 'Do not wait for a perfect sentence. Write badly first, then fix it. A rough page can be improved, but a blank page cannot.' },
      { say: 'Save your work in two places, such as your computer and a drive or email to yourself. Lost drafts are the most avoidable sorrow.' },
    ],
    recap: [
      'Keep one fact per note, with its source and whether it is a quote or a paraphrase.',
      'Plagiarism includes changing a few words; a real paraphrase is in your own words and structure, with credit.',
      'Weigh sources, and show disagreements honestly instead of choosing quietly.',
      'Write paragraphs in three parts: claim, evidence, explanation. Draw the timeline to scale.',
    ],
    words: [
      { term: 'plagiarism', means: 'using someone else’s words or ideas as if they were your own' },
      { term: 'paraphrase', means: 'to restate an idea in your own words and sentence shape, with credit' },
      { term: 'quotation', means: 'the exact words of a source, in quotation marks, with credit' },
      { term: 'common knowledge', means: 'a fact so widely known that it needs no source' },
      { term: 'draft', means: 'an early version of a piece of writing that you will improve' },
    ],
    homework: {
      deed: 'Take sourced notes and draft your intro and route paragraphs',
      how: '1. Find two secondary sources and one older source about your thing (a library, a library website or an encyclopedia). 2. Take at least eight notes with the source beside each, marking P or Q. 3. Draft your intro (about 90 words) and route paragraph (about 220 words) with claim, evidence and explanation. 4. Mark anything you doubt with “check.” Save the file.',
      link: 'https://www.worldhistory.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hist101-15',
    title: 'Project, step three: check and improve your draft',
    minutes: 13,
    goals: [
      'Check facts, dates and numbers against sources',
      'Test your draft on a real reader',
      'Cut and clarify until every sentence earns its place',
    ],
    steps: [
      {
        say: 'You have a draft. Now comes the step that separates careful work from careless: checking and improving. A first draft is never the finished piece.',
        board: {
          title: 'HIST 101 · Lesson 15: Check and improve',
          lines: [
            'Check facts, dates and arithmetic against your sources',
            'Reverse outline: does each paragraph do its job?',
            'Test on a reader who does not know the topic',
            'Cut, clarify, then check again',
          ],
        },
      },
      { say: 'Start with facts, as in lesson 11. Highlight every date, number, name and claim in your draft, and match each to a note with a source.' },
      { say: 'Most errors in history writing are small: a wrong century, a swapped name, a sum that does not add up. Small errors cost a writer trust.' },
      { say: 'Next you will use a checklist. Pilots and surgeons do too, because even careful people forget things when they are tired.' },
      {
        say: 'Use a checklist. Professional editors do. A checklist is simple, and it catches the mistakes tired eyes skip.',
        board: {
          title: 'The fact checklist',
          lines: [
            'Every date: BCE or CE, and counted correctly',
            'Every number: arithmetic redone by hand',
            'Every name: spelled the same as in the source',
            'Every “always,” “never,” “everyone”: softened or proved',
          ],
        },
      },
      {
        solve: {
          title: 'Check a number in the draft',
          prompt: 'Your draft says a caravan traveled 1,200 miles at 20 miles a day and arrived in 40 days. How many days is it really, not counting rest days?',
          answer: 60,
          unit: 'days',
          hints: [
            'Days equals distance divided by speed.',
            'Divide 1,200 by 20.',
          ],
          solution: '1,200 ÷ 20 = 60 days, not 40. The draft’s number was wrong, and fixing it is exactly what this step is for.',
          after: 'Sixty days. A draft with a wrong number loses the reader’s trust fast.',
        },
      },
      {
        check: {
          ask: 'Your draft says “Rome fell in 476 BCE.” Where does the checklist catch this?',
          replies: ['The “every number” line', 'The “every date” line: BCE or CE', 'The “every name” line'],
          right: 1,
          why: 'Rome’s west ended in 476 CE. Mixing up BCE and CE is a common slip, which is why the checklist asks about it every time.',
        },
      },
      {
        say: 'Next, structure. Make a reverse outline: after drafting, write one line saying what each paragraph does. If you cannot, the paragraph is lost.',
        board: {
          title: 'A reverse outline',
          lines: [
            'P1: states the question',
            'P2: shows where the thing came from',
            'P3: follows the route and who profited',
            'If two paragraphs say the same thing, merge them',
          ],
        },
      },
      { say: 'Then read your draft aloud. Your ear catches clumsy sentences that your eyes skip. Mark every place where you run out of breath.' },
      { say: 'If a sentence takes two breaths to say, split it. Short sentences are easier to follow, and easier to fact-check.' },
      {
        say: 'The best test is a real reader. Give your draft to someone who does not know the topic and ask one question: what is this mostly about?',
        board: {
          title: 'The reader test',
          lines: [
            'Pick one person who has not seen the topic',
            'Ask: what is this mostly about? Do not explain',
            'Mark where they got lost or bored',
            'If they miss your main idea, your draft is unclear',
          ],
        },
      },
      {
        check: {
          ask: 'Your reader says, “It is about spices, I think?” but your guide is about pepper’s route. What does this show?',
          replies: ['The reader is not smart', 'The main idea is not clear enough in your opening', 'The guide is perfect'],
          right: 1,
          why: 'A reader who misses the point tells you where the draft is unclear. Fix the opening so the question and the thing are plain at once.',
        },
      },
      { say: 'Now cut. Most first drafts are wordy. Delete filler like “very” and “in order to,” and any sentence that repeats the last one.' },
      {
        explain: {
          ask: 'In your own words: why should you test a draft on someone who does not know the topic?',
          look: ['reader', 'unclear', 'main idea', 'lost', 'fresh'],
          model: 'You already know what you meant, so your own eyes fill in the gaps. A fresh reader shows where your writing is unclear and whether the main idea comes through.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tighten a wordy paragraph',
          kind: 'write',
          prompt: 'Rewrite this paragraph in 30 to 60 words, keeping every fact but cutting filler: “It is very important to note that salt was really quite valuable in the Sahara. In order to get salt, traders went to mines in the desert. Salt from the desert mines was then traded for gold.”',
          starter: 'It is very important to note that salt was really quite valuable in the Sahara.',
          tests: [
            { name: 'Between 30 and 60 words', words: [30, 60] },
            { name: 'Keeps the facts: salt and gold', uses: '(?=[\\s\\S]*salt)(?=[\\s\\S]*gold)', flags: 'i' },
            { name: 'Keeps the mines or desert', uses: 'mine|desert', flags: 'i' },
            { name: 'Cuts “very”', lacks: '\\bvery\\b', flags: 'i' },
            { name: 'Cuts “in order to”', lacks: 'in order to', flags: 'i' },
            { name: 'Cuts “really”', lacks: '\\breally\\b', flags: 'i' },
          ],
          hints: [
            'Delete the filler openings: “It is very important to note that.”',
            'Replace “in order to get” with “to get,” or fold the sentences together.',
            'Keep three facts: salt was valuable, it came from desert mines, and it was traded for gold.',
          ],
          solution: 'Salt was valuable in the Sahara. Traders went to mines in the desert to get it, then traded it for gold. This simple trade made salt worth more than its weight in many places and helped caravan towns grow wealthy.',
          review: 'Look for the same facts in fewer words and no filler. Praise any sentence that does two jobs. Ask for the fact back if the writer cut too much.',
          after: 'Same facts, fewer words. That is what editing is.',
        },
      },
      { say: 'After you revise, check again. Changes can introduce new errors. Then put the draft away for a day and read it fresh before the final lesson.' },
      { say: 'A day away helps more than you would think. Fresh eyes spot the gaps that tired eyes skate over.' },
    ],
    recap: [
      'Check every date, number and name against a source, and redo the arithmetic by hand.',
      'Use a reverse outline to see whether each paragraph does one job.',
      'Test on a real reader: if they miss the main idea, the draft is unclear.',
      'Cut filler and repetition, then check again after revising.',
    ],
    words: [
      { term: 'checklist', means: 'a short list of things to verify so that nothing is missed' },
      { term: 'reverse outline', means: 'an outline written after the draft, one line per paragraph' },
      { term: 'reader test', means: 'asking someone unfamiliar with the topic what the piece is about' },
      { term: 'filler', means: 'words that add length but no meaning' },
      { term: 'revise', means: 'to improve a draft by changing its content, order or wording' },
    ],
    homework: {
      deed: 'Fact-check, reader-test and revise your draft',
      how: '1. Highlight every date, number and name in your draft and match each to a note. 2. Redo any arithmetic by hand. 3. Write a reverse outline of one line a paragraph. 4. Give the draft to one person who does not know the topic and ask what it is mostly about. Write down what they say. 5. Cut at least 50 words of filler. 6. Save the revised draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hist101-16',
    title: 'Project, step four: finish, show it and name it',
    minutes: 13,
    goals: [
      'Finish the guide with a clear source list and credits',
      'Describe the project honestly on a résumé or in a portfolio',
      'Answer an interview question about it in under a minute',
    ],
    steps: [
      {
        say: 'This is the finishing sitting. You will complete the guide, list your sources properly, and learn to talk about what you did to other people.',
        board: {
          title: 'HIST 101 · Lesson 16: Finish and show',
          lines: [
            'Finish: layout, closing paragraph, source list, credits',
            'Share: show it to a real person and keep a copy',
            'Name it: one résumé line and one portfolio note',
            'Tell it: a 60-second answer for an interview',
          ],
        },
      },
      { say: 'Start with the closing paragraph. It answers your question in two or three sentences. Do not add new evidence there; pull together what you showed.' },
      {
        say: 'Next, the source list. Each source gets an entry with enough detail for a reader to find it. Follow one style; your school may name which.',
        board: {
          title: 'A source entry',
          lines: [
            'Author. Title. Publisher or website, year.',
            'For a web page: add the address and the date you read it',
            'Older source: author, title, translator, year',
            'List them in alphabetical order by author',
          ],
        },
      },
      { say: 'Different schools use different styles, such as MLA or Chicago. The details of commas differ, but the information is the same. Be consistent.' },
      {
        check: {
          ask: 'A reader wants to check your claim about pepper. What does a good source entry give them?',
          replies: ['Only the title', 'Enough detail, such as author, title, year and publisher, to find it', 'The page you liked best'],
          right: 1,
          why: 'A source list exists so readers can follow your trail. Author, title, publisher and year, plus an address for web pages, make a source findable.',
        },
      },
      {
        say: 'Credit images too. If you draw the map yourself, say so. If you use a photograph, name its source and check that it is free to use.',
        board: {
          title: 'Credits and permission',
          lines: [
            'Your own drawing: “Map by [your name]”',
            'Other images: creator, source and rights',
            'Public-domain or open-license images are safest',
            'Never use an image just because it was online',
          ],
        },
      },
      {
        say: 'Now show it. Give the finished guide to one real person, like a teacher or relative, and keep a copy. Work left on your desk is not a portfolio.',
        board: {
          title: 'A portfolio entry',
          lines: [
            'The piece itself, saved as a PDF if you can',
            'A two-line note: the question and what you found',
            'The date, and what you would do next time',
            'Keep it where you can find it in five years',
          ],
        },
      },
      {
        say: 'Next, the résumé. Use a formula: a strong verb, what you did, and the result. Keep it true. A small honest line beats a big stretch.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + result',
            'Researched and wrote a 4-page guide on the pepper trade',
            'Used 3 sources, a route map and a timeline drawn to scale',
            'Do not claim more than you did',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for this project?',
          replies: ['Expert in world history', 'Researched and wrote a four-page pepper-trade guide with a map and sources', 'Did a school project'],
          right: 1,
          why: 'It begins with a verb, says what you did, and names concrete parts a reader can picture. The first overclaims, and the third says nothing.',
        },
      },
      {
        say: 'In an interview, someone may ask: tell me about a project you are proud of. A simple shape works: the situation, what you did, and the result.',
        board: {
          title: 'A 60-second answer',
          lines: [
            'Situation: I wanted to know how one good crossed the world',
            'Action: I planned, researched, drafted and tested it',
            'Result: a guide a reader could understand, with sources',
            'Lesson: what you learned or would change',
          ],
        },
      },
      { say: 'Say what went wrong too. “My first draft had a wrong number, and my checklist caught it” shows care. Employers like people who check their own work.' },
      { say: 'Be proud, but stay accurate. Say “I” for what you did, and name any help you had, such as a librarian or a reader.' },
      {
        note: {
          prompt: 'Write one résumé line for your project, using verb, what and result. Keep it true.',
          example: 'Researched and wrote a four-page guide on pepper’s route to Europe, with a scaled timeline and three cited sources.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write your résumé line and your answer',
          kind: 'write',
          prompt: 'In two parts, write a résumé line (one sentence, starting with a verb) and a short interview answer of three or four sentences about your project. Keep the whole thing between 50 and 130 words.',
          starter: 'I did a history project.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Has at least four sentences', sentences: [4, 8] },
            { name: 'Uses an action verb', uses: 'researched|wrote|designed|built|created|drew|planned|tested|revised|checked', flags: 'i' },
            { name: 'Names a concrete part: map, timeline, sources or draft', uses: 'map|timeline|source|draft|guide', flags: 'i' },
            { name: 'Says what was learned or fixed', uses: 'learned|fixed|caught|improved|changed|next time', flags: 'i' },
          ],
          hints: [
            'First sentence: a résumé line starting with a verb such as researched or wrote.',
            'Then the interview answer: what you set out to do, what you did, and what came out.',
            'End with one thing you learned or fixed, such as a number your checklist caught.',
          ],
          solution: 'Researched and wrote a four-page guide on the pepper trade, with a route map, a timeline to scale and three cited sources. I wanted to know how one spice crossed the world before 1500. I planned the guide, took sourced notes, and tested a draft on a reader who did not know the topic. My checklist caught a wrong travel time, which I fixed, and I learned that a clear question makes the rest easier.',
          review: 'Look for a true, concrete résumé line and a short story: aim, action, result. Praise honest mention of a mistake fixed. Point out any overclaiming.',
          after: 'A line for the page and an answer for the room. Both are honest and concrete.',
        },
      },
      { say: 'What next? HIST 102 carries the story past 1500. HIST 201 goes deeper into Greece and Rome, and HIST 301 teaches the methods you just used in full.' },
      { say: 'You started this unit with a thing and a question. You finish it with a guide you made, checked and can show. That is real historical work.' },
    ],
    recap: [
      'Finish with a closing that answers your question, a consistent source list and image credits.',
      'Show the work to a real person and keep a copy in a portfolio with a short note.',
      'A true résumé line is a verb, what you did and the result; never claim more than you did.',
      'A 60-second interview answer: the situation, your action, the result and what you learned.',
    ],
    words: [
      { term: 'source list', means: 'the list of sources a piece of writing used, so readers can find them' },
      { term: 'portfolio', means: 'a collection of your best work that you can show to others' },
      { term: 'résumé', means: 'a short document that lists your education, work and skills' },
      { term: 'public domain', means: 'work that no one owns, free for anyone to use' },
      { term: 'credit', means: 'naming who made or provided something' },
    ],
    homework: {
      deed: 'Finish the guide, share it, and write your résumé line',
      how: '1. Write your closing paragraph (about 100 words). 2. Make a source list in one consistent style, in alphabetical order. 3. Credit every image and your own map. 4. Save the guide as a file, and give a copy to one person to read. 5. Write one honest résumé line and a 60-second interview answer. 6. Put the guide and a two-line note in a folder named Portfolio.',
      link: 'https://owl.purdue.edu/',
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
  {
    ask: 'About how many years pass from 100 BCE to 50 CE, counting with no year zero?',
    replies: ['150 years', '149 years', '151 years', '148 years'],
    right: 1,
    why: 'Crossing from BCE to CE, add the two numbers and subtract one: 100 + 50 − 1 = 149. There is no year zero.',
  },
  {
    ask: 'A map’s scale is 1 cm = 200 km. Two cities are 7.5 cm apart. About how far apart are they in a straight line?',
    replies: ['27 km', '150 km', '750 km', '1,500 km'],
    right: 3,
    why: '7.5 × 200 = 1,500 km. A real road would probably be longer, since it bends around hills and water.',
  },
  {
    ask: 'Which statement is the strongest historical claim?',
    replies: ['Persia ruled mainly by leaving local customs alone, while Rome spread its own law and language', 'Persia was an empire', 'Rome had roads', 'Both ruled many people'],
    right: 0,
    why: 'A strong claim is specific and could be argued with. The others are simply true facts that no one would dispute.',
  },
  {
    ask: 'You want evidence of what a king wanted his people to believe about him. Which source is best?',
    replies: ['A merchant’s receipt', 'A modern encyclopedia article', 'The king’s own public inscription', 'A traveler’s account written a century later'],
    right: 2,
    why: 'A public inscription is the ruler’s own message to his people. It is excellent evidence of the image he wanted, though not proof of what he did.',
  },
  {
    ask: 'A fire starts in a dry forest when a lightning bolt strikes. In historical terms, which is the trigger?',
    replies: ['The dry forest', 'The lightning bolt', 'The earlier warm years', 'The ash afterward'],
    right: 1,
    why: 'The lightning set the event off. The dry forest and warm years are long-term conditions, and the ash is an effect.',
  },
  {
    ask: 'You are writing a museum label for visitors who give it about ten seconds. What should it do first?',
    replies: ['Give one clear big idea in plain words', 'List every fact in the object record', 'Explain the object’s full chain of owners', 'Use technical terms to sound expert'],
    right: 0,
    why: 'Short, plain and focused on one idea fits a ten-second reader. The record and provenance belong in the museum’s files, not on the wall.',
  },
  {
    ask: 'Which learning objective can a teacher check at the end of class?',
    replies: ['Students will appreciate the Silk Roads', 'Students will think about trade', 'Students will understand the past', 'Students will explain two goods that moved along the Silk Roads'],
    right: 3,
    why: '“Explain” is a visible action, so an answer on an exit ticket shows whether it worked. The others describe feelings or vague thinking.',
  },
  {
    ask: 'You are fact-checking a bold claim on a website you do not know. What is the best first move?',
    replies: ['Check the site’s design', 'Share it, then check later', 'Open other sources to see what they say about the claim and the site', 'Ask the site to prove it'],
    right: 2,
    why: 'Lateral reading checks a claim and its source from outside the page. A polished site can say anything.',
  },
  {
    ask: 'An archive volunteer is about to handle a fragile old letter. Which tool should be near?',
    replies: ['A pencil', 'A roll of tape', 'A permanent marker', 'A metal paper clip'],
    right: 0,
    why: 'Archives allow only pencil near papers, since ink can smear or leak. Tape, markers and clips can all damage old paper.',
  },
  {
    ask: 'Your draft sentence is nearly the same as a book’s, with two words changed. What should you do?',
    replies: ['Leave it; changing words is enough', 'Rewrite it in your own words and structure, and cite the source', 'Remove the source name', 'Add more adjectives'],
    right: 1,
    why: 'A few swapped words is still plagiarism. Put the idea in your own words and sentence shape, or quote it exactly, and name the source.',
  },
];

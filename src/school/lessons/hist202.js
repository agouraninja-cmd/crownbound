// HIST 202 — Medieval Worlds. Professor Dov Pakulski, the Archive Room (the
// Atheneum). What came after Rome — Byzantium, the caliphates and the Frankish
// west; medieval Africa, Asia and the Silk Roads; villages, castles and
// cathedrals in Europe; and plague, war and the road to the Renaissance. Its
// stations: 0 the demonstration table (the coins’ neighbours: the fields, the
// caravan), 1 the source cases (coins, the plague account). The world before is
// HIST 101 and HIST 201; modern Europe is HIST 203. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hist202-1',
    title: 'After Rome: three heirs of the Roman world',
    minutes: 13,
    goals: [
      'Explain what happened to the Roman world after 476',
      'Compare Byzantium, the caliphate and the Frankish kingdoms',
      'Read a coin as evidence of a state’s wealth and reach',
    ],
    steps: [
      {
        say: 'Welcome to the Archive Room. I’m Professor Pakulski. Today a great empire loses its west, and its east carries on for a thousand years.',
        board: {
          title: 'HIST 202 · Lesson 1: After Rome',
          lines: [
            'Rome in the west ends in 476; Rome in the east goes on',
            'Heir 1: Byzantium, Greek-speaking, capital Constantinople',
            'Heir 2: the Islamic caliphates, Damascus then Baghdad',
            'Heir 3: the Frankish kingdoms of the west',
          ],
        },
      },
      { say: 'In 476 a general named Odoacer removed the last western emperor, a boy named Romulus Augustulus. Historians mark that as Rome’s fall in the west.' },
      { say: 'But look at who stayed. An emperor in Constantinople, in the east, ruled on. He called his state the Roman Empire, and so did his subjects.' },
      {
        say: 'We call that state Byzantium. It is a name scholars gave it later. The people there called themselves Romans.',
        board: {
          title: 'Byzantium (the eastern Roman Empire)',
          lines: [
            'Capital: Constantinople (today Istanbul), dedicated 330',
            'Language of state and church: mostly Greek',
            'Faith: Christian (Orthodox)',
            'Ended in 1453, when the Ottomans took the city',
          ],
        },
      },
      { say: 'Its greatest emperor was Justinian, who ruled from 527 to 565. He had the old Roman laws gathered into one code, the Corpus of Civil Law.' },
      {
        say: 'Justinian also built Hagia Sophia, a church with a dome that seemed to float. It stood finished in 537.',
        board: {
          title: 'Justinian (ruled 527–565)',
          lines: [
            'Law: the Corpus of Civil Law, about 529–534',
            'Building: Hagia Sophia, finished in 537',
            'Wars to win back Italy and North Africa, costly',
            'Plague struck in 541–542; he fell ill and lived',
          ],
        },
      },
      { say: 'That law code outlived him. Scholars in Italy rediscovered it, and it shaped the civil law still used in much of Europe and Latin America.' },
      {
        check: {
          ask: 'A traveler in the year 900 meets a man in Constantinople who says he is a Roman. Is he lying?',
          replies: ['Yes: Rome fell in 476', 'No: he belongs to the eastern half, which carried on', 'Yes: he speaks Greek, not Latin'],
          right: 1,
          why: 'The eastern empire never stopped being Roman in its own eyes. “Byzantine” is a later scholars’ name. Greek was its everyday language, but it kept Roman law and titles.',
        },
      },
      { say: 'Now Arabia. Muhammad, who died in 632, founded Islam. Within about a century his successors, the caliphs, ruled from Spain to the Indus River.' },
      {
        say: 'First the Umayyads ruled from Damascus. In 750 the Abbasids took over and, in 762, founded a new capital: Baghdad.',
        board: {
          title: 'The caliphate',
          lines: [
            'Caliph: the successor who led the Muslim community',
            'Umayyads, capital Damascus: 661–750',
            'Abbasids, capital Baghdad (founded 762)',
            'Arabic: the language of faith, law and learning',
            'Trade and taxes tied a huge region together',
          ],
        },
      },
      { say: 'Under the Abbasids Baghdad became a center of learning. Scholars translated Greek, Persian and Indian books into Arabic, then added work of their own.' },
      { say: 'In the 800s al-Khwarizmi wrote a book on solving equations. Its title gave us the word algebra, and his name gave us the word algorithm.' },
      {
        check: {
          ask: 'A mathematician in Baghdad in the 830s studies Indian numerals and Greek geometry, then writes a new book. What does this show?',
          replies: [
            'The caliphate gathered ideas from many lands and built on them',
            'Learning there stayed inside one tradition',
            'Scholars there only copied and added nothing',
          ],
          right: 0,
          why: 'Abbasid scholars joined Greek, Persian and Indian learning and went beyond it. Copying was only the start: al-Khwarizmi’s work on equations was new.',
        },
      },
      {
        say: 'In the west the Franks, a Germanic people, built the strongest kingdom. Charlemagne was crowned emperor by the pope in Rome on Christmas Day, 800.',
        board: {
          title: 'The Frankish west',
          lines: [
            'Charlemagne ruled 768–814',
            'Crowned emperor in Rome, Christmas Day 800',
            'Money: silver pennies (deniers), not gold',
            'Counts ruled for him; monasteries kept learning alive',
            'After 843 his realm split among his grandsons',
          ],
        },
      },
      { say: 'Compare the three. Constantinople and Baghdad had big cities, taxes and gold. The Frankish west was mostly farms and villages, with few towns.' },
      {
        lab: {
          title: 'Three coins, three states',
          at: 1,
          intro: 'Come to the source cases. Three coins lie on the velvet: one from Constantinople, one from Baghdad and one from a Frankish king.',
          steps: [
            {
              do: 'Look at the Byzantine gold coin',
              see: 'A solidus: a small, thick coin of nearly pure gold. An emperor’s face is on one side and a cross or Christ on the other. Its weight hardly changed for centuries.',
            },
            {
              do: 'Look at the Abbasid gold dinar',
              see: 'A dinar from Baghdad. No face on it, only lines of Arabic: a statement of faith, and often the year and the mint where it was struck.',
            },
            {
              do: 'Look at the Frankish penny',
              ask: 'It is small, thin and silver. What does that suggest about trade in the Frankish west?',
              replies: [
                'Trade was mostly small and local, with little need for gold',
                'The Franks were richer than Constantinople',
                'The Franks had no markets at all',
              ],
              right: 0,
              why: 'A silver penny buys bread, not a shipload of spices. Gold serves long-distance trade, which the west had far less of in 800. It had markets, just small ones.',
            },
            {
              do: 'Compare the metals',
              ask: 'Which two states struck gold coins that could pay for long-distance trade?',
              replies: [
                'The caliphate and the Franks',
                'Byzantium and the Franks',
                'Byzantium and the caliphate',
              ],
              right: 2,
              why: 'Both struck gold and had wide trading networks. (The caliphate struck silver too.) A coin is evidence: its metal, pictures and words show what a state valued and how far its money could travel.',
            },
          ],
          record: 'In your own words: what can a coin tell a historian that a chronicle cannot?',
          after: 'A coin is a primary source: made at the time by the state itself. It shows what rulers wanted to say, so we read it with care.',
        },
      },
      {
        check: {
          ask: 'Which best explains why the eastern empire survived when the west fell?',
          replies: [
            'It never fought wars, so it kept its money',
            'It had no frontier to guard',
            'It had rich cities, steady taxes and a capital with great walls',
          ],
          right: 2,
          why: 'The east had more people, richer farmland and cities, and Constantinople’s walls held for centuries. The west’s tax base shrank as armies and migrants took provinces.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how were Byzantium, the caliphate and the Franks alike, and how were they different?',
          look: ['Roman', 'Greek', 'Arabic', 'gold', 'silver', 'Charlemagne'],
          model: 'All three grew from the old Roman world’s ruins. Byzantium kept the Roman state, Greek and Orthodox Christianity. The caliphate ruled in Arabic and Islam, with rich cities and learning. The Franks ruled a poorer, rural west.',
        },
      },
      {
        solve: {
          title: 'How long did the east outlast the west?',
          prompt: 'The western Roman Empire is traditionally said to end in 476. The eastern empire ended in 1453, when Constantinople fell. How many years did the east outlast the west?',
          answer: 977,
          unit: 'years',
          hints: [
            'Both are years CE, so subtract the earlier from the later.',
            '1453 − 476. Try 1453 − 500 = 953, then add back 24.',
          ],
          solution: '1453 − 476 = 977 years. That is nearly four times the age of the United States.',
          after: 'Almost a thousand years. “The fall of Rome” depends on which Rome you mean.',
        },
      },
      { pause: PAUSE },
      { say: 'So Rome did not just fall. It split into three heirs, and each one is a different road into the Middle Ages.' },
    ],
    recap: [
      'In 476 the western empire ended, but the eastern empire, called Byzantium by scholars, lasted until 1453.',
      'The caliphates joined Greek, Persian and Indian learning, and Baghdad became a center of study.',
      'Charlemagne’s Franks ruled a poorer, mostly rural west with silver coins.',
      'A coin is a primary source: its metal and design show what a state had and wanted to say.',
    ],
    words: [
      { term: 'Byzantium', means: 'the eastern Roman Empire, ruled from Constantinople until 1453' },
      { term: 'caliph', means: 'the successor of Muhammad who led the Muslim community and its state' },
      { term: 'Abbasid', means: 'the caliph dynasty that ruled from Baghdad from 750 until the Mongols came in 1258' },
      { term: 'Carolingian', means: 'of Charlemagne’s family and age; the Frankish empire of about 750–900' },
      { term: 'solidus', means: 'the Byzantine gold coin whose weight and purity held steady for centuries' },
      { term: 'algorithm', means: 'a step-by-step method for solving a problem; named for al-Khwarizmi' },
      { term: 'primary source', means: 'an original record made at the time, such as a letter, law or coin' },
    ],
    homework: {
      deed: 'Take a virtual tour of Hagia Sophia and write what you notice',
      how: 'Search for a virtual tour or photo set of Hagia Sophia in Istanbul. Write five sentences: how it was built, what the dome looks like, and what you can tell from the building about the people who made it. Then look up what it has been since 537 (a church, a mosque, a museum and a mosque again) and when each began.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hist202-2',
    title: 'Medieval Africa, Asia and the Silk Roads',
    minutes: 14,
    goals: [
      'Describe the gold and salt trade and the empire of Mali',
      'Explain how the monsoon linked East Africa, Arabia and India',
      'Explain how the Mongols and the Silk Roads moved goods, ideas and people',
    ],
    steps: [
      {
        say: 'Last time we saw Rome’s heirs. Today we leave Europe’s edge. The rest of the medieval world was not waiting for Europe to catch up.',
        board: {
          title: 'HIST 202 · Lesson 2: Africa, Asia, Silk Roads',
          lines: [
            'West Africa: gold, salt and the empire of Mali',
            'East Africa: Swahili cities on the monsoon',
            'China: the Tang and Song, inventors',
            'The Mongols and the Silk Roads',
          ],
        },
      },
      { say: 'Start in West Africa. The Sahara has salt mines. The lands south of it had gold. Each lacked what the other had, so camel caravans crossed the desert.' },
      {
        say: 'Rulers who held the crossroads taxed the trade and grew rich. The empire of Mali rose that way, in the 1200s, along the upper Niger River.',
        board: {
          title: 'The empire of Mali',
          lines: [
            'Founded about 1235 by Sundiata Keita',
            'Rich from taxing and guarding the gold and salt trade',
            'Timbuktu: a center of trade and Islamic learning',
            'Mansa Musa ruled about 1312–1337',
            'Mansa = king; Mali’s kings were Muslim',
          ],
        },
      },
      { say: 'In 1324 Mansa Musa went on the hajj, the pilgrimage to Mecca, with a huge caravan. Later writers said his gold in Cairo lowered its price for years.' },
      { say: 'A map made in Spain in 1375, the Catalan Atlas, shows him seated on a throne holding a gold nugget. Europeans had heard about Mali’s wealth.' },
      { say: 'We know Mali partly through a visitor, Ibn Battuta of Morocco, who stayed in 1352–53. He praised its safety and law and disliked some customs.' },
      {
        check: {
          ask: 'Ibn Battuta wrote that travel in Mali was safe. How should a historian use that claim?',
          replies: [
            'Accept it: eyewitnesses never err',
            'Treat it as an outsider’s view, and look for other sources too',
            'Ignore it, because he was not from Mali',
          ],
          right: 1,
          why: 'He was there, so it counts as evidence. But he was a visitor judging by his own world’s rules. A historian weighs it against other sources, like Mali’s oral history and archaeology.',
        },
      },
      { say: 'Now East Africa. Trading cities grew along the coast: Kilwa, Mombasa, Zanzibar. People there spoke Swahili, a Bantu language with many Arabic words.' },
      {
        say: 'Why there? The Indian Ocean’s monsoon winds change direction with the season. Sailors in dhows rode them out one way and home the other.',
        board: {
          title: 'The Swahili coast',
          lines: [
            'Exports: ivory, gold, timber; enslaved people too',
            'Imports: cloth, beads, glass, Chinese porcelain',
            'Coral-stone houses, mosques, merchant families',
            'Great Zimbabwe: a stone city inland, about 1100–1450',
          ],
        },
      },
      { say: 'Now east. The Tang (618–907) and the Song (960–1279) ruled some of the world’s biggest, richest cities, with paper money and printed books.' },
      { say: 'Chinese inventors gave the world printing, gunpowder and the compass. Many of these passed west along the trade routes and found new uses.' },
      {
        say: 'Then came the Mongols. In 1206 a chief named Temüjin was proclaimed Genghis Khan. His heirs built the largest connected land empire in history.',
        board: {
          title: 'The Mongols',
          lines: [
            '1206: Temüjin named Genghis Khan',
            '1258: the Mongols take Baghdad',
            '1271: Kublai Khan founds the Yuan dynasty in China',
            'Their rule kept long routes open for trade and envoys',
            'Conquest killed very many people; sources differ on how many',
          ],
        },
      },
      { say: '“Silk Road” is a modern name. There was no single road. It was a web of routes over land and sea, and few traders traveled the whole way.' },
      { say: 'Goods passed from merchant to merchant. So did ideas: Buddhism moved east, Islam spread, paper-making moved west. Soon a disease would too.' },
      {
        lab: {
          title: 'The salt-for-gold caravan',
          at: 0,
          intro: 'Come to the demonstration table. A model caravan route runs from the salt mines of the Sahara to the river markets of the south.',
          steps: [
            {
              do: 'Load the camels with salt slabs',
              see: 'Salt comes out of the desert in heavy slabs cut at mines like Taghaza. Camels, which can go days without water, carry it across the sand.',
            },
            {
              do: 'Plan the crossing',
              ask: 'The trip takes weeks, with few wells. What is the best plan for a merchant?',
              replies: [
                'Travel alone to save money',
                'Join a big caravan with guides who know the wells',
                'Cross in midsummer, when the roads are empty',
              ],
              right: 1,
              why: 'Caravans traveled in large groups, with guides, for safety and because wells were few. Merchants crossed in the cooler months, not at midsummer.',
            },
            {
              do: 'Reach the river markets',
              see: 'Salt is scarce in the south. At the markets on the Niger, merchants trade it for gold, cloth and kola nuts, and pay a tax to the local ruler.',
            },
            {
              do: 'Ask who gained most',
              ask: 'Who gained most from controlling the markets and taxing the trade?',
              replies: [
                'The rulers whose cities and empires taxed it',
                'The camels',
                'Only the salt miners',
              ],
              right: 0,
              why: 'Mali’s power rested on taxing and guarding the trade routes and markets. Whoever held the crossroads held the wealth.',
            },
          ],
          record: 'In your own words: why was the Sahara a highway for trade rather than a wall?',
          after: 'Timbuktu was a crossroads: salt, gold, books and ideas passed through. A place on a trade route can matter more than a place with mines.',
        },
      },
      {
        check: {
          ask: 'A friend says, “The Silk Road was a single road from China to Europe.” What is wrong with that?',
          replies: [
            'It was one paved road, built by the Mongols',
            'It carried only silk',
            'It was a web of routes, and goods passed from hand to hand',
          ],
          right: 2,
          why: 'The name is modern. Many routes crossed deserts, mountains and seas, and few merchants went the whole way. Silk was one of many goods, with spices, horses and paper.',
        },
      },
      {
        check: {
          ask: 'The Mongol conquests were violent. How could Mongol rule also help trade?',
          replies: [
            'Long routes lay under one rule, so travel was safer for merchants and envoys',
            'The Mongols closed the borders to protect farmers',
            'The Mongols ended all taxes',
          ],
          right: 0,
          why: 'Under one government a trader crossed Asia with fewer tolls and bandits. Historians call it the Mongol peace. It came at a terrible human cost in the conquests.',
        },
      },
      { note: { prompt: 'Write down one thing that moved along a trade route in this lesson, and what it changed.', example: 'Paper-making moved west from China and made books cheaper.' } },
      {
        code: {
          title: 'Was Africa cut off?',
          kind: 'write',
          prompt: 'A friend says medieval Africa was cut off from the world. Write three to six sentences answering. Name a place or empire, a good that was traded, and a region it was connected to.',
          starter: 'Medieval Africa was not cut off.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 140 words', words: [35, 140] },
            {
              name: 'Names a place or empire',
              uses: 'mali|mansa musa|timbuktu|swahili|kilwa|zimbabwe|ethiopia|ghana|zanzibar|mombasa',
              flags: 'i',
            },
            {
              name: 'Names something traded',
              uses: 'gold|salt|ivory|cloth|beads|porcelain|kola|timber',
              flags: 'i',
            },
            {
              name: 'Names a region it was connected to',
              uses: 'sahara|indian ocean|mediterranean|arabia|india|egypt|china|mecca|north africa',
              flags: 'i',
            },
          ],
          hints: [
            'Pick one example: Mali, or the Swahili coast. Say what it was.',
            'What was traded? Gold and salt across the Sahara, or ivory and cloth by sea.',
            'Where did the goods go? Across the Sahara to North Africa, or over the Indian Ocean to Arabia and India.',
          ],
          solution: 'Medieval Africa was well connected. The empire of Mali grew rich by taxing the gold and salt that crossed the Sahara to North Africa and Egypt. Its ruler, Mansa Musa, made a pilgrimage to Mecca in 1324. On the east coast, Swahili cities such as Kilwa traded ivory and gold across the Indian Ocean to Arabia and India.',
          review: 'Look for a named place, a traded good, and a region it linked to. Praise a specific detail like the 1324 pilgrimage; ask for the missing piece if only “trade” is mentioned.',
          after: 'Good. Africa was a hub of the medieval world, not a corner of it.',
        },
      },
      { pause: PAUSE },
      { say: 'Hold on to the Silk Roads. In lesson four you will see something else that rode them.' },
    ],
    recap: [
      'Mali grew rich by taxing and guarding the gold and salt caravans across the Sahara.',
      'Monsoon winds linked the Swahili coast with Arabia and India, and its cities traded in ivory, gold and cloth.',
      'The Tang and Song gave the world printing, gunpowder and the compass.',
      'The Mongols joined much of Asia under one rule, and goods, faiths and diseases moved along the Silk Roads.',
    ],
    words: [
      { term: 'caravan', means: 'a group of traders and pack animals traveling together, as across the Sahara' },
      { term: 'hajj', means: 'the pilgrimage to Mecca that Muslims are asked to make once if they can' },
      { term: 'monsoon', means: 'a wind that changes direction with the seasons, which carried sailors across the Indian Ocean' },
      { term: 'Swahili', means: 'the Bantu language, rich in Arabic words, of the East African coast and its trading cities' },
      { term: 'khan', means: 'a ruler of the Mongols' },
      { term: 'Silk Roads', means: 'the web of land and sea routes that joined China to the Mediterranean' },
    ],
    homework: {
      deed: 'Mark three medieval trade routes on a map of Africa, Asia and Europe',
      how: 'Print or draw a blank map. Mark Timbuktu, Kilwa, Baghdad and Samarkand. Draw three routes: the Sahara gold and salt road, the Indian Ocean monsoon route, and one overland Silk Road route. Beside each, write one good and one idea that traveled along it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hist202-3',
    title: 'Villages, castles and cathedrals in Europe',
    minutes: 14,
    goals: [
      'Describe a manor and the lives of lords and peasants on it',
      'Explain why castles and Gothic cathedrals were built as they were',
      'Say how towns, guilds and universities arose',
    ],
    steps: [
      {
        say: 'By about 1000 the Viking raids were fading and Europe was settling. Most people were farmers, so we start in the fields.',
        board: {
          title: 'HIST 202 · Lesson 3: Villages, castles, cathedrals',
          lines: [
            'The manor: land, lord and peasants',
            'Feudal bonds: oaths in return for land',
            'Castle and cathedral: power in stone',
            'Towns, guilds and the first universities',
          ],
        },
      },
      { say: 'Picture a village of maybe fifty families around a church, with a lord’s manor house nearby. The lord held the land. The peasants worked it.' },
      {
        say: 'Not all peasants were alike. Some were free and paid rent. Serfs were not slaves, but they were tied to the land and owed the lord work and fees.',
        board: {
          title: 'The manor',
          lines: [
            'Lord: holds the land; gives protection and justice',
            'Freeholders: pay rent, free to leave',
            'Serfs: tied to the land; owe labor and fees',
            'Church: the tithe, a tenth of the crop',
            'The lord’s own fields and the peasants’ strips side by side',
          ],
        },
      },
      { say: 'A serf worked some days a week on the lord’s fields and the rest on his own strips. He paid a fee to marry off a daughter and used the lord’s mill.' },
      {
        check: {
          ask: 'A man owes his lord three days of labor each week and cannot leave the manor without permission. What is he?',
          replies: ['A knight', 'A freeholder', 'A serf'],
          right: 2,
          why: 'A serf was bound to the land and owed labor and fees. A freeholder paid rent and could leave. A knight held land in return for military service.',
        },
      },
      { say: 'Farming improved. The heavy plough turned wet northern clay. The horse collar let horses pull it. And fields were rotated, so only a third rested.' },
      {
        lab: {
          title: 'Rotating the three fields',
          at: 0,
          intro: 'Come to the demonstration table. A village’s three great fields are laid out in model: A, B and C, each with its own crop.',
          steps: [
            {
              do: 'Look at Year 1',
              see: 'Field A holds winter wheat. Field B holds spring oats and beans. Field C is bare: fallow, resting, with the village sheep grazing and fertilizing it.',
            },
            {
              do: 'Plan Year 2',
              ask: 'Each field follows the order winter grain, spring crop, fallow, then repeats. Which field rests in Year 2?',
              replies: ['Field A', 'Field B', 'Field C'],
              right: 1,
              why: 'The order is winter grain, spring crop, fallow, then winter grain again. A gets the spring crop, B (the spring crop) rests, and C (fallow) gets the winter wheat.',
            },
            {
              do: 'Count the sown land',
              see: 'Two fields in three are sown each year, instead of one in two in the old pattern. Beans and peas also helped the soil, though a farmer only knew the next crop did better.',
            },
            {
              do: 'Think about risk',
              ask: 'Why was it smart to grow both winter wheat and spring oats?',
              replies: [
                'Oats grow without sunlight',
                'Frost or drought could ruin one crop, but seldom both',
                'Wheat and oats are the same plant',
              ],
              right: 1,
              why: 'Sowing in two seasons spread the risk. If a late frost or a dry spring ruined one crop, the other might still feed the village. It also spread out the work.',
            },
          ],
          record: 'In your own words: why was resting a field part of good farming, not laziness?',
          after: 'Farmers did not know about nitrogen, but they knew the result. A village that kept its soil fed could grow, and many did.',
        },
      },
      {
        solve: {
          title: 'Acres under the plough',
          prompt: 'A village has 300 acres of arable land. In the old two-field system half is sown each year. In the three-field system two thirds is sown. How many MORE acres are sown under three fields?',
          answer: 50,
          unit: 'acres',
          hints: [
            'Two fields: half of 300 is 150 acres sown.',
            'Three fields: two thirds of 300 is 200 acres. Now subtract: 200 − 150.',
          ],
          solution: 'Two-field: 300 ÷ 2 = 150 acres sown. Three-field: 300 × 2/3 = 200 acres sown. The difference is 200 − 150 = 50 acres: a third more land growing food.',
          after: 'A third more grain, with no new land. Part of why Europe’s population grew.',
        },
      },
      {
        say: 'Above the manor was feudalism. A king or great lord gave land, a fief, to a vassal, who swore loyalty and owed soldiers and advice in return.',
        board: {
          title: 'Feudal bonds',
          lines: [
            'King → great lords → knights',
            'Lord gives a fief (land) and protection',
            'Vassal gives an oath, soldiers and counsel',
            'An heir pays a fee (relief) to inherit a fief',
            'Power was local and personal, not a state',
          ],
        },
      },
      { say: 'Castles came out of this world. After William of Normandy took England in 1066, his knights built wooden forts on earth mounds, later made of stone.' },
      { say: 'A castle was a home, an army’s base and a sign of power all at once. Thick stone walls made it hard to storm, so a siege often meant starving it out.' },
      {
        say: 'The Church was the other great builder. About 1140, near Paris, Abbot Suger rebuilt Saint-Denis with pointed arches and big windows. Gothic had begun.',
        board: {
          title: 'Gothic cathedrals',
          lines: [
            'Pointed arch and ribbed vault: taller, lighter roofs',
            'Flying buttresses: stone arms that brace the walls',
            'Walls freed for huge stained-glass windows',
            'Notre-Dame of Paris: begun 1163, built over generations',
          ],
        },
      },
      {
        check: {
          ask: 'Why did Gothic builders add flying buttresses to their cathedrals?',
          replies: [
            'To give archers a firing place',
            'To carry the roof’s outward push so the walls could hold big windows',
            'To keep rain off the stained glass',
          ],
          right: 1,
          why: 'A tall stone roof pushes outward on the walls. Buttresses carried that push to the ground, so walls could be mostly glass and light, which churchmen like Suger saw as holy.',
        },
      },
      { say: 'Better farming fed more people, and Europe’s population roughly doubled between 1000 and 1300. Extra food let towns grow, with markets and craftsmen.' },
      { say: 'In towns, craftsmen formed guilds: groups of one trade, like weavers or bakers, that set quality and prices and trained apprentices.' },
      { say: 'Towns grew universities too: Bologna for law, Paris for theology, and Oxford, taking shape by about 1200. Students banded together as craftsmen did.' },
      { say: 'Kings were limited too. In 1215 English barons made King John seal Magna Carta, which said that even a king is under the law.' },
      {
        check: {
          ask: 'A young man in a town wants to learn weaving. What institution would train him?',
          replies: [
            'A guild, through years as an apprentice to a master',
            'A university',
            'A manor court',
          ],
          right: 0,
          why: 'Guilds controlled their trades: an apprentice lived with a master for years, then became a journeyman, and a master if admitted. Universities taught law, medicine and theology.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a manor different from a fief?',
          look: ['manor', 'fief', 'peasants', 'vassal', 'land'],
          model: 'A manor was a farming estate: land worked by peasants for the lord. A fief was a grant of land from a lord to a vassal in return for loyalty and service. One lord might hold a fief that included several manors.',
        },
      },
      { pause: PAUSE },
      { say: 'Fields, oaths, castles, cathedrals, towns: in two hundred years that world grew. Next time, we see it nearly break.' },
    ],
    recap: [
      'Most people lived on manors. Freeholders paid rent; serfs were tied to the land and owed labor and fees.',
      'Three-field rotation sowed two thirds of the land each year, and Europe’s population grew.',
      'Feudalism was a system of oaths: land (a fief) given in return for loyalty and military service.',
      'Gothic cathedrals used pointed arches and flying buttresses; towns brought guilds and universities.',
    ],
    words: [
      { term: 'manor', means: 'a farming estate: a lord’s land worked by peasants' },
      { term: 'serf', means: 'a peasant tied to the land who owed the lord labor and fees' },
      { term: 'fief', means: 'land given by a lord to a vassal in return for loyalty and service' },
      { term: 'vassal', means: 'someone who swore loyalty to a lord and held land from him' },
      { term: 'fallow', means: 'land left unsown for a season to rest' },
      { term: 'tithe', means: 'a tenth of one’s crops or income paid to the Church' },
      { term: 'Gothic', means: 'the cathedral style with pointed arches, ribbed vaults and flying buttresses' },
      { term: 'guild', means: 'a group of craftsmen or merchants of one trade, setting its rules and training apprentices' },
    ],
    homework: {
      deed: 'Visit or study one medieval-style building and name three features',
      how: 'If a medieval or Gothic church or castle is near you, visit it. If not, look at photos of Notre-Dame of Paris, Chartres or Salisbury Cathedral. Sketch it and label a pointed arch, a buttress and a window. Note whether its arches are round (Romanesque) or pointed (Gothic).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hist202-4',
    title: 'Plague, war and the road to the Renaissance',
    minutes: 14,
    goals: [
      'Explain how the Black Death spread and what it did to Europe',
      'Describe the Hundred Years’ War and the fall of Constantinople in 1453',
      'Explain why Italy’s cities helped the Renaissance begin',
    ],
    steps: [
      {
        say: 'This lesson is where the world of the last three starts to break and then to change. We begin with the worst disaster in European history.',
        board: {
          title: 'HIST 202 · Lesson 4: Plague, war, Renaissance',
          lines: [
            'The Black Death, 1347–1351',
            'Wages, revolt and the end of serfdom in the west',
            'War: the Hundred Years’ War, 1337–1453',
            'Why the Renaissance began in Italian cities',
          ],
        },
      },
      { say: 'Plague is an infection caused by a bacterium, Yersinia pestis. It lives in fleas that feed on rats and other rodents. A flea bite can infect a person.' },
      { say: 'In the 1340s it spread across Asia along the trade routes we studied. In late 1347 ships from the Black Sea reached Sicily with sick sailors aboard.' },
      {
        say: 'From Sicily it moved through Italy and France, then England and the north, in about four years.',
        board: {
          title: 'The Black Death',
          lines: [
            '1347: reaches Sicily by ship, then Italy and France',
            '1348: Florence, Paris, England',
            '1349–1351: Germany, Scandinavia, much of the north',
            'Deaths: roughly a third to a half of Europe',
            'It also struck the Middle East and North Africa',
          ],
        },
      },
      { say: 'Nobody knew about germs. Many blamed bad air, the stars or God’s anger. Mobs blamed Jewish communities and killed them, though the pope condemned it.' },
      { say: 'Some measures helped. Ports like Ragusa and Venice held ships offshore for thirty days, then forty. Italian quaranta means forty: our word quarantine.' },
      {
        check: {
          ask: 'Why did plague spread so fast across Europe in 1347–1351?',
          replies: [
            'Winter cold made the bacterium spread',
            'Ships and caravans carried it along trade routes to crowded towns',
            'It spread through river water',
          ],
          right: 1,
          why: 'Trade routes carried infected fleas and people from port to port and town to town. Crowding and no knowledge of the cause helped it spread.',
        },
      },
      { say: 'Now count the labor. With a third or more of workers dead, landlords lacked hands. Survivors asked for more pay or moved to a manor that paid more.' },
      { say: 'In 1351 England tried to freeze wages at old levels, in the Statute of Labourers. It did not hold. Wages rose, and many serfs bargained for freedom.' },
      {
        say: 'In 1381 English peasants rose in revolt, angered by a poll tax. The revolt was put down, but serfdom kept fading in the west over the next century.',
        board: {
          title: 'After the plague',
          lines: [
            'Fewer workers: wages rose, rents fell',
            'Lords tried to cap wages (England, 1351)',
            'Peasants’ Revolt in England, 1381',
            'Serfdom faded in much of western Europe',
            'Later, in eastern Europe, lords tightened their hold',
          ],
        },
      },
      {
        check: {
          ask: 'After the plague, surviving farmworkers could often earn more. Why?',
          replies: [
            'They fell, because people were poorer',
            'They stayed the same, because the law fixed them',
            'They rose, because workers were scarce',
          ],
          right: 2,
          why: 'Wages followed supply and demand. With so many dead, landlords competed for scarce workers, and laws against raising wages could not hold the market back.',
        },
      },
      {
        lab: {
          title: 'Reading a plague account',
          at: 1,
          intro: 'Come to the source cases. A card summarizes a writer who lived through the plague in Florence in 1348: Giovanni Boccaccio.',
          steps: [
            {
              do: 'Read his description of the sickness',
              see: 'He describes swellings in the groin or armpit, then dark spots on the skin, and death within days. These match what doctors call bubonic plague: a firsthand clue to the disease.',
            },
            {
              do: 'Read how people behaved',
              ask: 'He writes that neighbors avoided each other and many left the city. What does this evidence show?',
              replies: [
                'Exactly how every town in Europe behaved',
                'What caused the plague',
                'How fear changed everyday life in one city',
              ],
              right: 2,
              why: 'A witness shows what he saw and felt, here in Florence. It cannot speak for every town, and Boccaccio did not know the cause.',
            },
            {
              do: 'Check his death toll',
              ask: 'He claims over 100,000 deaths in the city, a figure historians think too high. What should a careful historian do?',
              replies: [
                'Accept it because he was there',
                'Compare it with other records, such as burial and tax lists',
                'Throw out his whole account',
              ],
              right: 1,
              why: 'A source can be right about what it saw and wrong about numbers. Check counts against other records. His description of symptoms and fear can still be good evidence.',
            },
            {
              do: 'Note when he wrote it',
              see: 'His book, the Decameron, was written between about 1349 and 1353. It is a memory shaped for readers, not a diary kept day by day. A source can be true about the plague and still be a story.',
            },
          ],
          record: 'In your own words: what can a plague writer tell us, and what must we check elsewhere?',
          after: 'Good. What a witness saw and how many died are two different questions. A source can be right on one and wrong on the other.',
        },
      },
      {
        code: {
          title: 'The plague and the workers',
          kind: 'write',
          prompt: 'Write three to six sentences explaining how the plague could raise the pay and freedom of workers who survived. Use the words plague, workers and wages.',
          starter: 'The plague killed many people.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 150 words', words: [35, 150] },
            { name: 'Uses the word plague (or Black Death)', uses: 'plague|black death', flags: 'i' },
            { name: 'Uses the word wages', uses: 'wage', flags: 'i' },
            { name: 'Mentions workers', uses: 'worker|laborer|labourer|peasant|farmhand|serf', flags: 'i' },
            { name: 'Says why: fewer people or scarcity', uses: 'fewer|scarce|shortage|died|dead|demand|compet', flags: 'i' },
          ],
          hints: [
            'Start with the cause: the plague killed a third or more of the people.',
            'Then say what that left: fewer workers, so landlords had trouble finding them.',
            'End with the effect: workers asked for higher wages and many gained their freedom.',
          ],
          solution: 'The plague killed a third or more of Europe’s people. With so many workers dead, landlords were short of hands for their fields. Surviving workers could demand higher wages, or leave for a manor that paid more. Governments tried to freeze wages, but the law could not stop the shortage. Over time serfdom faded in much of western Europe.',
          review: 'Look for cause (deaths), mechanism (scarce workers, competing landlords) and effect (wages up, serfdom fading). Praise the Statute of Labourers if mentioned; ask for the mechanism if the draft only says wages went up.',
          after: 'Clear. A catastrophe for the dead was, strangely, an opening for the living.',
        },
      },
      { say: 'Then war. England and France fought the Hundred Years’ War, on and off, from 1337 to 1453, over who ruled France and its lands.' },
      { say: 'English longbowmen beat bigger French armies at Crécy in 1346 and Agincourt in 1415. In 1429 a teenage peasant girl, Joan of Arc, rallied the French.' },
      { say: 'France won, and by 1453 England held almost none of its old lands there. War also built stronger states, with taxes and standing armies.' },
      { say: 'In 1453 the Ottoman Turks, under Sultan Mehmed II, took Constantinople, battering its walls with huge cannon. The Roman state in the east was over.' },
      {
        say: 'Meanwhile, a new age was starting in Italy. Its thinkers later called it a rebirth: the Renaissance.',
        board: {
          title: 'The road to the Renaissance',
          lines: [
            'Italian cities grew rich on trade and banking',
            'Florence: wool, and the Medici bank (founded 1397)',
            'Humanists studied the Greek and Latin classics',
            'Arab and Byzantine scholars passed on ancient texts',
            'Printing with movable type: Gutenberg, about 1450',
          ],
        },
      },
      {
        check: {
          ask: 'Why did the Renaissance begin in Italy rather than in a remote region?',
          replies: [
            'Its trading cities had wealth, patrons and links to the east',
            'Italy had no wars',
            'Italy was ruled by one king',
          ],
          right: 0,
          why: 'Venice, Genoa and Florence grew rich on trade with the Middle East. Wealthy families paid for art, schools and scholars. Italy had many wars and many rulers, which helped competition for talent.',
        },
      },
      { say: 'Renaissance writers also invented the idea of a “Middle Age” of darkness between Rome and themselves. After four lessons, you can see that was unfair.' },
      { note: { prompt: 'Write down one effect of the plague that you would not have guessed before today.', example: 'Workers gained bargaining power.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The Black Death, 1347–1351, rode trade routes and killed roughly a third to a half of Europe.',
      'With workers scarce, wages rose and serfdom faded in the west, though lords tried to stop it.',
      'The Hundred Years’ War built stronger states, and in 1453 Constantinople fell to the Ottomans.',
      'Italy’s rich trading cities, scholars and printing helped begin the Renaissance.',
    ],
    words: [
      { term: 'Black Death', means: 'the great plague pandemic of 1347–1351 that killed a third to a half of Europe' },
      { term: 'quarantine', means: 'holding people or ships apart to stop a disease, from the Italian for forty days' },
      { term: 'serfdom', means: 'the system that tied peasants to a lord’s land' },
      { term: 'Hundred Years’ War', means: 'England’s and France’s long struggle over France, 1337–1453' },
      { term: 'humanist', means: 'a Renaissance scholar who studied the Greek and Latin classics' },
      { term: 'Renaissance', means: 'the revival of art and learning that began in Italy, meaning “rebirth”' },
    ],
    homework: {
      deed: 'Read part of Boccaccio’s account of the plague and note three things',
      how: 'Search for “Boccaccio Decameron introduction plague” in a public-domain English translation. Read the first few pages (about ten minutes). Write three observations: what he saw, how people behaved, and one claim you would want to check against other sources.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A visitor in Constantinople in the year 1000 asks a local what he is. What would he most likely say?',
    replies: [
      'A Byzantine, citizen of a new empire',
      'A Roman, belonging to the Roman Empire',
      'A Frank, subject of Charlemagne’s heirs',
      'A Greek city-dweller with no empire',
    ],
    right: 1,
    why: 'The people we call Byzantines called themselves Romans. “Byzantine” is a later scholars’ name. Their state was the eastern half of the Roman Empire, still going.',
  },
  {
    ask: 'Why do we call a step-by-step method for solving a problem an “algorithm”?',
    replies: [
      'It is Greek for “number”',
      'It was named for an Italian banker called Algor',
      'It is Latin for “rules”',
      'It comes from the Latin form of al-Khwarizmi’s name',
    ],
    right: 3,
    why: 'Algorithm comes from “Algoritmi,” the Latin form of al-Khwarizmi’s name. A mathematician in Baghdad, he also gave us “algebra” from the title of his book on equations.',
  },
  {
    ask: 'Why was salt from the Sahara worth trading for gold from the south?',
    replies: [
      'Each region lacked what the other had, so both gained from the exchange',
      'Salt was a luxury that only kings could use',
      'Gold had no value in West Africa',
      'Rulers in the south forbade the mining of salt',
    ],
    right: 0,
    why: 'Salt was scarce in the south and gold was scarce in the north. Trade gave both sides what they lacked, and rulers who taxed it, like Mali’s kings, grew rich.',
  },
  {
    ask: 'What does Ibn Battuta’s account of Mali show a historian?',
    replies: [
      'Everything about Mali, since he was there',
      'Nothing at all, since he was a foreigner',
      'What a well-traveled outsider noticed and thought, to be checked against other sources',
      'Only what the kings of Mali wanted told',
    ],
    right: 2,
    why: 'An eyewitness is valuable, but a visitor sees through his own world’s rules. Historians weigh his account against oral history, archaeology and other writers.',
  },
  {
    ask: 'Why could dhow sailors plan round trips between East Africa and India?',
    replies: [
      'The winds never changed, so one fleet sailed forever',
      'Monsoon winds blow one way in one season and the other way in another',
      'The ocean’s current ran in only one direction',
      'Sailors followed a road marked on the sea floor',
    ],
    right: 1,
    why: 'Monsoon winds reverse with the seasons. A sailor could ride one wind out and the opposite wind home, which made regular trade across the Indian Ocean possible.',
  },
  {
    ask: 'Which statement about the Silk Roads is best?',
    replies: [
      'They were one paved road from China to Rome built by one empire',
      'They were roads used only for silk',
      'They were a single route that closed after the Mongols',
      'They were a web of land and sea routes carrying goods, faiths, technologies and disease',
    ],
    right: 3,
    why: 'The name is modern. Many routes crossed deserts, mountains and seas, and goods passed from merchant to merchant, along with religions, inventions and, in the 1340s, plague.',
  },
  {
    ask: 'On a medieval manor, what mainly set a serf apart from a free peasant who rented land?',
    replies: [
      'A serf was tied to the land and owed labor and fees to the lord',
      'A serf could be sold to another country',
      'A serf owned the manor',
      'A serf paid no tax of any kind',
    ],
    right: 0,
    why: 'A serf could not leave the manor without permission and owed work and fees. He was not a slave, but he was not free to move, as a rent-paying freeholder was.',
  },
  {
    ask: 'What did flying buttresses allow Gothic builders to do?',
    replies: [
      'Build castles with no gates',
      'Heat a cathedral in winter',
      'Brace tall walls from outside, so they could hold huge stained-glass windows',
      'Give archers a place to shoot',
    ],
    right: 2,
    why: 'Buttresses carried the roof’s outward push to the ground, so the walls between them could be mostly glass. That is why Gothic churches are tall and full of light.',
  },
  {
    ask: 'Why did surviving farm workers often win higher pay after the Black Death?',
    replies: [
      'The king ordered raises for every worker',
      'Crops grew faster after the plague',
      'Landlords decided to be generous',
      'With so many dead, landlords competed for scarce workers',
    ],
    right: 3,
    why: 'Wages followed supply and demand. The English government tried to freeze them in 1351, but with workers scarce the law could not hold.',
  },
  {
    ask: 'Which fact helps explain why the Renaissance began in Italy?',
    replies: [
      'Trading cities like Florence and Venice had wealth to pay patrons and scholars',
      'Italy’s rulers banned the old Greek and Roman books',
      'Its farmers had no towns to support',
      'Its cities had never traded with the East',
    ],
    right: 0,
    why: 'Italian cities grew rich on trade and banking, and their wealthy families paid for art, schools and scholars who studied the classics.',
  },
];

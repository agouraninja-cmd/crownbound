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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hist202-5',
    title: 'Dates, Centuries and Calendars',
    minutes: 12,
    goals: [
      'Name the century of any year without slipping on the exact hundreds',
      'Convert roughly between Islamic (AH) and Christian-era (CE) dates',
      'Catch an anachronism by asking when a thing first appeared',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2, Practice. Unit 1 gave you the story. Now you learn the skills that let you check a story, starting with dates.',
        board: {
          title: 'HIST 202 · Lesson 5: Dates and calendars',
          lines: [
            'Centuries: the trap at the exact hundred',
            'Counting years between two events',
            'The Islamic calendar and how it drifts',
            'Anachronism: the thing in the wrong time',
          ],
        },
      },
      { say: 'Start with a trap. The 800s are the ninth century, but the year 800 itself belongs to the eighth.' },
      { say: 'Centuries count from year 1, so the first one ends at the year 100, and the second begins at 101.' },
      {
        say: 'Here is the rule. Drop the last two digits and add one. But when the year ends in 00, you do not add one.',
        board: {
          title: 'Naming a century',
          lines: [
            '1347: drop 47, get 13, add 1 → the 14th century',
            '1453: drop 53, get 14, add 1 → the 15th century',
            '800: ends in 00, so it is the 8th century',
            '1300: ends in 00, so it is the 13th century',
          ],
        },
      },
      {
        check: {
          ask: 'Charlemagne was crowned emperor in the year 800. Which century is that?',
          replies: ['The 7th', 'The 8th', 'The 9th'],
          right: 1,
          why: 'A year that ends in 00 is the last year of its century, so 800 is in the 8th century. The 9th century runs from 801 to 900.',
        },
      },
      { say: 'Next, counting the years between two events. You subtract the earlier year from the later one.' },
      { say: 'It is simple, and people still slip. So add your answer back to the earlier year, and see if you land on the later one.' },
      {
        solve: {
          title: 'Hagia Sophia to the fall',
          prompt: 'Hagia Sophia was finished in 537. The Ottomans took Constantinople in 1453. How many years passed between those two events?',
          answer: 916,
          unit: 'years',
          hints: [
            'Subtract the earlier year from the later one.',
            '1453 − 537. Take away 500 first, then 37.',
          ],
          solution: '1453 − 537 = 916. Check it the other way: 537 + 916 = 1453. Almost a thousand years of one building standing in one city.',
          after: 'Good. Adding your answer back to the start is the quickest way to catch a slip.',
        },
      },
      { say: 'Now another calendar. Muslim dates count years from the Hijra, when Muhammad moved from Mecca to Medina, in 622 CE. A date in that count is marked AH.' },
      {
        say: 'The Islamic year has twelve lunar months. That makes it about 354 days, against about 365 for the solar year we use.',
        board: {
          title: 'The Islamic (Hijri) calendar',
          lines: [
            'Year 1 AH begins in 622 CE (the Hijra)',
            'Twelve lunar months: about 354 days a year',
            'The solar year is about 365 days',
            'So Hijri years pass faster, and the two drift apart',
            'About 33 solar years hold about 34 Hijri years',
          ],
        },
      },
      {
        solve: {
          title: 'Two calendars, one stretch of time',
          prompt: 'A lunar year is about 354 days and a solar year about 365. Using the rule of thumb, how many Hijri years pass in 33 solar years? Give a whole number.',
          answer: 34,
          unit: 'Hijri years',
          hints: [
            '33 solar years is about 33 × 365 days.',
            'Divide by 354. The result is a little over 34.',
          ],
          solution: '33 × 365 = 12,045 days. 12,045 ÷ 354 is about 34.03. So 33 solar years hold about 34 Hijri years.',
          after: 'That is why you cannot just add 622 to an AH year and trust the result.',
        },
      },
      {
        check: {
          ask: 'A dinar is dated 200 AH. A student says that means the year 200 CE. What is the better answer?',
          replies: [
            'She is right, because the numbers match',
            'It is roughly 815 CE, counting from 622 with slightly shorter years',
            'It is roughly 1200 CE',
          ],
          right: 1,
          why: 'Year 1 AH is 622 CE, so 200 AH is near 622 + 200 = 822, and the shorter Hijri years pull it back to about 815. For exact dates, use a converter.',
        },
      },
      { say: 'One more trap: anachronism, a thing placed in the wrong time. A film set in 1250 that shows a baker slicing a potato has made one.' },
      { say: 'Potatoes came from the Americas, and they reached Europe only in the 1500s. A story set in 1250 has no potatoes.' },
      {
        say: 'The cure is a habit. When you meet a detail, ask when that thing first appeared where the story is set. Here are a few dates to keep handy.',
        board: {
          title: 'Catching anachronisms',
          lines: [
            'Potatoes reach Europe: 1500s, from the Americas',
            'Mechanical clocks in church towers: about 1300 on',
            'Printing press with movable type in Europe: about 1450',
            'Tea in Europe: 1600s',
            'Ask: when did this first exist in THIS place?',
          ],
        },
      },
      {
        check: {
          ask: 'A novel set in Paris in 1230 has a student buying a printed textbook from a shop. What is wrong?',
          replies: [
            'Nothing: books were printed everywhere',
            'Printing with movable type reached Europe only about 1450, so books were copied by hand',
            'Paris had no students in 1230',
          ],
          right: 1,
          why: 'Gutenberg’s press came about 1450. In 1230 a student bought or rented a hand-copied book. Paris did have students, since its university was taking shape by then.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a plain number like a date still be tricky to read?',
          look: ['century', 'calendar', 'AH', 'count', 'year'],
          model: 'The same number can mean different things. The year 800 is the 8th century, not the 9th, and 200 AH is not 200 CE because the Islamic calendar counts from 622 and uses shorter years. A careful reader checks which calendar is used and how the century is counted.',
        },
      },
      { say: 'Notice what you just did. You treated a date as something to check, not something to trust. That habit is half of a historian’s work.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Dates are the skeleton of a story. In the next lesson we put flesh on it by reading what people actually wrote.' },
    ],
    recap: [
      'Drop the last two digits and add one for the century, except for years ending in 00: 800 is the 8th century.',
      'Subtract to count years between events, then add your answer back to the start to check it.',
      'The Islamic calendar counts from 622 CE in shorter lunar years, so AH and CE dates drift apart.',
      'To catch an anachronism, ask when that thing first existed in that place.',
    ],
    words: [
      { term: 'century', means: 'a span of one hundred years, counted from year 1' },
      { term: 'AH', means: 'after the Hijra: a date in the Islamic calendar, year 1 being 622 CE' },
      { term: 'Hijra', means: 'Muhammad’s move from Mecca to Medina in 622 CE, the start of the Islamic calendar' },
      { term: 'CE', means: 'Common Era: the year-count that begins with year 1' },
      { term: 'anachronism', means: 'a thing placed in a time when it did not yet exist' },
      { term: 'chronology', means: 'the order of events in time' },
    ],
    homework: {
      deed: 'Check three details in a historical film or show against reliable sources',
      how: '1. Pick a film or show set before 1500, or any one you can watch ten minutes of. 2. Write down three details: a costume, a tool, a food, a building. 3. For each, find when that thing first existed, using a museum or encyclopedia page. 4. Write one line per detail: fine, or an anachronism, and your source. Keep the page.',
      link: 'https://www.metmuseum.org/toah/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hist202-6',
    title: 'Reading a Source: Who, When, For Whom, Why',
    minutes: 14,
    goals: [
      'Ask four questions of any source before trusting it',
      'Tell what a record is good for and what it cannot say',
      'Write a short source note a researcher could use',
    ],
    steps: [
      {
        say: 'A source is not the past. It is someone’s account, made for a reason. Today you practice opening one up with four questions.',
        board: {
          title: 'HIST 202 · Lesson 6: Reading a source',
          lines: [
            'Who made it?',
            'When, and how close to the events?',
            'For whom was it made?',
            'Why was it made?',
          ],
        },
      },
      { say: 'Take Ibn Battuta, the Moroccan scholar from Lesson 2. He traveled for about thirty years. In 1352–53 he crossed the Sahara and visited Mali.' },
      { say: 'His book, the Rihla, was put into words in 1355. A scribe named Ibn Juzayy wrote it down, at the order of the sultan of Morocco.' },
      {
        say: 'Now run the four questions on it. Watch how each answer changes how I read him.',
        board: {
          title: 'Worked example: the Rihla',
          lines: [
            'Who: a Moroccan Muslim legal scholar and traveler',
            'When: visit 1352–53; book written in 1355',
            'For whom: the sultan and educated readers at home',
            'Why: to record the lands and wonders he had seen',
          ],
        },
      },
      { say: 'He praised Mali’s safe roads and justice, and disliked some customs. Praise and dislike both tell you about him, not only about Mali.' },
      { say: 'He wrote two years after the visit, from memory and notes, and a scribe shaped it. That is a reason to check his details, not to throw him out.' },
      {
        check: {
          ask: 'What is the best reason to check Ibn Battuta’s details against other sources?',
          replies: [
            'He came from Morocco',
            'The book was written down about two years after the visit, from memory and notes',
            'He praised Mali',
          ],
          right: 1,
          why: 'Distance in time between an event and its telling is a real limit on accuracy. His origin and his praise are not faults. They are facts about him that you keep in view.',
        },
      },
      { say: 'Now a source of a different kind. At Christmas 1085 William of Normandy, king of England, ordered a survey of his kingdom.' },
      { say: 'By 1086 clerks had listed land, owners and value across most of the country. The English later called the result Domesday Book.' },
      {
        say: 'It is a list, not a story. Nobody wrote it to entertain. The king wanted to know who held what, and what he could tax.',
        board: {
          title: 'A list, not a story',
          lines: [
            'A list of places, owners and ploughs',
            'Made for taxing and for settling who owned what',
            'Exact about land and value',
            'Silent about opinions and feelings',
          ],
        },
      },
      {
        say: 'Same four questions, a very different answer. Notice the last line: what it cannot tell us.',
        board: {
          title: 'Domesday Book (1086)',
          lines: [
            'Who: royal officials and clerks',
            'When: ordered 1085, finished 1086',
            'For whom: the king and his government',
            'Why: to know who held land and what tax it could pay',
            'Cannot tell: what the people it counts thought',
          ],
        },
      },
      { say: 'A list counts households and ploughs. It does not ask anyone how they feel. A source can be exact about one thing and silent about everything else.' },
      {
        lab: {
          title: 'Two cards, two voices',
          at: 1,
          intro: 'Come to the source cases. Two cards lie side by side: a merchant’s account book and a merchant’s letter to his brother.',
          steps: [
            {
              do: 'Read the account book card',
              see: 'A page of dates, goods and sums owed. No stories, no opinions. Just a merchant tracking what he is owed and what he owes.',
            },
            {
              do: 'Ask who it was made for',
              ask: 'Who was this account book kept for?',
              replies: ['The merchant and his partners', 'Future historians', 'The king'],
              right: 0,
              why: 'A ledger is a working tool, kept for the people who must settle the accounts. That is why it is so plain, and why it can be trusted on sums but is silent on feelings.',
            },
            {
              do: 'Read the letter card',
              see: 'A merchant writes to his brother. He complains of a bad harvest and asks for money to be sent. He is plainly worried, and he is also plainly trying to persuade.',
            },
            {
              do: 'Weigh the letter',
              ask: 'Compared with a chronicle written to praise a ruler, what is this letter’s strength?',
              replies: [
                'It is candid about daily worry, since it was never meant for the public',
                'It covers the whole kingdom',
                'It is always accurate',
              ],
              right: 0,
              why: 'Private letters often say what public writing would not. But he is asking for money, so he may exaggerate his troubles. Candid is not the same as complete.',
            },
          ],
          record: 'In your own words: what can a ledger tell you that a letter cannot, and the reverse?',
          after: 'Good. No source is the whole truth. Each one is true from where it stood, for the reason it was made.',
        },
      },
      {
        code: {
          title: 'A source note on Domesday Book',
          kind: 'write',
          prompt: 'Write four to seven sentences about Domesday Book that answer the four questions: who made it, when, for whom and why. End with one thing it cannot tell us.',
          starter: 'Domesday Book is old.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 45 and 170 words', words: [45, 170] },
            { name: 'Gives the date: 1085 or 1086', uses: '1085|1086' },
            { name: 'Says why: the king, taxes or landholding', uses: 'tax|king|William|land' },
            { name: 'Says what kind of record it is', uses: 'survey|record|list' },
            { name: 'Says something it cannot tell us', uses: 'cannot|can’t|can\'t|does not|doesn’t|doesn\'t|not tell' },
          ],
          hints: [
            'Open with who: royal officials and clerks, working for King William.',
            'Then when and for whom: ordered in 1085, finished in 1086, for the king and his government.',
            'Say why they made it, then end with what a list of land cannot show: how people felt.',
          ],
          solution: 'Domesday Book was made by royal officials and clerks in England. The king, William of Normandy, ordered the survey in 1085, and the work was finished in 1086. It was made for the king and his government, so they would know who held land and how much tax it could pay. It is a record, a list of land, owners and value. It cannot tell us what the people it counts thought about the king or about their own lives.',
          review: 'Look for all four answers (who, when, for whom, why) and a real limit. Praise a sentence that separates what the list records from what it leaves out. If the draft only repeats the facts, ask what a list cannot show.',
          after: 'That is a source note. A researcher can use it months later without reopening the book.',
        },
      },
      {
        check: {
          ask: 'A monk writes a chronicle praising the king who gave his abbey land. What should you suspect?',
          replies: [
            'Nothing: monks never lied',
            'Possible bias: he had a reason to flatter the king',
            'That the chronicle is worthless',
          ],
          right: 1,
          why: 'He had a stake in the king’s favor. That does not make the chronicle worthless. It means you look for another source from someone with a different stake.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why might one event look different in a ledger, a private letter and a royal chronicle?',
          look: ['purpose', 'audience', 'author', 'reason', 'made'],
          model: 'Each was made by a different person for a different reader and reason. A ledger serves the people who settle accounts, a letter tries to persuade one person, and a royal chronicle may flatter a ruler. So each shows the event from where its maker stood.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You now have four questions that work on a letter, a law, a photograph or a post online. Next we practice putting two whole societies side by side.' },
    ],
    recap: [
      'Four questions open any source: who made it, when, for whom and why.',
      'Distance in time and a maker’s stake are reasons to check a source, not to throw it out.',
      'A record such as Domesday Book can be exact about land and tax and silent about feelings.',
      'A source note answers the four questions and ends with what the source cannot tell you.',
    ],
    words: [
      { term: 'source', means: 'anything made in the past or the present that gives evidence about what happened' },
      { term: 'audience', means: 'the people a source was made for' },
      { term: 'bias', means: 'a lean toward one side, often from a stake in the outcome' },
      { term: 'Domesday Book', means: 'the survey of English land and tax ordered in 1085 and finished in 1086' },
      { term: 'ledger', means: 'a book of accounts: what is owed and what is paid' },
      { term: 'source note', means: 'a short record of who made a source, when, for whom, why and what it cannot tell' },
    ],
    homework: {
      deed: 'Write a four-question source note on one real primary source',
      how: '1. Open the Internet Medieval Sourcebook and pick one short document: a letter, a law or a travel account. 2. Read it through. 3. Write six sentences: who made it, when, for whom, why, one thing it shows, and one thing it cannot tell you. 4. Save the page with the document’s title at the top.',
      link: 'https://sourcebooks.fordham.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hist202-7',
    title: 'Comparing Societies Fairly',
    minutes: 13,
    goals: [
      'Choose the same questions for every society you compare',
      'Spot the three common traps in a comparison',
      'Write a short, fair comparison of two medieval societies',
    ],
    steps: [
      {
        say: 'Comparison is a historian’s main tool, and it is easy to do badly. Today you learn to do it fairly.',
        board: {
          title: 'HIST 202 · Lesson 7: Comparing fairly',
          lines: [
            'Pick the questions before you look at answers',
            'Same questions, same level, same time',
            'Three traps that tilt a comparison',
            'Say what you cannot tell',
          ],
        },
      },
      { say: 'Here is the rule that does most of the work. Choose your questions first, and ask every society the same ones.' },
      {
        say: 'Otherwise your questions quietly pick the winner. Ask about trade for one and about armies for the other, and you have already chosen.',
        board: {
          title: 'Before you compare',
          lines: [
            'Write the questions down first',
            'Ask each society every question',
            'Give each answer the same weight',
            'Note where the sources are thin',
          ],
        },
      },
      { say: 'Say you compare the Abbasid caliphate with Charlemagne’s Frankish kingdom, about the year 800.' },
      { say: 'Good questions: who ruled, how money worked, where people lived, and what held the realm together.' },
      {
        say: 'Here are the two side by side. See how each row asks both societies the same thing.',
        board: {
          title: 'Abbasids and Franks, about 800',
          lines: [
            'Ruler: a caliph in Baghdad / a king-emperor, Charlemagne',
            'Money: gold dinars, a tax system / silver pennies, local',
            'Towns: big cities / few towns, mostly farms',
            'Glue: faith, Arabic, officials / oaths, counts, church',
          ],
        },
      },
      { say: 'Notice I did not ask about libraries for one side and armies for the other. That would have tilted the comparison before it began.' },
      {
        check: {
          ask: 'Which of these is the fairest way to compare two societies?',
          replies: [
            'Mali’s richest city against a poor village in England',
            'Both societies’ rulers, money, towns and sources of unity',
            'Which one was better by today’s standards',
          ],
          right: 1,
          why: 'A fair comparison asks the same questions at the same level of both. Setting a rich capital against a poor village, or judging by modern standards, decides the winner in advance.',
        },
      },
      { say: 'Now three traps. One: setting one society’s best against another’s worst, such as Baghdad’s palaces against a Frankish farm.' },
      { say: 'Compare capital with capital and village with village, so that you set like against like.' },
      { say: 'Two: using today’s values as the ruler, and calling a society backward because it lacked something we have. Ask what it had, and what it was solving.' },
      {
        say: 'Three: using one label for a huge place. “Africa,” “Asia” and “Europe” each held many societies with very different lives.',
        board: {
          title: 'Three traps',
          lines: [
            'Best of one against worst of another',
            'Today’s values used as the measuring stick',
            'One label for many different places',
            'Fix: same questions, same level, same time',
          ],
        },
      },
      {
        check: {
          ask: 'A writer says, “Europe was backward compared with Baghdad in 800.” What is the main fault?',
          replies: [
            'It names Baghdad',
            'It judges a whole continent by one city and by a modern idea of progress',
            'It uses a date',
          ],
          right: 1,
          why: 'It sets one city against a whole continent, and it assumes a single measure of progress. Fairer: compare Baghdad with a Frankish city, and say what each did well.',
        },
      },
      { say: 'Numbers can help a comparison and keep it honest. Here is a small one. Charlemagne ruled 768 to 814. Justinian ruled 527 to 565.' },
      {
        solve: {
          title: 'Who ruled longer?',
          prompt: 'Charlemagne ruled from 768 to 814. Justinian ruled from 527 to 565. How many years longer did Charlemagne rule?',
          answer: 8,
          unit: 'years',
          hints: [
            'Work out each reign’s length: later year minus earlier year.',
            'Charlemagne: 814 − 768 = 46. Justinian: 565 − 527 = 38. Now subtract.',
          ],
          solution: 'Charlemagne: 814 − 768 = 46 years. Justinian: 565 − 527 = 38 years. The difference is 46 − 38 = 8 years.',
          after: 'And notice it tells you nothing about who ruled better. A number answers only the question you asked.',
        },
      },
      { say: 'Now you write one. Compare Mali around 1325 and England around 1300 with the same questions: who ruled, what they traded, what held them together.' },
      {
        code: {
          title: 'Mali and England, side by side',
          kind: 'write',
          prompt: 'Write five to eight sentences comparing Mali around 1325 with England around 1300. Cover who ruled, what each traded, and what held it together. Use the word both and a contrast word such as whereas.',
          starter: 'Mali and England were different.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 60 and 200 words', words: [60, 200] },
            { name: 'Names both Mali and England', uses: 'Mali[\\s\\S]*England|England[\\s\\S]*Mali' },
            { name: 'Uses the word both', uses: '\\bboth\\b', flags: 'i' },
            { name: 'Uses a contrast word', uses: 'whereas|while|but|however|in contrast', flags: 'i' },
            { name: 'Mentions Mali’s trade: gold or salt', uses: 'gold|salt' },
            { name: 'Mentions England’s wealth: wool, manors or farms', uses: 'wool|manor|farm' },
          ],
          hints: [
            'Open with one thing they share, using both.',
            'Then contrast: Mali grew rich on the gold and salt trade, whereas England relied on farms, manors and wool.',
            'End with what held each together, and one thing you cannot say.',
          ],
          solution: 'Mali and England were both medieval kingdoms around 1300, and both were ruled by kings with armies and officials. Mali’s mansa ruled a trading empire, whereas England’s king ruled mostly through lords and manors. Mali grew rich on gold from the south and salt from the Sahara. England earned much of its money from wool, which it sold abroad. Both depended on farmers for food. In Mali, faith and trade ties helped hold the realm together, while in England oaths of loyalty and common law did the same. I cannot say which was richer, because the sources count wealth in different ways.',
          review: 'Look for the same questions asked of both societies, at least one real contrast and one real similarity, and an honest limit. Warn gently about any sentence that judges one society by modern standards or calls one better.',
          after: 'Fair, and it ends honestly. A comparison that admits its limit is a stronger one.',
        },
      },
      { note: { prompt: 'Write the four questions you would ask to compare any two societies.', example: 'Who rules? How does money work? Where do people live? What holds it together?' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next we turn to numbers from the past: what they mean, and how to read them without being fooled.' },
    ],
    recap: [
      'Choose your questions first and ask every society the same ones.',
      'Three traps: best against worst, modern values as the ruler, and one label for many places.',
      'Compare like with like: capital with capital, village with village, one time with the same time.',
      'A fair comparison names similarities and differences, and says what it cannot tell.',
    ],
    words: [
      { term: 'comparison', means: 'setting two things side by side to see how they are alike and different' },
      { term: 'criteria', means: 'the questions or measures you use to compare' },
      { term: 'bias', means: 'a lean toward one side that tilts a judgment' },
      { term: 'generalization', means: 'a broad claim about a whole group that may hide differences within it' },
    ],
    homework: {
      deed: 'Write a fair one-paragraph comparison of two societies from this course',
      how: '1. Pick two societies from Lessons 1–4, such as Byzantium and the Frankish west. 2. Write four questions you will ask of both. 3. Answer each question for each society from your notes. 4. Write one paragraph of five sentences using both and whereas, and end with one thing you could not tell. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hist202-8',
    title: 'Reading Numbers from the Past',
    minutes: 13,
    goals: [
      'Turn a fraction such as a third into a count for a real town',
      'Work out a percent change using the old number as the base',
      'Report an uncertain number as an honest range',
    ],
    steps: [
      {
        say: 'Medieval numbers are slippery. Today you learn what a number from the past means, and how to read it without being fooled.',
        board: {
          title: 'HIST 202 · Lesson 8: Numbers from the past',
          lines: [
            'Who counted, how, and why?',
            'Fractions into real counts',
            'Percent change: use the old number',
            'Honest ranges, honest rounding',
          ],
        },
      },
      { say: 'Chroniclers often wrote “thousands” when they meant “a lot.” So a good historian first asks of any number: who counted, how, and for what reason?' },
      { say: 'A tax list counts what can be taxed. A chronicle counts what impressed the writer. Neither is counting for you, so read the number with its purpose.' },
      { say: 'Even so, arithmetic is useful. It shows what a claim actually means. “A third of the people died” becomes real when you work it out for one town.' },
      {
        say: 'Here are the tools. A third is about 33 percent. A half is 50 percent. What is left is the old total minus the deaths.',
        board: {
          title: 'Fractions and counts',
          lines: [
            'A third ≈ 33%; a half = 50%; a quarter = 25%',
            'Deaths = total × the fraction',
            'Survivors = total − deaths',
            'Check: deaths + survivors = the old total',
          ],
        },
      },
      { say: 'All figures from here are made up for practice, so nobody mistakes them for evidence. Say a town has 12,000 people when plague arrives.' },
      {
        solve: {
          title: 'A town after plague',
          prompt: 'A practice town has 12,000 people. A third of them die of plague. How many people are left?',
          answer: 8000,
          unit: 'people',
          hints: [
            'A third of 12,000 is 12,000 ÷ 3.',
            'That is 4,000 deaths. Subtract them from 12,000.',
          ],
          solution: '12,000 ÷ 3 = 4,000 deaths. 12,000 − 4,000 = 8,000 left. Check: 4,000 + 8,000 = 12,000.',
          after: 'Now “a third” has a face. Four thousand empty places in one town.',
        },
      },
      { say: 'Second tool: change over time. Say a laborer earned 2 pence a day before the plague and 3 pence after. The change is 1 penny.' },
      { say: 'Divide that change by the old pay, 2 pence, and you get one half, or 50 percent. The old number is the one the change happened to.' },
      {
        say: 'Here is the method, in three steps. The key is the middle one: you always divide by the old number.',
        board: {
          title: 'Percent change in three steps',
          lines: [
            '1. Change = new − old',
            '2. Divide the change by the OLD number',
            '3. Multiply by 100 to get a percent',
            'Example: 2d to 3d → 1 ÷ 2 = 0.5 → 50%',
          ],
        },
      },
      {
        solve: {
          title: 'Wages up',
          prompt: 'In a practice village a laborer’s pay rose from 3 pence a day to 4 pence a day. By what percent did it rise? Round to the nearest tenth.',
          answer: 33.3,
          tolerance: 0.5,
          unit: '%',
          accept: ['33', '33%', '33.3%'],
          hints: [
            'Change = 4 − 3 = 1 penny.',
            'Divide by the OLD number, 3: 1 ÷ 3 is about 0.333. Multiply by 100.',
          ],
          solution: 'Change = 4 − 3 = 1. Divide by the old number: 1 ÷ 3 = 0.333. Times 100 is 33.3%. Dividing by 4 would give 25%, which is the usual slip.',
          after: 'The old number is always the base. It is the number the change happened to.',
        },
      },
      {
        check: {
          ask: 'A practice town had 500 people and has 400 after plague. What percent were lost?',
          replies: ['25%', '20%', '10%'],
          right: 1,
          why: 'The loss is 500 − 400 = 100. Divide by the old number, 500: 100 ÷ 500 = 0.20, so 20%. Dividing by 400 would give 25%, the common slip.',
        },
      },
      { say: 'Third tool: the range. Historians write “a third to a half” because the evidence is thin and the counts differ. A range is honest. It is not weakness.' },
      {
        say: 'Rounding is honest in the same way. Do not give more digits than the evidence has.',
        board: {
          title: 'Estimates, honestly',
          lines: [
            'Give a range, not a false single number',
            'Say how it was worked out',
            'Round: 7,483 survivors → about 7,500',
            'Never more precise than the evidence',
          ],
        },
      },
      {
        solve: {
          title: 'The range for Europe',
          prompt: 'Use a round practice figure of 75 million people in Europe. If a third to a half died, what is the smallest number of deaths, in millions?',
          answer: 25,
          unit: 'million',
          hints: [
            'The smallest figure uses the smaller fraction, one third.',
            '75 ÷ 3 = ?',
          ],
          solution: 'The smaller fraction is a third: 75 million ÷ 3 = 25 million. The larger, a half, gives 37.5 million. So 25 to 37.5 million, which a historian rounds to “roughly 25 to 40 million.”',
          after: 'And see how wide the range is. That width is the honest message.',
        },
      },
      {
        check: {
          ask: 'A chronicle says 100,000 died in a city that other records say held about 50,000 people. What should you conclude?',
          replies: [
            'The figure cannot be right, so treat it with caution and look for other counts',
            'The city must have held 100,000 people',
            'The chronicler is lying on purpose',
          ],
          right: 0,
          why: 'More deaths than inhabitants is impossible. It likely shows exaggeration or a loose use of numbers. You do not have to call it a lie. You look for burial or tax records.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “a third to a half” a better statement than “40 percent”?',
          look: ['range', 'evidence', 'precise', 'estimate', 'count'],
          model: 'Nobody counted everyone, so the true number is uncertain. A range shows how much we do not know, while “40 percent” sounds exact and claims more than the evidence can support.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That closes Practice. You can date a source, read it, compare fairly and check its numbers. Next, Unit 3: how people paid to do this work do it today.' },
    ],
    recap: [
      'Ask first who counted, how and why. Then use arithmetic to see what a claim means.',
      'Deaths = total × fraction, and survivors = total − deaths.',
      'Percent change = change ÷ OLD number × 100.',
      'Report uncertain numbers as ranges, and never more precisely than the evidence allows.',
    ],
    words: [
      { term: 'percent change', means: 'the change between two numbers, divided by the old number, times 100' },
      { term: 'base', means: 'the starting number a change is measured against' },
      { term: 'estimate', means: 'a best guess from incomplete evidence' },
      { term: 'range', means: 'a low figure and a high figure that together show the uncertainty' },
      { term: 'rounding', means: 'shortening a number to the precision the evidence supports' },
    ],
    homework: {
      deed: 'Work out the percent change in your town’s population from 1950',
      how: '1. Look up your town or county’s population in the 1950 census and in the most recent census. 2. Write both numbers with their sources. 3. Work out the change, divide by the OLD number and multiply by 100. 4. Write one sentence saying what happened, rounded sensibly. 5. Add the check: old plus change equals new. Keep the page.',
      link: 'https://www.census.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hist202-9',
    title: 'The Archive Intern: Taking In a Donation',
    minutes: 14,
    goals: [
      'Take in a donated collection in the right order, paperwork first',
      'Keep papers in their original order and say why',
      'Write a short handoff note an archivist can act on',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, On the Job. Now we watch how people who are paid to work with the past do it. Pilar, our intern, has a case today.',
        board: {
          title: 'HIST 202 · Lesson 9: Taking in a donation',
          lines: [
            'The case: three attic boxes for a county society',
            'Paperwork first: deed of gift, accession number',
            'Provenance and original order',
            'Handling, describing, and the handoff note',
          ],
        },
      },
      { say: 'The case: a family brings three cardboard boxes of letters, receipts and photographs to a county historical society.' },
      { say: 'The archivist asks her intern to take them in.' },
      { say: 'Step one is paperwork, before anyone reads a letter. The donor signs a deed of gift, which transfers ownership to the society.' },
      {
        say: 'Then comes a number. Every gift gets an accession number, a label that stays with the collection for good.',
        board: {
          title: 'Accession: the first steps',
          lines: [
            'A deed of gift, signed by the donor',
            'An accession number: year, then order, like 2026.014',
            'A log line: date, donor, contact, size, condition',
            'Photograph the boxes just as they arrived',
          ],
        },
      },
      { say: 'Read 2026.014 as the fourteenth gift received in 2026. The number lets anyone trace a paper back to who gave it and when.' },
      { say: 'Step two is the one beginners find hardest: do not rearrange anything.' },
      { say: 'Archivists keep the order the family used. And they keep one family’s papers apart from another’s.' },
      {
        say: 'The name for the first idea is provenance: the history of who made and kept the papers. The second is original order.',
        board: {
          title: 'Provenance and original order',
          lines: [
            'Provenance: who made and kept these papers',
            'Keep one creator’s papers together',
            'Keep the order they came in',
            'The order is itself evidence of how they were used',
            'Never mix two collections',
          ],
        },
      },
      {
        check: {
          ask: 'A box arrives with letters tied in bundles by year. The intern wants to sort them by topic. What does the principle say?',
          replies: [
            'Sort by topic, because it is easier to search',
            'Keep the bundles as they came, because the owner’s order is evidence',
            'Untie them and mix them with other boxes',
          ],
          right: 1,
          why: 'The way a family kept its papers shows how they lived and what they valued. A finding aid can be searched by topic without moving a single sheet.',
        },
      },
      { say: 'Step three is care. Work at a clean table, with clean, dry hands.' },
      { say: 'Use a pencil, never a pen, anywhere near the papers, because a slip of ink cannot be undone.' },
      { say: 'Ask before you remove a staple or clip, and never add tape or sticky notes.' },
      { say: 'Photographs are the exception on gloves: skin oils mark them, so wear nitrile gloves and hold the edges.' },
      {
        say: 'Light and heat harm paper too, so collections live in cool, dark storage in acid-free folders and boxes.',
        board: {
          title: 'Handling rules',
          lines: [
            'Clean table, clean dry hands',
            'Pencil only: no pens, no highlighters',
            'Photographs: gloves, and hold by the edges',
            'No tape, no sticky notes, no folding',
            'Cool, dark storage; acid-free folders',
          ],
        },
      },
      {
        check: {
          ask: 'Which writing tool is allowed near an archive’s papers?',
          replies: ['A pencil', 'A ballpoint pen', 'A highlighter'],
          right: 0,
          why: 'Pencil can be erased and does not bleed into the paper. Pen and highlighter mark the papers for good, and archivists treat that as damage.',
        },
      },
      {
        lab: {
          title: 'Taking in box one',
          at: 1,
          intro: 'Come to the source cases. Pilar has laid out the first box of the attic gift. You do the intake, step by step.',
          steps: [
            {
              do: 'Open the first box',
              see: 'Letters in bundles tied with string, a few receipts and a rubber band that has gone brittle and fused to the top letter.',
            },
            {
              do: 'Check the condition',
              ask: 'The rubber band has stuck to a letter. What is the right move?',
              replies: [
                'Pull it off quickly',
                'Leave it, write it in the condition notes, and ask the archivist',
                'Cover it with tape',
              ],
              right: 1,
              why: 'Forcing it would tear the paper. Note it, set the item aside carefully, and let the archivist or a conservator decide how to free it.',
            },
            {
              do: 'Label the box',
              ask: 'This gift is the fourteenth of 2026, and this is box 1 of 3. Which label is right?',
              replies: ['2026.014, box 1 of 3', 'Box 1, 2026', 'Gift 14, box 1 of 1'],
              right: 0,
              why: 'Year, then the order of the gift, then the box’s place in the set. Anyone reading the label knows the whole gift is three boxes.',
            },
            {
              do: 'Photograph the boxes as they came',
              see: 'You take one photograph of each open box before touching anything inside. If a question comes up later, the photograph shows how the family kept them.',
            },
          ],
          record: 'In your own words: what would be lost if you rearranged the papers before writing down how they came?',
          after: 'Good. Notice that none of it was glamorous. Careful records are most of what an archive is.',
        },
      },
      {
        say: 'Step four is describing it. A finding aid tells a researcher what is there. Size is in linear feet: the shelf length the boxes fill.',
        board: {
          title: 'A finding aid says',
          lines: [
            'Collection title and number',
            'Creator, and the dates the papers cover',
            'Size: 3 boxes, about 1.5 linear feet',
            'Scope: what kinds of papers are in it',
            'Restrictions: privacy, fragile items',
          ],
        },
      },
      { say: 'Last, tell somebody. A handoff note to the archivist is short and plain.' },
      { say: 'It says what came, what shape it is in, what you did, and what you did not touch.' },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'Write five to eight sentences to the archivist, Ms. Reyes. Give accession 2026.014, say the deed of gift is signed, report one condition problem, and say you kept the original order.',
          starter: 'Hi, the boxes came.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 60 and 200 words', words: [60, 200] },
            { name: 'Gives the accession number 2026.014', uses: '2026\\.014' },
            { name: 'Mentions the deed of gift', uses: 'deed of gift', flags: 'i' },
            { name: 'Reports a condition problem', uses: 'condition|brittle|damaged|fused|stuck', flags: 'i' },
            { name: 'Says the original order was kept', uses: 'original order', flags: 'i' },
          ],
          hints: [
            'Open with what arrived and the accession number: 2026.014.',
            'Then the deed of gift, the contents of each box, and the rubber band that has fused to a letter.',
            'End by saying what you left alone, and ask one question the archivist can answer.',
          ],
          solution: 'Hi Ms. Reyes, the Alvarez family’s three boxes arrived this morning and are now accession 2026.014. The deed of gift is signed and in the file. Box one holds letters in bundles tied by year, box two holds receipts, and box three holds photographs. One rubber band has melted onto a letter in box one, so I left it alone and noted the condition problem for you. I kept everything in its original order and photographed each box as it came. I have not removed any fasteners or begun the finding aid. Could you tell me whether to rehouse the photographs first?',
          review: 'Look for the accession number, the signed deed, a real condition issue, original order kept, and a clear next question. Praise short plain sentences. Flag any claim that the intern sorted or changed the papers.',
          after: 'That note tells the archivist everything in half a minute. That is what a good handoff does.',
        },
      },
      { note: { prompt: 'Write one thing you would never do to a donated box, and why.', example: 'Never sort the letters by topic: the original order is evidence.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time, the same careful habits go public: you write the label a visitor reads in a museum case.' },
    ],
    recap: [
      'Paperwork first: a signed deed of gift and an accession number like 2026.014.',
      'Keep each creator’s papers together and in their original order, because the order is evidence.',
      'Clean hands, pencil only, gloves for photographs, no tape, and cool dark storage.',
      'A finding aid describes the collection and a handoff note says what came, its condition, and what you did.',
    ],
    words: [
      { term: 'accession', means: 'the formal taking-in of a gift, recorded with a number' },
      { term: 'deed of gift', means: 'the signed paper that transfers ownership of items to an archive or museum' },
      { term: 'provenance', means: 'the history of who made, owned and kept an item or collection' },
      { term: 'original order', means: 'the order in which the creator kept their papers, which an archive preserves' },
      { term: 'finding aid', means: 'a guide that describes a collection and what is in each box' },
      { term: 'linear foot', means: 'a way to measure a collection by the length of shelf it fills' },
    ],
    homework: {
      deed: 'Take in a shoebox of your own papers like an archivist; write a guide',
      how: '1. Pick a shoebox or folder of your own old papers or photographs. 2. Photograph it before touching anything. 3. Give it a number such as 2026.001 and write a log line with the date, size and condition. 4. Keep the order it was in. 5. Write a short finding aid: what it is, the dates it covers, what is inside, and any fragile parts. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hist202-10',
    title: 'The Curator’s Request: Writing a Museum Label',
    minutes: 13,
    goals: [
      'Write a caption and a label of the right length for a museum case',
      'Say only what you can support, and hedge honestly where unsure',
      'Send a label to a curator with its sources and doubts',
    ],
    steps: [
      {
        say: 'Case: the county museum is opening a case called Money Across the Medieval World. The curator, Ms. Okoye, needs a label for one object by Friday.',
        board: {
          title: 'HIST 202 · Lesson 10: The museum label',
          lines: [
            'The case: a gold dinar from Baghdad',
            'Caption: the facts; label: the short story',
            'Plain words and honest claims',
            'Sending it to the curator with its sources',
          ],
        },
      },
      { say: 'You are the museum’s volunteer researcher. The object is an Abbasid gold dinar of the kind you saw in Lesson 1: no face, only lines of Arabic.' },
      { say: 'A label has two parts. First the caption, which gives the facts of the object. Then the text, a short passage that makes a visitor look closer.' },
      {
        say: 'Here is the caption. A curator will check each line against the object’s record, so every line has to be right.',
        board: {
          title: 'The caption',
          lines: [
            'Title: Gold dinar',
            'Place and date: Baghdad, Abbasid caliphate, 800s',
            'Material: gold',
            'Credit line: Gift of the donor’s name, with the number',
          ],
        },
      },
      { say: 'The credit line thanks the donor and gives the accession number, like the ones you met last time.' },
      { say: 'Museums take it seriously. Always copy it from the record.' },
      { say: 'Now the text. Many museums aim for about 50 to 75 words in a main label, because visitors read standing, with others waiting behind them.' },
      { say: 'Check your museum’s style guide.' },
      {
        say: 'Write plainly. Open with what the visitor sees, then what it means. Many museums aim for a middle-school reading level: short sentences, no jargon.',
        board: {
          title: 'A label that works',
          lines: [
            'Open with what is in the case',
            'One main idea, not five',
            'Short sentences and active verbs',
            'Explain a hard word or cut it',
            'End with a reason to look closer',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening is best for the dinar label?',
          replies: [
            'This gold coin has no face on it, only lines of writing.',
            'The Abbasid fiscal system was complex.',
            'Money is important in every age.',
          ],
          right: 0,
          why: 'It starts with what the visitor sees and invites a closer look. The second is jargon and the third says nothing about this object.',
        },
      },
      { say: 'Next, say only what you know. If the exact mint is unclear, write “probably struck in Baghdad.” Words like “probably” and “may” are honest, not weak.' },
      { say: 'And do not invent. “A merchant once held this coin” is a guess dressed as a fact. “Merchants used coins like this one” is something you can support.' },
      {
        say: 'A curator cannot check an invented story, so a museum that prints one loses its visitors’ trust. Here is how to keep claims careful.',
        board: {
          title: 'Careful claims',
          lines: [
            'Use probably, likely or may when unsure',
            '“Coins like this”, not “this coin was used by…”',
            'Check every fact against a source',
            'Credit any image or quotation',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the safest to print on a label?',
          replies: [
            'This coin paid for the caliph’s palace.',
            'Coins like this were used to pay for goods across the caliphate.',
            'The merchant Ali spent this coin in Cairo.',
          ],
          right: 1,
          why: 'It speaks of coins of this kind, which sources support. The first and third claim a history this coin cannot be shown to have had.',
        },
      },
      { say: 'Access matters too.' },
      { say: 'Many museums follow guidelines for large print and strong contrast, and offer a text or audio version for visitors who cannot read the case.' },
      {
        code: {
          title: 'A label for the solidus',
          kind: 'write',
          prompt: 'Write a main label of 50 to 80 words for a Byzantine gold solidus. Open with what the visitor sees, include the word emperor, and use one hedge word such as probably or may.',
          starter: 'A coin.',
          tests: [
            { name: '50 to 80 words', words: [50, 80] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Mentions the emperor', uses: 'emperor', flags: 'i' },
            { name: 'Mentions gold', uses: 'gold', flags: 'i' },
            { name: 'Uses a hedge word', uses: 'probably|likely|may |might', flags: 'i' },
            { name: 'Does not shout: no “amazing” or “incredible”', lacks: 'amazing|incredible|unbelievable', flags: 'i' },
          ],
          hints: [
            'Open with what is in the case: a small gold coin with an emperor’s face.',
            'Then one main idea: its weight hardly changed, so traders trusted it.',
            'Add a hedge, such as “Coins like this probably paid soldiers,” and end with a question to look closer.',
          ],
          solution: 'This small gold coin shows an emperor’s face on one side. It is a solidus, the gold coin of the Byzantine emperors. For hundreds of years its weight and purity hardly changed, so traders far from the empire trusted it. Coins like this probably paid soldiers and officials, and some may have crossed the sea in a merchant’s purse. What does the face tell you about who made it?',
          review: 'Check length, a visitor-first opening, one main idea, plain sentences and honest hedges. Gently flag any invented story about a person, and any claim larger than a coin of this kind can support.',
          after: 'Plain, careful and short. A visitor can read that in fifteen seconds and still look at the coin.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “coins like this” safer on a label than “this coin”?',
          look: ['evidence', 'support', 'claim', 'object', 'guess'],
          model: 'The sources support what coins of this kind did, but nobody knows who held this one. “Coins like this” makes a claim the evidence can carry, while “this coin” turns a guess into a fact.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last step: send it. Email the label with its caption and your sources in two lines, and say what you were unsure of.' },
      { say: 'That makes the curator’s edit easy.' },
      { say: 'Next time we leave the museum for the newsroom, and check whether a popular claim about the Middle Ages is true.' },
    ],
    recap: [
      'A label has a caption (the facts) and a short text (the story), of about 50 to 75 words.',
      'Open with what the visitor sees, make one main idea, and write in short plain sentences.',
      'Use hedge words where you are unsure, and say “coins like this” rather than inventing one coin’s history.',
      'Send the label with its sources and doubts so the curator can check and edit.',
    ],
    words: [
      { term: 'curator', means: 'the person who chooses and explains the objects in a museum or exhibit' },
      { term: 'caption', means: 'the facts of an object: title, place, date, material and credit' },
      { term: 'label', means: 'the short text that explains an object to visitors' },
      { term: 'credit line', means: 'the line thanking the donor and giving the object’s number' },
      { term: 'hedge', means: 'a word like probably or may that shows how sure you are' },
      { term: 'accessibility', means: 'making something usable by people with different needs, such as large print or audio' },
    ],
    homework: {
      deed: 'Write a 50–75 word museum label for one object in your home',
      how: '1. Pick an object with some history: a tool, a dish, a photograph. 2. Write its caption: title, place, date if you know it, material, and who gave or made it. 3. Write a 50 to 75 word label that opens with what a visitor sees. 4. Use at least one hedge word where you are unsure. 5. Read it aloud to one person and fix anything that made them stumble. Save the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hist202-11',
    title: 'The Fact-Checker: Is That Claim True?',
    minutes: 14,
    goals: [
      'Follow the five-step routine for checking a claim',
      'Tell an independent source from a copy',
      'Write a short rating note an editor can use',
    ],
    steps: [
      {
        say: 'Case: you research for a history podcast. The producer sends a script with three lines marked “check this” and needs answers tomorrow.',
        board: {
          title: 'HIST 202 · Lesson 11: The fact-checker',
          lines: [
            'The case: three claims in a podcast script',
            'A five-step routine for any claim',
            'Independent sources',
            'The note to the editor',
          ],
        },
      },
      { say: 'Line one: “Everyone in the Middle Ages believed the Earth was flat.” Line two: “People back then died around age thirty.”' },
      { say: 'Line three: “The Black Death killed exactly half of Europe.” Three lines, three different kinds of trouble. Let us build a routine.' },
      {
        say: 'First, write the claim as one plain sentence. A claim you cannot state clearly cannot be checked. Then follow the routine in order.',
        board: {
          title: 'The routine',
          lines: [
            '1. State the claim in one plain sentence',
            '2. Find where it came from',
            '3. Check it against two independent sources',
            '4. Rate it: true, misleading, false or unclear',
            '5. Write what you found, and how you found it',
          ],
        },
      },
      { say: 'Independent means the sources did not just copy each other.' },
      { say: 'A scholarly book and a museum’s web page, each built on its own research, count. Ten blogs repeating one blog do not.' },
      { say: 'Start with line one. Educated medieval Europeans knew the Earth was round.' },
      { say: 'Around 1230 a scholar named Sacrobosco wrote a short textbook, On the Sphere, that universities used for centuries.' },
      { say: 'The flat-Earth story spread mostly in popular writing of the 1800s.' },
      { say: 'Writers made medieval people look foolish to flatter their own age. So line one is false.' },
      {
        check: {
          ask: 'To check line one, which evidence is best?',
          replies: [
            'A medieval university textbook and a modern history of science',
            'A movie scene',
            'A friend who remembers hearing it at school',
          ],
          right: 0,
          why: 'A primary source from the time and a scholarly history are two independent kinds of evidence. A film and a memory may both just repeat the myth.',
        },
      },
      { say: 'Line two: “People died around thirty.” That number comes from average life expectancy at birth. It was low because so many babies and children died.' },
      {
        say: 'Someone who got through childhood could often live into their fifties or sixties. An average mixes everyone together and hides that pattern.',
        board: {
          title: 'Averages can mislead',
          lines: [
            'Life expectancy at birth counts every baby',
            'Many children died before they were five',
            'That pulls the average far down',
            'Adults who survived childhood often lived much longer',
            'Rating: misleading',
          ],
        },
      },
      {
        solve: {
          title: 'How an average hides a pattern',
          prompt: 'Practice figures: five babies are born. Three die at age 1. The other two live to 50 and 60. What is the average age at death? Round to the nearest tenth.',
          answer: 22.6,
          tolerance: 0.2,
          unit: 'years',
          hints: [
            'Add all five ages: 1 + 1 + 1 + 50 + 60.',
            'The total is 113. Divide it by 5.',
          ],
          solution: '1 + 1 + 1 + 50 + 60 = 113. 113 ÷ 5 = 22.6 years. But nobody in the group died at 22. The average hides that three died as babies and two lived long.',
          after: 'There it is. A low average does not mean the grown-ups died young.',
        },
      },
      { say: 'Line three: “exactly half.” In Lesson 4 you saw the estimate is a third to a half, and that nobody counted. The word to flag is “exactly.”' },
      {
        check: {
          ask: 'How do you rate “The plague killed exactly half of Europe”?',
          replies: [
            'True',
            'Misleading: estimates form a range, and no exact count exists',
            'False: the plague killed nobody',
          ],
          right: 1,
          why: 'The plague killed a large share of Europe, but no one has an exact figure. The claim is close to the truth but claims precision the evidence cannot give.',
        },
      },
      { say: 'Now write it up. The editor wants a rating, a line of why, and your sources: who wrote each and when. Say what you could not confirm.' },
      {
        say: 'Here is the shape of the note. Short enough to read in one minute, complete enough that she can trust it without calling you.',
        board: {
          title: 'The note to the editor',
          lines: [
            'Claim: in one sentence',
            'Rating: true / misleading / false / unclear',
            'Why: one or two sentences',
            'Sources: author, title, year',
            'What I could not confirm',
          ],
        },
      },
      {
        code: {
          title: 'The note on line two',
          kind: 'write',
          prompt: 'Write four to seven sentences to the producer rating “People in the Middle Ages died around age thirty.” Give a rating, the reason, and one kind of source you would cite.',
          starter: 'Probably true.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 170 words', words: [50, 170] },
            { name: 'Gives a rating: misleading', uses: 'misleading', flags: 'i' },
            { name: 'Explains the average', uses: 'average|life expectancy', flags: 'i' },
            { name: 'Mentions children or babies', uses: 'child|babies|baby|infant', flags: 'i' },
            { name: 'Names a source to cite', uses: 'source|book|encyclopedia|museum|scholar', flags: 'i' },
          ],
          hints: [
            'Begin with the rating: misleading.',
            'Explain that thirty is an average that includes the many babies and children who died young.',
            'Say that those who reached adulthood often lived into their fifties or sixties, and which source you would cite.',
          ],
          solution: 'Rating: misleading. The figure of thirty is an average life expectancy at birth, not the age at which adults usually died. Many babies and children died young, and they pull the average down a long way. People who survived childhood often lived into their fifties or sixties. I would cite a scholarly history of medieval daily life, such as a university press book, and check it against a museum’s page on the subject.',
          review: 'Check for a clear rating, the mechanism (child deaths lower the average) and a source. Praise a note that states what an editor can safely say instead. Flag any claim presented with more certainty than the evidence gives.',
          after: 'Clear, fair and usable. The producer can fix her line with that.',
        },
      },
      { note: { prompt: 'Write the five steps of the fact-checking routine from memory.', example: 'State it, find the source, check two independent sources, rate it, write it up.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Fact-checking is a trade people hold full-time jobs in. Next lesson: local history, where the claim to check is “who lived in this house?”' },
    ],
    recap: [
      'Five steps: state the claim, find its source, check two independent sources, rate it, write it up.',
      'Independent sources do their own research. Copies of one source add nothing.',
      'An average such as life expectancy at birth can hide the pattern behind it.',
      'A rating note gives the verdict, the reason, the sources and what you could not confirm.',
    ],
    words: [
      { term: 'fact-check', means: 'to test a claim against reliable evidence before it is repeated' },
      { term: 'independent source', means: 'a source built on its own research, not copied from another' },
      { term: 'life expectancy', means: 'the average length of life, which child deaths can pull far down' },
      { term: 'rating', means: 'a verdict such as true, misleading, false or unclear' },
      { term: 'myth', means: 'a popular belief that is false or much simplified' },
    ],
    homework: {
      deed: 'Fact-check one popular claim about the Middle Ages and write a short rating note',
      how: '1. Pick one claim you have heard about the Middle Ages, such as “people never bathed” or “medieval people thought the Earth was flat.” 2. State it in one sentence. 3. Find two independent sources, such as an encyclopedia and a museum or university page. 4. Rate it true, misleading, false or unclear. 5. Write four sentences with the rating, the reason and both sources by title and author. Keep the page.',
      link: 'https://www.britannica.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hist202-12',
    title: 'The Local Historian: A House and Its People',
    minutes: 14,
    goals: [
      'Plan a local history search from the nearest records outward',
      'Read a census page and handle names that do not match',
      'Report findings with what is confirmed, probable and uncertain',
    ],
    steps: [
      {
        say: 'Case: a homeowner emails the county historical society. She thinks her house dates from the 1920s and asks who lived there. You are the volunteer.',
        board: {
          title: 'HIST 202 · Lesson 12: A house and its people',
          lines: [
            'The case: who lived in a 1920s house?',
            'Records, nearest first',
            'The census, and names that do not match',
            'A report that marks confirmed, probable, uncertain',
          ],
        },
      },
      { say: 'Start by writing down what she knows: the address, the year she thinks it was built, any old names. Then write what you need to find out.' },
      { say: 'Local historians work from the nearest record outward. First records of the property itself, then records of the people who lived there.' },
      {
        say: 'Here are the usual records, in the order you would try them. In the U.S., check your own county and state, because offices differ.',
        board: {
          title: 'The records, nearest first',
          lines: [
            'Deeds at the county recorder: owners and sale dates',
            'Tax rolls and building permits',
            'City directories: names listed by address',
            'The U.S. census: who lived there, ages, jobs',
            'Old maps and newspapers',
          ],
        },
      },
      { say: 'A deed records a sale: who sold, who bought, the date and a description of the land. Reading a chain of deeds backward is a title search.' },
      { say: 'A professional does a title search when money is at stake. Yours is for history.' },
      { say: 'If the homeowner needs a legal opinion on her property, she needs a lawyer.' },
      { say: 'City directories list people by name with their address and often their job.' },
      { say: 'Many cities published one most years, so you can watch a family arrive and leave.' },
      {
        check: {
          ask: 'To learn who bought the lot in 1923, which record fits best?',
          replies: [
            'The deed at the county recorder',
            'A restaurant menu',
            'A weather report',
          ],
          right: 0,
          why: 'A deed records a sale of land, with the buyer, the seller and the date. The others do not say who bought the lot.',
        },
      },
      { say: 'Now the census. It counts the whole country every ten years, and in the U.S. the names stay sealed for 72 years.' },
      { say: 'The 1950 census is open today, and the 1960 census opens in 2032.' },
      {
        say: 'Here is what a census page holds. Know the columns before you read a row.',
        board: {
          title: 'A census page (1950)',
          lines: [
            'Address and street',
            'Name, and relation to the head of the household',
            'Age and birthplace',
            'Occupation',
            'Taken in April 1950; searchable online',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a census page',
          at: 1,
          intro: 'Come to the source cases. A census page lies open with the Moreno household, who lived at the address you are researching.',
          steps: [
            {
              do: 'Find the household',
              see: 'Five people share one address: a head of household, a wife, two children and a lodger. Each has a name, an age, a birthplace and an occupation.',
            },
            {
              do: 'Work out a birth year',
              ask: 'The head is listed as age 41 in April 1950. About when was he born?',
              replies: ['1908 or 1909', '1950', '1891'],
              right: 0,
              why: 'Subtract: 1950 − 41 is 1909. If his birthday had not come yet by April, 1908. Census ages give you two possible years, not one.',
            },
            {
              do: 'Read the occupation column',
              ask: 'The wife has no occupation written. What can you conclude?',
              replies: [
                'She did no work at all',
                'The form recorded paid jobs, so unpaid housework was usually left blank',
                'The clerk lost her page',
              ],
              right: 1,
              why: 'The census asked about paid work. A blank can hide a great deal of unpaid work, so do not read it as “she did nothing.”',
            },
            {
              do: 'Compare with the directory',
              ask: 'The census spells the name Moreno. The directory says Morena at the same address. What should you do?',
              replies: [
                'Assume two different families',
                'Treat it as possibly the same family and check address, ages and other records',
                'Delete one entry and move on',
              ],
              right: 1,
              why: 'Clerks often spelled by ear, and old handwriting is hard to read. Matching several details together gives a far better answer than a single spelling.',
            },
          ],
          record: 'In your own words: how would you decide that two records are about the same person?',
          after: 'Good. A match is built from several small agreements, never from one.',
        },
      },
      { say: 'Names are tricky: clerks spelled by ear, and old handwriting is hard to read. Match on address, age, birthplace and family together.' },
      {
        solve: {
          title: 'A birth year from a census age',
          prompt: 'A woman is listed as age 62 in the April 1950 census. In what year was she most likely born? Give your best single year.',
          answer: 1888,
          accept: ['1887'],
          unit: 'year of birth',
          hints: [
            'Subtract her age from the census year: 1950 − 62.',
            'That gives 1888. If her birthday had not yet come, 1887. Either is a fair answer.',
          ],
          solution: '1950 − 62 = 1888. Her birthday may not have come by April, which would make it 1887, so the honest answer is “about 1887 or 1888.”',
          after: 'Two possible years is the honest answer. The report should say “about 1888.”',
        },
      },
      { say: 'Old newspapers fill in the rest: births, weddings, a sale of the house, a fire.' },
      { say: 'The Library of Congress has free searchable old U.S. newspapers online.' },
      { say: 'Keep a source list as you go: what you found, where, and the date you looked. If you cannot say where a fact came from, the homeowner cannot trust it.' },
      {
        say: 'Last, report. Mark every fact by how well you know it, and name the gaps. A reader trusts a report more when it admits what is missing.',
        board: {
          title: 'The report',
          lines: [
            'A one-page timeline: year, event, source',
            'Mark each fact: confirmed, probable or uncertain',
            'Name the gaps: what you could not find',
            'Send it as a plain, friendly email',
          ],
        },
      },
      {
        check: {
          ask: 'A directory lists J. Moreno at the address in 1936, 1938 and 1941, but not 1937. What should the report say?',
          replies: [
            'He moved out in 1937 and came back',
            'He is not listed in 1937, and the reason is unknown',
            'He died in 1937',
          ],
          right: 1,
          why: 'The gap is a fact. Its cause is not. He may have been missed by the directory, or away. Say what the record shows, and mark the cause uncertain.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why mark each fact as confirmed, probable or uncertain?',
          look: ['trust', 'evidence', 'sure', 'source', 'gap'],
          model: 'Facts differ in how well they are supported. A deed gives a confirmed fact, a matching name gives a probable one, and a guess is uncertain. Marking them lets the reader know what to rely on and what to check.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That ends On the Job. You have worked as an intern, a researcher, a fact-checker and a local historian. In Unit 4 you build a project of your own.' },
    ],
    recap: [
      'Work from the nearest records outward: deeds, tax rolls, directories, the census, maps and newspapers.',
      'A census age gives two possible birth years, and a blank occupation does not mean no work.',
      'Match people across records on several details, never on one spelling.',
      'Report with a source list, mark facts confirmed, probable or uncertain, and name the gaps.',
    ],
    words: [
      { term: 'deed', means: 'a record of the sale or transfer of land' },
      { term: 'title search', means: 'reading a chain of deeds to learn who owned a property' },
      { term: 'city directory', means: 'a yearly list of residents by name, address and often job' },
      { term: 'census', means: 'an official count of the people of a country, taken every ten years in the U.S.' },
      { term: 'enumerator', means: 'the census worker who visited homes and wrote down the answers' },
      { term: 'source list', means: 'a record of every fact’s source and the date you found it' },
    ],
    homework: {
      deed: 'Find three confirmed facts and one question about a building near you',
      how: '1. Pick your home or a building near you. 2. Look up its year built on your county assessor’s website. 3. Find one old map, photograph or newspaper item about the place or street. 4. Write three facts you can confirm, each with its source and the date you looked, and one question you could not answer. Do not publish anyone else’s private details. Keep the page.',
      link: 'https://www.loc.gov/collections/sanborn-maps/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hist202-13',
    title: 'Your Project: Plan a Mini-Exhibit',
    minutes: 13,
    goals: [
      'Turn a topic into a research question you can answer',
      'Plan a three-panel mini-exhibit and the sources it needs',
      'Fit the whole project into four short sittings',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4, Your Project. Over four lessons you will build a real mini-exhibit about one medieval topic, and you will keep it.',
        board: {
          title: 'HIST 202 · Lesson 13: Plan your mini-exhibit',
          lines: [
            'The project: a three-panel mini-exhibit',
            'Each panel: a caption, a short label, one source',
            'Plus a two-minute talk to a real person',
            'Today: question, panels, sources, schedule',
          ],
        },
      },
      {
        say: 'Here is the product. Three panels, each a page or a slide, each resting on a source.',
        board: {
          title: 'One panel',
          lines: [
            'A caption: title, place, date',
            'A label of about 60 words',
            'The source it rests on',
            'An image or a map, credited',
          ],
        },
      },
      { say: 'You already know every skill it needs. You will date things, read sources, compare fairly, check numbers, write a label and fact-check it.' },
      { say: 'The first choice is the most important: a topic is not a question. “The Black Death” is a topic. You cannot finish a topic. You can finish a question.' },
      {
        say: 'A good question is narrow enough to answer in three panels, and open enough that you need evidence to answer it.',
        board: {
          title: 'Topic into question',
          lines: [
            'Topic: Mali → How did gold and salt shape Mali?',
            'Topic: guilds → What did an apprentice learn, and how?',
            'Topic: cathedrals → Why did they take generations to build?',
            'Topic: plague → How did it change what workers earned?',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a research question rather than a topic?',
          replies: [
            'The Silk Roads',
            'How did the monsoon winds shape trade on the Swahili coast?',
            'Medieval Africa',
          ],
          right: 1,
          why: 'It asks how and why, names a place and a cause, and can be answered with evidence in a few panels. The other two are subjects you could study for years.',
        },
      },
      { say: 'Next, sources. Plan for at least two primary sources, made at the time, and two secondary sources, written later by scholars who studied them.' },
      {
        say: 'Free places to look: your public library, the Internet Archive, the Medieval Sourcebook, and museum sites with real objects.',
        board: {
          title: 'The project card',
          lines: [
            'My question, in one sentence',
            'Panel 1, 2, 3: what each will show',
            'Sources to find: 2 primary, 2 secondary',
            'My sitting dates: 2, 3 and 4',
            'The person who will see it',
          ],
        },
      },
      { say: 'Now the schedule. This project is four sittings. Today is the plan.' },
      { say: 'Then one sitting to gather sources, one to check and improve, and one to finish and show.' },
      {
        solve: {
          title: 'Does the plan fit?',
          prompt: 'Planning takes 30 minutes, gathering sources 45, writing and checking each of 3 panels 25, and presenting 20. How many minutes is the whole project?',
          answer: 170,
          unit: 'minutes',
          hints: [
            'Three panels at 25 minutes each is 75 minutes.',
            'Now add 30 + 45 + 75 + 20.',
          ],
          solution: '3 × 25 = 75. Then 30 + 45 + 75 + 20 = 170 minutes, a little under three hours, or about 42 minutes in each of four sittings.',
          after: 'That fits. If your plan came out at ten hours, you would cut a panel, not skip sleep.',
        },
      },
      {
        check: {
          ask: 'Your plan comes to nine hours of work. What is the best fix?',
          replies: [
            'Cut the scope: fewer panels or a narrower question',
            'Skip the fact-checking',
            'Use only one source',
          ],
          right: 0,
          why: 'Shrink the project, not the care. A smaller project done well is worth far more than a large one done in a rush with no checking.',
        },
      },
      { say: 'Pick something you are curious about. You will spend a few hours with this question, and curiosity is what carries you through the dull parts.' },
      { say: 'Finally, choose who will see it. A real person, a friend, a relative or a teacher. A project with no audience tends to stay a draft.' },
      {
        code: {
          title: 'Your project card',
          kind: 'write',
          prompt: 'Write five to ten sentences: your research question (with a question mark), what each of the three panels will show, and the primary and secondary sources you will look for.',
          starter: 'I will do the Middle Ages.',
          tests: [
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Between 60 and 220 words', words: [60, 220] },
            { name: 'Contains a research question', uses: '\\?' },
            { name: 'Plans three panels', uses: 'panel', flags: 'i' },
            { name: 'Names a primary source', uses: 'primary', flags: 'i' },
            { name: 'Names a secondary source', uses: 'secondary', flags: 'i' },
          ],
          hints: [
            'Begin with the question: “How did gold and salt shape the empire of Mali?”',
            'Then one sentence per panel: the trade, the rulers, the visitor’s account.',
            'End with the sources: at least one primary, such as Ibn Battuta’s account, and one secondary, such as an encyclopedia article.',
          ],
          solution: 'My question is: how did gold and salt shape the empire of Mali? Panel one will show the caravan trade across the Sahara, with a map. Panel two will show how Mali’s kings taxed that trade and grew rich. Panel three will show what a visitor saw, using Ibn Battuta’s account. For primary sources I will use a translation of Ibn Battuta and a map from the 1300s. For secondary sources I will use an encyclopedia article and a museum page. I will finish in four sittings and show it to my sister.',
          review: 'Look for a real question, three panels each with a clear job, and both kinds of source. Gently flag a question too wide for three panels, or a plan with no way to be checked.',
          after: 'That is your project card. Keep it where you will see it, because the next three lessons follow it.',
        },
      },
      { note: { prompt: 'Write your question again, and one reason you want to know the answer.', example: 'How did the plague change what workers could earn? I want to see how a crisis can shift power.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time you gather your sources and take notes on them, the way a researcher would.' },
    ],
    recap: [
      'A topic cannot be finished. A narrow research question can.',
      'The mini-exhibit is three panels, each with a caption, a label of about 60 words and a source.',
      'Plan for two primary and two secondary sources, and fit the work into four short sittings.',
      'If the plan is too big, cut the scope, never the checking.',
    ],
    words: [
      { term: 'research question', means: 'a narrow question that evidence can answer, as opposed to a broad topic' },
      { term: 'primary source', means: 'a record made at the time, such as a letter, law, coin or ledger' },
      { term: 'secondary source', means: 'a later account by someone who studied the primary sources' },
      { term: 'scope', means: 'how much a project tries to cover' },
      { term: 'panel', means: 'one page or slide of an exhibit, with a caption, a label and a source' },
    ],
    homework: {
      deed: 'Write your project card: question, three panels, four sources to find',
      how: '1. Choose one medieval topic that interests you and turn it into a question. 2. Write the question in one sentence. 3. Describe what each of the three panels will show. 4. List two primary and two secondary sources you will look for, and where. 5. Set dates for the next three sittings and name the person who will see it. Keep the card.',
      link: 'https://archive.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hist202-14',
    title: 'Your Project: Gather Sources and Take Notes',
    minutes: 14,
    goals: [
      'Find and record sources the way a researcher does',
      'Take a source note that keeps the quotation, the citation and the limits',
      'Paraphrase without copying',
    ],
    steps: [
      {
        say: 'This is the doing lesson. You have a question and a plan. Today you gather the sources and take notes on them so that nothing has to be found twice.',
        board: {
          title: 'HIST 202 · Lesson 14: Gather and take notes',
          lines: [
            'Find sources: library, archive, museum, sourcebook',
            'A source note for each one',
            'Citing: who, what, where, when',
            'Paraphrase, quote, and never copy without credit',
          ],
        },
      },
      {
        say: 'Start broad, then narrow. An encyclopedia article gives you names, dates and a list of further reading. That list is your map.',
        board: {
          title: 'Where to look, free',
          lines: [
            'An encyclopedia article, then its reading list',
            'The public library, and its online catalog',
            'The Internet Archive: old books, free',
            'The Medieval Sourcebook: translated primary sources',
            'Museum pages for real objects',
          ],
        },
      },
      { say: 'Then go to the sources themselves: translations of primary sources in a sourcebook, a book from the library, and a museum’s page on a real object.' },
      {
        say: 'Every source gets a note, made while you read, not afterward. Here is the shape of one.',
        board: {
          title: 'A source note',
          lines: [
            'Citation: author, title, publisher or site, date',
            'The link, and the date you looked at it',
            'Who, when, for whom, why (Lesson 6)',
            'One short quotation, with its page, in quotation marks',
            'What it cannot tell me; which panel it serves',
          ],
        },
      },
      { say: 'The citation is how a reader finds your source again. Keep to one style, such as Chicago or MLA, and copy the pattern from your library’s guide.' },
      { say: 'A free tool such as Zotero can store citations for you, but a plain table in a spreadsheet works.' },
      { say: 'What matters is that every note says where it came from.' },
      {
        check: {
          ask: 'Which should always be in a source note?',
          replies: [
            'Only the quotation you like',
            'The citation, the date you looked, and what the source cannot tell you',
            'Just the web address',
          ],
          right: 1,
          why: 'Without a full citation you cannot find the source again, and without its limits you may lean on it too hard. A bare web address can vanish.',
        },
      },
      { say: 'Now the line you must never cross. Plagiarism is using someone’s words or ideas as your own.' },
      { say: 'It is not only copying. Close paraphrase with no credit counts too.' },
      {
        say: 'Three safe ways to use a source: quote it exactly with a citation, paraphrase it in your own words with a citation, or leave it out.',
        board: {
          title: 'Using a source honestly',
          lines: [
            'Quote: exact words, in quotation marks, with a citation',
            'Paraphrase: your own words and sentence, still cited',
            'A paraphrase is not the same sentence with synonyms',
            'Keep quotations short and rare',
          ],
        },
      },
      {
        lab: {
          title: 'Taking notes on a source',
          at: 1,
          intro: 'Come to the source cases. The plague account lies open. Take your notes the way a researcher would, step by step.',
          steps: [
            {
              do: 'Read the plague account card',
              see: 'It tells of a city in 1348: swellings, dark spots, and neighbors who avoided each other. The card names the author and the year he wrote it.',
            },
            {
              do: 'Choose what to quote',
              ask: 'Which note is best for your file?',
              replies: [
                'A long paragraph copied word for word, with no mark',
                'One short quotation in quotation marks, with the page and the author',
                'Only “it was bad”',
              ],
              right: 1,
              why: 'A short exact quotation, marked and attributed, keeps the writer’s voice and your honesty. A long copy with no marks is plagiarism, and “it was bad” has no evidence.',
            },
            {
              do: 'Write the limits',
              ask: 'What must your note say this account cannot tell you?',
              replies: [
                'What happened in every town in Europe',
                'Nothing: it tells everything',
                'Who his neighbors were',
              ],
              right: 0,
              why: 'A witness in one city shows only what he saw there. Writing the limit in your note stops you from claiming more later.',
            },
            {
              do: 'Tag it for a panel',
              see: 'You write “Panel 2: how fear changed life” at the bottom of the note. Now when you draft, you will know exactly where to look.',
            },
          ],
          record: 'In your own words: what are the three parts of a good note on a source?',
          after: 'Good. A note you can trust in a month is worth more than ten you cannot read.',
        },
      },
      {
        check: {
          ask: 'Original: “The Mongols kept the long trade routes open.” Which is a fair paraphrase, still needing a citation?',
          replies: [
            'The Mongols kept the long trade routes open.',
            'Under Mongol rule, merchants could travel the great routes in safety.',
            'The Mongols kept the long trade roads open.',
          ],
          right: 1,
          why: 'It restates the idea in new words and a new sentence shape. The others only change a word or nothing, so they are still the writer’s sentence.',
        },
      },
      { say: 'Practice paraphrasing. You will see one sentence of a scholar’s. Put it in your own words so that someone could not match it to the original.' },
      {
        code: {
          title: 'Paraphrase without copying',
          kind: 'write',
          prompt: 'Original: “Plague spread along trade routes, carried by fleas on rats and travelers, and reached Sicily by ship in late 1347.” Write one or two sentences saying the same thing in your own words, with no copied phrases.',
          starter: 'Plague spread along trade routes, carried by fleas on rats and travelers.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'Keeps the date 1347', uses: '1347' },
            { name: 'Keeps the ship or the sea', uses: 'ship|boat|sea|port|vessel', flags: 'i' },
            { name: 'Keeps the disease', uses: 'plague|disease|illness|black death', flags: 'i' },
            { name: 'Does not copy “trade routes”', lacks: 'trade routes', flags: 'i' },
            { name: 'Does not copy “carried by fleas”', lacks: 'carried by fleas', flags: 'i' },
          ],
          hints: [
            'Keep the facts: the disease, the ships, the year, Sicily.',
            'Change the wording: say “roads of commerce” or “merchant routes,” and say who carried it differently.',
            'Start your sentence with the year: “In late 1347 …”',
          ],
          solution: 'In late 1347 the disease reached Sicily on ships, after traveling from Asia along the roads merchants used, with infected fleas hitching rides on rats and people.',
          review: 'Check that the facts survive (disease, ship, Sicily, late 1347) and the wording and structure are the student’s own. If a stretch of words matches the original, say which phrase to change, and say it would still need a citation.',
          after: 'The facts stayed, the words changed. You would still cite the scholar.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is changing a few words in a sentence not a real paraphrase?',
          look: ['own words', 'copy', 'structure', 'cite', 'credit'],
          model: 'A real paraphrase restates the idea in your own words and sentence shape, after you have understood it. Swapping a few words keeps the original’s structure, so it is still the writer’s sentence, and it still needs a citation.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your homework is the heart of the project: gather four sources and write a note on each. Next time we check the draft the way a fact-checker would.' },
    ],
    recap: [
      'Start with an encyclopedia article, then follow its reading list to better sources.',
      'A source note holds the citation, the date you looked, the four questions, a short quotation and the limits.',
      'Quote exactly with quotation marks, or paraphrase in your own words, and cite both.',
      'Swapping a few words is not a paraphrase.',
    ],
    words: [
      { term: 'citation', means: 'the details that let a reader find your source again' },
      { term: 'quotation', means: 'a source’s exact words, in quotation marks and with a citation' },
      { term: 'paraphrase', means: 'a source’s idea put into your own words and sentence' },
      { term: 'plagiarism', means: 'using someone’s words or ideas as your own' },
      { term: 'sourcebook', means: 'a collection of translated primary sources' },
    ],
    homework: {
      deed: 'Gather four sources for your project and write a note on each',
      how: '1. Read one encyclopedia article on your topic and copy its reading list. 2. Find at least two primary sources and two secondary sources, using the library, the Internet Archive or a sourcebook. 3. For each, write a note: citation, date you looked, who/when/for whom/why, one short quotation with its page, and what it cannot tell you. 4. Mark which panel each serves. Keep the notes in one file.',
      link: 'https://sourcebooks.fordham.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hist202-15',
    title: 'Your Project: Check and Improve It',
    minutes: 13,
    goals: [
      'Fact-check every claim in your own draft against your sources',
      'Cut and soften overclaims and keep each label within its limit',
      'Use a reader’s reaction to improve a draft',
    ],
    steps: [
      {
        say: 'You have a draft. Today you become its first fact-checker, its editor and its test reader. This is where good projects stand out.',
        board: {
          title: 'HIST 202 · Lesson 15: Check and improve',
          lines: [
            'Fact-check your own claims, line by line',
            'Cut, soften and shorten',
            'Test it on one real reader',
            'Fix what the reader stumbled on',
          ],
        },
      },
      { say: 'Start with the routine from Lesson 11. List every claim in your three panels, each as one plain sentence. Then give each one a source and a rating.' },
      {
        say: 'A table does this well. Four columns are enough, and each claim takes about a minute to fill in.',
        board: {
          title: 'The claim table',
          lines: [
            'Claim: one plain sentence',
            'Source: author, title, page or link',
            'Rating: confirmed, probable or uncertain',
            'Fix: keep, soften or cut',
          ],
        },
      },
      { say: 'A claim with no source is not a fact yet. Either find one, soften the claim with “probably” or “may,” or cut it.' },
      { say: 'Do not keep a sentence only because it sounds good.' },
      { say: 'Run your other checks: dates and anachronisms (Lesson 5), then numbers (Lesson 8). Is the base of every percent the old number?' },
      {
        check: {
          ask: 'Your label says “this coin proves traders trusted Byzantium.” What is the best fix?',
          replies: [
            'Keep it: coins prove everything',
            'Soften it: “coins like this suggest that traders trusted the Byzantine gold coin”',
            'Delete the whole label',
          ],
          right: 1,
          why: 'One coin cannot prove what many traders thought. “Suggest” and “coins like this” keep the claim honest and still interesting.',
        },
      },
      {
        say: 'Watch for loaded words. They tell the reader what to feel instead of what is known.',
        board: {
          title: 'Loaded words to cut',
          lines: [
            'amazing, incredible, unbelievable',
            'greatest, best, worst',
            'primitive, backward, savage',
            'obviously, clearly, everyone knows',
          ],
        },
      },
      {
        say: 'Next, length. A label that runs 112 words when the limit is 75 has too many ideas. Cut what the visitor can see for themselves.',
        board: {
          title: 'Cutting a label',
          lines: [
            'One main idea per label',
            'Delete anything the object already shows',
            'Cut weak openers: “It is important to note…”',
            'Read it aloud: where do you run out of breath?',
          ],
        },
      },
      {
        solve: {
          title: 'How much to cut',
          prompt: 'A first-draft label has 112 words, and the limit is 75. By what percent must you cut it? Round to the nearest whole percent.',
          answer: 33,
          tolerance: 0.6,
          unit: '%',
          accept: ['33%', '33.0', '33.04'],
          hints: [
            'The cut is 112 − 75 words.',
            'Divide that cut by the OLD length, 112, then multiply by 100.',
          ],
          solution: '112 − 75 = 37 words to cut. 37 ÷ 112 = 0.330. Times 100 is about 33%. Dividing by 75 would give 49%, the usual slip.',
          after: 'About a third gone. That feels like a lot, and it nearly always makes the label better.',
        },
      },
      { say: 'Now the best test: a reader. Give one real person a panel for sixty seconds, say nothing, then ask one question: what was the main thing you learned?' },
      { say: 'If they name your main idea, it works. If they name something else, or nothing, your label failed.' },
      { say: 'Never defend it. Write down what they said and fix the label.' },
      {
        check: {
          ask: 'Your reader says, “I liked it, but I am not sure what the point was.” What should you do?',
          replies: [
            'Explain what you meant, and leave the label alone',
            'Find the single main idea and make the label open with it',
            'Add more facts so it feels weightier',
          ],
          right: 1,
          why: 'A label is judged by what the reader takes away. Praise without a point means the main idea was buried. Move it to the front and cut what competes with it.',
        },
      },
      {
        code: {
          title: 'Fix the overclaiming label',
          kind: 'write',
          prompt: 'Rewrite this label in 30 to 80 words, in two to six sentences: “This amazing dinar was definitely used by a rich merchant named Ali on the Silk Road, and it proves Baghdad was the greatest city ever.” Remove every claim you cannot support and use a hedge word.',
          starter: 'This amazing dinar was definitely used by a rich merchant named Ali, and it proves Baghdad was the greatest city ever.',
          tests: [
            { name: 'Two to six sentences', sentences: [2, 6] },
            { name: '30 to 80 words', words: [30, 80] },
            { name: 'Removes the loaded and overconfident words', lacks: 'amazing|definitely|proves|greatest|obviously', flags: 'i' },
            { name: 'Drops the invented merchant', lacks: '\\bAli\\b' },
            { name: 'Uses a hedge word', uses: 'probably|likely|may |might|suggest', flags: 'i' },
            { name: 'Keeps the coin: dinar', uses: 'dinar', flags: 'i' },
            { name: 'Keeps Baghdad', uses: 'Baghdad' },
          ],
          hints: [
            'Delete “amazing,” “definitely,” “proves” and “greatest.”',
            'Remove the merchant: nobody knows who used this coin. Say “coins like this.”',
            'Turn the claim into something you can support: Baghdad was a large, rich city, and its gold coins probably circulated widely.',
          ],
          solution: 'This gold dinar was probably struck in Baghdad, then one of the largest and richest cities in the world. It has no face, only lines of Arabic. Coins like this probably passed through the hands of merchants far from the city, and they suggest how widely Baghdad’s money was trusted. What can the writing on the coin tell you?',
          review: 'Check that every unsupported claim is gone (the invented merchant, “greatest ever,” the certainty), that a hedge is used honestly and that something interesting remains. Praise a label that ends with a reason to look closer.',
          after: 'Smaller, truer and more interesting. That is almost always what revision does.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why let a reader tell you what your label says, instead of explaining it to them?',
          look: ['reader', 'label', 'main idea', 'fix', 'stumble'],
          model: 'The label must work without you standing next to it. If you explain it, you hide the problem. If you stay quiet and listen, you find out what a visitor will actually take away, and where the label lost them.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next lesson is the last. You finish the exhibit, present it to a real person, and learn how to describe it on a résumé.' },
    ],
    recap: [
      'List every claim in a table with its source and a rating, then keep, soften or cut each one.',
      'Remove loaded words and claims you cannot support, and shorten each label to its limit.',
      'Percent cut = words cut ÷ OLD word count × 100.',
      'Test it on one real reader in silence, and fix what they stumbled on instead of defending it.',
    ],
    words: [
      { term: 'claim table', means: 'a list of every claim with its source, rating and what to do about it' },
      { term: 'overclaim', means: 'saying more than the evidence supports' },
      { term: 'loaded word', means: 'a word that tells the reader what to feel instead of what is known' },
      { term: 'test reader', means: 'a real person who reads a draft and tells you what they took from it' },
      { term: 'revision', means: 'changing a draft to make it clearer, truer and shorter' },
    ],
    homework: {
      deed: 'Fact-check your own draft with a claim table and one test reader',
      how: '1. Draft your three panels if you have not. 2. Make a table of every claim with its source and a rating, then fix, soften or cut each weak one. 3. Cut each label to 75 words or fewer. 4. Hand one panel to a real person for sixty seconds, ask what the main thing they learned was, and note the answer. 5. Revise once from what they said. Keep the table and the notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hist202-16',
    title: 'Your Project: Finish and Show It',
    minutes: 13,
    goals: [
      'Assemble and present a finished mini-exhibit',
      'Describe the project on a résumé or in an interview',
      'Choose what to learn or do next in history',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today you finish the exhibit, show it to a real person, and learn to describe it so an employer would respect it.',
        board: {
          title: 'HIST 202 · Lesson 16: Finish and show it',
          lines: [
            'Assemble: three panels in one file',
            'Present to a real person in about two minutes',
            'Name it on a résumé and in an interview',
            'What to learn or do next',
          ],
        },
      },
      { say: 'Assembling first. Put the three panels in one file: a three-slide deck or a three-page document.' },
      { say: 'A free tool such as Google Slides or LibreOffice is fine.' },
      { say: 'Add a title page or title line with your question, and a last line of credits and sources. Then save it as a PDF so it opens the same everywhere.' },
      {
        say: 'Check it once more as a stranger would. This list takes five minutes and catches the embarrassing things.',
        board: {
          title: 'Before you show it',
          lines: [
            'Your question is on the first line',
            'Each label is within its word limit',
            'Every claim has a source in your table',
            'Images and quotations are credited',
            'Spelling checked; the PDF opens cleanly',
          ],
        },
      },
      { say: 'Now present it. Two minutes is plenty. Do not read the panels.' },
      { say: 'Say the question, then one thing each panel shows, then what you would still like to know.' },
      {
        solve: {
          title: 'Will the talk fit?',
          prompt: 'Your talk has a 15-second opening, 25 seconds for each of 3 panels, and a 15-second closing. You want it under 2 minutes (120 seconds). How many seconds are left over?',
          answer: 15,
          unit: 'seconds',
          hints: [
            'Three panels at 25 seconds each is 75 seconds.',
            'Add 15 + 75 + 15, then subtract from 120.',
          ],
          solution: '3 × 25 = 75. Then 15 + 75 + 15 = 105 seconds. 120 − 105 = 15 seconds to spare, which covers a slow breath or a pause for a question.',
          after: 'Good. Always leave a little air. A talk that finishes early is a good talk.',
        },
      },
      { say: 'Expect questions. If you do not know, say so: “I did not find that. Here is where I would look.” That answer earns more trust than a guess.' },
      {
        check: {
          ask: 'A listener asks something your sources do not cover. What is the best answer?',
          replies: [
            'Make a confident guess so you look prepared',
            '“I did not find that. Here is where I would look next.”',
            'Say it does not matter',
          ],
          right: 1,
          why: 'Saying where your knowledge stops is what researchers do, and listeners trust it. A confident guess that turns out wrong costs you the rest of the talk.',
        },
      },
      { say: 'Now, naming it. On a résumé, one project becomes one or two lines. Start with a strong verb, say what you made, and give a number or a method.' },
      {
        say: 'An employer reads for what you can do. Researching, evaluating sources, writing for the public and presenting are skills in many jobs.',
        board: {
          title: 'A résumé line for a project',
          lines: [
            'Start with a verb: Researched, Wrote, Designed',
            'Say what you made: a three-panel exhibit on Mali',
            'Add a number or a method: 4 sources, claims checked',
            'Add the result, if true: presented to a listener',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Did a history project',
            'Researched and wrote a three-panel Mali exhibit from four sources, fact-checked',
            'Loved reading about history',
          ],
          right: 1,
          why: 'It opens with an action verb, names the work, and gives numbers and a method an employer can picture. The others say nothing a reader can check.',
        },
      },
      {
        code: {
          title: 'Two résumé lines',
          kind: 'write',
          prompt: 'Write two or three résumé bullets for your project. Start each line with a hyphen and an action verb such as Researched, Wrote, Designed or Presented, and put a number in at least one.',
          starter: 'I did a project.',
          tests: [
            { name: 'Two or three bullet lines', count: '(^|\\n)\\s*-\\s', min: 2, max: 3 },
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'Uses an action verb', uses: 'Researched|Wrote|Designed|Presented|Created|Built|Analyzed', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions sources or checking', uses: 'source|fact|check|verified', flags: 'i' },
          ],
          hints: [
            'Start each line with “- ” and a verb in the past tense.',
            'Add what you made and how many: three panels, four sources.',
            'One line can be about the research, the other about presenting it.',
          ],
          solution: '- Researched and wrote a three-panel mini-exhibit on the gold and salt trade of medieval Mali, using two primary and two secondary sources.\n- Fact-checked every claim against two sources and cut a 112-word draft label to 70 words.\n- Presented the exhibit to a group of six and answered questions.',
          review: 'Check each line opens with an action verb, says something specific, and contains a number or a method. Flag vague lines such as “learned about history” and any claim the student could not back up if an interviewer asked.',
          after: 'Those lines are honest, specific and checkable. An interviewer can ask about any of them.',
        },
      },
      { say: 'In an interview you may be asked, “Tell me about a project.” Answer in about sixty seconds: what it was, what you did, and one thing you would change.' },
      {
        say: 'Where next? History opens doors: archives, museums, libraries, teaching, journalism, law, and any job that needs clear writing and evidence.',
        board: {
          title: 'What to do next',
          lines: [
            'Take HIST 301, Historical Methods',
            'Volunteer at a historical society or museum',
            'Visit a local archive; ask what it needs',
            'Keep the exhibit in a portfolio folder',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what skill from this class would help in a job that has nothing to do with history?',
          look: ['evidence', 'source', 'check', 'writing', 'claim'],
          model: 'Checking where a claim comes from and whether it is supported helps in any job that handles information. So does writing a short, plain summary and saying what you do not know.',
        },
      },
      { pause: 'Any questions? About the project, the class, or where to go next? Ask me anything — hold V to talk, or type it.' },
      { say: 'You started this class learning what came after Rome. You finish it able to test a claim about the past. That is the better thing to have. Well done.' },
    ],
    recap: [
      'Put three panels in one file, check it as a stranger would, and save it as a PDF.',
      'Present in about two minutes: the question, one thing per panel, and what you still want to know.',
      'On a résumé, one project is one or two lines: a verb, what you made, and a number or a method.',
      'Say “I did not find that” when your sources run out, and keep going: HIST 301, volunteering, a local archive.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of finished work you can show to others' },
      { term: 'résumé bullet', means: 'one short line that names what you did and what it showed' },
      { term: 'action verb', means: 'a strong past-tense verb like researched, wrote or presented' },
      { term: 'credits', means: 'the list of sources, images and people behind a piece of work' },
      { term: 'archive', means: 'a place that keeps and describes original records for researchers' },
    ],
    homework: {
      deed: 'Finish your exhibit, show it to one person, and write two résumé lines',
      how: '1. Put your three panels into one file with your question on the first line and credits at the end. 2. Work through the “Before you show it” list. 3. Save it as a PDF. 4. Present it in about two minutes to one real person and write down one question they asked. 5. Write two résumé bullets for the project, starting with action verbs. Keep the PDF in a portfolio folder.',
      link: 'https://www.archives.gov/',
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
  {
    ask: 'The Magna Carta was sealed in 1215. Which century is that?',
    replies: ['The 12th', 'The 13th', 'The 14th', 'The 15th'],
    right: 1,
    why: 'Drop the last two digits (12) and add one: the 13th century. Only years ending in 00 are the last year of their century.',
  },
  {
    ask: 'A coin is dated 200 AH. A student says that means the year 200 CE. What is wrong with that?',
    replies: [
      'Nothing: AH and CE are the same count',
      'AH dates count backward from 622',
      'Coins never carry dates',
      'The Islamic count starts in 622 CE and its years are shorter, so 200 AH is around 815 CE',
    ],
    right: 3,
    why: 'Year 1 AH is 622 CE, and the lunar Hijri year is about 11 days shorter than the solar year, so the two counts drift apart. Use a converter for exact dates.',
  },
  {
    ask: 'A monk’s chronicle praises the king who gave his abbey land. What is the best next step for a historian?',
    replies: [
      'Look for another source from someone without that stake in the king',
      'Throw the chronicle away',
      'Trust it fully, because monks were honest',
      'Trust it only if it was written long after',
    ],
    right: 0,
    why: 'The monk had a reason to flatter. That does not make the chronicle useless, but it should be tested against a source made by someone with a different stake.',
  },
  {
    ask: 'A writer compares Baghdad’s grandest palace with a poor Frankish farm and calls Europe backward. Which trap is this?',
    replies: [
      'Using a date range',
      'Asking the same questions of both',
      'Setting one society’s best against another’s worst',
      'Naming a city',
    ],
    right: 2,
    why: 'A fair comparison sets like against like, such as a capital against a capital. Best against worst decides the answer before the comparison begins.',
  },
  {
    ask: 'A practice town had 500 people. After plague it has 400. What percent were lost?',
    replies: ['10%', '20%', '25%', '100%'],
    right: 1,
    why: 'The loss is 100. Divide by the OLD number, 500, to get 0.20, or 20%. Dividing by the new number would give 25%.',
  },
  {
    ask: 'An archive intern finds letters tied in bundles by year. Why should the bundles stay as they came?',
    replies: [
      'It saves time',
      'The string is valuable',
      'Archivists never touch paper',
      'The family’s own order is evidence of how the papers were used',
    ],
    right: 3,
    why: 'Original order shows how the creator kept and used the papers. A finding aid can make them searchable by topic without moving a single sheet.',
  },
  {
    ask: 'The exact mint of a museum’s dinar is unclear. Which wording is best for the label?',
    replies: [
      'This dinar was struck in Cairo.',
      'The merchant Ali spent this dinar in Cairo.',
      'This dinar was probably struck in Baghdad.',
      'Nobody can say anything about this coin.',
    ],
    right: 2,
    why: 'A hedge such as “probably” is honest about what is known and still gives the visitor something. The other lines claim more than the evidence supports, or nothing at all.',
  },
  {
    ask: 'A podcast says people in the Middle Ages died around thirty. What is the best rating?',
    replies: [
      'Misleading: child deaths pulled the average down, and adults often lived much longer',
      'True: nobody lived past thirty',
      'False: nobody died young',
      'Unclear: no one has ever studied it',
    ],
    right: 0,
    why: 'Thirty is an average life expectancy at birth. Many babies and children died, which lowers the average, while adults who survived childhood often lived into their fifties or sixties.',
  },
  {
    ask: 'A directory lists a family at an address in 1936 and 1941 but not in 1938. What should a local history report say?',
    replies: [
      'They moved out and back in 1938',
      'They are not listed in 1938, and the reason is unknown',
      'They died in 1938',
      'The directory is useless',
    ],
    right: 1,
    why: 'The gap is a fact, but its cause is not. The report states what the record shows and marks the cause uncertain, so the reader knows what to check.',
  },
  {
    ask: 'Which of these would make the best research question for a three-panel mini-exhibit?',
    replies: [
      'The Middle Ages',
      'Medieval Africa and Asia',
      'How did the plague change what workers could earn in England?',
      'Everything about the Mongols',
    ],
    right: 2,
    why: 'It asks how, names a place and a cause, and can be answered with evidence in a few panels. The others are topics you could study for years and never finish.',
  },
];

// HIST 102 — World History II. Professor Amara Ejiofor, the Map Room (the
// Atheneum). The world since about 1500: oceans, silver, the Columbian
// exchange and the Atlantic slave trade; the Atlantic revolutions and the
// Industrial Revolution, with the empires they fed; the two world wars,
// decolonization and the Cold War; and the connected world from 1989 to
// today — ending with how to tie a modern headline to the past. Its stations:
// 0 the demonstration table (Dara's dominoes), 1 the great globe, 2 the
// timeline wall. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hist102-1',
    title: 'Oceans, empires and the first global trade',
    minutes: 14,
    goals: [
      'Explain how ocean voyages tied the continents into one trading system',
      'Describe the Columbian exchange and what it changed in the Americas and elsewhere',
      'Describe the Atlantic slave trade and why it grew',
    ],
    steps: [
      {
        say: 'Welcome back to the Map Room. In History I the continents met. Now they trade, and the trade changes what people eat, own and are.',
        board: {
          title: 'HIST 102 · Lesson 1: Oceans and the first global trade',
          lines: [
            'Ships link every continent, c. 1500–1750',
            'The Columbian exchange: plants, animals, diseases',
            'Silver ties the Americas, Europe and China together',
            'Enslaved Africans: the human cost of the new economy',
          ],
        },
      },
      {
        say: 'Portugal came first. Da Gama reached India in 1498, and within a generation Portuguese ships had taken fortified ports along the whole route.',
        board: {
          title: 'Ports and voyages',
          lines: [
            '1498: da Gama reaches Calicut, India',
            '1510: Portugal takes Goa. 1511: Malacca',
            '1519–1522: the Magellan expedition sails around the world',
            '1565–1571: Spain founds Manila in the Philippines',
          ],
        },
      },
      { say: 'Magellan was killed in the Philippines in 1521. One ship of his fleet made it home in 1522: the first voyage all the way around the world.' },
      { say: 'For a long time Europeans in Asia mostly stayed on the coast as traders. Big inland states like the Mughals and Ming China stayed strong.' },
      {
        say: 'Now the biggest change. After 1492, plants, animals and diseases crossed the Atlantic in both directions. Historians call it the Columbian exchange.',
        board: {
          title: 'The Columbian exchange',
          lines: [
            'To the Americas: wheat, sugar cane, horses, cattle, pigs',
            'To the Americas: smallpox, measles',
            'To the Old World: maize, potatoes, tomatoes, beans, cacao',
            'To the Old World: tobacco, peppers',
          ],
        },
      },
      { say: 'Potatoes and maize grew in poor soil and fed more people, in Europe, Africa and China alike. Tomatoes reached Italy only after 1492.' },
      {
        check: {
          ask: 'A cookbook from Italy in 1400 lists its recipes. Which dish could NOT be in it?',
          replies: ['Bread made from wheat', 'Pasta with olive oil', 'Cheese', 'A sauce made of tomatoes'],
          right: 3,
          why: 'Tomatoes are from the Americas and reached Europe only after 1492. Wheat, olive oil and cheese were all in Italy long before.',
        },
      },
      { say: 'The darkest exchange was disease. Smallpox and measles struck people with no immunity. Estimates vary, but many regions lost most of their people.' },
      {
        say: 'Silver tied it together. In 1545 Spain found a mountain of it at Potosí, in the Andes. Mexico’s mines followed. Millions of ounces flowed out.',
        board: {
          title: 'Silver, the first world money',
          lines: [
            'Potosí (Bolivia), 1545; Mexican mines soon after',
            'Fleets carry silver to Seville, Spain',
            'Manila galleons carry it from Acapulco to Manila (1565 on)',
            'China wants silver for taxes and sells silk and porcelain',
          ],
        },
      },
      { say: 'Much of that silver was dug by forced Indigenous labor, and it ended up in Chinese markets. One trade system now touched every inhabited continent.' },
      {
        check: {
          ask: 'Why did so much of Spain’s American silver end up in China?',
          replies: ['Spain gave it away to China as a gift', 'China had no silver and wanted it as money, and sold silk and porcelain in exchange', 'China used silver only to make cannon'],
          right: 1,
          why: 'Ming China taxed in silver and had a huge demand for it. Silk and porcelain flowed out, silver flowed in, and Manila became the middleman.',
        },
      },
      {
        say: 'To fund voyages, merchants formed companies. The Dutch East India Company, founded in 1602, sold shares to the public. It was an early stock company.',
        board: {
          title: 'Companies and mercantilism',
          lines: [
            'English East India Company, 1600; Dutch (VOC), 1602',
            'Shares sold to investors; profits shared',
            'Mercantilism: sell more than you buy, hold colonies',
            'Colonies supply raw goods; the home country sells goods back',
          ],
        },
      },
      { say: 'Europeans also set up plantations in Brazil and the Caribbean to grow sugar. Sugar was hard, deadly work, and the owners wanted a huge labor force.' },
      {
        say: 'They turned to the Atlantic slave trade. Slavery existed in many societies. What was new was the scale, and a system built on race, run as a business.',
        board: {
          title: 'The Atlantic slave trade, 1501–1866',
          lines: [
            'About 12.5 million Africans put aboard ships',
            'About 10.7 million landed alive (Slave Voyages database)',
            'Most went to Brazil and the Caribbean',
            'Sugar, tobacco and cotton grown by the enslaved',
          ],
        },
      },
      { say: 'Some African states grew strong by selling captives; other places were torn apart. And the enslaved resisted: ship revolts, escapes, runaway towns.' },
      {
        lab: {
          title: 'The great globe: following the silver',
          at: 1,
          intro: 'Come to the great globe. We are going to follow Spanish silver from a mountain in the Andes around the world.',
          steps: [
            {
              do: 'Find Potosí in the Andes',
              see: 'Potosí is in Bolivia, more than 4,000 meters up, among the highest cities on Earth. Its Cerro Rico, the Rich Mountain, was mined for centuries.',
            },
            {
              do: 'Trace the silver to Spain',
              see: 'Mule trains to the Pacific, ships to Panama, mules across the isthmus, then the treasure fleet across the Atlantic to Seville. Four stages, thousands of miles.',
            },
            {
              do: 'Ask why the fleets sailed in convoy',
              ask: 'Why did Spain’s treasure ships sail together under guard?',
              replies: ['To protect the silver from pirates and rival navies', 'Because the ships were too small to sail alone', 'To save on wood'],
              right: 0,
              why: 'A shipload of silver was a target for pirates and privateers from rival kingdoms. Convoys and warships made it far harder to attack.',
            },
            {
              do: 'Trace Acapulco to Manila',
              ask: 'The Manila galleons carried silver west from Acapulco. Which ocean did they cross?',
              replies: ['The Atlantic', 'The Pacific', 'The Indian'],
              right: 1,
              why: 'Acapulco is on Mexico’s Pacific coast and Manila is across the Pacific. The galleons made that crossing from 1565 for about 250 years.',
            },
            {
              do: 'Link Manila to China',
              see: 'Chinese merchants sailed to Manila with silk and porcelain and sailed home with silver. The same coins that began in a Bolivian mountain ended in Chinese markets.',
            },
          ],
          record: 'In your own words: how did a mountain in Bolivia end up shaping markets in China?',
          after: 'That is a global economy. Everything was connected by ships, silver and the people who worked for them.',
        },
      },
      {
        solve: {
          title: 'The Atlantic crossing, in numbers',
          prompt: 'According to the Slave Voyages database, about 12.5 million Africans were put aboard slave ships and about 10.7 million landed alive. How many millions did not survive the crossing?',
          answer: 1.8,
          tolerance: 0.05,
          unit: 'million people',
          hints: [
            'Subtract the number who landed alive from the number put aboard.',
            '12.5 − 10.7 = ?',
          ],
          solution: '12.5 million embarked − 10.7 million landed = 1.8 million died on the crossing, about one in seven. Behind each number is a person.',
          after: 'Historians count the lost because the people themselves were never counted. Remember it as a story of individuals.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did silver link the Americas, Europe and China into one economy?',
          look: ['silver', 'Potosí', 'Manila', 'China', 'Spain'],
          model: 'Spain mined huge amounts of silver in the Andes and Mexico and shipped it to Seville and across the Pacific to Manila. China wanted silver for money and taxes, so Chinese merchants sold silk and porcelain for it. One mountain’s silver moved through three continents.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, ideas and machines: how revolutions broke old rulers and how a new kind of work changed the world.' },
    ],
    recap: [
      'Ships tied every continent together. Portugal and Spain led, and Asia’s big states stayed strong.',
      'The Columbian exchange moved crops, animals and diseases. Disease devastated the Americas.',
      'Silver from Potosí and Mexico flowed to Europe and, via Manila, to China.',
      'Plantations created the Atlantic slave trade: about 12.5 million put on ships, 10.7 million landed.',
    ],
    words: [
      { term: 'Columbian exchange', means: 'the movement of plants, animals and diseases between the Americas and the Old World after 1492' },
      { term: 'immunity', means: 'the body’s resistance to a disease it has met before' },
      { term: 'galleon', means: 'a large sailing ship used to carry silver and trade goods' },
      { term: 'mercantilism', means: 'the idea that a country grows rich by selling more than it buys and holding colonies' },
      { term: 'plantation', means: 'a large farm that grows one cash crop, such as sugar, with a big labor force' },
      { term: 'Middle Passage', means: 'the sea crossing that carried enslaved Africans to the Americas' },
    ],
    homework: {
      deed: 'Trace your pantry back to the Columbian exchange',
      how: 'Open your kitchen. List ten foods you eat. For each, check (a library, an encyclopedia or a search) whether it came from the Americas, the Old World, or both. Note any that surprised you, like tomatoes, chili peppers, potatoes, corn, chocolate and vanilla. Write two sentences on how your meals would look without the exchange.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hist102-2',
    title: 'Revolutions and the age of industry',
    minutes: 14,
    goals: [
      'Explain the ideas and pressures behind the Atlantic revolutions',
      'Explain why industry began in Britain and how it changed daily life',
      'Describe how industry and empire fed each other',
    ],
    steps: [
      {
        say: 'Two great shifts, almost together. People began to ask by what right kings rule. And a new way of making things changed how everyone lived.',
        board: {
          title: 'HIST 102 · Lesson 2: Revolutions and industry',
          lines: [
            'Ideas: rights, consent, who rules',
            'Atlantic revolutions: 1776 to the 1820s',
            'The Industrial Revolution: coal, steam, factories',
            'Industry and empire feed each other',
          ],
        },
      },
      {
        say: 'First the ideas. In the 1700s, thinkers of the Enlightenment argued that people have natural rights, and that rulers need the people’s consent.',
        board: {
          title: 'Enlightenment ideas',
          lines: [
            'John Locke: life, liberty and property; consent to be governed',
            'Montesquieu: split the government’s powers',
            'Mary Wollstonecraft, 1792: rights for women',
            'Reason and evidence over custom and a ruler’s say-so',
          ],
        },
      },
      { say: 'Ideas alone do not make revolutions. Add war debts and new taxes, a rising middle class that wants a voice, and rulers who will not share power.' },
      {
        say: 'Here are the revolutions in order. Each copied and borrowed from the last.',
        board: {
          title: 'The Atlantic revolutions',
          lines: [
            '1776: American colonies declare independence from Britain',
            '1789: the French Revolution; the Rights of Man',
            '1791–1804: Haiti, the enslaved overthrow French rule',
            '1810s–1820s: Latin America breaks from Spain and Portugal',
          ],
        },
      },
      { say: 'Haiti was France’s richest colony, run on slave labor. Led first by Toussaint Louverture, the enslaved won. Independence came on January 1, 1804.' },
      {
        check: {
          ask: 'A colony is taxed by a distant government in which its people have no vote. Which Enlightenment idea does that offend?',
          replies: ['Reason beats custom', 'Trade should be free of all taxes', 'Kings must be wise', 'Governments need the consent of the governed'],
          right: 3,
          why: 'If people have no vote or voice in the government that taxes them, they have not consented. That idea fueled the American and other revolutions.',
        },
      },
      { say: 'Now the machines. Starting in Britain around 1760, work moved from homes and workshops to factories, powered first by water and then by steam.' },
      {
        say: 'Why Britain first? A handful of things came together there, and a historian looks for the whole pile, not one cause.',
        board: {
          title: 'Why Britain first?',
          lines: [
            'Coal and iron ore close together, near ports',
            'Capital to invest, and a government that protected property',
            'Colonies: cotton, sugar, and markets for cloth',
            'Inventors, patents and a skilled workforce',
          ],
        },
      },
      { say: 'Cotton spinning led: the spinning jenny, the water frame, the power loom. James Watt’s improved steam engine, patented in 1769, soon drove them.' },
      { say: 'By the 1830s most of Britain’s cotton came from American plantations worked by enslaved people. Manchester’s mills and those fields were one economy.' },
      {
        check: {
          ask: 'Why did Britain’s factories burn so much coal?',
          replies: ['Coal is what cloth is made of', 'Coal makes workers faster', 'Coal fires the steam engines that drive the machines', 'Coal is cheap to eat'],
          right: 2,
          why: 'Steam engines boil water with coal, and the steam pushes pistons that turn machines. With steam, a factory did not need to sit beside a river.',
        },
      },
      {
        say: 'Steam also moved things. Railways and steamships shrank distances, and the telegraph moved news in seconds.',
        board: {
          title: 'Faster, farther',
          lines: [
            '1825: Stockton & Darlington Railway; 1830: Liverpool–Manchester',
            'Steamships cross oceans on schedule',
            'The telegraph: 1844, Washington to Baltimore',
            'Cities swell as farm families move to factory towns',
          ],
        },
      },
      { say: 'Life changed fast. Wages replaced farm work. Hours were long, children worked in mills. Britain’s 1833 Factory Act limited children’s hours.' },
      { say: 'Workers formed unions. Marx and Engels, in the Communist Manifesto of 1848, argued the system was unfair and workers should own what they make.' },
      { say: 'Industry spread to Belgium, the United States, Germany and, after the Meiji changes of 1868, Japan, which became an industrial power in a few decades.' },
      {
        say: 'With machines, steamships and rifles, industrial states built empires. Britain ruled India directly after 1858. Europeans divided Africa in the 1880s.',
        board: {
          title: 'The age of empire',
          lines: [
            'Opium Wars, 1839–42 and 1856–60: China forced to open ports',
            'India: Crown rule after the rebellion of 1857',
            'Berlin Conference, 1884–85: powers set rules for dividing Africa',
            'By 1914 only Ethiopia and Liberia were largely independent',
          ],
        },
      },
      {
        lab: {
          title: 'The great globe: the scramble for Africa',
          at: 1,
          intro: 'Come back to the globe. Dara has colored caps for each empire. We are going to look at Africa in 1870, and then in 1914.',
          steps: [
            {
              do: 'Look at Africa in 1870',
              see: 'Only a small share is covered: Algeria under France, the Cape Colony under Britain, and a few ports. Most of the continent is ruled by African states.',
            },
            {
              do: 'Add the caps for 1914',
              see: 'Now nearly the whole continent is covered: British, French, German, Belgian, Portuguese, Italian and Spanish colors. Only Ethiopia and Liberia are left bare.',
            },
            {
              do: 'Study the borders',
              ask: 'Many African borders are straight lines. Why?',
              replies: ['Rivers there always run straight', 'African states drew them by agreement', 'Europeans drew them by treaty, often on latitude and longitude, without asking the people'],
              right: 2,
              why: 'Europeans at conferences and in treaties drew lines on maps, often along latitude and longitude. The people living there were not asked.',
            },
            {
              do: 'Notice what the lines did',
              see: 'Peoples with one language ended up split between colonies, and old rivals ended up in one. Many of those lines are today’s national borders.',
            },
          ],
          record: 'In your own words: how might borders drawn by outsiders cause problems after independence?',
          after: 'Borders are made by people, often in a hurry and for their own reasons. That matters for the headlines we read today.',
        },
      },
      {
        solve: {
          title: 'From Paris to Port-au-Prince',
          prompt: 'The French Revolution began in 1789. Haiti declared independence in 1804. How many years apart is that?',
          answer: 15,
          unit: 'years',
          hints: [
            'Both years are CE, so subtract the earlier from the later.',
            '1804 − 1789 = ?',
          ],
          solution: '1804 − 1789 = 15 years. The French revolutionaries spoke of liberty for all, and within fifteen years the enslaved of France’s richest colony took them at their word.',
          after: 'Fifteen years. Ideas about rights spread faster than anyone planned.',
        },
      },
      {
        note: {
          prompt: 'Name one cause of the Industrial Revolution and one way it changed everyday life. Use a short example.',
          example: 'Cause: coal and iron close together. Change: people moved to crowded factory towns like Manchester.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what happens when industrial empires and rival nations collide. The world wars.' },
    ],
    recap: [
      'Enlightenment ideas about rights and consent plus taxes and weak rulers set off revolutions in America, France, Haiti and Latin America.',
      'Industry began in Britain around 1760 with coal, steam, cotton and capital, and depended on colonies and enslaved labor for cotton.',
      'Railways, steamships and the telegraph shrank the world; factory work changed daily life, and reform and unions followed.',
      'Industrial empires divided Africa and pressed China and India. Borders drawn in the 1880s shape the map today.',
    ],
    words: [
      { term: 'Enlightenment', means: 'the 1700s movement that put reason, evidence and natural rights ahead of tradition' },
      { term: 'consent of the governed', means: 'the idea that a government’s power comes from the people it rules' },
      { term: 'Industrial Revolution', means: 'the shift from hand work to machines, coal and factories that began in Britain around 1760' },
      { term: 'union', means: 'an organization of workers who bargain together for pay and conditions' },
      { term: 'imperialism', means: 'building and ruling empires over other lands and peoples' },
      { term: 'colony', means: 'a territory ruled by a distant state' },
    ],
    homework: {
      deed: 'Find the label: where was your clothing made?',
      how: 'Check the tags on ten items of clothing and write down each country. Mark the countries on a world map. Then read about one of them (for example Bangladesh, Vietnam or India) and write three sentences on how its factories connect back to the industrial and imperial history in today’s lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hist102-3',
    title: 'World wars, decolonization and the Cold War',
    minutes: 14,
    goals: [
      'Explain how a local crisis in 1914 became a world war',
      'Summarize the course and results of the two world wars',
      'Describe decolonization and the Cold War, and how they reshaped the map',
    ],
    steps: [
      {
        say: 'This is the hardest lesson to hear, and the most useful. Within thirty years, two wars killed tens of millions and remade the map.',
        board: {
          title: 'HIST 102 · Lesson 3: Wars, empires ending, Cold War',
          lines: [
            'World War I, 1914–1918',
            'World War II, 1939–1945',
            'Decolonization: empires end',
            'The Cold War, 1947–1991',
          ],
        },
      },
      {
        say: 'On June 28, 1914, a young Bosnian Serb, Gavrilo Princip, shot Archduke Franz Ferdinand of Austria-Hungary in Sarajevo. But the war had deeper causes.',
        board: {
          title: 'Causes of World War I (M-A-I-N)',
          lines: [
            'Militarism: big armies and war plans',
            'Alliances: if one fights, its friends must too',
            'Imperialism: rivalry over colonies and trade',
            'Nationalism: pride, and peoples seeking their own states',
          ],
        },
      },
      { say: 'Austria-Hungary declared war on Serbia on July 28. Russia mobilized. Germany declared war on Russia and France and invaded Belgium. Britain joined.' },
      { say: 'Armies dug trenches along the Western Front. Machine guns and artillery made attacking deadly. The Somme in 1916 cost over a million casualties.' },
      {
        say: 'About ten million soldiers died. The war ended in November 1918. Four empires fell, and the peace left many bitter.',
        board: {
          title: 'How World War I ended',
          lines: [
            '1917: US enters; Russia’s revolution, and it quits in 1918',
            'Armistice: November 11, 1918',
            'Treaty of Versailles, 1919: Germany blamed, owes reparations',
            'Austrian, German, Russian and Ottoman empires collapse',
          ],
        },
      },
      { say: 'The Great Depression after 1929 wiped out jobs. Germany turned to Hitler, who took power in 1933. Italy had a dictator; Japan’s generals held power.' },
      {
        say: 'World War II began on September 1, 1939, when Germany invaded Poland. The Allies, among them Britain, the USSR, the US and China, fought the Axis.',
        board: {
          title: 'World War II',
          lines: [
            '1939: Germany invades Poland',
            '1941: Germany attacks the USSR; Japan hits Pearl Harbor',
            'June 6, 1944: D-Day landings in France',
            'May 1945: Germany surrenders',
            'August 1945: atomic bombs; Japan surrenders',
          ],
        },
      },
      { say: 'The Nazi regime murdered six million Jews in the Holocaust, and millions of others. About 70 to 85 million people died in the war in all.' },
      { say: 'In 1945, fifty-one countries founded the United Nations to keep the peace. The US and the Soviet Union emerged as superpowers, and distrust grew.' },
      {
        check: {
          ask: 'A treaty says: if one of us is attacked, all of us will fight. How could that make a small crisis spread?',
          replies: ['It makes war less likely, always', 'It means a local fight can pull in many nations at once', 'It stops the army from moving', 'It does nothing without a king'],
          right: 1,
          why: 'Alliances meant a quarrel between two states could pull in their friends. In 1914 that is how a crisis in the Balkans became a continental war.',
        },
      },
      {
        say: 'The Cold War: the US and its allies against the Soviet Union and its allies. Democracy and capitalism faced communist one-party rule.',
        board: {
          title: 'The Cold War, 1947–1991',
          lines: [
            '1947: Truman Doctrine; Marshall Plan rebuilds Western Europe',
            '1949 NATO. 1955 Warsaw Pact. Both sides hold nuclear weapons',
            '1961: the Berlin Wall',
            'Proxy wars: Korea, Vietnam, Afghanistan',
            '1962: the Cuban Missile Crisis, thirteen days',
          ],
        },
      },
      { say: 'It was cold because the two superpowers never fought each other directly. Each feared nuclear war. They fought through other countries instead.' },
      {
        say: 'Meanwhile the empires ended. The war had drained Britain and France, and colonized peoples demanded independence. Decolonization came in waves.',
        board: {
          title: 'Decolonization',
          lines: [
            '1947: India and Pakistan; Partition uproots millions',
            '1949: Indonesia',
            '1957: Ghana, first in British West Africa',
            '1960: seventeen African colonies independent',
            '1962: Algeria, after a long war',
          ],
        },
      },
      { say: 'Some countries won independence by negotiation, some by long and bloody war. Many new states also found themselves caught between the superpowers.' },
      {
        check: {
          ask: 'Which best explains why historians call the Cold War cold?',
          replies: ['It was fought mostly in winter', 'It was fought in the Arctic', 'It was a war of words only, with no violence', 'The superpowers did not fight each other directly'],
          right: 3,
          why: 'The US and USSR avoided direct war, partly out of fear of nuclear weapons. But people died in the wars they backed in Korea, Vietnam and elsewhere.',
        },
      },
      {
        lab: {
          title: 'The dominoes of July 1914',
          at: 0,
          intro: 'Come to the demonstration table. Dara has set up dominoes. We are going to see how one shot became a world war.',
          steps: [
            {
              do: 'Stand up the dominoes',
              see: 'Dara lines up seven dominoes: Serbia, Austria-Hungary, Russia, Germany, France, Belgium and Britain, each tied to the next by a treaty or a plan.',
            },
            {
              do: 'Tip the first one',
              see: 'Austria-Hungary, backed by Germany, declares war on Serbia on July 28. Russia, Serbia’s protector, orders its army to mobilize. The next dominoes lean.',
            },
            {
              do: 'Follow the German plan',
              ask: 'Germany’s plan was to defeat France quickly by marching through neutral Belgium. What did that do?',
              replies: ['It kept Britain out', 'It brought Britain in, since it had promised to protect Belgium', 'It ended the war'],
              right: 1,
              why: 'Britain had promised to defend Belgian neutrality. The invasion of Belgium brought Britain in on August 4, 1914.',
            },
            {
              do: 'Count the fallen',
              see: 'Within a week of the first declaration, five great powers are at war. Their colonies and allies bring in the rest of the world over the coming months.',
            },
            {
              do: 'Ask what the table teaches',
              ask: 'What is the main lesson about cause?',
              replies: ['One assassin caused the war alone', 'A spark starts a war only when alliances, plans and rivalries are stacked like kindling', 'The war was caused by weather', 'Wars cannot be explained'],
              right: 1,
              why: 'The shot in Sarajevo was the trigger. The causes were the alliances, plans and rivalries already in place. Historians separate triggers from causes.',
            },
          ],
          record: 'In your own words: what is the difference between the trigger of a war and its causes?',
          after: 'A trigger is the last thing that happened. Causes are everything that made it possible.',
        },
      },
      {
        solve: {
          title: 'Why the world has so many countries',
          prompt: 'The United Nations began in 1945 with 51 members. It has 193 members today. How many more countries have joined, many of them former colonies?',
          answer: 142,
          unit: 'countries',
          hints: [
            'Subtract the founding members from today’s total.',
            '193 − 51 = ?',
          ],
          solution: '193 − 51 = 142 countries joined. A great share are former colonies that gained independence after 1945, mostly in Asia and Africa. The breakups of the USSR and Yugoslavia added more.',
          after: 'Membership nearly quadrupled, and decolonization is the biggest reason. The world map in your classroom looks nothing like the one from 1914.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did the assassination of one archduke lead to a world war?',
          look: ['alliances', 'mobilization', 'trigger', 'causes', 'Belgium'],
          model: 'The assassination was only the trigger. Alliances meant that when Austria-Hungary attacked Serbia, Russia, Germany, France and Britain were pulled in one after another. War plans, arms races and rivalries between empires made the chain nearly automatic.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Trigger and causes',
          kind: 'write',
          prompt: 'Write four to eight sentences. Name the trigger of World War I and explain two deeper causes. Use the words trigger and causes.',
          starter: 'The war started.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 50 and 170 words', words: [50, 170] },
            { name: 'Uses the word trigger', uses: 'trigger', flags: 'i' },
            { name: 'Uses the word causes (or cause)', uses: 'cause', flags: 'i' },
            { name: 'Names at least two deeper causes from M-A-I-N', count: 'militar|alliance|imperial|nationalis|arms race|rivalr', min: 2, flags: 'i' },
            { name: 'Names the assassination or Sarajevo', uses: 'assassinat|sarajevo|franz ferdinand|archduke', flags: 'i' },
          ],
          hints: [
            'Start with the trigger: who was shot, and where.',
            'Then give one deeper cause, like the system of alliances, and say how it spread the war.',
            'Add a second, like militarism, imperial rivalry or nationalism, and use the word causes.',
          ],
          solution: 'The trigger of World War I was the assassination of Archduke Franz Ferdinand in Sarajevo in June 1914. But the deeper causes were already in place. Alliances meant that a quarrel between Austria-Hungary and Serbia pulled in Russia, Germany, France and Britain. Militarism, with big armies and fixed war plans, made it hard to stop once the armies moved. Rivalry over empires and national pride added fuel.',
          review: 'Look for a clear split between the trigger (the assassination) and at least two deeper causes with a sentence of explanation each. Praise any example of how alliances spread the war.',
          after: 'Trigger and causes: if you remember only that, you can read any war’s history.',
        },
      },
    ],
    recap: [
      'World War I began with an assassination in 1914, but alliances, militarism, imperial rivalry and nationalism made it a world war.',
      'World War II (1939–1945) included the Holocaust, and about 70 to 85 million people died; the United Nations was founded in 1945.',
      'The Cold War was a contest between the US and the USSR, fought through proxy wars and by arms and ideas, never directly.',
      'Decolonization turned empires into dozens of new countries; the UN grew from 51 members to 193.',
    ],
    words: [
      { term: 'alliance', means: 'an agreement between states to defend each other' },
      { term: 'mobilize', means: 'to call an army up and move it into position' },
      { term: 'Holocaust', means: 'the Nazi regime’s murder of six million Jews and millions of other people' },
      { term: 'superpower', means: 'a country with great military, economic and political reach; the US and USSR after 1945' },
      { term: 'Cold War', means: 'the rivalry between the US and the USSR and their allies, 1947–1991, without direct war between them' },
      { term: 'decolonization', means: 'the end of colonial rule and the birth of new independent countries' },
    ],
    homework: {
      deed: 'Interview someone older about a Cold War memory',
      how: 'Ask a parent, grandparent or older neighbor what they remember of the Cold War, the Berlin Wall, a draft, the fear of nuclear war, or immigrating from a country in it. Take notes for 15 minutes. Then write three sentences linking what they said to something in today’s lesson. No one to ask? Read an oral history from the Library of Congress’s Veterans History Project online.',
      link: 'https://www.loc.gov/programs/veterans-history-project/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hist102-4',
    title: 'A connected world: 1989 to today',
    minutes: 14,
    goals: [
      'Describe the end of the Cold War and the forces behind globalization',
      'Name major shocks and challenges: the 2008 crisis, a pandemic and climate change',
      'Connect a modern headline to its historical roots in four steps',
    ],
    steps: [
      {
        say: 'We reach the present. Today, the last lesson, is about the world you grew up in, and how to read it with history in your head.',
        board: {
          title: 'HIST 102 · Lesson 4: A connected world',
          lines: [
            '1989–1991: the Cold War ends',
            'Globalization: containers, computers, trade',
            'Shocks and challenges: crisis, pandemic, climate',
            'The skill: tie a headline to the past',
          ],
        },
      },
      {
        say: '1989 was a year of astonishment. Communist governments in Eastern Europe fell, mostly peacefully, and the Berlin Wall opened on November 9.',
        board: {
          title: 'The Cold War ends',
          lines: [
            'November 9, 1989: the Berlin Wall opens',
            'October 3, 1990: Germany reunified',
            'December 26, 1991: the Soviet Union dissolves',
            'It splits into fifteen independent countries',
          ],
        },
      },
      { say: 'It was not all peaceful. Yugoslavia broke apart in terrible wars. In China in June 1989, the government crushed protests in Tiananmen Square.' },
      { say: 'China kept one-party rule but opened its economy, from 1978 under Deng Xiaoping. Its factories made goods for the world; it joined the WTO in 2001.' },
      {
        say: 'Globalization is the tightening of trade, travel and information across the world. It had three engines.',
        board: {
          title: 'Three engines of globalization',
          lines: [
            'Containers: standard steel boxes make shipping cheap',
            'Computers and the internet: the web proposed in 1989',
            'Trade deals and open markets, such as the WTO',
            'Result: goods made in many places, money moved in seconds',
          ],
        },
      },
      { say: 'A product might be designed in one country, mined in another, assembled in a third and sold in a fourth. That is a supply chain.' },
      {
        check: {
          ask: 'A factory in one town closes because the same goods can be made more cheaply overseas. Which force is at work?',
          replies: ['Globalization shifting where goods are made', 'Mercantilism', 'The Industrial Revolution of 1760', 'The Berlin Conference'],
          right: 0,
          why: 'Cheap shipping, fast communication and open trade let companies move production where it costs less. That brings cheaper goods but can cost local jobs.',
        },
      },
      { say: 'There were gains. By the World Bank’s count, extreme poverty fell from well over a third of people in 1990 to about one in ten recently.' },
      { say: 'And shocks: September 11, 2001; wars in Afghanistan and Iraq; the crisis of 2008, which began in US housing and spread worldwide within months.' },
      { say: 'In 2020, COVID-19 crossed the world within weeks on airplanes. The Black Death took years to cross a continent. That is how connected we are.' },
      {
        say: 'Then climate. Burning coal, oil and gas since the Industrial Revolution has warmed the planet by more than a degree Celsius since the late 1800s.',
        board: {
          title: 'Climate change in one chain',
          lines: [
            'Industry runs on coal, then oil and gas (Lesson 2)',
            'Burning them adds carbon dioxide to the air',
            'Carbon dioxide traps heat; the planet warms',
            'Paris Agreement, 2015: nearly every country pledges to act',
            'Hard problem: shared cause, unequal blame',
          ],
        },
      },
      {
        check: {
          ask: 'Which historical development from Lesson 2 is most directly linked to today’s rising carbon dioxide?',
          replies: ['The French Revolution', 'The Opium Wars', 'The rise of coal-powered industry', 'The Haitian Revolution'],
          right: 2,
          why: 'Burning coal to power steam engines began the rapid increase of carbon dioxide. Oil and gas later added to it. The roots of the problem go back to about 1760.',
        },
      },
      {
        say: 'Now the skill I most want you to leave with. When a headline lands, do not just react. Trace it. Here are four steps.',
        board: {
          title: 'Headline to history in four steps',
          lines: [
            '1. What happened, who, and where?',
            '2. What came before? Go back three steps.',
            '3. Find the long cause: an empire, a border, a trade route',
            '4. Test it: what is another view? Avoid one-cause stories.',
          ],
        },
      },
      { say: 'Try it. Headline: shipping delays raise prices. Back one step: ships carry nearly everything. Further: containers. Further: oceans linked after 1500.' },
      {
        lab: {
          title: 'The great globe: the journey of a phone',
          at: 1,
          intro: 'Come to the globe. Dara is going to trace an example product across it, to show what a supply chain looks like in the world you live in.',
          steps: [
            {
              do: 'Pick an example phone',
              see: 'Dara says this is an example, not one brand. It is designed in one country, with minerals mined on several continents, and chips made in a few specialized places.',
            },
            {
              do: 'Trace the parts to assembly',
              see: 'Her string runs from mines to chip factories to parts plants and then to an assembly town. Each step is where it is cheapest or most skilled.',
            },
            {
              do: 'Trace the last leg',
              see: 'The finished phones are packed into containers, loaded on a ship or a plane and sent to markets everywhere.',
            },
            {
              do: 'Ask why',
              ask: 'Why does one product cross so many borders?',
              replies: ['Each step is done where it is cheapest or best, and shipping and the internet make it easy', 'Laws force every phone to travel', 'It is impossible to build a phone in one place'],
              right: 0,
              why: 'Cheap shipping and instant communication let companies spread production across the world. The cost is that one disruption can stall everything.',
            },
          ],
          record: 'In your own words: how is a modern supply chain like the Silk Roads, and how is it unlike them?',
          after: 'Connected worlds are old. What is new is the speed and the scale.',
        },
      },
      {
        solve: {
          title: 'How long the Wall stood',
          prompt: 'The Berlin Wall was built in 1961 and opened in November 1989. About how many years did it divide the city?',
          answer: 28,
          unit: 'years',
          hints: [
            'Subtract the earlier year from the later one.',
            '1989 − 1961 = ?',
          ],
          solution: '1989 − 1961 = 28 years. A generation grew up with the wall. Many who were children when it was built were adults when it fell.',
          after: 'Twenty-eight years. It felt permanent to the people living with it, and it ended in one night.',
        },
      },
      {
        note: {
          prompt: 'Pick a headline you saw this week. Write the four steps: what happened, what came before, the long cause, another view.',
          example: 'Headline: shipping delays raise prices. Before: ports backed up. Long cause: containers and global supply chains. Another view: weather and labor also matter.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Tie a headline to history',
          kind: 'write',
          prompt: 'Write five to eight sentences connecting a modern event (a headline, or the examples in class) to history from this course. Use the words headline and because.',
          starter: 'The news is about something that happened recently.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 60 and 180 words', words: [60, 180] },
            { name: 'Uses the word headline', uses: 'headline', flags: 'i' },
            { name: 'Uses the word because', uses: 'because', flags: 'i' },
            { name: 'Mentions an earlier period or event from the course', uses: 'empire|colon|industrial|revolution|world war|cold war|silk|ocean|trade|slave|1[0-9]{3}', flags: 'i' },
            { name: 'Gives another view or a limit', uses: 'however|but|another view|also|other factors|not only|limits', flags: 'i' },
          ],
          hints: [
            'Start with the headline and say what happened in one sentence.',
            'Go back: what earlier event or long trend made it possible? Use because.',
            'End by admitting another cause or view, so it is not a one-cause story.',
          ],
          solution: 'The headline said that shipping delays are raising prices around the world. Ships now carry almost everything we buy, because standard containers made shipping cheap after the 1950s. That system grew out of an older one: oceans linked the continents after 1500, and the Industrial Revolution added steamships and railways. Globalization after 1989 then spread factories across many countries. So a delay in one port now reaches shops far away. However, weather, labor shortages and demand matter too, so this is not a one-cause story.',
          review: 'Look for a real headline or event, at least one clear link into the course’s history using because, and an honest second view. Praise any use of the four steps.',
          after: 'That is what a historian does with the news. Keep doing it and you will never read a headline the same way.',
        },
      },
    ],
    recap: [
      'The Berlin Wall opened on November 9, 1989, and the Soviet Union dissolved in December 1991.',
      'Containers, computers and open trade tied the world together; supply chains cross many borders.',
      'Gains came with shocks: the 2008 crisis, COVID-19 and climate change, whose roots go back to the coal of the Industrial Revolution.',
      'To read a headline: say what happened, go back three steps, find the long cause, and test another view.',
    ],
    words: [
      { term: 'globalization', means: 'the growing links of trade, travel, money and information across the world' },
      { term: 'supply chain', means: 'the steps and places a product passes through from raw materials to the buyer' },
      { term: 'container', means: 'a standard steel box that makes shipping goods cheap and fast' },
      { term: 'pandemic', means: 'a disease outbreak that spreads across many countries' },
      { term: 'climate change', means: 'the long-term warming of Earth driven mostly by burning fossil fuels' },
      { term: 'headline', means: 'the title of a news story; a starting point for asking what came before' },
    ],
    homework: {
      deed: 'Trace one news story back three steps',
      how: 'Pick a story from today’s news about any country. On paper, write: what happened; what came just before; what came before that; and the long cause, tracing it to something from this course (an empire, a border, a trade route, a war). Then write one sentence on another view. Use two sources if you can.',
      link: 'https://www.khanacademy.org/humanities/world-history',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hist102-5',
    title: 'Practice: dates, spans and centuries',
    minutes: 12,
    goals: [
      'Name the century of any year and avoid the off-by-one trap',
      'Work out how long something lasted, or how far apart two events were',
      'Put events in order and say honestly what order does and does not prove',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the story. Unit 2 is practice, the skills historians use every day. We start with time, because every mistake downstream starts there.',
        board: {
          title: 'HIST 102 · Lesson 5: Dates, spans and centuries',
          lines: [
            'Centuries: why 1804 is the 1800s but the 19th century',
            'Spans: subtract, then sanity-check',
            'Order: before is not the same as because',
          ],
        },
      },
      { say: 'The trap first. The 1st century is the years 1 to 100. So the 16th century is 1501 to 1600. Always one more than the hundreds digits.' },
      {
        say: 'Here is the rule in one line. Take the first two digits of the year, add one. Exception: a year ending in 00 belongs to the century before it.',
        board: {
          title: 'The century rule',
          lines: [
            '1545 → 15 + 1 = the 16th century',
            '1804 → 18 + 1 = the 19th century',
            '1900 → the last year of the 19th century (exception)',
            '2001 → 20 + 1 = the 21st century',
          ],
        },
      },
      {
        check: {
          ask: 'The Dutch East India Company was founded in 1602. Which century is that?',
          replies: ['The 16th century', 'The 17th century', 'The 18th century'],
          right: 1,
          why: 'Take 16 and add one: the 17th century. The 1600s are the 17th century. The 16th century ended in 1600.',
        },
      },
      { say: 'Habit: when a text says “the 18th century,” think 1701 to 1800. The French Revolution of 1789 fits; Napoleon’s crowning in 1804 does not.' },
      { say: 'Now spans. To find how long something lasted, subtract the start year from the end year. Then ask: does the answer feel right for what I know?' },
      {
        say: 'Worked case. The Dutch East India Company was founded in 1602 and dissolved in 1799. Subtract: 1799 minus 1602.',
        board: {
          title: 'Worked case: how long did the VOC last?',
          lines: [
            '1799 − 1602 = 197 years',
            'Sanity check: nearly two centuries. Yes, it outlived kings.',
            'Careful: counting both end years would give 198. Pick one rule.',
          ],
        },
      },
      { say: 'Spans often come as “about.” If a source says a trade ran “nearly 250 years,” a calculated 244 matches. Close agreement is the goal.' },
      { say: 'Sanity checks catch typing slips. If a war comes out 400 years long, you subtracted wrong or misread a date. Look again before moving on.' },
      {
        solve: {
          title: 'Your turn: how long did the trade run?',
          prompt: 'Spain founded Manila in 1571, and the regular galleon trade across the Pacific ran from there until 1815. (The first crossings began a few years earlier, in 1565.) Counting from 1571, about how many years did the trade run?',
          answer: 244,
          unit: 'years',
          hints: ['Subtract the start year from the end year.', '1815 − 1571 = ?'],
          solution: '1815 − 1571 = 244 years. A trade route that ran for nearly two and a half centuries is a lasting system, not a short fad.',
          after: 'Good. Notice that you checked it against what you knew: a long run, but not a thousand years.',
        },
      },
      {
        say: 'Historians also name periods, such as “early modern” for about 1500 to 1800. The names are tools. Check each author’s dates before comparing.',
        board: {
          title: 'Period labels are choices',
          lines: [
            'Early modern: roughly 1500–1800',
            'Authors draw the lines in different places',
            'Always check the dates the author means',
          ],
        },
      },
      { say: 'Order next. Putting events in order is the backbone of history. A chain of events lets you ask which things could have caused which.' },
      {
        say: 'A rule follows. A cause must come before its effect. If something happened after, it cannot be the cause. But coming before does not prove it was.',
        board: {
          title: 'Order is a test, not proof',
          lines: [
            'If A came after B, A did not cause B',
            'If A came before B, A might have caused B',
            'Then look for a link: evidence that A led to B',
          ],
        },
      },
      {
        lab: {
          title: 'The timeline wall: put them in order',
          at: 2,
          intro: 'Come to the timeline wall. Dara has pinned event cards to it out of order. You will fix the row, then test a claim about it.',
          steps: [
            {
              do: 'Read the cards on the wall',
              see: 'Four cards: the Haitian Revolution ends (1804), Potosí’s silver is found (1545), the VOC is founded (1602), the Berlin Wall falls (1989).',
            },
            {
              do: 'Pin the first card',
              ask: 'Which card goes first, at the left end of the wall?',
              replies: ['The Berlin Wall falls (1989)', 'Potosí’s silver is found (1545)', 'The VOC is founded (1602)'],
              right: 1,
              why: 'Of the four, 1545 is the earliest. Silver from Potosí began flowing about fifty-seven years before the VOC was founded.',
            },
            {
              do: 'Pin the last card',
              ask: 'Which card goes last?',
              replies: ['The Berlin Wall falls (1989)', 'The Haitian Revolution ends (1804)', 'The VOC is founded (1602)'],
              right: 0,
              why: '1989 is the latest of the four. The wall fell almost two centuries after Haiti’s independence.',
            },
            {
              do: 'Test a claim: did the VOC cause Haitian independence?',
              ask: 'The VOC (1602) came before Haiti (1804). Does that prove it caused Haiti’s revolution?',
              replies: ['Yes, earlier events always cause later ones', 'No, order shows it could have, but there is no evidence of a link', 'Yes, because both involved trade'],
              right: 1,
              why: 'Coming earlier is necessary for a cause, not enough. Two centuries apart, and Haiti’s revolution has its own causes: slavery, the French Revolution and the revolt itself.',
            },
          ],
          record: 'In your own words: why is “this came first” not enough to say “this caused that”?',
          after: 'Order narrows the suspects. Evidence names the culprit. Keep both in mind all unit.',
        },
      },
      {
        check: {
          ask: 'Event X happened in 1815 and Event Y in 1799. Could X have caused Y?',
          replies: ['Yes, if the evidence links them', 'No, a cause cannot come after its effect', 'Only if both are in the same century'],
          right: 1,
          why: 'A cause must come first. Y happened sixteen years before X, so X cannot be its cause, whatever the two have in common.',
        },
      },
      {
        solve: {
          title: 'Name the century',
          prompt: 'World War I began in 1914. Which century is that? Type just the number, like 17.',
          answer: 20,
          hints: ['Take the first two digits and add one.', '19 + 1 = ?'],
          solution: '1914 → 19 + 1 = the 20th century. The war began 14 years into it.',
          after: 'Yes. The 20th century is the 1900s, the one that held both world wars.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you check a span you calculated, and why is order not proof of cause?',
          look: ['subtract', 'sanity', 'before', 'cause', 'evidence'],
          model: 'You subtract the start year from the end year and then ask whether the answer fits what you know, to catch slips. An event that came first might have caused a later one, but order alone does not prove it. You need evidence of a link.',
        },
      },
      { say: 'Keep the habit: write the span beside every pair of events. It turns a pile of facts into a sequence you can reason about.' },
      { pause: PAUSE },
      { say: 'Next lesson we practice cause and effect on a harder case, one that connects back to the silver you followed in Unit 1.' },
    ],
    recap: [
      'To find the century, take the first two digits of the year and add one. Years ending 00 belong to the century before.',
      'Span = end year minus start year. Then sanity-check it against what you know.',
      'A cause must come before its effect, but coming first does not prove it was the cause.',
    ],
    words: [
      { term: 'century', means: 'a span of one hundred years; the 1800s are the 19th century' },
      { term: 'span', means: 'the length of time between two dates' },
      { term: 'chronology', means: 'events set down in the order they happened' },
      { term: 'sanity check', means: 'a quick test of whether an answer fits what you already know' },
    ],
    homework: {
      deed: 'Make a ten-event timeline of your own life and home',
      how: '1) On paper or in a spreadsheet, list ten dated events: your birth, your family’s moves, a school start, a place’s founding, anything you can date. 2) Put them in order, oldest first. 3) For each pair of neighbors, work out the span in years. 4) Name the century of each year. 5) Circle one pair where the first might have caused the second, and write one sentence about the evidence you would need.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hist102-6',
    title: 'Practice: untangling causes',
    minutes: 13,
    goals: [
      'Separate long-term causes, short-term causes and triggers',
      'Weigh several causes instead of naming one',
      'Write a short causal explanation with evidence',
    ],
    steps: [
      {
        say: 'History never has one cause. Today we practice sorting causes on a real case: the First Opium War between Britain and China, 1839 to 1842.',
        board: {
          title: 'HIST 102 · Lesson 6: Untangling causes',
          lines: [
            'Long-term causes: the slow pressures',
            'Short-term causes: what built up in the years before',
            'The trigger: the spark that set it off',
          ],
        },
      },
      { say: 'Long-term first. Recall Unit 1: Europe wanted Chinese tea, silk and porcelain, and China wanted silver in return. Silver kept leaving Europe.' },
      {
        say: 'British merchants needed something China would buy. They found opium, grown in British-ruled India and sold to Chinese buyers by private traders.',
        board: {
          title: 'The pressures build',
          lines: [
            'Long term: tea bought with silver; Britain’s trade deficit',
            'Medium term: opium grown in India, smuggled into China',
            'Effect in China: addiction, and silver flowing back out',
          ],
        },
      },
      { say: 'Chinese officials saw the harm to health and to the economy. The emperor’s commissioner Lin Zexu was sent to Guangzhou to stop the trade.' },
      {
        say: 'The trigger came in 1839. Lin made merchants hand over their opium and destroyed it, thousands of chests. Britain sent warships. War began.',
        board: {
          title: 'Trigger and outcome',
          lines: [
            '1839: Lin Zexu destroys the opium stocks at Guangzhou',
            '1839–1842: British warships defeat Qing forces',
            '1842: Treaty of Nanjing: Hong Kong Island to Britain',
            'Five ports opened to British trade',
          ],
        },
      },
      {
        check: {
          ask: 'In this case, which was the trigger, not a long-term cause?',
          replies: ['Europe’s growing demand for Chinese tea', 'Lin Zexu destroying the opium stocks in 1839', 'Britain’s trade deficit with China'],
          right: 1,
          why: 'A trigger is the event that sets things off. The tea trade and the deficit were slow pressures that built up for decades.',
        },
      },
      { say: 'Not every event has a clear trigger. Slow collapses may have none. When there is none, say so, and do not invent a spark.' },
      { say: 'Notice what a trigger is not. Without the long-term causes, destroying the chests alone would not have led to war. Triggers need dry wood.' },
      {
        say: 'Now weigh the causes. Historians ask three things of each: could it happen without this? How strong was it? What evidence shows it mattered?',
        board: {
          title: 'Weighing a cause',
          lines: [
            '1. Remove it: would the outcome still have happened?',
            '2. How strong: slow pressure or decisive push?',
            '3. Evidence: who said or did what, and when?',
          ],
        },
      },
      {
        check: {
          ask: 'Someone says: “The war happened only because Lin destroyed the opium.” What is the best reply?',
          replies: ['Correct, that is the single cause', 'Incomplete: the trade imbalance and opium smuggling set the stage', 'Wrong, since the destruction was not a cause at all'],
          right: 1,
          why: 'The destruction was the trigger, but years of imbalance and an addictive trade created the crisis. “Only because” hides the deeper causes.',
        },
      },
      { say: 'Keep causes apart from consequences. The Treaty of Nanjing is a result of the war, not a cause of it. Mixing them muddles the chain.' },
      { say: 'Chinese writers later called this era the start of a “century of humiliation”; British writers then spoke of free trade. Read both voices.' },
      { say: 'Another mistake to catch: judging a cause by what we now think. Say what people believed then. Britain argued free trade; China argued public health.' },
      { say: 'You will use this sort-and-weigh method all unit: on wars, revolutions, a museum object, even a headline from this morning.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a causal paragraph',
          kind: 'write',
          prompt: 'In five to eight sentences, explain why the First Opium War began. Name a long-term cause, the trigger, and use the words because and trigger.',
          starter: 'The First Opium War began in 1839.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Uses the word because', uses: 'because', flags: 'i' },
            { name: 'Uses the word trigger', uses: 'trigger', flags: 'i' },
            { name: 'Mentions opium', uses: 'opium', flags: 'i' },
            { name: 'Mentions tea, silver or trade', uses: 'tea|silver|trade', flags: 'i' },
          ],
          hints: [
            'Open with the long-term cause: what Britain bought, and what China demanded in payment.',
            'Then bring in opium and what it did, and then name the trigger in 1839.',
            'End with the war and the 1842 treaty, or with one more cause you could weigh.',
          ],
          solution: 'The First Opium War began because trade between Britain and China was badly out of balance. Britain bought tea and silk, but China wanted silver, so silver drained away from Europe. British merchants then sold opium grown in India to Chinese buyers. Addiction spread, and silver began flowing out of China instead. The trigger came in 1839, when Lin Zexu destroyed thousands of chests of opium at Guangzhou. Britain sent warships, and in 1842 the Treaty of Nanjing gave Britain Hong Kong Island.',
          review: 'Look for at least one long-term cause, a clearly named trigger, the because link between them, and facts that are accurate. Praise any mention of how people at the time saw it.',
          after: 'That is a causal explanation: the slow pressure, the spark and the link between them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a long-term cause and a trigger?',
          look: ['long', 'trigger', 'spark', 'pressure', 'build'],
          model: 'A long-term cause is a slow pressure that builds over years or decades, like the tea and silver imbalance. A trigger is the event that sets things off, like the 1839 destruction of the opium. The trigger only works because the pressures were already there.',
        },
      },
    ],
    recap: [
      'Sort causes into long-term, short-term and the trigger. A trigger needs earlier pressure.',
      'The First Opium War grew out of the tea and silver imbalance, then the opium trade, then the 1839 destruction of the chests.',
      'Weigh each cause: remove it, judge its strength and look for evidence.',
      'Say what people believed at the time, not only what we think now.',
    ],
    words: [
      { term: 'trigger', means: 'the event that sets a long-building situation off' },
      { term: 'long-term cause', means: 'a slow pressure that builds up over many years' },
      { term: 'trade deficit', means: 'buying more from another country than you sell to it' },
      { term: 'treaty', means: 'a written agreement between governments' },
      { term: 'commissioner', means: 'an official sent with special powers to carry out a task' },
    ],
    homework: {
      deed: 'Write a causal explanation of one event, with a trigger',
      how: '1) Pick an event from Unit 1 or 2 that interests you. 2) Find two reliable sources (a library book, an encyclopedia, a museum or university page). 3) List a long-term cause, a short-term cause and a trigger, with the source of each. 4) Write five to eight sentences explaining the event using because. 5) Add one sentence saying which cause you weigh most and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hist102-7',
    title: 'Practice: reading a source and a map',
    minutes: 13,
    goals: [
      'Ask who made a source, when, for whom and why',
      'Notice what a source leaves out as well as what it says',
      'Explain how a map’s design shapes what a viewer believes',
    ],
    steps: [
      {
        say: 'Historians do not just repeat a document. They question it. Today you practice on two famous sources: a sentence from 1776 and a map from 1569.',
        board: {
          title: 'HIST 102 · Lesson 7: Reading a source and a map',
          lines: [
            'Who made it, when and where?',
            'For whom, and why?',
            'What does it say, and what does it leave out?',
          ],
        },
      },
      {
        say: 'The sentence first. The Declaration of Independence, 1776, says: “We hold these truths to be self-evident, that all men are created equal.”',
        board: {
          title: 'Source 1: the Declaration of Independence, 1776',
          lines: [
            '“…all men are created equal…”',
            'Main author: Thomas Jefferson, for a committee of delegates',
            'Adopted July 4, 1776',
          ],
        },
      },
      { say: 'Ask the questions in turn. Who? A committee of colonial leaders. For whom? Their own people, and also governments abroad whose help they wanted.' },
      { say: 'Notice the method. You did not decide whether the Declaration is good or bad. You asked questions and let the answers build a fuller picture.' },
      { say: 'Why? To explain a break with Britain and to win support. Now the hard question: what does it leave out? Think about who counted as one of “all men.”' },
      {
        say: 'Jefferson enslaved hundreds of people over his life, and the Declaration did not end slavery. Both facts are true; a good historian holds both.',
        board: {
          title: 'Reading the sentence closely',
          lines: [
            'What it says: equality is a right everyone has',
            'What it leaves out: enslaved people, and women, had no vote',
            'Later use: abolitionists and others quoted it back',
          ],
        },
      },
      {
        check: {
          ask: 'A student says: “Jefferson wrote about equality, so the Declaration proves 1776 America was equal.” What is wrong?',
          replies: ['A document states a goal, and does not show how people actually lived', 'Jefferson was not the author', 'The Declaration was written in 1789'],
          right: 0,
          why: 'A source shows what its author claimed or wanted. To know how people lived, you read other sources too: laws, records, letters from those left out.',
        },
      },
      { say: 'Second habit: separate what a source says from what you infer. “It says equality” is a fact about the text. “So all were equal” is an inference.' },
      { say: 'Now a map. In 1569 the geographer Gerard Mercator published a world map built for sailors. A straight line on it follows a constant compass bearing.' },
      {
        say: 'That helped navigation, but there was a cost. To keep the compass lines straight, the map stretches land toward the poles.',
        board: {
          title: 'Source 2: Mercator’s map, 1569',
          lines: [
            'Made for sailors: straight lines are compass courses',
            'Cost: land near the poles is stretched',
            'Greenland looks as big as Africa; Africa is far larger',
          ],
        },
      },
      { say: 'Mercator was not trying to deceive. He solved a real problem for navigators. Distortion by design is different from distortion by deceit.' },
      { say: 'No flat map is perfect. Any flat map bends shape, size, distance or direction somewhere. Some keep area true but bend shapes.' },
      {
        lab: {
          title: 'The great globe against the flat map',
          at: 1,
          intro: 'Come to the globe. Dara has hung a Mercator map beside it, so you can compare the same lands on both.',
          steps: [
            {
              do: 'Find Greenland on the flat map',
              see: 'On the Mercator map Greenland sprawls across the top, looking about as large as Africa.',
            },
            {
              do: 'Find Greenland and Africa on the globe',
              see: 'On the globe, Greenland is a modest island you could cover with your hand. Africa is a vast continent about fourteen times as big.',
            },
            {
              do: 'Ask why the flat map misleads',
              ask: 'Why does Greenland look so big on the Mercator map?',
              replies: ['The map stretches land more the closer it is to the poles', 'Greenland has grown since 1569', 'The map maker wanted to flatter Denmark'],
              right: 0,
              why: 'Keeping compass lines straight forces the map to stretch east–west distances toward the poles. It was a trade-off, not a lie, for the sailors it was made for.',
            },
            {
              do: 'Ask who the map served',
              ask: 'A map used on a classroom wall for a century shows Europe near the middle and large. What should a reader do?',
              replies: ['Trust it, because maps are always neutral', 'Ask what it was designed for, and compare it with another view', 'Ignore maps altogether'],
              right: 1,
              why: 'Every map chooses what to show and distort. Asking who made it and why is the same skill as with any source.',
            },
          ],
          record: 'In your own words: how is reading a map like reading a document?',
          after: 'Both are made by someone, for a reason. The skill is asking what that reason was.',
        },
      },
      {
        check: {
          ask: 'You are handed a document you have never seen. What is the best first move?',
          replies: ['Decide whether you agree with it', 'Ask who made it, when, for whom and why', 'Copy its numbers into your notes'],
          right: 1,
          why: 'Knowing the maker, date, audience and purpose tells you how to read everything else in it. Agreement and copying come after that.',
        },
      },
      {
        solve: {
          title: 'How much bigger?',
          prompt: 'Greenland covers about 2.2 million square kilometers. Africa covers about 30.3 million. About how many times larger is Africa? Round to a whole number.',
          answer: 14,
          tolerance: 0.6,
          unit: 'times',
          hints: ['Divide the larger area by the smaller one.', '30.3 ÷ 2.2 = ?'],
          solution: '30.3 ÷ 2.2 is about 13.8, so Africa is roughly 14 times larger. On a Mercator map the two look about equal.',
          after: 'That gap is the map’s distortion made visible.',
        },
      },
      {
        note: {
          prompt: 'Pick a source you meet this week (an ad, a post, a poster, a map). Answer: who made it, for whom, why, and what does it leave out?',
          example: 'A subway map: made by the transit agency for riders; shows stops in order and not true distances; leaves out which streets you walk.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, numbers: how to read the statistics historians and journalists use, and how to catch the ones that mislead.' },
    ],
    recap: [
      'Ask of any source: who made it, when, for whom, why, and what it leaves out.',
      'The Declaration states a goal of equality, and it left out the enslaved. Both facts matter.',
      'A map is built for a purpose. Mercator’s keeps compass lines straight and stretches the poles.',
      'Compare sources: a document with other records, a map with a globe.',
    ],
    words: [
      { term: 'primary source', means: 'a record made by someone who lived through the event, like a letter or a map' },
      { term: 'audience', means: 'the people a source was made for' },
      { term: 'distortion', means: 'a change from the true shape or size, on purpose or by necessity' },
      { term: 'projection', means: 'the method that flattens the round Earth onto a flat map' },
    ],
    homework: {
      deed: 'Read one source and one map with the five questions',
      how: '1) Choose a short primary source from the era since 1500: a famous speech, letter or treaty excerpt from a library or from a site such as the National Archives. 2) Answer in writing: who made it, when, for whom, why, and what does it leave out. 3) Find a world map in an atlas or online, say what it was designed to show and what it distorts. 4) Keep both short write-ups to show.',
      link: 'https://www.archives.gov/education',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hist102-8',
    title: 'Practice: numbers, percentages and graphs',
    minutes: 12,
    goals: [
      'Work out a percentage and a multiple from historical figures',
      'Tell a raw number from a rate',
      'Spot a graph that misleads and say what to ask of it',
    ],
    steps: [
      {
        say: 'History is full of numbers, and numbers can be used well or badly. Today you practice working them out and catching the ones that mislead.',
        board: {
          title: 'HIST 102 · Lesson 8: Numbers and graphs',
          lines: [
            'Percentages: part divided by whole, times 100',
            'Multiples: how many times larger',
            'Graphs: read the axis before the line',
          ],
        },
      },
      { say: 'Back to Unit 1’s figures from the Slave Voyages database: about 12.5 million Africans put aboard ships, and about 10.7 million landed alive.' },
      {
        say: 'To turn a count into a share, divide the part by the whole, then multiply by one hundred. Here is the worked case: what share died on the crossing?',
        board: {
          title: 'Worked case: share who died on the crossing',
          lines: [
            'Died = 12.5 − 10.7 = 1.8 million',
            'Share = 1.8 ÷ 12.5 = 0.144',
            '0.144 × 100 = 14.4 percent, about 1 in 7',
          ],
        },
      },
      { say: 'Say what the number means in words too: about one in every seven people put on a ship died before arrival. The sentence matters as much as the math.' },
      {
        check: {
          ask: 'Out of 200 people, 30 are on a list. What percentage is that?',
          replies: ['6 percent', '15 percent', '30 percent'],
          right: 1,
          why: '30 ÷ 200 = 0.15, which is 15 percent. The most common slip is writing 30 percent by treating the part as the percentage.',
        },
      },
      {
        solve: {
          title: 'Your turn: a share',
          prompt: 'About 12.5 million Africans embarked on slave ships and about 10.7 million landed alive. What percentage died on the crossing? Round to the nearest whole number.',
          answer: 14,
          tolerance: 0.6,
          unit: 'percent',
          hints: ['First subtract to find how many died.', '1.8 ÷ 12.5 = 0.144, then multiply by 100.'],
          solution: '12.5 − 10.7 = 1.8 million died. 1.8 ÷ 12.5 = 0.144, or about 14 percent.',
          after: 'Right. One person in seven. A number like that is a list of lives, so say it with care.',
        },
      },
      { say: 'Now multiples. The United Nations estimates the world held about one billion people around 1800, and passed eight billion in 2022.' },
      {
        solve: {
          title: 'Your turn: a multiple',
          prompt: 'The world had about 1 billion people around 1800 and about 8 billion in 2022. By what factor did the population grow? Type the number.',
          answer: 8,
          unit: 'times',
          hints: ['Divide the later number by the earlier one.', '8 ÷ 1 = ?'],
          solution: '8 billion ÷ 1 billion = 8. The population grew about eightfold in just over two centuries, during the age of industry.',
          after: 'Eight times in 220 years, after thousands of years of slow growth.',
        },
      },
      { say: 'Counts and shares differ. A country of 50 million losing 5 million is hit harder than one of 500 million losing 5 million. Compare shares.' },
      {
        say: 'Percent change is another tool: new minus old, divided by old, times 100. A town of 2,000 growing to 3,000 grew by 50 percent, not 33.',
        board: {
          title: 'Percent change',
          lines: [
            'Change = new − old',
            'Percent change = change ÷ old × 100',
            '2,000 → 3,000: 1,000 ÷ 2,000 × 100 = 50 percent',
          ],
        },
      },
      { say: 'Say which base you use. “Doubled” and “twice as many” mean the same thing. “50 percent more” means one and a half times as many.' },
      { say: 'Be humble about old numbers. Figures for past centuries are estimates, so good historians say “about” or give a range.' },
      {
        say: 'Now graphs. Read the labels first, then the line. A line chart can tell the truth or lie, depending on its axis.',
        board: {
          title: 'Four checks for any graph',
          lines: [
            'What does each axis measure, and in what units?',
            'Does the vertical axis start at zero?',
            'Is the time span long enough, or cherry-picked?',
            'Who made it, and what do they want you to think?',
          ],
        },
      },
      {
        check: {
          ask: 'A chart of a country’s coal output starts its vertical axis at 90 instead of 0, so a small rise looks like a jump. What is the problem?',
          replies: ['The axis exaggerates the change; check the starting value', 'Coal cannot be graphed', 'Nothing, since all graphs show the truth'],
          right: 0,
          why: 'A cut-off axis makes small changes look huge. Ask what the numbers actually are and whether the chart starts at zero.',
        },
      },
      { say: 'Last, watch for a graph with no source, or one showing only the years that suit a story. Always ask what the chart leaves out.' },
      {
        explain: {
          ask: 'In your own words: how do you turn two counts into a percentage, and what do you check on a graph before you trust it?',
          look: ['divide', 'whole', 'hundred', 'axis', 'zero'],
          model: 'Divide the part by the whole and multiply by one hundred. On a graph, read the axes and units, check whether the vertical axis starts at zero, look at the time span and ask who made it and why.',
        },
      },
      { pause: PAUSE },
      { say: 'That finishes Practice. Next comes On the Job: how people paid to use these skills do it, starting with a museum.' },
    ],
    recap: [
      'Share = part ÷ whole × 100. About 14 percent of people put on slave ships died before landing.',
      'A multiple is the later number divided by the earlier one: the world grew about eightfold since 1800.',
      'Compare rates and shares, not raw counts, when the sizes differ.',
      'Read a graph’s axes, starting value, time span and maker before trusting it.',
    ],
    words: [
      { term: 'percentage', means: 'a share written out of one hundred' },
      { term: 'rate', means: 'an amount compared with a base, such as deaths per thousand' },
      { term: 'axis', means: 'the labeled line along the side or bottom of a graph' },
      { term: 'estimate', means: 'a careful best guess when an exact count is not known' },
    ],
    homework: {
      deed: 'Find one historical graph and test it with four checks',
      how: '1) Find a graph about a historical topic in a textbook, news article or a site like Our World in Data. 2) Write down what each axis measures, whether the vertical axis starts at zero, the time span, and who made it. 3) Work out one percentage or multiple from its numbers, showing the division. 4) Write two sentences on whether you trust the graph and why.',
      link: 'https://ourworldindata.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hist102-9',
    title: 'On the job: a museum label for a silver coin',
    minutes: 14,
    goals: [
      'Read an object record and pull out what a label can honestly say',
      'Write a short label for visitors that opens on what they can see',
      'Send the label to a curator with its sources and open questions',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. People are paid to use history every day. First: a museum. A curator at a small historical society has emailed you a request.',
        board: {
          title: 'HIST 102 · Lesson 9: A museum label',
          lines: [
            'The request: a label of about 90 words for one coin',
            'The tools: an object record and a label template',
            'The result: a label, sent to the curator with its sources',
          ],
        },
      },
      { say: 'Here is her message: “A family donated a silver coin found in a farmhouse. Can you write the label for the case? About ninety words. Keep it plain.”' },
      {
        say: 'Museums keep an object record for every item. It is the file you read before you write a word. This one is a made-up case, but the form is real.',
        board: {
          title: 'The object record (this case)',
          lines: [
            'Object: silver coin, eight reales',
            'Date and place: 1773, minted in Mexico City',
            'Material: silver. Donor: a local family; found in a farmhouse',
            'Condition: worn, edge clipped',
          ],
        },
      },
      { say: 'Everything you write has to rest on the record or a reliable source. The record does not say who carried the coin here, so the label cannot either.' },
      { say: 'Now the history from Unit 1. Eight-reales coins, called pieces of eight, were used as money across the world, and in the U.S. into the 1850s.' },
      {
        say: 'Labels have rules, and visitors give each one only a few seconds. Writers follow a short list.',
        board: {
          title: 'Label rules of thumb',
          lines: [
            'About 50 to 100 words; one big idea',
            'Open with what the visitor can see',
            'Plain words; no jargon without a gloss',
            'Active verbs: “miners dug,” not “silver was extracted”',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening sentence is best for the coin’s label?',
          replies: ['Numismatic analysis indicates fiscal circulation patterns.', 'This worn silver coin once paid for goods on three continents.', 'Many coins exist in the world.'],
          right: 1,
          why: 'It starts with what the visitor sees and promises a story. The first is jargon, and the third says nothing about this coin.',
        },
      },
      { say: 'Ethics next. Spanish American silver was dug in brutal conditions, often by forced Indigenous laborers, above all at Potosí. A fair label says so.' },
      {
        say: 'Be careful with claims. This coin’s mine is unknown, so say “silver like this was mined,” not “this came from Potosí.” Match claim to evidence.',
        board: {
          title: 'Say only what you can support',
          lines: [
            'Known: minted 1773 in Mexico City (the record)',
            'Known in general: Spanish American silver cost miners dearly',
            'Unknown: this coin’s mine, and its route to the farmhouse',
          ],
        },
      },
      {
        lab: {
          title: 'The demonstration table: read the object record',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid the coin’s record beside a box of other labels, so you can see what makes a good one.',
          steps: [
            {
              do: 'Read the record',
              see: 'Object, date, mint place, donor and condition are all filled in. One line is empty: how the coin reached the farmhouse.',
            },
            {
              do: 'Choose what the label can claim',
              ask: 'Which sentence is safe to put on the label?',
              replies: ['A Spanish colonial coin, minted in Mexico City in 1773', 'A pirate hid this coin in the farmhouse', 'This silver came from the Potosí mountain'],
              right: 0,
              why: 'Only the first rests on the record. The pirate and the mountain are guesses that look like facts once they are printed on a wall.',
            },
            {
              do: 'Check the length of a draft',
              ask: 'A draft runs 240 words. What should you do?',
              replies: ['Leave it, because visitors like detail', 'Cut it to one big idea of about 90 words', 'Set it in smaller type to fit'],
              right: 1,
              why: 'Visitors read labels standing up. Choose the one idea that matters and cut the rest. Extra detail can go on a website or handout.',
            },
            {
              do: 'Check the access',
              see: 'Dara points to the sign rules: large type, strong contrast, a text version online and the label’s height placed so a seated visitor can read it.',
            },
          ],
          record: 'In your own words: what is one thing the label must leave out because it is not known?',
          after: 'Good. Leaving out what you do not know is part of the craft.',
        },
      },
      { say: 'A label is also a promise. If a visitor repeats it to a friend, it must still be true. That is why curators check each sentence twice.' },
      { say: 'Reviewers read labels aloud to see if they flow. Try it: if you stumble, the sentence is too long. Cut it in two.' },
      { say: 'Credit matters too. A label ends with a credit line, such as “Gift of the family,” and a good one never claims more than the record shows.' },
      {
        check: {
          ask: 'The record says nothing about a pirate. A coworker says “Pirates make a better story.” What should you do?',
          replies: ['Add the pirate and hope', 'Leave the claim out, and tell the story the record supports', 'Add the pirate in small type'],
          right: 1,
          why: 'Invented history in a museum case becomes “fact” for visitors. A plain true story, told well, is the job.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a museum label stick to one idea and to claims the record supports?',
          look: ['visitor', 'seconds', 'record', 'evidence', 'idea'],
          model: 'Visitors read standing up and give a label a few seconds, so it needs one clear idea. And because people trust what is on a museum wall, every claim has to rest on the record or a reliable source, never a guess.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the coin’s label',
          kind: 'write',
          prompt: 'Write the label in four to seven sentences, about 60 to 110 words. Open on what visitors see. Use silver and the year 1773, and invent no pirates or mines.',
          starter: 'Numismatic analysis of this specimen indicates that very amazing monetary exchange occurred.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 60 and 110 words', words: [60, 110] },
            { name: 'Mentions silver', uses: 'silver', flags: 'i' },
            { name: 'Gives the year 1773', uses: '1773' },
            { name: 'Mentions Mexico or Spain', uses: 'Mexico|Spain|Spanish', flags: 'i' },
            { name: 'No hype words', lacks: '\\b(very|amazing|incredible|fascinating)\\b', flags: 'i' },
            { name: 'Does not invent a pirate', lacks: 'pirate', flags: 'i' },
          ],
          hints: [
            'Begin with what a visitor can see, like a worn silver coin.',
            'Say what it was, when and where it was minted, and how far such coins traveled.',
            'End with the donor in a plain sentence, and keep to what the record supports.',
          ],
          solution: 'This worn silver coin was minted in Mexico City in 1773. It is worth eight reales, and coins like it, called pieces of eight, were used as money from Europe to China. They were still accepted in the United States in the 1850s. Silver like this was mined by hard and dangerous labor, some of it forced. A local family found the coin in a farmhouse and gave it to the museum. It shows how far world trade once reached into this town.',
          review: 'Look for a label that opens on what visitors see, keeps to claims the record supports, mentions the mining labor fairly and stays within about ninety words. Praise plain active verbs.',
          after: 'That is a museum label: one idea, plain words and nothing you cannot support.',
        },
      },
      {
        say: 'Last, the handoff. Email the curator the label, the sources you used and the one thing you were unsure of. Keep it short and complete.',
        board: {
          title: 'The handoff email',
          lines: [
            '1. The label, pasted in',
            '2. Sources: the object record, one reference book or site',
            '3. One open question: how did the coin reach the farmhouse?',
            '4. Ask: “Could you check the labor sentence before it prints?”',
          ],
        },
      },
    ],
    recap: [
      'Read the object record first. A label may claim only what the record or a reliable source supports.',
      'Open on what the visitor can see; use one big idea, plain words and about 50 to 100 words.',
      'Be fair about the human cost of silver mining, and say “silver like this,” not guesses about this coin.',
      'Send the label with its sources and one open question for the curator.',
    ],
    words: [
      { term: 'curator', means: 'the person who cares for a museum’s collection and decides what it shows' },
      { term: 'object record', means: 'the file that describes an object: what it is, its date, maker, source and condition' },
      { term: 'provenance', means: 'the documented history of who owned an object and where it has been' },
      { term: 'label', means: 'the short text beside an object that tells visitors what it is and why it matters' },
      { term: 'gloss', means: 'a short plain explanation of a hard word, given right where the word appears' },
    ],
    homework: {
      deed: 'Write a label for an object in your home and send it to someone',
      how: '1) Pick one object in your home that is old or has a story: a coin, a tool, a photo, a dish. 2) Write its object record: what, when, where from, who gave it to you, its condition, and one line saying what you do not know. 3) Write a 60 to 100 word label that opens on what a visitor sees and claims only what you can support. 4) Email or text the label and your sources to a friend or relative and ask what was unclear. Keep the record and the label.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hist102-10',
    title: 'On the job: fact-checking a historical claim',
    minutes: 13,
    goals: [
      'Break a claim into parts and check each against good sources',
      'Rate a claim honestly and show the evidence for the rating',
      'Write a short fact-check and the note an editor needs',
    ],
    steps: [
      {
        say: 'Newsrooms, schools and websites all need people who can check history before it goes public. You are the checker. An editor has sent you a message.',
        board: {
          title: 'HIST 102 · Lesson 10: Fact-checking a claim',
          lines: [
            'The request: check one claim by 4 p.m.',
            'The tools: a source log, a librarian, reliable references',
            'The result: a verdict, the evidence and a source list',
          ],
        },
      },
      { say: 'The message reads: “A reader posted that Columbus proved the Earth was round. Can we run that as a fun fact? Please check it first.”' },
      {
        say: 'Step one: split the claim into parts you can check. A sentence that sounds like one claim usually hides two or three.',
        board: {
          title: 'Break the claim apart',
          lines: [
            'A: Before 1492, people believed the Earth was flat',
            'B: Columbus’s voyage proved it was round',
            'Check A and B separately; either may fail',
          ],
        },
      },
      { say: 'Step two: choose where to look. Try a reference librarian, a reputable encyclopedia, and university or museum history pages. Skip unsourced posts.' },
      {
        say: 'Keep a source log as you work: the claim, the source, its date and what it says. If you cannot trace a fact to a source, it is not yet checked.',
        board: {
          title: 'A source log, one row per source',
          lines: [
            'Claim checked | Source and date | What it says',
            'Check against two independent sources if you can',
            'Mark each: supports, contradicts or silent',
          ],
        },
      },
      { say: 'The evidence: Greek scholars knew the Earth was round, and Eratosthenes estimated its size around 240 BCE. Educated Europeans in 1492 knew it too.' },
      { say: 'The real dispute was size. Columbus thought the Earth smaller than most experts did, so Asia seemed close. He was wrong and reached the Caribbean.' },
      {
        check: {
          ask: 'Part B says Columbus’s voyage proved the Earth was round. Does it?',
          replies: ['Yes, since he sailed west and landed', 'No, because he did not sail around the world, and the roundness was already known', 'Yes, because the Church had denied it'],
          right: 1,
          why: 'His voyage ended in the Caribbean. It did not circle the globe, and educated people already accepted a round Earth. The proof of circling came with the Magellan expedition, 1519–1522.',
        },
      },
      { say: 'How did the myth spread? A popular 1828 Columbus biography by Washington Irving helped, and textbooks repeated it. An old myth can still be false.' },
      {
        say: 'Step three: rate the claim. Pick a plain scale and use it the same way every time, and explain the rating in the text.',
        board: {
          title: 'A plain rating scale',
          lines: [
            'Accurate: checked and true',
            'Partly true: true with a missing piece',
            'Misleading: true facts, false impression',
            'False: contradicted by good evidence',
          ],
        },
      },
      {
        solve: {
          title: 'Check the gap in time',
          prompt: 'Eratosthenes estimated the Earth’s size around 240 BCE. About how many years before Columbus’s 1492 voyage was that? Just add the two numbers; the missing year zero changes the answer by one year, which does not matter here.',
          answer: 1732,
          tolerance: 15,
          unit: 'years',
          hints: ['A BCE year counts back from year 1, so add it to the CE year.', '240 + 1492 = ?'],
          solution: '240 + 1492 = 1,732 years (1,731 if you count the missing year zero; “about” is what matters). The Greeks measured the Earth’s size nearly seventeen and a half centuries before Columbus sailed.',
          after: 'So the idea of a round Earth was ancient, and the myth is about people’s ignorance, not the facts.',
        },
      },
      {
        check: {
          ask: 'You find only one website that backs a claim, and it names no source. What is your next move?',
          replies: ['Rate it accurate', 'Find a second reliable source before rating it', 'Rate it false, since the site is unknown'],
          right: 1,
          why: 'One unsourced page proves nothing either way. Find independent, sourced references, then rate the claim from that evidence.',
        },
      },
      { say: 'Be careful with tone. Say the claim is a myth, not that the reader is a fool. Most people repeat what they were taught in school.' },
      { say: 'Ethics: show your work. Say what you checked, what you could not, and fix mistakes openly. If a published check turns out wrong, publish a correction.' },
      {
        note: {
          prompt: 'Pick a historical claim you have heard (“people thought…”). Split it into two parts you could check, and say where you would look first.',
          example: 'Claim: Vikings wore horned helmets. Parts: they wore them in battle; the image came from somewhere. First look: a museum’s page on Viking helmets.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the fact-check',
          kind: 'write',
          prompt: 'Write the check in four to eight sentences, 60 to 140 words. Give a verdict, the evidence (use Eratosthenes and size), and your sources.',
          starter: 'Columbus proved the Earth was round, and everyone believed it was flat.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Gives a verdict', uses: 'verdict|misleading|false|myth', flags: 'i' },
            { name: 'Names Eratosthenes or the Greeks', uses: 'Eratosthenes|Greek', flags: 'i' },
            { name: 'Mentions the Earth’s size', uses: 'size|smaller|circumference', flags: 'i' },
            { name: 'Lists a source', uses: 'source', flags: 'i' },
          ],
          hints: [
            'Open with the verdict in a few words, like “Verdict: false.”',
            'Then give the evidence: who already knew the Earth was round, and what the real argument was about.',
            'End with the sources you used, in one sentence.',
          ],
          solution: 'Verdict: false. The claim that Columbus proved the Earth was round is a myth. Educated Europeans in 1492 already knew the Earth was round, and Greek scholars such as Eratosthenes had estimated its size about 1,700 years earlier. The real argument was about size: Columbus thought the Earth was smaller than most experts did, so Asia seemed close. His voyage ended in the Caribbean and did not circle the globe. Sources: a university history page and an encyclopedia entry, both checked with a librarian.',
          review: 'Look for a clear verdict, evidence that separates the two parts of the claim, accurate facts and a named source. Praise a sentence that says what is still uncertain.',
          after: 'That is a fact-check: a verdict, evidence anyone can follow, and sources.',
        },
      },
      {
        say: 'Then the note to the editor. Give the verdict first, the one-line reason, and the links, so she can decide in thirty seconds whether to run the post.',
        board: {
          title: 'The note to the editor',
          lines: [
            'Verdict first: “False. Do not run as is.”',
            'One-line reason: the Earth’s roundness was already known',
            'Offer: “I can write a short explainer of the real story”',
          ],
        },
      },
    ],
    recap: [
      'Split a claim into parts, check each, and keep a source log.',
      'Educated people in 1492 knew the Earth was round. The real argument was about its size.',
      'Rate a claim on a plain scale and explain the rating with evidence.',
      'Give the editor the verdict first, then the reason, then the sources. Correct mistakes openly.',
    ],
    words: [
      { term: 'fact-check', means: 'a careful test of whether a claim is true, using reliable sources' },
      { term: 'source log', means: 'a list of what you checked, where, when and what it said' },
      { term: 'myth', means: 'a widely believed story that is not true' },
      { term: 'independent sources', means: 'sources that did not copy from each other' },
      { term: 'correction', means: 'a public notice that fixes an earlier mistake' },
    ],
    homework: {
      deed: 'Fact-check one history claim and write up the verdict',
      how: '1) Pick a claim about history you have heard or seen online (not a political one; a myth about a person or an invention works well). 2) Split it into two parts. 3) Find two reliable sources (a library reference book, an encyclopedia, a museum or university page) and log each: source, date, what it says. 4) Rate the claim on the four-step scale and write four to six sentences of evidence. 5) Save it as a page you could hand to an editor.',
      link: 'https://www.loc.gov/ask-a-librarian/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hist102-11',
    title: 'On the job: planning a history lesson for a class',
    minutes: 13,
    goals: [
      'Write a learning objective with a verb that can be checked',
      'Lay out a short lesson with a hook, a source and a way to check learning',
      'Hand a teacher a one-page plan and a clear note',
    ],
    steps: [
      {
        say: 'Teachers use world history every day. You are a student teacher, and Ms. Okoye, who teaches 8th grade social studies, has given you a job.',
        board: {
          title: 'HIST 102 · Lesson 11: Planning a lesson',
          lines: [
            'The request: a 20-minute lesson on the Industrial Revolution',
            'The tools: standards, a plan template, a primary source',
            'The result: a one-page plan and a note to your mentor',
          ],
        },
      },
      { say: 'Her message: “Can you plan twenty minutes on the Industrial Revolution? One question to think about, and a way to see who got it.”' },
      { say: 'Start with the target. In the U.S., each state sets learning standards, and teachers plan toward them. Always check your own state’s list.' },
      {
        say: 'Many states build history standards on an inquiry model, like the national C3 Framework. It starts with a question.',
        board: {
          title: 'Plan backwards from the question',
          lines: [
            '1. Question students will investigate',
            '2. Objective: what they can DO by the end',
            '3. Evidence: a source they will read',
            '4. Check: how you will see who got it',
          ],
        },
      },
      { say: 'Our question: did factory work make life better for families in 1800s Britain? Real evidence points both ways, so students must use it.' },
      {
        say: 'The objective must name something a student can do. “Understand” cannot be seen. Use verbs like explain, compare, list, or identify.',
        board: {
          title: 'Objectives that can be checked',
          lines: [
            'Weak: “Students will understand the factory system.”',
            'Better: “Students will explain two effects of factory work.”',
            'Verbs to use: explain, compare, identify, give evidence',
          ],
        },
      },
      {
        check: {
          ask: 'Which objective can a teacher actually check?',
          replies: ['Students will appreciate the Industrial Revolution.', 'Students will be able to explain two effects of factories, citing a source.', 'Students will know about industry.'],
          right: 1,
          why: 'It names a visible action, explaining, and a standard of evidence. “Appreciate” and “know about” cannot be observed in a classroom.',
        },
      },
      { say: 'Check the reading level of any source. If half the class cannot read it in five minutes, trim it or add a few glossed words.' },
      { say: 'Next, the hook. Three minutes: show a short fact or an image, such as the steam engine, and ask a question that gets every student guessing.' },
      { say: 'Then the source. Choose a short primary source, such as a photograph or a worker’s account from a library site, short enough for every student.' },
      {
        say: 'Ethics for a teacher: be accurate, give more than one perspective, and treat hard topics, like child labor, with care for the age of the students.',
        board: {
          title: 'A teacher’s rules for hard topics',
          lines: [
            'Accurate facts, with sources you can show',
            'More than one perspective on a debated question',
            'Age-appropriate: tell the truth without lingering on horror',
          ],
        },
      },
      {
        solve: {
          title: 'Budget the minutes',
          prompt: 'A class period is 45 minutes. Your plan uses 5 for the hook, 10 for a mini-lesson and 20 for the source activity. How many minutes are left for the check and closing?',
          answer: 10,
          unit: 'minutes',
          hints: ['Add up the minutes already planned.', '45 − (5 + 10 + 20) = ?'],
          solution: '5 + 10 + 20 = 35 minutes planned. 45 − 35 = 10 minutes for the check and closing. Leave room, because lessons always run late.',
          after: 'Ten minutes is a good cushion for the exit question.',
        },
      },
      {
        check: {
          ask: 'You planned 25 minutes of talking for a 20-minute lesson. What is the best fix?',
          replies: ['Talk faster', 'Cut to one main idea and give students something to do', 'Skip the check at the end'],
          right: 1,
          why: 'One idea and an active task fit the time and teach more. Rushing, or dropping the check, leaves you not knowing what students learned.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why plan a lesson backwards from a question and a checkable objective?',
          look: ['question', 'objective', 'check', 'evidence', 'students'],
          model: 'Starting from the question and a checkable objective tells you what evidence students need and how you will know who learned it. Then the hook, the source and the activity all point at the same goal, so no time is wasted.',
        },
      },
      { say: 'Plan for the student who finishes early and the one who struggles. A second question and a word list cost you five minutes and help both.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the objective and the exit question',
          kind: 'write',
          prompt: 'Write one objective that starts with “Students will be able to” and uses a checkable verb, then one exit question for the 8th graders. Use the words factory and evidence.',
          starter: 'Students will understand the Industrial Revolution.',
          tests: [
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: 'Between 30 and 100 words', words: [30, 100] },
            { name: 'Starts with “Students will be able to”', uses: 'Students will be able to', flags: 'i' },
            { name: 'Avoids “understand”', lacks: 'understand', flags: 'i' },
            { name: 'Contains a question', uses: '\\?' },
            { name: 'Uses the word factory', uses: 'factory', flags: 'i' },
            { name: 'Uses the word evidence', uses: 'evidence', flags: 'i' },
          ],
          hints: [
            'Choose a verb you can see, like explain or compare.',
            'Name the topic: how factory work changed a family’s day.',
            'End with a short question that asks for a reason and evidence.',
          ],
          solution: 'Students will be able to explain two ways factory work changed a family’s day in Britain in the 1800s, using evidence from a source. Exit question: What is one way factory work changed a family’s life, and what evidence from today’s source shows it?',
          review: 'Look for a verb a teacher could observe, a clear topic, and an exit question that asks for a reason supported by evidence rather than a yes or no.',
          after: 'That objective can be checked, which means you can know at the door who learned it.',
        },
      },
      {
        say: 'The handoff: a one-page plan with the question, the objective, the minutes, the source and the exit question, plus a short note to Ms. Okoye.',
        board: {
          title: 'The note to your mentor',
          lines: [
            '“Here is a plan for tomorrow’s 20 minutes, and the source.”',
            'Say what you are unsure of: reading level of the source',
            'Ask: “Could you look at the exit question first?”',
          ],
        },
      },
    ],
    recap: [
      'Plan backwards: a question, a checkable objective, a source, then a check.',
      'Write objectives with verbs you can see, such as explain or compare, never “understand.”',
      'Budget the minutes and leave room for the check; one main idea fits better than many.',
      'Be accurate, offer more than one perspective and handle hard topics with care for the age of the class.',
    ],
    words: [
      { term: 'learning objective', means: 'a sentence saying what students will be able to do by the end of a lesson' },
      { term: 'standards', means: 'the list of what students in a state should learn at each grade' },
      { term: 'exit question', means: 'a short question asked at the end of a lesson to see who learned it' },
      { term: 'primary source', means: 'a record made at the time, such as a photograph or a worker’s account' },
      { term: 'inquiry', means: 'learning by investigating a question with evidence' },
    ],
    homework: {
      deed: 'Plan a 15-minute mini-lesson and try it on a real person',
      how: '1) Pick one idea from this course. 2) Write a question, a checkable objective (“…will be able to…”) and an exit question. 3) Choose one short source, like a photo or a paragraph from a library site. 4) Write a minute-by-minute plan that fits 15 minutes. 5) Teach it to a willing friend or relative, ask the exit question, and write down what they answered and what you would change.',
      link: 'https://www.loc.gov/programs/teachers/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hist102-12',
    title: 'On the job: a records search for a family',
    minutes: 14,
    goals: [
      'Plan a records search from what a family already knows',
      'Name the main U.S. records and what each can and cannot tell you',
      'Report findings with sources, and say what is still unproven',
    ],
    steps: [
      {
        say: 'Archivists, librarians and genealogists help families find records. You are the researcher, and a client has come to the reading room with a question.',
        board: {
          title: 'HIST 102 · Lesson 12: A records search',
          lines: [
            'The request: when and where did my great-grandfather arrive?',
            'The tools: census, passenger lists, a research log',
            'The result: a short report with sources and gaps',
          ],
        },
      },
      { say: 'The client says: “Great-grandfather was born about 1895 in a village in Europe. He left after the First World War. We think he came through New York.”' },
      { say: 'Ask the client who else remembers. A second relative’s version of the story is a source too, and the two may differ in useful ways.' },
      { say: 'Start by writing down what you know and what you only think. Born “about 1895” is a clue, not a fact. Treat family stories as leads to test.' },
      {
        say: 'Then open a research log. Every search goes in: where you looked, what you searched for, and what you found, including a blank result.',
        board: {
          title: 'The research log',
          lines: [
            'Date | Source searched | Names and spellings tried',
            'Result: found, not found, or maybe',
            'Citation: enough to find it again',
          ],
        },
      },
      {
        say: 'The main records in the U.S. are few. Know what each one can tell you.',
        board: {
          title: 'Main U.S. records',
          lines: [
            'Census, every ten years since 1790: household, ages, birthplace',
            'Passenger lists: name, age, home town, ship, arrival port',
            'Naturalization papers: when he became a citizen',
            'Local records: marriage, church, military, city directory',
          ],
        },
      },
      { say: 'Order of work: start with what is closest to now, such as a census with the whole household, and step back one record at a time.' },
      { say: 'Many of these are free online through the National Archives and through FamilySearch, and your local library can help with paid sites.' },
      {
        say: 'Privacy rules matter. U.S. census records are held back for 72 years, so you can only read a census after that many years have passed.',
        board: {
          title: 'The 72-year rule',
          lines: [
            'A census is released 72 years after it was taken',
            'The 1940 census opened in 2012',
            'Recent records about living people need their permission',
          ],
        },
      },
      {
        solve: {
          title: 'When does a census open?',
          prompt: 'The 1940 census was taken in 1940, and the U.S. releases a census 72 years later. In what year did it open to the public?',
          answer: 2012,
          hints: ['Add 72 to the census year.', '1940 + 72 = ?'],
          solution: '1940 + 72 = 2012. The 1950 census followed in 2022. Plan which census years you can actually search.',
          after: 'Right. Knowing the rule keeps a client from waiting on a record that is not yet public.',
        },
      },
      {
        check: {
          ask: 'You find an arrival record that matches the name but gives age 19 when the family says he was 26. What do you do?',
          replies: ['Reject it, since the age is wrong', 'Keep it as a maybe, and look for a second record that agrees', 'Accept it, since the name matches'],
          right: 1,
          why: 'Ages and spellings in old records were often off. A name match with a conflict is a lead, not proof. Look for a second, independent record.',
        },
      },
      { say: 'A famous myth says officials at Ellis Island changed immigrants’ names. Historians find that clerks did not. Ship lists came from the home port.' },
      { say: 'Expect spelling trouble elsewhere: names copied by hand, respelled later. Try variants, and search by age, home town and ship, not name alone.' },
      {
        lab: {
          title: 'The timeline wall: the client’s story against the world',
          at: 2,
          intro: 'Come to the timeline wall. Dara has laid the client’s family notes along it, so we can see which world events touch the story.',
          steps: [
            {
              do: 'Read the family notes on the wall',
              see: 'The notes: born about 1895 in a village; left after the war; arrived by ship in the early 1920s; worked in a city factory.',
            },
            {
              do: 'Find the world event behind “after the war”',
              ask: 'Which war does the family mean, for a man born around 1895?',
              replies: ['The Cold War', 'The First World War, 1914–1918', 'The Haitian Revolution'],
              right: 1,
              why: 'A man born about 1895 was a young adult during the First World War. Many in Europe left for the U.S. in the years after it.',
            },
            {
              do: 'Check the law of 1924',
              ask: 'In 1924 the U.S. passed an immigration law that set strict quotas. Why does the arrival year matter to the search?',
              replies: ['It deleted all records', 'The rules and the records differ before and after 1924', 'It has no bearing at all'],
              right: 1,
              why: 'The 1924 Immigration Act changed who could enter and how, so an arrival in 1921 and one in 1925 would be recorded and understood differently.',
            },
            {
              do: 'Draft the search plan',
              see: 'The wall now shows the plan: look in the 1930 census for his household, then search passenger lists for a ship in the early 1920s, then naturalization papers.',
            },
          ],
          record: 'In your own words: how did a world event help you plan where to search?',
          after: 'World history is the map. The records are what you find when you follow it.',
        },
      },
      {
        check: {
          ask: 'The client wants a one-sentence answer: “He arrived at Ellis Island in 1921.” You have only a family story. What should the report say?',
          replies: ['That it is confirmed', 'That it is a family story still to be confirmed, and which records would confirm it', 'Nothing, because the story is probably wrong'],
          right: 1,
          why: 'A report separates what is proven from what is believed. Say which records would settle it, so the client can trust every line you did state.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do researchers log every search and look for a second record?',
          look: ['log', 'second', 'record', 'proof', 'conflict'],
          model: 'A log lets anyone repeat the search and shows what was already tried, even empty results. A second independent record matters because one record can have a mistake, so two that agree are much stronger proof.',
        },
      },
      { say: 'Finally, tell the client the truth about limits. Records burn, spellings vary, and some people were never counted. “Not found” is a real result.' },
      { pause: PAUSE },
    ],
    recap: [
      'List what is known and what is only a family story, then open a research log.',
      'Main U.S. records: the census, passenger lists, naturalization papers and local records.',
      'A census opens 72 years after it was taken, and records about living people need permission.',
      'Report what is proven, what is a lead, and which record would settle it.',
    ],
    words: [
      { term: 'genealogy', means: 'the study of family history and descent' },
      { term: 'census', means: 'an official count of the people of a country, taken regularly' },
      { term: 'research log', means: 'a record of every search you made and what it found' },
      { term: 'naturalization', means: 'the legal process by which an immigrant becomes a citizen' },
      { term: 'citation', means: 'a note that tells a reader exactly where to find a source' },
    ],
    homework: {
      deed: 'Start a research log on one fact about your own family',
      how: '1) Pick one fact about your family you would like to confirm: a place, a date or a move. 2) Write what you know and what is only a story. 3) Search two free sources, such as FamilySearch or the National Archives catalog, and log each search, even empty ones. 4) Write a short report: what is proven, what is a lead, and which record would settle it. Only look up your own relatives, and do not share details of living people.',
      link: 'https://www.archives.gov/research/genealogy',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hist102-13',
    title: 'Your project, step 1: plan an oral history',
    minutes: 13,
    goals: [
      'Choose a narrator and a focus that ties a life to world events',
      'Ask permission properly and explain how the recording will be used',
      'Write ten open questions and a plan for the day of the interview',
    ],
    steps: [
      {
        say: 'Unit 4 is your project, and you keep it. You will record an oral history: a real interview with someone whose life ran through the events we studied.',
        board: {
          title: 'HIST 102 · Lesson 13: Plan your oral history',
          lines: [
            'The project: interview one person, then write them up',
            'Step 1 (today): plan it',
            'Step 2: do the interview. Step 3: check and improve it',
            'Step 4: finish and show it',
          ],
        },
      },
      { say: 'An oral history is a recorded interview kept as a source. Historians use them because many lives never reach a book, and memory fades.' },
      {
        say: 'Choose your narrator: a relative, neighbor or family friend, an adult who is willing to talk for half an hour. Older is not required, only willing.',
        board: {
          title: 'Choosing a narrator',
          lines: [
            'Someone you can reach in person or by video',
            'Willing, and comfortable being recorded',
            'A life that touched the world events of this course',
          ],
        },
      },
      { say: 'Then choose one focus: moving to a new country or town, a job, school, or a war or a famine. One theme beats an entire life story in forty minutes.' },
      {
        say: 'Tie the focus to world history. If your narrator was born in 1950, then in 1989, when the Berlin Wall opened, they were thirty-nine.',
        board: {
          title: 'Link a life to the world',
          lines: [
            'Event year − birth year = age at the event',
            'Born 1950; Berlin Wall opens 1989: age 39',
            'List three world events from their decades to ask about',
          ],
        },
      },
      {
        solve: {
          title: 'How old were they?',
          prompt: 'Your narrator was born in 1948. How old were they in 1969, the year of the first moon landing?',
          answer: 21,
          unit: 'years old',
          hints: ['Subtract the birth year from the event year.', '1969 − 1948 = ?'],
          solution: '1969 − 1948 = 21. A person who was 21 in 1969 was a young adult then, so their memories of that year are firsthand.',
          after: 'Good. Now you can ask what they were doing when it happened.',
        },
      },
      { say: 'Do some quick background reading first, so your questions are informed. An hour on the era’s main events will make you a better listener.' },
      { say: 'Consent is not a formality. Before recording, tell them why, how it will be used, and that they may skip any question or stop at any time.' },
      {
        say: 'Ask in writing or on the phone. Say what you will do with the recording: write it up for a class, and whether you will share it beyond that.',
        board: {
          title: 'Consent checklist',
          lines: [
            'Tell them the purpose and who will hear or read it',
            'Ask permission to record, and get a yes before you press record',
            'They may stop, skip a question, or take something back',
            'Offer them a copy of what you make',
          ],
        },
      },
      {
        check: {
          ask: 'Your narrator says, “Fine, but I would rather not talk about the war years.” What do you do?',
          replies: ['Ask about them anyway, since that is the interesting part', 'Respect it, and plan your focus around other parts of their life', 'Skip the interview'],
          right: 1,
          why: 'Consent includes what they choose not to share. A good oral history works with what the narrator is willing to say, and people often say more later when they are not pushed.',
        },
      },
      { say: 'Recording rules: in person with permission is simple. Phone calls differ by state, and some require everyone’s consent, so get a clear yes.' },
      { say: 'Plan the day too: a quiet room, the phone charged, a test recording, your question list on paper and a glass of water for each of you.' },
      { say: 'Now the questions. Aim for about ten. Open questions begin with what, how or tell me about, and they cannot be answered with a yes or a no.' },
      {
        say: 'Also order them. Start easy, like where they grew up, move toward the focus, and end on a reflective question, such as what they want people to know.',
        board: {
          title: 'Building the question list',
          lines: [
            'Open: “Tell me about…”, “What do you remember about…”',
            'Order: easy start, focus in the middle, reflection last',
            'Avoid leading words: “Wasn’t it awful…?”',
            'Leave space to follow up on whatever they say',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is best for the start of an interview?',
          replies: ['Why was the war such a disaster?', 'Where did you grow up, and what was your street like?', 'You moved because of the war, right?'],
          right: 1,
          why: 'It is easy and open, so it warms the narrator up and gets them talking. The others are heavy, leading, or answerable with one word.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you ask consent first, and why use open questions instead of yes-or-no ones?',
          look: ['permission', 'record', 'open', 'story', 'stop'],
          model: 'Consent respects the narrator and tells them what the recording is for and that they can stop. Open questions invite stories and detail, while yes-or-no questions get one-word answers and can push the narrator toward what you expect.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the request to your narrator',
          kind: 'write',
          prompt: 'Write the message asking someone to be interviewed, four to seven sentences. Say it is an interview, that you will ask permission to record, how long it takes (minutes), and end with a question.',
          starter: 'Hey, I need to interview you for homework.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Says it is an interview', uses: 'interview', flags: 'i' },
            { name: 'Asks permission to record', uses: 'record', flags: 'i' },
            { name: 'Gives a length in minutes', uses: 'minutes', flags: 'i' },
            { name: 'Offers a way out', uses: 'stop|skip|comfortable|any time|anytime', flags: 'i' },
            { name: 'Ends with a question', uses: '\\?\\s*$' },
          ],
          hints: [
            'Say who you are and what the project is for, in one sentence.',
            'Say how long it will take, and ask permission to record.',
            'Tell them they can stop or skip anything, then ask when would suit them.',
          ],
          solution: 'Hi Grandma, I am taking a history class and I would love to interview you about your life, especially the years when you first moved here. It would take about forty minutes. With your permission I would like to record it on my phone, and you can stop or skip any question at any time. I will show you what I write before anyone else sees it. Would Sunday afternoon work for you?',
          review: 'Look for a warm, clear request that says what the project is, how long it takes, that recording needs permission and that the narrator may stop. Praise a promise to share the result with them.',
          after: 'That message respects their time and their choice. Send it today, in real life.',
        },
      },
    ],
    recap: [
      'Choose a willing narrator and one focus, and tie their life to world events with a birth year and an event year.',
      'Ask permission in plain words: purpose, use, recording, and the right to stop or skip.',
      'Write about ten open questions: easy first, the focus in the middle, a reflection last.',
      'Plan the day: quiet place, phone charged, a test recording and your list.',
    ],
    words: [
      { term: 'oral history', means: 'a recorded interview kept as a source about the past' },
      { term: 'narrator', means: 'the person being interviewed' },
      { term: 'consent', means: 'a clear yes, given freely, after knowing how something will be used' },
      { term: 'open question', means: 'a question that invites a story and cannot be answered with yes or no' },
      { term: 'focus', means: 'the one theme an interview is built around' },
    ],
    homework: {
      deed: 'Choose a narrator, ask permission and write ten questions',
      how: '1) Choose one adult you can talk to: a relative, neighbor or family friend. 2) Pick one focus (a move, a job, school, a year they remember) and list three world events from their lifetime that touch it, with their age at each. 3) Send them your request message and get a yes, with a time. 4) Write ten open questions, easy first, focus in the middle and a reflective one last. 5) Keep the message, their reply and the question list.',
      link: 'https://www.loc.gov/programs/american-folklife-center/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hist102-14',
    title: 'Your project, step 2: conduct the interview',
    minutes: 13,
    goals: [
      'Set up a recording and open it with the details a historian needs',
      'Ask open questions and follow up without leading',
      'Close, label and back up the recording so it is safe',
    ],
    steps: [
      {
        say: 'Today you do the work. By the end of this lesson’s homework you will have a recorded interview, which is a primary source no one else has.',
        board: {
          title: 'HIST 102 · Lesson 14: Conduct the interview',
          lines: [
            'Set up: quiet, charged, a test recording',
            'Ask: open questions, then follow-ups',
            'Close: thank, label, back up',
          ],
        },
      },
      { say: 'First check your gear. Use your phone’s voice recorder near the narrator, record ten seconds and play it back. Fix a noisy room now.' },
      {
        say: 'Begin the recording with a spoken label: your name, the narrator’s name, the date and the place. It saves the recording if the file name is ever lost.',
        board: {
          title: 'The spoken label',
          lines: [
            '“This is [your name], interviewing [narrator’s name]',
            ' on [date], at [place], for a history project.”',
            'Then: “Do I have your permission to record?” Wait for yes',
          ],
        },
      },
      { say: 'Take brief notes while they talk, just names and places to look up, so your eyes stay on the narrator. The recording keeps everything else.' },
      { say: 'Start with the easy questions, as you planned. People settle in after the first ten minutes. Do not rush to the heavy parts.' },
      {
        say: 'Listening is the real skill. Let them finish. Count to four in your head before you speak, because silence often invites the best part of the story.',
        board: {
          title: 'Follow-ups that work',
          lines: [
            '“Can you tell me more about that?”',
            '“What did that look like?” or “What did it sound like?”',
            '“How did you feel when it happened?”',
            '“What happened next?”',
          ],
        },
      },
      {
        check: {
          ask: 'Your narrator pauses for four seconds in the middle of a story. What is best?',
          replies: ['Jump in with your next question', 'Wait quietly a moment, then say “And then?”', 'Suggest what she probably felt'],
          right: 1,
          why: 'A pause is often a person gathering a memory. Waiting a moment, then a short prompt, lets the story continue in their own words.',
        },
      },
      { say: 'Avoid leading questions. “Wasn’t that terrible?” tells them what to feel. “How did you feel?” lets them say it, and the answer is the source you want.' },
      {
        lab: {
          title: 'The demonstration table: practice questions',
          at: 0,
          intro: 'Come to the demonstration table. Dara will play two short practice interviews and you will judge the questions.',
          steps: [
            {
              do: 'Listen to the first interviewer',
              see: 'The interviewer asks, “You hated leaving your village, didn’t you?” The narrator answers, “Well… yes.” The recording ends there.',
            },
            {
              do: 'Judge the question',
              ask: 'What is wrong with that question?',
              replies: ['It is too long', 'It leads the narrator toward one answer', 'It is about the past'],
              right: 1,
              why: 'The interviewer supplied the feeling, and the narrator just agreed. We learn what the interviewer thought, not what happened.',
            },
            {
              do: 'Listen to the second interviewer',
              see: 'This one asks, “What was it like leaving your village?” The narrator talks for two minutes about the cart, the cold and her mother’s hands.',
            },
            {
              do: 'Pick the better follow-up',
              ask: 'The narrator says “my mother’s hands.” Which follow-up is best?',
              replies: ['Was your mother kind?', 'What do you remember about her hands?', 'Where did your mother grow up?'],
              right: 1,
              why: 'It stays with the detail the narrator offered and asks for more. Details like this make an oral history worth keeping.',
            },
          ],
          record: 'In your own words: what makes a follow-up question good?',
          after: 'Stay with their words. The best questions come from listening, not from your list.',
        },
      },
      { say: 'Keep your own stories short. It is tempting to share, but this is their time. A nod and a smile tell them you are listening.' },
      { say: 'Do not argue or correct them during the interview. If a date sounds off, note it quietly. We will check facts in the next lesson, not at the table.' },
      { say: 'Hard memories can come up. If the narrator is upset, slow down, offer to pause or stop, and let them decide. No project is worth their distress.' },
      {
        say: 'Keep an eye on time. Forty to forty-five minutes is plenty. People tire, and so does a listener. Finish with the reflection question you saved.',
        board: {
          title: 'Closing the interview',
          lines: [
            'Last question: “What would you want people to know?”',
            'Say thank you on the recording, then stop it',
            'Ask: “Is there anything I should have asked?”',
          ],
        },
      },
      {
        solve: {
          title: 'Plan the minutes',
          prompt: 'You have 45 minutes. Warm-up takes 5. You plan 8 main questions at 4 minutes each. How many minutes are left for follow-ups and closing?',
          answer: 8,
          unit: 'minutes',
          hints: ['Multiply the questions by the minutes each.', '45 − 5 − (8 × 4) = ?'],
          solution: '8 × 4 = 32 minutes of questions. 5 + 32 = 37. 45 − 37 = 8 minutes left for follow-ups and closing.',
          after: 'Eight spare minutes is about right. Interviews usually run over.',
        },
      },
      { say: 'Afterward, save the file at once. Name it clearly, like lastname-firstname-2026-12-05, and copy it to a second place.' },
      {
        check: {
          ask: 'After the interview, where should the recording be?',
          replies: ['Only on your phone, since it is saved there', 'Copied to a second place and named so you can find it', 'Deleted once you take notes'],
          right: 1,
          why: 'A phone can be lost or wiped. Two copies and a clear name protect a source that cannot be re-made. Never delete the original.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you wait during a pause and ask open follow-ups rather than leading questions?',
          look: ['pause', 'story', 'own words', 'leading', 'detail'],
          model: 'A pause is the narrator gathering a memory, and waiting lets them finish in their own words. Open follow-ups stay with the details they offer, while leading questions put your guess in their mouth, so the recording shows what you thought rather than what happened.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix the leading questions',
          kind: 'write',
          prompt: 'Rewrite these into three open questions: “Wasn’t it terrible when the factory closed? Didn’t you hate moving? You were scared, weren’t you?” Write three questions, each ending with a question mark.',
          starter: 'Wasn’t it terrible when the factory closed? Didn’t you hate moving? You were scared, weren’t you?',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 15 and 70 words', words: [15, 70] },
            { name: 'Three or four question marks', count: '\\?', min: 3, max: 4 },
            { name: 'Uses open question words', uses: 'what|how|tell me|describe', flags: 'i' },
            { name: 'No “wasn’t”, “didn’t” or “weren’t”', lacks: 'wasn.t|didn.t|weren.t|isn.t', flags: 'i' },
            { name: 'No “right?” tag', lacks: 'right\\?', flags: 'i' },
          ],
          hints: [
            'Start each with what, how or tell me about, not a verb like wasn’t.',
            'Name the same topic, such as the factory closing, but leave the feeling to the narrator.',
            'Keep each question short, and end each with a question mark.',
          ],
          solution: 'What do you remember about the day the factory closed? How did you feel about the move? What was that whole time like for you?',
          review: 'Look for three questions that are open, name the topic but not the feeling, and invite a story. Praise any that follow the narrator’s own words.',
          after: 'Those three could start a whole interview. Use ones like them.',
        },
      },
    ],
    recap: [
      'Check the gear, then start the recording with a spoken label and permission.',
      'Ask open questions and follow up on the details the narrator offers. Wait through pauses.',
      'Do not lead, argue or correct. If it gets hard, offer to stop.',
      'Thank them, name the file clearly and save it in two places.',
    ],
    words: [
      { term: 'leading question', means: 'a question that suggests the answer the asker expects' },
      { term: 'follow-up', means: 'a question that builds on what the narrator just said' },
      { term: 'primary source', means: 'a firsthand record created at the time or by someone who was there' },
      { term: 'backup', means: 'a second copy kept somewhere else in case the first is lost' },
    ],
    homework: {
      deed: 'Conduct and record your interview, then back it up',
      how: '1) Choose a quiet place and test your phone’s recorder for ten seconds. 2) Start the recording with your spoken label and ask permission again on tape. 3) Run your ten questions, follow up on details, wait through pauses, and keep to 30 to 45 minutes. 4) Thank them, stop, and ask what you missed. 5) Name the file, copy it to a second place, and jot five lines of notes on what stood out. Keep the recording and notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hist102-15',
    title: 'Your project, step 3: check and improve it',
    minutes: 13,
    goals: [
      'Say what memory does well as a source and where it needs checking',
      'Check three facts from your interview against an independent source',
      'Build a timeline of their life against world events and spot gaps',
    ],
    steps: [
      {
        say: 'You have a recording. Now treat it like a historian: not as the whole truth, and not as worthless, but as a source to check and to understand.',
        board: {
          title: 'HIST 102 · Lesson 15: Check and improve',
          lines: [
            'What memory does well, and where it slips',
            'Check three facts against another source',
            'Timeline: their life beside world events',
          ],
        },
      },
      { say: 'Memory is strong on how an event felt and what it was like: smells, voices, daily routines. It is weaker on exact dates and sequences.' },
      { say: 'A person who tells the same story the same way for fifty years is not lying. Familiar stories get smoother, and that smoothing is itself worth noting.' },
      { say: 'Memory also reshapes with time. People merge two events, remember a date a year off, or adopt a story heard in the family. This is normal, not lying.' },
      {
        say: 'So never write “wrong.” Write “the record gives a different date.” You respect the person and the evidence at the same time.',
        board: {
          title: 'What oral history is best for',
          lines: [
            'Strong: experience, feeling, daily life, who did what',
            'Check: dates, names, numbers, the order of events',
            'Say “the record says” rather than “you were wrong”',
          ],
        },
      },
      {
        say: 'Your method: play the recording once through. Mark checkable facts: a year, a place, a business, an event. Pick three to verify.',
        board: {
          title: 'Choose three checkable facts',
          lines: [
            'A date: “We moved in 1962”',
            'A place or institution: “the mill on Front Street”',
            'A public event: “the flood the year I turned ten”',
          ],
        },
      },
      {
        check: {
          ask: 'Which statement from an interview is easiest to check against another source?',
          replies: ['“It was the happiest summer of my life.”', '“The flood hit our town in 1972.”', '“My father was a quiet man.”'],
          right: 1,
          why: 'A public event with a year can be checked against newspapers, archives and weather records. Feelings and character are exactly what the interview alone can give you.',
        },
      },
      { say: 'Check with a second, independent source. If both of your sources copied from one article, you have one source, not two.' },
      { say: 'Where to check: a local library, a newspaper archive, a historical society, the National Archives, or a reliable reference. A librarian will help you.' },
      {
        lab: {
          title: 'The timeline wall: test a memory',
          at: 2,
          intro: 'Come to the timeline wall. Dara has pinned one narrator’s story along it so we can test it against world events.',
          steps: [
            {
              do: 'Read the narrator’s note',
              see: 'Rosa, born 1952, says she watched the first moon landing on a neighbor’s television “when I was about ten.”',
            },
            {
              do: 'Check the date',
              ask: 'The first moon landing was in July 1969. How old was Rosa, born in 1952?',
              replies: ['About 7', 'About 17', 'About 27'],
              right: 1,
              why: '1969 − 1952 = 17, so Rosa was seventeen, not ten. The memory is real, but the age has drifted.',
            },
            {
              do: 'Choose how to write it',
              ask: 'How should your write-up handle this?',
              replies: ['Say Rosa was wrong and was ten', 'Report she watched the landing and note she would have been about seventeen', 'Leave the landing out'],
              right: 1,
              why: 'The event and her memory of it are valuable. You state the checked age plainly, without blaming her, and the story stays whole.',
            },
            {
              do: 'Pin the checked fact',
              see: 'The card is pinned with a note: “Checked: moon landing, July 1969, age 17.” Next to it, an open question: “Whose television?”',
            },
          ],
          record: 'In your own words: why is “the record gives a different age” better than “she was wrong”?',
          after: 'Gentle and exact. That is how oral historians keep both the person and the evidence.',
        },
      },
      {
        solve: {
          title: 'Check an age',
          prompt: 'A narrator born in 1941 says she was twelve when a famous event happened in 1957. Her actual age in 1957 was 16. By how many years is her memory off?',
          answer: 4,
          unit: 'years',
          hints: ['Subtract the age she remembered from the age she was.', '16 − 12 = ?'],
          solution: '1957 − 1941 = 16, so she was sixteen. 16 − 12 = 4 years of difference. A gap of a few years is common.',
          after: 'Four years. Common, and not worth embarrassing anyone over.',
        },
      },
      { say: 'Now build the timeline. In two columns, put the narrator’s life events on the left and world events from your research on the right.' },
      {
        say: 'Look for links and gaps. A link: the mill closed in a recession year. A gap: nothing between 1965 and 1972. Gaps become follow-up questions.',
        board: {
          title: 'The timeline, two columns',
          lines: [
            'Left: the narrator’s life, with year and age',
            'Right: world and local events, from your sources',
            'Links: where the two touch. Gaps: what to ask next',
          ],
        },
      },
      {
        check: {
          ask: 'Your timeline has no entries from 1965 to 1972, when the narrator’s family moved. What should you do?',
          replies: ['Fill it in by guessing', 'Ask a short follow-up call or message about those years', 'Delete the move from the project'],
          right: 1,
          why: 'A gap is a question, not a failure. A ten-minute follow-up fills it from the narrator, not from your guess.',
        },
      },
      { say: 'Keep a short log of what you checked: the fact, the source, the result. A reader can then trust your profile and repeat your steps.' },
      { say: 'Last, listen to the recording again as a stranger. Where would a listener be lost? Mark those spots for a short note of context in your write-up.' },
      {
        note: {
          prompt: 'List three facts from your interview you can check and one place you will look for each (a library, an archive, a website).',
          example: 'Move in 1962: city directories and the 1950 census (open since 2022) at the library. Mill on Front Street: the historical society. The flood: the newspaper archive.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write a fair note on a discrepancy',
          kind: 'write',
          prompt: 'Rosa remembers watching the moon landing at age ten, but the record shows she was seventeen. Write three to five sentences noting this fairly. Use the words memory and record, and do not say she lied or was wrong.',
          starter: 'Rosa was wrong about her age because she lied.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Uses the word memory', uses: 'memory|remember', flags: 'i' },
            { name: 'Uses the word record', uses: 'record', flags: 'i' },
            { name: 'Gives the checked age', uses: 'seventeen|17' },
            { name: 'No blame words', lacks: 'lied|wrong|liar|mistaken', flags: 'i' },
          ],
          hints: [
            'Start with what Rosa remembers, in her words.',
            'Then say what the record gives, using the number 17.',
            'Close by saying why her memory is still valuable.',
          ],
          solution: 'Rosa remembers watching the first moon landing on a neighbor’s television. In her memory she was about ten. The record shows the landing was in July 1969, which would have made her seventeen. Her memory of the room and the people watching is still a vivid part of the story.',
          review: 'Look for a note that keeps her memory and the checked fact side by side, uses the number accurately, and avoids blame. Praise any line that says what her memory adds.',
          after: 'Fair to her and fair to the evidence. Do the same with your own interview.',
        },
      },
    ],
    recap: [
      'Memory is strong on experience and feeling, and weaker on dates and order. That is normal.',
      'Mark checkable facts and verify three against an independent source such as a library or archive.',
      'Write “the record gives a different date,” not “you were wrong.”',
      'A timeline of the narrator’s life beside world events shows links and gaps, and the gaps become follow-up questions.',
    ],
    words: [
      { term: 'corroborate', means: 'to confirm a claim with a second, independent source' },
      { term: 'discrepancy', means: 'a difference between two accounts of the same thing' },
      { term: 'verify', means: 'to check that something is true' },
      { term: 'timeline', means: 'a list of events laid out in the order they happened' },
      { term: 'context', means: 'the surrounding facts that help explain a source' },
    ],
    homework: {
      deed: 'Verify three facts and build a two-column timeline',
      how: '1) Listen to your recording once, and write down 8 to 12 details you could check. 2) Pick three: a date, a place or institution, and a public event. 3) Check each against a source not from your narrator (a library, a newspaper archive, a historical society, a reliable reference) and log it: what you checked, where, what it said. 4) Build a two-column timeline of 10 events or more: their life on the left, world events on the right, with ages. 5) List two gaps and write the follow-up questions. Send them if you can.',
      link: 'https://www.archives.gov/research',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hist102-16',
    title: 'Your project, step 4: finish and show it',
    minutes: 14,
    goals: [
      'Turn a recording and a timeline into a short profile a stranger can read',
      'Share the finished work with permission and keep it safe',
      'Name the project on a résumé and speak about it in an interview',
    ],
    steps: [
      {
        say: 'Last step. You have a recording, checked facts and a timeline. Finish it so a stranger can read it, show it, and then plan what to learn next.',
        board: {
          title: 'HIST 102 · Lesson 16: Finish and show it',
          lines: [
            'A profile of 400 to 600 words that tells their story',
            'Share with permission; keep a safe archive',
            'Résumé line and interview story; what to study next',
          ],
        },
      },
      { say: 'The product is a profile: a short piece that introduces the narrator, tells one story from the interview, and places it in its time.' },
      {
        say: 'A simple shape works. Open with a vivid moment from the recording. Then say who they are. Then the story, the context and one closing thought.',
        board: {
          title: 'Shape of the profile',
          lines: [
            '1. Opening: a vivid moment, in their words',
            '2. Who they are: name, birth year, where',
            '3. The story, tied to the world event',
            '4. Closing: what they want people to know',
          ],
        },
      },
      { say: 'Quote them directly where it sings, and put quotation marks around exactly what they said. Never put words in their mouth that they did not say.' },
      { say: 'Use your timeline for context. One or two world facts, checked, give a reader the setting. Cite the source of each in a short list at the end.' },
      { say: 'Show the narrator first. Send it before anyone else and ask whether it is accurate and whether they are comfortable with it being shared.' },
      {
        check: {
          ask: 'The narrator reads the profile and asks you to remove one story. What do you do?',
          replies: ['Keep it, since you recorded it', 'Remove it, and thank them for reading carefully', 'Keep it but change the name'],
          right: 1,
          why: 'Consent does not end at the interview. It is their story, and trust matters more than one good paragraph.',
        },
      },
      {
        say: 'Then archive. Keep the recording, notes, consent message, timeline and profile together in one named folder, backed up in two places.',
        board: {
          title: 'The project folder',
          lines: [
            'Recording (original, never edited)',
            'Consent message and reply; notes; the question list',
            'Timeline and source log; the final profile',
            'A note on who may use it, as the narrator agreed',
          ],
        },
      },
      { say: 'If your narrator agrees, a local library or historical society may take a copy. They will want a signed release from the narrator.' },
      {
        solve: {
          title: 'Check the word count',
          prompt: 'Your profile has four paragraphs of 140, 120, 135 and 125 words. How many words is it in all?',
          answer: 520,
          unit: 'words',
          hints: ['Add the four paragraph lengths.', '140 + 120 + 135 + 125 = ?'],
          solution: '140 + 120 = 260. 135 + 125 = 260. 260 + 260 = 520 words, right inside the 400 to 600 target.',
          after: 'Five hundred twenty. A page and a bit, enough to be read and short enough to be finished.',
        },
      },
      {
        say: 'Now the résumé. Say what you did with verbs and checkable facts: recorded, researched, verified, wrote. Never invent numbers you cannot back up.',
        board: {
          title: 'A résumé line (fill in your real facts)',
          lines: [
            'Recorded and wrote up an oral history interview with a',
            'family member; verified three claims against archival or',
            'library sources; built a timeline linking one life to',
            'world events; produced a profile with the narrator’s approval',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé claim is honest and strong?',
          replies: ['Conducted a landmark research study of global history', 'Interviewed a relative, verified three facts against library sources and wrote a profile', 'Published an award-winning documentary'],
          right: 1,
          why: 'It says exactly what you did and can be backed up in an interview. The others claim far more than a first project is.',
        },
      },
      { say: 'Keep a copy of the profile, without private details, as a writing sample. Ask the narrator before you put a recording or a name in any portfolio.' },
      { say: 'In an interview, tell it as a short story: the aim, what you did, what you found, what you learned. Mention consent and checking. Employers hear care.' },
      {
        explain: {
          ask: 'In your own words: what did you learn from this project about history as evidence, and what skill would you name to an employer?',
          look: ['source', 'check', 'memory', 'evidence', 'listening'],
          model: 'I learned that a memory is a rich source about experience that still needs checking against other evidence. The skills I would name are interviewing and listening, verifying facts with independent sources, and writing up what I found fairly, with the narrator’s permission.',
        },
      },
      { say: 'What next? HIST 301, Historical Methods, goes deep on sources. HIST 202 and 203 cover medieval and modern Europe. HIST 302 is a research seminar.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Tell the story in an interview',
          kind: 'write',
          prompt: 'An interviewer says, “Tell me about a project you are proud of.” Answer in four to seven sentences about your oral history. Mention the interview, that you checked facts, and permission.',
          starter: 'I did a project once and it was fine.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Mentions the interview or oral history', uses: 'interview|oral history', flags: 'i' },
            { name: 'Says facts were checked', uses: 'checked|verified|corroborat', flags: 'i' },
            { name: 'Mentions permission or consent', uses: 'permission|consent|agreed', flags: 'i' },
            { name: 'Says what you learned', uses: 'learned|learn', flags: 'i' },
          ],
          hints: [
            'Say what the project was in one sentence.',
            'Describe what you did: asked permission, interviewed, checked facts.',
            'End with what you learned and why it mattered.',
          ],
          solution: 'I am proud of an oral history project in my history class. I interviewed my grandmother about moving to this country, and I asked her permission to record it first. Afterward I checked three of her facts against library sources and built a timeline linking her life to world events. Where the record and her memory differed, I wrote it fairly and showed her the profile before anyone else. I learned that listening carefully and checking evidence are both part of doing history well.',
          review: 'Look for a short, specific story with the project, what the student did, the checking and the consent, and a lesson learned. Praise plain verbs and honest scope.',
          after: 'That is the story to tell. It is true, it is specific, and it shows you care about people and evidence.',
        },
      },
    ],
    recap: [
      'Shape the profile: a vivid opening, who they are, the story tied to its time, and a closing thought. Quote them exactly.',
      'Show the narrator first, keep their approval and archive everything in one backed-up folder.',
      'Describe the project on a résumé with real verbs and facts you can prove.',
      'In an interview, tell it as a story, and mention consent and the checking. Next: HIST 301 and 302.',
    ],
    words: [
      { term: 'profile', means: 'a short written piece that introduces a person and tells part of their story' },
      { term: 'archive', means: 'a safe, organized collection of records kept for the future' },
      { term: 'attribution', means: 'saying exactly who said or wrote something' },
      { term: 'portfolio', means: 'a collection of your best work to show others' },
    ],
    homework: {
      deed: 'Finish the profile, show your narrator and share with permission',
      how: '1) Write a 400 to 600 word profile: a vivid opening, who they are, the story tied to its world event, a closing thought, with exact quotes in quotation marks and a short source list for facts you checked. 2) Send it to your narrator first, and change anything they ask you to. 3) Put the recording, notes, consent message, timeline, source log and profile in one folder, copied to two places. 4) Write your résumé line and a five-sentence interview answer. 5) Share the profile only as far as they agreed, such as with your class or a library.',
      link: 'https://storycorps.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which pair of foods came from the Americas?',
    replies: ['Potatoes and maize', 'Wheat and rice', 'Bananas and coffee', 'Oranges and olives'],
    right: 0,
    why: 'Potatoes and maize are Native American crops. Wheat and rice, coffee, oranges and olives were Old World crops that spread across the Atlantic or beyond.',
  },
  {
    ask: 'Why did Spanish silver from Potosí and Mexico end up in China?',
    replies: ['Spain wanted Chinese land', 'China demanded silver as money, and sold silk and porcelain', 'Chinese ships mined it', 'China had no markets'],
    right: 1,
    why: 'China taxed in silver and demanded it. Manila galleons carried silver across the Pacific, and silk and porcelain went the other way.',
  },
  {
    ask: 'What made the Haitian Revolution unusual?',
    replies: ['Haiti stayed a French colony', 'It was led by a king', 'It was a short rebellion that failed', 'Enslaved people overthrew colonial rule and founded a state'],
    right: 3,
    why: 'Enslaved people in France’s richest colony defeated French rule and declared independence in 1804. It was the first nation founded by a successful slave revolt.',
  },
  {
    ask: 'Which condition does NOT help explain why industry began in Britain?',
    replies: ['Coal and iron close together', 'Capital and a government that protected property', 'Little coal or iron anywhere in the country', 'Inventors and a skilled workforce'],
    right: 2,
    why: 'Britain had coal and iron close together and near ports, plus capital, secure property, inventors and colonies. A shortage of coal and iron would have held industry back.',
  },
  {
    ask: 'What did steam power do for factories?',
    replies: ['It meant they could stand away from rivers, as coal steam drove machines', 'It made them use no fuel', 'It made them stand only on hills', 'It forced them to close in winter'],
    right: 0,
    why: 'Water wheels needed fast rivers. Steam engines burn coal to run machines, so factories could be built anywhere coal could reach.',
  },
  {
    ask: 'Which cause of World War I is best shown by one state’s quarrel pulling in its allies?',
    replies: ['Isolationism', 'Alliances', 'Free trade', 'Democracy'],
    right: 1,
    why: 'Alliance treaties meant that a conflict between Austria-Hungary and Serbia pulled in Russia, Germany, France and Britain.',
  },
  {
    ask: 'Why do historians call the Cold War cold?',
    replies: ['It began in winter', 'It was fought at the poles', 'It was a war of words alone', 'The US and USSR did not fight each other directly'],
    right: 3,
    why: 'The two superpowers avoided direct war, in part out of fear of nuclear weapons. They backed opposite sides in wars elsewhere.',
  },
  {
    ask: 'In which year did seventeen African colonies become independent, the so-called Year of Africa?',
    replies: ['1945', '1957', '1960', '1975'],
    right: 2,
    why: 'In 1960 seventeen African colonies gained independence. Ghana had led the way in 1957, and Algeria followed in 1962 after a long war.',
  },
  {
    ask: 'Which change after 1978 helped China become the world’s factory?',
    replies: ['Closing all its ports', 'Market reforms that opened its economy', 'Ending all trade with other countries', 'Giving up its government'],
    right: 1,
    why: 'Under Deng Xiaoping, reforms began in 1978 and let factories make goods for the world. China joined the WTO in 2001.',
  },
  {
    ask: 'When reading a headline, which step is the most useful at the start?',
    replies: ['Decide who is to blame', 'Find a single cause', 'Skip it if it is complicated', 'Ask what came before, going back several steps'],
    right: 3,
    why: 'Going back several steps, then naming a long cause and testing another view, ties the news to history without a one-cause story.',
  },
  {
    ask: 'The French Revolution began in 1789. Which century is that?',
    replies: ['The 17th century', 'The 18th century', 'The 19th century', 'The 20th century'],
    right: 1,
    why: 'Take the first two digits, 17, and add one: the 18th century. The 1700s are the 18th century.',
  },
  {
    ask: 'In the story of the First Opium War, which was the trigger rather than a long-term cause?',
    replies: ['Europe’s demand for Chinese tea', 'China’s demand for silver in payment', 'Lin Zexu destroying the opium stocks in 1839', 'Britain’s trade deficit'],
    right: 2,
    why: 'A trigger is the event that sets off a long-building situation. The tea trade, the silver demand and the deficit were slow pressures.',
  },
  {
    ask: 'A student says the Declaration’s “all men are created equal” proves everyone was equal in 1776. What is the best reply?',
    replies: ['A document states a goal; it does not show how people lived, and it left out the enslaved', 'It proves it, since Jefferson wrote it', 'It proves nothing, so ignore the document', 'It was written in 1789, so it does not count'],
    right: 0,
    why: 'A source shows what its authors claimed or wanted. To know how people lived you read other sources too, including the voices of those it left out.',
  },
  {
    ask: 'Out of 80 ships in a convoy, 12 were lost. What percentage was lost?',
    replies: ['12 percent', '6.7 percent', '8 percent', '15 percent'],
    right: 3,
    why: '12 ÷ 80 = 0.15, which is 15 percent. Dividing the part by the whole and multiplying by 100 avoids reading the count as a percentage.',
  },
  {
    ask: 'A graph of coal output starts its vertical axis at 90 instead of 0, so a small rise looks huge. What should you do?',
    replies: ['Trust it, because graphs are neutral', 'Notice the axis exaggerates the change and check the real numbers', 'Ignore all graphs', 'Assume the line is falling'],
    right: 1,
    why: 'A cut-off axis makes small changes look large. Check where the axis starts, the units and the source before trusting a graph.',
  },
  {
    ask: 'A museum’s record says only: “glazed bowl, about 1700, donor unknown.” Which sentence is safe on its label?',
    replies: ['A king’s servant once ate from this bowl.', 'This bowl survived a famous battle.', 'The potter was a woman named Anne.', 'A glazed bowl made about 1700.'],
    right: 3,
    why: 'Only the last rests on the record. The others invent history that visitors would take as fact once it is on a museum wall.',
  },
  {
    ask: 'You check a claim: the first half is supported by good sources and the second half is contradicted. What is the fairest rating?',
    replies: ['Accurate', 'False', 'Partly true or misleading, with each part explained', 'Leave it unrated'],
    right: 2,
    why: 'A claim made of two parts can be half right. A fair fact-check says which part holds and which fails, rather than rounding it up or down.',
  },
  {
    ask: 'Which verb makes the best learning objective for a history lesson?',
    replies: ['Explain', 'Appreciate', 'Be aware of', 'Know about'],
    right: 0,
    why: 'A teacher can see a student explain something. “Appreciate,” “be aware of” and “know about” cannot be observed or checked.',
  },
  {
    ask: 'Which is the best open question to ask in an oral history interview?',
    replies: ['Didn’t the move upset you?', 'Was it hard?', 'You liked school, right?', 'What do you remember about your first week in the new town?'],
    right: 3,
    why: 'It invites a story and puts no feeling in the narrator’s mouth. The others lead or can be answered with one word.',
  },
  {
    ask: 'A narrator says a factory closed in 1975, but a newspaper archive says 1978. What is the best next step?',
    replies: ['Tell her she is wrong', 'Note the difference, check a second source, and ask what she remembers about it', 'Drop the story from the project', 'Use 1975, since she lived it'],
    right: 1,
    why: 'Memory is strong on experience and weaker on dates. Check another source, write “the record gives a different date,” and keep her story.',
  },
];

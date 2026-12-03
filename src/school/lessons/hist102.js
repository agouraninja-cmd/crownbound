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
];

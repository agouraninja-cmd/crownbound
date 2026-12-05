// HIST 203 — Modern Europe. Professor Dov Pakulski, the Archive Room (the
// Atheneum). The French Revolution and Napoleon; industry, nations and empire
// in the 1800s; the world wars and the Holocaust; and Cold War Europe and the
// European Union. Its stations: 0 the demonstration table (the Estates’ votes,
// the chain of July 1914, the coal and steel), 1 the source cases (an 1851
// census page). The centuries before are HIST 202; the world-scale story of the
// same years is HIST 102. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hist203-1',
    title: 'The French Revolution and Napoleon',
    minutes: 14,
    goals: [
      'Explain the causes of the French Revolution',
      'Tell the main stages from 1789 to the Terror',
      'Describe how Napoleon rose and what he left behind',
    ],
    steps: [
      {
        say: 'Welcome back to the Archive Room. This class is about how modern Europe was made. It starts with a revolution born of debt and a bread shortage.',
        board: {
          title: 'HIST 203 · Lesson 1: Revolution and Napoleon',
          lines: [
            'France in 1789: three estates, an empty treasury',
            '1789: the Bastille and the Rights of Man',
            '1793–94: the Terror',
            '1799–1815: Napoleon',
          ],
        },
      },
      { say: 'Before 1789 French society had three estates. The First was the clergy. The Second was the nobility. The Third was everyone else, roughly 97 percent.' },
      { say: 'The first two paid few taxes and held the best posts. The Third paid most of the taxes. And the king was running out of money.' },
      { say: 'France had spent heavily on wars, including helping the American colonies against Britain. By the 1780s a huge share of the budget just paid interest.' },
      {
        say: 'Add a failed harvest in 1788 and rising bread prices, and you have hungry crowds and a treasury with no way to raise taxes fairly.',
        board: {
          title: 'Causes of the Revolution',
          lines: [
            'Debt from wars; no fair way to raise taxes',
            'Unequal taxes: privilege for the first two estates',
            'Bad harvests; bread prices high in 1788–89',
            'Enlightenment ideas: rights, equality, consent',
            'A king who would not or could not reform',
          ],
        },
      },
      {
        check: {
          ask: 'In the late 1780s a minister proposes taxing nobles and clergy like everyone else. Why was that so hard to do?',
          replies: [
            'The nobles had no money to tax',
            'The privileged orders defended their exemptions, and the king could not override them',
            'Taxes were already equal under the law',
          ],
          right: 1,
          why: 'Nobles and clergy held tax privileges and powerful positions, and they resisted reform. That is why the king turned to an old assembly, the Estates-General.',
        },
      },
      { say: 'In 1789 Louis XVI called that assembly of the three estates. It had not met since 1614. The fight began over how to count the votes.' },
      {
        lab: {
          title: 'How should the Estates vote?',
          at: 0,
          intro: 'Come to the demonstration table. Tokens stand for the 1789 deputies, in round numbers: 300 clergy, 300 nobles and 600 for the Third.',
          steps: [
            {
              do: 'Vote by order, the old way',
              ask: 'Under the old rule each estate has one vote. Clergy and nobles side together. What is the result?',
              replies: [
                '2 votes to 1 against the Third Estate',
                'A tie',
                'The Third wins, since it has the most deputies',
              ],
              right: 0,
              why: 'Each estate counted as one vote, so the first two outvoted the Third 2 to 1, whatever the numbers. That is why the Third Estate refused the old rule.',
            },
            {
              do: 'Vote by head',
              ask: 'Now each deputy has one vote, and the Third holds about half the seats. What does it need to win?',
              replies: [
                'Nothing: it wins outright',
                'A few deputies from the other two estates',
                'Every deputy of its own',
              ],
              right: 1,
              why: 'It held about half of some 1,200 seats, so a few sympathetic clergy or nobles gave it a majority. Many did join, parish priests above all.',
            },
            {
              do: 'Read the Third Estate’s pamphlet',
              see: 'Abbé Sieyès asked: what is the Third Estate? Everything. What has it counted for in politics? Nothing. What does it want? To be something. The pamphlet was read all over France.',
            },
            {
              do: 'Look at the outcome',
              see: 'The deadlock lasted weeks. On June 17 the Third called itself the National Assembly and invited the others to join. A new idea had entered politics: the nation, not the estates, holds power.',
            },
          ],
          record: 'In your own words: why did the voting rule matter more than anything else on the agenda?',
          after: 'A rule about counting votes helped start a revolution. Procedure is never boring in history.',
        },
      },
      {
        solve: {
          title: 'A long silence',
          prompt: 'The Estates-General last met in 1614 and was called again in 1789. How many years had passed between those meetings?',
          answer: 175,
          unit: 'years',
          hints: [
            'Subtract the earlier year from the later.',
            '1789 − 1614. Try 1789 − 1600 = 189, then take away 14.',
          ],
          solution: '1789 − 1614 = 175 years. Nobody alive had seen it meet, so officials had to dig through old records to learn how it was done.',
          after: 'A hundred and seventy-five years. The old machinery had rusted.',
        },
      },
      {
        say: 'On June 20, locked out of their hall, the deputies met on a tennis court and swore not to part until France had a constitution. Then Paris rose.',
        board: {
          title: 'Key dates of 1789',
          lines: [
            'June 17: the Third Estate becomes the National Assembly',
            'July 14: a crowd storms the Bastille prison',
            'Aug. 4: feudal privileges abolished',
            'Aug. 26: Declaration of the Rights of Man and of the Citizen',
            'Oct.: a crowd marches the king from Versailles to Paris',
          ],
        },
      },
      { say: 'The Declaration said men are born and remain free and equal in rights, and that power comes from the nation. It was copied far beyond France.' },
      { say: 'It left out women. In 1791 Olympe de Gouges answered with a Declaration of the Rights of Woman. She was guillotined two years later.' },
      { say: 'The Revolution grew harsher. War began in 1792, France became a republic, and in January 1793 Louis XVI was guillotined.' },
      {
        check: {
          ask: 'In 1793 France was at war with much of Europe and had enemies at home. How did that help the radicals?',
          replies: [
            'It ended all fighting inside France',
            'It made the king popular again',
            'It let them rule by emergency, calling opponents traitors to the Revolution',
          ],
          right: 2,
          why: 'Fear of invasion and plots let the Committee of Public Safety take extreme powers. That is how emergency rule became the Terror.',
        },
      },
      {
        say: 'In 1793–94 the Committee of Public Safety, led by Robespierre, ruled by fear. Thousands were guillotined; more died in prisons and civil war.',
      },
      { say: 'Then the Terror’s leaders turned on each other. Robespierre was guillotined in July 1794. A weaker government, the Directory, followed in 1795.' },
      { say: 'Napoleon Bonaparte, an artillery officer from Corsica, rose as a general. He seized power in a coup in 1799 and crowned himself emperor in 1804.' },
      {
        say: 'His legacy was mixed. He kept the Revolution’s idea of legal equality in the Napoleonic Code, but he ruled as an autocrat and fought endless wars.',
        board: {
          title: 'Napoleon',
          lines: [
            'Napoleonic Code (1804): equal before the law, written clearly',
            'Careers open to talent; the metric system spread with his armies',
            '1805: wins at Austerlitz; 1812: invades Russia and fails',
            '1815: defeated at Waterloo; exiled to St. Helena',
          ],
        },
      },
      {
        check: {
          ask: 'Which lasting result of Napoleon’s rule showed up even in lands that later threw him out?',
          replies: [
            'Equality before the law and written legal codes',
            'The return of feudal privileges',
            'Rule by hereditary estates',
          ],
          right: 0,
          why: 'His armies carried the Napoleonic Code and ended many feudal dues. Old rulers returned in 1815, but not every old privilege did.',
        },
      },
      { say: 'His invasions also woke nationalism. People in Spain, Germany and Russia fought the French and began to think of themselves as nations.' },
      { say: 'After Waterloo the powers met at the Congress of Vienna to restore old kings and balance power. It kept big wars away for decades, but not the ideas.' },
      {
        explain: {
          ask: 'In your own words: name two causes of the French Revolution and say how they combined.',
          look: ['debt', 'taxes', 'estates', 'bread', 'Enlightenment'],
          model: 'France was deep in debt from wars, and the tax system exempted nobles and clergy, so the king could not raise money. A bad harvest raised bread prices and made the crowds angry. Enlightenment ideas gave them a language of rights.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Debt, unfair taxes, bad harvests and new ideas of rights pushed France into revolution in 1789.',
      'A fight over voting in the Estates-General led to the National Assembly, the Bastille and the Declaration of the Rights of Man.',
      'War and fear of enemies turned the Revolution into a republic and then the Terror.',
      'Napoleon seized power in 1799, spread legal equality by conquest, and fell at Waterloo in 1815.',
    ],
    words: [
      { term: 'estate', means: 'one of the three social orders of old France: clergy, nobles and everyone else' },
      { term: 'Estates-General', means: 'the old French assembly of the three estates, last held before 1789 in 1614' },
      { term: 'Bastille', means: 'a royal fortress and prison in Paris, stormed on July 14, 1789' },
      { term: 'guillotine', means: 'the beheading machine used in the Revolution' },
      { term: 'Reign of Terror', means: 'the period of 1793–94 when the government ruled by fear and executions' },
      { term: 'coup', means: 'a sudden seizure of power, usually by force' },
      { term: 'Napoleonic Code', means: 'the clear written civil law Napoleon gave France in 1804' },
    ],
    homework: {
      deed: 'Read the 1789 Declaration of the Rights of Man and mark three ideas',
      how: 'Find a translation of the Declaration (it has only 17 articles). Mark three articles that still sound familiar in modern constitutions, and one that surprised you. Then note who it left out in 1789, such as women and enslaved people in French colonies.',
      link: 'https://avalon.law.yale.edu/18th_century/rightsof.asp',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hist203-2',
    title: 'Industry, nations and empire in the 1800s',
    minutes: 14,
    goals: [
      'Explain how coal, iron and steam changed work and cities',
      'Describe how Italy and Germany were unified',
      'Explain the new imperialism and its costs',
    ],
    steps: [
      {
        say: 'In 1815 most Europeans farmed. By 1900 many did not. Today, three forces that remade Europe in the 1800s: the factory, the nation and the empire.',
        board: {
          title: 'HIST 203 · Lesson 2: Industry, nations, empire',
          lines: [
            'Industry: coal, iron, steam, railways',
            'Cities and factories: new wealth, new misery',
            'Nations: Italy and Germany unite',
            'Empire: the Scramble for Africa',
          ],
        },
      },
      { say: 'It began in Britain, around 1760 to 1840. Britain had coal, iron, ports, banks and a government friendly to trade. Cloth was the first great industry.' },
      { say: 'Machines like the spinning jenny and water frame let one worker spin far more thread. Factories rose where there was power and workers to run them.' },
      { say: 'James Watt’s improved steam engine, patented in 1769, burned coal to pump and pull. It drove mills, then locomotives. Railways opened in 1825.' },
      {
        say: 'Coal, iron and steam freed factories from rivers. Where you could haul coal, you could build.',
        board: {
          title: 'The Industrial Revolution',
          lines: [
            'Coal + iron + steam = power not tied to rivers',
            'Factory: workers gather, machines set the pace',
            'Railways: cheap, fast transport; the telegraph soon after',
            'Spread: Belgium, France, Germany, later Russia and Italy',
          ],
        },
      },
      {
        check: {
          ask: 'Why did early steam-powered factories gather in coalfield towns?',
          replies: [
            'Coal was the only thing made there',
            'Coal was heavy and costly to haul, so factories went where it was',
            'Coal mines forced workers to move',
          ],
          right: 1,
          why: 'Before railways, hauling coal was costly, so mills and ironworks clustered near mines. Steam freed them from rivers, but not from coal.',
        },
      },
      { say: 'People moved to towns for wages. Britain’s 1851 census showed, for the first time, that more than half the people lived in towns.' },
      { say: 'Towns grew faster than housing, water and drains. Smoke, crowding, cholera and child labor were common. Workers organized; the state slowly responded.' },
      {
        lab: {
          title: 'Reading an 1851 census page',
          at: 1,
          intro: 'Come to the source cases. A page typical of the 1851 census of an English mill town lies open. Each household is a line of columns.',
          steps: [
            {
              do: 'Read the head of household',
              see: 'The father is a cotton spinner, aged 38, born in a farming village far from the town. His wife is 35, born in the same village. The columns are name, relation, age, job and birthplace.',
            },
            {
              do: 'Read the children',
              ask: 'The eldest daughter, 11, is listed as a “piecer” in the mill. A younger son, 7, is listed as a “scholar.” What does this show?',
              replies: [
                'No child in the town went to school',
                'A family might send one child to the mill and another to school',
                'Children never worked before age 14',
              ],
              right: 1,
              why: 'Piecers joined broken threads in the spinning mill. “Scholar” means a child at school. Some children worked, some studied, depending on age, need and the family’s choices.',
            },
            {
              do: 'Check the birthplaces',
              ask: 'The parents were born in a village, their children in the town. What pattern is that?',
              replies: [
                'The census listed the wrong places',
                'The family had traveled abroad',
                'People moved from the countryside to town for work',
              ],
              right: 2,
              why: 'Parents born in the country and children born in town is the mark of rural-to-urban migration, one of the era’s biggest changes. A census shows movement across a lifetime.',
            },
            {
              do: 'Compare with 1801',
              see: 'England and Wales counted about 9 million people in 1801 and about 18 million in 1851. The population doubled in fifty years, and towns took most of the growth.',
            },
          ],
          record: 'In your own words: what can a census page tell a historian that a famous speech cannot?',
          after: 'A census counts heads, but it also records jobs, ages and birthplaces. That is how historians measure a society changing.',
        },
      },
      {
        solve: {
          title: 'A country that doubled',
          prompt: 'England and Wales had about 9 million people in 1801 and about 18 million in 1851. By what percent did the population grow?',
          answer: 100,
          unit: '%',
          hints: [
            'Percent growth = (new − old) ÷ old × 100.',
            '(18 − 9) ÷ 9 = 1. Now turn that into a percent.',
          ],
          solution: 'Growth = 18 − 9 = 9 million. 9 ÷ 9 = 1, which is 100%. The population doubled in fifty years, and housing, water and jobs were under great strain.',
          after: 'A hundred percent in a lifetime. No wonder the towns struggled to keep up.',
        },
      },
      { say: 'Reformers pushed back. Britain’s Factory Act of 1833 limited children’s hours and barred the youngest from most textile mills. Shorter days followed.' },
      { say: 'In 1848 Marx and Engels published the Communist Manifesto, urging workers to unite. That year revolutions swept the Continent. Most were crushed.' },
      { say: 'But two forces survived: liberalism and nationalism, the belief that a people who share a language and history should have a state of their own.' },
      {
        say: 'In 1815 Germans lived in about three dozen states, and Italians under several rulers, some foreign. By 1871 both were nations.',
        board: {
          title: 'Two unifications',
          lines: [
            'Italy: Cavour and Garibaldi; kingdom in 1861; Rome in 1870',
            'Germany: Bismarck and Prussia, “blood and iron”',
            'Wars: Denmark 1864, Austria 1866, France 1870–71',
            'German Empire proclaimed at Versailles, Jan. 18, 1871',
          ],
        },
      },
      {
        check: {
          ask: 'Why did Bismarck’s wars help unify Germany?',
          replies: [
            'A common fight, led by Prussia, drew the southern states in with the north',
            'Each war freed the states from Prussian rule',
            'They ended German nationalism',
          ],
          right: 0,
          why: 'The war against France in 1870–71 joined north and south behind Prussia. The German Empire was proclaimed in France’s own palace of Versailles.',
        },
      },
      {
        say: 'Industry needed raw materials and markets, and nations wanted prestige. After about 1880 European powers rushed to claim Africa.',
        board: {
          title: 'The Scramble for Africa',
          lines: [
            '1870: about a tenth of Africa ruled from Europe',
            '1914: all but Ethiopia and Liberia',
            'Berlin Conference 1884–85: rules for claiming land',
            'Motives: markets, raw materials, prestige',
            'Costs: conquest, forced labor, borders cut across peoples',
          ],
        },
      },
      {
        check: {
          ask: 'What was decided at the Berlin Conference of 1884–85?',
          replies: [
            'Africa would be self-governing',
            'African rulers would sign every treaty',
            'Europeans agreed on rules for claiming African land, with no African ruler present',
          ],
          right: 2,
          why: 'European powers set rules for claiming land among themselves. Africans were not at the table, and the borders drawn often cut across peoples who lived there.',
        },
      },
      { say: 'The costs fell on Africans. In the Congo Free State, Belgium’s King Leopold II forced rubber collection, and millions died. Belgium took over in 1908.' },
      { note: { prompt: 'Write down one way factory life differed from farm life, in your own words.', example: 'Machines and bells set the pace, not the sun and the seasons.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Coal, iron and steam began in Britain around 1760 and spread, moving work into factories and people into towns.',
      'Cities grew faster than housing and drains; reformers and workers pushed for limits, such as the Factory Act of 1833.',
      'Nationalism united Italy (1861) and Germany (1871) and made nation-states a rival to the old empires.',
      'By 1914 Europe had claimed nearly all of Africa, at a terrible cost to Africans.',
    ],
    words: [
      { term: 'Industrial Revolution', means: 'the shift, begun in Britain, from farms and workshops to factories driven by steam' },
      { term: 'census', means: 'an official count of a country’s people, with details like age, job and birthplace' },
      { term: 'nationalism', means: 'the belief that people who share a language and history should have their own state' },
      { term: 'unification', means: 'joining many states into one nation, as in Italy and Germany' },
      { term: 'imperialism', means: 'building an empire by ruling other lands and peoples' },
      { term: 'Scramble for Africa', means: 'the rapid claiming of most of Africa by European powers after about 1880' },
    ],
    homework: {
      deed: 'Find the industrial past of your own town or state',
      how: 'Look up a mill, mine, factory or railway near where you live (a local library or historical society website helps). Write down what was made, when it opened, and what became of it. If you can, ask an older relative where they or their parents worked.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hist203-3',
    title: 'The world wars and the Holocaust',
    minutes: 14,
    goals: [
      'Explain how a crisis in 1914 became a world war',
      'Summarize why the peace of 1919 failed and how the second war began',
      'Describe the Holocaust, and why records and testimony matter',
    ],
    steps: [
      {
        say: 'This is a heavy lesson. We will go carefully, with the facts, because the people in these records deserve it.',
        board: {
          title: 'HIST 203 · Lesson 3: Two wars, one genocide',
          lines: [
            '1914–1918: the Great War',
            '1919: a peace that did not hold',
            '1939–1945: the Second World War',
            'The Holocaust: about six million Jews murdered',
          ],
        },
      },
      { say: 'In 1914 two blocs faced off: France, Russia and Britain against Germany and Austria-Hungary. War plans ran on train timetables.' },
      { say: 'On June 28, 1914, a young Bosnian Serb nationalist, Gavrilo Princip, shot Archduke Franz Ferdinand, heir to Austria-Hungary’s throne, in Sarajevo.' },
      {
        lab: {
          title: 'July 1914: tipping the dominoes',
          at: 0,
          intro: 'Come to the demonstration table. Cards stand in a row like dominoes, each a country’s move in July 1914. We will tip them one by one.',
          steps: [
            {
              do: 'Tip the first card: Austria’s ultimatum',
              see: 'On July 23 Austria-Hungary sent Serbia a harsh ultimatum. Serbia accepted most of it, but not all. On July 28 Austria-Hungary declared war on Serbia.',
            },
            {
              do: 'Tip the second card: Russia',
              ask: 'Russia, protector of Serbia, began to mobilize its army. What did Germany, Austria’s ally, do?',
              replies: [
                'It stayed neutral',
                'It demanded Russia stop, then declared war on Russia on August 1',
                'It joined Russia',
              ],
              right: 1,
              why: 'Germany saw Russian mobilization as a threat. Mobilization plans made waiting dangerous: once an army started to move, it was hard to stop.',
            },
            {
              do: 'Tip the third card: France',
              ask: 'Germany’s plan said to knock out France first, though the quarrel began in the east. Why?',
              replies: [
                'Germany feared a war on two fronts and wanted to beat France before Russia was ready',
                'France had started the crisis',
                'The French army was the smallest',
              ],
              right: 0,
              why: 'The Schlieffen Plan aimed to defeat France in weeks, then turn east against slow-mobilizing Russia. So war with Russia meant war with France too.',
            },
            {
              do: 'Tip the fourth card: Belgium',
              see: 'The German plan swung through neutral Belgium. Britain had promised in an 1839 treaty to defend Belgium’s neutrality. On August 4 Britain declared war on Germany.',
            },
            {
              do: 'Look at the whole row',
              ask: 'One assassination, five weeks, a continent at war. What best explains it?',
              replies: [
                'One man’s decision alone',
                'Pure accident: no one could have stopped it',
                'Alliances and war plans widened a local crisis, though leaders chose each step',
              ],
              right: 2,
              why: 'The system of alliances and mobilization plans made each step push the next. But leaders still chose each step, and each choice narrowed the next.',
            },
          ],
          record: 'In your own words: which one step might have been avoided, and by whom?',
          after: 'Historians still argue about blame. What they agree on is that each step was a choice.',
        },
      },
      {
        say: 'Historians often sort the causes into four: alliances, militarism, nationalism and empire. It is a useful list. It does not make war inevitable.',
        board: {
          title: 'Why the war spread',
          lines: [
            'Alliances: an attack on one pulled in the others',
            'Militarism: mobilization plans left little time',
            'Nationalism: Serbs, Austrians, Russians all had stakes',
            'Empire: rivalry for colonies and power',
            'Not inevitable: leaders made choices in July',
          ],
        },
      },
      { say: 'Many soldiers expected to be home by Christmas. Instead the Western Front froze into trenches, where machine guns and artillery made attacking deadly.' },
      {
        check: {
          ask: 'Why was attacking so costly on the Western Front?',
          replies: [
            'Defenders in trenches with machine guns and artillery had a huge advantage',
            'Armies had no weapons',
            'Soldiers refused to fight',
          ],
          right: 0,
          why: 'Barbed wire, trenches and machine guns made open ground deadly. On July 1, 1916, the first day of the Somme, nearly 20,000 British soldiers died.',
        },
      },
      { say: 'Roughly nine to ten million soldiers died. The armistice came on November 11, 1918. Four empires fell: Russian, German, Austro-Hungarian, Ottoman.' },
      {
        say: 'The Treaty of Versailles in 1919 made Germany accept blame, pay reparations and give up land. Many Germans called it unjust. Then the Depression came.',
        board: {
          title: '1919–1939',
          lines: [
            'Versailles: blame, reparations, lost land',
            'New states from Poland to Yugoslavia',
            '1929: Great Depression: unemployment, anger',
            'Jan. 30, 1933: Hitler named chancellor of Germany',
            '1938: Munich Agreement; Sept. 1939: Poland invaded',
          ],
        },
      },
      { say: 'Hitler promised to undo Versailles and blamed Jews, communists and others for Germany’s troubles. Within two years he had made himself dictator.' },
      { say: 'Britain and France tried appeasement: giving in to avoid war. At Munich in 1938 they let Hitler take part of Czechoslovakia. He took the rest in 1939.' },
      {
        check: {
          ask: 'What was appeasement?',
          replies: [
            'Attacking a dictator early to stop him',
            'Giving in to a dictator’s demands in hopes of avoiding war',
            'Making a trade deal with a rival',
          ],
          right: 1,
          why: 'Appeasement meant concessions to avoid war, as at Munich in 1938. Critics later said it only encouraged Hitler. Others say Britain and France were not ready to fight.',
        },
      },
      { say: 'Germany invaded Poland on Sept. 1, 1939; Britain and France declared war. The war ended in Europe on May 8, 1945, after 70 to 85 million deaths.' },
      { say: 'Now the Holocaust. The Nazi state persecuted Jews from 1933. In 1935 the Nuremberg Laws took away citizenship; in 1938 mobs burned synagogues.' },
      { say: 'After the 1941 invasion of the Soviet Union, killing squads shot Jews village by village. From late 1941 on came killing centers such as Treblinka.' },
      {
        say: 'Here are the facts we can state with confidence.',
        board: {
          title: 'The Holocaust',
          lines: [
            'About six million Jews murdered by 1945',
            'Roma, disabled people, Poles and Soviet prisoners also killed',
            'Political opponents and gay men persecuted',
            'A state’s work: laws, lists, trains, many ordinary hands',
            'Rescuers, resisters and survivors bore witness',
          ],
        },
      },
      { say: 'Records mattered. Dutch registers listed religion, which made people easy to find. Records prove what happened; survivors tell what it meant.' },
      {
        check: {
          ask: 'Why do historians of the Holocaust use both official documents and survivors’ testimony?',
          replies: [
            'Testimony replaces documents',
            'Documents are always less honest than people',
            'Documents show what officials did; testimony shows what it was like to live through it',
          ],
          right: 2,
          why: 'Each answers a different question. Records prove the scale and the process; survivors’ words carry the human experience. Historians check them against each other.',
        },
      },
      { say: 'After the war, the Nuremberg trials of 1945–46 tried Nazi leaders. Raphael Lemkin, a Polish Jewish lawyer, coined “genocide” in 1944.' },
      {
        code: {
          title: 'From Sarajevo to a continent at war',
          kind: 'write',
          prompt: 'Write four to six sentences explaining how an assassination in Sarajevo led to a war across Europe. Name the event, one alliance or country, and one more cause.',
          starter: 'A man was shot in 1914.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 45 and 170 words', words: [45, 170] },
            { name: 'Names the event', uses: 'sarajevo|franz ferdinand|assassinat', flags: 'i' },
            { name: 'Names an alliance or country', uses: 'alliance|allies|allied|serbia|russia|germany|austria', flags: 'i' },
            { name: 'Gives a further cause', uses: 'mobiliz|militar|nationalis|empire|belgium|ultimatum|plan', flags: 'i' },
          ],
          hints: [
            'Begin with the event: the assassination of Archduke Franz Ferdinand in Sarajevo.',
            'Next: Austria-Hungary blamed Serbia, and Russia backed Serbia.',
            'Then show the chain: alliances and mobilization plans pulled Germany, France and Britain in.',
          ],
          solution: 'In June 1914 a Bosnian Serb nationalist shot Archduke Franz Ferdinand in Sarajevo. Austria-Hungary blamed Serbia and declared war. Russia, which backed Serbia, began to mobilize its army. Germany, allied with Austria-Hungary, declared war on Russia and then on France. When Germany marched through Belgium, Britain joined in.',
          review: 'Look for the event, one alliance link, and one further cause (mobilization plans, nationalism, empire). Praise a clear chain of cause and effect; ask for the missing link if it jumps from Sarajevo straight to all Europe.',
          after: 'Good. You turned a chain of events into a chain of causes. That is the historian’s craft.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did the Treaty of Versailles help set the stage for another war?',
          look: ['blame', 'reparations', 'Hitler', 'Depression', 'resentment'],
          model: 'It made Germany accept blame, pay reparations and lose land, which many Germans resented. Then the Depression brought anger and unemployment, and extremists like Hitler used it. The treaty did not cause the war alone: choices in the 1930s did too.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'In 1914 alliances and mobilization plans turned a crisis over an assassination into a war across Europe.',
      'Versailles, the Depression and Hitler’s rise led to Germany’s invasion of Poland in 1939.',
      'About six million Jews were murdered in the Holocaust, by a state that used laws, lists and trains.',
      'Historians use records and testimony together, and the world answered with the Nuremberg trials and a new word: genocide.',
    ],
    words: [
      { term: 'alliance', means: 'a pact among states to defend one another' },
      { term: 'mobilization', means: 'calling an army and its supplies into readiness for war' },
      { term: 'armistice', means: 'an agreement to stop fighting, as on November 11, 1918' },
      { term: 'reparations', means: 'payments a defeated state is made to pay for war damage' },
      { term: 'appeasement', means: 'giving in to a power’s demands to avoid war' },
      { term: 'Holocaust', means: 'the state murder of about six million Jews by Nazi Germany and its helpers' },
      { term: 'genocide', means: 'the deliberate destruction of a national, ethnic or religious group' },
    ],
    homework: {
      deed: 'Read one first-person account from a survivor or a veteran',
      how: 'Choose a short account from a museum, such as the U.S. Holocaust Memorial Museum’s survivor testimonies or the Imperial War Museums’ collections, or talk with a veteran in your own family. Spend 10 to 15 minutes. Write down who, when, where, and one detail you will remember.',
      link: 'https://www.ushmm.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hist203-4',
    title: 'Cold War Europe and the European Union',
    minutes: 14,
    goals: [
      'Describe how Europe was divided after 1945 and how the Cold War ended',
      'Explain why European leaders pooled coal and steel',
      'Trace the steps from the first treaty to the European Union',
    ],
    steps: [
      {
        say: 'Last lesson ended in 1945, with Europe in ruins. Now: how the winners fell out, how the Cold War ended, and how old enemies became partners.',
        board: {
          title: 'HIST 203 · Lesson 4: Cold War and the EU',
          lines: [
            '1945: Europe in ruins, split east and west',
            'Iron Curtain, Berlin, NATO, the Warsaw Pact',
            '1989: the wall falls',
            'From coal and steel to the European Union',
          ],
        },
      },
      { say: 'In 1945 Germany lay in ruins, split into four zones run by the U.S., Britain, France and the Soviets. Berlin, deep in the Soviet zone, was split too.' },
      { say: 'The U.S. and the Soviet Union, once allies, became rivals. Each had nuclear weapons and a rival system: market democracy against one-party communism.' },
      { say: 'In 1946 Churchill said an iron curtain had come down across Europe. East of it, Soviet-backed communists took power in Poland, Hungary and elsewhere.' },
      {
        say: 'The U.S. answered with aid. The Marshall Plan, from 1948, sent about $13 billion to rebuild western Europe. The Soviets refused it for their allies.',
        board: {
          title: 'Dividing Europe',
          lines: [
            '1947: Truman Doctrine: aid to states resisting communism',
            '1948–49: Berlin Blockade and the airlift',
            '1949: NATO founded; West and East Germany formed',
            '1955: the Warsaw Pact',
            '1961: the Berlin Wall',
          ],
        },
      },
      { say: 'In 1948 Stalin cut off Berlin’s roads and rail. For nearly a year, planes flew in food and coal. The blockade ended in May 1949 without war.' },
      { say: 'In 1961 East Germany built a wall across Berlin to stop its people leaving. At least 140 people died trying to cross it.' },
      { say: 'Neither side wanted direct war. They fought through others, as in Korea and Vietnam. Soviet troops crushed Hungary in 1956 and Czechoslovakia in 1968.' },
      { say: 'By the 1980s the Soviet economy had stalled. Poland’s Solidarity began in 1980, and Gorbachev’s glasnost and perestroika let people speak out.' },
      {
        say: 'In 1989 communist governments fell across eastern Europe, mostly peacefully. The Berlin Wall opened on November 9. Germany reunited in 1990.',
        board: {
          title: 'The end of the Cold War',
          lines: [
            '1980: Solidarity in Poland',
            '1985: Gorbachev; glasnost and perestroika',
            '1989: Hungary, Poland, East Germany, Czechoslovakia',
            'Nov. 9, 1989: the Berlin Wall opens',
            'Oct. 3, 1990: Germany reunited; Dec. 1991: USSR ends',
          ],
        },
      },
      {
        check: {
          ask: 'Which pair correctly matches the alliance to its side?',
          replies: [
            'NATO was the Soviet bloc’s alliance; the Warsaw Pact was the West’s',
            'NATO was the Western alliance; the Warsaw Pact was the Soviet bloc’s',
            'Both alliances were formed to fight Germany',
          ],
          right: 1,
          why: 'NATO (1949) joined the U.S., Canada and western European states. The Warsaw Pact (1955) joined the Soviet Union and its eastern European allies.',
        },
      },
      {
        solve: {
          title: 'How long did the Wall stand?',
          prompt: 'The Berlin Wall went up in 1961 and opened on November 9, 1989. By calendar years, how many years did it stand?',
          answer: 28,
          unit: 'years',
          hints: [
            'Subtract the years: 1989 − 1961.',
            '1989 − 1960 = 29, then take away 1 more.',
          ],
          solution: '1989 − 1961 = 28 years. A baby born the year it went up was 28 when it opened.',
          after: 'Twenty-eight years. For an entire generation, a wall was a fact of life.',
        },
      },
      { say: 'Meanwhile in the west, leaders asked a different question: how do we make sure France and Germany never fight again?' },
      { say: 'On May 9, 1950, France’s foreign minister Robert Schuman proposed pooling French and German coal and steel. Jean Monnet had designed the plan.' },
      {
        lab: {
          title: 'Pooling coal and steel',
          at: 0,
          intro: 'Come to the demonstration table. Two piles lie on a map of the Rhine: Ruhr coal on the German side, Lorraine iron ore on the French.',
          steps: [
            {
              do: 'Look at the two piles',
              see: 'Making steel needs both iron ore and coal. Germany had the Ruhr’s coal, France had Lorraine’s ore. Each needed the other’s, and the two countries had fought over both regions.',
            },
            {
              do: 'Ask what steel built',
              ask: 'Why would controlling coal and steel also mean controlling a country’s power to make war?',
              replies: [
                'Steel is used only for railways',
                'Coal is used only for heating homes',
                'Tanks, guns and ships are made mostly of steel',
              ],
              right: 2,
              why: 'Steel built the weapons of industrial war. Whoever controlled the supply could arm. Putting it under shared control made secret rearming hard.',
            },
            {
              do: 'Place both under one authority',
              see: 'Schuman proposed a common High Authority over French and German coal and steel, open to other countries. Neither could build up for war without the other seeing.',
            },
            {
              do: 'Count the founders',
              ask: 'Six countries signed the 1951 treaty. France and West Germany were two. Which four were the others?',
              replies: [
                'Britain, Spain, Poland and Sweden',
                'Italy, Belgium, the Netherlands and Luxembourg',
                'Austria, Greece, Ireland and Denmark',
              ],
              right: 1,
              why: 'The Six were France, West Germany, Italy, Belgium, the Netherlands and Luxembourg. Britain stayed out at first and joined in 1973.',
            },
          ],
          record: 'In your own words: why start with coal and steel rather than a grand treaty of friendship?',
          after: 'Schuman said such a plan would make war between France and Germany not only unthinkable but materially impossible. That idea is behind the Union.',
        },
      },
      {
        say: 'The plan worked, so the Six went further. Step by step, the coal and steel pool grew into a common market and then a union.',
        board: {
          title: 'From coal to the EU',
          lines: [
            '1951: Coal and Steel Community, six states',
            '1957: Treaty of Rome creates a common market (EEC)',
            '1973: Britain, Ireland and Denmark join',
            '1993: European Union (Maastricht Treaty); single market',
            '2002: euro notes and coins; 2004: eastern states join',
          ],
        },
      },
      {
        check: {
          ask: 'Which sequence is in the right order?',
          replies: [
            'The European Union, then the Treaty of Rome, then the Coal and Steel Community',
            'The Treaty of Rome, the Coal and Steel Community, then the euro',
            'The Coal and Steel Community, the Treaty of Rome, then the European Union',
          ],
          right: 2,
          why: 'The Coal and Steel Community came first (1951), then the Treaty of Rome and its common market (1957). The EU itself was created in 1993.',
        },
      },
      { say: 'Today the EU has 27 member states. They share a single market, many share the euro, and citizens can live and work in any member state.' },
      { say: 'The EU is still argued over: Brussels’ power, migration, who pays for a member’s debt. Britain voted to leave in 2016 and left in 2020.' },
      {
        check: {
          ask: 'A friend says, “The EU is just one big country.” What is the best reply?',
          replies: [
            'It is a union of independent states that share some powers, such as trade rules, by treaty',
            'It is one country with one army',
            'It is only a military alliance',
          ],
          right: 0,
          why: 'Member states stay sovereign and agree by treaty to share some powers. The EU has its own institutions and laws, but no single army or single government of a nation.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did pooling coal and steel make war between France and Germany less likely?',
          look: ['coal', 'steel', 'weapons', 'shared', 'authority', 'trust'],
          model: 'Steel makes weapons, so putting coal and steel under a shared authority meant neither country could secretly arm. Working together also built habits of trust and common interests that made war less thinkable.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'After 1945 Europe split into a Western bloc (NATO) and a Soviet bloc (Warsaw Pact), with Germany and Berlin divided.',
      'Communist governments fell in 1989, the Wall opened on November 9, and the Soviet Union ended in 1991.',
      'The 1950 Schuman Plan pooled French and German coal and steel so war between them became practically impossible.',
      'That pool grew into the Treaty of Rome (1957), the European Union (1993), the euro and today’s 27 members.',
    ],
    words: [
      { term: 'Cold War', means: 'the rivalry between the U.S. and the Soviet Union, 1945–1991, fought short of direct war' },
      { term: 'Iron Curtain', means: 'Churchill’s name for the line dividing communist eastern Europe from the West' },
      { term: 'Marshall Plan', means: 'U.S. aid that helped rebuild western Europe after 1948' },
      { term: 'NATO', means: 'the Western military alliance founded in 1949' },
      { term: 'glasnost', means: 'Gorbachev’s policy of openness, meaning “publicity” or “speaking out”' },
      { term: 'European Union', means: 'the union of 27 European states that share a market and some laws by treaty' },
      { term: 'euro', means: 'the common currency used by many EU states since 2002' },
      { term: 'single market', means: 'an area where goods, services, money and people move freely between members' },
    ],
    homework: {
      deed: 'Ask someone who remembers 1989, or watch a news clip, and write what you learn',
      how: 'Ask an adult who remembers the fall of the Berlin Wall (a parent, teacher or neighbor), or watch a short archive news clip from November 9–10, 1989. Write five sentences: what they remember, how they felt, and what they thought would happen next.',
    },
  },
  // ───────────────────────────────────────────── 5
  {
    id: 'hist203-5',
    title: 'Cause chains: conditions, triggers, responses',
    minutes: 14,
    goals: [
      'Sort the causes of an event into conditions, triggers and responses',
      'Avoid the two classic mistakes: one-cause stories and hindsight',
      'Check a cause chain of your own before you write it up',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one told the story of modern Europe. This unit is practice: the same tools, on fresh cases, until you are sure of them.',
        board: {
          title: 'HIST 203 · Practice: cause chains',
          lines: [
            'A fresh case: the Irish Famine of the 1840s',
            'Three kinds of cause: conditions, triggers, responses',
            'Sort them, put numbers on them',
            'Then check your own chain',
          ],
        },
      },
      { say: 'Here is a trap. Ask a beginner why something happened and you get one cause. Historians almost always find a chain, and it helps to sort the links.' },
      {
        say: 'Three kinds of link. Conditions stand for years. A trigger is the sudden event that sets things off. Responses are what people did next.',
        board: {
          title: 'Sorting causes',
          lines: [
            'Condition: slow, already in place for years',
            'Trigger: the sudden event that sets it off',
            'Response: what people with power chose to do',
            'The same trigger can end very differently',
          ],
        },
      },
      { say: 'Our fresh case is Ireland. In 1845 a blight, a mold that rots the crop in the field, struck potatoes across Europe. In Ireland it became a famine.' },
      { say: 'Why Ireland? Because of conditions. Millions of poor tenant families lived on tiny rented plots, and the potato fed a family from very little land.' },
      { say: 'Ireland was part of the United Kingdom then, governed from London. About 8 million people lived there in 1841, and many had no other main food.' },
      {
        check: {
          ask: 'In September 1845 the first reports came of potato blight in Ireland. In our three kinds of cause, what is that?',
          replies: [
            'A condition',
            'A trigger',
            'A response',
          ],
          right: 1,
          why: 'It was the sudden event that set off the crisis. Conditions, such as heavy dependence on one crop, had been in place for years before it.',
        },
      },
      { say: 'Conditions are the quiet part of any story, and they are what historians dig for. Ask what was already true before the event began.' },
      {
        lab: {
          title: 'Sorting the Irish cause cards',
          at: 0,
          intro: 'Come to the demonstration table. Cards for the Irish case lie in a jumble. Pick each one up and say which kind of cause it is.',
          steps: [
            {
              do: 'Pick up: “Tenants rent tiny plots”',
              ask: 'Which kind of cause is this card?',
              replies: ['A condition', 'A trigger', 'A response'],
              right: 0,
              why: 'It was true for years before 1845, and it explains why one crop failure hit so hard. Conditions are the slow, standing causes.',
            },
            {
              do: 'Pick up: “Parliament repeals the Corn Laws, 1846”',
              ask: 'Which kind of cause is this card?',
              replies: ['A trigger', 'A condition', 'A response'],
              right: 2,
              why: 'The Corn Laws taxed imported grain, and repeal let cheaper grain in. It was a choice made after the blight began, so it is a response.',
            },
            {
              do: 'Pick up: “Blight returns in later years”',
              ask: 'The blight came back for several years running. Why does that matter for the chain?',
              replies: [
                'It shows the trigger was not a single bad season, which made the crisis last',
                'It proves the blight was a condition',
                'It shows nobody responded',
              ],
              right: 0,
              why: 'A repeating trigger kept destroying the crop, so relief that might have met one bad year could not meet several. Look at how long a trigger lasts, not just when it starts.',
            },
            {
              do: 'Lay the cards in a line',
              see: 'Conditions on the left, years old. The trigger in the middle, one autumn. Responses on the right, spread over about seven years. Read left to right it is a chain, not a single cause.',
            },
          ],
          record: 'In your own words: why is “the blight caused the famine” too simple?',
          after: 'The same blight hit other countries too, and none suffered as Ireland did. Conditions and responses explain the difference.',
        },
      },
      { say: 'Responses are where historians argue most. Relief works, soup kitchens and the repeal of the Corn Laws came, while grain was still exported.' },
      { say: 'Historians still debate how much blame the government in London deserves. You can describe the response accurately and still argue about the blame.' },
      {
        solve: {
          title: 'How much did a country lose?',
          prompt: 'Ireland had about 8 million people in 1841 and about 6.5 million in 1851, counting deaths and emigration. By what percent did the population fall? Round to a whole number.',
          answer: 19,
          tolerance: 1,
          unit: '%',
          hints: [
            'Percent change = (old − new) ÷ old × 100.',
            '8 − 6.5 = 1.5 million. Now 1.5 ÷ 8.',
          ],
          solution: '8 − 6.5 = 1.5 million. 1.5 ÷ 8 = 0.1875, about 19%. Historians estimate roughly a million died and about a million left, and the drop also reflects births that never happened.',
          after: 'Nearly a fifth of a country gone in ten years. Numbers can carry the scale that a single story cannot.',
        },
      },
      {
        say: 'Now one more case on your own, from unit one. Sort the French Revolution the same way. Start with the conditions.',
        board: {
          title: '1789: sort it yourself',
          lines: [
            'Conditions: debt, tax privilege, Enlightenment ideas',
            'Triggers: the failed harvest of 1788, bread prices',
            'Responses: the Estates-General, the National Assembly',
            'Notice that a response can also become a new cause',
          ],
        },
      },
      {
        check: {
          ask: 'Which was a standing condition of 1789, not a trigger or a response?',
          replies: [
            'Nobles and clergy paid few taxes, so the king could not raise money fairly',
            'A crowd stormed the Bastille on July 14',
            'The Third Estate declared itself the National Assembly',
          ],
          right: 0,
          why: 'Tax privilege had existed for generations. The Bastille and the National Assembly were events within the crisis, not the slow causes beneath it.',
        },
      },
      { say: 'Two mistakes to catch: calling the trigger the cause, and hindsight, which treats the outcome as if people saw it coming.' },
      {
        check: {
          ask: 'A student writes: “In 1845 the government should have known the famine would last seven years.” What is wrong?',
          replies: [
            'Nothing, since the famine did last that long',
            'It uses hindsight: nobody in 1845 knew how long the blight would last',
            'It names a trigger instead of a condition',
          ],
          right: 1,
          why: 'Hindsight treats an outcome as visible in advance. To judge a decision fairly, ask what the people who made it could actually see at the time.',
        },
      },
      {
        say: 'Here is a short checklist for any cause chain you write. Run through it before you hand the work in.',
        board: {
          title: 'Check your chain',
          lines: [
            'Did I name at least one slow condition?',
            'Did I name the trigger, and when it hit?',
            'Did I name a response, and who chose it?',
            'Did I say “helped cause”, not “alone caused”?',
            'Would people at the time have known this?',
          ],
        },
      },
      { note: { prompt: 'Pick any event, from this class or your own life, and write one condition, one trigger and one response.', example: 'Event: my team lost. Condition: we never practiced together. Trigger: our best player was hurt. Response: the coach changed nothing.' } },
      { pause: 'Any questions about sorting causes, or about the Irish case? Ask me anything, with V to talk or by typing.' },
    ],
    recap: [
      'Sort causes into conditions (slow), triggers (sudden) and responses (choices made next).',
      'The blight struck all of Europe, but Ireland’s conditions and the responses made it a famine.',
      'Avoid one-cause stories and hindsight, and say “helped cause” when it is true.',
      'Put numbers on the scale: the Irish population fell by nearly a fifth between 1841 and 1851.',
    ],
    words: [
      { term: 'condition', means: 'a slow, standing cause already in place for years before an event' },
      { term: 'trigger', means: 'the sudden event that sets a crisis off' },
      { term: 'response', means: 'what people with power chose to do after an event began' },
      { term: 'hindsight', means: 'seeing events as clear in advance only because you know how they ended' },
      { term: 'blight', means: 'a plant disease that rots a crop, such as the potato blight of the 1840s' },
    ],
    homework: {
      deed: 'Write a cause chain for one event and run the checklist on it',
      how: '1. Pick an event from this class (the Revolution, the unification of Germany, the fall of the Wall) or from your own life.\n2. On one page write one condition, one trigger and one response, each with a date or a time.\n3. Add one sentence that says what you cannot know without more sources.\n4. Run the five-question checklist from the board and fix any answer that fails.\n5. Keep the page to show later.',
    },
  },
  // ───────────────────────────────────────────── 6
  {
    id: 'hist203-6',
    title: 'Reading a source: who, when, for whom',
    minutes: 14,
    goals: [
      'Ask the four questions of any source',
      'Say what a source can show and what it cannot',
      'Write a short source note a reader can trust',
    ],
    steps: [
      {
        say: 'Today we practice the habit that separates a historian from a fan: never just read a source, always interrogate it. Four questions do the job.',
        board: {
          title: 'HIST 203 · Practice: reading a source',
          lines: [
            'Who made it?',
            'When, compared with the event?',
            'For whom, and why?',
            'What can it not tell me?',
          ],
        },
      },
      { say: 'Our fresh case is December 1914, the first Christmas of the Great War. In some places along the Western Front, soldiers left their trenches and met.' },
      { say: 'It was not an order. Soldiers did it on their own. Historians know of it from sources, and the sources do not all say the same thing.' },
      {
        say: 'There are letters, diaries, official orders and newspapers. Each is a primary source, made close to the time, and each has its own slant.',
        board: {
          title: 'Three sources, one truce',
          lines: [
            'A private’s letter to his mother, Dec. 26',
            'An officer’s order about mixing with the enemy',
            'A newspaper photo printed some weeks later',
            'A memoir published fifty years on',
          ],
        },
      },
      { say: 'Question one is who. A private, an officer and an editor each saw the truce from a different place, with different things to protect.' },
      {
        check: {
          ask: 'Which of these four is the weakest as a witness of what soldiers did on December 25, 1914?',
          replies: [
            'The letter written the next day',
            'The officer’s order',
            'The memoir published fifty years later',
            'The photo printed a few weeks later',
          ],
          right: 2,
          why: 'Memory shifts over fifty years and a memoir is written to be read. It is still useful, but for the event itself the sources made at the time come first.',
        },
      },
      {
        lab: {
          title: 'Interrogating three sources',
          at: 1,
          intro: 'Come to the source cases. Three sources on the 1914 truce lie open, written in the style of the real ones. Put the four questions to each.',
          steps: [
            {
              do: 'Read the private’s letter',
              see: 'A young soldier writes to his mother that men on both sides climbed out and shook hands, swapped cigarettes and tins of food, and buried the dead between the lines. He says to tell no one worried.',
            },
            {
              do: 'Ask: for whom did he write?',
              ask: 'He ends: “Don’t worry about me.” How might that line shape what he chose to tell?',
              replies: [
                'It shows he wrote only to deceive her',
                'It tells us nothing at all',
                'He wrote to a worried mother, so he may have softened the danger',
              ],
              right: 2,
              why: 'A letter home is shaped by its reader. It is still a real witness, but he may leave out fear and fighting. Audience is part of the evidence.',
            },
            {
              do: 'Read the officer’s order',
              see: 'A brigade order warns that there must be no friendly mixing with the enemy, and that officers are responsible. It is typed, numbered and dated, written to be obeyed.',
            },
            {
              do: 'Ask: what does the order prove?',
              ask: 'If the truce never happened, why would the order exist?',
              replies: [
                'It would not exist: such an order shows commanders feared it or knew of it',
                'It would exist anyway as a routine form',
                'It proves the truce happened everywhere',
              ],
              right: 0,
              why: 'An order against something suggests the thing was happening or feared. But it cannot show how widespread it was, or what soldiers did.',
            },
            {
              do: 'Compare the three',
              see: 'The letter gives a feeling. The order gives the worry of authority. The photo, printed later, may show a staged or later moment. Together they build a picture none gives alone.',
            },
          ],
          record: 'In your own words: which one source would you trust most, and what would you still want to check?',
          after: 'Notice that none was “lying”. Each was made by someone, for someone. Your job is to know who and why.',
        },
      },
      {
        say: 'Closeness cuts both ways. A letter written at once is fresh, but wartime letters were read by censors, and men wrote what they were allowed to.',
        board: {
          title: 'Near the event, or far from it',
          lines: [
            'Near: fresh detail, less time for memory to shift',
            'Near: may be censored, hurried, or written in fear',
            'Far: calmer and fuller, but memory has reshaped it',
            'Rule: nearer is usually stronger, never perfect',
          ],
        },
      },
      { say: 'Notice that “biased” is not a verdict. Every source has a slant. Naming the slant is where your question starts, not where it ends.' },
      { say: 'This is only a start. HIST 301 goes deep into method. Here the aim is the habit: four questions, every time, before you quote a source.' },
      {
        say: 'One more habit: separate what a source says from what you infer from it. “He wrote that men shook hands” is what it says. “Everyone did” is inference.',
        board: {
          title: 'Says versus infers',
          lines: [
            'It says: the letter reports handshakes',
            'It supports: some men met, at least in his part of the line',
            'It does not show: that this happened everywhere',
            'Write the claim no larger than the source',
          ],
        },
      },
      { say: 'Ask the questions before you decide what a source proves, not after. Once you like a quotation, it is hard to be fair to it.' },
      {
        check: {
          ask: 'Which claim stays within what the private’s letter can support?',
          replies: [
            'All British soldiers stopped fighting on Christmas Day',
            'At least in the part of the line where he served, some soldiers met the enemy',
            'The truce proves the war was almost over',
          ],
          right: 1,
          why: 'One letter speaks for one man’s place and time. The first and third claims stretch it far past its evidence. Keep the claim as large as the source, and no larger.',
        },
      },
      {
        solve: {
          title: 'How far from the event?',
          prompt: 'The truce was on December 25, 1914. Suppose a memoir of it was published in 1964. How many years passed between the event and the memoir?',
          answer: 50,
          tolerance: 0,
          unit: 'years',
          hints: [
            'Subtract the earlier year from the later.',
            '1964 − 1914.',
          ],
          solution: '1964 − 1914 = 50 years. Half a century is a long time for memory, which is why the near-in-time sources come first.',
          after: 'Fifty years. Not worthless, but a reason to cross-check the memoir against earlier sources.',
        },
      },
      {
        say: 'Now what a source note looks like. In one short paragraph it says who made the source, when, for whom, and what it can and cannot show.',
        board: {
          title: 'A source note, in five parts',
          lines: [
            'Who made it, and what kind of source is it?',
            'When, compared with the event?',
            'For whom, and for what purpose?',
            'What it can show',
            'What it cannot show',
          ],
        },
      },
      { say: 'Keep it short, four to six sentences. A reader should be able to decide, from your note alone, how far to trust the quote you pulled from it.' },
      {
        code: {
          title: 'Write a source note',
          kind: 'write',
          prompt: 'An invented source: a letter dated May 3, 1916, from Private John Reed to his sister, describing life in the trenches. Write a four- to six-sentence source note: who, when, for whom, what it can show, and what it cannot.',
          starter: 'This is a letter.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Says who wrote it and when', uses: 'reed|private', flags: 'i' },
            { name: 'Names the audience or purpose', uses: 'sister|audience|wrote to|purpose|reader', flags: 'i' },
            { name: 'Says what it cannot show', uses: 'cannot|can’t|does not show|doesn’t show|limit|only one|not tell', flags: 'i' },
          ],
          hints: [
            'Open with who and when: Private John Reed, May 3, 1916.',
            'Then for whom: his sister, which may shape what he chose to say.',
            'End with a limit: one soldier’s view of one place, so it cannot speak for the whole army.',
          ],
          solution: 'This is a letter written on May 3, 1916, by Private John Reed to his sister. It was made during the war, within days of what it describes, which makes it a strong witness. He wrote to a family member, so he may have softened the danger or left out fear. It can show daily routines, food and mood in his part of the line. It cannot show what other units saw, and it cannot tell us about orders he never heard.',
          review: 'Look for who, when, for whom, one thing it shows and one limit. Praise a limit stated plainly; ask for the audience if the note forgets it.',
          after: 'Good. A note like that lets a reader decide how far to trust your source, which is the whole point.',
        },
      },
      { note: { prompt: 'Write the four source questions in your own words, and one source from your own life you could ask them of.', example: 'Who, when, for whom, what is missing. A text from a friend: written for me, in a mood, not the whole story.' } },
      { pause: 'Any questions about the four questions or the source note? Ask now, with V or by typing.' },
    ],
    recap: [
      'Ask four things of every source: who made it, when, for whom and why, and what it cannot tell you.',
      'A source made close to the event is usually stronger, but each one has a slant from its audience.',
      'Keep what a source says apart from what you infer, and keep your claim no larger than the source.',
      'A short source note lets readers judge how far to trust what you quote.',
    ],
    words: [
      { term: 'primary source', means: 'a record made at the time by someone who lived it, such as a letter or order' },
      { term: 'audience', means: 'the person or group a source was made for, which shapes what it says' },
      { term: 'inference', means: 'a conclusion you draw from a source rather than something it states' },
      { term: 'provenance', means: 'the record of who made a source and who has held it since' },
      { term: 'cross-check', means: 'compare a source against others to see what agrees and what does not' },
    ],
    homework: {
      deed: 'Write a source note on a real document from your own family or home',
      how: '1. Find one dated document at home (a letter, a postcard, a certificate, an old photo with a date).\n2. Answer the four questions in writing: who made it, when, for whom and why, what it cannot tell you.\n3. Write your answers as a five-sentence source note.\n4. Add one question you would like to ask a family member about it.\n5. Keep the note beside the document.',
    },
  },
  // ───────────────────────────────────────────── 7
  {
    id: 'hist203-7',
    title: 'Numbers, maps and fair comparisons',
    minutes: 14,
    goals: [
      'Work out percent change and time spans from dates and counts',
      'Read two maps of one place side by side',
      'Spot a misleading comparison and fix it',
    ],
    steps: [
      {
        say: 'History is not only stories. It runs on numbers and maps, and both can mislead. Today you will practice reading them and using them fairly.',
        board: {
          title: 'HIST 203 · Practice: numbers and maps',
          lines: [
            'Percent change and spans of time',
            'Reading one place on two maps',
            'Fair comparisons: shares, not just totals',
            'Checking your own arithmetic',
          ],
        },
      },
      { say: 'Start with time. The Berlin Wall went up on August 13, 1961, and opened on November 9, 1989. A span of years is the later year minus the earlier.' },
      { say: 'Then check the months. 1989 minus 1961 is 28, and November comes after August, so the span is a full 28 years and a bit.' },
      {
        solve: {
          title: 'How long did the Wall stand?',
          prompt: 'The Berlin Wall was built on August 13, 1961, and opened on November 9, 1989. How many full years did it stand?',
          answer: 28,
          tolerance: 0,
          unit: 'years',
          hints: [
            'Subtract 1961 from 1989.',
            'Then check: is November 9 past August 13? It is, so no year is taken off.',
          ],
          solution: '1989 − 1961 = 28. November 9 comes after August 13, so a full 28 years had passed, plus nearly three months.',
          after: 'Twenty-eight years. A whole generation grew up beside it.',
        },
      },
      { say: 'Spans like this test a loose claim against the dates. If someone says the Wall stood “for a generation”, the arithmetic says whether that is fair.' },
      { say: 'Next, percent change. The formula is the new minus the old, divided by the old. Always divide by the OLD number, the starting point.' },
      {
        say: 'Example: the European Coal and Steel Community began with 6 states, and the EU now has 27. That is 21 more states.',
        board: {
          title: 'Percent change',
          lines: [
            'Change = new − old',
            'Percent = change ÷ old × 100',
            'Example: (27 − 6) ÷ 6 = 3.5, which is 350%',
            'Divide by the starting number, never the end',
          ],
        },
      },
      { say: 'Try one before we go on. Pick the old number, find the change, divide, and read the result as a percent of where you started.' },
      {
        check: {
          ask: 'A town had 2,000 people in 1851 and 3,000 in 1901. What is the percent change?',
          replies: [
            '33%',
            '50%',
            '150%',
            '67%',
          ],
          right: 1,
          why: 'The change is 1,000, divided by the old number 2,000, giving 0.5, or 50%. Dividing by the new number would give 33%, a very common slip.',
        },
      },
      {
        say: 'Maps are arguments too. Before you read the map, read its frame: its title and date, its legend, its scale and its maker.',
        board: {
          title: 'Reading a map',
          lines: [
            'Title and date: which year is this?',
            'Legend: what do the colors and lines mean?',
            'Scale and direction: how big, which way?',
            'Maker: who drew it, and for whom?',
          ],
        },
      },
      {
        lab: {
          title: 'Two maps of one place',
          at: 0,
          intro: 'Come to the demonstration table. Two maps of central and eastern Europe lie on it, one for 1914 and one for 1920. Lay one over the other.',
          steps: [
            {
              do: 'Read the 1914 map',
              see: 'Four empires fill the east and center: the German, the Austro-Hungarian, the Russian and, to the southeast, the Ottoman. No state called Poland appears on it.',
            },
            {
              do: 'Read the 1920 map',
              ask: 'What is the biggest change a historian would notice?',
              replies: [
                'The empires still stand, with new names',
                'Three empires are gone, replaced by new or restored states',
                'Europe has fewer states than in 1914',
              ],
              right: 1,
              why: 'The war ended three of the four empires of 1914, and new states took their place, including Poland, Czechoslovakia and Austria. The Ottoman Empire’s end came in 1922.',
            },
            {
              do: 'Check Poland’s span',
              ask: 'Poland was partitioned out of existence in 1795 and restored in 1918. How long was it off the map?',
              replies: ['123 years', '23 years', '213 years'],
              right: 0,
              why: '1918 minus 1795 is 123 years. Poles kept their language and culture, and the idea of a state, through that whole time. Nationalism, as in lesson two, never needs a map to survive.',
            },
            {
              do: 'Read the legend',
              see: 'The legend says the 1920 borders are “as drawn in the treaties.” Treaty borders were drawn by diplomats, and many people found themselves on the wrong side of a new line.',
            },
          ],
          record: 'In your own words: what can two maps show that one map cannot?',
          after: 'A single map is a snapshot. Two of the same place show change, which is what history is about.',
        },
      },
      { say: 'A border line is a decision somebody made, and the people living on each side had to live with it. Hold that thought when you read a treaty map.' },
      { say: 'Now fair comparisons. The commonest trap is comparing totals when the things compared are different in size. Compare shares.' },
      {
        solve: {
          title: 'Which town lost more?',
          prompt: 'Town A had 3,000 people and lost 300 in a bad decade. Town B had 10,000 people and lost 500. What percent of its people did Town A lose?',
          answer: 10,
          tolerance: 0,
          unit: '%',
          hints: [
            'Share lost = lost ÷ starting population.',
            '300 ÷ 3,000.',
          ],
          solution: '300 ÷ 3,000 = 0.10, or 10%. Town B lost 500 ÷ 10,000 = 5%. B lost more people, but A lost the bigger share.',
          after: 'Yes. The bigger loss in people was Town B’s, the bigger loss in shares was Town A’s. Always say which you mean.',
        },
      },
      {
        say: 'More traps: a start year picked to flatter your claim, counts from sources with different definitions, and a chart with its scale left off.',
        board: {
          title: 'Fair comparison checklist',
          lines: [
            'Same units: shares with shares, totals with totals',
            'Same definition: who counted, and what counted?',
            'Fair start and end years, not cherry-picked',
            'Say where the numbers came from',
            'Does the answer sound reasonable? Check it',
          ],
        },
      },
      {
        check: {
          ask: 'A writer says, “Germany lost more people in the war than Belgium did, so Germany suffered more.” What is the main weakness?',
          replies: [
            'It compares totals without allowing for the size of each country',
            'It uses a source',
            'It compares two countries',
          ],
          right: 0,
          why: 'A larger country will lose more in total even at a smaller share. A fair comparison uses shares, and says what was counted and by whom.',
        },
      },
      { say: 'One last check on your own work: does the answer sound reasonable? If you work out a drop of 190 percent in a population, you went wrong somewhere.' },
      {
        check: {
          ask: 'You calculate that a city’s population grew by 400% when it went from 50,000 to 55,000. What should you do?',
          replies: [
            'Report it, since the arithmetic can be trusted',
            'Switch to another year',
            'Recheck it: 5,000 divided by 50,000 is 10%, so the first answer was wrong',
          ],
          right: 2,
          why: 'A small rise cannot be 400%. The change is 5,000, over the old 50,000, giving 10%. A quick sense check catches slips like dividing the wrong way.',
        },
      },
      { note: { prompt: 'Write one misleading comparison you have seen (a news item, an ad, a post) and how you would make it fair.', example: 'Ad: “twice as many wins.” Two out of three games or twenty out of thirty? Say the base.' } },
      { pause: 'Any questions about percent change, the maps or fair comparisons? Ask now, with V or by typing.' },
    ],
    recap: [
      'Span of time: subtract the years, then check the months before you count a full year.',
      'Percent change is the change divided by the old number, times 100.',
      'Two maps of one place show change; read the legend and ask who drew the lines.',
      'Compare shares, not just totals, and sense-check every answer before you use it.',
    ],
    words: [
      { term: 'percent change', means: 'how much a number grew or fell, as a percent of where it started' },
      { term: 'span', means: 'the length of time between two dates' },
      { term: 'partition', means: 'dividing a country between other powers, as Poland was in the 1700s' },
      { term: 'legend', means: 'the key on a map that says what its colors and marks mean' },
      { term: 'cherry-picking', means: 'choosing only the numbers or dates that support your claim' },
    ],
    homework: {
      deed: 'Make one fair comparison from real numbers and note its source',
      how: '1. Pick two places or years you care about (your city then and now, or two European countries).\n2. Find one number for each from a real source, such as a census page, and write the source down.\n3. Work out the change and the percent change, showing your steps.\n4. Write two sentences stating the result fairly, with the start and end years.\n5. Sense-check the answer and keep the page.',
      link: 'https://www.census.gov/',
    },
  },
  // ───────────────────────────────────────────── 8
  {
    id: 'hist203-8',
    title: 'Making a historical argument from evidence',
    minutes: 14,
    goals: [
      'Tell a thesis from a fact and from a vague opinion',
      'Build a paragraph of claim, evidence and reasoning',
      'Meet an objection fairly and check your own argument',
    ],
    steps: [
      {
        say: 'Facts alone are not history. History is an argument: a claim about the past, backed by evidence, that a skeptic could push on. Today we build one.',
        board: {
          title: 'HIST 203 · Practice: an argument',
          lines: [
            'Claim: what you say is true and why it matters',
            'Evidence: specific facts, dates, sources',
            'Reasoning: how the evidence supports the claim',
            'Objection: the best case against you',
          ],
        },
      },
      { say: 'First, a thesis is a claim someone could reasonably dispute. “The war began in 1914” is a fact. “Alliances widened the war” is a thesis.' },
      {
        check: {
          ask: 'Which sentence is a thesis, not a fact and not a vague opinion?',
          replies: [
            'World War I was bad',
            'The war began in 1914',
            'Harsh terms in 1919 helped make a second war likelier, though not alone',
          ],
          right: 2,
          why: 'A thesis is specific and arguable, and it can be backed with evidence. “Bad” is vague, and 1914 is simply a fact that nobody disputes.',
        },
      },
      {
        say: 'A good thesis answers a how or why question. Turn your topic into a question first, then answer it with a claim you could defend.',
        board: {
          title: 'From topic to thesis',
          lines: [
            'Topic: the Schuman Plan',
            'Question: why was it made?',
            'Thesis: mainly to make war between France and Germany impossible',
            'Test: could a smart person disagree?',
          ],
        },
      },
      { say: 'Our fresh case: why was the coal and steel community founded? Two theses compete. One says peace was its main aim. The other says money was.' },
      {
        say: 'Take the first. The Schuman Declaration of May 9, 1950 spoke of making war between France and Germany not only unthinkable but materially impossible.',
        board: {
          title: 'Thesis: it was mainly about peace',
          lines: [
            'Claim: pooling coal and steel was meant to prevent war',
            'Evidence: the Schuman Declaration, May 9, 1950',
            'Evidence: steel built weapons, so shared control checked arming',
            'Reasoning: the plan’s own words named war, not profit',
          ],
        },
      },
      { say: 'Notice the order. Claim first, then two facts, then a sentence of reasoning that links them. Without the reasoning, evidence just sits there.' },
      {
        check: {
          ask: 'Which sentence is the reasoning, not just evidence?',
          replies: [
            'The treaty creating the Community was signed in 1951',
            'Steel built weapons, so shared control stopped secret rearming: a peace aim',
            'Schuman spoke on May 9, 1950',
          ],
          right: 1,
          why: 'Reasoning explains how evidence supports the claim. The first and third are facts; the second tells us why those facts show a peace aim.',
        },
      },
      { say: 'Now the objection. A skeptic says France also needed German coal and a market for its steel. That is true, and an honest argument admits it.' },
      {
        say: 'Meet it with a hedge and a reason. Not “economics did not matter”, but “economic gain made the plan workable, while the stated aim was peace.”',
        board: {
          title: 'Answering an objection',
          lines: [
            'State it fairly: “Critics note that…”',
            'Concede what is true',
            'Say why it does not overturn your claim',
            'Use measured words: mainly, helped, largely',
          ],
        },
      },
      {
        check: {
          ask: 'Which reply to the objection is fairest?',
          replies: [
            'Economics played no part at all',
            'Coal and trade mattered, but the founders’ own words put peace first',
            'Only people who studied economics would object',
          ],
          right: 1,
          why: 'It states the objection, concedes what is true, and keeps the claim. Overclaiming, or sneering at the critic, weakens an argument.',
        },
      },
      { say: 'Write plainly. Short sentences are easier to check, and a reader can see at once which one is the claim, which the evidence and which the reasoning.' },
      { say: 'Now you write. Five to nine sentences: claim, two pieces of evidence, your reasoning, an objection, and your answer to it.' },
      {
        code: {
          title: 'Argue it in one paragraph',
          kind: 'write',
          prompt: 'In five to nine sentences, argue that the Schuman Plan was mainly about preventing war. Give a claim, two facts as evidence, your reasoning, one objection (such as economics), and your reply.',
          starter: 'The Schuman Plan was a good idea.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Between 80 and 220 words', words: [80, 220] },
            { name: 'Uses evidence (the plan, coal, steel or 1950)', uses: 'schuman|coal|steel|1950|1951', flags: 'i' },
            { name: 'Gives reasoning with a link word', uses: 'because|since|which shows|this means|so ', flags: 'i' },
            { name: 'Meets an objection', uses: 'however|critics|although|but|objection|some argue', flags: 'i' },
            { name: 'Names war or peace', uses: 'war|peace', flags: 'i' },
          ],
          hints: [
            'Open with the claim: the plan was mainly about peace.',
            'Two facts: the Schuman Declaration of May 9, 1950, and steel making weapons.',
            'Then reasoning with “because”, then “However, critics note…” and your answer.',
          ],
          solution: 'The Schuman Plan was mainly about preventing war between France and Germany. In his declaration of May 9, 1950, Robert Schuman said it would make such a war not only unthinkable but materially impossible. Coal and steel built the weapons of industrial war, so placing both under a shared authority meant neither country could rearm unseen. That is why the plan fits a peace aim better than a profit aim. However, critics note that France also needed German coal and a market for its steel. That is true, and economic gain made the plan workable, but the founders’ own words put peace first. Economics helped the plan along, though peace was its stated aim.',
          review: 'Look for a clear claim, two facts, a sentence of reasoning, a fairly stated objection and a reply. Praise measured words such as mainly or largely; ask for the reasoning if the facts simply sit in a list.',
          after: 'That is the shape of a real historical argument, from a school essay to a senior thesis.',
        },
      },
      { say: 'Before you hand any argument in, test it. Read it as your fiercest critic would, and ask where it is weakest. Fix that line first.' },
      { say: 'Reading it aloud helps. If you stumble over a sentence, a reader will too, and a stumble often marks a missing link in the reasoning.' },
      {
        explain: {
          ask: 'In your own words: what are the four parts of a historical argument, and why is the objection part important?',
          look: ['claim', 'evidence', 'reasoning', 'objection', 'fair', 'honest'],
          model: 'A claim, evidence to support it, reasoning that links the two, and an objection with an answer. The objection matters because it shows you have tested your claim against the best case against it, which makes the argument more honest and more convincing.',
        },
      },
      { pause: 'Any questions about theses, evidence or objections? Ask me anything now, with V or by typing.' },
    ],
    recap: [
      'A thesis is a claim a reasonable person could dispute, not a plain fact and not a vague opinion.',
      'Build the paragraph in order: claim, evidence, reasoning, objection and reply.',
      'Reasoning is the sentence that explains how the evidence supports the claim.',
      'Meet the best objection fairly, concede what is true, and use measured words.',
    ],
    words: [
      { term: 'thesis', means: 'the main arguable claim that a piece of historical writing sets out to support' },
      { term: 'evidence', means: 'specific facts, dates and sources that back a claim' },
      { term: 'reasoning', means: 'the explanation of how the evidence supports the claim' },
      { term: 'objection', means: 'the strongest case someone could make against your claim' },
      { term: 'hedge', means: 'a measured word, like mainly or largely, that keeps a claim honest' },
    ],
    homework: {
      deed: 'Write a one-paragraph argument on a question from this class',
      how: '1. Choose a question: was the Terror a result of the war, or of the Revolution’s ideas? Did the Treaty of Versailles make a second war likely?\n2. Write a one-sentence claim you could defend.\n3. Add two facts as evidence, and a sentence of reasoning.\n4. Add one objection and your reply.\n5. Read it as a fierce critic, mark the weakest line, and fix it.',
    },
  },
  // ───────────────────────────────────────────── 9
  {
    id: 'hist203-9',
    title: 'The archive job: processing a donated box',
    minutes: 14,
    goals: [
      'Say what an archive does with a donated box, in order',
      'Keep original order and handle papers safely',
      'Write the key parts of a finding aid',
    ],
    steps: [
      {
        say: 'Unit three is on the job: how people paid to do history do it today. First job: an archive intern’s, with a shoebox that arrived this morning.',
        board: {
          title: 'HIST 203 · On the Job: the archive',
          lines: [
            'The case: a donor brings a shoebox of 1918 letters',
            'Paperwork: the deed of gift, the accession number',
            'Order, handling and storage',
            'Description: the finding aid, and a note to the donor',
          ],
        },
      },
      { say: 'Say Ms. Alvarez has brought in her grandfather’s papers: letters and photographs from a U.S. soldier in France in 1918 and 1919. What now?' },
      {
        say: 'Before anyone reads a word, there is paperwork. Without it, an archive may not have the right to keep, show or copy what it holds.',
        board: {
          title: 'First, the paperwork',
          lines: [
            'Deed of gift: the donor signs the papers over',
            'It says who may read them, and any limits',
            'Accession record: number, date, donor, amount',
            'No form, no collection',
          ],
        },
      },
      { say: 'An accession number is often the year plus a running count. The fourteenth gift of 2026 is 2026.14, written on the box and in the log.' },
      {
        check: {
          ask: 'A donor hands over a box and leaves before signing anything. What should the intern do first?',
          replies: [
            'Start sorting, and send the form later',
            'Tell the donor the archive cannot accept the box until the deed of gift is signed',
            'Throw out whatever looks damaged',
          ],
          right: 1,
          why: 'Ownership and permissions must be settled first. Without a signed deed of gift the archive may not be able to keep, show or copy the papers.',
        },
      },
      { say: 'Never post someone’s letters or photographs online without permission. Private people did not write them for the public, and the law may protect them.' },
      { say: 'Next, order. The family kept the letters in the order they arrived, tied with string. That order is evidence. Do not re-sort it to look neat.' },
      {
        say: 'Handling is simple, but strict. Most paper is fine in clean, dry hands. Photographs are handled with gloves, because skin oils mark them.',
        board: {
          title: 'Handling and storage',
          lines: [
            'Pencil only near papers; never ink',
            'No tape, glue, or sticky notes on a page',
            'Replace rusting clips with plastic ones, and note them',
            'Store flat, in acid-free folders and boxes',
            'Keep away from light, heat and damp',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is safe to use beside an old letter?',
          replies: [
            'A ballpoint pen to label it',
            'A sharpened pencil, on the folder or on a slip of paper',
            'A sticky note pressed onto the page',
          ],
          right: 1,
          why: 'Pencil can be erased and does not bleed or stain. Ink and adhesives can damage paper and cannot be undone, so they stay off the record.',
        },
      },
      {
        lab: {
          title: 'Processing the Alvarez box',
          at: 1,
          intro: 'Come to the source cases. The box lies open on the reading desk. Work through it the way Pilar does, step by step.',
          steps: [
            {
              do: 'Open the box and count',
              see: 'Inside, in this order: a bundle of 14 letters tied with string, an envelope of 22 photographs, and 9 loose items: postcards, a train ticket and a discharge paper.',
            },
            {
              do: 'Give it its number',
              ask: 'This is the fourteenth gift of 2026. What accession number goes on the box?',
              replies: ['14.2026', '2026.14', '2026-1-4'],
              right: 1,
              why: 'Year first, then the running count: 2026.14. A number like that tells a stranger when the gift came in and gives every gift its own number, forever.',
            },
            {
              do: 'Decide about the string',
              ask: 'The letters are tied in a bundle, but not in date order. What do you do?',
              replies: [
                'Untie them and sort them by date',
                'Keep the bundle’s order as found and note the order in the record',
                'Cut the string and mix the letters with the photographs',
              ],
              right: 1,
              why: 'The order the family kept is evidence of how they used the letters. Keep it, and record it. A researcher can always re-sort a copy later.',
            },
            {
              do: 'Make the folder list',
              ask: 'Folder 1 holds the letters, folder 2 the photographs and folder 3 the loose items. How many items in all?',
              replies: ['45', '36', '31'],
              right: 0,
              why: '14 + 22 + 9 = 45. The count goes in the record as the extent, three folders and 45 items, so the next person knows if anything has gone missing.',
            },
          ],
          record: 'In your own words: why does an archive keep papers in the order it found them?',
          after: 'That is a real morning in an archive: paperwork, order, care and a list. Pilar will tell you it is the careful part that matters.',
        },
      },
      {
        solve: {
          title: 'How long will it take?',
          prompt: 'An intern can describe about 9 items an hour, writing a line for each. The Alvarez box holds 45 items. How many hours of describing is that?',
          answer: 5,
          tolerance: 0,
          unit: 'hours',
          hints: [
            'Items divided by items per hour.',
            '45 ÷ 9.',
          ],
          solution: '45 ÷ 9 = 5 hours. Archives plan work this way, and it is why a gift may wait weeks before it is fully described.',
          after: 'Five hours for one shoebox. Now you see why archives have backlogs.',
        },
      },
      {
        say: 'Now description. A finding aid is a guide to a collection, so a stranger can find one letter without opening every folder.',
        board: {
          title: 'A finding aid',
          lines: [
            'Title and dates: Alvarez Family Papers, 1918–1919',
            'Extent: 3 folders, 45 items',
            'Provenance: gift of Ms. Alvarez, 2026',
            'Scope and contents: what is in it, in plain words',
            'Restrictions: any limits the donor set',
          ],
        },
      },
      { say: 'The scope and contents note is the part people read: two or three plain sentences on who made the papers, what they hold and why they matter.' },
      {
        check: {
          ask: 'Which sentence belongs in a scope and contents note?',
          replies: [
            'This is a great collection that everyone will love',
            'The box was dusty and smelled of attic',
            'Letters and photos of a U.S. soldier in France, 1918–1919: camp life and return',
          ],
          right: 2,
          why: 'A scope note says who, what and when in plain, checkable words. Praise and mood tell a researcher nothing about whether the papers hold what they need.',
        },
      },
      { say: 'A word on ethics. Papers hold private lives. A donor may close letters for years, and the archive keeps that promise.' },
      { say: 'Last, tell the donor. A short, warm note gives the accession number, what happens next, and who may read the papers.' },
      { say: 'People trust archives that write back. That is the whole job in miniature: care, order, honesty and a clear word to the person who gave you the box.' },
      { note: { prompt: 'Write the order of an archive intern’s first four jobs with a donated box, in your own words.', example: 'Sign the deed of gift, give it a number, keep its order, then describe it in a finding aid.' } },
      { pause: 'Any questions about the box, the deed of gift or the finding aid? Ask me anything now, with V or by typing.' },
    ],
    recap: [
      'A donated box starts with paperwork: a signed deed of gift and an accession number.',
      'Keep original order, use pencil only, and store papers flat in acid-free folders.',
      'A finding aid gives the title, dates, extent, provenance and a plain scope and contents note.',
      'Honor the donor’s limits, and tell the donor what you have done.',
    ],
    words: [
      { term: 'archive', means: 'a place that keeps records for the long run and lets people use them' },
      { term: 'deed of gift', means: 'a signed form by which a donor transfers papers to an archive' },
      { term: 'accession number', means: 'the number given to a gift when it arrives, such as 2026.14' },
      { term: 'original order', means: 'keeping records in the order their creator or family kept them' },
      { term: 'finding aid', means: 'a guide that describes what a collection holds and where' },
      { term: 'scope and contents', means: 'the plain-language summary of what a collection contains' },
    ],
    homework: {
      deed: 'Write a mini finding aid for ten items from your own home',
      how: '1. Gather ten related items you own (photos, cards, tickets, school papers). Work only with your own things, on a clean table.\n2. Give the set a title and a date range, and a number such as 2026.1.\n3. List each item in one line: what it is, its date, and one detail.\n4. Write a two-sentence scope and contents note.\n5. Keep the original order and store them flat in an envelope or folder.',
      link: 'https://www.archives.gov/',
    },
  },
  // ───────────────────────────────────────────── 10
  {
    id: 'hist203-10',
    title: 'The museum job: writing an exhibit label',
    minutes: 14,
    goals: [
      'Write a label of about 60 words that tells one true story',
      'Check each fact and handle a sensitive subject with care',
      'Budget words for a gallery',
    ],
    steps: [
      {
        say: 'Second job: a museum’s. The curator, Tomasz, emails you: “We need sixty words by Friday for a ration book from 1940s Britain.”',
        board: {
          title: 'HIST 203 · On the Job: the museum label',
          lines: [
            'The case: a British ration book',
            'What a label is, and the parts of one',
            'Plain words, true facts, careful tone',
            'Write it, budget it, test it',
          ],
        },
      },
      { say: 'A label is the smallest history essay there is. A visitor reads it standing up, in under half a minute, often with a child tugging at one sleeve.' },
      {
        say: 'Most labels have four parts. The text is the part you write, and it is short, usually fifty to seventy-five words.',
        board: {
          title: 'The parts of a label',
          lines: [
            'Title: short, says what the thing is',
            'Object line: what, where, when, made of what',
            'Text: about 50–75 words, one story',
            'Credit line: “Gift of …” or the lender',
          ],
        },
      },
      { say: 'The text answers one question: why should anyone stop and look at this? Lead with the story, put the dates in, and cut anything that is not needed.' },
      { say: 'Use plain words and short sentences, often aimed at about an eighth-grade reading level. Say what the object is before you say what it means.' },
      { say: 'Compare two ways to say one thing. “Utilized for equitable distribution of comestibles.” Or: “People used these coupons to share out scarce food.”' },
      {
        check: {
          ask: 'Which opening would you rather see on the wall beside the ration book?',
          replies: [
            'This artifact is important for understanding wartime economic policy',
            'Rationing was a policy of the British government',
            'In 1940 everyone in Britain got a book of coupons, needed to buy bacon or sugar',
          ],
          right: 2,
          why: 'It starts with a person’s experience, a date and something concrete. The other two are true but abstract, and a visitor passes them by.',
        },
      },
      {
        say: 'Here are the facts the curator gave you. Before you write, check each against a good source and note where it came from.',
        board: {
          title: 'The ration book: facts to use',
          lines: [
            'Britain, rationing began January 1940',
            'First foods rationed: bacon, butter and sugar',
            'Each person had a book of coupons',
            'Rationing of the last foods, meat, ended July 1954',
          ],
        },
      },
      { say: 'A label hangs on a wall for years, and one wrong date is copied by every visitor into every school essay. Checking is part of the job.' },
      { say: 'Be careful with hard subjects: a camp, a war grave, a victim’s belongings. Use exact, human words, and ask the curator before you guess.' },
      {
        check: {
          ask: 'You write a label for a suitcase that belonged to someone who died in a camp. What is the best approach?',
          replies: [
            'Use dramatic language to make the visitor feel something',
            'Name the owner if the record is certain, state facts plainly, get a review',
            'Say as little as possible and leave out the owner’s story',
          ],
          right: 1,
          why: 'Plain facts and the person’s name respect the owner. Drama can distort and silence erases. When a subject is this serious, a second reader should see it too.',
        },
      },
      { say: 'Name people when the record is certain. A name turns “a victim” into someone, and it is the most respectful fact a label can carry.' },
      { say: 'Every gallery has a word budget. Visitors tire, and walls are only so big, so each object gets a few words and the room gets a panel.' },
      {
        solve: {
          title: 'A gallery’s word budget',
          prompt: 'A small gallery shows 24 objects, each with a 60-word label, and one 120-word panel at the door. How many words of text are on the walls in all?',
          answer: 1560,
          tolerance: 0,
          unit: 'words',
          hints: [
            'Labels first: 24 × 60.',
            'Then add the panel’s 120 words.',
          ],
          solution: '24 × 60 = 1,440. Add the 120-word panel: 1,560 words. Curators count this, because a visitor will read only a small part of it.',
          after: 'Over fifteen hundred words, and most visitors will read a fraction. Every sentence has to earn its place.',
        },
      },
      {
        code: {
          title: 'Write the ration book label',
          kind: 'write',
          prompt: 'Write the label text, three to six sentences and about 45 to 85 words, using the facts on the board. Open with the visitor’s experience, use plain words, and avoid the word “artifact”.',
          starter: 'Ration book.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 45 and 85 words', words: [45, 85] },
            { name: 'Gives the start date, 1940', uses: '1940' },
            { name: 'Mentions coupons', uses: 'coupon', flags: 'i' },
            { name: 'Says when rationing ended', uses: '1954|ended|last of', flags: 'i' },
            { name: 'Avoids jargon (artifact, utilized)', lacks: 'artifact|artefact|utilis|utiliz', flags: 'i' },
          ],
          hints: [
            'Open with a person: In January 1940 every person in Britain was given a book like this one.',
            'Then the coupons: they allowed a share of bacon, butter and sugar, and shops tore out a coupon at each sale.',
            'Close with the end: rationing of the last foods, meat, ended in July 1954.',
          ],
          solution: 'In January 1940 Britain began rationing food. Every person was given a book like this one, with coupons for bacon, butter and sugar, and shops tore out a coupon at each sale. More foods were added in the years that followed. Families planned meals around their coupons and swapped what they could. Rationing of the last foods, meat, ended in July 1954, nine years after the war in Europe.',
          review: 'Look for an opening with a person, an exact start and end, plain words, and a count near sixty. Praise a concrete detail; ask for cuts if the sentences run long.',
          after: 'That would hang well on a wall. Now read it aloud and cut ten percent.',
        },
      },
      {
        say: 'Test your label before it goes up. Read it aloud, cut a tenth, and hand it to someone who knows nothing about the subject.',
        board: {
          title: 'Label checklist',
          lines: [
            'Under 75 words, opening with a story',
            'Every date and number checked and sourced',
            'Plain words; any hard word explained',
            'Kind and exact on sensitive subjects',
            'Could a twelve-year-old follow it?',
          ],
        },
      },
      { note: { prompt: 'Pick an object near you and write its label’s opening sentence, starting with a person, not an idea.', example: 'Every morning for six years, someone filled this kettle at the same tap.' } },
      { pause: 'Any questions about writing a label, or about the ration book? Ask now, with V or by typing.' },
    ],
    recap: [
      'A label has a title, an object line, about 50–75 words of text, and a credit line.',
      'Open with a person or a concrete moment; use plain words and short sentences.',
      'Check every fact, and handle hard subjects with exact, human words and a second reader.',
      'Count the gallery’s words, and read your label aloud, cutting a tenth.',
    ],
    words: [
      { term: 'curator', means: 'the person who chooses, researches and explains the objects in a museum' },
      { term: 'exhibit', means: 'a display of objects and text that tells a story to visitors' },
      { term: 'label', means: 'the short text beside an object that says what it is and why it matters' },
      { term: 'credit line', means: 'the note that says who gave or lent an object' },
      { term: 'ration book', means: 'a book of coupons that limited how much of a scarce thing a person could buy' },
    ],
    homework: {
      deed: 'Write a 60-word label for an object in your home and test it on someone',
      how: '1. Choose a real object in your home with a story (a tool, a toy, a photo, a recipe card).\n2. Write the four parts: a title, an object line, about 60 words of text, and a credit line.\n3. Check every date and fact with the owner or a source.\n4. Read it aloud, cut about a tenth, and ask one person to read it cold.\n5. Note the one question they asked, and add the answer or cut the line.',
    },
  },
  // ───────────────────────────────────────────── 11
  {
    id: 'hist203-11',
    title: 'The newsroom job: checking a claim about Europe',
    minutes: 14,
    goals: [
      'Split a sentence into claims you can check',
      'Rank sources and keep a claim log',
      'Write back to an editor with a clear verdict',
    ],
    steps: [
      {
        say: 'Third job: a newsroom’s. An editor sends you a draft sentence about Europe, due to print in an hour. Your job is to check it.',
        board: {
          title: 'HIST 203 · On the Job: fact-checking',
          lines: [
            'The case: one sentence about the EU',
            'Split it into claims',
            'Go to the nearest source',
            'Give a verdict and write back',
          ],
        },
      },
      { say: 'The sentence reads: “The European Union, founded by the Treaty of Maastricht in 1957, has 28 members.” Three facts are packed into one line.' },
      { say: 'Rule one: split a sentence into single claims, each checkable alone. Here: which treaty, what year, how many members, and what “founded” means.' },
      {
        say: 'A fact-checker keeps a log, so another person can see what was checked, against what, and what was decided.',
        board: {
          title: 'The claim log',
          lines: [
            'Claim: the exact words checked',
            'Source: where you checked, with a date',
            'Verdict: right, wrong, loose, or unconfirmed',
            'Fix: the corrected wording, if any',
          ],
        },
      },
      { say: 'Rule two: go to the nearest source. For a treaty date, the treaty itself or the EU’s official website beats a blog that summarizes it.' },
      {
        say: 'Think of sources as a ladder. The higher the rung, the closer to the fact, and the less anyone has had a chance to garble it.',
        board: {
          title: 'The ladder of sources',
          lines: [
            'Top: the document or the data itself',
            'Next: the official body that issued it',
            'Next: a reliable reference, archive or reputable paper',
            'Bottom: a repost, an undated page, a screenshot',
          ],
        },
      },
      {
        check: {
          ask: 'You need the date a treaty was signed. Which source should you try first?',
          replies: [
            'A social media post that quotes the date',
            'The official page or the treaty text itself',
            'A friend’s memory of it',
          ],
          right: 1,
          why: 'The document and the body that holds it are nearest the fact. A repost may be right, but you cannot tell whether anyone checked it.',
        },
      },
      {
        lab: {
          title: 'Checking three claims',
          at: 0,
          intro: 'Come to the demonstration table. Your claim log is laid out in three rows, one per claim. Check each against the sources on the table.',
          steps: [
            {
              do: 'Check: “Treaty of Maastricht, 1957”',
              ask: 'Maastricht was signed in 1992 and took effect in 1993. What was signed in 1957?',
              replies: [
                'The Coal and Steel Community treaty',
                'The Treaty of Rome, creating the common market',
                'The Single European Act',
              ],
              right: 1,
              why: 'The Treaty of Rome of 1957 created the European Economic Community, the common market. Maastricht, in 1992, created the European Union by name.',
            },
            {
              do: 'Check: “has 28 members”',
              ask: 'The United Kingdom left on January 31, 2020. How many members did the EU have after that?',
              replies: ['26', '27', '28'],
              right: 1,
              why: '28 became 27 when the UK left. The count was right until 2020, which is why you check the date a number was true, not only the number.',
            },
            {
              do: 'Check: “founded by” a treaty',
              see: 'Verdict: loose. “Founded” blurs a long story: the Coal and Steel Community in 1951, Rome in 1957, the Union by name in 1992–93. Not exactly wrong, but not exact: flag it and suggest “created by”.',
            },
            {
              do: 'Write the corrected line',
              see: 'The European Union, created by the Maastricht Treaty (signed 1992, in force 1993), has 27 members. Its roots go back to the 1957 Treaty of Rome.',
            },
          ],
          record: 'In your own words: why is a loose claim a problem even if it is not exactly false?',
          after: 'Two claims wrong and one loose, in a single sentence. That is why papers keep fact-checkers.',
        },
      },
      { say: 'A claim can be technically right and still mislead. A good checker flags loose wording too, and suggests an exact sentence in its place.' },
      {
        solve: {
          title: 'The gap between two treaties',
          prompt: 'The Treaty of Rome was signed in 1957 and the Maastricht Treaty came into force in 1993. How many years apart is that?',
          answer: 36,
          tolerance: 0,
          unit: 'years',
          hints: [
            'Subtract the earlier year from the later.',
            '1993 − 1957.',
          ],
          solution: '1993 − 1957 = 36 years. For thirty-six years the project was a common market and communities, and only then, by name, a Union.',
          after: 'Thirty-six years from market to Union. The wording the editor used skipped all of them.',
        },
      },
      {
        say: 'Why does this matter? Errors copy. A wrong date printed once is quoted in the next story, and then it looks like common knowledge.',
        board: {
          title: 'Why checking matters',
          lines: [
            'A printed error gets repeated by other writers',
            'Readers trust the paper more than they check it',
            'A correction costs more than a check',
            'Your name goes under what you pass',
          ],
        },
      },
      { say: 'Rule three: say how sure you are. “Verified,” “probably right,” and “could not confirm” are the three phrases an editor most needs from you.' },
      {
        check: {
          ask: 'You find one blog giving a date and no other source mentions it. What verdict do you give?',
          replies: [
            'Verified, since someone published it',
            'Wrong, since only one source says it',
            'Could not confirm: it needs a second, independent source',
          ],
          right: 2,
          why: 'One unsourced page is not proof, and it is not disproof. The honest verdict says what you could and could not establish, and the editor decides.',
        },
      },
      { say: 'Tools help. Official sites, treaty texts, national archives and statistics offices are the nearest rungs. Search engines only point you to them.' },
      { say: 'Now write back. Be short, specific and kind: what is wrong, what the source says, your suggested fix, and how sure you are. No lecture.' },
      {
        code: {
          title: 'Reply to the editor',
          kind: 'write',
          prompt: 'Write the email to the editor, four to six sentences. Say what is wrong with the sentence, cite the treaty years and the member count, offer a corrected line, and say how sure you are.',
          starter: 'Hi, the sentence has some problems.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the Maastricht date', uses: '1992|1993' },
            { name: 'Gives the member count, 27', uses: '27' },
            { name: 'Mentions the 1957 Treaty of Rome', uses: '1957|Rome' },
            { name: 'Says how sure, or what source', uses: 'sure|confident|official|verified|source|confirmed', flags: 'i' },
          ],
          hints: [
            'Name the two errors first: the treaty and year, and the member count.',
            'Say what is right: Rome 1957 created the common market; Maastricht 1992–93 created the Union; 27 since January 2020.',
            'End with a corrected line and how sure you are, naming your source.',
          ],
          solution: 'Hi, two facts in this sentence need fixing. The Maastricht Treaty was signed in 1992 and took effect in 1993, creating the EU; the 1957 treaty was the Treaty of Rome. The EU has had 27 members since the UK left in January 2020. I suggest: “The European Union, created by the Maastricht Treaty in 1993, has 27 members.” I checked the EU’s official site and I am confident of both points.',
          review: 'Look for the two errors named, correct facts, a suggested line and a stated level of confidence. Praise brevity; ask for the source if it is missing.',
          after: 'Clear, short and sourced. An editor can act on that in a minute.',
        },
      },
      { say: 'If you find a mistake after printing, say so fast and plainly. A correction that says what was wrong and what is right earns more trust than silence.' },
      { note: { prompt: 'Write the three rules of fact-checking in your own words.', example: 'Split the claim, go to the nearest source, say how sure I am.' } },
      { pause: 'Any questions about checking claims, sources or the corrected line? Ask now, with V or by typing.' },
    ],
    recap: [
      'Split a sentence into single claims and check each one on its own.',
      'Go to the nearest source: the document, the official body, then a reliable reference.',
      'Keep a log of claim, source, verdict and fix, and flag loose wording as well as false facts.',
      'Write back briefly with a clear verdict and how sure you are.',
    ],
    words: [
      { term: 'fact-check', means: 'to test each claim in a piece of writing against reliable sources' },
      { term: 'primary source', means: 'the original document, data or witness that a claim rests on' },
      { term: 'verdict', means: 'the checker’s judgment on a claim: right, wrong, loose or unconfirmed' },
      { term: 'Maastricht Treaty', means: 'the 1992 treaty that created the European Union, in force in 1993' },
      { term: 'Treaty of Rome', means: 'the 1957 treaty that created the European common market' },
    ],
    homework: {
      deed: 'Fact-check one sentence about Europe from a news story',
      how: '1. Find a sentence in a recent news story or article that states a fact about Europe (a date, a number or a treaty).\n2. Split it into single claims and write them in a three-column log: claim, source, verdict.\n3. Check each claim against an official or reliable source, and write the source’s name and the date you looked.\n4. Give each claim a verdict: right, wrong, loose or unconfirmed.\n5. If anything is off, write a three-sentence note to an imaginary editor with a corrected line.',
      link: 'https://european-union.europa.eu/',
    },
  },
  // ───────────────────────────────────────────── 12
  {
    id: 'hist203-12',
    title: 'The briefing job: a one-page memo for your manager',
    minutes: 14,
    goals: [
      'Build a one-page memo with the answer first',
      'Choose the background facts that bear on a decision',
      'State what you do not know, and where to go next',
    ],
    steps: [
      {
        say: 'Fourth job: the one history majors do most. A manager has a question about Europe and ten minutes. You write the briefing.',
        board: {
          title: 'HIST 203 · On the Job: the briefing memo',
          lines: [
            'The case: a small company that wants European customers',
            'Bottom line first, then background',
            'Options with a risk each',
            'What you do not know, and who to ask',
          ],
        },
      },
      { say: 'Maya runs a small U.S. soap company. She writes: “We want to sell in Europe. What is the EU single market, and does it matter to us?”' },
      { say: 'She will not read an essay. A memo is built for a busy reader: the answer first, then background, options, and what you do not know.' },
      {
        say: 'Keep it to a page. If Maya reads only the first two lines, she should still know what you think and what to do next.',
        board: {
          title: 'The shape of a memo',
          lines: [
            'Bottom line: one or two sentences',
            'Background: three or four facts, dated',
            'Options: two or three, each with a risk',
            'Recommendation, and what you do not know',
          ],
        },
      },
      { say: 'Bottom line first. Not “the EU began in 1957,” but: “One set of rules covers 27 countries, easier than 27, but not paperwork-free.”' },
      {
        say: 'Choose background facts that bear on her decision. A dozen interesting facts are noise. Four relevant ones are a briefing.',
        board: {
          title: 'Background that bears on the decision',
          lines: [
            '27 member states; common rules for goods sold there',
            'Goods, services, money and people move freely inside',
            'About twenty use the euro; Poland, Sweden, Denmark do not',
            'The UK left in 2020, so it is now a separate market',
            'Norway, Iceland and Liechtenstein join the market, not the EU',
          ],
        },
      },
      { say: 'History earns its place only when it explains something Maya must decide. One sentence tied to the decision beats a paragraph.' },
      {
        check: {
          ask: 'Which line belongs in the background section for Maya?',
          replies: [
            'Napoleon’s armies spread the metric system across Europe',
            'One set of product rules covers many countries, so fewer separate approvals',
            'The French Revolution began in 1789',
          ],
          right: 1,
          why: 'It bears directly on her decision: how many sets of rules she must meet. The other two are true and interesting, but they do not help her choose.',
        },
      },
      {
        solve: {
          title: 'Pricing in euros',
          prompt: 'A bar of soap will sell for €8.50 in the euro area. At a rate of $1.10 per euro, what is that in U.S. dollars?',
          answer: 9.35,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$9.35', '9.35 dollars'],
          hints: [
            'Euros times the rate: 8.50 × 1.10.',
            '8.50 × 1 = 8.50, and 8.50 × 0.10 = 0.85.',
          ],
          solution: '8.50 × 1.10 = 9.35. The rate moves daily, so a memo should state the date of the rate it uses.',
          after: 'Nine dollars thirty-five. A memo that quotes a rate always says which day’s rate it is.',
        },
      },
      { say: 'Now options. Name two or three that are realistic, each with a risk. Do not invent costs. Say “we need a quote” where you do not know.' },
      {
        say: 'Be honest about limits. A briefing is background, not legal advice, and a wrong confident line is worse than an honest “we do not know yet.”',
        board: {
          title: 'Limits to state in the memo',
          lines: [
            'This is background, not legal advice',
            'Duties, tax and product rules need a specialist',
            'Ask a customs broker or the official trade pages',
            'Date every fact and name its source',
          ],
        },
      },
      {
        check: {
          ask: 'Maya asks, “Will we owe import duty?” What is the best answer in the memo?',
          replies: [
            'No, because the EU is a free market',
            'Yes, about ten percent, on all goods',
            'It depends on the product and where it ships from, so a customs broker should confirm it',
          ],
          right: 2,
          why: 'Duties and taxes depend on the goods, their origin and the destination. Guessing a number can cost the company money. Name what you do not know and who can tell you.',
        },
      },
      { say: 'Read your draft as Maya would. Could she decide in ten minutes? If a line does not help her decide, cut it, however interesting it is.' },
      { say: 'Tone matters too. Be neutral, say “the evidence suggests,” and separate what is known from what you think. Maya has to trust each line.' },
      {
        code: {
          title: 'Write the memo’s core',
          kind: 'write',
          prompt: 'Write the core of the memo, five to nine sentences: a bottom line first, two background facts, one option with a risk, and one limit saying who to ask.',
          starter: 'Maya, here is some information about the EU.',
          tests: [
            { name: 'Five to nine sentences', sentences: [5, 9] },
            { name: 'Between 70 and 190 words', words: [70, 190] },
            { name: 'Mentions the single market', uses: 'single market', flags: 'i' },
            { name: 'Gives the number 27', uses: '27' },
            { name: 'Names an option or a risk', uses: 'option|risk|distributor|online|however', flags: 'i' },
            { name: 'States a limit and who to ask', uses: 'customs broker|specialist|not legal advice|confirm|check with', flags: 'i' },
          ],
          hints: [
            'Start with the bottom line: one set of rules for 27 countries makes selling easier, but not paperwork-free.',
            'Add two facts: free movement inside the market, and that the UK is now separate.',
            'Add an option with a risk, then a limit: a customs broker should confirm duties and tax.',
          ],
          solution: 'Maya, the short answer is yes: the EU single market lets us sell under one set of rules across 27 countries, which is easier than meeting 27 sets, but it does not remove all paperwork. Goods, services and money move freely inside the market. Note that the UK left in 2020 and is a separate market. One option is to ship from the U.S. directly, though the risk is that we pay duties and tax at the border. A second is to use a distributor in one member state, which may cost margin. This memo is background, not legal advice, so a customs broker should confirm the duties before we commit.',
          review: 'Look for the answer in the first sentence, two relevant facts, one option with its risk, and a plain statement of limits. Praise a number or date with its source; ask for a limit if the memo sounds sure of everything.',
          after: 'The answer first, honest about limits. That is a memo a manager can act on.',
        },
      },
      { say: 'Last, send it well. Put the bottom line in the email’s first lines, attach the memo, and date it. A good memo gets forwarded.' },
      { note: { prompt: 'Write the four sections of a memo in order, in your own words, and which one goes first.', example: 'Bottom line first, then background, options, and what I do not know.' } },
      { pause: 'Any questions about the memo, the single market or the limits? Ask me anything now, with V or by typing.' },
    ],
    recap: [
      'A briefing memo puts the answer first, then background, options, and what you do not know.',
      'Choose only background that bears on the decision, and tie any history to it.',
      'Do not invent numbers; say what you do not know and who can confirm it.',
      'Date every fact and rate, and send the memo so it can stand on its own.',
    ],
    words: [
      { term: 'briefing memo', means: 'a short document that gives a busy reader the answer and the facts to act on' },
      { term: 'bottom line', means: 'the answer or advice, stated first so it is not missed' },
      { term: 'single market', means: 'an area where goods, services, money and people move freely under common rules' },
      { term: 'customs broker', means: 'a licensed professional who handles duties and paperwork for goods crossing a border' },
      { term: 'euro area', means: 'the EU states that use the euro as their money' },
    ],
    homework: {
      deed: 'Write a one-page briefing memo to a real person, on a real question',
      how: '1. Choose a real question someone could ask you about Europe or history (a club planning a trip, a friend asking about a news story).\n2. Write the bottom line first, in one or two sentences.\n3. Add three or four background facts, each dated and with a source.\n4. Add two options with a risk each, and one line on what you do not know.\n5. Keep it to one page, send or show it to that person, and note any question they ask.',
    },
  },
  // ───────────────────────────────────────────── 13
  {
    id: 'hist203-13',
    title: 'Project: plan an oral history',
    minutes: 14,
    goals: [
      'Choose a person and a focused slice of their life to record',
      'Get consent and write questions that invite stories',
      'Plan the interview’s time, place and recording',
    ],
    steps: [
      {
        say: 'Unit four is your project. In four lessons you will do something real and keep it: an oral history, a profile of one life set against the record.',
        board: {
          title: 'HIST 203 · Your Project: an oral history',
          lines: [
            'Lesson 13: plan it. Lesson 14: do the interview.',
            'Lesson 15: check it against the record.',
            'Lesson 16: finish it, show it, name it',
            'You keep: a recording, notes and a two-page profile',
          ],
        },
      },
      { say: 'An oral history is an interview that keeps one person’s memory of a time or place. Archives collect them because much was never written down.' },
      { say: 'Many who lived through this class’s events are now old. Their memories are sources that cannot be found later. Today you plan.' },
      {
        say: 'First, the person. Someone you can reach in person or by phone, older than you, willing, and comfortable talking with you.',
        board: {
          title: 'Choose your narrator',
          lines: [
            'A grandparent, neighbor, teacher, coach or friend',
            'Someone who lived through a time worth recording',
            'Someone who says yes, and wants to do it',
            'Reachable in person, by phone or by video',
          ],
        },
      },
      { say: 'Then a focus. “Tell me your whole life” makes a muddle. Pick a slice: one place, one decade, or one event from this class that touched them.' },
      { say: 'If nobody you know lived in Europe, choose any life and any big event that person lived through. The method is exactly the same.' },
      {
        check: {
          ask: 'Which focus will make the best two-page profile?',
          replies: [
            'The whole of my grandfather’s life, from birth to today',
            'The year my grandmother’s family moved to a new country, and what she remembers of it',
            'Everything my neighbor thinks about history',
          ],
          right: 1,
          why: 'It is one slice, with a time, a place and a turning point. A whole life or a whole opinion cannot be told well in two pages.',
        },
      },
      { say: 'Consent comes first. Ask permission to interview, to record, and to keep and share the result. They may skip any question or stop.' },
      {
        say: 'Put it in writing. A short release form protects them and you, and an archive will want one if the interview is ever kept.',
        board: {
          title: 'A simple release form',
          lines: [
            'I agree to be interviewed and recorded',
            'The recording and write-up may be kept by: ____',
            'They may be shared with: family / library / no one',
            'I may stop or skip any question',
            'Signed and dated by both of us',
          ],
        },
      },
      { say: 'Some memories are painful. Never press. If someone is upset, offer a pause or a new subject. The story is theirs to tell.' },
      {
        check: {
          ask: 'Your narrator goes quiet when you ask about a hard year. What should you do?',
          replies: [
            'Ask again, more firmly, since the story matters',
            'Offer a pause, say they can skip it, and move on if they wish',
            'Stop the project and delete the recording',
          ],
          right: 1,
          why: 'Consent includes the right to skip. Offering a pause keeps the person’s trust, and they may come back to the subject on their own.',
        },
      },
      { say: 'Now questions. Open ones begin “Tell me about…” or “What was it like?” Avoid yes-or-no questions and leading ones that carry your answer.' },
      {
        say: 'Plan ten or twelve and expect to use half. Start easy, move to the event, then to feelings, and end by asking what they want younger people to know.',
        board: {
          title: 'A question set',
          lines: [
            'Warm-up: where did you grow up?',
            'Setting: what was an ordinary day like?',
            'The event: where were you when…?',
            'Feelings: what did you think would happen next?',
            'Close: what should younger people know?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is an open question that does not lead?',
          replies: [
            'It was terrifying, wasn’t it?',
            'Did you like it there?',
            'What do you remember about the day you left?',
          ],
          right: 2,
          why: 'It invites a story and leaves the feeling to the narrator. The first puts your answer in their mouth, and the second can be answered in one word.',
        },
      },
      { say: 'Plan the practical side too: a quiet room, a charged recorder tested for thirty seconds, paper for backup notes, and 30 to 45 minutes.' },
      {
        solve: {
          title: 'How many questions fit?',
          prompt: 'The interview will last 45 minutes: 5 for warm-up and 5 for the close. Each main question takes about 5 minutes with its follow-ups. How many main questions fit?',
          answer: 7,
          tolerance: 0,
          unit: 'questions',
          hints: [
            'First take the warm-up and close away from the 45 minutes.',
            '45 − 10 = 35 minutes. Then 35 ÷ 5.',
          ],
          solution: '45 − 5 − 5 = 35 minutes. 35 ÷ 5 = 7 main questions. That is why you write ten or twelve and expect to use about half.',
          after: 'Seven. A narrator who wants to talk will use even fewer, and that is a good sign.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in four to seven sentences: who you will interview, your focus, how you will get permission and record, and two sample open questions.',
          starter: 'I will interview someone.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 55 and 160 words', words: [55, 160] },
            { name: 'Names permission or a release form', uses: 'permission|consent|release|agree', flags: 'i' },
            { name: 'Says how you will record', uses: 'record|recorder|phone', flags: 'i' },
            { name: 'Includes an open question', uses: 'tell me|what was|how did|what do you remember|what did', flags: 'i' },
          ],
          hints: [
            'Name your person and a focus: my grandmother, the year her family moved.',
            'Add permission and recording: she will sign a short release, and I will record on my phone.',
            'End with two open questions that begin “Tell me about…” or “What do you remember…”',
          ],
          solution: 'I will interview my grandmother about the year her family moved to this country in 1972. I will ask her permission first and have her sign a short release form saying how the recording may be used. I will record on my phone, test it first, and keep paper notes as a backup. We will meet at her kitchen table for about forty minutes. My questions include: “Tell me about the day you left.” And: “What do you remember about the first week here?”',
          review: 'Look for a named narrator, a focus narrow enough for two pages, permission, a recording plan and open questions. Praise a narrow focus; ask for the consent step if it is missing.',
          after: 'A real plan. Now you only have to ask.',
        },
      },
      { note: { prompt: 'Write the name of your narrator, your focus in one line, and the first question you will ask.', example: 'My neighbor Mr. Lee, his move here in 1980. First: “Tell me about where you grew up.”' } },
      { pause: 'Any questions about choosing a narrator, consent or the questions? Ask now, with V or by typing.' },
    ],
    recap: [
      'Choose a willing narrator and a narrow slice of their life, such as one event or one move.',
      'Ask permission to interview, record and keep the result, in writing, and respect every “no” and every pause.',
      'Write ten or twelve open, non-leading questions, and expect to use about half.',
      'Plan the room, the recorder, the notes and about 45 minutes.',
    ],
    words: [
      { term: 'oral history', means: 'an interview recorded to preserve a person’s memory of a time or place' },
      { term: 'narrator', means: 'the person being interviewed in an oral history' },
      { term: 'release form', means: 'a signed paper saying how a recording may be kept and shared' },
      { term: 'open question', means: 'a question that invites a story rather than a yes or no' },
      { term: 'leading question', means: 'a question that puts the answer you want into the narrator’s mouth' },
    ],
    homework: {
      deed: 'Choose your narrator, ask permission, and draft ten open questions',
      how: '1. Pick a person and a one-line focus (one event, one move, one decade).\n2. Ask them whether they would be willing to be interviewed and recorded, and set a date, a place and about 45 minutes.\n3. Write a short release form from the board, to sign on the day.\n4. Write ten open questions in order: warm-up, setting, the event, feelings, close.\n5. Save the plan and the questions on one page.',
    },
  },
  // ───────────────────────────────────────────── 14
  {
    id: 'hist203-14',
    title: 'Project: run the interview',
    minutes: 14,
    goals: [
      'Set up a recording and open the interview properly',
      'Listen, use silence, and ask good follow-ups',
      'Save, back up and write up the interview the same day',
    ],
    steps: [
      {
        say: 'Interview day. Today’s lesson is how to run it well, and your homework is to hold the interview itself. You planned it; now you listen.',
        board: {
          title: 'HIST 203 · Project: the interview',
          lines: [
            'Set up: room, recorder, test, opening words',
            'Listen: silence and follow-ups',
            'Take notes and gather a document',
            'Save, back up, write up, say thank you',
          ],
        },
      },
      { say: 'Set up first. A quiet room, no radio, your phone on airplane mode if you are recording on it, and thirty seconds of test to hear it back.' },
      {
        say: 'Start the recording and say the date, the place, your name, your narrator’s name, and that they agreed to be recorded. It is the label on the tape.',
        board: {
          title: 'The opening words',
          lines: [
            '“Today is [date], at [place].”',
            '“I’m [you], talking with [narrator].”',
            '“You agreed to be recorded, is that right?”',
            'Then an easy first question',
          ],
        },
      },
      { say: 'Begin with the easy questions. People warm up talking about where they grew up. Save the hard questions for the middle, and never open with them.' },
      { say: 'Your main skill is listening. Ask, then wait. Silence feels long to you, but it gives the narrator time to think. Count to five before you speak.' },
      {
        say: 'Follow-ups are where the good material is. Listen for a person, a place or a feeling that was mentioned and passed over, and go back to it.',
        board: {
          title: 'Follow-up moves',
          lines: [
            '“Can you say more about that?”',
            '“What did it look like?”',
            '“How did you feel then?”',
            '“Do you remember the year?”',
            '“How do you spell that name?”',
          ],
        },
      },
      {
        check: {
          ask: 'Your narrator says, “We left in a hurry.” What is the best follow-up?',
          replies: [
            'Were you scared?',
            'Why didn’t you plan better?',
            'What do you remember about that morning?',
          ],
          right: 2,
          why: 'It invites a scene and leaves the feeling to the narrator. The first can be answered with one word, and the second sounds like blame.',
        },
      },
      {
        lab: {
          title: 'A practice interview',
          at: 0,
          intro: 'Come to the demonstration table. A narrator’s part is laid out on cards. Read each and choose how you would respond.',
          steps: [
            {
              do: 'Read card 1: the first answer',
              see: 'The narrator says: “I was nine when the Wall opened. We watched it on a small television, all of us in one room.”',
            },
            {
              do: 'Choose a follow-up',
              ask: 'Which follow-up would draw out the most?',
              replies: [
                'Was it exciting?',
                'What do you remember about that room and that evening?',
                'Didn’t you think it was wonderful?',
              ],
              right: 1,
              why: 'It asks for a scene and does not tell the narrator what to feel. The first is a yes-or-no and the third leads.',
            },
            {
              do: 'Read card 2: a silence',
              ask: 'The narrator stops and looks at their hands. What do you do?',
              replies: [
                'Fill the quiet with a memory of your own',
                'Wait a few seconds, then say “Take your time”',
                'Move straight on to the next question',
              ],
              right: 1,
              why: 'A pause often means a memory is coming. Waiting, and a gentle word, give it room. Jumping in can cut off the best part of the story.',
            },
            {
              do: 'Read card 3: a slip',
              ask: 'The narrator says “It was 1990 when the Wall fell.” The record says 1989. What do you do now?',
              replies: [
                'Interrupt and correct them on the recording',
                'Let them finish and check the date later against a dated source',
                'Delete that part from your notes',
              ],
              right: 1,
              why: 'Interrupting breaks the flow, and deleting loses evidence. Note it, and check later. You will put the record beside the memory in your write-up.',
            },
            {
              do: 'Close the interview',
              see: 'You ask: “What would you want younger people to know?” The narrator thinks for a moment, then answers in a few sentences you will quote in the profile.',
            },
          ],
          record: 'In your own words: what did you learn from the silence on card 2?',
          after: 'Listening, silence and a later check. That is most of the craft of an interview.',
        },
      },
      { say: 'Take notes anyway. Write names, places, years and words you must spell, and mark the minute when something important is said.' },
      { say: 'Keep the pace slow. This is not an interrogation. If your narrator wants to wander, let them; the side roads are often the best part.' },
      { say: 'Ask whether they have a document to show: a photograph, a letter, a ticket, a passport stamp. With permission, photograph it and note what it is.' },
      {
        solve: {
          title: 'Logging a moment',
          prompt: 'An important story starts at 12 minutes 40 seconds on the recording and ends at 15 minutes 10 seconds. How many seconds long is it?',
          answer: 150,
          tolerance: 0,
          unit: 'seconds',
          hints: [
            'Subtract the start from the end, in minutes and seconds.',
            '15:10 − 12:40 = 2 minutes 30 seconds. Convert to seconds.',
          ],
          solution: '15:10 − 12:40 = 2:30, which is 2 × 60 + 30 = 150 seconds. Logging each key moment by its time lets you find it again in a long recording.',
          after: 'A hundred and fifty seconds. Notes like that save an hour of searching later.',
        },
      },
      {
        say: 'When it is over, do these things the same day, while it is fresh. They protect the recording and the story.',
        board: {
          title: 'After the interview',
          lines: [
            'Copy the recording to a second place at once',
            'Write up your notes while you remember',
            'Mark the key moments with times',
            'Thank them, and promise a copy of the write-up',
          ],
        },
      },
      {
        check: {
          ask: 'The interview is done. What should you do first?',
          replies: [
            'Save a second copy of the recording and write up your notes today',
            'Post the recording online so the narrator can hear it',
            'Wait a month, then review it',
          ],
          right: 0,
          why: 'A single recording can be lost in a moment, and memory of the details fades fast. Posting needs the narrator’s agreement in the release form first.',
        },
      },
      { say: 'If the narrator tires, stop. Thirty good minutes beat an hour of weariness, and you can always schedule a second sitting.' },
      { say: 'Thank them that day, by hand or by message, and promise they will see the write-up before anyone else does. Trust is what earns the next interview.' },
      { note: { prompt: 'Write the one habit you most want to remember when you are interviewing, and why.', example: 'Wait through the silence. The best part of a story often comes after it.' } },
      { pause: 'Any questions about the interview, the recording or the follow-ups? Ask me anything now, with V or by typing.' },
    ],
    recap: [
      'Set up a quiet room, test the recording, and open it with the date, the place and the consent.',
      'Start easy, listen, use silence, and follow up on people, places and feelings.',
      'Take notes, log key moments by time, and gather a document if there is one.',
      'The same day: back up the recording, write up notes, and thank the narrator.',
    ],
    words: [
      { term: 'follow-up', means: 'a question that goes back to something the narrator has just said' },
      { term: 'time log', means: 'a list of key moments in a recording, each with its time' },
      { term: 'transcript', means: 'a written copy of what was said in a recording' },
      { term: 'backup', means: 'a second copy of a file kept in a different place' },
    ],
    homework: {
      deed: 'Hold the interview, save two copies, and write up your notes today',
      how: '1. Test your recorder, then hold the interview with your narrator using your questions. Keep to 30–45 minutes and stop sooner if they tire.\n2. Open the recording with the date, place, names and consent. Have the release form signed.\n3. Copy the recording to a second place right away.\n4. The same day, write up your notes and a time log of five key moments.\n5. With permission, photograph one document, and send a thank-you.',
    },
  },
  // ───────────────────────────────────────────── 15
  {
    id: 'hist203-15',
    title: 'Project: check memory against the record',
    minutes: 14,
    goals: [
      'Mark the checkable facts in an interview and test them',
      'Handle a mismatch fairly without changing a narrator’s words',
      'Build a timeline and find the gaps to fill',
    ],
    steps: [
      {
        say: 'Now the check. A memory is a source like any other, and you know what to do with a source. Today you put the story beside the record.',
        board: {
          title: 'HIST 203 · Project: check and improve',
          lines: [
            'Memory is evidence, with its own strengths',
            'Mark the checkable facts, then check them',
            'A mismatch: quote, then add the record',
            'A timeline shows what is missing',
          ],
        },
      },
      { say: 'Memory is not a video. People hold the feeling and the main scene well, but dates, order and details drift, and later stories blend in.' },
      {
        say: 'That is normal, not lying. It means a memory is strong on some things and weak on others, and your job is to know which is which.',
        board: {
          title: 'What memory does well, and badly',
          lines: [
            'Strong: how it felt, what mattered, daily life',
            'Weaker: exact dates, numbers, order of events',
            'Check these against: a dated document',
            'Or a news archive, or a reliable book',
          ],
        },
      },
      { say: 'So go through your notes and mark every checkable fact: dates, places, prices, names, numbers. Then check each, the way you did in the newsroom.' },
      {
        check: {
          ask: 'Which sentence from your interview can be checked against a source?',
          replies: [
            'It was the happiest day of my life',
            'We left on the night train in October 1956',
            'I never felt so alone',
          ],
          right: 1,
          why: 'A date and a means of travel can be tested against records. How a person felt is evidence of a different kind: it is theirs, and not for you to correct.',
        },
      },
      {
        lab: {
          title: 'Memory beside the record',
          at: 1,
          intro: 'Come to the source cases. Your narrator’s words are on the left card, the record on the right. Compare them, one claim at a time.',
          steps: [
            {
              do: 'Read the narrator’s claim',
              see: 'He says: “I was nine when the Wall opened. My father woke us the next morning and said the border was open. We drove to see it that day.”',
            },
            {
              do: 'Read the record',
              see: 'The record shows the announcement came on the evening of November 9, 1989, and crowds crossed late that night. Many families went to see it on November 10.',
            },
            {
              do: 'Decide how to write it',
              ask: 'He recalls hearing the morning after. The record says the opening was the night before. What do you write?',
              replies: [
                'Change his words to match the record',
                'Quote him, then add that records show the opening was the night of Nov. 9',
                'Leave the story out, since it is not exact',
              ],
              right: 1,
              why: 'His words are evidence of when he heard, and the record is evidence of when it happened. Keep both, and let the reader see the difference.',
            },
            {
              do: 'Check his age',
              ask: 'He says he was nine in November 1989. About which year was he born?',
              replies: ['1970', '1980', '1989'],
              right: 1,
              why: '1989 minus 9 is 1980, or late 1979 if his birthday was still to come. The check shows that the memory and the age fit, which adds a little weight to his account.',
            },
          ],
          record: 'In your own words: what does the mismatch tell you, and what does it not?',
          after: 'The slip is small, and it is not lying. Quoted with the record beside it, it tells the reader how memory works.',
        },
      },
      { say: 'With a mismatch, never change the narrator’s words or call them wrong. Quote them exactly, then add one line: “Records show…”.' },
      {
        say: 'Both are evidence. His words show what he remembers and what mattered to him. The record shows what the sources say. The reader sees both.',
        board: {
          title: 'Handling a mismatch',
          lines: [
            'Keep the narrator’s words exactly as spoken',
            'Add one line: “Records show…” and name the source',
            'Say it gently; never call them wrong',
            'If you can, ask a follow-up to understand',
          ],
        },
      },
      {
        solve: {
          title: 'How old is the narrator now?',
          prompt: 'Your narrator was nine in November 1989. How old is that person in November 2026?',
          answer: 46,
          tolerance: 0,
          unit: 'years',
          hints: [
            'Years passed: 2026 − 1989.',
            '37 years later, add to nine.',
          ],
          solution: '2026 − 1989 = 37 years. 9 + 37 = 46. Checking an age this way tells you whether the story and the person fit.',
          after: 'Forty-six. Small checks like this make a profile solid.',
        },
      },
      { say: 'Be fair about the record too. A newspaper or a book can also be wrong, so check a date against two sources when it matters.' },
      { say: 'Now a timeline. Put three or four dated events from the record in a row, and place your narrator’s moments beside them. Gaps show where to ask again.' },
      {
        say: 'Here is the shape. Public events on one side, his life on the other, so the reader sees where the two meet.',
        board: {
          title: 'A timeline sample',
          lines: [
            'Aug. 13, 1961: the Wall goes up',
            '1980: the narrator is born',
            'Nov. 9, 1989: the Wall opens; he is nine',
            'Oct. 3, 1990: Germany reunited',
          ],
        },
      },
      {
        check: {
          ask: 'Your timeline shows nothing between 1989 and 2005 in your narrator’s life. What should you do?',
          replies: [
            'Leave it, since nobody will notice',
            'Make up what probably happened',
            'Note the gap and ask a follow-up question about those years',
          ],
          right: 2,
          why: 'A gap shows where the story is thin. Inventing fills it with guesses, which are not evidence. A short call can fill it with real memory.',
        },
      },
      { say: 'Be kind to yourself as the writer, too. A first draft is meant to be thin in places, and finding the thin spots is exactly what this lesson is for.' },
      { say: 'Mark each fact you checked with the source beside it. Later, that list becomes your citations, and you will not have to hunt for them.' },
      { say: 'Improve the draft by asking where it is thin: a name but no place, a feeling but no scene, a date but no source. A short follow-up call can fix it.' },
      {
        explain: {
          ask: 'In your own words: why can a memory be valuable evidence even when it gets a date wrong?',
          look: ['feeling', 'experience', 'check', 'record', 'date', 'both'],
          model: 'A memory shows what a person experienced and what mattered to them, which no document can. Dates and numbers can drift, so you check them against a record and show both. A wrong date does not make the rest of the story false.',
        },
      },
      { pause: 'Any questions about checking, the timeline or the mismatch? Ask me anything now, with V or by typing.' },
    ],
    recap: [
      'Memory is strong on feeling and daily life, and weaker on exact dates and numbers.',
      'Mark every checkable fact in your notes and check each against a dated source.',
      'For a mismatch, quote the narrator exactly and add one line: “Records show…”, with the source.',
      'Build a timeline of record and life side by side; the gaps show what to ask next.',
    ],
    words: [
      { term: 'corroborate', means: 'to back up a claim with a second, independent source' },
      { term: 'timeline', means: 'events laid out in date order, so you can see how they relate' },
      { term: 'mismatch', means: 'a place where a memory and a record disagree' },
      { term: 'checkable fact', means: 'a date, number, place or name that a source can confirm or correct' },
    ],
    homework: {
      deed: 'Mark eight checkable facts, check five, and build a timeline',
      how: '1. Read through your notes or listen to the recording and mark eight checkable facts (dates, places, numbers, names).\n2. Check at least five against reliable sources (a news archive, a library book, an official site), noting each source and the date you looked.\n3. For any mismatch, write the narrator’s words exactly, then one line: “Records show…”.\n4. Build a timeline of four dated public events beside five moments from the narrator’s life.\n5. Write down two gaps, and send your narrator one follow-up question.',
    },
  },
  // ───────────────────────────────────────────── 16
  {
    id: 'hist203-16',
    title: 'Project: write it up, show it, name it',
    minutes: 14,
    goals: [
      'Write a two-page profile with quotes and a source list',
      'Share it with your narrator first, and keep it safely',
      'Name the project on a résumé and tell it in an interview',
    ],
    steps: [
      {
        say: 'The last step: finish the profile, show it, and learn how to say what you did. A project nobody can see or describe is only half done.',
        board: {
          title: 'HIST 203 · Project: finish and show',
          lines: [
            'The two-page profile: its shape and its sources',
            'Show your narrator first',
            'Keep it, and decide where it goes',
            'Say it on a résumé and in an interview',
          ],
        },
      },
      {
        say: 'The profile has a simple shape: a short opening scene, the context from the record, the story in order, their words in quotes, and a source list.',
        board: {
          title: 'The two-page profile',
          lines: [
            'Opening: a scene in their words, two or three sentences',
            'Context: the big event, in three sentences',
            'Story: three or four short sections, in order',
            'Quotes: exact and short; your words outside them',
            'Sources: the interview and two or more records',
          ],
        },
      },
      { say: 'Quote carefully. You may trim “um” and false starts if you say so, but never change what they meant. Your words stay outside the marks.' },
      { say: 'Cite your sources at the end. List the interview (narrator, date, place, how recorded) and each record you used, with the page or the date you looked.' },
      {
        check: {
          ask: 'Which is the best source entry for the interview itself?',
          replies: [
            'My grandmother told me some things',
            'Interview with Anna Novak, recorded on a phone, at her home, March 3, 2027',
            'Family stories, no date',
          ],
          right: 1,
          why: 'It names the narrator, gives the date, place and method, so another person could find or judge it. The others cannot be traced.',
        },
      },
      { say: 'Show it to your narrator first. Send the draft and ask whether anything is wrong, and whether anything should be left out. Their answer wins.' },
      {
        check: {
          ask: 'Your narrator asks you to remove one sentence from the draft. What do you do?',
          replies: [
            'Keep it, since it is good history',
            'Ask them to explain, then decide',
            'Remove it, and thank them for reading carefully',
          ],
          right: 2,
          why: 'The story is theirs, and your agreement was that they could skip or withdraw. Trust matters more than one good sentence, and you may be asked again.',
        },
      },
      {
        solve: {
          title: 'Does it fit two pages?',
          prompt: 'Your plan: opening 120 words, context 150 words, three story sections of 160 words each, and a closing of 90 words. How many words is that in all?',
          answer: 840,
          tolerance: 0,
          unit: 'words',
          hints: [
            'Three sections at 160 each: 3 × 160.',
            '120 + 150 + 480 + 90.',
          ],
          solution: '3 × 160 = 480. 120 + 150 + 480 + 90 = 840 words. That fits two pages at about 420 words each, with room for a photograph.',
          after: 'Eight hundred and forty. Two pages, with space for a photo and sources.',
        },
      },
      { say: 'Where does it go? Keep a copy yourself, and give one to your narrator. A library or historical society may take a copy, with the release form.' },
      { say: 'For a veteran’s interview, the Library of Congress’s Veterans History Project takes submissions under its own rules. Read them first.' },
      {
        say: 'Now name what you did, for people who will not read all of it. Start with a résumé line, a portfolio entry and an interview story.',
        board: {
          title: 'Three ways to say it',
          lines: [
            'Résumé: one line, a strong verb, what and how many',
            'Portfolio: the profile as a PDF, plus a short note',
            'Interview: a one-minute story with a result',
            'Always: the skills, not just the topic',
          ],
        },
      },
      { say: 'A résumé line starts with a verb: “Interviewed a narrator for 40 minutes, fact-checked eight claims against archives, and wrote a two-page profile.”' },
      {
        say: 'In an interview, tell it in four beats: the situation, your task, what you did, and the result. Keep it under a minute, and say what you learned.',
        board: {
          title: 'The four beats',
          lines: [
            'Situation: why I did it',
            'Task: what I had to do',
            'Action: the steps I took, in order',
            'Result: what I made, and what I learned',
          ],
        },
      },
      {
        code: {
          title: 'Say it in an interview',
          kind: 'write',
          prompt: 'In four to six sentences, tell the project as you would to an interviewer: the situation, what you did, a skill you used, and the result or what you learned.',
          starter: 'I did a project.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 55 and 150 words', words: [55, 150] },
            { name: 'Mentions the interview or narrator', uses: 'interview|narrator|oral history', flags: 'i' },
            { name: 'Names a skill or step', uses: 'check|verif|record|sourc|listen|research|wrote|write', flags: 'i' },
            { name: 'Gives a result or lesson', uses: 'result|learned|produced|finished|made|resulted', flags: 'i' },
          ],
          hints: [
            'Open with the situation: I wanted to record my grandmother’s story before it was lost.',
            'Then what you did: interviewed her, checked eight facts against sources, wrote two pages.',
            'End with the result: a profile she approved, and what you learned about memory and evidence.',
          ],
          solution: 'I wanted to preserve my grandmother’s account of moving here in 1972, because no one had written it down. I planned an oral history, got her written permission, and interviewed her for forty minutes. Afterward I checked eight facts against newspaper archives and noted one mismatch beside her own words. I wrote a two-page profile with a source list and showed it to her before anyone else. The result is a profile she approved, and I learned how to listen, check evidence and respect a source.',
          review: 'Look for the four beats: situation, task, action and result, with a skill named. Praise a specific number or step; ask for the result if the answer trails off.',
          after: 'A story with a start, a method and a result. That is what an interviewer remembers.',
        },
      },
      { say: 'What next? HIST 301 teaches the methods behind all this, and HIST 302 builds a full research paper.' },
      { say: 'Oral history is also a working method in museums, newsrooms and anthropology, so what you practiced here travels well beyond the history department.' },
      { note: { prompt: 'Write your own résumé line for this project, starting with a verb and including at least one number.', example: 'Interviewed a family member for 40 minutes, checked eight facts against archive records, and wrote a two-page profile.' } },
      { pause: 'Any questions about the profile, the sources or how to describe the project? Ask me anything now, with V or by typing.' },
    ],
    recap: [
      'A profile has an opening scene, context, the story in order, short exact quotes, and a source list.',
      'Show the narrator first, and honor any request to change or remove a line.',
      'Keep copies, and with the release form consider a library or historical society.',
      'Name it on a résumé with a verb and numbers, and tell it in four beats: situation, task, action, result.',
    ],
    words: [
      { term: 'profile', means: 'a short written portrait of one person, built from an interview and records' },
      { term: 'citation', means: 'a note that says exactly where a fact or quotation came from' },
      { term: 'portfolio', means: 'a collection of your finished work that you show to others' },
      { term: 'result', means: 'what your work produced or showed, which an employer wants to hear' },
    ],
    homework: {
      deed: 'Write the two-page profile, send it to your narrator, and write your résumé line',
      how: '1. Write the profile with an opening scene, context, the story in order, short exact quotes and the record beside any mismatch.\n2. Add a source list: the interview (narrator, date, place, method) and at least two records.\n3. Send the draft to your narrator and ask whether anything is wrong or should be left out; change what they ask.\n4. Attach your timeline from lesson 15. Save the final as a PDF with a copy of the recording, notes and signed form in one folder.\n5. Write one résumé line and a four-beat answer for an interview.',
      link: 'https://www.loc.gov/programs/veterans-history-project/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which best explains why Louis XVI called the Estates-General in 1789?',
    replies: [
      'He faced a debt crisis he could not solve without new taxes',
      'He wanted to give up his throne',
      'Peasants had already won the war',
      'Britain had invaded France',
    ],
    right: 0,
    why: 'France was deep in debt, and the tax system exempted the privileged. The king needed new taxes and called the assembly last held in 1614.',
  },
  {
    ask: 'In 1789 the Third Estate demanded that deputies vote individually, not by estate. Why?',
    replies: [
      'It had no deputies',
      'Voting by estate let the first two outvote it two to one',
      'It wanted to keep the king’s power',
      'It opposed the Declaration of Rights',
    ],
    right: 1,
    why: 'One vote per estate meant clergy and nobles could always win 2 to 1. Voting by head gave the Third, with half the seats, a real chance.',
  },
  {
    ask: 'Which was a lasting legacy of Napoleon’s rule in many lands he conquered?',
    replies: [
      'The return of feudal dues',
      'Absolute power for hereditary kings',
      'A written legal code and equality before the law',
      'A ban on the metric system',
    ],
    right: 2,
    why: 'The Napoleonic Code spread legal equality and ended many feudal dues. Old rulers returned in 1815, but much of that legal change stayed.',
  },
  {
    ask: 'What did Britain’s 1851 census show for the first time?',
    replies: [
      'Most people worked as farmers',
      'The population had halved since 1801',
      'Women could vote in towns',
      'More than half the people lived in towns',
    ],
    right: 3,
    why: 'By 1851 Britain had become the first country in which more than half the people lived in towns, a sign of industry and migration from the countryside.',
  },
  {
    ask: 'How was Germany unified in 1871?',
    replies: [
      'By a vote of all German citizens',
      'By Prussia, under Bismarck, winning wars against Denmark, Austria and France',
      'By the Congress of Vienna in 1815',
      'By Napoleon’s conquests',
    ],
    right: 1,
    why: 'Bismarck used three short wars, in 1864, 1866 and 1870–71, to unite the German states under the Prussian king. The empire was proclaimed at Versailles in January 1871.',
  },
  {
    ask: 'What was the Scramble for Africa?',
    replies: [
      'A trade fair in Berlin',
      'An alliance of African kingdoms against Europe',
      'The rapid claiming of nearly all of Africa by European powers, about 1880–1914',
      'A war between Britain and Germany over Egypt',
    ],
    right: 2,
    why: 'From about 1880 European states carved up Africa, setting rules at the Berlin Conference of 1884–85 without any African rulers. By 1914 only Ethiopia and Liberia were independent.',
  },
  {
    ask: 'Why did a crisis in the Balkans become a general European war in 1914?',
    replies: [
      'Britain started the war by invading Serbia',
      'Every country wanted a long war',
      'The assassination happened in Paris',
      'Alliances and war plans linked the powers, so one declaration pulled in the next',
    ],
    right: 3,
    why: 'Austria-Hungary, Serbia, Russia, Germany, France and Britain were bound by alliances and mobilization plans. Each step pushed the next, though leaders chose each one.',
  },
  {
    ask: 'Which statement about the Holocaust is accurate?',
    replies: [
      'A state carried out the murder of about six million Jews, along with other victims',
      'A few soldiers acting alone carried it out',
      'It began only in 1944',
      'It targeted only soldiers',
    ],
    right: 0,
    why: 'The Nazi state persecuted Jews from 1933 and murdered about six million of them by 1945, using laws, lists, trains and many officials. Other groups were also persecuted and killed.',
  },
  {
    ask: 'Why was NATO founded in 1949?',
    replies: [
      'To defend western Europe together against the Soviet threat, with U.S. commitment',
      'To invade East Germany',
      'To rebuild Soviet industry',
      'To govern Berlin jointly',
    ],
    right: 0,
    why: 'After the Berlin blockade and the communist takeovers in the east, western states joined with the U.S. and Canada in a mutual defense pact. The Soviets formed the Warsaw Pact in 1955.',
  },
  {
    ask: 'What was the main idea of the 1950 Schuman Plan?',
    replies: [
      'Create a joint European army under one general',
      'Return Alsace and Lorraine to Germany',
      'Pool French and German coal and steel under a shared authority',
      'Make Britain the head of Europe',
    ],
    right: 2,
    why: 'Coal and steel made weapons, so shared control would make war between France and Germany practically impossible. That pool grew into the European Union.',
  },
  {
    ask: 'In a cause chain for a famine, “most tenants lived on tiny plots and depended on one crop” is best called…',
    replies: [
      'a trigger',
      'a response',
      'a condition',
      'a result',
    ],
    right: 2,
    why: 'It was true for years before the crop failed and explains why one failure hit so hard. Conditions are the slow, standing causes beneath the trigger.',
  },
  {
    ask: 'A private’s letter to his mother says he is “fine, and not to worry.” What does that say about how to use it?',
    replies: [
      'It may soften the danger, because he wrote for a worried reader',
      'It proves the front was safe',
      'It is worthless because soldiers lied',
      'It can only be used if a general signed it',
    ],
    right: 0,
    why: 'Audience shapes what a source says. The letter is real evidence of his situation and mood, and its limits must be named, not ignored or thrown away.',
  },
  {
    ask: 'A city grew from 4,000 people to 5,000. What is the percent change?',
    replies: [
      '20%',
      '80%',
      '1,000%',
      '25%',
    ],
    right: 3,
    why: 'The change is 1,000, divided by the old number, 4,000, which is 0.25, or 25%. Dividing by the new number gives 20%, the commonest slip.',
  },
  {
    ask: 'Which sentence is a thesis, not just a fact?',
    replies: [
      'The Wall opened on November 9, 1989',
      'The Wall’s opening came mainly because of pressure from East Germans themselves, not a decision made abroad',
      'The Wall was in Berlin',
      'Many people watched it on television',
    ],
    right: 1,
    why: 'A thesis is a specific claim that a thoughtful person could dispute and that evidence can support. The others are facts nobody argues about.',
  },
  {
    ask: 'A box arrives with letters tied in a bundle, not in date order. What should the archivist do?',
    replies: [
      'Re-sort them by date and discard the string',
      'Mix them with the photographs',
      'Keep the bundle’s order as found and record that order',
      'Read them aloud and rearrange them by topic',
    ],
    right: 2,
    why: 'The order the creator or family kept is evidence of how they used the papers. An archive keeps it and records it, and a researcher can sort a copy.',
  },
  {
    ask: 'A gallery has 30 objects with 60-word labels and one 100-word panel. How many words are on the walls?',
    replies: [
      '1,800',
      '1,900',
      '1,960',
      '90',
    ],
    right: 1,
    why: '30 × 60 = 1,800, and adding the panel’s 100 gives 1,900. Curators count words because visitors read only a small share of them.',
  },
  {
    ask: 'A draft says “The Berlin Wall fell in 1991.” What should the fact-checker do first?',
    replies: [
      'Trust it, since most drafts are right',
      'Search for a social post that agrees',
      'Ask the author whether they are sure',
      'Go to a close source, such as an archive or official page, and check the date',
    ],
    right: 3,
    why: 'The nearest reliable source settles it quickly. The Wall opened in 1989. A checker also notes the source and how sure the verdict is.',
  },
  {
    ask: 'In a briefing memo for a busy manager, what should come first?',
    replies: [
      'The bottom line: the answer and what to do',
      'A long history of the subject',
      'A list of every source',
      'An apology for any gaps',
    ],
    right: 0,
    why: 'A manager may read only two lines. The answer first means she still knows what you think and what to do next, with background to follow.',
  },
  {
    ask: 'Before you record an oral history interview, what should you have in place?',
    replies: [
      'A promise to publish it online right away',
      'The narrator’s permission, ideally in writing, and their right to skip or stop',
      'A list of leading questions to get the story you want',
      'Nothing: a recording is always allowed',
    ],
    right: 1,
    why: 'Consent comes first, and it includes the right to stop or skip. A release form states how the recording may be kept and shared, and protects both people.',
  },
  {
    ask: 'Your narrator says an event was in 1990, but the record shows 1989. How do you write it?',
    replies: [
      'Change the quote to 1989 without saying so',
      'Call the narrator a liar',
      'Quote them as said, then add one line: records show it was 1989, with the source',
      'Leave the story out',
    ],
    right: 2,
    why: 'Their words are evidence of what they remember and the record of what happened. Keeping both, with the source, is honest and does not blame the narrator.',
  },
];

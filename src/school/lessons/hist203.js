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
];

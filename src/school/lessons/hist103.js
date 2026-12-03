// HIST 103 — American History. Professor Amara Ejiofor, the Map Room (the
// Atheneum). Native nations, the colonies and the Revolution; the Constitution,
// slavery and expansion to 1848; the Civil War and Reconstruction; and the
// modern United States from the railroads to today. Its stations: 0 the
// demonstration table (Dara's cards and sources), 1 the great globe, 2 the
// timeline wall. World background (empires, trade) is HIST 101 and 102; the
// Atlantic world is touched only as far as the colonies need it. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  {
    id: 'hist103-1',
    title: 'Native nations, colonies and the Revolution',
    minutes: 14,
    goals: [
      'Describe the Native nations and the colonies as they stood before the Revolution',
      'Trace the chain of events from 1763 to the Declaration of Independence',
      'Say who the Declaration’s “all men” left out',
    ],
    steps: [
      {
        say: 'Welcome back to the Map Room. This is American History, and I want to start by correcting the usual first page. It does not start in 1607.',
        board: {
          title: 'HIST 103 · Lesson 1: Before the Revolution',
          lines: [
            'The land was already home to hundreds of Native nations',
            'Colonies grew on the coast from 1607',
            'A war in 1754–63 changed how Britain treated them',
            'Taxes and arguments led to a declaration in 1776',
          ],
        },
      },
      {
        say: 'Long before any ship arrived, Native nations farmed, traded and governed across the continent, in many languages and ways of life.',
        board: {
          title: 'Native nations before 1492',
          lines: [
            'Cahokia (near today’s St. Louis): mound city, peak about 1100',
            'Pueblo peoples of the Southwest: towns of stone and adobe',
            'Haudenosaunee: a league of five nations in today’s New York',
            'Coastal nations: Wampanoag, Powhatan and many others',
          ],
        },
      },
      {
        say: 'The Haudenosaunee, whom colonists called the Iroquois, were a league of five nations: Mohawk, Oneida, Onondaga, Cayuga and Seneca.',
      },
      {
        check: {
          ask: 'A textbook says the colonists settled an “empty wilderness.” What is the best historian’s reply?',
          replies: [
            'The textbook is right: nobody lived there before Europeans came',
            'The textbook is wrong: the land held many Native nations with farms, towns and governments',
            'The textbook is right: Native people lived only in the far west',
            'The textbook is wrong: one large Native empire ruled the whole continent',
          ],
          right: 1,
          why: 'Nations such as the Haudenosaunee and the Powhatan had towns, farms and councils. “Empty” describes who was counted, not who was there.',
        },
      },
      {
        say: 'After 1492 came Europeans, and with them smallpox and other diseases. Many Native communities lost a large share of their people.',
      },
      {
        say: 'English settlement began at Jamestown, Virginia, in 1607. Plymouth followed in 1620, Massachusetts Bay in 1630. By 1733 there were thirteen colonies.',
        board: {
          title: 'The thirteen colonies, in three groups',
          lines: [
            'New England: Massachusetts, Connecticut, Rhode Island, N.H.',
            'Middle: New York, New Jersey, Pennsylvania, Delaware',
            'Southern: Maryland, Virginia, the Carolinas, Georgia',
            '1619: first enslaved Africans reach Virginia',
            'Slavery grew fastest in the South; it existed in every colony',
          ],
        },
      },
      {
        say: 'Colonists ran much of their own business. Virginia’s House of Burgesses first met in 1619, and each colony soon had an assembly.',
      },
      {
        say: 'Then came a war. Britain and France fought for North America from 1754 to 1763: the French and Indian War here, the Seven Years’ War in Europe.',
        board: {
          title: 'The war that changed everything, 1754–1763',
          lines: [
            'Britain beat France; France gave up Canada',
            'The war left Britain deeply in debt',
            '1763: Proclamation bans settling west of the Appalachians',
            'Britain keeps an army in America and asks colonists to pay',
          ],
        },
      },
      {
        check: {
          ask: 'Why did Britain start taxing the colonies directly after 1763?',
          replies: [
            'It wanted to punish colonists for starting the war',
            'The colonies had asked Parliament for new taxes',
            'It had huge war debts and an army to keep in America',
            'France demanded payment from Britain',
          ],
          right: 2,
          why: 'Britain won but was heavily in debt and needed troops to hold the new lands. It decided the colonies should help pay, and that is where the quarrel began.',
        },
      },
      {
        say: 'In 1765 Parliament passed the Stamp Act, a tax on printed paper. Colonists protested, and it was repealed in 1766.',
        board: {
          title: 'The road to revolution',
          lines: [
            '1765 Stamp Act: tax on paper, protests, then repeal',
            '“No taxation without representation”',
            '1773 Tea Act, then the Boston Tea Party in December',
            '1774 Intolerable Acts: Boston’s harbor closed',
            'Colonies meet as the First Continental Congress',
          ],
        },
      },
      {
        say: 'The slogan was about a principle. Colonists elected no one to Parliament. They said only their own assemblies could tax them.',
      },
      {
        lab: {
          title: 'Dara’s cause-and-effect cards',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid out cards, one per event. Our job is to put the chain in order and find the links.',
          steps: [
            {
              do: 'Lay out the cards by year',
              see: 'Seven cards: war ends 1763, Stamp Act 1765, repeal 1766, Tea Act 1773, Tea Party 1773, Intolerable Acts 1774, Lexington 1775. Each looks like an answer to the one before.',
            },
            {
              do: 'Read the 1763 card',
              ask: 'Which card caused the Stamp Act?',
              replies: ['The 1763 war debt and the army', 'The Boston Tea Party', 'The Declaration of Independence'],
              right: 0,
              why: 'Causes come before effects. The Tea Party was eight years later, and the Declaration was eleven. The debt after 1763 is what sent Parliament looking for revenue.',
            },
            {
              do: 'Move the Tea Party card',
              see: 'It sits right before the Intolerable Acts. Britain answered the destroyed tea by closing Boston’s port and cutting back the colony’s self-rule.',
            },
            {
              do: 'Predict the next card',
              ask: 'Closing a harbor and curbing self-government. How did colonists most likely react?',
              replies: [
                'They apologized and paid for the tea',
                'Other colonies sent aid and met in a Continental Congress',
                'They asked France to rule them',
              ],
              right: 1,
              why: 'Other colonies saw Boston’s fate as their own. They sent supplies and met in Philadelphia in 1774, a step from protest toward united resistance.',
            },
            {
              do: 'Turn over the last card',
              see: 'April 1775: shots at Lexington and Concord in Massachusetts. Now colonists and British soldiers are fighting, and the argument has become a war.',
            },
          ],
          record: 'In your own words: which one event on those cards do you think made war unavoidable, and why?',
          after: 'Good. That is historians’ work: chains, not lists. Each step makes the next one likelier.',
        },
      },
      {
        say: 'In January 1776 Thomas Paine’s pamphlet Common Sense argued for independence in plain words. It sold widely and moved many people past mere protest.',
      },
      {
        say: 'On July 4, 1776 the Second Continental Congress adopted the Declaration of Independence, drafted mainly by Thomas Jefferson.',
        board: {
          title: 'The Declaration of Independence, 1776',
          lines: [
            'Principle: “all men are created equal”',
            'People have rights; governments rule by consent',
            'If a government abuses them, people may replace it',
            'Then a long list of charges against King George III',
          ],
        },
      },
      {
        say: 'Hold two facts together. The words changed the world, and many of the men who signed enslaved people. Jefferson himself enslaved hundreds.',
      },
      {
        check: {
          ask: 'A historian says the Declaration’s “all men” had a gap. What does she most likely mean?',
          replies: [
            'The text was written in the wrong year',
            'Enslaved people, most women and Native nations were not included in practice',
            'Only one man signed it',
            'It said nothing about rights',
          ],
          right: 1,
          why: 'The ideal was universal, but in 1776 it was not applied to the enslaved, to women or to Native peoples. Later movements used its words to demand that it be.',
        },
      },
      {
        say: 'The turning point was Saratoga in 1777; France joined America in 1778. Britain’s army surrendered at Yorktown in 1781.',
      },
      {
        say: 'The Treaty of Paris in 1783 recognized the United States. A new country now existed. The harder question was how to govern it, and that is next time.',
      },
      {
        explain: {
          ask: 'In your own words: why did the colonists break from Britain?',
          look: ['debt', 'tax', 'representation', 'Parliament', 'war'],
          model: 'After the 1763 war Britain was in debt and taxed the colonies, who had no say in Parliament. Protests like the Stamp Act and the Tea Party met harsher laws, and after Lexington and Concord the colonies declared independence in 1776.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Why they broke away',
          kind: 'write',
          prompt: 'Write three to six sentences: how Britain’s taxes after 1763 led to the Declaration. Name the Stamp Act or the Tea Act and say what “representation” meant.',
          starter: 'The colonies were unhappy.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 150 words', words: [40, 150] },
            { name: 'Names a tax or act (Stamp Act, Tea Act, tax)', uses: 'stamp act|tea act|tax', flags: 'i' },
            { name: 'Mentions representation or Parliament', uses: 'represent|parliament', flags: 'i' },
            { name: 'Mentions independence or the Declaration', uses: 'independen|declaration', flags: 'i' },
          ],
          hints: [
            'Start with the cause: Britain won a war, owed money and began to tax the colonies.',
            'Next, say why colonists objected: they elected no one to Parliament, so they had no representation.',
            'End with where the quarrel led: war and the Declaration of Independence in 1776.',
          ],
          solution: 'After the war ended in 1763, Britain was deeply in debt and began taxing the colonies, starting with the Stamp Act in 1765. Colonists elected no one to Parliament, so they said they had no representation and no right to be taxed by it. Protests, the Tea Party and Britain’s harsh response pushed the colonies from complaint toward war. In 1776 they declared independence.',
          review: 'Look for cause and effect in order: war debt, taxes, the representation argument, escalation, the Declaration. Praise a named event with its year; ask for the missing link if one step is skipped.',
          after: 'That is a clean causal paragraph. You can now explain 1776 in four sentences.',
        },
      },
    ],
    recap: [
      'Native nations lived across the continent long before the colonies, with farms, towns and governments.',
      'After the 1754–63 war, Britain’s debts led it to tax colonies that had no seat in Parliament.',
      'Protests such as the Stamp Act and Tea Party met harsher laws, and war began in 1775.',
      'The Declaration of 1776 stated that all men are equal, yet left out the enslaved and others.',
    ],
    words: [
      { term: 'colony', means: 'a territory settled and ruled from a distant country' },
      {
        term: 'representation',
        means: 'having people you elected speak and vote for you in a government',
      },
      { term: 'Parliament', means: 'Britain’s law-making body; colonists elected no members to it' },
      { term: 'Stamp Act', means: 'the 1765 tax on printed paper that set off colonial protest' },
      {
        term: 'consent of the governed',
        means: 'the idea that a government’s power comes from the people it rules',
      },
      {
        term: 'Declaration of Independence',
        means: 'the 1776 document announcing the colonies’ break from Britain',
      },
    ],
    homework: {
      deed: 'Read the Declaration’s first two paragraphs and mark the two ideas',
      how: 'Find the text of the Declaration of Independence from the National Archives. Read the opening paragraphs (about 300 words). Underline “all men are created equal” and the sentence about consent of the governed. In two sentences of your own, say what each idea means.',
      link: 'https://www.archives.gov/founding-docs/declaration-transcript',
    },
  },
  {
    id: 'hist103-2',
    title: 'A new nation: the Constitution, slavery and expansion',
    minutes: 14,
    goals: [
      'Explain why the Articles of Confederation failed and what the Constitution changed',
      'Describe how the Constitution handled slavery and how the nation grew',
      'Work out a state’s representation under the three-fifths rule',
    ],
    steps: [
      {
        say: 'We have a country. Now we meet its first big problem: how to run it. The first answer failed, and the second is the one you still live under.',
        board: {
          title: 'HIST 103 · Lesson 2: A new nation',
          lines: [
            'Articles of Confederation: a weak first plan',
            'Constitution (1787): a stronger government with limits',
            'Slavery written into the bargains',
            'Land and power grow westward',
          ],
        },
      },
      {
        say: 'The Articles of Confederation, in force from 1781, set up a government with a Congress and almost no power.',
        board: {
          title: 'Why the Articles failed',
          lines: [
            'No power to tax: Congress could only ask states for money',
            'No president to carry out laws; no national courts',
            'Changing the rules needed all thirteen states',
            'Shays’ Rebellion, 1786–87: Congress could not handle it',
          ],
        },
      },
      {
        say: 'Think of it as a club that could ask but not make. In the summer of 1787, delegates met in Philadelphia and wrote a whole new plan.',
      },
      { say: 'James Madison had planned much of it ahead, so he is called its chief architect.' },
      {
        say: 'Large states wanted seats by population. Small states wanted equal votes.',
        board: {
          title: 'The shape of the new government',
          lines: [
            'Congress: House by population, Senate two a state',
            'President carries them out',
            'Courts judge them',
            'Checks and balances: each branch can limit the others',
            'Federalism: power shared between nation and states',
          ],
        },
      },
      {
        say: 'The Great Compromise gave both: a House by population and a Senate with two seats per state.',
      },
      {
        check: {
          ask: 'The president vetoes a bill, and Congress can still override the veto. What idea is this?',
          replies: ['Federalism', 'Checks and balances', 'The Great Compromise', 'Judicial review'],
          right: 1,
          why: 'Each branch can limit another: the president can block a bill, and Congress can override him. That is checks and balances. Federalism is the split between nation and states.',
        },
      },
      {
        say: 'Then came slavery.',
        board: {
          title: 'Slavery and the Constitution',
          lines: [
            'Three-fifths rule: 3 of every 5 enslaved people counted',
            'Counted for House seats and direct taxes, not for any rights',
            'Fugitive slave clause: escaped people must be returned',
            'No ban on importing slaves until 1808',
            'The word “slave” never appears in the text',
          ],
        },
      },
      {
        say: 'Enslaved people made up a large share of the population in the South, and the delegates fought over whether and how they would count.',
      },
      { say: 'The rule did not mean enslaved people were three-fifths of a person in any moral sense.' },
      { say: 'It was a bargain over political power, and it handed slave states extra seats.' },
      {
        solve: {
          title: 'Counting for the House',
          prompt: 'A state in 1790 has 100,000 free people and 50,000 enslaved people. Under the three-fifths rule, how many people count toward its seats in the House?',
          answer: 130000,
          tolerance: 0,
          unit: 'people',
          accept: ['130,000'],
          hints: [
            'Free people all count: 100,000.',
            'Enslaved people count at three-fifths: 3/5 of 50,000.',
            '3/5 of 50,000 is 30,000, so add that to 100,000.',
          ],
          solution: 'Free people: 100,000. Enslaved: 50,000 × 3/5 = 30,000. Total: 100,000 + 30,000 = 130,000. Those 30,000 gave the state seats yet had no vote and no rights.',
          after: 'Now you see why the rule shifted power toward slave states, even though the people counted had no voice.',
        },
      },
      { say: 'Next, ratification. People who backed the Constitution were Federalists.' },
      {
        say: 'People who feared a strong central government were Anti-Federalists, and they demanded a bill of rights.',
      },
      { say: 'Madison, Hamilton and Jay wrote the Federalist Papers to defend it.' },
      {
        say: 'The Bill of Rights, the first ten amendments, was added in 1791 to protect speech, religion and fair trials.',
      },
      {
        check: {
          ask: 'Why was the Bill of Rights added right after ratification?',
          replies: [
            'Anti-Federalists feared the new government and demanded written protections',
            'The Articles of Confederation required it',
            'Britain insisted on it',
            'The Supreme Court wrote it',
          ],
          right: 0,
          why: 'Several states agreed to ratify only on the promise of amendments protecting individual rights. Congress passed them in 1789 and the states ratified by 1791.',
        },
      },
      {
        say: 'After 1793, Eli Whitney’s cotton gin made short-staple cotton very profitable. Cotton spread across the South, and so did slavery. It grew, not faded.',
      },
      {
        lab: {
          title: 'The timeline wall: a young country grows',
          at: 2,
          intro: 'Come to the timeline wall. Dara painted our country’s first seventy years on one panel. Let us measure how fast things moved.',
          steps: [
            {
              do: 'Find the Declaration and the Constitution',
              see: 'Two marks: 1776 and 1787. Eleven years apart. The country tried one government and replaced it before a child born in 1776 could vote.',
            },
            {
              do: 'Find the Louisiana Purchase',
              ask: 'The Purchase from France came in 1803. How many years after the Constitution?',
              replies: ['16 years', '26 years', '6 years'],
              right: 0,
              why: '1803 minus 1787 is 16. The Purchase, about $15 million, roughly doubled the nation’s size.',
            },
            {
              do: 'Read the panel for 1830',
              see: 'The Indian Removal Act of 1830 lets the president trade lands in the East for Native lands west of the Mississippi. The Cherokee Trail of Tears follows in 1838–39.',
            },
            {
              do: 'Find the Mexican–American War',
              ask: 'The war ran 1846–48 and ended with the Mexican Cession. What did the U.S. gain?',
              replies: ['The land of today’s California, Nevada, Utah and more', 'Texas, for the first time', 'Florida'],
              right: 0,
              why: 'The Treaty of Guadalupe Hidalgo (1848) gave the U.S. a huge territory including California. Texas was annexed in 1845. Florida came from Spain in 1819.',
            },
            {
              do: 'Check the slavery line',
              see: 'Each new territory raised the same question: would it allow slavery? Compromises such as Missouri in 1820 delayed the answer without solving it.',
            },
          ],
          record: 'In your own words: how did growing westward make the slavery question harder to avoid?',
          after: 'Good. Expansion was both the nation’s pride and the thing that kept dragging slavery to the front.',
        },
      },
      {
        say: 'Expansion was often called Manifest Destiny: the belief that the nation was meant to spread across the continent.',
      },
      { say: 'It pushed Native nations aside and fed the debate over slavery.' },
      {
        explain: {
          ask: 'In your own words: how did slavery shape the Constitution and the growth of the country?',
          look: ['three-fifths', 'compromise', 'cotton', 'territory', 'power'],
          model: 'The Constitution counted enslaved people as three-fifths for seats, protected the slave trade until 1808 and returned escapees. Cotton made slavery more profitable, and each new territory raised the question of whether slavery could spread.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Next time the question explodes: a war over slavery and the union, and the hard years that follow.',
      },
    ],
    recap: [
      'The Articles of Confederation gave Congress no power to tax, so the 1787 Constitution replaced them.',
      'The Constitution split power among three branches and between nation and states, with checks and balances.',
      'It protected slavery through the three-fifths rule, the fugitive clause and the slave trade until 1808.',
      'Cotton and westward growth made slavery stronger and the question of its spread more urgent.',
    ],
    words: [
      {
        term: 'Constitution',
        means: 'the 1787 plan of government that sets up Congress, the president and the courts',
      },
      {
        term: 'checks and balances',
        means: 'each branch of government can limit the power of the others',
      },
      { term: 'federalism', means: 'power divided between a national government and the states' },
      {
        term: 'three-fifths rule',
        means: 'counting three of every five enslaved people for House seats and taxes',
      },
      {
        term: 'Bill of Rights',
        means: 'the first ten amendments, protecting basic rights; ratified 1791',
      },
      {
        term: 'Manifest Destiny',
        means: 'the 1840s belief that the U.S. was meant to spread across the continent',
      },
    ],
    homework: {
      deed: 'Read one amendment of the Bill of Rights and find it in the news',
      how: 'Read the text of the First, Fourth or Sixth Amendment (a few lines each). Then search for one recent news story about it. Write three sentences: what the amendment says, what happened in the story and whether the story’s facts fit the text.',
      link: 'https://www.archives.gov/founding-docs/bill-of-rights-transcript',
    },
  },
  {
    id: 'hist103-3',
    title: 'Civil War and Reconstruction',
    minutes: 14,
    goals: [
      'Explain why the Union and the Confederacy went to war',
      'Describe how emancipation and the war’s end changed the nation',
      'Name the three Reconstruction amendments and why Reconstruction ended',
    ],
    steps: [
      {
        say: 'This is the lesson that every American should hear in full. A war over slavery and the Union, then a hard, unfinished attempt to remake the country.',
        board: {
          title: 'HIST 103 · Lesson 3: Civil War & Reconstruction',
          lines: [
            'Slavery divides the country: 1820 to 1860',
            'Lincoln elected; eleven states secede; war, 1861–65',
            'Emancipation and the end of slavery',
            'Reconstruction: new rights, then a retreat',
          ],
        },
      },
      { say: 'By 1860 about four million people were enslaved in the United States.' },
      {
        say: 'North and South had grown apart: the North built factories, the South’s cash crop was cotton.',
      },
      {
        say: 'Crisis followed crisis: the Fugitive Slave Act in 1850, Kansas and Nebraska opened to slavery in 1854, and in 1857 the Dred Scott decision.',
        board: {
          title: 'Steps toward war',
          lines: [
            '1850 Fugitive Slave Act: free states must help return people',
            '1854 Kansas–Nebraska Act: settlers vote on slavery',
            '1857 Dred Scott: slaves’ descendants can’t be citizens',
            '1859 John Brown raids Harpers Ferry',
            '1860 Lincoln elected without carrying a Southern state',
          ],
        },
      },
      {
        check: {
          ask: 'Lincoln opposed slavery’s spread but said he would not end it where it already existed. Why did Southern states still secede?',
          replies: [
            'They had already lost a vote in Congress',
            'They believed his election threatened slavery’s future',
            'Lincoln had sent troops to the South',
            'They wanted to join Britain',
          ],
          right: 1,
          why: 'Southern leaders saw a president elected to stop slavery’s expansion as a long-term danger. Several states’ own secession statements named slavery as the reason.',
        },
      },
      {
        say: 'South Carolina left in December 1860 and ten more followed. War began in April 1861 when Confederate forces fired on Fort Sumter.',
        board: {
          title: 'The war, 1861–1865',
          lines: [
            'Union (North + border states) vs Confederacy (11 states)',
            'Antietam, Sept 1862: bloodiest single day of the war',
            'Gettysburg and Vicksburg, July 1863: the turn',
            'Lee surrenders at Appomattox, April 9, 1865',
            'At least 620,000 soldiers died',
          ],
        },
      },
      {
        say: 'At first Lincoln said he was fighting to save the Union, not to end slavery.',
      },
      {
        say: 'But after Antietam he issued the Emancipation Proclamation, taking effect January 1, 1863, freeing the enslaved in areas still in rebellion.',
      },
      {
        say: 'It did not free people in the loyal border states, and it needed Union armies to enforce it.',
      },
      {
        say: 'But it made the war about ending slavery too. About 180,000 Black men joined the Union army.',
      },
      {
        say: 'At Gettysburg that November, Lincoln spoke for about two minutes. He called for a “new birth of freedom.”',
      },
      { say: 'Lee surrendered in April 1865, and Lincoln was assassinated days later.' },
      {
        lab: {
          title: 'Reading the sources at the table',
          at: 0,
          intro: 'Come to the demonstration table. Dara has pulled three documents from the era. We will read what each one says, and who wrote it.',
          steps: [
            {
              do: 'Read the Emancipation Proclamation card',
              see: 'Lincoln declares enslaved people in the states “in rebellion” free as of January 1, 1863. Notice what it leaves out: the border states and areas the Union already held.',
            },
            {
              do: 'Check the border states',
              ask: 'Why would Lincoln exempt the loyal border states?',
              replies: [
                'He did not want them to join the Confederacy',
                'He supported slavery in them forever',
                'They had already abolished it',
              ],
              right: 0,
              why: 'Kentucky, Missouri, Maryland and Delaware allowed slavery but stayed in the Union. Lincoln feared losing them, so the Proclamation used his war powers only against the rebelling states.',
            },
            {
              do: 'Read the Gettysburg Address card',
              see: 'It is about 270 words. It says the nation was founded on the idea that all men are created equal and calls for a “new birth of freedom” and government “of the people, by the people, for the people.”',
            },
            {
              do: 'Read a secession statement',
              see: 'Several Southern states, in their own words, said they were leaving because of slavery and the threat they felt to it. Their leaders spoke plainly about it at the time.',
            },
            {
              do: 'Judge a later claim',
              ask: 'Someone says the war was only about states’ rights. What is the strongest reply?',
              replies: [
                'It was only about tariffs',
                'The states’ own statements named slavery as the cause',
                'Historians have no evidence either way',
              ],
              right: 1,
              why: 'The documents of the time are the best evidence. Secession statements and Confederate leaders named slavery directly, so “states’ rights” at best means the right to keep slaves.',
            },
          ],
          record: 'In your own words: why do primary sources from 1861 matter more than later memories of the war?',
          after: 'That is the habit to carry out of here: what did people say at the time, in their own words?',
        },
      },
      {
        say: 'Then came Reconstruction, 1865 to 1877: what rights would four million freed people have, and how would Southern states rejoin?',
        board: {
          title: 'The Reconstruction amendments',
          lines: [
            '13th (1865): ends slavery, except as punishment for crime',
            '14th (1868): citizenship and equal protection for all born here',
            '15th (1870): vote can’t be denied for race (men only)',
            'Freedmen’s Bureau: schools, food, labor contracts',
            'Black men elected: Hiram Revels, first Black U.S. senator, 1870',
          ],
        },
      },
      {
        say: 'Southern whites resisted. States passed Black Codes limiting freed people’s work and movement.',
      },
      { say: 'Groups like the Ku Klux Klan used terror to stop Black voting.' },
      {
        check: {
          ask: 'Which amendment promised “equal protection of the laws” and made anyone born in the U.S. a citizen?',
          replies: ['The 13th', 'The 15th', 'The 14th', 'The 19th'],
          right: 2,
          why: 'The 14th Amendment (1868) defined citizenship and guaranteed equal protection and due process. The 13th ended slavery; the 15th protected the vote from racial bars.',
        },
      },
      {
        say: 'In 1877, after a disputed election, federal troops left the South. Reconstruction was over. White Southern governments took back power.',
      },
      {
        say: 'Jim Crow laws followed: segregation and barriers to voting. In 1896, Plessy v. Ferguson said “separate but equal” was legal.',
      },
      { say: 'In practice it was separate and unequal.' },
      {
        explain: {
          ask: 'In your own words: what did Reconstruction achieve, and why did it end?',
          look: ['13th', '14th', '15th', 'troops', 'Jim Crow', 'violence'],
          model: 'Reconstruction ended slavery and added the 13th, 14th and 15th Amendments, and Black men won office. But white resistance and violence went unchecked, federal troops left in 1877, and Jim Crow laws took back much of what had been gained.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Why the war came',
          kind: 'write',
          prompt: 'Write three to six sentences on the cause of the Civil War. Name slavery, say what the 1860 election changed, and name one event of the war or of emancipation.',
          starter: 'The war started in 1861.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 150 words', words: [40, 150] },
            { name: 'Names slavery', uses: 'slave|enslave', flags: 'i' },
            {
              name: 'Mentions Lincoln, the election or secession',
              uses: 'lincoln|election|secede|secession',
              flags: 'i',
            },
            {
              name: 'Names an event: Sumter, Antietam, Emancipation, Gettysburg',
              uses: 'sumter|antietam|emancipation|gettysburg|appomattox',
              flags: 'i',
            },
          ],
          hints: [
            'Begin with the root: slavery and the fight over whether it would spread.',
            'Next: Lincoln was elected in 1860, and several Southern states seceded.',
            'End with the war itself and one turning point, such as the Emancipation Proclamation.',
          ],
          solution: 'The war grew out of the fight over slavery and whether it would spread to new territories. When Abraham Lincoln won the 1860 election, South Carolina and ten more states seceded. The firing on Fort Sumter in 1861 began the fighting. In 1863 the Emancipation Proclamation made ending slavery a goal of the war, and the Union’s victory in 1865 ended slavery everywhere.',
          review: 'Look for slavery named as the central cause, the election and secession as the trigger, and a specific event. Praise precise dates; ask for the link if “states’ rights” appears without slavery.',
          after: 'Clear and specific. Slavery was the cause, and your paragraph says so with evidence.',
        },
      },
    ],
    recap: [
      'Slavery divided the country, and Lincoln’s 1860 election led eleven states to secede.',
      'The Emancipation Proclamation of 1863 made the war about ending slavery too; the Union won in 1865.',
      'The 13th, 14th and 15th Amendments ended slavery and promised citizenship, equal protection and the vote.',
      'Reconstruction ended in 1877; Jim Crow and Plessy v. Ferguson followed.',
    ],
    words: [
      {
        term: 'secession',
        means: 'a state’s leaving the Union, as eleven Southern states did in 1860–61',
      },
      { term: 'Confederacy', means: 'the eleven seceding states that fought the Union' },
      { term: 'emancipation', means: 'freeing people from slavery' },
      {
        term: 'Reconstruction',
        means: 'the years 1865–77, when the nation tried to rebuild the South and protect freed people',
      },
      { term: 'Jim Crow', means: 'laws and customs that enforced segregation in the South' },
      { term: 'primary source', means: 'a document or object made at the time being studied' },
    ],
    homework: {
      deed: 'Read the Gettysburg Address aloud and mark two phrases',
      how: 'Find the text of the Gettysburg Address (about 270 words). Read it aloud once. Underline one phrase about the past and one about the future. Write two sentences: what Lincoln asks his listeners to do.',
    },
  },
  {
    id: 'hist103-4',
    title: 'The modern United States: industry to today',
    minutes: 14,
    goals: [
      'Explain how industry, immigration and reform reshaped the country after 1865',
      'Describe the Depression, the world wars and the Cold War in outline',
      'Trace the fight for civil rights and the expansion of the vote',
    ],
    steps: [
      {
        say: 'Last lesson ended in 1877.',
        board: {
          title: 'HIST 103 · Lesson 4: The modern United States',
          lines: [
            'Industry and immigrants, 1865–1900',
            'Reform, depression and two world wars',
            'Cold War and the fight for civil rights',
            'Who gets to be an American, and who gets to vote?',
          ],
        },
      },
      {
        say: 'This one covers about 150 years, so we will move fast and keep three questions in mind: who is working, who is voting and who is in charge.',
      },
      {
        say: 'Railroads, steel and oil remade the country. The first transcontinental railroad was finished in 1869.',
        board: {
          title: 'The Gilded Age, 1870s–1900',
          lines: [
            'Railroads link the coasts (1869); steel, oil, electricity',
            'Huge fortunes beside crowded cities and hard factory work',
            'Workers form unions; strikes at Haymarket (1886), Pullman (1894)',
            'Mark Twain’s name for it: gilded, gold on the surface',
          ],
        },
      },
      { say: 'Men like Carnegie in steel and Rockefeller in oil grew very rich.' },
      {
        say: 'Factories needed workers, and millions came from Europe, mostly through Ellis Island in New York, which opened in 1892.',
      },
      { say: 'Chinese workers came to the West.' },
      {
        lab: {
          title: 'The great globe: where America’s people came from',
          at: 1,
          intro: 'Come to the great globe. Dara has stuck colored pins on it, one for each place that sent large numbers of people to the United States around 1900.',
          steps: [
            {
              do: 'Find the pins in Europe',
              see: 'Ireland, Germany, Italy, Poland, Russia, Austria-Hungary. Many left because of hunger, poverty, war or persecution. Many Jewish families fled attacks in Eastern Europe.',
            },
            {
              do: 'Trace an Atlantic crossing',
              ask: 'A steamship sails from Naples to New York. How long would the trip have taken then?',
              replies: ['About one to two weeks', 'About two days', 'About six months'],
              right: 0,
              why: 'Steamships by the 1890s took roughly one to two weeks. Most immigrants rode in cramped steerage, the cheapest deck below the waterline.',
            },
            {
              do: 'Look at the Pacific pins',
              see: 'China and later Japan. Chinese laborers helped build the western railroads. In 1882 the Chinese Exclusion Act barred most Chinese immigration, the first major U.S. law to bar a group by nationality.',
            },
            {
              do: 'Compare the two ports',
              ask: 'Ellis Island opened in 1892 on the East Coast. Which port processed Asian arrivals on the West Coast?',
              replies: ['Angel Island, San Francisco', 'Galveston, Texas', 'Charleston, South Carolina'],
              right: 0,
              why: 'Angel Island opened in 1910. Asian immigrants were often held there for weeks or months under the exclusion laws.',
            },
            {
              do: 'Read the pin colors',
              see: 'The globe is crowded. Almost every family in the country traces to someone who moved, was moved, or was already here. Who counts as American has never had a single answer.',
            },
          ],
          record: 'In your own words: why did people leave their homes for the United States around 1900?',
          after: 'Hold onto that. Immigration is the thread that ties the 1890s to the news this morning.',
        },
      },
      { say: 'Reformers pushed back against the excesses.' },
      {
        say: 'In the Progressive Era, about 1890 to 1920, laws regulated food, limited monopolies and gave women the vote. The 19th Amendment was ratified in 1920.',
      },
      {
        say: 'Then the crash. After the stock market collapse of October 1929, the Great Depression took hold. By 1933 roughly one worker in four had no job.',
        board: {
          title: 'Crash, New Deal and war',
          lines: [
            '1929 Crash → Great Depression; about 25% unemployed in 1933',
            'FDR’s New Deal: jobs, banks, Social Security (1935)',
            '1941 Pearl Harbor: the U.S. enters World War II',
            'About 120,000 Japanese Americans forced into camps (1942)',
            '1945: the war ends; the U.S. is a world power',
          ],
        },
      },
      {
        check: {
          ask: 'The New Deal created Social Security in 1935. What was its main purpose?',
          replies: [
            'To end the war in Europe',
            'To give older Americans a regular income and a safety net',
            'To tax only the wealthy',
            'To fund the railroads',
          ],
          right: 1,
          why: 'Social Security gave retired workers a monthly payment and set up unemployment insurance. It reflected the new idea that government should provide a basic safety net.',
        },
      },
      { say: 'After 1945 came a standoff, not a war: the Cold War with the Soviet Union.' },
      {
        say: 'Fear of communism shaped foreign policy and, at home, the “Red Scare.” The Cold War ended with the Soviet Union’s collapse in 1991.',
      },
      {
        say: 'At the same time, Black Americans pressed for the rights the 14th and 15th Amendments had promised.',
        board: {
          title: 'The civil rights movement',
          lines: [
            '1954 Brown v. Board: segregated schools unconstitutional',
            '1955–56 Montgomery bus boycott; Martin Luther King Jr. leads',
            '1964 Civil Rights Act: bans discrimination in public places',
            '1965 Voting Rights Act: ends barriers like literacy tests',
            'Women, Latinos and Native Americans organize too',
          ],
        },
      },
      { say: 'In 1954 Brown v. Board of Education ruled school segregation unconstitutional, overturning “separate but equal” in public schools.' },
      {
        check: {
          ask: 'Why did Congress need a Voting Rights Act in 1965 when the 15th Amendment was already law?',
          replies: [
            'The 15th Amendment had been repealed',
            'Southern states used tests and intimidation to keep Black citizens from voting',
            'The law only covered women',
            'No one had tried to vote before',
          ],
          right: 1,
          why: 'The 15th Amendment banned racial bars on voting, but states used literacy tests, poll taxes and violence to get around it. The 1965 act gave federal power to stop that.',
        },
      },
      {
        say: 'The vote kept widening. The 26th Amendment in 1971 lowered the voting age to 18, in part because 18-year-olds were drafted for Vietnam.',
      },
      {
        solve: {
          title: 'Years between the amendments',
          prompt: 'The 15th Amendment (1870) barred states from denying the vote because of race. The 19th (1920) gave women the vote. How many years passed between them?',
          answer: 50,
          unit: 'years',
          hints: [
            'Subtract the earlier year from the later one.',
            '1920 minus 1870.',
            'The answer is a round number.',
          ],
          solution: '1920 − 1870 = 50 years. And the 26th Amendment (1971) came 51 years after the 19th. The right to vote spread in steps, over more than a century.',
          after: 'Half a century between those two steps. Rights are often won slowly.',
        },
      },
      {
        say: 'The story keeps going: Vietnam, Watergate and President Nixon’s resignation in 1974, the end of the Cold War, the attacks of September 11, 2001.',
      },
      { say: 'Historians still argue about recent events.' },
      {
        explain: {
          ask: 'In your own words: name two big changes since 1865 and one thing they changed for ordinary people.',
          look: ['railroad', 'immigrants', 'Depression', 'New Deal', 'civil rights', 'vote'],
          model: 'Industry and railroads created huge fortunes and drew millions of immigrants to cities. The Depression and New Deal made a safety net, and the civil rights movement won laws such as the Voting Rights Act that opened the vote and public life to more people.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Who counts as American',
          kind: 'write',
          prompt: 'Write three to six sentences on how the right to vote widened. Name two amendments or laws, with their approximate years, and who each included.',
          starter: 'People voted.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 150 words', words: [40, 150] },
            {
              name: 'Names the 15th, 19th, 26th or the Voting Rights Act',
              uses: '15th|19th|26th|voting rights act',
              flags: 'i',
            },
            {
              name: 'Mentions women, Black citizens or young people',
              uses: 'women|black|african american|18',
              flags: 'i',
            },
            { name: 'Includes at least two years', count: '\\b(1[89]\\d\\d|20\\d\\d)\\b', min: 2 },
          ],
          hints: [
            'Start with the 15th Amendment in 1870 and who it was meant to protect.',
            'Next the 19th Amendment in 1920 and who gained the vote.',
            'End with the Voting Rights Act of 1965 (or the 26th in 1971) and why it was needed.',
          ],
          solution: 'The 15th Amendment in 1870 said states could not deny men the vote because of race, but many Southern states got around it. The 19th Amendment in 1920 gave women the vote. The Voting Rights Act of 1965 ended tools such as literacy tests that kept Black citizens from voting. In 1971 the 26th Amendment lowered the voting age to 18.',
          review: 'Look for correct years and who each step included. Praise noting that the 15th did not work in practice; ask for specifics if steps blur together.',
          after: 'You just traced a century of change in a short paragraph.',
        },
      },
    ],
    recap: [
      'Railroads and industry after 1865 made huge fortunes and drew millions of immigrants.',
      'Reform, the New Deal and two world wars built a stronger federal government and a world power.',
      'Brown v. Board, the Civil Rights Act and the Voting Rights Act dismantled legal segregation.',
      'The vote widened in steps: the 15th (1870), 19th (1920) and 26th (1971) Amendments.',
    ],
    words: [
      {
        term: 'Gilded Age',
        means: 'the late 1800s: fast industrial growth, huge wealth and deep inequality',
      },
      { term: 'immigrant', means: 'a person who moves to a new country to live' },
      {
        term: 'Great Depression',
        means: 'the severe economic collapse that began in 1929 and lasted through the 1930s',
      },
      {
        term: 'New Deal',
        means: 'Franklin Roosevelt’s programs of the 1930s for jobs, banks and a safety net',
      },
      {
        term: 'Cold War',
        means: 'the long standoff between the U.S. and the Soviet Union, about 1947–91',
      },
      { term: 'civil rights', means: 'the rights of citizens to equal treatment and to vote' },
    ],
    homework: {
      deed: 'Ask an older relative or neighbor what a big national event meant to them',
      how: 'Choose someone who remembers an event such as a recession, the end of the Cold War or the moon landing. Ask three questions: where were you, what did you think, what changed afterward. Write down their answers. You have just made a primary source.',
    },
  },
];

export const EXAM = [
  {
    ask: 'In 1765 colonists protested the Stamp Act with the slogan “no taxation without representation.” What did they mean?',
    replies: [
      'They wanted no government at all',
      'They would not pay taxes set by a Parliament in which they had no elected members',
      'They wanted lower prices for stamps',
      'They wanted a king in America',
    ],
    right: 1,
    why: 'Colonists elected no one to Parliament, so they claimed only their own assemblies could tax them. That principle led from protest to revolution.',
  },
  {
    ask: 'The Articles of Confederation were replaced in 1787 mainly because Congress under them could not do what?',
    replies: [
      'Declare independence',
      'Make treaties',
      'Meet in Philadelphia',
      'Raise money by taxing and enforce its laws',
    ],
    right: 3,
    why: 'Congress could only ask the states for money and had no executive to enforce laws. Those weaknesses, shown by Shays’ Rebellion, led to the Constitution.',
  },
  {
    ask: 'A state has 200,000 free people and 100,000 enslaved people. Under the three-fifths rule, how many count toward House seats?',
    replies: ['260,000', '300,000', '220,000', '240,000'],
    right: 0,
    why: 'Free: 200,000. Enslaved: 100,000 × 3/5 = 60,000. Total 260,000. The rule gave slave states extra political power.',
  },
  {
    ask: 'The Great Compromise at the Constitutional Convention settled which dispute?',
    replies: [
      'Whether to have a president',
      'Whether slavery would end',
      'How states would be represented in Congress',
      'Whether to keep the Articles',
    ],
    right: 2,
    why: 'Large states wanted representation by population, small states equal votes. The House by population and the Senate with two per state gave both.',
  },
  {
    ask: 'Why did the cotton gin (1793) strengthen slavery instead of weakening it?',
    replies: [
      'It made cotton very profitable, so planters wanted more enslaved labor and land',
      'It required fewer workers, so slavery ended',
      'It was banned in the South',
      'It was used only in the North',
    ],
    right: 0,
    why: 'The gin made cleaning short-staple cotton easy, so growing it paid well. Planters expanded across the South, and demand for enslaved workers rose.',
  },
  {
    ask: 'A classmate says the Civil War was about states’ rights, not slavery. What is the best evidence against that claim?',
    replies: [
      'The war began in 1861',
      'Lincoln was a lawyer',
      'The Union had more soldiers',
      'Several states’ own secession statements named slavery as their reason',
    ],
    right: 3,
    why: 'Primary sources from the time are the best evidence, and Southern states and leaders said plainly that they were defending slavery.',
  },
  {
    ask: 'The Emancipation Proclamation of January 1863 did what?',
    replies: [
      'Freed every enslaved person in the country at once',
      'Freed enslaved people in states in rebellion and made ending slavery a war aim',
      'Gave Black men the vote',
      'Ended the war',
    ],
    right: 1,
    why: 'It applied to rebel-held areas, not loyal border states, and depended on Union armies. It also let Black men join the army and changed what the war was for.',
  },
  {
    ask: 'In 1954 the Supreme Court decided Brown v. Board of Education. What did it rule?',
    replies: [
      'Women may vote in national elections',
      'Enslaved people are not citizens',
      'Racially segregated public schools are unconstitutional',
      'States must require literacy tests for voting',
    ],
    right: 2,
    why: 'The Court held that separate schools for Black and white children are inherently unequal, which overturned “separate but equal” in public education and helped launch the civil rights movement.',
  },
  {
    ask: 'What best explains why Reconstruction ended in 1877?',
    replies: [
      'All its goals had been met',
      'Black citizens no longer wanted to vote',
      'The Supreme Court abolished the amendments',
      'Northern support faded, federal troops left and white Southern resistance won out',
    ],
    right: 3,
    why: 'After a disputed election the troops that protected freed people left. Violence, Black Codes and then Jim Crow took back much of what Reconstruction had gained.',
  },
  {
    ask: 'The Voting Rights Act of 1965 was needed even though the 15th Amendment existed. Why?',
    replies: [
      'States used literacy tests, taxes and intimidation to keep Black citizens from voting',
      'The 15th covered only women',
      'No one had been allowed to vote before',
      'The 15th had been repealed',
    ],
    right: 0,
    why: 'Banning racial bars in the Constitution did not stop states from finding other ways to block voters. The 1965 law gave the federal government power to stop it.',
  },
];

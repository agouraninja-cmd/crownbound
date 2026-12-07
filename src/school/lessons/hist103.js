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
  {
    id: 'hist103-5',
    title: 'Reading a founding document closely',
    minutes: 12,
    goals: [
      'Ask four sourcing questions of any document before reading it',
      'Read a clause word by word without adding meaning it does not have',
      'Name the mistakes that make people misread old texts',
    ],
    steps: [
      {
        say: 'Unit one gave you the story. Now you will do what historians do: read the documents themselves, slowly, and ask where they came from.',
        board: {
          title: 'HIST 103 · Lesson 5: Reading closely',
          lines: [
            'A source is evidence, not an answer',
            'Ask four things before you read a word',
            'Then read what it actually says',
            'Then check your own reading',
          ],
        },
      },
      {
        say: 'Here are the four sourcing questions. You can ask them of a letter, a law, a photograph or a post online.',
        board: {
          title: 'The four sourcing questions',
          lines: [
            'Author: who made it, and what did they know?',
            'Date: how close was it to the events?',
            'Audience: who was it meant for?',
            'Purpose: what did they want the reader to do?',
          ],
        },
      },
      {
        say: 'Take the Preamble to the Constitution. Author: delegates in Philadelphia. Gouverneur Morris did most of the final wording for a committee.',
      },
      {
        say: 'Date: 1787. Audience: the states, whose conventions would vote on it. Purpose: to win that vote. So it is persuasive as well as legal.',
        board: {
          title: 'The Preamble, 1787',
          lines: [
            '“We the People of the United States, in Order to form',
            'a more perfect Union, establish Justice, insure domestic',
            'Tranquility, provide for the common defence, promote the',
            'general Welfare, and secure the Blessings of Liberty to',
            'ourselves and our Posterity …”',
          ],
        },
      },
      {
        say: 'Now read for what it claims. It begins “the People of the United States.” An earlier draft had listed the states by name, New Hampshire to Georgia.',
      },
      {
        say: 'Historians give more than one reason for the change, including doubt about which states would ratify. Either way, power is claimed from the people.',
      },
      {
        check: {
          ask: 'You find a diary entry about a battle, written fifty years later by a veteran. What should you ask first?',
          replies: [
            'How many pages is it?',
            'Was he there, and how might fifty years change his memory?',
            'Is the handwriting neat?',
          ],
          right: 1,
          why: 'A witness who was there knows things you cannot. But memory fades and stories get polished over decades, so check it against records made at the time.',
        },
      },
      {
        say: 'One source rarely settles a question. Two that agree from opposite sides start to. Dara has laid out three cards at the table.',
      },
      {
        lab: {
          title: 'Dara’s sourcing cards',
          at: 0,
          intro: 'Come to the demonstration table. Three cards, three documents from 1787 and 1788. For each, we ask author, date, audience and purpose.',
          steps: [
            {
              do: 'Read card A: the Constitution’s text',
              see: 'A rules document: short, formal, no arguments. It shows what the delegates agreed to write down, but not why they agreed.',
            },
            {
              do: 'Read card B: Federalist No. 10',
              see: 'An essay by James Madison, signed “Publius,” printed in a New York newspaper. Its job was to persuade voters to ratify. It argues; it does not rule.',
            },
            {
              do: 'Read card C: the “Brutus” essays',
              see: 'Essays signed “Brutus” by an opponent of ratification, in 1787 and 1788. He feared a distant national government would swallow the states.',
            },
            {
              do: 'Sort the cards',
              ask: 'You want the final rules the delegates agreed on. Which card is the best source?',
              replies: ['Card A, the text itself', 'Card B, Madison’s essay', 'Card C, the Brutus essays'],
              right: 0,
              why: 'The text is the rules. The essays are arguments about the rules, which is useful, but they are not the rules.',
            },
            {
              do: 'Pick a pair',
              ask: 'To see why Americans disagreed about ratifying, which pair helps most?',
              replies: ['A and B', 'B and C', 'A alone'],
              right: 1,
              why: 'Madison and Brutus argued on opposite sides for the same audience. Read together, they show the real disagreement.',
            },
          ],
          record: 'In your own words: why is a supporter’s essay and an opponent’s essay a better pair than two supporters?',
          after: 'Good. Two sides of one debate is stronger evidence than one side twice.',
        },
      },
      {
        say: 'Back at your desk. Now one clause, read closely. The First Amendment was ratified in 1791 and begins with a subject and a verb.',
        board: {
          title: 'The First Amendment, 1791',
          lines: [
            '“Congress shall make no law respecting an establishment',
            'of religion, or prohibiting the free exercise thereof;',
            'or abridging the freedom of speech, or of the press;',
            'or the right of the people peaceably to assemble …”',
          ],
        },
      },
      {
        say: 'Who is bound? Congress, the federal government. Later the Supreme Court held that the Fourteenth Amendment applies most of these rights to states too.',
      },
      {
        check: {
          ask: 'In 1791, did the words “Congress shall make no law” directly limit a state legislature?',
          replies: [
            'Yes, they bound every government from the start',
            'Yes, because states had no laws of their own',
            'No, they bound Congress; the Fourteenth Amendment was later read to reach the states',
            'No, because the amendment was never ratified',
          ],
          right: 2,
          why: 'The text names Congress. Only after the Fourteenth Amendment did the Court apply most of these protections to the states.',
        },
      },
      {
        say: 'Four mistakes ruin more readings than any others. Learn their names, and you will catch them in your own work and in other people’s.',
        board: {
          title: 'Four mistakes in reading old texts',
          lines: [
            'Presentism: reading old words with today’s meaning',
            'Cherry-picking: quoting one line and dropping the rest',
            'Trusting the author: treating a persuader as neutral',
            'Mixing up what a text says with what people later claimed',
          ],
        },
      },
      {
        say: 'Presentism example: in “domestic Tranquility,” domestic means internal to the country, not the household. Check a word before you lean on it.',
      },
      {
        say: 'To check your own reading, put the passage in your own words. Then reread it and cross out anything you added that the text does not say.',
      },
      {
        note: {
          prompt: 'Write the four sourcing questions, then answer them for one document you have read in this class.',
          example: 'Author: Thomas Jefferson, mainly. Date: 1776. Audience: Britain, other countries and colonists. Purpose: to explain and justify independence.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Read the First Amendment closely',
          kind: 'write',
          prompt: 'In three to five sentences, say who the First Amendment’s opening words limit, name two freedoms it protects, and pick one word whose 1791 meaning you would check.',
          starter: 'The First Amendment protects freedom.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Says who is limited (Congress or the federal government)', uses: 'congress|federal', flags: 'i' },
            { name: 'Names a freedom (speech, press, religion, assembly, petition)', uses: 'speech|press|religion|assembl|petition', flags: 'i' },
            { name: 'Says a word’s meaning would be checked', uses: 'meaning|define|mean|check', flags: 'i' },
          ],
          hints: [
            'Start with the first word of the amendment: who does it say shall make no law?',
            'Name two freedoms from the text itself, such as speech and religion.',
            'Pick one old word, such as “abridging,” and say you would look up what it meant then.',
          ],
          solution: 'The first words, “Congress shall make no law,” limit Congress, and in 1791 that meant the federal government only. The amendment protects freedom of speech and freedom of religion, among others. A word I would check is “abridging,” because I want to know what it meant in 1791 and not guess from today’s use. Later, the Fourteenth Amendment was read to apply these limits to the states.',
          review: 'Look for a reader who names the subject (Congress), stays with the text’s own words, and shows care about old meanings. Praise the specific word chosen; ask for the missing piece if the limit on Congress is skipped.',
          after: 'That is a close reading: the subject, the freedoms, and a word you refuse to assume.',
        },
      },
      {
        say: 'Next time we practice with dates and numbers. A reader who can handle documents and numbers is hard to fool.',
      },
    ],
    recap: [
      'Ask author, date, audience and purpose before you read: a source is evidence, not an answer.',
      'Read the subject and verb first: “Congress shall make no law” bound Congress in 1791.',
      'Two sources from opposite sides of one debate are stronger evidence than one side twice.',
      'Watch for presentism, cherry-picking, trusting a persuader and confusing a text with later claims.',
    ],
    words: [
      { term: 'primary source', means: 'evidence made at the time by someone who was there or who made the record' },
      { term: 'secondary source', means: 'a later account built from primary sources, such as a textbook' },
      { term: 'sourcing', means: 'asking who made a source, when, for whom and why before using it' },
      { term: 'presentism', means: 'judging or reading the past by today’s meanings and standards' },
      { term: 'ratify', means: 'to approve formally, as the states did with the Constitution' },
      { term: 'close reading', means: 'reading slowly, word by word, for what a text says and no more' },
    ],
    homework: {
      deed: 'Read one clause of the Constitution and answer the four sourcing questions',
      how: '1. Open the Constitution’s text from the National Archives. 2. Choose one short clause or amendment, about two or three lines. 3. Write its subject and its verb. 4. Write author, date, audience and purpose in one line each. 5. Put the clause in your own words, then reread it and cross out anything the text does not say. Save the page.',
      link: 'https://www.archives.gov/founding-docs/constitution-transcript',
    },
  },
  {
    id: 'hist103-6',
    title: 'Timelines, intervals and cause chains',
    minutes: 12,
    goals: [
      'Put events in order and find the years between them',
      'Name the century of a year without slipping',
      'Tell an underlying cause from a trigger',
    ],
    steps: [
      {
        say: 'Dates are a historian’s skeleton. Today you will get quick and careful with them, then use them to test an explanation.',
        board: {
          title: 'HIST 103 · Lesson 6: Timelines and causes',
          lines: [
            'Order: what came first?',
            'Interval: how many years between?',
            'Century: the 1800s are the 19th century',
            'Cause chain: underlying cause, trigger, result',
          ],
        },
      },
      {
        say: 'Order first. If A came before B, A may have helped cause B. If A came after B, A cannot have. It is the quickest test of any story.',
      },
      {
        say: 'Intervals next. Subtract the earlier year from the later one. The Constitution is 1787, the Thirteenth Amendment 1865.',
        board: {
          title: 'Finding an interval',
          lines: [
            'Later year minus earlier year',
            '1865 − 1787 = 78 years',
            'Check by adding back: 1787 + 78 = 1865',
            'Counting both end years gives one too many',
          ],
        },
      },
      {
        say: 'Always add back to check. If 1787 plus your answer does not land on 1865, you slipped. That one habit catches most arithmetic errors.',
      },
      {
        say: 'Centuries trip people up. The first century was years 1 to 100, so the 1800s are the nineteenth century. Take the first two digits and add one.',
        board: {
          title: 'Finding the century',
          lines: [
            '1776 → 17 → add one → the 18th century',
            '1863 → 18 → add one → the 19th century',
            '1950 → 19 → add one → the 20th century',
            'Test: Fort Sumter, 1861, is in the 19th century',
            'Exception: 1900 ends the 19th century',
          ],
        },
      },
      {
        check: {
          ask: 'The Declaration of Independence was signed in 1776. Which century is that?',
          replies: ['The 17th century', 'The 18th century', 'The 19th century'],
          right: 1,
          why: 'Take 17 from 1776 and add one: the 18th century. The 1700s are the eighteenth century, which is why people mix them up.',
        },
      },
      {
        say: 'Now causes. Underlying causes build for years. A trigger is the event that sets things off. A dry forest is the cause; the spark is the trigger.',
      },
      {
        say: 'Here is the chain that led to the Civil War, in order. Notice how long the underlying cause was at work before the trigger came.',
        board: {
          title: 'The road to war, 1850s–1861',
          lines: [
            '1850s: fights over slavery in the western territories',
            '1857: the Dred Scott decision',
            'November 1860: Lincoln elected',
            'December 1860: South Carolina secedes',
            'April 1861: Fort Sumter, the fighting begins',
          ],
        },
      },
      {
        say: 'Lincoln’s election was the trigger for secession. The underlying cause was the dispute over slavery’s future. Mix them up and you write weak history.',
      },
      {
        check: {
          ask: 'Crops fail for three years. Then a tax collector arrives and a riot begins. Which is the trigger?',
          replies: ['The first failed harvest', 'The three years of drought', 'The tax collector’s arrival', 'The size of the crowd'],
          right: 2,
          why: 'The failing crops and hunger were the underlying cause, building for years. The arrival of the tax collector was the spark that set the riot off.',
        },
      },
      {
        lab: {
          title: 'Dara’s pins on the timeline wall',
          at: 2,
          intro: 'Come to the timeline wall. Dara has pinned the cards for the secession crisis. We will measure gaps and test a classmate’s claim.',
          steps: [
            {
              do: 'Read the pinned cards',
              see: 'Four pins in a row: 1857, November 1860, December 1860 and April 1861, plus a loose card from 1787. The loose one belongs far to the left.',
            },
            {
              do: 'Measure the first gap',
              ask: 'How many years from the Dred Scott decision (1857) to Fort Sumter (1861)?',
              replies: ['4 years', '5 years', '3 years'],
              right: 0,
              why: '1861 − 1857 = 4. Check by adding back: 1857 + 4 = 1861.',
            },
            {
              do: 'Test a classmate’s claim',
              ask: 'A classmate says Fort Sumter caused Lincoln’s election. What does the wall show?',
              replies: [
                'Sumter came after the election, so it cannot have caused it',
                'The claim is right because both happened in 1861',
                'The wall cannot tell us anything about order',
              ],
              right: 0,
              why: 'Lincoln was elected in November 1860. Fort Sumter was April 1861. An effect cannot come before its cause.',
            },
            {
              do: 'Name the trigger',
              ask: 'Which card is the best trigger for the war itself?',
              replies: ['Dred Scott, 1857', 'The Constitution, 1787', 'Fort Sumter, April 1861'],
              right: 2,
              why: 'The attack on Fort Sumter began the fighting. Dred Scott and the Constitution are part of the long build-up.',
            },
          ],
          record: 'In your own words: one underlying cause and one trigger of the Civil War.',
          after: 'That is the habit: put the dates on the wall, then see which story survives.',
        },
      },
      {
        say: 'That wall test works on any claim. Put the events in order, measure the gaps, and see which story survives.',
      },
      {
        say: 'Dates also show what people could not know. In 1850 no one knew a war was coming in 1861. Do not write the ending into the beginning.',
      },
      {
        say: 'Three mistakes to watch: counting years inclusively, mixing up centuries, and calling something a cause only because it comes earlier on the page.',
      },
      {
        explain: {
          ask: 'In your own words: how can a date show that one event could not have caused another?',
          look: ['before', 'after', 'cause', 'order', 'effect'],
          model: 'A cause has to come before its effect. If the second event happened first, the first one cannot have caused it. Putting both on a timeline shows the order.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Your turn on paper. Subtract, then add back to check every time.',
      },
      {
        solve: {
          title: 'Seneca Falls to the vote',
          prompt: 'The Seneca Falls Convention on women’s rights was held in 1848. The Nineteenth Amendment, about women’s right to vote, was ratified in 1920. How many years between them?',
          answer: 72,
          unit: 'years',
          hints: ['Later year minus earlier year.', '1920 − 1848. Subtract the 1800s first: 1920 − 1900 = 20, then add 52.'],
          solution: '1920 − 1848 = 72. Check by adding back: 1848 + 72 = 1920.',
          after: 'Seventy-two years of organizing before the amendment. That is a long underlying cause.',
        },
      },
      {
        solve: {
          title: 'Declaration to the Purchase',
          prompt: 'The Declaration of Independence is 1776. The Louisiana Purchase is 1803. How many years after the Declaration was the Purchase?',
          answer: 27,
          unit: 'years',
          hints: ['Later year minus earlier year.', '1803 − 1776. Count up from 1776 to 1800 (24), then three more.'],
          solution: '1803 − 1776 = 27. Check: 1776 + 27 = 1803.',
        },
      },
    ],
    recap: [
      'An effect cannot come before its cause, so put the dates in order first.',
      'Find an interval by subtracting the earlier year, then check by adding back.',
      'For the century, take the first two digits and add one: 1863 is in the 19th century.',
      'The underlying cause builds for years; the trigger is the event that sets it off.',
    ],
    words: [
      { term: 'interval', means: 'the number of years between two events' },
      { term: 'chronology', means: 'events set out in the order they happened' },
      { term: 'underlying cause', means: 'a long-running condition that made an event likely' },
      { term: 'trigger', means: 'the event that sets a crisis off' },
      { term: 'hindsight', means: 'knowing how things turned out, which the people then did not' },
    ],
    homework: {
      deed: 'Build a ten-event timeline and check three intervals',
      how: '1. Pick a topic from this class, such as the road to the Revolution or to the Civil War. 2. On paper or in a document, list ten events with their years in order. 3. Choose three pairs and find the years between them, adding back to check each. 4. Mark one underlying cause and one trigger. Save the page.',
    },
  },
  {
    id: 'hist103-7',
    title: 'Reading numbers: census counts and percentages',
    minutes: 12,
    goals: [
      'Read a census figure and say what it counted and left out',
      'Work out a percentage and a growth factor',
      'Avoid the classic mistakes with numbers',
    ],
    steps: [
      {
        say: 'Numbers look like plain facts, but people decided what to count. Today you will read some the way a careful historian does.',
        board: {
          title: 'HIST 103 · Lesson 7: Reading numbers',
          lines: [
            'What was counted? Who counted? Who was left out?',
            'Percent = part ÷ whole × 100',
            'Growth factor = later ÷ earlier',
            'Round only at the end',
          ],
        },
      },
      {
        say: 'The census is the best-known source of numbers about Americans. The Constitution orders a count every ten years, and the first was in 1790.',
      },
      {
        say: 'Here are two snapshots, with rounded figures from the Census Bureau. We will work on them in a moment.',
        board: {
          title: 'Two census snapshots (rounded)',
          lines: [
            '1790: about 3.9 million people',
            '1790 enslaved: about 0.7 million',
            '1860: about 31.4 million people',
            '1860 enslaved: about 3.95 million',
          ],
        },
      },
      {
        say: 'Worked case. In 1860 about 3.95 million of 31.4 million people were enslaved. Part over whole: 3.95 ÷ 31.4 is about 0.126, or 12.6 percent.',
      },
      {
        say: 'The national share hides the map. In South Carolina and Mississippi, enslaved people were more than half the population in 1860.',
      },
      {
        check: {
          ask: 'In a county of 8,000 people, 2,000 are enslaved. What share is that?',
          replies: ['2.5 percent', '40 percent', '25 percent', '4 percent'],
          right: 2,
          why: 'Part over whole: 2,000 ÷ 8,000 = 0.25, which is 25 percent. A quarter, not a fortieth.',
        },
      },
      {
        say: 'Growth works by division. Divide the later figure by the earlier one to see how many times larger it grew.',
        board: {
          title: 'Growth and change',
          lines: [
            'Growth factor = later ÷ earlier',
            'Percent change = (later − earlier) ÷ earlier × 100',
            'Example: 100 to 150 is a 50 percent rise',
            'And 150 is 1.5 times 100',
          ],
        },
      },
      {
        say: 'Mind the difference between a percent and a percentage point. A share that goes from 10 to 15 percent rose 5 points, but it rose 50 percent.',
      },
      {
        say: 'Now ask what the count left out. The way a count is made decides who is in it.',
        board: {
          title: 'What a count can leave out',
          lines: [
            'Constitution: “Indians not taxed” left out of House counts',
            'Enslaved people: three-fifths for seats and taxes',
            'Women and most Black men: counted, but could not vote',
            'Many people missed, or recorded wrongly by the counter',
          ],
        },
      },
      {
        say: 'Errors creep in too. People avoided marshals, were missed, or were written down with an age or race the counter guessed. A count is not a mirror.',
      },
      {
        say: 'So the habit is simple: find the source of any statistic, find its year, and ask what its counters were trying to measure.',
      },
      {
        say: 'One sanity check: a share cannot top 100 percent, and a count cannot go negative. If yours does, you probably flipped the division.',
      },
      {
        check: {
          ask: 'A county’s Black population went from 10 to 15 percent of residents. Which statement is correct?',
          replies: [
            'It rose 15 percent',
            'It rose 5 percent',
            'It rose 150 percent',
            'It rose 5 percentage points, a 50 percent rise in its share',
          ],
          right: 3,
          why: '15 − 10 = 5 points. Compared to the starting 10, that is 5 ÷ 10 = 50 percent. Say which one you mean.',
        },
      },
      {
        say: 'Your turn, on paper. Use the rounded figures from the board.',
      },
      {
        solve: {
          title: 'The enslaved share in 1860',
          prompt: 'Rounded census figures: about 31.4 million Americans in 1860, of whom about 3.95 million were enslaved. What percent were enslaved? Round to one decimal.',
          answer: 12.6,
          tolerance: 0.2,
          unit: 'percent',
          hints: ['Part over whole: 3.95 ÷ 31.4.', 'Multiply the result by 100 to turn it into a percent.'],
          solution: '3.95 ÷ 31.4 ≈ 0.1258. Times 100 is about 12.6 percent.',
          after: 'About one in eight nationwide, yet more than half in some states. A figure and its map can tell different stories.',
        },
      },
      {
        solve: {
          title: 'How much larger the country grew',
          prompt: 'The population was about 3.9 million in 1790 and about 31.4 million in 1860. How many times larger was it in 1860? Round to a whole number.',
          answer: 8,
          accept: ['8.0', '8.05'],
          unit: 'times',
          hints: ['Divide later by earlier: 31.4 ÷ 3.9.', 'It is a little over 8. Round to the nearest whole number.'],
          solution: '31.4 ÷ 3.9 ≈ 8.05, so about eight times larger in 70 years.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you will ask of any number you meet in history.',
          example: 'What was counted? Who counted it, and who was left out? What year is it from, and what changed since?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Ask what a number counted, who counted it and who was left out before you use it.',
      'Percent is part over whole times 100; the growth factor is later over earlier.',
      'A change in a share is not the same as a change in percentage points: say which.',
      'A national figure can hide big differences between places, so look for the map.',
    ],
    words: [
      { term: 'census', means: 'an official count of a population, taken every ten years in the U.S.' },
      { term: 'percentage point', means: 'the difference between two percentages, such as 10 to 15 percent' },
      { term: 'growth factor', means: 'the later number divided by the earlier one' },
      { term: 'undercount', means: 'when a count misses people who should have been in it' },
    ],
    homework: {
      deed: 'Look up a census figure for your state and work out its growth',
      how: '1. Find your state’s population in two census years, such as 1900 and 2020, from the Census Bureau’s website or a library reference. 2. Write both figures and their years. 3. Find the growth factor and the percent change, checking that each answer is sensible. 4. Write one sentence on what a count like this might leave out. Save the page.',
      link: 'https://www.census.gov/programs-surveys/decennial-census.html',
    },
  },
  {
    id: 'hist103-8',
    title: 'Two accounts of one event: bias and spin',
    minutes: 12,
    goals: [
      'Compare two accounts for what each shows and leaves out',
      'Spot spin, hindsight and one-sided evidence',
      'Write a fair comparison that admits what is unknown',
    ],
    steps: [
      {
        say: 'Every account of an event is made by someone with a place to stand. Today you will read two accounts of one night against each other.',
        board: {
          title: 'HIST 103 · Lesson 8: Two accounts',
          lines: [
            'Ask what each account includes',
            'Ask what each leaves out',
            'Ask who it was made for',
            'Then say what both agree on',
          ],
        },
      },
      {
        say: 'The night is March 5, 1770, in Boston. A crowd faced British soldiers on King Street. The soldiers fired, and five colonists died.',
      },
      {
        say: 'Within weeks, Paul Revere published an engraving of the scene, copied from a drawing by Henry Pelham. It was called “The Bloody Massacre.”',
        board: {
          title: 'Account 1: the engraving',
          lines: [
            'Soldiers fire in a neat line at an unarmed crowd',
            'An officer stands with his sword raised',
            'Title: “The Bloody Massacre”',
            'Printed to be hung up and passed around',
          ],
        },
      },
      {
        say: 'That print was made to persuade. It sells an innocent crowd and murderous soldiers. Witnesses later spoke of snowballs, sticks and insults too.',
      },
      {
        say: 'The second account is the trial. Captain Thomas Preston and eight soldiers were put on trial, and a Boston jury heard the evidence.',
        board: {
          title: 'Account 2: the trial',
          lines: [
            'Their lawyer was John Adams, a committed Patriot',
            'A local jury heard witnesses on both sides',
            'Preston and six soldiers were found not guilty',
            'Two soldiers were convicted of manslaughter',
          ],
        },
      },
      {
        say: 'Adams took the case because anyone on trial deserves a defense. The jury was made of local men, and still most of the soldiers went free.',
      },
      {
        say: 'The verdict is evidence too. It shows that Bostonians could weigh the facts and not only the anger of the moment.',
      },
      {
        check: {
          ask: 'Why might the engraving be a poor guide to exactly what happened that night?',
          replies: [
            'It was made to win sympathy, so it shapes the scene',
            'Engravings cannot show people',
            'It was made a century later',
            'It was made by a British officer',
          ],
          right: 0,
          why: 'It appeared within weeks and had a cause to serve. A persuasive image can still be real evidence, but of how the event was sold, not only of what happened.',
        },
      },
      {
        lab: {
          title: 'Dara’s two cards',
          at: 0,
          intro: 'Come to the demonstration table. Dara has laid the engraving beside a page of trial testimony. We will read them against each other.',
          steps: [
            {
              do: 'Study card A: the engraving',
              see: 'Neat red coats in a line, an officer with a raised sword, a calm crowd falling. The title already tells you whose side it takes.',
            },
            {
              do: 'Study card B: the trial record',
              see: 'Witnesses disagree about who threw what and who gave the order. The twelve-man jury acquitted most of the soldiers.',
            },
            {
              do: 'Question card A',
              ask: 'Which question would help you most with card A?',
              replies: [
                'Who made it, and what did he want?',
                'How many soldiers are drawn?',
                'What color is the ink?',
              ],
              right: 0,
              why: 'The first sourcing questions are author and purpose. A print made for a cause is persuasion first and a record second.',
            },
            {
              do: 'Find the overlap',
              ask: 'Which fact do both cards support?',
              replies: [
                'The crowd was perfectly peaceful',
                'Soldiers fired and colonists died',
                'All the soldiers were found guilty',
              ],
              right: 1,
              why: 'Both agree that shots were fired and five colonists died. The disagreement is over who was to blame, and that is where the cards differ.',
            },
          ],
          record: 'In your own words: what does each card show that the other cannot?',
          after: 'Good. Where two accounts agree, you can build. Where they differ, you have a question.',
        },
      },
      {
        say: 'A pair of accounts that disagree is not a failure. It is your evidence. Say what each shows, then what both agree on: a crowd, shots, five dead.',
      },
      {
        say: 'The same problem runs through Reconstruction. For decades many textbooks followed the Dunning School, which blamed freed people and Northern allies.',
      },
      {
        say: 'W. E. B. Du Bois answered in 1935 in Black Reconstruction in America, using records of Black voters and lawmakers that earlier books had skipped.',
        board: {
          title: 'Spin, hindsight and one side',
          lines: [
            'Spin: framing true facts to win agreement',
            'Hindsight: judging with knowledge they lacked',
            'One side: only one party’s papers survive',
            'Fix: find a source from the other side',
          ],
        },
      },
      {
        check: {
          ask: 'Nearly every surviving record of a farm is the landowner’s own papers. What is the risk?',
          replies: [
            'The records will be too long',
            'You will only see the owner’s side, and workers’ views will be missing',
            'Landowners never wrote anything down',
            'The dates will be wrong',
          ],
          right: 1,
          why: 'Whoever kept the papers shapes the record. Look for the other side in letters, court cases or later interviews.',
        },
      },
      {
        say: 'A fair comparison has three parts: what each account shows, where they differ, and what you cannot tell yet. Admitting a gap is good history.',
      },
      {
        note: {
          prompt: 'Write about one event you were in where two people would tell the story differently.',
          example: 'A game last season: the coach remembers my mistake, I remember the referee’s call, and the video shows both.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Compare two accounts',
          kind: 'write',
          prompt: 'In four to six sentences, compare the Revere engraving and the soldiers’ trial as sources about March 5, 1770: what each shows, why they differ, and one thing both agree on.',
          starter: 'The two sources are different.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Names the engraving or Revere', uses: 'engraving|print|revere', flags: 'i' },
            { name: 'Names the trial, court or Adams', uses: 'trial|adams|court|jury', flags: 'i' },
            { name: 'Says why they differ (purpose, audience, persuade)', uses: 'persuad|purpose|audience|sympath|cause', flags: 'i' },
            { name: 'Says what both agree on', uses: 'agree|both|same', flags: 'i' },
          ],
          hints: [
            'Start with the engraving: what it shows and who made it for what purpose.',
            'Then the trial: a jury and a defense lawyer, hearing witnesses on both sides.',
            'Finish with the overlap: both agree soldiers fired and colonists died.',
          ],
          solution: 'The engraving shows soldiers firing at a calm crowd, and it was made to win sympathy for the colonists. The trial shows witnesses who disagreed, a defense by John Adams, and a jury that freed most of the soldiers. They differ because the print had a purpose and the court had to weigh evidence from both sides. Both agree that soldiers fired and five colonists died. Neither one alone tells us exactly who gave the order.',
          review: 'Look for a comparison that gives each source its own job (persuasion, judgment), says why they differ, and names one shared fact. Praise any honest admission of what is unknown.',
          after: 'That is a fair comparison: each source gets its due and neither gets to speak for the whole night.',
        },
      },
      {
        say: 'Next unit, you leave the classroom and see how people do this for a living: archives, museums, newsrooms and records offices.',
      },
    ],
    recap: [
      'Read two accounts against each other: what each shows, leaves out and was made for.',
      'A persuasive source is still evidence, of how the event was sold, not only of what happened.',
      'Spin, hindsight and one-sided records are the traps: look for a source from the other side.',
      'A fair comparison names what both agree on and admits what you cannot yet tell.',
    ],
    words: [
      { term: 'propaganda', means: 'material made to win people to a cause, often by slanting the facts' },
      { term: 'corroborate', means: 'to back up a claim with a second, independent source' },
      { term: 'bias', means: 'a lean toward one side that shapes what a source includes' },
      { term: 'testimony', means: 'what a witness says under oath in court' },
      { term: 'Dunning School', means: 'an early-1900s view of Reconstruction that blamed freed people; later historians rejected it' },
    ],
    homework: {
      deed: 'Compare two accounts of one event and write a four-sentence verdict',
      how: '1. Pick one recent event reported by two different outlets, or one event in this course covered by two sources. 2. For each account, write who made it, what it includes and what it leaves out. 3. Write one sentence on what both agree on. 4. Write a four-sentence verdict: what each shows, why they differ, and what you cannot tell yet. Save the page.',
      link: 'https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/',
    },
  },
  {
    id: 'hist103-9',
    title: 'The archivist: finding and citing a document',
    minutes: 12,
    goals: [
      'Follow a finding aid from collection to box to folder',
      'Handle and request archival material the way staff expect',
      'Write a citation and a short reply to a reader',
    ],
    steps: [
      {
        say: 'Unit three is the working world. Today you are a reading-room archivist, and a reader named Mr. Ortiz has just written to you.',
        board: {
          title: 'HIST 103 · Lesson 9: The archivist',
          lines: [
            'The case: Mr. Ortiz thinks his great-great-grandfather',
            'served in the Union army in the Civil War',
            'He asks: what is there, and how do I see it?',
            'Your tools: catalog, finding aid, citation',
          ],
        },
      },
      {
        say: 'Archives keep records that cannot be replaced: letters, ledgers, photographs, government files. The National Archives holds federal ones.',
      },
      {
        say: 'You start with a catalog, not a shelf. The National Archives Catalog and the Library of Congress both let anyone search from home before visiting.',
      },
      {
        say: 'Records are not shelved by topic. They stay together the way the office that made them kept them. This is called respecting provenance.',
        board: {
          title: 'How an archive is arranged',
          lines: [
            'Repository: the archive itself',
            'Collection or record group: one creator’s papers',
            'Series: a kind of record inside it, such as letters',
            'Box, then folder, then the single item',
          ],
        },
      },
      {
        say: 'A finding aid is the map of a collection. It lists the series, the boxes and often the folders, so you know exactly where to look.',
      },
      {
        say: 'Never go to the shelf first. Search the catalog, read the finding aid, then ask staff to pull the box. It saves hours and spares fragile papers.',
      },
      {
        check: {
          ask: 'A collection holds letters, photographs and account books. Where would a finding aid most likely list them?',
          replies: [
            'As separate series inside the collection',
            'Mixed together in one long list',
            'Only by the date they were donated',
          ],
          right: 0,
          why: 'Finding aids group a creator’s papers by kind into series, then box and folder, mirroring how the papers were kept. That is provenance at work.',
        },
      },
      {
        say: 'For Mr. Ortiz, the likely records are Union army service records and pension files. Pension files often hold letters, affidavits and family details.',
      },
      {
        lab: {
          title: 'Dara’s practice finding aid',
          at: 0,
          intro: 'Come to the demonstration table. Dara has a practice finding aid for a made-up collection. We will find a folder and learn how to cite it.',
          steps: [
            {
              do: 'Open the finding aid',
              see: 'Smith Family Papers, 1840–1920. Series 1: Letters. Series 2: Photographs. Series 3: Account books. Letters are in boxes 1 to 3.',
            },
            {
              do: 'Find the right series',
              ask: 'Mr. Ortiz wants Civil War letters. Which series do you open?',
              replies: ['Series 2, Photographs', 'Series 1, Letters', 'Series 3, Account books'],
              right: 1,
              why: 'Letters are in Series 1. Always read the series list first, before pulling any box.',
            },
            {
              do: 'Read the folder list',
              see: 'Box 2, folder 5: letters, 1861–1865. Box 2, folder 6: letters, 1866–1870. The finding aid does not list single letters.',
            },
            {
              do: 'Handle the folder',
              ask: 'How do you handle the papers in box 2, folder 5?',
              replies: [
                'Shuffle them by date to be helpful',
                'Leave them in the order you found them, use a pencil to take notes',
                'Take one home to scan',
              ],
              right: 1,
              why: 'Original order is evidence. Staff provide pencils because ink can stain the papers, and nothing leaves the reading room.',
            },
            {
              do: 'Write the citation',
              ask: 'Which parts let the next researcher find the same letter?',
              replies: [
                'The color of the box and your visit date',
                'Letter writer, date, collection name, box, folder and repository',
                'Only the writer’s name',
              ],
              right: 1,
              why: 'A citation is directions. It must name the item, the collection, the box and folder, and the place that holds it.',
            },
          ],
          record: 'In your own words: why does an archivist keep papers in their original order?',
          after: 'Good. That is the daily work: find with the finding aid, handle with care, cite so others can follow.',
        },
      },
      {
        say: 'A standard note in Chicago style looks like this. Notice that it works like a set of directions back to the box.',
        board: {
          title: 'A citation as directions',
          lines: [
            'Mary Smith to John Smith, May 3, 1863,',
            'box 2, folder 5, Smith Family Papers,',
            'State Historical Society.',
            'Item, then place in the collection, then repository',
          ],
        },
      },
      {
        say: 'Rules of the room are for the papers. Pencil only, clean dry hands, no food or drink, one folder at a time. Staff will tell you if gloves are needed.',
      },
      {
        say: 'Honest work means saying what you did not find. Some records are restricted for privacy, some were lost, and some were never kept.',
        board: {
          title: 'The ethics of the reading room',
          lines: [
            'Never mark, remove or reorder an item',
            'Say plainly what you could not find',
            'Respect access limits and copyright',
            'Protect the privacy of living people',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot find any file for Mr. Ortiz’s ancestor under the spelling he gave. What do you tell him?',
          replies: [
            'That the ancestor never existed',
            'That nothing exists, so he should stop',
            'Which spellings and records you tried, and which variants to try next',
            'That you found a file, to keep him happy',
          ],
          right: 2,
          why: 'A search with no result is a finding. Report exactly what you searched and suggest spelling variants or other record sets. Never invent a match.',
        },
      },
      {
        say: 'Now your handoff, the part an employer reads: a short, clear reply to Mr. Ortiz that says what exists, where, how to cite it and what to do next.',
      },
      {
        explain: {
          ask: 'In your own words: how does a finding aid help a researcher find one letter in a huge archive?',
          look: ['series', 'box', 'folder', 'collection', 'order'],
          model: 'A finding aid lists a collection by series, then box and folder, so a researcher can go straight to the right place. It reflects how the papers were kept, which also keeps their original order.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Reply to Mr. Ortiz',
          kind: 'write',
          prompt: 'Write a reply of three to six sentences: say the letters are in the Smith Family Papers, name the box and folder from the practice finding aid, say how to cite them, and offer to arrange copies.',
          starter: 'Dear Mr. Ortiz, we have some papers.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names the box', uses: 'box', flags: 'i' },
            { name: 'Names the folder', uses: 'folder', flags: 'i' },
            { name: 'Says how to cite them', uses: 'cite|citation', flags: 'i' },
            { name: 'Offers copies or scans', uses: 'copy|copies|scan', flags: 'i' },
          ],
          hints: [
            'Start with what you found: the Smith Family Papers, letters from 1861–1865.',
            'Give the exact place: box 2, folder 5, so he can ask for it by number.',
            'Say how to cite it, and offer to arrange copies of what he wants.',
          ],
          solution: 'Dear Mr. Ortiz, thank you for your question. We hold letters from 1861 to 1865 in the Smith Family Papers, in box 2, folder 5. Please cite them with the writer, the date, the box and folder, the collection name and our repository so others can find them. We can arrange copies of any item you choose, and I can show you how to search for other spellings of your ancestor’s name. Please tell me which dates you would like.',
          review: 'Look for a reply an employer would send: it says what exists, gives the exact place, tells the reader how to cite, and offers a next step. Praise a clear tone; ask for the missing box or folder if absent.',
          after: 'That is a reply a reader can act on. They know where it is, how to cite it and what to do next.',
        },
      },
      {
        say: 'Next you will write for a different reader: a museum visitor with thirty seconds.',
      },
    ],
    recap: [
      'Archives are arranged by creator: repository, collection, series, box, folder, item.',
      'A finding aid is the map; read it before you request a box, and keep papers in order.',
      'A citation is directions: item, date, collection, box, folder and repository.',
      'Tell the reader plainly what you found, what you did not, and what to try next.',
    ],
    words: [
      { term: 'archive', means: 'a place that keeps records and papers of lasting value' },
      { term: 'finding aid', means: 'a guide that lists a collection by series, box and folder' },
      { term: 'provenance', means: 'who made and kept records, which decides how they are arranged' },
      { term: 'series', means: 'a group of one kind of record inside a collection' },
      { term: 'citation', means: 'directions that let another person find the same source' },
    ],
    homework: {
      deed: 'Find one document in an online archive and cite it so a stranger could find it',
      how: '1. Open the National Archives Catalog or the Library of Congress site. 2. Search a topic from this class, such as a Civil War letter or a New Deal poster. 3. Open one item and note who made it, the date and the collection. 4. Write a citation in the form on the board, plus the web address. 5. Write two sentences on what the item shows. Save the page.',
      link: 'https://catalog.archives.gov/',
    },
  },
  {
    id: 'hist103-10',
    title: 'The museum educator: writing an exhibit label',
    minutes: 12,
    goals: [
      'Build an exhibit label from object, date, meaning and a human detail',
      'Write for a visitor who gives it thirty seconds',
      'Handle accuracy, access and respect in a public display',
    ],
    steps: [
      {
        say: 'Today you work for a museum. The curator has handed you a World War II ration book and asked for a label of about seventy words.',
        board: {
          title: 'HIST 103 · Lesson 10: The museum educator',
          lines: [
            'The case: a World War II ration book, 1942',
            'The ask: a label of about 70 words',
            'The reader: a visitor with thirty seconds',
            'The handoff: label, sources and one question',
          ],
        },
      },
      {
        say: 'A museum label is the shortest history writing there is. A visitor reads it standing up, looking at the object, so it must earn every word.',
      },
      {
        say: 'Good labels follow a simple order: what it is, why it mattered, and one human detail. A title helps people decide in a glance whether to read on.',
        board: {
          title: 'The anatomy of a label',
          lines: [
            'Title: a short hook, not just the object’s name',
            'What it is: object, material, date',
            'Why it matters: one clear idea',
            'A human detail: who used it, or how it felt',
          ],
        },
      },
      {
        say: 'Our object: War Ration Book One, a booklet of stamps issued in 1942 by the Office of Price Administration. Local schools helped hand them out.',
        board: {
          title: 'The object: War Ration Book One',
          lines: [
            'Issued 1942 by the Office of Price Administration',
            'Stamps for scarce goods, handed out through schools',
            'Sugar first, from May 1942; coffee, meat, shoes later',
            'Needed stamps and money together',
          ],
        },
      },
      {
        say: 'Sugar was the first food rationed, from May 1942. Later came coffee, meat, butter, shoes and gasoline. Families needed stamps and money to buy.',
      },
      {
        say: 'Rationing ran on stamps and trust. Most families took it seriously, though a black market existed too. Do not claim more than you can source.',
      },
      {
        say: 'Cut anything that is not about the object. A visitor can find the whole war in a book; your label has one booklet and thirty seconds.',
      },
      {
        say: 'Read your draft aloud. If you run out of breath in a sentence, it is too long for a label. Split it or cut it.',
      },
      {
        check: {
          ask: 'Which sentence is the better opening for the label?',
          replies: [
            'This booklet is an example of a government document used for control.',
            'In 1942, sugar became the first food Americans needed stamps to buy.',
            'Rationing was a thing that happened during the war years generally.',
          ],
          right: 1,
          why: 'It names a date, a concrete item and a fact a visitor can picture. The other two are vague, abstract or hedged so much that they say nothing.',
        },
      },
      {
        lab: {
          title: 'Placing the ration book in time',
          at: 2,
          intro: 'Come to the timeline wall. Before you write, we place the object in time and decide which facts are safe to print.',
          steps: [
            {
              do: 'Pin the ration book',
              see: 'The card goes at 1942, a few months after the attack on Pearl Harbor in December 1941. The U.S. is now fully in the war.',
            },
            {
              do: 'Pin the start of sugar rationing',
              see: 'May 1942. Dara pins it just right of the book, since the first stamps were for sugar.',
            },
            {
              do: 'Choose a safe fact',
              ask: 'Which fact can go on the label with confidence?',
              replies: [
                'Everyone followed the rules perfectly',
                'Sugar was the first food rationed, in 1942',
                'Rationing was invented in America',
              ],
              right: 1,
              why: 'It is dated and documented. The other two are claims about everyone or about firsts that you cannot support.',
            },
            {
              do: 'Pin the end of the war',
              see: 'September 1945, when Japan formally surrendered. Many wartime limits ended soon after, though sugar rationing lasted until 1947.',
            },
            {
              do: 'Pick the closing line',
              ask: 'Which closing line gives a human detail?',
              replies: [
                'Rationing was complicated.',
                'Families kept the stamps in a kitchen drawer and counted every one.',
                'The war ended in 1945.',
              ],
              right: 1,
              why: 'A detail a visitor can picture connects the object to a home. The other two are facts with no person in them.',
            },
          ],
          record: 'In your own words: which fact on the wall would you cut from a seventy-word label, and why?',
          after: 'Good. Choosing what to leave out is half of label writing.',
        },
      },
      {
        say: 'Standards matter in a public space. Use large, high-contrast type and plain words, and describe images in text for visitors who cannot see them.',
        board: {
          title: 'Standards for a label',
          lines: [
            'About 50 to 100 words',
            'Plain words, active verbs, short sentences',
            'Large, high-contrast type for all readers',
            'A credit line for who lent or gave the object',
          ],
        },
      },
      {
        say: 'Ethics matter too. Whose story is it? A federal law, NAGPRA, requires certain museums to return human remains and sacred items to Native tribes.',
      },
      {
        check: {
          ask: 'A donor tells you her grandmother “never broke a rule.” Can the label say that?',
          replies: [
            'Yes, it is a charming detail',
            'Only as her memory, credited to the donor, not as a fact',
            'Yes, because donors cannot be wrong',
            'No, labels never mention people',
          ],
          right: 1,
          why: 'Family stories are valuable but unchecked. Credit them as memory, or leave them out. A label states as fact only what you have evidence for.',
        },
      },
      {
        say: 'Your handoff is a note to the curator: the label, your two sources and any claim you were unsure of. Flagging doubt is not weakness. It is the job.',
      },
      {
        note: {
          prompt: 'Name one object at home and write its label title and its human detail.',
          example: 'Title: Grandpa’s Lunch Pail. Detail: He carried it to the mill every day for thirty years.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the ration book label',
          kind: 'write',
          prompt: 'Write the label in 50 to 90 words and four to seven sentences. Name the year, at least one rationed item, the war, and one human detail.',
          starter: 'A ration book.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 90 words', words: [50, 90] },
            { name: 'Names the year 1942', uses: '1942' },
            { name: 'Names a rationed item (sugar, coffee, meat, shoes, gasoline)', uses: 'sugar|coffee|meat|butter|shoes|gasoline', flags: 'i' },
            { name: 'Mentions the war', uses: '\\bwar\\b', flags: 'i' },
            { name: 'Gives a human detail (family, kitchen, mother, drawer, stamps)', uses: 'famil|kitchen|mother|father|child|drawer|neighbor', flags: 'i' },
          ],
          hints: [
            'Open with a concrete fact: 1942, sugar, stamps. Skip “this is a document.”',
            'Say why it mattered: the country was at war and supplies went to the troops.',
            'End with a person: a family counting stamps in the kitchen, for example.',
          ],
          solution: 'Sugar on a Stamp. In 1942, Americans received small booklets like this one so the government could share scarce goods fairly during the war. Sugar was the first food rationed, followed by coffee, meat and shoes. Each purchase took money and a stamp. Families kept their booklets safe in kitchen drawers and counted every stamp to make the month last. Rationing asked ordinary people to take part in the war effort every day.',
          review: 'Look for a label a visitor could read in thirty seconds: a concrete opening, a clear reason it mattered, only facts that could be sourced, and one human detail. Praise cuts; ask for the missing year or detail if absent.',
          after: 'That label would stop a visitor. It has a date, a reason and a person in it.',
        },
      },
      {
        say: 'Next you will test someone else’s claim, the way a fact-checker does before a story runs.',
      },
    ],
    recap: [
      'A label moves from what it is, to why it mattered, to one human detail, in about 50 to 100 words.',
      'Open with a concrete fact, such as a date and an item, and cut everything a visitor can do without.',
      'State as fact only what you can source; credit family stories as memory, and flag doubts to the curator.',
      'Public display has standards: plain words, large type and respect for the communities an object belongs to.',
    ],
    words: [
      { term: 'curator', means: 'the museum professional who chooses and researches what goes on display' },
      { term: 'label', means: 'the short text beside an object that tells a visitor what it is and why it matters' },
      { term: 'rationing', means: 'limiting how much of a scarce thing each person may buy' },
      { term: 'credit line', means: 'a line naming who gave or lent an object' },
      { term: 'NAGPRA', means: 'the 1990 federal law on returning certain remains and sacred items to Native peoples' },
    ],
    homework: {
      deed: 'Write a 70-word label for one object in your home and show it to someone',
      how: '1. Choose an object with a story, such as a tool, a photo, a cookbook or a medal. 2. Write its title, what it is, its approximate date and where it came from. 3. Write a label of about 70 words: what it is, why it matters, one human detail. 4. Ask whoever owns the story if it is right, and fix anything that is. 5. Read it to one person and watch whether they lose interest. Save the label.',
    },
  },
  {
    id: 'hist103-11',
    title: 'The fact-checker: testing a historical claim',
    minutes: 12,
    goals: [
      'Break a viral claim into parts that can each be checked',
      'Trace each part to a primary source and its date',
      'Write a fair verdict with sources for an editor',
    ],
    steps: [
      {
        say: 'Today you are a fact-checker for a news site. An editor has forwarded you a post and wants to know by lunchtime whether it can run.',
        board: {
          title: 'HIST 103 · Lesson 11: The fact-checker',
          lines: [
            'The post: “Thomas Jefferson wrote the Constitution,',
            'and it says ‘separation of church and state.’”',
            'The ask: is it true, and what can we say?',
            'Your tools: Founders Online, the text, a date',
          ],
        },
      },
      {
        say: 'A viral claim is usually several claims bundled together. The first job is to pull them apart so each can be checked on its own.',
      },
      {
        say: 'Here there are two: Jefferson wrote the Constitution, and the Constitution contains the phrase “separation of church and state.”',
        board: {
          title: 'The checking routine',
          lines: [
            '1. Split the claim into parts',
            '2. Find where each part started',
            '3. Check it against a primary source',
            '4. Rate it and write what you can say',
          ],
        },
      },
      {
        say: 'Claim one. Who was where in 1787? The convention met in Philadelphia, but Jefferson was in Paris as the American minister to France.',
      },
      {
        say: 'He read the draft later and wrote letters about it. That makes him a critic and later supporter, not an author. Context is part of the check.',
      },
      {
        check: {
          ask: 'Jefferson was in France during the Convention. What does that do to the claim that he wrote the Constitution?',
          replies: [
            'It shows the claim is wrong: he was not at the Convention',
            'It does nothing, because he could write by mail',
            'It proves he wrote the Declaration instead',
            'It makes the claim true',
          ],
          right: 0,
          why: 'The delegates wrote it in Philadelphia, and he was abroad. He influenced debate by letter, but he was not an author of the text. A location is evidence.',
        },
      },
      {
        say: 'Claim two: read the text. Searching for “church” finds nothing; the nearest thing is Article VI’s ban on religious tests for office.',
      },
      {
        say: 'Always check a date as well as a name. A quotation can be real and still be misused if it was said before or after the events it is tied to.',
      },
      {
        say: 'The phrase comes from a letter Jefferson wrote in 1802 to the Danbury Baptists, describing a “wall of separation” between church and state.',
      },
      {
        lab: {
          title: 'Dara’s claim cards',
          at: 0,
          intro: 'Come to the demonstration table. Dara has a card for each part of the post. We will check them one at a time and give each a rating.',
          steps: [
            {
              do: 'Read the first card',
              see: '“Jefferson wrote the Constitution.” The card is stamped: Philadelphia, summer 1787. A note beside it says Jefferson was in Paris.',
            },
            {
              do: 'Rate the first claim',
              ask: 'Which rating fits “Jefferson wrote the Constitution”?',
              replies: ['Accurate', 'False: he was in France and not an author', 'Unprovable'],
              right: 1,
              why: 'The text was written in Philadelphia by delegates, and he was in Paris. The rating is false, with a short reason.',
            },
            {
              do: 'Search the text for the phrase',
              see: 'You search the Constitution for “separation of church and state.” There is no match anywhere in the text or its amendments.',
            },
            {
              do: 'Find the phrase’s source',
              ask: 'Where does the phrase appear?',
              replies: [
                'Article I',
                'The Fourteenth Amendment',
                'Jefferson’s 1802 letter to the Danbury Baptists',
              ],
              right: 2,
              why: 'It comes from the letter, not the Constitution. People later used it to describe how they read the First Amendment’s religion clauses.',
            },
            {
              do: 'Rate the second claim',
              ask: 'Which rating is fairest for “The Constitution says ‘separation of church and state’”?',
              replies: [
                'Accurate',
                'False as worded: the phrase is not in the text, but it comes from Jefferson’s 1802 letter',
                'True because everyone knows it',
              ],
              right: 1,
              why: 'The words are not in the Constitution. A fair rating says so and also explains where the phrase did come from.',
            },
          ],
          record: 'In your own words: why is it fairer to give the origin of the phrase than only to call the post false?',
          after: 'Good. A rating with a reason teaches the reader something. A bare “false” does not.',
        },
      },
      {
        say: 'Ratings are tools, not scores. A simple scale works: accurate, misleading, false, or unproven. Choose the one the evidence supports, and say why.',
        board: {
          title: 'A simple rating scale',
          lines: [
            'Accurate: the sources support it',
            'Misleading: the words are true, the picture is not',
            'False: the sources contradict it',
            'Unproven: no good source either way',
          ],
        },
      },
      {
        say: 'The ethics: quote people fairly, never invent or trim a quotation to fit, say plainly when sources are thin, and correct your own mistakes in public.',
        board: {
          title: 'The fact-checker’s rules',
          lines: [
            'Quote in full; never trim to change the meaning',
            'Name your sources so a reader can check you',
            'Say when evidence is thin',
            'Correct your own mistakes in the open',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot find any source for a famous quotation. What should your note say?',
          replies: [
            'It is false, because I could not find it',
            'It is true, because so many people repeat it',
            'I could not find a source before a later date, so it is unproven',
            'Nobody could ever have said it',
          ],
          right: 2,
          why: 'No source is not the same as false. Say what you searched for and the earliest source you did find, and rate it unproven unless evidence points the other way.',
        },
      },
      {
        say: 'Your handoff is a note to the editor: the verdict, the two or three best sources by name, and what the site can safely say in one sentence.',
      },
      {
        note: {
          prompt: 'Write the four steps of the checking routine and a quote or claim you have seen that you would check.',
          example: 'Split, find the origin, check a primary source, rate. A claim I would check: a famous line credited to Lincoln that I saw on a poster.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the verdict note',
          kind: 'write',
          prompt: 'Write a note to the editor of three to five sentences: rate both claims, say where Jefferson was in 1787, and say where the phrase actually comes from.',
          starter: 'The post is wrong.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says where Jefferson was (France or Paris)', uses: 'france|paris', flags: 'i' },
            { name: 'Gives the phrase’s source (1802 or Danbury)', uses: '1802|danbury', flags: 'i' },
            { name: 'Gives a rating (false, not, misleading)', uses: 'false|misleading|inaccurate|not in', flags: 'i' },
            { name: 'Mentions the Constitution', uses: 'constitution', flags: 'i' },
          ],
          hints: [
            'Give the rating first: the post makes two claims and both fail as worded.',
            'Back claim one with a place: where was Jefferson in 1787?',
            'Back claim two with a source: the phrase is from an 1802 letter, not the text.',
          ],
          solution: 'The post makes two claims, and both are false as worded. Jefferson did not write the Constitution; he was in France as minister in 1787 while delegates met in Philadelphia. The phrase “separation of church and state” does not appear in the Constitution. It comes from his 1802 letter to the Danbury Baptists. We can safely say Jefferson influenced the debate, but we should not say he wrote the text.',
          review: 'Look for a note an editor can act on: a rating for each claim, a date or place as evidence, and a safe sentence the site could print. Praise precision; ask for the missing source if absent.',
          after: 'That note is ready to hand over. The editor knows what to cut, what to keep and why.',
        },
      },
      {
        say: 'Next you will look into someone’s past in the census, the way a records researcher does for a client.',
      },
    ],
    recap: [
      'Split a viral claim into parts and check each part separately.',
      'Trace each part to where it started and test it against a primary source and its date.',
      'Rate with a reason: accurate, misleading, false or unproven; no source is not the same as false.',
      'Quote fairly, correct your own errors, and hand the editor a sentence the site can safely print.',
    ],
    words: [
      { term: 'fact-check', means: 'to test a claim against evidence before it is repeated' },
      { term: 'claim', means: 'a statement that can be true or false and can be checked' },
      { term: 'origin', means: 'where a quotation or story first appeared' },
      { term: 'rating', means: 'a plain label such as accurate, misleading or false, with a reason' },
      { term: 'Founders Online', means: 'the National Archives’ free site of the founders’ papers' },
    ],
    homework: {
      deed: 'Fact-check one claim about American history from a post or a poster',
      how: '1. Find one claim about American history, such as a famous quotation or a “did you know.” 2. Split it into parts. 3. For each part, find the origin and one primary or reliable source. 4. Give each part a rating with a reason, on the scale from this lesson. 5. Write a three-sentence note to a pretend editor with your sources named. Save it.',
      link: 'https://founders.archives.gov/',
    },
  },
  {
    id: 'hist103-12',
    title: 'The records researcher: tracing a family in the census',
    minutes: 12,
    goals: [
      'Use census years, ages and the 72-year rule to plan a search',
      'Catch spelling, age and transcription problems in records',
      'Report findings and confidence honestly to a client',
    ],
    steps: [
      {
        say: 'Today you are a records researcher. A client thinks her grandfather, Joseph Novak, was born in Ohio around 1902. She wants to find him in the records.',
        board: {
          title: 'HIST 103 · Lesson 12: The records researcher',
          lines: [
            'The case: find Joseph Novak, born about 1902, Ohio',
            'The ask: what do the records show?',
            'Tools: the census, a library, a family’s own papers',
            'The handoff: a short research report',
          ],
        },
      },
      {
        say: 'The census is the backbone of family research. Since 1790 the U.S. has counted every household each decade. Later ones ask birthplace, age and work.',
      },
      {
        say: 'Individual census records stay private for 72 years, by a federal law the Census Bureau follows. Then the National Archives opens them to the public.',
      },
      {
        say: 'The 1950 census opened on April 1, 2022. The 1940 census opened in 2012. The 1890 census is mostly gone, burned in a 1921 fire in Washington.',
        board: {
          title: 'What is open and what is lost',
          lines: [
            'Open: every census from 1790 to 1950',
            'Rule: records open 72 years after the count',
            '1890: mostly destroyed, so look for other records',
            'Census Day was April 1 in 1930, 1940 and 1950',
          ],
        },
      },
      {
        say: 'Start from what the client knows and work backward. Ages are clues, but only as good as whoever gave them, often a parent or a neighbor.',
      },
      {
        check: {
          ask: 'You find a Joseph Novak age 28 in 1930 and age 40 in 1940. What should you think?',
          replies: [
            'They are definitely different men',
            'The ages are close enough to be the same man, but check other details',
            'The census made an error that proves nothing',
            'He must have been born in 1912',
          ],
          right: 1,
          why: 'Ages in the census often drift by a year or two. Two entries one decade apart could be one man, but confirm with a birthplace, a spouse and a street.',
        },
      },
      {
        say: 'Watch for the common traps. Names are spelled as the census taker heard them, so Novak may appear as Nowak. Ages drift.',
        board: {
          title: 'Traps in census records',
          lines: [
            'Spelling: Novak, Nowak, Novack are one name',
            'Ages: rounded, guessed or given by a neighbor',
            'Transcription: old handwriting misread when indexed',
            'Same name, different man: check a second detail',
          ],
        },
      },
      {
        say: 'Index errors are real. If a name will not turn up, browse the street page by page instead of trusting the search box alone.',
      },
      {
        say: 'Never rest a conclusion on one record. Genealogists follow a standard, and it is also a good habit for any research.',
        board: {
          title: 'The Genealogical Proof Standard',
          lines: [
            'A reasonably exhaustive search',
            'A complete citation for every source',
            'Careful analysis of what each source says',
            'Conflicts resolved, and a clear written conclusion',
          ],
        },
      },
      {
        say: 'Free tools exist. The National Archives hosts the 1950 census online, FamilySearch is free, and many libraries offer paid sites to visitors.',
      },
      {
        say: 'Ethics matter in family work. Do not publish details of living people, and do not claim a match is certain when it is only likely.',
      },
      {
        say: 'Your tools for the arithmetic are the ones from unit two. Try two quick calculations from the census year and an age.',
      },
      {
        solve: {
          title: 'Estimate a birth year',
          prompt: 'A man is listed as age 28 on the 1930 census, taken in April 1930. About what year was he born? Give your best single year.',
          answer: 1902,
          tolerance: 1,
          hints: ['Subtract his age from the census year.', '1930 − 28. A birthday after April could shift it by one, so call it about that year.'],
          solution: '1930 − 28 = 1902. Since the census was in April, his birth year could be 1901 or 1902. Always say “about.”',
          after: 'About 1902, and we say “about” because a birthday can fall either side of Census Day.',
        },
      },
      {
        solve: {
          title: 'When will 2020 open?',
          prompt: 'Census records open 72 years after the count. The U.S. took a census in 2020. In what year will its individual records open?',
          answer: 2092,
          tolerance: 0,
          hints: ['Add 72 to the census year.', '2020 + 72. Add 70 first, then 2.'],
          solution: '2020 + 72 = 2092. The 1950 census opened in 2022, which fits: 1950 + 72 = 2022.',
        },
      },
      {
        check: {
          ask: 'The client says her family’s name was “changed at Ellis Island.” How should you treat that?',
          replies: [
            'As a fact, since families repeat it',
            'As a story to test against ship records and later spelling, not as a fact',
            'As proof the ship manifests are wrong',
            'As a reason to stop the research',
          ],
          right: 1,
          why: 'It is a common family story, but ship manifests were made at the port of departure and officials did not rename people. Test the story against records, and respect the memory.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should one census entry never be your whole proof?',
          look: ['confirm', 'age', 'spelling', 'source', 'match'],
          model: 'One entry can hold a wrong age, a misspelled name or a different person with the same name. Matching a second record, such as a spouse or a birthplace, makes a conclusion much safer.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the research note',
          kind: 'write',
          prompt: 'Write a short note to the client of three to six sentences: say you found a Joseph Novak age 28 in the 1930 census, give your confidence, name one record to check next, and say you will not call it certain yet.',
          starter: 'I found him.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Names the 1930 census', uses: '1930' },
            { name: 'Gives a confidence (likely, probably, possible)', uses: 'likely|probabl|possibl|may|might', flags: 'i' },
            { name: 'Names a next record (marriage, birth, 1940, ship)', uses: 'marriage|birth|1940|ship|draft|spouse|wife', flags: 'i' },
            { name: 'Avoids claiming certainty', lacks: 'definitely|certainly|100 ?%|for sure', flags: 'i' },
          ],
          hints: [
            'Say what you found and the year: a Joseph Novak, age 28, in the 1930 census.',
            'Give honest confidence: likely, but not proved. Spelling and ages can differ.',
            'Name one record that would confirm it, such as the 1940 census or a marriage record.',
          ],
          solution: 'I found a Joseph Novak, age 28, in the 1930 census in Ohio, which matches your estimate of a birth around 1902. It is likely your grandfather, but I would not call it proved. The spelling of the name and the age can both shift between records. To confirm, I will look for the 1940 census and a marriage record that names his wife. I will report what I find and what I could not.',
          review: 'Look for a note a client can trust: the record and its year, honest confidence, a named next step, and no claim of certainty. Praise a clear next step; ask for the missing confidence level if absent.',
          after: 'That is the voice of a careful researcher: clear about what you know and honest about what you do not.',
        },
      },
      {
        say: 'Unit four is your own project. You will interview a person and check the story against records, using every skill from this unit.',
      },
    ],
    recap: [
      'Census records open to the public 72 years after the count; 1950 is the latest, and 1890 is mostly lost.',
      'Treat ages, spellings and transcriptions as clues that can drift, not as exact facts.',
      'Never rest on one record: match a second, cite every source, and write your reasoning down.',
      'Report honestly: what you found, your confidence, and the next record to check.',
    ],
    words: [
      { term: '72-year rule', means: 'the rule that individual census records open to the public 72 years after the count' },
      { term: 'genealogy', means: 'the study of family history through records' },
      { term: 'manifest', means: 'a ship’s list of its passengers or cargo' },
      { term: 'transcription', means: 'copying a record into type, which can add errors' },
      { term: 'Census Day', means: 'the date a census counts everyone as living at, April 1 in 1930 to 1950' },
    ],
    homework: {
      deed: 'Find one person in the 1950 census and cite the record',
      how: '1. Choose a person born before 1950: an older relative who agrees, or a public figure from this course. 2. Search for them on the National Archives 1950 census site, trying at least two spellings. 3. Write the name, age, birthplace, address and the page or image number you found. 4. Write how sure you are, and one record that would confirm it. Do not share details of living people without their permission. Save your notes.',
      link: 'https://1950census.archives.gov/',
    },
  },
  {
    id: 'hist103-13',
    title: 'Your project, step 1: plan an oral history',
    minutes: 12,
    goals: [
      'Choose a person, a question and a link to the national story',
      'Ask for consent plainly and honestly',
      'Write eight open questions and pick two records to check',
    ],
    steps: [
      {
        say: 'Unit four is one project, carried through four lessons: a short history of a person’s life, built from an interview and checked against records.',
        board: {
          title: 'HIST 103 · Your Project: Your Place in the Story',
          lines: [
            'Step 1: plan it, the person, the question, the consent',
            'Step 2: do it, the interview and two records',
            'Step 3: check it and improve the draft',
            'Step 4: finish it and show it',
          ],
        },
      },
      {
        say: 'Why this project? Because most history is not in a textbook. It is in the memory of people who lived it, and when they are gone, it goes with them.',
      },
      {
        say: 'Choose a person: a relative, a neighbor, a coworker, a teacher. Any adult who is willing and remembers a time or a place you want to understand.',
        board: {
          title: 'Choosing your project',
          lines: [
            'Person: a willing adult with a story to tell',
            'Question: one a textbook cannot answer',
            'Link: a national event or change from this class',
            'Records: two you can check it against',
          ],
        },
      },
      {
        say: 'A topic is “the 1960s.” A question is narrower: “How did the move from farm to city change my grandmother’s family?” Questions can be answered.',
      },
      {
        check: {
          ask: 'Which is the best question for a project built on one person’s memory?',
          replies: [
            'What happened in the twentieth century?',
            'How did the Great Depression change life for my neighbor’s family in Ohio?',
            'Was the Depression bad?',
            'Who won the war?',
          ],
          right: 1,
          why: 'It names a person, a place and a change you can ask about and then check. The others are too wide or have one-word answers.',
        },
      },
      {
        say: 'Your question should touch the national story you learned. A move, a job, a war, a law: the link is what turns one life into history.',
      },
      {
        say: 'Next, consent. People deserve to know what they are agreeing to. Say it simply, and let them say no. A refusal is how research should work.',
        board: {
          title: 'Consent in four sentences',
          lines: [
            'This is what the project is for',
            'I will record us on my phone, if you agree',
            'This is who will see it, and nobody else will',
            'You can skip any question or stop at any time',
          ],
        },
      },
      {
        say: 'Professional oral historians follow the same idea in the Oral History Association’s principles: respect the person, be honest, keep your word.',
      },
      {
        say: 'Now the questions. Open ones start with “tell me,” “how” or “what was it like.” They invite stories. Yes-or-no questions get one-word answers.',
        board: {
          title: 'Good interview questions',
          lines: [
            'Open: “Tell me about …” or “How did …”',
            'Specific: a place, a year, a person',
            'Follow-up: “What do you mean by …?”',
            'Avoid yes/no questions and leading ones',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is leading, meaning it pushes the answer?',
          replies: [
            'How did you hear the news?',
            'Wasn’t it terrible to lose the farm?',
            'What did your family do next?',
            'Tell me about that winter.',
          ],
          right: 1,
          why: '“Wasn’t it terrible” tells the person what to feel. A better version is “How did you feel when you lost the farm?”',
        },
      },
      {
        say: 'Plan two records to check what you hear: for example a census page, a newspaper from the time, a photo, a city directory or a family paper.',
      },
      {
        say: 'Shape the interview like a story: start easy with where and when they were born, move to the part you care about, and end with “What did I not ask?”',
      },
      {
        say: 'Finally, a schedule. Four sittings: plan, interview, check, finish. A small project done is worth more than a huge one dropped.',
      },
      {
        note: {
          prompt: 'Write your person, your question, and the national event or change it connects to.',
          example: 'Person: my uncle Ray. Question: how did factory closings in the 1980s change his town? Link: the decline of industry after the 1970s.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Draft your eight questions',
          kind: 'write',
          prompt: 'Write eight open questions or prompts, one per line, at least four of them ending in a question mark. Start with “Tell me”, “How”, “What” or “Describe”, and never with a yes-or-no word like Did, Do, Was, Is, Were, Have or Can.',
          starter: 'Did you like it?\nDo you remember the war?',
          tests: [
            { name: 'Four to ten questions (question marks)', count: '\\?', min: 4, max: 10 },
            { name: 'At least 60 words', words: [60, 220] },
            { name: 'Uses open starters (Tell me, How, Describe)', uses: 'tell me|how |describe', flags: 'i' },
            { name: 'No question starts with Did, Do, Was, Is or Were', lacks: '(^|\\n)\\s*(did|do|does|were|was|is|are|have|had|can|could|would)\\b', flags: 'i' },
            { name: 'Asks what the person did not get asked', uses: 'anything|else|not ask|forget', flags: 'i' },
          ],
          hints: [
            'Start with an easy opener: “Tell me where you grew up.”',
            'Aim the middle at your project question, using “How” and “What was it like.”',
            'End with: “What did I not ask that I should have?”',
          ],
          solution: 'Tell me where and when you were born.\nHow did your family make a living when you were young?\nWhat was your town like in those days?\nTell me about the day the mill closed.\nHow did your family get through the next few months?\nWhat did you and your neighbors say about it at the time?\nDescribe how things changed in the years after.\nWhat did I not ask that I should have, or anything else you would like to say?',
          review: 'Look for questions that are open, specific and in a story order, with an easy start and a closing invitation. Praise any follow-up written in; point out any yes/no question that sneaked in.',
          after: 'Those questions invite stories. Keep them on paper; listening matters more than reading them.',
        },
      },
      {
        say: 'Your homework is the plan itself, done in real life, including a message asking your person for time. Next lesson, you hold the interview.',
      },
    ],
    recap: [
      'Choose a willing person, a narrow question and a link to the national story you studied.',
      'Ask consent plainly: what it is for, how it is recorded, who sees it, and that they may stop.',
      'Open, specific questions bring stories; yes/no and leading questions do not.',
      'Plan two records to check what you hear, and four sittings to finish the project.',
    ],
    words: [
      { term: 'oral history', means: 'history built from interviews with people who lived it' },
      { term: 'consent', means: 'a person’s free and informed agreement to take part' },
      { term: 'open question', means: 'a question that invites a story, not a yes or no' },
      { term: 'leading question', means: 'a question that pushes the answer you expect' },
      { term: 'follow-up', means: 'a question that asks for more about what was just said' },
    ],
    homework: {
      deed: 'Write your project plan and ask your person for an interview',
      how: '1. Choose a willing adult and one narrow question tied to an event from this class. 2. Write the question, the event and the two records you will check. 3. Write eight open questions in a story order. 4. Write the four-sentence consent speech in your own words. 5. Send your person a message asking for a 30-minute talk, saying what it is for and that a refusal is fine. Save the plan page and the message.',
      link: 'https://oralhistory.org/',
    },
  },
  {
    id: 'hist103-14',
    title: 'Your project, step 2: hold the interview and find records',
    minutes: 12,
    goals: [
      'Run a recorded interview that gets stories, not one-word answers',
      'Respond with care when a memory is painful or uncertain',
      'Plan the time your records and notes will take',
    ],
    steps: [
      {
        say: 'Today is the doing: the interview itself, and the records you will use to check it. Remember, you are there to listen more than to talk.',
        board: {
          title: 'HIST 103 · Your Project: Step 2',
          lines: [
            'Set up: quiet room, phone charged, test the recording',
            'Begin with consent, said aloud and recorded',
            'Listen, follow up, and let silence work',
            'Afterward: label the file and write notes',
          ],
        },
      },
      {
        say: 'Set up first. Pick a quiet place, test your phone’s recorder and sit close. Ask permission before you press record, and record the permission too.',
      },
      {
        say: 'Open with the easy questions from your plan. People relax when they talk about where they grew up, then the stories start to come on their own.',
      },
      {
        say: 'Ask one question at a time, then wait. Count three slow breaths before you speak. Silence is where people think, and the best answers come late.',
        board: {
          title: 'Listening well',
          lines: [
            'One question at a time',
            'Wait: let silence do the work',
            'Follow up on details: “What did it smell like?”',
            'Do not argue, correct or finish their sentences',
          ],
        },
      },
      {
        check: {
          ask: 'She says, “It was a hard time, we got by.” What is the best follow-up?',
          replies: [
            'Everyone had a hard time, right?',
            'What does “got by” look like? Tell me about one week then.',
            'So what year was that exactly?',
            'Next question: where did you live?',
          ],
          right: 1,
          why: 'It asks for a specific, concrete picture in her own words. A yes/no or a rush to the next question closes the door she just opened.',
        },
      },
      {
        say: 'People remember feelings truly but dates loosely. If they say “sometime in the fifties,” ask what else was going on. Pin it down later with records.',
      },
      {
        say: 'Some memories are painful. If your person gets upset, slow down. Offer to pause, skip the question or stop. The person matters more than the project.',
      },
      {
        lab: {
          title: 'Dara plays the interviewee',
          at: 0,
          intro: 'Come to the demonstration table. Dara will play a person being interviewed, and you will choose what to say at each turn.',
          steps: [
            {
              do: 'Hear her first answer',
              see: 'Dara says: “We moved to the city after the war.” Then she stops and looks at you. That is all she says.',
            },
            {
              do: 'Choose a follow-up',
              ask: 'What do you say next?',
              replies: [
                'Did you like the city?',
                'What made your family decide to move? Tell me about that time.',
                'Which war was that?',
              ],
              right: 1,
              why: 'It is open and specific, and it asks for the reason, which is where the history is. The others invite one word or ask for a fact you can look up.',
            },
            {
              do: 'Hear the vague date',
              see: 'Dara says: “It was sometime in the fifties, I think. Or maybe earlier.” She laughs a little.',
            },
            {
              do: 'Handle the date',
              ask: 'What is the best way to deal with the uncertain date?',
              replies: [
                'Tell her it must have been 1953',
                'Ask what else was happening then, and note the date to check in a record',
                'Skip it and say nothing',
              ],
              right: 1,
              why: 'Never supply a date for her. Ask for clues she remembers, and mark it to check in a census or newspaper later.',
            },
            {
              do: 'Notice her voice drop',
              see: 'Dara’s voice falls as she speaks of the friends she left. She stops and looks at her hands.',
            },
            {
              do: 'Respond with care',
              ask: 'What do you do?',
              replies: [
                'Ask the same question again, louder',
                'Say it is okay to pause, and offer to move on whenever she likes',
                'Change the subject without a word',
              ],
              right: 1,
              why: 'The person comes before the project. Offering a pause or a different question respects them, and they may well go on by choice.',
            },
          ],
          record: 'In your own words: why should a historian never supply a date or a feeling for the person being interviewed?',
          after: 'Good. You were gentle, specific and honest. That is what makes people want to tell you more.',
        },
      },
      {
        say: 'At the end, ask: “What did I not ask that I should have?” Then thank them and say what happens next and when they will see the result.',
      },
      {
        say: 'Afterward, save the recording at once. Name the file with the person, the date and the place, and write notes on the same day while you remember.',
        board: {
          title: 'After the interview',
          lines: [
            'Save and name the file: person, date, place',
            'Back it up in a second place',
            'Write notes the same day: dates, names, surprises',
            'Mark each fact you will check in a record',
          ],
        },
      },
      {
        say: 'Now the records. Use the two you planned: a census page, a local newspaper, a photo or a directory. Chronicling America has free old papers.',
        board: {
          title: 'Records to check an interview',
          lines: [
            'Census: household, ages, birthplace, work',
            'Newspaper: date, weather, headlines of that week',
            'City directory: who lived where, and their job',
            'Photo or family paper: dates in the margins',
          ],
        },
      },
      {
        say: 'Bring your question list and a pen, but keep your eyes on the person and not the page. People can tell when they are being listened to.',
      },
      {
        say: 'You need not transcribe everything. Write down the stretches you want to quote, with the time each begins on the recording, and quote them exactly.',
      },
      {
        check: {
          ask: 'The person asks you to stop recording and say something “off the record.” What do you do?',
          replies: [
            'Keep recording quietly',
            'Stop, honor it, and do not use or repeat what was said',
            'Use it anyway, because you were told it',
            'Write it down and decide later',
          ],
          right: 1,
          why: 'Keeping your word is the foundation of this work. Stop recording, and treat what was said as private unless they tell you otherwise.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you keep an interview about the person and not about you?',
          look: ['listen', 'open', 'silence', 'follow-up', 'consent'],
          model: 'I ask one open question at a time, wait through the silence, follow up on their details, and let them stop or skip. I do not argue, supply dates or finish their sentences.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Budget your time',
          prompt: 'Suppose typing a transcript takes about 4 hours for each hour of recording. How many hours would it take to transcribe a 45-minute interview in full?',
          answer: 3,
          unit: 'hours',
          hints: ['45 minutes is three quarters of an hour.', 'Three quarters of 4 hours is 3 hours.'],
          solution: '45 minutes = 0.75 hour. 0.75 × 4 = 3 hours. That is why we quote only the parts we need.',
          after: 'Three hours, and that is why most researchers write down only the key stretches.',
        },
      },
      {
        code: {
          title: 'Write your opening words',
          kind: 'write',
          prompt: 'Write what you will say at the start, in three to five sentences: thank the person, say you are recording, say how the recording will be used, and say they can stop or skip anything.',
          starter: 'Okay, let us start.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Thanks the person', uses: 'thank', flags: 'i' },
            { name: 'Says it is being recorded', uses: 'record', flags: 'i' },
            { name: 'Says they may stop or skip', uses: 'stop|skip|pause', flags: 'i' },
            { name: 'Says how it will be used or who will see it', uses: 'use|share|see|project|class|family', flags: 'i' },
          ],
          hints: [
            'Begin warmly: thank them for their time and for agreeing to talk.',
            'Be plain: you are recording on your phone, and say what it is for.',
            'End by promising they can skip any question or stop at any time.',
          ],
          solution: 'Thank you for taking the time to talk with me today. With your permission, I am recording us on my phone so I can listen carefully later. I will use it only for my history project, and I will show you what I write before anyone else sees it. You can skip any question or stop at any time.',
          review: 'Look for plain, warm words that cover thanks, the recording, how it will be used and the right to stop. Praise any promise that the person will see the result first.',
          after: 'That opening tells the person you will keep your word. People talk more freely after hearing it.',
        },
      },
      {
        say: 'Next lesson you check what you heard against the records, and turn it into a draft.',
      },
    ],
    recap: [
      'Test the recorder, record the permission, then ask one open question at a time and wait.',
      'Never supply a date or a feeling for the person; ask for clues and check dates in records later.',
      'If a memory is painful, pause or move on; the person always comes before the project.',
      'Save and label the recording at once, write notes the same day, and quote only the parts you need.',
    ],
    words: [
      { term: 'transcript', means: 'a written copy of what was said in a recording' },
      { term: 'off the record', means: 'said in confidence, so it must not be recorded or used' },
      { term: 'silence', means: 'a pause that gives a person time to think and say more' },
      { term: 'quote', means: 'to use a person’s exact words, in marks, with credit' },
    ],
    homework: {
      deed: 'Hold a 30-minute interview and find two records for what you heard',
      how: '1. Test your recorder, then meet your person. 2. Say your opening words, ask permission to record, and record that permission. 3. Ask your eight questions and follow up on details; stop if they ask. 4. Save the file with person, date and place, and write notes the same day. 5. Find two records, such as a census page and an old newspaper, and note what each says. Save the notes. If the person declines or is unavailable, interview another willing adult.',
      link: 'https://www.loc.gov/collections/chronicling-america/',
    },
  },
  {
    id: 'hist103-15',
    title: 'Your project, step 3: check the story and draft it',
    minutes: 12,
    goals: [
      'Check what you heard against records and mark what agrees or differs',
      'Handle a conflict between memory and record fairly',
      'Draft a short story that sets one life inside the national story',
    ],
    steps: [
      {
        say: 'You have an interview and two records. Now comes the part that makes it history, not just a story: check what you heard and decide what you can say.',
        board: {
          title: 'HIST 103 · Your Project: Step 3',
          lines: [
            'List the facts you heard: dates, places, names',
            'Check each against a record or another source',
            'Mark: agrees, differs, or cannot check',
            'Then draft, with the national story as context',
          ],
        },
      },
      {
        say: 'Start with a list of the checkable facts from your notes: a date, a town, a job, an event. Leave feelings alone for now, because they are not wrong.',
      },
      {
        say: 'For each fact, look for a second source. A census gives a household and ages. A newspaper gives a date and what was said in public that week.',
      },
      {
        say: 'Mark each one. Agrees means the record supports the memory. Differs means they conflict. Cannot check means you have no record yet, and you say that.',
        board: {
          title: 'Three marks for every fact',
          lines: [
            'Agrees: the record backs the memory',
            'Differs: the record and the memory conflict',
            'Cannot check: no record found yet',
            'Never hide a “differs”: report it',
          ],
        },
      },
      {
        check: {
          ask: 'She says she moved in 1953. The census shows the family at the new address in 1950. What do you do?',
          replies: [
            'Correct her in the story and say nothing of the conflict',
            'Report both: she recalled 1953, and the 1950 census places them there earlier',
            'Delete the date from the story',
            'Decide the census must be wrong',
          ],
          right: 1,
          why: 'Both are evidence. A fair story says what she recalled, what the record shows and that the two differ, and then lets the reader see you checked.',
        },
      },
      {
        say: 'Memory is not a flaw to fix. It shows what mattered to the person, even when a date is off. A record shows when. You need both.',
      },
      {
        lab: {
          title: 'Putting a life on the timeline wall',
          at: 2,
          intro: 'Come to the timeline wall. Dara has pinned the life of a pretend interviewee, Mrs. Alvarez, beside the national events she remembers.',
          steps: [
            {
              do: 'Read her pins',
              see: 'Born 1948. Moved to the suburb: “1953, because of the new highway.” Started school: 1954. High school graduation: 1966.',
            },
            {
              do: 'Pin the national event',
              see: 'Dara pins the Federal-Aid Highway Act at 1956, the law that began the interstate system.',
            },
            {
              do: 'Test her memory',
              ask: 'She says the “new highway” caused her family’s 1953 move. What does the wall show?',
              replies: [
                'It works perfectly: highways came first',
                'The Interstate Highway Act is 1956, so the date or the highway may be wrong',
                'Highways did not exist then',
              ],
              right: 1,
              why: 'The interstate law came three years after her move. She may mean an earlier road, a later date, or a different reason, so mark it “differs” and look for a record.',
            },
            {
              do: 'Check her age',
              ask: 'She says she was nine when the Voting Rights Act passed in 1965. Does that fit a 1948 birth?',
              replies: ['Yes, it fits exactly', 'No: 1965 − 1948 = 17, not 9', 'It cannot be checked'],
              right: 1,
              why: '1965 − 1948 = 17, so the age and birth year do not fit. One of the two is off, so ask her or check a record.',
            },
          ],
          record: 'In your own words: what would you do next with each conflict on the wall?',
          after: 'Good. Notice that the conflicts are leads, not failures. They tell you where to look next.',
        },
      },
      {
        say: 'A draft has four parts: a scene to open, what happened, what the records add, and the bigger story it joins. Four to five hundred words is plenty.',
        board: {
          title: 'The shape of the draft',
          lines: [
            'Open with a scene or a quotation from the interview',
            'What happened: the person’s story in order',
            'What the records show, and where they differ',
            'The bigger story: the national event it joins',
          ],
        },
      },
      {
        say: 'Quote the person in their own words, in marks, and say how you know each fact. That is how a reader learns to trust you.',
        board: {
          title: 'Showing how you know',
          lines: [
            'She recalled that the mill closed in the spring',
            'According to the 1950 census, the family lived on Elm Street',
            'The newspaper of May 3 reports the same week',
            'I could not find a record for this part',
          ],
        },
      },
      {
        say: 'Never fill a gap with a guess. A line that says “I could not find a record” is better history than a smooth sentence that is made up.',
      },
      {
        say: 'A newspaper from the week the person remembers can add weather, prices and headlines. Those details bring a scene to life, and you can cite them.',
      },
      {
        say: 'Keep the person’s voice. Do not fix their grammar inside a quotation, and do not invent feelings they never described. You may be wrong.',
      },
      {
        say: 'Read your draft as the person would. Would they recognize themselves, and feel fairly treated? If not, revise before anyone else sees it.',
      },
      {
        check: {
          ask: 'Which sentence is the best way to use a record in the draft?',
          replies: [
            'He definitely arrived in 1921.',
            'He recalled arriving in 1921, but the 1930 census says he came in 1923.',
            'He lied about when he came.',
            'The census is always right.',
          ],
          right: 1,
          why: 'It credits each source and shows the difference, without calling anyone a liar. A reader can see exactly what you know and how.',
        },
      },
      {
        note: {
          prompt: 'List three facts from your interview, and mark each one: agrees, differs or cannot check.',
          example: 'Moved in 1953: differs (census 1950). Worked at the mill: agrees (directory). Left in a snowstorm: cannot check.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Does the age fit?',
          prompt: 'Your interviewee says she was 9 years old when the Voting Rights Act passed in 1965. In what year was she born?',
          answer: 1956,
          tolerance: 1,
          hints: ['Subtract her age from the year.', '1965 − 9. A birthday later in the year could shift it by one.'],
          solution: '1965 − 9 = 1956. Because birthdays fall at different times of the year, her birth year could be 1955 or 1956. Check it with a record.',
          after: 'Born about 1956. A quick age check like that can save you from an error in print.',
        },
      },
      {
        code: {
          title: 'Fix the flawed paragraph',
          kind: 'write',
          prompt: 'Rewrite the starter in three to six sentences. Credit the person (“she said” or “she recalled”), cite a record (census or newspaper), and show where memory and record differ.',
          starter: 'She moved in 1953 because of the highway.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Credits the person (recalled, said, remembers)', uses: 'recalled|said|remember|told', flags: 'i' },
            { name: 'Names a record (census, newspaper, directory)', uses: 'census|newspaper|directory|record', flags: 'i' },
            { name: 'Shows the difference (but, however, differs)', uses: 'but|however|differ|conflict|earlier|later', flags: 'i' },
          ],
          hints: [
            'Say who said it: “She recalled moving in 1953.”',
            'Add what a record says: a 1950 census, for example, or a newspaper date.',
            'Join them with “but” or “however,” and say what you cannot yet explain.',
          ],
          solution: 'Mrs. Alvarez recalled that her family moved to the suburb in 1953, soon after a new highway opened nearby. The 1950 census, however, lists the family at the suburban address three years earlier. The interstate law that began the national highway system was not passed until 1956. So her memory of the reason may be about a local road or a later move. I have marked the date as unresolved and will ask her about it.',
          review: 'Look for a paragraph that credits the person, names a record, shows the difference without scolding, and says what is unresolved. Praise honest uncertainty; ask for the missing record if absent.',
          after: 'That paragraph is honest history. The reader knows what she said, what the record says and what is still open.',
        },
      },
      {
        say: 'Your homework is to check three facts and write the first draft. Next lesson you finish it and show it to the person.',
      },
    ],
    recap: [
      'List the checkable facts, check each against a second source, and mark agrees, differs or cannot check.',
      'Report conflicts openly: credit the memory, cite the record and say what is unresolved.',
      'Draft in four parts: a scene, what happened, what records add and the bigger story.',
      'Quote in the person’s own words and show how you know each fact.',
    ],
    words: [
      { term: 'corroboration', means: 'support for a claim from a second, independent source' },
      { term: 'unresolved', means: 'a conflict you could not settle, and say so' },
      { term: 'context', means: 'the larger events and conditions around a person’s story' },
      { term: 'draft', means: 'a first version of writing, made to be revised' },
    ],
    homework: {
      deed: 'Check three facts from your interview and write a 300-word first draft',
      how: '1. From your notes, list three facts you can check: a date, a place, an event. 2. Check each against a record and mark it agrees, differs or cannot check. 3. Write a draft of about 300 words in four parts: a scene, what happened, what the records show, and the national event it joins. 4. Quote the person in marks, and credit every fact’s source. 5. Mark one place you are unsure about. Save the draft and the list.',
    },
  },
  {
    id: 'hist103-16',
    title: 'Your project, step 4: finish it, show it, name it',
    minutes: 12,
    goals: [
      'Revise a draft into a finished page with sources',
      'Share it with the person fairly and respectfully',
      'Describe the project on a résumé, in a portfolio and in an interview',
    ],
    steps: [
      {
        say: 'You have a draft, checked facts and a person who trusted you. Today you finish, give it back to them and learn how to tell others about it.',
        board: {
          title: 'HIST 103 · Your Project: Step 4',
          lines: [
            'Revise: one clear idea, every fact credited',
            'Add a short list of sources',
            'Share it first with the person you interviewed',
            'Name it on a résumé and in an interview',
          ],
        },
      },
      {
        say: 'Revise in three passes. First, cut what is off the point. Second, check each fact and quote against your notes. Third, read it aloud.',
      },
      {
        say: 'Add a list of sources at the end: the interview with its date, the two records, and any book you used. Cite each so a reader could find it.',
        board: {
          title: 'The finished package',
          lines: [
            'One page of about 400 to 500 words',
            'A list of sources, each cited so it can be found',
            'The date and place of the interview',
            'A short note on what you could not check',
          ],
        },
      },
      {
        check: {
          ask: 'You quote a sentence from the interview. What is the safest way to check it?',
          replies: [
            'Rely on your memory of what was said',
            'Play the recording at the time you noted and match the exact words',
            'Ask a friend what they think she said',
            'Make it sound better',
          ],
          right: 1,
          why: 'The recording is your source. Use it to match the exact words and keep a note of the time, so the quotation is accurate.',
        },
      },
      {
        say: 'Now share it. Show your person the page first, before anyone else, and ask whether anything is wrong or should be left out.',
      },
      {
        say: 'If they ask for a change you would not make, such as dropping a quotation, think hard. It is their story, and trust is worth more than one paragraph.',
        board: {
          title: 'Sharing it fairly',
          lines: [
            'Show the person first',
            'Fix errors of fact right away',
            'Respect requests to leave something out',
            'Share more widely only with their permission',
          ],
        },
      },
      {
        say: 'With permission, give the family a copy. A historical society may accept the interview; the Veterans History Project takes veterans’ interviews.',
      },
      {
        say: 'Now name it for others. A résumé bullet starts with a verb and carries a number: “Interviewed,” “checked,” “wrote.” Say what came of it.',
        board: {
          title: 'A résumé line for the project',
          lines: [
            'Start with a verb: planned, interviewed, checked, wrote',
            'Add numbers: minutes, records, words',
            'Name the result: a page, a copy to the family',
            'Keep it one or two lines',
          ],
        },
      },
      {
        say: 'In a job interview, tell it in four beats: the situation, your task, what you did, what came of it. Practice aloud until it takes under two minutes.',
      },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: [
            'Did a history project.',
            'Interviewed a relative, checked three facts in two records, wrote a 450-word history.',
            'Good at research and writing.',
            'Responsible for a project in a class.',
          ],
          right: 1,
          why: 'It starts with verbs, uses numbers and names what was produced. The others are vague and give an employer nothing to picture.',
        },
      },
      {
        say: 'The skills travel: sourcing, checking, clear writing, listening and citing. Teachers, archivists, writers, lawyers and analysts all use them.',
      },
      {
        say: 'Back up the recording and the page in two places. A family’s history is easy to lose to one dead phone.',
      },
      {
        say: 'For next steps, HIST 301 Historical Methods goes deeper on sources, and HIST 302 is a full research seminar. Local archives often welcome volunteers.',
      },
      {
        explain: {
          ask: 'In your own words: what is one thing you learned from this project that a textbook could not have taught you?',
          look: ['person', 'memory', 'record', 'check', 'listen'],
          model: 'I learned that memory and records can differ, and that a historian reports both. Hearing a person’s own words showed me how a national event touched one family in a way a textbook could not.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the résumé lines',
          kind: 'write',
          prompt: 'Write two or three sentences about your project as a résumé entry: start with strong verbs, include at least one number, and name the sources you checked and what you produced.',
          starter: 'I did a history project.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions the interview', uses: 'interview', flags: 'i' },
            { name: 'Mentions records or sources', uses: 'record|source|census|newspaper|archive', flags: 'i' },
            { name: 'Mentions what was produced (page, history, story, essay)', uses: 'page|history|story|essay|profile|word', flags: 'i' },
          ],
          hints: [
            'Start with verbs: “Planned and recorded a 40-minute interview …”',
            'Add a number or two: minutes, records checked, words written.',
            'End with the result: a sourced page shared with the family.',
          ],
          solution: 'Planned and recorded a 40-minute interview with a family member, with consent, about life in a mill town. Checked three facts against two public records, a census page and a newspaper, and noted where they differed. Wrote a 450-word sourced history and shared a copy with the person interviewed, who corrected one date.',
          review: 'Look for strong verbs, real numbers, named sources and a clear product. Praise honesty about conflicts; ask for a number or a source if missing.',
          after: 'That entry shows an employer you can plan, check and finish. It is also true, and that matters most.',
        },
      },
      {
        say: 'That is the whole project, start to finish. Keep it, and keep the recording safe. In a few years, someone in your family will be glad you did.',
      },
    ],
    recap: [
      'Revise in three passes, check quotations against the recording, and end with a cited list of sources.',
      'Show the person first, fix errors, respect requests, and share more widely only with permission.',
      'A résumé line begins with verbs, carries numbers and names the result.',
      'The skills of sourcing, checking, listening and clear writing travel to many kinds of work.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work to show others' },
      { term: 'revise', means: 'to rework a draft so it is clearer, shorter and correct' },
      { term: 'bibliography', means: 'a list of the sources a piece of work used' },
      { term: 'historical society', means: 'a local group that keeps and shares a community’s history' },
    ],
    homework: {
      deed: 'Finish your one-page history, share it with your person, write your résumé line',
      how: '1. Revise your draft into one page of about 400 to 500 words. 2. Check every quotation against the recording. 3. Add a list of sources, citing the interview and both records. 4. Show it to your person first; fix any error and honor any request to leave something out. 5. Write a one-or-two-line résumé entry and a two-minute spoken version. Save the page, the sources and the entry. Keep the recording safe.',
      link: 'https://www.loc.gov/programs/veterans-history-project/',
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
  {
    ask: 'A veteran writes an account of a battle fifty years afterward. Which question matters most before you trust it?',
    replies: [
      'Was he there, and could fifty years have changed his memory?',
      'How many pages is it?',
      'Is it written in pen or pencil?',
      'Does it mention a famous general?',
    ],
    right: 0,
    why: 'A witness knows what no one else does, but memory and storytelling change over decades. Check the account against records made at the time.',
  },
  {
    ask: 'The First Amendment begins “Congress shall make no law.” In 1791, whose laws did these words directly limit?',
    replies: [
      'Every state and local government',
      'Only the president',
      'No one, because they were not ratified',
      'Only the federal Congress, until the Fourteenth Amendment was later read to reach the states',
    ],
    right: 3,
    why: 'The text names Congress. Later the Supreme Court applied most of the Bill of Rights to the states through the Fourteenth Amendment.',
  },
  {
    ask: 'The Declaration of Independence was signed in 1776 and the Civil War began in 1861. How many years between them, and which century is 1861 in?',
    replies: [
      '85 years; the 18th century',
      '75 years; the 19th century',
      '95 years; the 20th century',
      '85 years; the 19th century',
    ],
    right: 3,
    why: '1861 − 1776 = 85, and 1861 is in the nineteenth century, because you take 18 and add one.',
  },
  {
    ask: 'In 1900 the U.S. population was about 76 million, and in 1950 about 151 million. How much larger was it in 1950?',
    replies: [
      'About half as large',
      'About twice as large',
      'About ten times as large',
      'About the same size',
    ],
    right: 1,
    why: '151 ÷ 76 is just under 2, so the population roughly doubled in fifty years. Divide later by earlier to get the growth factor.',
  },
  {
    ask: 'A county’s Black residents rose from 20 percent to 25 percent of its population. Which statement is accurate?',
    replies: [
      'It rose 5 percentage points, a 25 percent rise in its share',
      'It rose 25 percent in its population',
      'It rose 5 percent in its share',
      'It rose 125 percent in its share',
    ],
    right: 0,
    why: '25 − 20 = 5 points. Compared with the starting 20, that is 5 ÷ 20 = 25 percent. A percentage point and a percent are different measures.',
  },
  {
    ask: 'A print made within weeks of the 1770 Boston shooting shows peaceful townspeople shot by neat rows of soldiers. How should a historian treat it?',
    replies: [
      'As the most reliable account, because it is early',
      'As worthless, because it is a picture',
      'As evidence of how the event was sold to the public, to be read against the trial record',
      'As proof the soldiers were guilty',
    ],
    right: 2,
    why: 'It was made to persuade, so it is strong evidence of the colonists’ message. For what happened, compare it with testimony and the trial.',
  },
  {
    ask: 'A reader wants Civil War letters from a collection. What should an archivist do first?',
    replies: [
      'Read the finding aid, find the series for letters, then request the right box and folder',
      'Shuffle the letters by date to help the reader',
      'Pull every box in the collection at once',
      'Tell the reader to take the letters home',
    ],
    right: 0,
    why: 'The finding aid is the map. Go to the series, then box and folder, and keep the papers in their original order.',
  },
  {
    ask: 'A fact-checker finds that a famous phrase does not appear in the Constitution but does appear in an 1802 letter by Jefferson. What is the fairest rating for the claim that it is in the Constitution?',
    replies: [
      'Accurate',
      'True, because everyone says it',
      'False as worded, with a note about where the phrase actually comes from',
      'Unproven, because the letter is old',
    ],
    right: 2,
    why: 'The text can be searched, and the phrase is not there. A fair rating says so and also tells the reader the phrase’s true source.',
  },
  {
    ask: 'The 1890 census records are mostly missing. A researcher needs information about a family in 1890. What is the best step?',
    replies: [
      'Copy their data from 1900',
      'Conclude the family did not exist',
      'Use other records of the time, such as city directories, church records or newspapers',
      'Give up the search',
    ],
    right: 2,
    why: 'A fire in 1921 destroyed most of the 1890 census. Researchers fill the gap with other records made around the same time.',
  },
  {
    ask: 'During an oral-history interview, your relative’s date for a move conflicts with the census. What do you write?',
    replies: [
      'Only the census date, and drop the memory',
      'Both: what the person recalled, what the record shows and that they differ',
      'Only the memory, since it came from a person',
      'Say the person lied',
    ],
    right: 1,
    why: 'Both are evidence. A fair draft credits the memory, cites the record and reports the conflict, without blaming anyone.',
  },
];

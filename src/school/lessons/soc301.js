// SOC 301 — Sociological Theory. Professor Luz Echeverri, the Community Room in
// the Agora (stations: the demonstration table, the survey wall; Priyanka the
// graduate assistant). Marx, Weber and Durkheim (class and alienation;
// verstehen, rationalization and the Protestant ethic; social facts, solidarity
// and anomie); the three perspectives, conflict, function and symbols
// (functionalism, conflict theory, symbolic interaction, Thomas, Goffman,
// Becker); modern and critical theories (Du Bois, feminist standpoint and
// intersectionality, critical race theory, Foucault, Bourdieu, structure and
// agency); and applying theory to a real case (remote work after 2020, and
// choosing the theory that fits the question). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'soc301-1',
    title: 'Marx, Weber and Durkheim',
    minutes: 14,
    goals: [
      'Summarize each founder’s main idea in a sentence and one key concept',
      'Say what each one thinks holds a society together or splits it apart',
      'Match a real situation to the founder whose concept explains it best',
    ],
    steps: [
      {
        say: 'Welcome to SOC 301. In intro you used three lenses. Today we meet the three people who first built them, and what they were afraid of.',
        board: {
          title: 'SOC 301 · Lesson 1: The Founders',
          lines: [
            'Marx: class and conflict',
            'Weber: meaning and rationalization',
            'Durkheim: social facts and solidarity',
          ],
        },
      },
      { say: 'Picture Europe in the 1800s: factories, crowded cities, wages instead of farms, weaker villages. All three men asked what was happening to society.' },
      { say: 'Karl Marx, born in 1818, was a German writer. With Friedrich Engels he wrote the Communist Manifesto in 1848, and later Capital (1867).' },
      {
        say: 'His core idea: how people make a living shapes everything else.',
        board: {
          title: 'Marx: class and conflict',
          lines: [
            'Bourgeoisie: owns the means of production',
            'Proletariat: owns no means, sells its labor for wages',
            'Surplus value: what labor adds beyond its wage',
            'Class conflict drives social change',
            'Economy (base) shapes law, politics, ideas',
          ],
        },
      },
      { say: 'Surplus value, with numbers: a worker adds $100 of new value in a day and is paid $60. The other $40 is surplus value, the root of the conflict.' },
      { say: 'He added alienation. Wage work can cut you off from what you make, from how you do it, from other people, and from your own creative ability.' },
      {
        check: {
          ask: 'A software engineer owns no company and sells her time for a salary. By Marx’s definition, what is her class position?',
          replies: [
            'Bourgeoisie, because she is well paid',
            'Outside the class system',
            'Proletariat: she owns no means of production and sells her labor',
            'Alienated, which is not a class',
          ],
          right: 2,
          why: 'For Marx, class depends on your relation to the means of production, not income. Someone who must sell labor to live is working class, even if well paid. Later writers debate where professionals fit.',
        },
      },
      { say: 'Max Weber, born in 1864, was also German. He agreed the economy matters but said it is not the only thing. Ideas, meanings and honor move people too.' },
      {
        say: 'Weber wanted to understand action from the actor’s own point of view.',
        board: {
          title: 'Weber: meaning and rationalization',
          lines: [
            'Verstehen: understand the meaning people give their acts',
            'Protestant Ethic (1905): work as a calling, thrift, discipline',
            'Rationalization: more calculation, rules, efficiency',
            'The “iron cage”: trapped inside rules we built',
            'Class, status and party: three kinds of power',
          ],
        },
      },
      { say: 'He did not claim religion alone caused capitalism. He argued that a worldview of disciplined work and saving fit it well. Historians still debate it.' },
      { say: 'Class is economic position, status is honor, party is political power. An adjunct professor may have prestige but a small paycheck.' },
      { say: 'Émile Durkheim, born in 1858, was French. He said sociology studies social facts: ways of acting and thinking that exist outside you and press on you.' },
      {
        say: 'Durkheim asked what binds people together when jobs and cities change.',
        board: {
          title: 'Durkheim: social facts and solidarity',
          lines: [
            'Social fact: a pattern outside any one person that constrains',
            'Mechanical solidarity: unity from likeness, shared beliefs',
            'Organic solidarity: unity from different, linked jobs',
            'Anomie: normlessness when rules stop working',
            'Rituals renew the group (collective effervescence)',
          ],
        },
      },
      { say: 'In Suicide (1897) he showed that even a private act has social patterns. If this topic is hard for you, in the U.S. you can call or text 988.' },
      {
        check: {
          ask: 'In a small village, everyone farms, shares one faith and follows the same customs. Which kind of solidarity does Durkheim say holds it together?',
          replies: [
            'Organic solidarity',
            'Anomie',
            'Mechanical solidarity',
            'Surplus value',
          ],
          right: 2,
          why: 'Mechanical solidarity comes from likeness. In large modern societies people do different jobs and depend on one another, which is organic solidarity.',
        },
      },
      {
        lab: {
          title: 'Three portraits',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has propped up three portraits and four case cards. Match each case to the founder who explains it best.',
          steps: [
            {
              do: 'Read the first case',
              ask: 'Warehouse workers feel the goods they pack have nothing to do with them, and they have no say in how the work is done. Whose concept fits best?',
              replies: [
                'Marx: alienation',
                'Weber: verstehen',
                'Durkheim: mechanical solidarity',
              ],
              right: 0,
              why: 'Marx described wage workers cut off from what they make and how they make it. Alienation is exactly that.',
            },
            {
              do: 'Read the second case',
              ask: 'A researcher spends a month riding with taxi drivers to learn what “a good fare” means to them. Whose method is this?',
              replies: [
                'Marx’s class analysis',
                'Weber’s verstehen: understanding from the actors’ meanings',
                'Durkheim’s social facts',
              ],
              right: 1,
              why: 'Weber argued that to explain action you first grasp what it means to the people doing it. Verstehen is that interpretive understanding.',
            },
            {
              do: 'Read the third case',
              ask: 'After a funeral, the whole town gathers, and people say they feel closer than before. Whose idea fits best?',
              replies: [
                'Weber: rationalization',
                'Durkheim: rituals renew solidarity',
                'Marx: surplus value',
              ],
              right: 1,
              why: 'Durkheim argued that shared rituals create a feeling of belonging and renew the group’s bonds, which he called collective effervescence.',
            },
            {
              do: 'Read the fourth case',
              ask: 'Which founder would say you cannot explain a society’s suicide rate just by listing each person’s private troubles?',
              replies: ['Weber', 'Durkheim', 'Marx'],
              right: 1,
              why: 'Durkheim’s point was that rates are social facts. They vary with integration and regulation, so they need a social explanation.',
            },
          ],
          record: 'In your own words: what question does each founder ask about society? One phrase each.',
          after: 'Marx asks who owns and who gains. Weber asks what it means to them. Durkheim asks what holds it together.',
        },
      },
      {
        say: 'Here is the comparison to copy down.',
        board: {
          title: 'Three founders, side by side',
          lines: [
            'Marx: who owns, who gains → class conflict',
            'Weber: what does it mean, how is it organized → rationalization',
            'Durkheim: what binds people → solidarity, social facts',
            'All three: why did modern society change so fast?',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words, what does each founder think holds society together, or splits it apart?',
          look: ['class', 'conflict', 'meaning', 'rules', 'solidarity'],
          model: 'Marx thinks class conflict over who owns the means of production splits society. Weber thinks meanings and growing rules and efficiency, rationalization, shape it. Durkheim thinks shared beliefs, rituals and interdependence bind people, and that losing them leads to anomie.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Two founders, one case',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, explain how Marx and Durkheim would each explain what happens in a town when its only factory closes.',
          starter: 'A factory closed.',
          tests: [
            { name: 'Names Marx', uses: 'Marx', flags: '' },
            { name: 'Names Durkheim', uses: 'Durkheim', flags: '' },
            { name: 'Marx’s side: owners, workers, capital or class', uses: 'owner|worker|class|capital|profit|proletariat|bourgeoisie', flags: 'i' },
            { name: 'Durkheim’s side: solidarity, anomie, norms or community', uses: 'solidarity|anomie|norm|integrat|community|bonds|ritual', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'One side at a time. Marx: who owns the factory, who sells labor, and how profit and class power explain the closing.',
            'Durkheim: what the factory gave the town, work, routine, bonds. Without it, solidarity weakens and anomie can follow.',
          ],
          solution: 'Marx would look at class. The owners control the factory and closed it to protect profit, while the workers, who own no means of production, lose their wages. He would call this a conflict of interests. Durkheim would ask what bound the town. The factory gave people routines, shared work and a community. Without it, solidarity weakens and norms can fall apart, a condition he called anomie.',
          review: 'A good answer gives Marx’s class and ownership explanation and Durkheim’s solidarity and anomie explanation, each in terms of its own concepts, about the same case.',
          after: 'Same event, two explanations. Neither is the whole truth, and that is how theory works.',
        },
      },
      { say: 'Next time we group these into the three big perspectives and add a few more.' },
    ],
    recap: [
      'Marx: class is your relation to the means of production. Surplus value and alienation explain conflict.',
      'Weber: understand meaning (verstehen). Rationalization builds the “iron cage.” Class, status and party are three kinds of power.',
      'Durkheim: social facts act on us. Mechanical and organic solidarity bind us, and anomie follows when norms fail.',
      'Each asks how modern society holds together or splits, with different tools.',
    ],
    words: [
      { term: 'means of production', means: 'the land, factories and tools used to make goods' },
      { term: 'surplus value', means: 'the value labor adds beyond what it is paid in wages' },
      { term: 'alienation', means: 'being cut off from your work, its product, others and yourself' },
      { term: 'verstehen', means: 'interpretive understanding of the meaning people give their acts' },
      { term: 'rationalization', means: 'the spread of calculation, rules and efficiency through life' },
      { term: 'social fact', means: 'a way of acting that exists outside you and presses on you' },
      { term: 'anomie', means: 'a state of weak or failing norms' },
      { term: 'organic solidarity', means: 'unity that comes from people’s different, linked roles' },
    ],
    homework: {
      deed: 'Read a primary source by one founder and write what surprised you',
      how: 'Read the first section (Bourgeois and Proletarians) of the Communist Manifesto, or the opening of The Protestant Ethic, or the introduction to Suicide. Write half a page: one idea you did not expect and one you disagree with, in your own words.',
      link: 'https://www.marxists.org/archive/marx/works/1848/communist-manifesto/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'soc301-2',
    title: 'Conflict, function and symbols',
    minutes: 14,
    goals: [
      'State the main question and key ideas of functionalism, conflict theory and symbolic interactionism',
      'Apply each perspective to one everyday scene',
      'Name each perspective’s main strength and main criticism',
    ],
    steps: [
      {
        say: 'Last time was three people. Today it is three families of ideas, three lenses. Each one lights up something and leaves something dark.',
        board: {
          title: 'Lesson 2: The Three Perspectives',
          lines: [
            'Functionalism: what keeps society running',
            'Conflict theory: who has power, who gains',
            'Symbolic interactionism: shared meanings',
          ],
        },
      },
      { say: 'A perspective is not a fact to be true or false. It is a set of assumptions and the questions they lead you to ask.' },
      { say: 'Functionalism pictures society as a body. Its parts, the institutions, work together for stability. Spencer, Durkheim and Talcott Parsons built it.' },
      {
        say: 'Robert Merton added a useful pair, which you met in intro.',
        board: {
          title: 'Functionalism',
          lines: [
            'Asks: what does this do for the whole society?',
            'Function: a contribution to stability',
            'Dysfunction: something that disrupts it',
            'Manifest function: openly intended. Latent: unplanned.',
            'Critics: it can excuse the status quo',
          ],
        },
      },
      { say: 'A classic claim: Davis and Moore said in 1945 that unequal pay draws talent to demanding jobs. Melvin Tumin replied that the start is unequal.' },
      { say: 'Tumin also noted that many vital jobs, such as teaching, do not pay much. Notice how a theory invites a critique.' },
      { say: 'Conflict theory starts with Marx. Society is an arena where groups compete for wealth, power and prestige. Order rests on power, not just values.' },
      {
        say: 'It looks for winners and losers, in class, race and gender.',
        board: {
          title: 'Conflict theory',
          lines: [
            'Asks: who benefits? who has the power?',
            'Key ideas: inequality, power, ideology',
            'C. Wright Mills: a power elite (1956)',
            'Rules can protect those who wrote them',
            'Critics: underplays cooperation and shared values',
          ],
        },
      },
      {
        check: {
          ask: 'A state spends far more per student in wealthy districts than in poor ones. Which question comes naturally from conflict theory?',
          replies: [
            'What does this arrangement do to keep the system stable?',
            'What does a good school mean to each student?',
            'How do students label their teachers?',
            'Who gains from this arrangement, and who has the power to keep it?',
          ],
          right: 3,
          why: 'Conflict theory asks who benefits and who holds power. The first question is functionalist and the second and third are interactionist.',
        },
      },
      { say: 'Symbolic interactionism zooms in. Society is built from everyday encounters and shared symbols: words, gestures, logos. Mead and Cooley began it.' },
      {
        say: 'Herbert Blumer, who gave it its name, set out three premises in 1969.',
        board: {
          title: 'Symbolic interactionism',
          lines: [
            '1. We act on the meanings things have for us',
            '2. Meanings come from interaction with others',
            '3. Meanings are changed through interpretation',
            'Asks: what does this mean to the people in it?',
            'Critics: weak on large structures and power',
          ],
        },
      },
      { say: 'W. I. and Dorothy Thomas wrote that situations people define as real are real in their consequences. Merton called it a self-fulfilling prophecy.' },
      { say: 'His example: a false rumor that a bank is failing sends customers to withdraw their money. The panic makes it fail. The belief produced the fact.' },
      { say: 'Erving Goffman compared life to theater in 1959. We perform on a front stage for an audience and relax backstage. Think of a waiter and the kitchen.' },
      {
        check: {
          ask: 'A waiter is cheerful and polished at the tables, then slumps and jokes with coworkers in the kitchen. Which pair of Goffman’s terms fits?',
          replies: [
            'Front stage and back stage',
            'Latent and manifest function',
            'Mechanical and organic solidarity',
            'Surplus value and alienation',
          ],
          right: 0,
          why: 'Goffman’s dramaturgy separates the performance for an audience (front stage) from the place where we drop it (back stage). The other pairs belong to other theorists.',
        },
      },
      { say: 'Howard Becker added labeling: deviance lies partly in the label others apply. William Chambliss (1973) followed two groups of boys with similar acts.' },
      { say: 'The wealthier “Saints” were seen as pranksters. The poorer “Roughnecks” were treated as delinquents. Same acts, different labels, different futures.' },
      {
        lab: {
          title: 'One bookstore, three lenses',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has a college bookstore scene on a card. Three students comment on it. Name each one’s lens.',
          steps: [
            {
              do: 'Read the scene',
              see: 'Textbooks cost $180 each. One student cannot afford hers. Another buys used. A professor assigns his own book. A hoodie with the school logo sells out.',
            },
            {
              do: 'Hear the first student',
              ask: '“Publishers and the bookstore profit while students pay.” Which lens?',
              replies: ['Functionalism', 'Conflict theory', 'Symbolic interactionism'],
              right: 1,
              why: 'It asks who gains and who pays, which is the conflict question about power and interests.',
            },
            {
              do: 'Hear the second student',
              ask: '“Assigned books give everyone the same material so classes can run.” Which lens?',
              replies: ['Functionalism', 'Conflict theory', 'Symbolic interactionism'],
              right: 0,
              why: 'It looks at what the books do for the working of the whole, in a way that keeps the system running. That is the functionalist question.',
            },
            {
              do: 'Hear the third student',
              ask: '“Wearing the school logo makes me feel like I belong here.” Which lens?',
              replies: ['Functionalism', 'Conflict theory', 'Symbolic interactionism'],
              right: 2,
              why: 'It is about what a symbol means to the people using it. Meaning and identity are the interactionist ground.',
            },
            {
              do: 'Think about Chambliss',
              ask: 'Two groups did the same pranks, but only one was punished. Which idea explains why that matters?',
              replies: [
                'Labeling: the same act gets a different meaning depending on who does it',
                'Mechanical solidarity',
                'Alienation from the product of labor',
              ],
              right: 0,
              why: 'Becker’s labeling theory says deviance depends on the label society applies. Labels also follow class and power, so the conflict view adds to it.',
            },
          ],
          record: 'In your own words: what does each lens notice that the other two miss?',
          after: 'None of them is the whole picture. Good analysts switch lenses on purpose.',
        },
      },
      {
        say: 'Here is the whole map.',
        board: {
          title: 'Three perspectives at a glance',
          lines: [
            'Functionalism: macro; order; what keeps it going?',
            'Conflict: macro; power; who gains and who loses?',
            'Interactionism: micro; meaning; what does it mean to them?',
            'Each can explain what the others miss',
          ],
        },
      },
      { note: { prompt: 'Pick an institution you use every day: your phone plan, a gym, a team. Write one question about it from each lens.', example: 'Gym. Function: what does it do for health? Conflict: who profits? Interactionism: what does “regular” mean?' } },
      { pause: PAUSE },
      {
        code: {
          title: 'School uniforms, three ways',
          kind: 'write',
          prompt: 'In 3 to 8 sentences, explain a school’s uniform policy from the functionalist, conflict and interactionist views. Name each view.',
          starter: 'Uniforms are good.',
          tests: [
            { name: 'Gives a functionalist reading (order, stability, function)', uses: 'function|stability|order|cohesion|discipline|equal', flags: 'i' },
            { name: 'Gives a conflict reading (power, inequality, who benefits)', uses: 'power|conflict|inequal|interest|class|benefit|control', flags: 'i' },
            { name: 'Gives an interactionist reading (meaning, symbol, identity)', uses: 'meaning|symbol|identity|interpret|label|interaction', flags: 'i' },
            { name: 'Names the perspectives', uses: 'functional.*conflict|conflict.*functional|interaction', flags: 'i' },
            { name: '3 to 8 sentences', sentences: [3, 8] },
            { name: '45 to 160 words', words: [45, 160] },
          ],
          hints: [
            'Functionalist: what the uniform does for the school as a whole: order, a sense of equality, less distraction.',
            'Conflict: who decides, who bears the cost, and what rules about appearance say about power. Interactionist: what a uniform means to students, and how they use or reshape it.',
          ],
          solution: 'A functionalist would say uniforms help the school run: they reduce distractions, hide differences in income and build a shared identity. A conflict theorist would ask who decided the policy and who pays for it, noting that administrators gain control while families bear the cost. A symbolic interactionist would focus on meaning: what the uniform says to students and teachers, how students adjust or reject it, and how a student labeled as out of uniform may come to see themselves.',
          review: 'A good answer states each perspective’s own question and key idea about the same policy, without mixing them up, and makes no one lens the final word.',
          after: 'Three different questions about one policy. That is the toolbox at work.',
        },
      },
      { say: 'Next time we add newer tools: feminist, critical and modern theories.' },
    ],
    recap: [
      'Functionalism asks what keeps society running. Key terms: function, dysfunction, manifest and latent. Critique: it can excuse the status quo.',
      'Conflict theory asks who gains and who has power. Key terms: inequality, ideology. Critique: it underplays cooperation.',
      'Symbolic interactionism asks what things mean to people. Blumer’s premises, the Thomas theorem, Goffman’s front and back stage, and labeling.',
      'Functionalism and conflict are mostly macro; interactionism is micro. Each shows what the others miss.',
    ],
    words: [
      { term: 'functionalism', means: 'the view that parts of society work together to keep it stable' },
      { term: 'conflict theory', means: 'the view that society is shaped by groups competing over power and resources' },
      { term: 'symbolic interactionism', means: 'the view that society is built from shared meanings made in everyday encounters' },
      { term: 'dysfunction', means: 'a part of society that disrupts its stability' },
      { term: 'self-fulfilling prophecy', means: 'a belief that causes the thing believed to come true' },
      { term: 'dramaturgy', means: 'Goffman’s view of social life as performance, front stage and back stage' },
      { term: 'labeling theory', means: 'the view that deviance depends on the label society applies' },
    ],
    homework: {
      deed: 'Look at one rule you follow through all three lenses',
      how: 'Pick a rule or custom you follow, such as tipping, queuing or dress code. Write three short paragraphs: what it does for the whole (functional), who gains and who pays (conflict), and what it means to those involved (interactionist).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'soc301-3',
    title: 'Modern and critical theories',
    minutes: 14,
    goals: [
      'Say what Du Bois, feminist standpoint theory and intersectionality added',
      'Explain Foucault’s power and Bourdieu’s forms of capital',
      'State the structure and agency question and name a theory that bridges them',
    ],
    steps: [
      {
        say: 'The founders were mostly European men in the 1800s. New questions came as new people entered the field and the world changed. Today: newer tools.',
        board: {
          title: 'Lesson 3: Modern and Critical Theories',
          lines: [
            'Du Bois, feminist and intersectional theory',
            'Foucault on power, Bourdieu on capital',
            'Structure and agency',
          ],
        },
      },
      { say: 'Many of these are called critical theories. They do not only explain society. They ask who benefits from how things are, and aim at change.' },
      { say: 'W. E. B. Du Bois, born in 1868, was the first Black person to earn a Ph.D. at Harvard. He was a pioneer of data-driven sociology.' },
      {
        say: 'In 1899 he surveyed Black residents of Philadelphia door to door.',
        board: {
          title: 'W. E. B. Du Bois',
          lines: [
            'The Philadelphia Negro (1899): door-to-door survey',
            'The Souls of Black Folk (1903)',
            'Double consciousness: seeing yourself through others’ eyes',
            'The color line: race as a central divide',
          ],
        },
      },
      { say: 'In 1903 he wrote that the problem of the twentieth century is the problem of the color line. Double consciousness: measuring yourself by others’ eyes.' },
      { say: 'Feminist theory treats gender as a structure of power, not just a trait. Dorothy Smith’s standpoint theory: knowledge starts where you stand in life.' },
      {
        say: 'Kimberlé Crenshaw, a law professor, coined intersectionality in 1989.',
        board: {
          title: 'Feminist and intersectional theory',
          lines: [
            'Gender is a structure that shapes work, family and law',
            'Standpoint: what you see depends on where you stand',
            'Intersectionality (Crenshaw, 1989): overlapping systems',
            'Her case: Black women fell between race and sex claims',
          ],
        },
      },
      {
        check: {
          ask: 'A Black woman sues an employer. The court treats “race” and “sex” as separate claims, and neither fits her. Crenshaw’s point is that…',
          replies: [
            'Race matters more than gender in every case',
            'Her experience cannot be captured by looking at race alone or gender alone',
            'Courts always side with employers',
            'Gender and race do not matter at work',
          ],
          right: 1,
          why: 'Intersectionality means systems like race and gender overlap, so the combination can create experiences that neither explains by itself.',
        },
      },
      { say: 'Critical race theory began in law, with Derrick Bell and others in the 1970s. It asks how laws that look neutral can reproduce racial inequality.' },
      { say: 'In public debate the name gets used loosely. In scholarship it is a specific set of claims. Read them and judge them on evidence, like any theory.' },
      { say: 'Michel Foucault, a French thinker, said power is not only held by rulers. It works through knowledge, rules and watching (1975).' },
      {
        say: 'He used Bentham’s Panopticon, a prison tower where a guard might be watching.',
        board: {
          title: 'Foucault: power works through watching',
          lines: [
            'Power/knowledge: who defines what is “normal”?',
            'Discipline: schedules, exams, records, ranks',
            'Panopticon: you might be watched, so you watch yourself',
            'Today: cameras, grades, metrics, feeds',
          ],
        },
      },
      { say: 'Pierre Bourdieu argued that capital comes in more forms than money. His book Distinction came out in 1979, and its ideas are widely used on education.' },
      {
        say: 'Learn his four forms and one more word.',
        board: {
          title: 'Bourdieu: forms of capital',
          lines: [
            'Economic: money and property',
            'Cultural: knowledge, credentials, tastes, manners',
            'Social: networks, who you know',
            'Symbolic: prestige that others recognize',
            'Habitus: habits and tastes absorbed from upbringing',
          ],
        },
      },
      {
        check: {
          ask: 'Two students have equal grades. Only one, whose parents are professors, knows how to use office hours and ask for letters. Which idea fits best?',
          replies: [
            'Anomie',
            'Alienation',
            'Bourdieu’s cultural capital',
            'Mechanical solidarity',
          ],
          right: 2,
          why: 'Ease with the unwritten rules of an institution is cultural capital, passed down by upbringing. It helps schooling pay off for those who arrive with it.',
        },
      },
      { say: 'The big open question: structure or agency? Do social structures shape us, or do we shape them? Anthony Giddens said in 1984: both, at once.' },
      { say: 'His idea, structuration: we make society through daily acts, and those acts follow rules structure supplies. Obeying a rule also keeps it alive.' },
      {
        lab: {
          title: 'Match the tool',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned four short cases. Each needs a different modern tool.',
          steps: [
            {
              do: 'Read case one',
              ask: 'School bells, grades and records lead students to watch their own conduct, even with no teacher in the room. Whose idea fits best?',
              replies: ['Bourdieu’s habitus', 'Foucault’s discipline and self-surveillance', 'Du Bois’s color line'],
              right: 1,
              why: 'Foucault argued that power works through routines and the chance of being watched, so people police themselves.',
            },
            {
              do: 'Read case two',
              ask: 'A first-generation student is smart but does not know that “office hours” are for her. Which concept names what she lacks?',
              replies: ['Cultural capital', 'Surplus value', 'Anomie'],
              right: 0,
              why: 'She is missing the unwritten rules of the institution, a form of cultural capital that other students absorbed at home.',
            },
            {
              do: 'Read case three',
              ask: 'A study of a hospital begins by asking the cleaning staff, not the managers, what the place is like. Which idea is this?',
              replies: [
                'Standpoint theory: knowledge depends on where you stand',
                'Rationalization',
                'The Thomas theorem',
              ],
              right: 0,
              why: 'Dorothy Smith’s standpoint idea says starting from less powerful people’s everyday experience can show what the top does not see.',
            },
            {
              do: 'Read case four',
              ask: 'A worker says: “I follow every rule, and my rule-following keeps the company running the way it is.” Which bridge idea is that?',
              replies: [
                'Giddens’s structuration: acts follow rules and also keep them alive',
                'Marx’s alienation',
                'Durkheim’s anomie',
              ],
              right: 0,
              why: 'Structuration says structure shapes our acts and our acts reproduce structure. Neither one comes first.',
            },
          ],
          record: 'In your own words: which of these new tools would you use first on your own campus, and why?',
          after: 'Good theorists carry many tools, and use the one that fits the question.',
        },
      },
      {
        explain: {
          ask: 'Explain the structure and agency question in your own words, with one example.',
          look: ['structure', 'agency', 'choice', 'rules'],
          model: 'Structure is the set of rules, institutions and conditions that shape what people can do. Agency is people’s ability to choose and to act. The question is which one drives social life. For example, a student chooses a major (agency), but costs, family expectations and job markets (structure) limit the choices.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Same grades, different chances',
          kind: 'write',
          prompt: 'In 3 to 6 sentences, use Bourdieu’s cultural capital to explain why two students with the same grades may have different chances in college. Use the term.',
          starter: 'Some students are luckier.',
          tests: [
            { name: 'Uses the term “cultural capital”', uses: 'cultural capital', flags: 'i' },
            { name: 'Gives a concrete example (office hours, letters, knowing rules)', uses: 'office hours|letter|professor|rules|know|navigate|application|internship', flags: 'i' },
            { name: 'Links it to upbringing or background', uses: 'parents|family|upbringing|background|home|grew up|habitus', flags: 'i' },
            { name: 'Says what difference it makes', uses: 'because|so|which|helps|chance|advantage|outcome|opportunit', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 130 words', words: [35, 130] },
          ],
          hints: [
            'Define the term in one sentence: knowledge, skills and manners that pay off in an institution.',
            'Give a concrete example, such as knowing to visit office hours or ask for a letter, and say where that knowledge came from, such as family.',
          ],
          solution: 'Bourdieu used the term cultural capital for the knowledge, habits and manners that help people succeed in an institution. A student whose parents attended college may learn at home to use office hours and ask professors for letters. Another student with equal grades may never have been told these unwritten rules. Because the first student uses them, she gains advantages that grades alone do not show.',
          review: 'A good answer defines cultural capital in Bourdieu’s sense, gives a concrete example tied to family background, and says how it turns into advantage even with equal grades.',
          after: 'Grades are visible capital. Knowing how the place works is the hidden kind.',
        },
      },
      { say: 'Next time you pick theories to explain a real case, and learn when to use which.' },
    ],
    recap: [
      'Du Bois was a pioneer of data in sociology and gave us double consciousness and the color line.',
      'Feminist standpoint theory starts from everyday lives. Crenshaw’s intersectionality says overlapping systems create distinct experiences.',
      'Foucault: power works through knowledge and watching. Bourdieu: capital is economic, cultural, social and symbolic.',
      'Structure and agency: Giddens says each shapes the other. Good theorists carry many tools.',
    ],
    words: [
      { term: 'critical theory', means: 'theory that examines who benefits from society’s arrangements and aims at change' },
      { term: 'double consciousness', means: 'Du Bois’s term for seeing yourself through others’ eyes' },
      { term: 'standpoint theory', means: 'the view that knowledge depends on where you stand in society' },
      { term: 'intersectionality', means: 'the idea that overlapping systems, like race and gender, shape experience together' },
      { term: 'panopticon', means: 'a prison where you might always be watched, Foucault’s image of modern power' },
      { term: 'cultural capital', means: 'knowledge, tastes and manners that pay off in institutions' },
      { term: 'habitus', means: 'habits and tastes absorbed from upbringing, in Bourdieu’s term' },
      { term: 'structure and agency', means: 'the question of whether social structures or personal choices drive life' },
    ],
    homework: {
      deed: 'Find one example of cultural capital in your own education',
      how: 'Think about something that helped you in school because you knew it, such as how to ask a teacher for help. Write half a page: what it was, where you learned it, and who might not have had the chance to learn it.',
      link: 'https://www.britannica.com/biography/Pierre-Bourdieu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'soc301-4',
    title: 'Applying theory to a real case',
    minutes: 14,
    goals: [
      'Use a five-step method to apply theory to a case',
      'Read one case through three theories and say what each can and cannot explain',
      'Choose the theory that fits a given question',
    ],
    steps: [
      {
        say: 'Last lesson. Theories are a toolbox, and a toolbox is useless if you only memorize the names. Today you use them, on a case from our own time.',
        board: {
          title: 'Lesson 4: Applying Theory',
          lines: [
            'A five-step method',
            'A real case: working from home after 2020',
            'Choosing the right tool',
          ],
        },
      },
      {
        say: 'Here is a method you can use on any case.',
        board: {
          title: 'Five steps',
          lines: [
            '1. State the case in plain facts',
            '2. Say what you want explained',
            '3. Pick theories whose concepts fit; state each one’s prediction',
            '4. Check against evidence',
            '5. Say what each explains and what it misses',
          ],
        },
      },
      { say: 'Step one, the facts. In spring 2020 millions of U.S. workers began working from home almost overnight. Later employers asked them back. Many resisted.' },
      { say: 'Not every job could move. Work done on a computer could. Nursing, retail and delivery could not. Keep that in mind.' },
      { say: 'Step two, the question. “Is remote work good?” is a judgment no theory answers. Better: why did the move happen, and why is it still argued over?' },
      { say: 'Step three. A functionalist reads it as adaptation: a shock hit, technology allowed another way, and institutions rearranged to keep running.' },
      { say: 'It also predicts dysfunctions. Informal mentoring and chance talks are latent functions of an office. They may weaken when no one shares a room.' },
      { say: 'A conflict theorist reads it as bargaining over power. Return-to-office rules look like employers reasserting control. Pushback depends on leverage.' },
      { say: 'Conflict theory also sees a new line of inequality. Higher-paid workers could mostly work from home. Many lower-paid workers could not.' },
      { say: 'An interactionist asks what “being at work” means. On a video call your front stage includes your bedroom. Managers may read visibility as effort.' },
      {
        say: 'Now the three readings side by side.',
        board: {
          title: 'Remote work: three readings',
          lines: [
            'Function: society adapted so production could continue',
            'Conflict: employers and workers bargain over power',
            'Interaction: what counts as “present” or committed?',
            'Weber adds: monitoring software, rationalization',
            'Each predicts different evidence',
          ],
        },
      },
      {
        check: {
          ask: 'Suppose a study finds that workers in tight labor markets win more remote days than workers in loose ones. Which reading does it best support?',
          replies: [
            'Functionalism: institutions always settle on the best arrangement',
            'Symbolic interactionism, because meaning decides everything',
            'Neither, since evidence cannot test a theory',
            'Conflict theory: outcomes follow bargaining power',
          ],
          right: 3,
          why: 'If more leverage brings more of what workers want, outcomes track power. That is the conflict reading’s prediction. Theories are tested through the predictions they generate.',
        },
      },
      { say: 'Merton called these middle-range theories: between grand schemes and plain description. You test the small claims they predict, not the whole view.' },
      { say: 'The strongest explanations often use more than one theory. The skill is to say which part each one explains, and what it leaves unexplained.' },
      {
        say: 'A quick guide to choosing a tool.',
        board: {
          title: 'Choosing a theory',
          lines: [
            'Order, institutions, what a custom does → functionalism',
            'Inequality, power, who wins → conflict (or Marx)',
            'Meaning, identity, labels, performance → interactionism',
            'Rules and efficiency → Weber. Watching and norms → Foucault',
            'Who gets ahead by background → Bourdieu',
          ],
        },
      },
      {
        check: {
          ask: 'Which question is best answered by symbolic interactionism?',
          replies: [
            'Which industries lost the most jobs to automation?',
            'How do managers decide who looks committed on video calls?',
            'Who owns the largest software companies?',
            'How does remote work change a city’s tax revenue?',
          ],
          right: 1,
          why: 'It asks how people interpret signals, like presence and visibility, in face-to-face and screen encounters. The others are about industries, ownership and finances.',
        },
      },
      {
        lab: {
          title: 'Pick the tool',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned five scenarios. For each, choose the theory that fits the question being asked.',
          steps: [
            {
              do: 'Read scenario one',
              ask: 'A town holds a big festival every year. “What does it do for the town?” Which theory?',
              replies: [
                'Functionalism and Durkheim: rituals renew solidarity',
                'Marx’s class conflict',
                'Foucault’s panopticon',
              ],
              right: 0,
              why: 'The question is about what a custom does for the group’s unity. That is Durkheim and the functionalist tradition.',
            },
            {
              do: 'Read scenario two',
              ask: 'Gig drivers and a delivery company fight over pay rules. “Who has the power, and who gains?” Which theory?',
              replies: ['Conflict theory', 'Functionalism', 'Symbolic interactionism'],
              right: 0,
              why: 'Competing interests and bargaining power are the heart of conflict theory.',
            },
            {
              do: 'Read scenario three',
              ask: 'Two roommates come to treat a cluttered desk as “fine” or “a mess.” “How does that meaning arise?” Which theory?',
              replies: ['Conflict theory', 'Symbolic interactionism', 'Weber’s rationalization'],
              right: 1,
              why: 'Meanings are built through interaction, as Blumer said. Roommates negotiate what things mean.',
            },
            {
              do: 'Read scenario four',
              ask: 'Cameras in a warehouse change how workers act even when no one watches the feed. Which idea?',
              replies: [
                'Foucault: the chance of being watched makes people police themselves',
                'Durkheim’s mechanical solidarity',
                'Bourdieu’s social capital',
              ],
              right: 0,
              why: 'The panopticon idea: uncertain watching produces self-discipline. The camera works even when no one is looking.',
            },
            {
              do: 'Read scenario five',
              ask: 'Two equally qualified applicants differ in who has family contacts at the firm. Which idea fits?',
              replies: [
                'Anomie',
                'Bourdieu’s social capital: networks that pay off',
                'Goffman’s front stage',
              ],
              right: 1,
              why: 'Who you know is social capital, which turns into advantage even when qualifications are equal.',
            },
          ],
          record: 'In your own words: how did you decide which theory fit each scenario? What clue words helped?',
          after: 'Clue words in the question usually point to the tool: gains, power, meaning, watching, background.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is it better to say what a theory cannot explain?',
          look: ['limit', 'miss', 'evidence', 'honest'],
          model: 'Every theory lights up some things and leaves others dark. Saying what it cannot explain keeps you honest, shows where another theory is needed, and lets readers judge how far the claim reaches. A theory presented as covering everything usually explains little.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Self-checkout, two theories',
          kind: 'write',
          prompt: 'In 4 to 8 sentences, explain the spread of self-checkout lanes using two theories from this class. Name them, say what each explains, and one thing each misses.',
          starter: 'Self-checkout is convenient.',
          tests: [
            { name: 'Names at least two theories or theorists', count: 'function|conflict|interaction|symbolic|Weber|Marx|Durkheim|Foucault|Bourdieu|Goffman|rationaliz', min: 2, flags: 'i' },
            { name: 'Mentions self-checkout', uses: 'self-checkout|self checkout', flags: 'i' },
            { name: 'Says what a theory misses or cannot explain', uses: 'miss|cannot|can’t|does not explain|doesn’t explain|overlook|less able|ignores|leaves out', flags: 'i' },
            { name: 'Uses a concept (labor, efficiency, power, meaning, norms…)', uses: 'labor|efficien|power|meaning|norm|cost|jobs|workers|rationaliz|unpaid', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '45 to 170 words', words: [45, 170] },
          ],
          hints: [
            'Pick two lenses, for example Weber’s rationalization (efficiency, calculation) and conflict theory (who gains, whose labor is replaced or shifted to the customer).',
            'For each one say what it explains and one thing it misses, such as how customers feel about doing the work themselves.',
          ],
          solution: 'Weber’s idea of rationalization explains why stores adopted self-checkout: it makes checkout more efficient and easier to measure and control. It misses how people feel about the change. Conflict theory asks who gains. Stores save on labor and shift unpaid work to customers, and fewer cashier jobs exist. It explains the interests at stake but may overlook that many customers prefer the speed and choose the lanes.',
          review: 'A good answer applies two named theories to the case with their own concepts, says what each explains, and names a real limit of each.',
          after: 'Two lenses, each honest about its blind spot. That is what a good theoretical explanation sounds like.',
        },
      },
      { say: 'That is SOC 301. You now have tools, and a method for picking among them. Use them on the next news story you read.' },
    ],
    recap: [
      'Method: state the facts, say what to explain, pick theories and their predictions, check evidence, say what each explains and misses.',
      'The same case reads differently by lens: functionalism sees adaptation, conflict sees bargaining and inequality, interaction sees meaning.',
      'Theories are tested through the small predictions they generate, not whole at once. The best explanations combine them honestly.',
      'Choose by the question: order, power, meaning, watching, background.',
    ],
    words: [
      { term: 'middle-range theory', means: 'a theory of a limited area that can be tested with evidence' },
      { term: 'prediction', means: 'what a theory says should be found if it is right' },
      { term: 'latent function', means: 'an unplanned, often unnoticed benefit of an institution' },
      { term: 'social capital', means: 'the advantages that come from your networks and connections' },
      { term: 'theoretical lens', means: 'a theory used as a way of looking at a case' },
    ],
    homework: {
      deed: 'Apply two theories to one real news story and write it up',
      how: 'Choose a current story about work, school or your town. In one page: state the facts, say what you want explained, apply two theories with their predictions, and say what each explains and misses. Name at least one piece of evidence you would want to check.',
    },
  },
  {
    id: 'soc301-5',
    title: 'Reading theory without drowning',
    minutes: 14,
    goals: [
      'Pull the claim, key terms and missing evidence out of a hard passage',
      'Summarize a passage in your own words without turning it into a verdict',
      'Read an old text on its own terms while still judging its argument',
    ],
    steps: [
      {
        say: 'Unit one gave you the tools. Unit two is practice, and it starts with the hardest skill: reading theory. Most people drown in it. You will not.',
        board: {
          title: 'Lesson 5: Reading Theory',
          lines: [
            'Find the claim',
            'Mark the key terms',
            'Ask what evidence is given',
            'Say it again in your own words',
          ],
        },
      },
      { say: 'Theory is dense because it is compressed. One paragraph can hold a whole argument. You do not read it like a news story. You work through it.' },
      { say: 'Do not start on page one and grind. Read the introduction and the conclusion first. They usually state the claim outright. Then skim the headings.' },
      {
        say: 'Then read with four questions in the margin.',
        board: {
          title: 'Four margin questions',
          lines: [
            '1. What is the claim? (one sentence)',
            '2. Which words carry the argument? Underline them.',
            '3. What evidence or example backs it?',
            '4. Who or what is it arguing against?',
            'Then: say it in one sentence, in your own words',
          ],
        },
      },
      { say: 'Let me show you on a short passage. I wrote it myself as a plain paraphrase of the kind of argument Weber made. It is not a quotation.' },
      {
        say: 'Read it once, then we take it apart.',
        board: {
          title: 'Practice passage (a paraphrase)',
          lines: [
            'More tasks are run by written rules and numbers.',
            'Rules make work predictable and look fair.',
            'But people inside may feel the rules now decide what counts.',
            'So efficiency can cost judgment and meaning.',
          ],
        },
      },
      { say: 'The claim is in the last line: efficiency through rules has a cost, which is judgment and meaning. The first three lines build up to it.' },
      { say: 'Key terms: written rules, predictable, efficiency, judgment. In unit one you learned the one word for this whole process, rationalization.' },
      { say: 'Evidence: there is none. The passage asserts. A real author gives examples or data. Noticing that gap is part of reading well.' },
      {
        check: {
          ask: 'You have a 30-page theory article and 20 minutes. What should you read first?',
          replies: [
            'The reference list',
            'The middle pages, where the details are',
            'The introduction and conclusion, then the headings',
            'Page one, word by word, without skipping',
          ],
          right: 2,
          why: 'Authors state their claim up front and again at the end. Read those first, then the headings, and you know what the middle is trying to prove.',
        },
      },
      { say: 'The most common mistake is mixing up describing with approving. “Rules cost people judgment” is a description. It is not “rules are evil.”' },
      {
        say: 'A summary should say what the author argues, not how you feel about it.',
        board: {
          title: 'Mistakes readers make',
          lines: [
            'Quoting lines you cannot restate',
            'Turning a description into a verdict',
            'Reading old words by today’s meaning',
            'Skipping the part that disagrees with you',
          ],
        },
      },
      {
        check: {
          ask: 'A classmate summarizes the passage: “The author hates rules and wants offices without them.” What is wrong with that summary?',
          replies: [
            'Nothing. A summary should show the author’s feelings',
            'It is too short to be a summary',
            'It leaves out the numbers',
            'It turns a described trade-off into a verdict the passage never gives',
          ],
          right: 3,
          why: 'The passage says rules bring predictability and also cost judgment. It describes a tension. A good summary keeps both sides and adds no opinion the author did not state.',
        },
      },
      { say: 'Old texts add a second problem. Du Bois wrote in 1903, Durkheim in 1897. Some of their words are dated now, and some claims have been corrected.' },
      { say: 'Do not throw the book out, and do not pretend the words are fine. Read the term as its time used it, flag it, and judge the argument on its merits.' },
      {
        check: {
          ask: 'A text from 1903 uses a word for a group of people that we no longer use. What is the best way to handle it?',
          replies: [
            'Assume the author meant it exactly as we would today',
            'Quietly swap in a modern word and say nothing',
            'Throw the whole text out as worthless',
            'Read it in its time, note that it is outdated, and judge the argument itself',
          ],
          right: 3,
          why: 'Reading in context keeps you accurate. Flagging the word keeps you honest. Judging the argument on its merits lets you keep what still holds and drop what does not.',
        },
      },
      {
        lab: {
          title: 'Take a passage apart',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned one short passage. We will pull out the claim, the key terms and what is missing, one step at a time.',
          steps: [
            {
              do: 'Read the passage',
              see: 'It says: “Schools now sort children into tracks early. Each track teaches different habits. By adulthood the habits match different jobs.”',
            },
            {
              do: 'Find the claim',
              ask: 'Which sentence is the claim in one line?',
              replies: [
                'Schools are bad places',
                'Early tracking teaches different habits that line up with different jobs',
                'Children enjoy tracks',
              ],
              right: 1,
              why: 'The claim connects the three sentences: tracking, then habits, then jobs. It says nothing about whether schools are good or bad.',
            },
            {
              do: 'Mark the key terms',
              ask: 'Which words carry the argument and deserve underlining?',
              replies: [
                'tracks, habits, jobs',
                'now, early, adulthood',
                'children, schools, teaches',
              ],
              right: 0,
              why: 'Tracks, habits and jobs are the links in the chain. The other sets are ordinary words that do not carry the claim.',
            },
            {
              do: 'Ask what is missing',
              ask: 'What is the best question to put to the author?',
              replies: [
                'How long is the passage?',
                'What evidence shows tracked students end up in different jobs?',
                'Why do schools exist?',
              ],
              right: 1,
              why: 'The passage asserts a chain without any evidence. A good reader asks what would show the chain is real.',
            },
          ],
          record: 'In your own words: which of the four margin questions is hardest for you, and why?',
          after: 'Claim, key terms, missing evidence. Do those three on any hard text and you are no longer drowning.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should a summary of a theory leave out whether you agree with it?',
          look: ['describe', 'author', 'opinion', 'fair', 'verdict'],
          model: 'A summary says what the author argues so a reader can judge it. If my opinion is mixed in, the reader cannot tell the author’s claim from my reaction. I can give my own view afterward, clearly marked as mine.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Summarize the passage',
          kind: 'write',
          prompt: 'The practice passage says: more tasks run by written rules and numbers; rules make work predictable; people may feel rules now decide what counts; efficiency can cost judgment and meaning. In 3 to 5 sentences, give the claim, name the key idea, and say what evidence is missing.',
          starter: 'The passage says rules are bad.',
          tests: [
            { name: 'States the claim: efficiency or rules cost judgment or meaning', uses: 'judgment|meaning', flags: 'i' },
            { name: 'Mentions rules or efficiency', uses: 'rules|efficien', flags: 'i' },
            { name: 'Names the key idea (Weber or rationalization)', uses: 'rationaliz|Weber|iron cage', flags: 'i' },
            { name: 'Says what evidence is missing', uses: 'evidence|example|data|proof|support', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '30 to 110 words', words: [30, 110] },
          ],
          hints: [
            'Start with the claim in your own words: efficiency through rules has a cost, which is judgment and meaning. Do not add whether you agree.',
            'Then name the idea (rationalization, Weber) and end with what you would ask: what evidence shows people really lose judgment?',
          ],
          solution: 'The passage argues that running work by written rules and numbers makes it predictable but can cost people their judgment and sense of meaning. This is close to what Weber called rationalization. The author describes a trade-off and does not say rules should be removed. The passage gives no example or data, so I would ask what evidence shows that workers really lose judgment when rules grow.',
          review: 'A good summary states the trade-off claim without adding the writer’s opinion, names rationalization, and says the passage offers no evidence.',
          after: 'That is a summary a professor would accept: the claim, the idea, and one honest gap.',
        },
      },
      { say: 'Your habit from now on: four margin questions, then one sentence in your own words. You will use it all the way through this unit.' },
    ],
    recap: [
      'Read the introduction and conclusion first. They state the claim. Then skim the headings and read with four margin questions.',
      'A summary describes what the author argues. Keep trade-offs as trade-offs and keep your opinion out of it.',
      'Notice when a passage gives no evidence. Asking what would show the claim is true is a reader’s main skill.',
      'Read old texts in their time, flag outdated words, and judge the argument on its merits.',
    ],
    words: [
      { term: 'claim', means: 'the main point an author argues for' },
      { term: 'key term', means: 'a word that carries the argument and needs a clear meaning' },
      { term: 'primary source', means: 'the original text by the theorist, not a summary of it' },
      { term: 'paraphrase', means: 'restating an idea in your own words without changing its meaning' },
      { term: 'trade-off', means: 'a gain that comes with a cost' },
    ],
    homework: {
      deed: 'Read one page of a theorist and fill in the four margin questions',
      how: '1. Choose one page of a primary source: Du Bois, Durkheim, Weber or Marx. A free copy of The Souls of Black Folk is on Project Gutenberg.\n2. Read the first and last paragraphs, then the page.\n3. On paper write: the claim in one sentence, three key terms, the evidence given, and who the author argues against.\n4. Add a two-sentence summary in your own words with no opinion in it. Keep the page of notes.',
      link: 'https://www.gutenberg.org/',
    },
  },

  {
    id: 'soc301-6',
    title: 'Claim, concept, evidence, limit',
    minutes: 14,
    goals: [
      'Write an analytic paragraph that uses a concept instead of name-dropping',
      'Spot the common flaws in theory writing: decoration, vagueness and “society” as an actor',
      'Revise a weak paragraph into a strong one',
    ],
    steps: [
      {
        say: 'You can read theory now. Today you write it. A paragraph that uses a theory well has four parts, and most student writing is missing at least two.',
        board: {
          title: 'Lesson 6: The Theory Paragraph',
          lines: [
            'Claim: what you say is happening',
            'Concept: the idea that explains it',
            'Evidence: what you observed',
            'Limit: what the idea does not explain',
          ],
        },
      },
      { say: 'Here is a small case. A neighborhood café posts a sign: “No laptops from 11 to 2.” Some regulars grumble. Let us write about it.' },
      {
        say: 'First the weak version, the one you probably wrote in your first year.',
        board: {
          title: 'A weak paragraph',
          lines: [
            'Marx would say this is about class.',
            'Durkheim would say it is about norms.',
            'Goffman would say it is about roles.',
            'All these theories explain the sign.',
          ],
        },
      },
      { say: 'It names three thinkers and explains nothing. This is name-dropping. Remove the names and you learn nothing about the café.' },
      {
        say: 'Now the strong version. Each sentence has a job.',
        board: {
          title: 'A strong paragraph',
          lines: [
            'Claim: The sign is the owner setting rules for shared space.',
            'Concept: conflict theory: interests clash over the room.',
            'Evidence: owners want tables to turn; laptop users stay.',
            'Limit: It cannot say why many regulars obey without complaint.',
          ],
        },
      },
      { say: 'See the difference. The concept does work: it points at who gains and loses. The evidence is something you could see in the café.' },
      { say: 'The limit is not an apology. It is a mark of an expert. It tells the reader where this lens stops and where another, like interaction, could pick up.' },
      {
        check: {
          ask: 'In the strong paragraph, which sentence is the limit?',
          replies: [
            'The sign is the owner setting rules for shared space',
            'Owners want tables turning at lunch',
            'It cannot say why many regulars obey without complaint',
            'Interests clash over who uses the room',
          ],
          right: 2,
          why: 'The limit says what the concept leaves unexplained. The others state the claim, the evidence and the concept.',
        },
      },
      { say: 'Why does this matter? Because a reader can only check what is specific. Vague writing cannot be wrong, and so it cannot teach anything either.' },
      { say: 'Watch for one flaw in particular: treating “society” as a person. “Society wants us to be thin” has no one doing the wanting. Name the actors.' },
      {
        say: 'Better: “Advertisers and media companies profit from selling an ideal body.” Now there is someone to check.',
        board: {
          title: 'Common flaws',
          lines: [
            'Name-dropping: theorists with no explanation',
            '“Society” as an actor: who exactly?',
            'Claims no evidence could ever contradict',
            'Always, never, everyone, no one',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence has the “society as an actor” flaw?',
          replies: [
            'Society decided that schools should start at eight.',
            'School boards voted to start at eight, citing bus schedules.',
            'Parents and teachers argued over the start time.',
            'Bus costs shaped the district’s decision.',
          ],
          right: 0,
          why: 'Society is not a person and does not decide. The other sentences name actors you could interview or check: boards, parents, teachers, costs.',
        },
      },
      { say: 'Last flaw: a claim nothing could contradict. “Everything is about power” fits every case, so it explains none. Say what would surprise you.' },
      {
        lab: {
          title: 'Edit the paragraph',
          at: 1,
          intro: 'Back to the survey wall. Priyanka pinned a weak paragraph about a library’s new quiet floor. Fix it one problem at a time.',
          steps: [
            {
              do: 'Read the draft',
              see: 'It says: “Society wants people to be quiet. Durkheim would agree. Norms are important everywhere.”',
            },
            {
              do: 'Fix the actor',
              ask: 'Which rewrite gives “society” a checkable actor?',
              replies: [
                'Society values quiet very strongly.',
                'The library staff set a quiet-floor rule after students complained about noise.',
                'People in general like quiet.',
              ],
              right: 1,
              why: 'Library staff and students are actors you could ask. “Society” and “people in general” cannot be checked.',
            },
            {
              do: 'Add the concept',
              ask: 'Which sentence uses Durkheim’s idea to explain the rule?',
              replies: [
                'Durkheim would agree.',
                'A shared norm of quiet, backed by small sanctions like a glance.',
                'Durkheim wrote about suicide.',
              ],
              right: 1,
              why: 'A norm, its sanctions and what it does for the group is the concept doing work. The others only drop a name.',
            },
            {
              do: 'Add a limit',
              ask: 'Which limit is honest and specific?',
              replies: [
                'There may be other explanations.',
                'This idea does not say why some students ignore the rule.',
                'Theories have limits.',
              ],
              right: 1,
              why: 'A real limit names a specific thing the lens cannot explain. Vague limits like “other explanations” tell the reader nothing.',
            },
          ],
          record: 'In your own words: what is the difference between naming a theorist and using a concept?',
          after: 'Actor, concept, limit. Fix those three and a vague paragraph becomes an analysis.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist of four things to check before you hand in a paragraph that uses a theory.',
          example: 'Does it have a claim, a named concept that does work, one piece of evidence, and one limit?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Fix the weak paragraph',
          kind: 'write',
          prompt: 'Rewrite this weak paragraph in 4 to 6 sentences: “Society wants people to shop. Marx would say it is about class. Consumerism is everywhere.” Pick one real case, such as a store’s loyalty app, and give a claim, one concept, some evidence and a limit.',
          starter: 'Society wants people to shop.',
          tests: [
            { name: 'Names a concept (conflict, norm, status, rationalization, alienation…)', uses: 'conflict|norm|status|rationaliz|alienation|interest|power|surplus|meaning|label', flags: 'i' },
            { name: 'Gives evidence you could observe (a store, app, price, customer…)', uses: 'store|app|price|customer|discount|points|coupon|sale|owner', flags: 'i' },
            { name: 'States a limit', uses: 'limit|cannot|can’t|does not explain|doesn’t explain|misses|less able', flags: 'i' },
            { name: 'Does not use “society” as the one who acts', lacks: '[Ss]ociety (wants|decides|says|thinks|believes)', flags: '' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 140 words', words: [45, 140] },
          ],
          hints: [
            'Choose one case, for example a grocery store’s points app. Say who set it up and why: the store’s owners, not “society.”',
            'Use one concept (for example, conflict theory: the store gains data and sales while customers get small discounts), give one thing you could see, and end with what the concept cannot explain.',
          ],
          solution: 'A grocery chain’s points app is a way for the store’s owners to gain customers’ loyalty and data. Conflict theory helps because it asks who gains: the store collects purchase records and repeat sales, while customers receive small discounts. You could check this by comparing the discount a customer gets with the value of the data the store keeps. The concept cannot explain why many customers enjoy the app and use it by choice. For that, an interaction view of what “a good deal” means to shoppers would help.',
          review: 'A good rewrite names real actors, uses one concept to do explanatory work, offers observable evidence, and ends with a specific limit.',
          after: 'Claim, concept, evidence, limit. That is the paragraph you will write for the rest of your career.',
        },
      },
      { say: 'Keep that four-part frame on a card by your desk. In the next lesson we turn a concept into something you can actually test.' },
    ],
    recap: [
      'A good theory paragraph has a claim, a concept that does work, evidence you could observe, and a specific limit.',
      'Name-dropping lists thinkers and explains nothing. Use a concept to point at who gains, what binds or what it means.',
      'Name actors instead of “society,” and avoid claims that no evidence could contradict.',
      'A limit shows expertise. It names one thing the lens cannot explain.',
    ],
    words: [
      { term: 'name-dropping', means: 'naming theorists without using their ideas to explain anything' },
      { term: 'concept', means: 'an idea that names a pattern and lets you spot it in a case' },
      { term: 'evidence', means: 'what you observed or measured that bears on a claim' },
      { term: 'limit', means: 'something a theory or study cannot explain' },
      { term: 'actor', means: 'a person or group that actually does something and can be checked' },
    ],
    homework: {
      deed: 'Write one four-part theory paragraph about a place you know',
      how: '1. Pick a small rule or change at a place you know: a sign, a new app, a schedule change at work or school.\n2. Write one paragraph of 4 to 6 sentences with a claim, one named concept that does work, one thing you observed, and one specific limit.\n3. Read it aloud and underline any place where “society” or “people” acts. Replace each with a real actor.\n4. Save the paragraph where you can find it. You will reuse it.',
    },
  },

  {
    id: 'soc301-7',
    title: 'From theory to testable predictions',
    minutes: 14,
    goals: [
      'Turn a concept into a prediction that evidence could contradict',
      'Choose a measurable indicator for an idea like social capital',
      'Compute a gap between two groups and name a rival explanation',
    ],
    steps: [
      {
        say: 'A theory you cannot test is a mood. Today we make theory earn its keep. We turn an idea into a prediction, then check it against numbers.',
        board: {
          title: 'Lesson 7: Testing a Theory',
          lines: [
            'Concept → prediction',
            'Choose an indicator you can measure',
            'Compare groups and compute the gap',
            'Ask what else could explain it',
          ],
        },
      },
      { say: 'Start with a concept from last unit: Bourdieu’s cultural capital, the habits and know-how that schools and workplaces quietly reward.' },
      {
        say: 'A concept is too big to measure directly. You pick an indicator and make a prediction in the form “if the theory is right, we should see…”.',
        board: {
          title: 'From concept to prediction',
          lines: [
            'Concept: cultural capital helps in school',
            'Indicator: visits to a professor’s office hours',
            'Groups: first-generation vs not first-generation',
            'Prediction: first-generation students visit less',
          ],
        },
      },
      { say: 'Indicators are always imperfect. Office hours are one sign of knowing how college works, not the whole thing. Say so, and move on.' },
      { say: 'Here is made-up data. A survey of 200 students: 80 are first-generation, meaning neither parent finished a four-year degree, and 120 are not.' },
      { say: 'Of the 80 first-generation students, 16 went to office hours this term. Of the 120 others, 42 did. Rates, not raw counts, make the groups comparable.' },
      {
        solve: {
          title: 'The first-generation rate',
          prompt: 'In the made-up survey, 16 of the 80 first-generation students went to office hours. What percent is that?',
          answer: 20,
          unit: '%',
          accept: ['20%', '20 percent'],
          hints: [
            'Divide the visitors by the group: 16 ÷ 80.',
            '16 ÷ 80 = 0.2. Multiply by 100 to get a percent.',
          ],
          solution: '16 ÷ 80 = 0.20, which is 20%.',
          after: 'Twenty percent of first-generation students visited.',
        },
      },
      {
        solve: {
          title: 'The gap between the groups',
          prompt: 'Of the 120 students who are not first-generation, 42 went to office hours. That is 35%. How many percentage points higher is that than the first-generation rate of 20%?',
          answer: 15,
          unit: 'points',
          accept: ['15 points', '15 percentage points', '15%'],
          hints: [
            'Subtract the two rates: 35 minus 20.',
            'Differences between percentages are in “percentage points,” not percent.',
          ],
          solution: '42 ÷ 120 = 35%. 35 − 20 = 15 percentage points.',
          after: 'A 15-point gap in the predicted direction. The theory survived this one test.',
        },
      },
      {
        check: {
          ask: 'The gap matches the prediction. Does that prove cultural capital is the cause?',
          replies: [
            'Yes, the numbers match so the theory is proven',
            'No. A rival, like first-generation students working more hours, could also cause the gap',
            'Yes, because the sample is 200 students',
            'No. A gap of 15 points is too small to matter',
          ],
          right: 1,
          why: 'Data that fit a prediction support a theory but never prove it. Always ask what else could produce the same numbers, such as less free time.',
        },
      },
      { say: 'This is the rival explanation habit. Write down one other story that would give the same pattern, then ask what data could tell them apart.' },
      {
        say: 'Here you can separate them: compare students with similar work hours. If the gap stays, time is not the whole story.',
        board: {
          title: 'Testing a rival explanation',
          lines: [
            'Rival: work hours, not cultural capital',
            'Check: compare first-gen and not within the same hours',
            'Gap stays → rival is not the whole story',
            'Gap shrinks to zero → rival explains it',
          ],
        },
      },
      {
        check: {
          ask: 'You want to measure “social capital” in a job search. Which indicator is the best choice?',
          replies: [
            'How happy people say they are',
            'How many people each person could call for a referral at a company',
            'Their total income last year',
            'How many hours they spend online',
          ],
          right: 1,
          why: 'Social capital is advantage that comes from connections. The number of useful contacts is a direct sign of it. Happiness and income are about other things.',
        },
      },
      {
        say: 'Before you collect any data, check your prediction against this short list.',
        board: {
          title: 'A good prediction',
          lines: [
            'Has a direction: more, less, higher, lower',
            'Names the groups or times to compare',
            'Says what result would count against it',
            'Uses a number you can really get',
          ],
        },
      },
      { say: 'Notice that a prediction has a direction. “First-generation students visit less” could be wrong. If they visited more, the theory would be in trouble.' },
      { say: 'That risk is what makes a prediction useful. A claim that would fit any numbers, high or low, is not a prediction at all.' },
      {
        explain: {
          ask: 'In your own words, what is an indicator, and why does a good prediction need a direction?',
          look: ['measure', 'concept', 'direction', 'wrong', 'evidence'],
          model: 'An indicator is something you can measure that stands in for a bigger concept. A prediction needs a direction, such as higher or lower, so the data could show it wrong. If any result would fit, the claim tells you nothing.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the prediction',
          kind: 'write',
          prompt: 'Pick one concept (for example social capital, alienation or anomie). In 4 to 6 sentences name an indicator, state a prediction with a direction, name two groups to compare, and give one rival explanation.',
          starter: 'Social capital matters for jobs.',
          tests: [
            { name: 'Says “indicator”, “measure” or “measured”', uses: 'indicator|measure', flags: 'i' },
            { name: 'States a direction (more, less, higher, lower)', uses: 'more|less|higher|lower|fewer|greater', flags: 'i' },
            { name: 'Names two groups to compare', uses: ' vs | versus |compare|between|than', flags: 'i' },
            { name: 'Gives a rival explanation', uses: 'rival|alternative|other explanation|instead|could also|another', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Choose one concept and one indicator, for example social capital measured by the number of people who could refer you for a job.',
            'Say which group should have more of it, compare two groups, and end with another explanation that could give the same pattern.',
          ],
          solution: 'I will test social capital in job searching. The indicator is how many people a student could ask for a job referral, which I can measure with a short survey. My prediction is that students with more contacts will get more interviews than students with fewer. I will compare students with more than five contacts to students with fewer than five. A rival explanation is that students with more contacts also have stronger grades, so grades could explain the gap instead.',
          review: 'A good answer picks a measurable indicator, makes a prediction with a direction, compares two groups, and names a rival explanation.',
          after: 'Indicator, direction, comparison, rival. That is how an idea becomes a test.',
        },
      },
      { say: 'In the next lesson we look at the mistakes that sink these arguments, and how to compare theories fairly.' },
    ],
    recap: [
      'To test a concept, pick an indicator you can measure and state a prediction with a direction that data could contradict.',
      'Use rates, not raw counts, and compute the gap in percentage points between groups.',
      'Data that fit a prediction support a theory but do not prove it. Always name a rival explanation.',
      'A claim that would fit any result is not a prediction.',
    ],
    words: [
      { term: 'indicator', means: 'something measurable that stands in for a bigger concept' },
      { term: 'prediction', means: 'what you expect to find if a theory is right' },
      { term: 'rival explanation', means: 'another story that could produce the same pattern' },
      { term: 'percentage point', means: 'the unit for the gap between two percentages' },
      { term: 'first-generation student', means: 'a student whose parents did not complete a four-year degree' },
    ],
    homework: {
      deed: 'Turn one idea from class into a prediction and a rival',
      how: '1. Pick one concept from this class and a question about your own school, job or town.\n2. Write: the indicator you would measure, your prediction with a direction, the two groups to compare, and one rival explanation.\n3. Find one real number that bears on it, such as a rate from your school’s public fact page or the U.S. Census Bureau.\n4. Compute the gap in percentage points and write two sentences about what it does and does not show.',
      link: 'https://data.census.gov/',
    },
  },

  {
    id: 'soc301-8',
    title: 'Fair comparison and common errors',
    minutes: 14,
    goals: [
      'Name the standard strengths and criticisms of each of the three perspectives',
      'Spot four common reasoning errors in theory-based arguments',
      'Critique a flawed argument fairly without a straw man',
    ],
    steps: [
      {
        say: 'You can read, write and test. Practice ends with the hardest skill: judging arguments, including your own, fairly.',
        board: {
          title: 'Lesson 8: Judging Fairly',
          lines: [
            'Strengths and criticisms of each lens',
            'Four common errors',
            'Critiquing without a straw man',
          ],
        },
      },
      { say: 'Start with fairness. Every perspective has a real strength and a real, known criticism. If you can state both, you understand it.' },
      {
        say: 'Here they are on one board.',
        board: {
          title: 'Strength and criticism',
          lines: [
            'Functionalism: shows how parts fit / can excuse the status quo',
            'Conflict: shows power and inequality / can see only power',
            'Interaction: shows meaning up close / can ignore big structures',
            'Marx, Weber, Durkheim each add depth to one of these',
            'Good analysis names both sides of the lens it uses',
          ],
        },
      },
      { say: 'A straw man is the opposite of fairness. You state a theory in a weak form nobody holds, then knock it down. “Everything is perfect” is one.' },
      { say: 'The fair version: functionalists ask what institutions do for stability, and critics say that can make existing arrangements look natural.' },
      {
        check: {
          ask: 'Which sentence critiques conflict theory fairly, without a straw man?',
          replies: [
            'Conflict theorists hate every institution',
            'Conflict theorists think nobody ever cooperates',
            'It can overstate power and underplay cooperation and shared norms',
            'Conflict theory is just complaining',
          ],
          right: 2,
          why: 'The fair critique is the one conflict theorists themselves would recognize: the lens highlights power and may underplay cooperation. The others describe a caricature.',
        },
      },
      {
        say: 'Now four errors that sink arguments, with an example of each.',
        board: {
          title: 'Four common errors',
          lines: [
            'Ecological fallacy: group pattern → claim about individuals',
            'Reification: treating “the system” as a thing with a will',
            'Just-so story: it exists, so it must serve a function',
            'Presentism: judging the past by today’s facts only',
          ],
        },
      },
      { say: 'Ecological fallacy: cities with more coffee shops have higher average incomes. That tells you nothing about any one drinker. Averages are not people.' },
      { say: 'Just-so story: “Rush-hour traffic exists because it teaches patience.” You can always invent a function after the fact. Ask what evidence shows it.' },
      {
        check: {
          ask: 'Counties with more libraries have higher average test scores. A writer says “reading in libraries makes each child score higher.” Which error is this?',
          replies: [
            'Presentism',
            'A just-so story',
            'Reification',
            'The ecological fallacy',
          ],
          right: 3,
          why: 'The data are about counties, but the claim is about each child. Group-level patterns do not tell you what happens to individuals.',
        },
      },
      { say: 'Now the fair way to disagree with a theory. First restate it in terms its supporters would accept. Then give the evidence that bothers you.' },
      {
        say: 'A fair disagreement follows a short order. Use it in a paper, a meeting or an argument with a friend.',
        board: {
          title: 'How to disagree fairly',
          lines: [
            '1. Restate the view so its supporters would nod',
            '2. Give its best point',
            '3. Name the evidence that bothers you',
            '4. Say what would change your mind',
          ],
        },
      },
      { say: 'Last, apply this to yourself. Before you hand in an argument, ask which of these four errors your own draft might hold. You are the first critic.' },
      {
        lab: {
          title: 'Spot the error',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka put out four short arguments. Each one holds one of the errors from the board. Name it.',
          steps: [
            {
              do: 'Read argument one',
              ask: '“Neighborhoods with more parks have lower crime, so going to a park makes a person less criminal.” Which error?',
              replies: [
                'Ecological fallacy',
                'Presentism',
                'Straw man',
              ],
              right: 0,
              why: 'A pattern across neighborhoods is turned into a claim about each person. Neighborhood averages do not describe individuals.',
            },
            {
              do: 'Read argument two',
              ask: '“The school’s dress code exists because it builds unity. It’s there, so it must work.” Which error?',
              replies: [
                'Reification',
                'A just-so story',
                'Presentism',
              ],
              right: 1,
              why: 'The argument assumes the rule serves a function because it exists. It offers no evidence that the rule builds unity.',
            },
            {
              do: 'Read argument three',
              ask: '“The market wants fewer workers, so it fired them.” Which error?',
              replies: [
                'Ecological fallacy',
                'Reification: “the market” is treated as a person with a will',
                'Straw man',
              ],
              right: 1,
              why: 'Markets do not want or fire anyone. Name the managers, owners and rules that made the choice so it can be checked.',
            },
            {
              do: 'Read argument four',
              ask: '“Functionalists believe every part of society is perfect, which is silly.” Which error?',
              replies: [
                'A straw man: it states the view in a form no functionalist holds',
                'Presentism',
                'The ecological fallacy',
              ],
              right: 0,
              why: 'Functionalists ask what parts do for stability. They do not say everything is perfect. The argument attacks a weak version.',
            },
          ],
          record: 'In your own words: which of the four errors do you think you make most often?',
          after: 'Four errors. Learn their names, and you will catch them in headlines, in meetings and in your own drafts.',
        },
      },
      {
        note: {
          prompt: 'Write one claim you have heard recently, from the news or a friend, and name which of the four errors it might hold.',
          example: 'Schools with more computers have higher scores, so computers raise scores: the ecological fallacy, and maybe a rival explanation like school funding.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Critique it fairly',
          kind: 'write',
          prompt: 'A writer says: “Cities with more gyms have lower obesity rates, so joining a gym will make you thin. Society wants us healthy, so gyms exist.” In 4 to 6 sentences, name two errors and give a fair, specific critique.',
          starter: 'The writer is wrong.',
          tests: [
            { name: 'Names the ecological fallacy', uses: 'ecological|group.{0,20}individual|individual.{0,30}group|averages', flags: 'i' },
            { name: 'Names a second error (just-so, reification or “society”)', uses: 'just-so|reif|society|function|exists because|actor', flags: 'i' },
            { name: 'Offers a rival explanation or a missing piece of evidence', uses: 'rival|income|evidence|instead|could also|another|wealth|other explanation', flags: 'i' },
            { name: 'Does not just call it wrong without reasons', lacks: '^The writer is wrong\\.?$', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 140 words', words: [45, 140] },
          ],
          hints: [
            'First error: the data are about cities, but the claim is about each person who joins a gym. That is the ecological fallacy.',
            'Second error: “society wants us healthy” gives no actor, and it assumes gyms exist because of that function. Then offer a rival, such as wealthier cities having both more gyms and healthier diets.',
          ],
          solution: 'The writer commits the ecological fallacy. The data compare cities, but the conclusion is about what happens to one person who joins a gym. A group pattern does not tell us that. The claim that “society wants us healthy” also treats society as an actor and assumes gyms exist because of that function, with no evidence. A rival explanation is that wealthier cities have both more gyms and more access to healthy food and health care, so income could explain both numbers.',
          review: 'A good critique names the ecological fallacy and a second error, restates the writer’s claim fairly, and offers a specific rival explanation or missing evidence.',
          after: 'Fair, specific and short. That is how a good critic writes.',
        },
      },
      { say: 'That closes the practice unit. Next we go to work: how people paid to do this use theory on real problems.' },
    ],
    recap: [
      'Each perspective has a real strength and a known criticism. State both to show you understand it.',
      'A straw man attacks a weak version of a view. Restate a theory as its supporters would, then criticize it.',
      'Watch for the ecological fallacy, reification, just-so stories and presentism, in others’ arguments and your own.',
      'You are your own first critic. Check your draft for these four errors before anyone else does.',
    ],
    words: [
      { term: 'straw man', means: 'attacking a weak version of a view that no one actually holds' },
      { term: 'ecological fallacy', means: 'drawing conclusions about individuals from group-level data' },
      { term: 'reification', means: 'treating an abstraction like “the market” as if it were a person with a will' },
      { term: 'just-so story', means: 'a function invented after the fact to explain why something exists' },
      { term: 'presentism', means: 'judging the past only by today’s standards and facts' },
    ],
    homework: {
      deed: 'Find one flawed argument and critique it fairly in a short note',
      how: '1. Find one short claim from an article, a social media post or a conversation that uses a theory-like explanation.\n2. Restate it in the strongest form its author would accept.\n3. Write 4 to 6 sentences naming which of the four errors it holds and what evidence would settle it.\n4. Keep the claim, your restatement and your critique together on one page.',
    },
  },
  {
    id: 'soc301-9',
    title: 'Why people quit: a team diagnosis',
    minutes: 14,
    goals: [
      'Compute a turnover rate from headcounts in a spreadsheet',
      'Turn exit-interview notes into themes and link each to a concept',
      'Write a short, honest email to a manager that protects people’s privacy',
    ],
    steps: [
      {
        say: 'Unit three is the job. Real people use theory for real requests. The first: a manager walks up and says, “Why do my people keep leaving?”',
        board: {
          title: 'Lesson 9: A Team Diagnosis',
          lines: [
            'The request: why is turnover high?',
            'The data: counts and exit interviews',
            'The lens: concepts that fit the evidence',
            'The result: a short email to the manager',
          ],
        },
      },
      { say: 'Meet Dana. She runs a customer support center with about 40 agents. Over the last year, 11 agents left. She asks you for a one-page explanation.' },
      { say: 'People who do this work are called analysts, HR partners or people-operations staff. The tool is usually a spreadsheet, Excel or Google Sheets.' },
      {
        say: 'Here is your case file. The numbers are made up, but the work is real.',
        board: {
          title: 'Dana’s case file (made-up data)',
          lines: [
            'Headcount: 38 at the start of the year, 42 at the end',
            'Agents who left: 11',
            'Left within their first six months: 7',
            'Exit interviews: 11 notes, tagged by theme',
          ],
        },
      },
      { say: 'Start with the standard number. Turnover rate is people who left, divided by average headcount, times 100. Average is start plus end, over two.' },
      {
        solve: {
          title: 'The turnover rate',
          prompt: 'Headcount was 38 at the start of the year and 42 at the end, and 11 people left. What is the yearly turnover rate? Use average headcount.',
          answer: 27.5,
          tolerance: 0.2,
          unit: '%',
          accept: ['27.5%', '27.5 percent'],
          hints: [
            'Average headcount is (38 + 42) ÷ 2.',
            'The average is 40. Now divide 11 by 40 and multiply by 100.',
          ],
          solution: 'Average headcount = (38 + 42) ÷ 2 = 40. Turnover = 11 ÷ 40 = 0.275, so 27.5%.',
          after: 'About one in four. A number alone does not say whether that is bad. You would compare it with the center’s own past years.',
        },
      },
      { say: 'The second number matters more. Seven of the 11 left within six months. That points at the start of the job, not the whole job.' },
      {
        solve: {
          title: 'The early leavers',
          prompt: 'Seven of the 11 agents who left did so within their first six months. What percent of the leavers is that? Round to one decimal.',
          answer: 63.6,
          tolerance: 0.5,
          unit: '%',
          accept: ['63.6%', '64%', '64'],
          hints: [
            'Divide the early leavers by all leavers: 7 ÷ 11.',
            '7 ÷ 11 is about 0.636. Multiply by 100.',
          ],
          solution: '7 ÷ 11 = 0.636, which is 63.6% of the people who left.',
          after: 'Nearly two thirds left early. In Durkheim’s terms, ask how well new people were brought into the group.',
        },
      },
      { say: 'Now the exit interviews. An analyst reads each note and tags themes, as Priyanka does with hers. Some people give more than one reason.' },
      {
        say: 'Here is the tally. Eleven people gave 18 reasons in all.',
        board: {
          title: 'Exit-interview themes (11 people)',
          lines: [
            'Scripts and rules changed three times: 6',
            'Call-time target felt impossible: 5',
            'No say in my schedule: 4',
            'Pay: 3',
          ],
        },
      },
      {
        check: {
          ask: 'Six of the 11 leavers mentioned the rules changing. What can you fairly say?',
          replies: [
            'Rule changes cause 55% of all turnover',
            'A pattern worth testing, but 11 people is too few for a statistic',
            'Rule changes are not important because pay was also mentioned',
            'Exactly 55% of all agents dislike the rules',
          ],
          right: 1,
          why: 'Eleven notes can show a pattern to test, not a percentage of everyone. And a reason a person gives is not proof of the cause. Report the pattern and what you would check next.',
        },
      },
      { say: 'Now connect the themes to concepts, but only where the concept does work. Pay is an ordinary cost question. You do not need a theorist for it.' },
      {
        say: 'Three of the themes map neatly onto unit-one ideas.',
        board: {
          title: 'Evidence and the concept that fits',
          lines: [
            'Rules changed three times → anomie (norms keep failing)',
            'Strict call-time target → rationalization (calculation rules)',
            'No say in schedule → alienation (no control of own work)',
            'Hiding feelings on calls → emotional labor (Hochschild)',
          ],
        },
      },
      { say: 'Emotional labor is Arlie Hochschild’s term, from her 1983 book on flight attendants. It means managing your own feelings as part of the job.' },
      {
        check: {
          ask: 'Agents say the call-time rule and the script keep changing and nobody tells them why. Which concept best fits?',
          replies: [
            'Mechanical solidarity',
            'Surplus value',
            'Verstehen',
            'Anomie: the norms keep shifting, so people cannot tell what is expected',
          ],
          right: 3,
          why: 'Anomie is a state of weak or failing norms. When rules keep changing, agents lose a stable sense of what good work is. The other terms are about likeness, wages and method.',
        },
      },
      { say: 'Ethics next. Exit interviews are often promised confidential. Eleven people on a team of 40 are easy to identify, so report themes, not names.' },
      {
        say: 'Many organizations use a rule of thumb: never report a group smaller than five. Check what your employer requires.',
        board: {
          title: 'Rules for sensitive staff data',
          lines: [
            'Report themes, not names or quotes that identify',
            'Do not report very small groups',
            'Say how the notes were collected and promised',
            'Do not guess at who said what',
          ],
        },
      },
      {
        check: {
          ask: 'The interviews were promised confidential. Dana asks, “Which agents said my coaching was the problem?” What do you do?',
          replies: [
            'Tell her the names, since she is the manager',
            'Guess from who left in which month',
            'Explain the promise, report the theme without names, and suggest an anonymous survey',
            'Leave the comment out of the report and say nothing about it',
          ],
          right: 2,
          why: 'A promise of confidentiality is part of your work’s ethics. You can report the theme and offer a way to learn more safely, like an anonymous survey, without exposing anyone.',
        },
      },
      { say: 'Last, the result. Managers read the first lines and stop. Put the bottom line first, then two numbers, one limit and one small next step.' },
      {
        explain: {
          ask: 'In your own words, why does an analyst report themes and a limit instead of one confident cause?',
          look: ['small', 'pattern', 'cause', 'limit', 'test'],
          model: 'With a small group of interviews I can see patterns, but I cannot prove one cause. Naming the limit keeps the manager from overreacting, and suggesting a small test, like a better onboarding week, lets us find out what actually helps.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The email to Dana',
          kind: 'write',
          prompt: 'Write the email to Dana in 5 to 8 sentences. Open with the bottom line. Give the turnover rate (27.5%) and the early-leaver finding, name one concept that explains a theme, state one limit, and propose one small test.',
          starter: 'Hi Dana, people are leaving.',
          tests: [
            { name: 'Gives the turnover rate', uses: '27\\.5', flags: '' },
            { name: 'Mentions early leavers or the first six months', uses: 'six months|early|first 6|new (hire|agent)', flags: 'i' },
            { name: 'Names a concept (anomie, rationalization, alienation, emotional labor)', uses: 'anomie|rationaliz|alienation|emotional labor', flags: 'i' },
            { name: 'States a limit', uses: 'limit|small|cannot|can’t|not enough|only 11|only eleven|does not prove|doesn’t prove', flags: 'i' },
            { name: 'Proposes a small test or pilot', uses: 'test|pilot|trial|try|experiment', flags: 'i' },
            { name: '5 to 8 sentences', sentences: [5, 8] },
            { name: '60 to 170 words', words: [60, 170] },
          ],
          hints: [
            'Open with the bottom line: turnover was 27.5% this year, and most leavers left within their first six months.',
            'Then name one concept that fits a theme, say why 11 interviews cannot prove a cause, and end with a small test, such as a better first-month plan for new agents.',
          ],
          solution: 'Hi Dana, the short answer is that turnover was 27.5% this year and most of it came from new agents. Seven of the 11 people who left did so within six months of starting. In their exit interviews, six of the 11 said the scripts and rules changed too often, which fits what sociologists call anomie, a loss of stable norms about what good work is. Five also said the call-time target felt impossible. These notes come from only 11 people, so they show a pattern to test, not proof of one cause. I suggest a small test: give the next two new hires a fixed script for their first month and compare how long they stay. I can report themes only, because the interviews were promised confidential.',
          review: 'A good email puts the bottom line first, uses the real numbers, links one theme to a concept that does work, states the limit of 11 interviews, and proposes a small, specific test while protecting confidentiality.',
          after: 'That email is something a manager would actually read and act on.',
        },
      },
      { say: 'Next lesson the client is not a company. It is a neighborhood, and the document is a grant application.' },
    ],
    recap: [
      'Turnover rate is people who left divided by average headcount, times 100. Look at who leaves and when, not just the total.',
      'Tag exit-interview notes into themes, tally them, and link a theme to a concept only where the concept does work.',
      'Protect privacy: report themes, not names, avoid tiny groups, and keep any promise of confidentiality.',
      'Write to a manager with the bottom line first, real numbers, one honest limit and one small test.',
    ],
    words: [
      { term: 'turnover rate', means: 'people who left in a period divided by average headcount, times 100' },
      { term: 'exit interview', means: 'a conversation or form with someone who is leaving a job' },
      { term: 'theme', means: 'a pattern that appears across many notes or interviews' },
      { term: 'emotional labor', means: 'managing your own feelings as a required part of a job' },
      { term: 'confidential', means: 'kept private and not tied to your name' },
    ],
    homework: {
      deed: 'Compute a turnover rate for a group you know and write a short email',
      how: '1. Choose a group you belong to with changing members: a club, a team, a class or a shift at work.\n2. In a spreadsheet, list the start count, the end count and how many left. Compute turnover with average headcount.\n3. With permission, ask two former members one open question: what made you leave? Write short notes with no names.\n4. Write a 5-sentence email to the group’s leader with the bottom line, the number, one theme, one limit and one small test. Keep the sheet and the email.',
    },
  },

  {
    id: 'soc301-10',
    title: 'A statement of need for a neighborhood',
    minutes: 14,
    goals: [
      'Pull and read neighborhood numbers from the U.S. Census Bureau',
      'Write a statement of need that uses a number, a concept and a strength',
      'Avoid describing a community only by its problems',
    ],
    steps: [
      {
        say: 'The client is a neighborhood library branch. Lena runs it. She wants a free after-school homework program, and a funder wants a statement of need.',
        board: {
          title: 'Lesson 10: Neighborhood Needs',
          lines: [
            'The request: a statement of need for a grant',
            'The data: Census numbers and community voices',
            'The lens: place, capital and strengths',
            'The result: four honest sentences',
          ],
        },
      },
      { say: 'A statement of need is a short part of a grant application: who the program is for, what the problem is, and how you know. Funders read hundreds.' },
      { say: 'People who write them are program coordinators, grant writers and community development staff at nonprofits, libraries, schools and city offices.' },
      { say: 'The strongest data are public. The U.S. Census Bureau’s American Community Survey estimates poverty and income for towns and tracts.' },
      { say: 'A tract is a small area of roughly a few thousand people. Estimates come with a margin of error, which is wider for small areas. Always look for it.' },
      {
        say: 'Here is Lena’s tract. The numbers are made up, for practice.',
        board: {
          title: 'Lena’s tract (made-up data)',
          lines: [
            'Children under 18: 2,400',
            'Children living below the poverty line: 600',
            'Program seats Lena can afford: 30',
            'Library visits by children after school: very busy',
          ],
        },
      },
      {
        solve: {
          title: 'Share of children in poverty',
          prompt: 'Of 2,400 children in the tract, 600 live below the poverty line. What percent is that?',
          answer: 25,
          unit: '%',
          accept: ['25%', '25 percent'],
          hints: [
            'Divide the children in poverty by all children: 600 ÷ 2,400.',
            '600 ÷ 2,400 is 0.25. Multiply by 100.',
          ],
          solution: '600 ÷ 2,400 = 0.25, which is 25%.',
          after: 'One child in four. A funder can picture that.',
        },
      },
      { say: 'Be honest about scale. Thirty seats do not reach every child. Saying what share you reach protects your credibility.' },
      {
        solve: {
          title: 'What share does the program reach?',
          prompt: 'The program has 30 seats. There are 600 children in poverty in the tract. What percent of those children could the program serve?',
          answer: 5,
          unit: '%',
          accept: ['5%', '5 percent'],
          hints: [
            'Divide seats by children: 30 ÷ 600.',
            '30 ÷ 600 is 0.05. Multiply by 100.',
          ],
          solution: '30 ÷ 600 = 0.05, which is 5%.',
          after: 'Five percent. A funder who sees this number trusts you more than one who sees a promise to “serve everyone.”',
        },
      },
      {
        say: 'Now the theory. The Chicago sociologists you saw on the neighborhood map found that where you live shapes the chances you meet.',
        board: {
          title: 'Concepts for neighborhood work',
          lines: [
            'Place: neighborhoods differ in resources and risks',
            'Social capital: networks that open doors',
            'Structure and agency: limits and choices together',
            'Assets: skills and groups already in the community',
          ],
        },
      },
      {
        check: {
          ask: 'Lena writes: “Our children lack social capital.” How should she improve that sentence?',
          replies: [
            'Make it stronger by adding “severely”',
            'Name the gap and the strengths: few advising adults, but families use the library',
            'Delete it, since concepts do not belong in a grant',
            'Replace it with a story about one named child',
          ],
          right: 1,
          why: 'A concept helps only when it points at something specific. Naming both the gap and the existing strengths is accurate, and funders prefer plans built on what the community already has.',
        },
      },
      { say: 'This is the asset idea. Kretzmann and McKnight argued that communities are more than their problems, and programs should map what is there.' },
      { say: 'Describing only deficits, like “at-risk youth,” can stigmatize. A balanced version lists the need and the strengths: parents, a library, a school.' },
      {
        check: {
          ask: 'Which sentence describes the tract most responsibly?',
          replies: [
            'The area is full of at-risk kids from broken homes',
            'One in four children is below the poverty line; families use the library',
            'These kids will not succeed without outside help',
            'The neighborhood is a lost cause',
          ],
          right: 1,
          why: 'It states the need with a number and names a real strength. The other sentences use labels that blame people or write them off, with no evidence.',
        },
      },
      {
        say: 'Ethics: if you quote a resident, ask first. At a listening session, say what the information is for, and tell people what you learned.',
        board: {
          title: 'Ethics of neighborhood work',
          lines: [
            'Ask before you quote a resident',
            'Say what the information is for',
            'Share what you learned afterward',
            'Describe strengths as well as needs',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words, why should a statement of need include strengths and the share the program reaches?',
          look: ['strengths', 'honest', 'reach', 'trust', 'stigma'],
          model: 'Strengths keep the description accurate and avoid labeling people only by problems. Saying what share the program reaches is honest about its scale, and funders trust applicants who do not overpromise.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The statement of need',
          kind: 'write',
          prompt: 'Write Lena’s statement of need in 4 to 6 sentences. Use the 25% poverty figure and the 30 seats. Name one concept, name one strength of the community, and say that Census estimates have a margin of error.',
          starter: 'Our neighborhood needs help.',
          tests: [
            { name: 'Uses the 25% figure', uses: '25 ?%|25 percent|one in four|1 in 4', flags: 'i' },
            { name: 'Mentions the 30 seats or the share reached', uses: '30|5 ?%|five percent', flags: 'i' },
            { name: 'Names a concept (social capital, place, assets, structure)', uses: 'social capital|place|asset|structure|network', flags: 'i' },
            { name: 'Names a community strength', uses: 'strength|already|library|families|parents|school', flags: 'i' },
            { name: 'Mentions margin of error or an estimate', uses: 'margin of error|estimate', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '50 to 150 words', words: [50, 150] },
          ],
          hints: [
            'Start with the need and the number: about one in four children in the tract, 600 of 2,400, lives below the poverty line.',
            'Add a concept like social capital, the strengths such as the library and families, the 30 seats, and a note that Census numbers are estimates with a margin of error.',
          ],
          solution: 'About one in four children in our tract, roughly 600 of 2,400, lives below the poverty line, according to Census Bureau estimates that carry a margin of error. Many of these children have few adults after school who can advise them on homework, which limits their social capital in school. The community also has real strengths: families who bring children to the library every afternoon and a school within walking distance. With 30 seats, our program would reach about 5% of children in poverty, and we will report that honestly. We ask for support to build on what families already do.',
          review: 'A good statement states the need with a real number, uses a concept that does work, names community strengths, is honest about reach and data uncertainty, and avoids labels.',
          after: 'A funder could trust that. It is specific, balanced and honest about its size.',
        },
      },
      { say: 'Next lesson the audience changes again: a product team that wants to understand customers.' },
    ],
    recap: [
      'A statement of need says who the program is for, what the problem is and how you know, with a public number such as a Census estimate.',
      'Compute shares and your reach honestly. Census estimates have a margin of error, wider for small areas.',
      'Use place, social capital and structure to point at something specific, and name strengths as well as needs.',
      'Avoid labels that blame people. Ask before quoting residents and tell them what you learned.',
    ],
    words: [
      { term: 'statement of need', means: 'the part of a grant application that shows the problem and the evidence' },
      { term: 'census tract', means: 'a small area of a few thousand people used for Census data' },
      { term: 'margin of error', means: 'the range within which a survey estimate is likely to fall' },
      { term: 'asset mapping', means: 'listing the strengths a community already has' },
      { term: 'stigma', means: 'a label that treats a group as shameful or inferior' },
    ],
    homework: {
      deed: 'Pull Census numbers for your area and write a statement of need',
      how: '1. Open Census QuickFacts and search your county or city.\n2. Write down three numbers, such as median household income, share in poverty and share of children, and note the year and any margin of error.\n3. Imagine a small free program for your area. Write 4 sentences: the need with a number, one concept, one strength you can name, and how many people you could reach.\n4. Save the numbers and your paragraph.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  {
    id: 'soc301-11',
    title: 'Customer research: why they do not use it',
    minutes: 14,
    goals: [
      'Ask open, non-leading interview questions',
      'Check how well two people tag the same notes',
      'Write an insight that links what people said to a concept and a test',
    ],
    steps: [
      {
        say: 'Now a product team. Sam is a product manager at a bank. The app has a budgeting tool, but only 6 percent of customers have used it. He asks you why.',
        board: {
          title: 'Lesson 11: Customer Research',
          lines: [
            'The request: why do people skip the feature?',
            'The method: short interviews',
            'The check: do two coders agree?',
            'The result: an insight and a test',
          ],
        },
      },
      { say: 'This work is called user research or UX research. People in it use interviews, observation and surveys. Many have a social science background.' },
      { say: 'Analytics tell Sam that 94 percent do not use the tool. They cannot tell him why. For why, you talk to people.' },
      {
        say: 'A good interview is short, has consent, and asks about real events, not opinions.',
        board: {
          title: 'Interview basics',
          lines: [
            'Ask permission; say how notes will be used',
            'Record only if they agree',
            '“Tell me about the last time you…”',
            'Ask open questions, then be quiet',
            'Never lead or argue',
          ],
        },
      },
      { say: 'People guess poorly. “Would you use a budgeting tool?” gets polite yeses. “Tell me about the last time you checked spending” gets a story.' },
      {
        check: {
          ask: 'Which is the best opening question for the interview?',
          replies: [
            'Don’t you think budgets help people?',
            'Would you use a budgeting tool if we made it better?',
            'Tell me about the last time you checked how much you had spent.',
            'How much money do you make a month?',
          ],
          right: 2,
          why: 'It asks about a real, recent event and does not hint at an answer. The first two lead the person or ask for a guess, and the last is private and unnecessary.',
        },
      },
      {
        lab: {
          title: 'Fix the questions',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned four draft interview questions. Pick the better rewrite for each one.',
          steps: [
            {
              do: 'Read draft one',
              ask: 'Draft: “Don’t you find budgeting tools confusing?” Which rewrite is better?',
              replies: [
                'Walk me through the last time you tried a budgeting tool.',
                'Wouldn’t you agree budgeting tools are confusing?',
                'Are budgeting tools confusing, yes or no?',
              ],
              right: 0,
              why: 'The rewrite asks for a real event and does not suggest an answer. The others still push the person toward “confusing.”',
            },
            {
              do: 'Read draft two',
              ask: 'Draft: “How often do you use our app?” Which rewrite is better?',
              replies: [
                'You use our app a lot, right?',
                'What was the last thing you did in the app, and what led you to open it?',
                'Rate our app from one to ten.',
              ],
              right: 1,
              why: 'It gets a specific recent story and the reason behind it. A rating tells you nothing about why.',
            },
            {
              do: 'Read draft three',
              ask: 'Draft: “What do you think of the word ‘budget’?” Which follow-up gets at meaning?',
              replies: [
                'Do you like it?',
                'When you hear “budget,” what comes to mind?',
                'Is “budget” a good word for our app?',
              ],
              right: 1,
              why: 'An open prompt about what the word brings to mind shows the meaning the person gives it, which is what an interactionist wants.',
            },
          ],
          record: 'In your own words: what is the difference between asking for a story and asking for an opinion?',
          after: 'Stories show what people did. Opinions show what they think they should say.',
        },
      },
      { say: 'Say you ran five short interviews. Your notes say things like: “A budget feels like being told off,” and “I didn’t want my partner to see it.”' },
      { say: 'Before any interview, write down what you think you will hear. After the notes are in, look at where you were wrong. That is where the learning is.' },
      { say: 'Tag each note with a short label. Then group the labels into themes. Do the tagging first without any theory in mind. Bring the theory in afterward.' },
      { say: 'Here is a check that makes your work trustworthy. A second person tags the same notes alone, then you compare. Priyanka and her partner do this.' },
      {
        solve: {
          title: 'Do the coders agree?',
          prompt: 'You and a second coder each tagged the same 20 note excerpts. You gave the same tag to 16 of them. What is the percent agreement?',
          answer: 80,
          unit: '%',
          accept: ['80%', '80 percent'],
          hints: [
            'Divide the number you agreed on by the number tagged: 16 ÷ 20.',
            '16 ÷ 20 is 0.8. Multiply by 100.',
          ],
          solution: '16 ÷ 20 = 0.80, which is 80% agreement.',
          after: 'Eighty percent is decent. Kappa is a stricter score that adjusts for luck. Discuss the disagreements and fix the tag names.',
        },
      },
      {
        say: 'Now bring in the theory. Each theme can fit a concept, if the concept does work.',
        board: {
          title: 'Themes and concepts',
          lines: [
            '“Feels like being told off” → symbolic meaning of “budget”',
            '“Partner might see it” → Goffman: managing impressions',
            '“Nobody I know uses it” → social capital, norms',
            '“Too many steps” → ordinary design, no theory needed',
          ],
        },
      },
      {
        check: {
          ask: 'Five interviews all mention that “budget” sounds like punishment. What should the readout say?',
          replies: [
            'Eighty percent of customers think budgets are punishment',
            'All five linked “budget” with being judged, so the word may be a barrier. Test other names',
            'The word “budget” is the only reason the tool is unused',
            'Nothing yet, because five interviews prove nothing',
          ],
          right: 1,
          why: 'Five interviews give themes, not percentages. Report what you heard, say it is a hypothesis, and propose a cheap test, like trying a different name for the feature.',
        },
      },
      {
        say: 'A readout has one tidy shape for each finding. Use it and managers will read to the end.',
        board: {
          title: 'The insight format',
          lines: [
            'What we saw: people said or did X',
            'Why we think so: the meaning or norm behind it',
            'How sure: five interviews, a pattern',
            'What to test: one small change',
          ],
        },
      },
      {
        note: {
          prompt: 'Write one open, non-leading question you could ask a friend about how they keep track of what they need to do.',
          example: 'Tell me about the last time you forgot something important. What happened?',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The insight for Sam',
          kind: 'write',
          prompt: 'Write one insight for Sam in 4 to 6 sentences. Say what you saw (people link “budget” to being judged), which concept explains it, how sure you are (five interviews), and one small test.',
          starter: 'People dislike the tool.',
          tests: [
            { name: 'Says what was seen: “budget” and judged or told off', uses: 'budget', flags: 'i' },
            { name: 'Mentions being judged, told off, punished or shame', uses: 'judg|told off|punish|shame|embarrass', flags: 'i' },
            { name: 'Names a concept (meaning, impression, social capital, norm)', uses: 'meaning|impression|social capital|norm|symbol|Goffman', flags: 'i' },
            { name: 'Says how sure: five interviews, a pattern, a hypothesis', uses: 'five|pattern|hypothes|small|not (a )?statistic', flags: 'i' },
            { name: 'Proposes a test', uses: 'test|try|rename|trial|pilot', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 140 words', words: [45, 140] },
          ],
          hints: [
            'Say what you saw: in all five interviews, “budget” was linked to being judged or told off.',
            'Name the concept (the symbolic meaning of the word), say five interviews show a pattern to test and not a percentage, and end with a test such as a new feature name.',
          ],
          solution: 'In all five interviews, people linked the word “budget” with being judged or told off, and two did not want a partner to see their spending. This fits the symbolic meaning the word carries for them: a budget feels like a verdict on their behavior, not a help. Five interviews give us a pattern, not a percentage of customers, so this is a hypothesis. I suggest a small test: show half of new users the feature under a different name, such as “Spending view,” and compare how many open it.',
          review: 'A good insight states what was seen, links it to a concept that does work, says honestly how sure it is, and names a small test.',
          after: 'That is a readout a product team can act on this week.',
        },
      },
      { say: 'Next lesson the audience is a county council, and the document is a one-page policy brief.' },
    ],
    recap: [
      'Ask for stories about real events, with consent, in open questions that do not lead. Opinions are weak evidence of behavior.',
      'Tag notes first, bring theory in after, and have a second person tag the same notes to check agreement.',
      'Five interviews give patterns to test, not percentages. Link a theme to a concept only if it does work.',
      'Write each insight as what we saw, why we think so, how sure we are, and what to test.',
    ],
    words: [
      { term: 'user research', means: 'studying how real people use or think about a product or service' },
      { term: 'leading question', means: 'a question that hints at the answer the asker wants' },
      { term: 'coding', means: 'tagging pieces of notes with short labels so patterns can be found' },
      { term: 'percent agreement', means: 'the share of items two coders tagged the same way' },
      { term: 'hypothesis', means: 'a testable guess about why something happens' },
    ],
    homework: {
      deed: 'Run two short practice interviews and write one insight',
      how: '1. Pick a harmless topic, like how people keep track of what they need to do. Do not ask about money amounts or private matters.\n2. Ask two people for permission, then ask three open questions starting “Tell me about the last time…”. Take notes with no names and do not record unless they agree.\n3. Tag your notes with short labels and group them into two themes.\n4. Write a 4-sentence insight: what you saw, the concept behind it, how sure you are, and one small test. Keep your notes and the insight.',
    },
  },

  {
    id: 'soc301-12',
    title: 'The policy brief and the critical reader',
    minutes: 14,
    goals: [
      'Write a one-page brief with the bottom line first',
      'Judge sources by who made them and how they know',
      'Present options fairly instead of hiding a preference',
    ],
    steps: [
      {
        say: 'A county council is thinking about cutting library weekend hours. A council aide, Marcus, has two days. He asks you for a one-page brief.',
        board: {
          title: 'Lesson 12: The Policy Brief',
          lines: [
            'The request: a one-page brief on a decision',
            'The format: bottom line first',
            'The sources: who made it, how do they know?',
            'The ethic: options, not a hidden agenda',
          ],
        },
      },
      { say: 'Briefs are daily work for policy analysts, legislative staff, nonprofit researchers and journalists. They use theory to explain, not to decorate.' },
      {
        say: 'A brief has a standard shape. The reader may be a busy official who reads only the top.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Bottom line: what you found, in two sentences',
            'Background: the decision and the numbers',
            'Analysis: who is affected, and why',
            'Options: two or three, with trade-offs',
            'Limits and sources',
          ],
        },
      },
      { say: 'The council proposes closing Saturday afternoons to save staff costs. A brief does not say yes or no. It lays out what will likely happen to whom.' },
      { say: 'Theory helps. A functionalist asks what the library does beyond lending books. Ray Oldenburg called places like this “third places.”' },
      { say: 'Latent functions are unplanned benefits: free internet, a warm place, a place to meet. They vanish when hours do, though nobody voted on them.' },
      { say: 'A conflict view asks who bears the cost. People who work weekdays may only be able to come on weekends, so a cut can fall on them first.' },
      {
        say: 'Here are the numbers, made up for practice.',
        board: {
          title: 'The library’s numbers (made-up data)',
          lines: [
            'Weekly visits: about 3,000',
            'Saturday visits: about 450',
            'Proposed cut: Saturday afternoons',
            'Staff savings: modest',
          ],
        },
      },
      {
        solve: {
          title: 'Saturday’s share',
          prompt: 'The library gets about 3,000 visits a week and about 450 of them are on Saturday. What percent of weekly visits is that?',
          answer: 15,
          unit: '%',
          accept: ['15%', '15 percent'],
          hints: [
            'Divide Saturday visits by weekly visits: 450 ÷ 3,000.',
            '450 ÷ 3,000 is 0.15. Multiply by 100.',
          ],
          solution: '450 ÷ 3,000 = 0.15, which is 15%.',
          after: 'Fifteen percent of visits is not a small number. And it does not tell you who those visitors are.',
        },
      },
      {
        check: {
          ask: 'Only 15% of visits are on Saturday. Marcus says the cut barely matters. What should you add?',
          replies: [
            'Nothing. 15% is small, so he is right',
            'Counts hide who comes. Saturday visitors may be people who cannot come on weekdays',
            'The library should simply stay open every day',
            'The numbers are wrong, because libraries are always busy',
          ],
          right: 1,
          why: 'A share of visits is not a share of people or needs. Asking who the Saturday visitors are is the conflict question, and it is how analysts avoid being misled by a total.',
        },
      },
      { say: 'Your sources matter as much as your numbers. Ask three questions of anything you cite: who made it, how do they know, and what do they gain?' },
      {
        lab: {
          title: 'Judge the source',
          at: 1,
          intro: 'Back to the survey wall. Priyanka pinned three sources about library use. Judge how far each can be trusted.',
          steps: [
            {
              do: 'Read source one',
              ask: 'A county report with its method, sample size and date. What is the right weight?',
              replies: [
                'High: it shows who, how and when, and can be checked',
                'None: government reports are always biased',
                'The same as a rumor',
              ],
              right: 0,
              why: 'A source that shows its method and date can be checked. That does not make it perfect, but you can see how far to trust it.',
            },
            {
              do: 'Read source two',
              ask: 'A press release from a group that wants Saturday hours kept, quoting “thousands of unhappy users.” What do you do?',
              replies: [
                'Quote it as fact',
                'Use it as a view to report, and look for the data behind it',
                'Ignore it completely',
              ],
              right: 1,
              why: 'An advocacy group is a legitimate voice, but it has a stake. Report it as their view and look for evidence you can check yourself.',
            },
            {
              do: 'Read source three',
              ask: 'An anonymous post says “everyone knows the library is a waste.” How much weight?',
              replies: [
                'High, since many people agree',
                'Some, because it is popular',
                'Very little: no author, no method, no evidence',
              ],
              right: 2,
              why: 'No one can check who wrote it or how they know. Repetition is not evidence.',
            },
          ],
          record: 'In your own words: what three questions do you ask of any source?',
          after: 'Who made it, how do they know, and what do they gain? Ask those and you will rarely be fooled.',
        },
      },
      {
        say: 'Neutral does not mean empty. You may recommend, but first show the options and what each costs, so the reader can disagree with you.',
        board: {
          title: 'Presenting options fairly',
          lines: [
            'Lay out two or three real options',
            'Say who gains and who pays for each',
            'Give the strongest case for each',
            'Then say which you would pick, and why',
          ],
        },
      },
      { say: 'Cite what you use, and be careful with other people’s words. Copying without credit is plagiarism, and in a brief it can end a career.' },
      {
        check: {
          ask: 'You find a sentence in a report that says exactly what you need. What do you do?',
          replies: [
            'Paste it in without quotation marks, since the idea is true',
            'Quote it with quotation marks and a citation, or restate it in your words with a citation',
            'Change a few words and leave out the source',
            'Leave it out, because you can never use other people’s ideas',
          ],
          right: 1,
          why: 'Using others’ work is normal and good when you give credit. Either quote with a citation or paraphrase with a citation. Anything else is plagiarism.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a brief put the bottom line first and lay out options before it recommends?',
          look: ['reader', 'busy', 'options', 'trade-off', 'trust'],
          model: 'The reader may read only the top, so the bottom line goes first. Laying out options and trade-offs lets the reader see the reasoning and disagree, which builds more trust than a hidden preference.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The bottom line for Marcus',
          kind: 'write',
          prompt: 'Write the top of the brief in 4 to 6 sentences. Give the bottom line, the 15% figure, one concept that explains who is affected, two options with trade-offs, and one limit of your evidence.',
          starter: 'The library should stay open.',
          tests: [
            { name: 'Gives the 15% figure', uses: '15 ?%|15 percent|450', flags: 'i' },
            { name: 'Names a concept (latent function, third place, conflict)', uses: 'latent|third place|conflict|function|who bears', flags: 'i' },
            { name: 'Offers options', uses: 'option|alternative|instead|or ', flags: 'i' },
            { name: 'Mentions a trade-off or cost', uses: 'trade-off|cost|save|savings|but|however', flags: 'i' },
            { name: 'States a limit of the evidence', uses: 'limit|cannot|can’t|do not know|don’t know|unknown|only', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '50 to 150 words', words: [50, 150] },
          ],
          hints: [
            'Open with the bottom line: closing Saturday afternoons saves a modest amount but affects 15% of weekly visits, possibly people who cannot come on weekdays.',
            'Name a concept like latent functions or who bears the cost, give two options such as shorter Saturday hours or keeping it open with volunteers, and end with a limit, like not knowing who the Saturday visitors are.',
          ],
          solution: 'Closing Saturday afternoons would save modest staff costs, but it affects about 15% of weekly visits and may fall hardest on people who cannot come on weekdays. The library also provides latent functions, such as free internet and a place to meet, that disappear when hours do. The council has two options. It could close Saturday afternoons and save money, at the cost of access for weekday workers. Or it could shorten Saturday hours instead of closing, which saves less but keeps some access. We cannot yet say who the Saturday visitors are, so a short visitor survey would be the next step.',
          review: 'A good brief opens with the bottom line, uses the real figure, uses a concept to say who is affected, lays out two options with trade-offs, and names a limit of the evidence.',
          after: 'That is the top of a brief an official could use in a hearing.',
        },
      },
      { say: 'That is unit three: four real requests, four real documents. In unit four you carry one project from plan to finish, in your own life.' },
    ],
    recap: [
      'A brief puts the bottom line first, then background, analysis, options with trade-offs, and the limits of the evidence.',
      'A share of visits is not a share of people. Ask who is affected and who bears the cost.',
      'Judge a source by who made it, how they know and what they gain. Cite everything you use.',
      'Stay fair: show options before you recommend, so the reader can disagree with you.',
    ],
    words: [
      { term: 'policy brief', means: 'a short document that informs a decision with evidence and options' },
      { term: 'third place', means: 'a public place that is neither home nor work, where people gather' },
      { term: 'option', means: 'one possible course of action, with its costs and benefits' },
      { term: 'citation', means: 'a note crediting the source of an idea, number or quote' },
      { term: 'plagiarism', means: 'presenting someone else’s words or ideas as your own' },
    ],
    homework: {
      deed: 'Write a one-page brief on a real local decision',
      how: '1. Find a real, public local decision: a town council, school board or campus agenda item.\n2. Write one page with a two-sentence bottom line, the background and one real number, an analysis using one concept from this class, two options with trade-offs, and one limit.\n3. List at least two sources and say who made each and how they know.\n4. Save the page as a PDF or document you could hand to someone.',
    },
  },
  {
    id: 'soc301-13',
    title: 'Your project: plan the case brief',
    minutes: 14,
    goals: [
      'Choose a small, safe, observable case from your own life',
      'Write a question and plan three kinds of evidence with a time budget',
      'Pick two theories and state what each predicts before you collect anything',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you carry one project from plan to finish: a two-page brief explaining a real situation with two theories.',
        board: {
          title: 'Lesson 13: Plan the Project',
          lines: [
            'The project: a two-page case brief',
            'Lesson 13: plan it',
            'Lesson 14: gather the evidence',
            'Lesson 15: test it and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      { say: 'It is a real piece of work you can keep. You can put it in a portfolio, send it to an employer and talk about it in an interview.' },
      {
        say: 'First, pick a case. A good one passes five tests.',
        board: {
          title: 'A good case',
          lines: [
            'Small: one place, one change, one group',
            'Observable: you can see or count something',
            'Public: no private homes or secret records',
            'Safe: no one is harmed or exposed',
            'A real “why” or “how” you cannot yet answer',
          ],
        },
      },
      { say: 'Cases that work: why students pick a library’s quiet floor, why a café’s kiosk gets used, why a club’s attendance dropped.' },
      { say: 'Examples that do not: “capitalism” (too big), a named classmate’s private life (not yours to study), anything that needs hidden recording.' },
      {
        check: {
          ask: 'Which is the best case for this project?',
          replies: [
            'Why a specific coworker is unhappy, using secret notes',
            'Why capitalism produces inequality',
            'Why students at your campus café choose a self-order screen or the counter',
            'Whether your neighbors are good parents',
          ],
          right: 2,
          why: 'It is small, public, observable and safe, and it has a real why. The others are too big, involve private lives, or need secret information.',
        },
      },
      { say: 'Now the question. “Why do customers at this café choose the screen or the counter?” is answerable. “Is technology good?” is not.' },
      {
        say: 'Plan three kinds of evidence. Together they cover what a single source cannot.',
        board: {
          title: 'Three kinds of evidence',
          lines: [
            'A document: a sign, menu, policy or website, with its date',
            'Observation: what you see and count, in a public place',
            'A short conversation: one or two people who agree',
          ],
        },
      },
      { say: 'Ethics first. Observe only public places, take no photos of people, use no names, and ask permission before you talk or record.' },
      { say: 'Formal university research on people needs an ethics board’s review. This is a personal project, so keep it small, public and consent-based.' },
      { say: 'Next, budget your time so the plan is real. Plan two observations of 20 minutes, one 10-minute conversation, and 20 minutes with the document.' },
      {
        solve: {
          title: 'Your time budget',
          prompt: 'You plan two observations of 20 minutes each, one conversation of 10 minutes and 20 minutes with a document. How many minutes is that in all?',
          answer: 70,
          unit: 'minutes',
          accept: ['70 minutes', '70 min'],
          hints: [
            'Add the observations first: 2 × 20.',
            '40 + 10 + 20 is the total.',
          ],
          solution: '2 × 20 = 40 minutes of observation, plus 10 for the conversation and 20 for the document: 40 + 10 + 20 = 70 minutes.',
          after: 'About an hour and ten minutes of fieldwork. That is a plan you will actually finish.',
        },
      },
      {
        say: 'Now pick two theories and write what each predicts before you collect a thing. Choose two that predict different things.',
        board: {
          title: 'Predictions (café kiosk example)',
          lines: [
            'Weber (efficiency): more kiosk use when lines are long',
            'Interaction (meaning): regulars greeted by name use the counter',
            'Different predictions let the evidence choose',
          ],
        },
      },
      {
        check: {
          ask: 'You plan to use two theories on your case. Which pair makes the most useful plan?',
          replies: [
            'Two theories that predict the same thing, so you will be right',
            'Two theories that predict different things, so the evidence can tell them apart',
            'Any theory by a famous author',
            'One theory, repeated twice with different names',
          ],
          right: 1,
          why: 'Theories that predict different things let the evidence help you choose, or show each explains a part. Two theories that agree cannot be tested against each other.',
        },
      },
      { say: 'Why write predictions first? Because after you have seen the data, your mind will bend the story to fit. Written predictions keep you honest.' },
      {
        explain: {
          ask: 'In your own words, why do you write down your predictions before you collect evidence?',
          look: ['bias', 'predict', 'honest', 'fit', 'before'],
          model: 'If I write predictions first, I cannot quietly change them to match what I see. It protects me from confirmation bias and makes it clear which predictions the evidence supported and which it did not.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The project plan',
          kind: 'write',
          prompt: 'Write your plan in 5 to 7 sentences. Give your case and question, the three kinds of evidence, one safety or ethics point, and two theories with a prediction each.',
          starter: 'I will study a place.',
          tests: [
            { name: 'States a question (a why or how)', uses: 'why|how|\\?', flags: 'i' },
            { name: 'Names the three kinds of evidence', uses: 'document|sign|policy|website|menu', flags: 'i' },
            { name: 'Mentions observation and a conversation', uses: 'observ', flags: 'i' },
            { name: 'Mentions a conversation or interview', uses: 'conversation|interview|talk', flags: 'i' },
            { name: 'Names two theories', count: 'Weber|Marx|Durkheim|Goffman|Bourdieu|Foucault|function|conflict|interaction|rationaliz|social capital|labeling|Du Bois', min: 2, flags: 'i' },
            { name: 'States a prediction', uses: 'predict|expect|should see|if ', flags: 'i' },
            { name: 'Mentions ethics: permission, public, anonymous or privacy', uses: 'permission|public|anonym|privacy|consent|no names', flags: 'i' },
            { name: '5 to 7 sentences', sentences: [5, 7] },
            { name: '60 to 170 words', words: [60, 170] },
          ],
          hints: [
            'Start with the case and the question, for example why customers at a campus café choose the screen or the counter.',
            'Then list a document, an observation and a conversation, say you will stay public and ask permission, and give each theory a prediction.',
          ],
          solution: 'My case is the campus café, and my question is why customers choose the self-order screen or the counter. I will gather three kinds of evidence: the sign above the screen as a document, two 20-minute observations counting who uses which, and a short conversation with one customer who agrees. I will stay in the public area, use no names or photos, and ask permission before I talk to anyone. Weber’s idea of rationalization predicts more screen use when the line is long. An interaction view predicts that regulars who are greeted by name will use the counter. I expect the counts to show which prediction fits better, and I will write both down before I begin.',
          review: 'A good plan names a small public case with a real question, three kinds of evidence, an ethics point and two theories that predict different things.',
          after: 'That is a plan you can carry out this week.',
        },
      },
      { say: 'Next time, you go out and collect the evidence, and I will show you how to record it so that it is worth something.' },
    ],
    recap: [
      'A good case is small, observable, public and safe, with a real why or how you cannot yet answer.',
      'Plan three kinds of evidence: a document, observation and a short conversation. Budget the minutes and stay ethical.',
      'Choose two theories that predict different things and write the predictions before you collect anything.',
      'Keep the project small enough to finish. A finished small brief beats a big plan that never happens.',
    ],
    words: [
      { term: 'case', means: 'the one real situation you study closely' },
      { term: 'observation', means: 'watching and recording what happens, without taking part' },
      { term: 'document', means: 'a written source such as a sign, policy or web page' },
      { term: 'confirmation bias', means: 'noticing only the evidence that fits what you already believe' },
      { term: 'consent', means: 'a person’s clear agreement, given freely and informed' },
    ],
    homework: {
      deed: 'Write your one-page project plan and save one public document',
      how: '1. Choose a small, public case from your life, such as a café, a library floor, a club or a public team schedule page.\n2. Write a one-page plan: your question, why the case is safe, the three kinds of evidence with a time budget, and two theories with a prediction each.\n3. Find one public document about the case, such as a sign, a menu, a policy or a web page. Note its date and author and save a copy or a note about it.\n4. Keep the plan and the document note together in one folder.',
    },
  },

  {
    id: 'soc301-14',
    title: 'Your project: gather the evidence',
    minutes: 14,
    goals: [
      'Write field notes that separate what you saw from what you think',
      'Count and tally an observation so it can be compared',
      'Hold a short, consent-based conversation and keep the notes private',
    ],
    steps: [
      {
        say: 'Plan done. Today you go and gather. The whole value of this lesson is one habit: keep what you saw apart from what you think it means.',
        board: {
          title: 'Lesson 14: Gather the Evidence',
          lines: [
            'Field notes: observe first, interpret second',
            'Counts: tally so you can compare',
            'A short conversation, with permission',
            'Keep everything private and tidy',
          ],
        },
      },
      { say: 'Start an evidence log. A simple spreadsheet or notebook page works. Each entry gets a date, the kind of source and a one-line description.' },
      {
        say: 'In your notes, put what you saw on one side and what you think on the other.',
        board: {
          title: 'Observation vs interpretation',
          lines: [
            'Observe: “At 12:10 six people stood in line; two left.”',
            'Interpret: “They were annoyed.” (a guess)',
            'Observe: “A man glanced at his watch twice.”',
            'Keep guesses in a separate column',
          ],
        },
      },
      { say: 'Researchers who watch people jot short notes on the spot, then write them up soon after, while memory is fresh. Do the write-up the same day.' },
      { say: 'A count is evidence you can compare. Make a tally sheet: time blocks down the side, and the things you will count across the top.' },
      { say: 'Here is a worked example. Maya watches a café’s ordering area. In two sessions she counts 40 customers, and 26 of them use the screen kiosk.' },
      {
        solve: {
          title: 'The kiosk share',
          prompt: 'Maya counted 40 customers and 26 used the kiosk. What percent used the kiosk?',
          answer: 65,
          unit: '%',
          accept: ['65%', '65 percent'],
          hints: [
            'Divide the kiosk users by all customers: 26 ÷ 40.',
            '26 ÷ 40 is 0.65. Multiply by 100.',
          ],
          solution: '26 ÷ 40 = 0.65, which is 65%.',
          after: 'Sixty-five percent in her sample. She must also say how many sessions and what hours, since that changes the meaning.',
        },
      },
      {
        say: 'Now the conversation. Ask permission first, and say four things before you ask a question.',
        board: {
          title: 'Asking permission',
          lines: [
            'Who you are',
            'What the project is for',
            'That you will use no names',
            'That they can stop at any time',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening is the best way to ask a customer for a short chat?',
          replies: [
            'Class project on ordering here: may I ask three quick questions? No names; stop anytime.',
            'Excuse me, you must have an opinion about the kiosk.',
            'I’m recording this, so just talk normally.',
            'This will only take a minute, and I need your name and email.',
          ],
          right: 0,
          why: 'It says who you are, what it is for, what you will do with the answers and that they may stop. Secret recording or collecting names without need breaks consent.',
        },
      },
      { say: 'Ask your stories. “Tell me about the last time you ordered here.” Then listen. Write down what they actually say, in quotation marks if you can.' },
      { say: 'Do not forget the document. Note its date and who made it. A sign saying “Order here” tells you what the owner wants you to do.' },
      {
        say: 'Hunt for the case that does not fit. It is the most useful evidence you will collect.',
        board: {
          title: 'The case that does not fit',
          lines: [
            'A regular who uses the kiosk',
            'A stranger who uses the counter',
            'A rush hour with no line at all',
            'Write each one down, even if you dislike it',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these notes is an observation and not an interpretation?',
          replies: [
            'The staff seemed bored with the kiosk',
            'At 12:10 two people walked past the kiosk to the counter and ordered a coffee',
            'Customers clearly prefer people to machines',
            'The owner wants to cut jobs',
          ],
          right: 1,
          why: 'It records what happened without guessing at feelings or motives. “Seemed,” “clearly prefer” and “wants” are interpretations, and need their own evidence.',
        },
      },
      {
        lab: {
          title: 'Observation or interpretation?',
          at: 1,
          intro: 'Come to the survey wall. Priyanka pinned four field-note lines. Sort each as an observation or an interpretation.',
          steps: [
            {
              do: 'Read line one',
              ask: '“At 1:05 pm, eight people sat in the quiet room; none spoke.” What is this?',
              replies: ['An observation', 'An interpretation'],
              right: 0,
              why: 'It records time, number and behavior that anyone could check, with no guess at why.',
            },
            {
              do: 'Read line two',
              ask: '“The students felt nervous about talking.” What is this?',
              replies: ['An observation', 'An interpretation'],
              right: 1,
              why: 'Feelings cannot be seen. This is a guess, so it belongs in the interpretation column until someone says so.',
            },
            {
              do: 'Read line three',
              ask: '“A woman waved a friend over and whispered; two people glanced up.” What is this?',
              replies: ['An observation', 'An interpretation'],
              right: 0,
              why: 'Actions and reactions that could be seen by anyone. It is a good detail, with no motives added.',
            },
            {
              do: 'Read line four',
              ask: '“The rules obviously work.” What is this?',
              replies: ['An observation', 'An interpretation'],
              right: 1,
              why: '“Obviously work” is a judgment. The evidence would be, for example, counts of how often the rule was followed.',
            },
          ],
          record: 'In your own words: why keep the interpretation in a separate column?',
          after: 'Keep the two apart and you can show anyone what you saw, and let them judge what you made of it.',
        },
      },
      { say: 'Privacy last. Write roles, not names: “a customer in a blue coat.” Keep notes where others cannot read them, and drop identifying details.' },
      {
        note: {
          prompt: 'Write three jottings, observation only, about the place where you are right now. No guesses about feelings.',
          example: 'At 3:40 pm, four people at the table; two were looking at phones. A door opened twice.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write up a field note',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, write up a field note about a public place you can see. Give the time and place, at least one count, one thing someone said in quotation marks, and a last line that starts “My interpretation:”.',
          starter: 'People were there.',
          tests: [
            { name: 'Gives a time or period', uses: '\\d{1,2}(:\\d\\d)? ?(a\\.?m\\.?|p\\.?m\\.?)|minute|morning|afternoon|evening|noon', flags: 'i' },
            { name: 'Includes a count', uses: '\\d+|one|two|three|four|five|six|seven|eight|nine|ten', flags: 'i' },
            { name: 'Includes a quotation', uses: '[“"]', flags: '' },
            { name: 'Ends with “My interpretation:”', uses: 'My interpretation:', flags: '' },
            { name: 'Uses roles, not names (no “Mr.” or “Ms.”)', lacks: 'Mr\\. |Ms\\. |Mrs\\. ', flags: '' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Open with the time and place, then count something: how many people, how many used the screen, how long the line was.',
            'Include one thing you heard, in quotation marks, and put your guess in the last line, starting “My interpretation:”.',
          ],
          solution: 'At 12:10 pm in the campus café, six people stood in line at the counter while the kiosk by the door had no one at it. Two left without ordering after about three minutes. A customer in a blue coat said, “I’ll just use the screen,” and walked to the kiosk. Another customer waved to the person behind the counter and was greeted back. My interpretation: the line may have pushed some people toward the screen, but regulars may prefer the counter.',
          review: 'A good field note gives the time and place, counts something, quotes someone and keeps the guess in a clearly marked last line.',
          after: 'That is a note you could hand to another person, who could see what happened without trusting your guesses.',
        },
      },
      { say: 'Next time we test your predictions against what you collected, and fix what is weak.' },
    ],
    recap: [
      'Start an evidence log and write field notes with observations and interpretations kept apart.',
      'Count and tally so evidence can be compared, and report how many sessions and which hours.',
      'Ask permission for a conversation, say what it is for and use no names. Look for the case that does not fit.',
      'Protect privacy: roles, not names, no identifying details, and notes kept where others will not read them.',
    ],
    words: [
      { term: 'field notes', means: 'notes you write while watching or soon after, of what happened' },
      { term: 'tally', means: 'a count made by marking each case as it happens' },
      { term: 'evidence log', means: 'a dated list of every source and piece of evidence you collect' },
      { term: 'interpretation', means: 'what you think an observation means, which needs its own evidence' },
      { term: 'disconfirming case', means: 'a case that does not fit your explanation' },
    ],
    homework: {
      deed: 'Do one 20-minute observation, one short chat, and log them',
      how: '1. Go to your public case for 20 minutes. If it is a business such as a café, tell the staff what you are doing and follow what they say. Make a tally sheet and count what you planned to count. Write field notes with observations and interpretations in separate columns.\n2. If someone agrees, have a 10-minute conversation with permission. Ask “Tell me about the last time you…”. Use no names and do not record unless they say yes. If no one agrees, skip this and say so.\n3. Write up your notes the same day and add each source to your evidence log with its date.\n4. Note one case that did not fit your predictions.',
    },
  },

  {
    id: 'soc301-15',
    title: 'Your project: test and improve it',
    minutes: 14,
    goals: [
      'Compare each prediction with the evidence and rate how well it fits',
      'Check your tagging with a second reader and use the result',
      'Match the strength of your claims to the strength of your evidence',
    ],
    steps: [
      {
        say: 'You have evidence. Today you test your story against it, and then try hard to break it. Good work gets better by surviving a hard look.',
        board: {
          title: 'Lesson 15: Test and Improve',
          lines: [
            'Compare predictions with evidence',
            'Look for what breaks your story',
            'Check with a second reader',
            'Fit your claims to your evidence',
          ],
        },
      },
      { say: 'Open your plan and your notes side by side. For each prediction, ask: what did I actually find?' },
      {
        say: 'Make a table with one row per prediction. Rate each fit honestly.',
        board: {
          title: 'The prediction table',
          lines: [
            'Prediction: kiosk use rises when the line is long',
            'Found: 7 of 9 customers in long lines used it',
            'Fit: mostly fits',
            'Prediction: regulars use the counter',
            'Found: three did, two did not → partly fits',
          ],
        },
      },
      { say: 'Use three ratings: fits, partly fits, does not fit. Do not round up. A “partly” is useful, because it shows where a theory runs out.' },
      { say: 'Now the hard part. Hunt for the case that breaks your story. Confirmation bias makes us notice what fits and skip what does not.' },
      {
        check: {
          ask: 'Your notes show one prediction did not fit at all. What should you do?',
          replies: [
            'Leave it out, because it weakens the brief',
            'Change the prediction so it fits what you found',
            'Report it plainly and say what it suggests about the theory or about your measure',
            'Collect more data until it fits',
          ],
          right: 2,
          why: 'A prediction that fails is a result, and often the most interesting one. Reporting it honestly makes the rest of the brief believable. Changing it afterward is cheating yourself.',
        },
      },
      { say: 'Next, a rival explanation. Maybe the line was long because of the weather, not because of the café’s choices. What else could explain your pattern?' },
      { say: 'Then ask a second person to check you. Give a friend a batch of about 20 of your notes and your tag names, and ask them to tag the notes alone.' },
      {
        solve: {
          title: 'Do you agree?',
          prompt: 'You and a friend each tagged the same 28 notes. You matched on 21. What is the percent agreement?',
          answer: 75,
          unit: '%',
          accept: ['75%', '75 percent'],
          hints: [
            'Divide the matches by the notes tagged: 21 ÷ 28.',
            '21 ÷ 28 is 0.75. Multiply by 100.',
          ],
          solution: '21 ÷ 28 = 0.75, which is 75% agreement.',
          after: 'Seventy-five percent means the tag names need work. Talk through each mismatch, sharpen the definitions, and tag again.',
        },
      },
      { say: 'Disagreements are information. Often two people read one note differently because the tag was vague. Fix the tag, not the people.' },
      {
        say: 'Before you rewrite, run this checklist on your draft.',
        board: {
          title: 'The improvement checklist',
          lines: [
            'Is every claim tied to a note, count or document?',
            'Are actors named instead of “society”?',
            'Are observations kept apart from guesses?',
            'Is each limit stated and specific?',
            'Are names, faces and identifying details removed?',
          ],
        },
      },
      { say: 'Last, the strength of your words. Seven observations cannot prove a theory. Use words that match your evidence: “fits,” “suggests,” “may.”' },
      {
        say: 'Compare these two ways of saying the same finding.',
        board: {
          title: 'Calibrating your claims',
          lines: [
            'Too strong: “This proves people prefer machines.”',
            'Calibrated: “In this café, most customers in long lines',
            'chose the kiosk, which fits the efficiency idea.”',
            'Watch for: proves, always, everyone, never',
          ],
        },
      },
      {
        check: {
          ask: 'You watched 30 customers at one café. Which claim fits that evidence best?',
          replies: [
            'People always prefer machines to people',
            'This proves the café should replace its cashiers',
            'Kiosks cause lines to disappear everywhere',
            'At this café, most customers chose the kiosk, which fits the efficiency idea',
          ],
          right: 3,
          why: 'It says where, when and how many, and says only that the evidence fits. The others claim proof, universals or causes far beyond thirty customers at one café.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is it good to report a prediction that did not fit?',
          look: ['honest', 'result', 'trust', 'limit', 'theory'],
          model: 'A failed prediction is a real result. It shows where a theory runs out or my measure was weak, and reporting it makes the rest of my claims easier to trust. Hiding it would give a false picture.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Write the findings and limits',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences on your findings. Say which prediction fit best, one that fit only partly or not at all, one rival explanation, and one limit, using calibrated words like “fits” or “suggests”.',
          starter: 'My project proved my theory.',
          tests: [
            { name: 'Uses calibrated words (fits, suggests, may, partly)', uses: 'fit|suggest|may |partly|might|consistent', flags: 'i' },
            { name: 'Does not claim proof', lacks: '\\bproves?\\b|\\bproved\\b|always|everyone|never', flags: 'i' },
            { name: 'Reports a prediction that fit only partly or not', uses: 'partly|did not fit|did not match|only partly|not fit|failed', flags: 'i' },
            { name: 'Names a rival explanation', uses: 'rival|alternative|another explanation|could also|instead|weather|other explanation', flags: 'i' },
            { name: 'States a limit (small sample, one place…)', uses: 'limit|small|one (café|cafe|place|location)|few|only', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 140 words', words: [45, 140] },
          ],
          hints: [
            'Say which prediction fit best and how you know, with a count or a note, using words like “fits” or “suggests.”',
            'Then report the prediction that only partly fit, one rival explanation, and one limit such as a small sample from one place.',
          ],
          solution: 'The prediction that fit best was the efficiency idea: in my two sessions, most customers in long lines chose the kiosk, which suggests the line pushed them toward it. The interaction prediction fit only partly, because three regulars used the counter but two used the kiosk. A rival explanation is that bad weather made the line longer, so the weather and not the café could explain the pattern. My evidence is limited: two short sessions at one café and a few notes, so I treat these as suggestions, not conclusions.',
          review: 'A good findings paragraph rates fit honestly, reports a partial fit, names a rival explanation, states specific limits and uses calibrated words.',
          after: 'Careful and honest. That paragraph will make the whole brief more believable.',
        },
      },
      { say: 'Next time you finish the brief and decide how to show it to the world.' },
    ],
    recap: [
      'Make a prediction table and rate each fit as fits, partly fits or does not fit. Report failures plainly.',
      'Hunt for the case that breaks your story and name a rival explanation.',
      'Have a second reader tag some notes alone, compute agreement and sharpen vague tags.',
      'Match your words to your evidence: “fits” and “suggests,” not “proves.”',
    ],
    words: [
      { term: 'prediction table', means: 'a table that sets each prediction beside what was found' },
      { term: 'second reader', means: 'another person who checks your reading of the same evidence' },
      { term: 'percent agreement', means: 'the share of items two people tagged the same way' },
      { term: 'calibrated claim', means: 'a claim worded to match how strong the evidence is' },
      { term: 'limitation', means: 'a specific weakness in your evidence or method' },
    ],
    homework: {
      deed: 'Do your second observation, test your predictions, ask a reader',
      how: '1. Spend 20 minutes on a second observation at a different time. Add it to your log with its tally.\n2. Make a prediction table with one row per prediction: what you predicted, what you found, and fits / partly fits / does not fit.\n3. Give a friend about 20 of your notes and your tag names. Ask them to tag the notes alone, then compare and compute the percent agreement.\n4. Write one rival explanation and one limit. Keep the table and the agreement result.',
    },
  },

  {
    id: 'soc301-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Assemble the two-page brief and clear it of identifying details',
      'Turn the project into a strong résumé line and a sixty-second answer',
      'Choose a next step in learning sociology',
    ],
    steps: [
      {
        say: 'Last lesson. You have a plan, evidence and a tested story. Today you finish the brief and learn to show it, to a portfolio reviewer or an interviewer.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The two-page brief',
            'Clean it before you share it',
            'One résumé line',
            'A sixty-second answer',
          ],
        },
      },
      { say: 'The brief is two pages. If it is longer, you have not decided what matters. Write the top first, since it is what most people will read.' },
      {
        say: 'Here is the shape.',
        board: {
          title: 'The two-page case brief',
          lines: [
            'Top: your question and answer in two sentences',
            'The case and the three kinds of evidence',
            'Theory one, theory two: prediction and what fit',
            'Rival explanation and limits',
            'What you would do or study next',
          ],
        },
      },
      { say: 'Add one small table or figure: your counts, or your prediction table. A reader who sees your numbers trusts the rest more.' },
      { say: 'Now clean it. Before sending it anywhere, remove names, photos, small details that point to one person, and anything you promised to keep private.' },
      {
        say: 'Run this list before you share.',
        board: {
          title: 'Before you share',
          lines: [
            'No names, photos or identifying details',
            'Quotes anonymous and used with permission',
            'Sources and dates named',
            'Limits stated plainly',
            'The place described, not exposed',
          ],
        },
      },
      {
        check: {
          ask: 'Your brief mentions “the barista with the red apron who said the owner is cutting hours.” Before sharing, what do you do?',
          replies: [
            'Leave it, since it is true',
            'Remove or generalize it, since it could identify her and cost her trouble',
            'Add her name to make it credible',
            'Add a photo to prove it',
          ],
          right: 1,
          why: 'A detail that points to one person can harm them, even if you meant no harm. Say “a staff member” and keep the quote only if it was given with permission and cannot be traced.',
        },
      },
      { say: 'A résumé line shows what you did, how, and what you produced. Use a strong verb, say the method and use your real numbers. Never invent one.' },
      {
        say: 'Here is a model, with a project different from yours.',
        board: {
          title: 'A résumé line',
          lines: [
            'Analyzed why students choose quiet library floors,',
            'using two sociological theories, 3 observations',
            'and 4 short interviews; wrote a 2-page brief',
            'covering findings, rival explanations and limits.',
          ],
        },
      },
      {
        lab: {
          title: 'Pick the strongest line',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka laid out résumé lines for the same project. Pick the strongest for each choice.',
          steps: [
            {
              do: 'Choose the verb',
              ask: 'Which opening is strongest for a project line?',
              replies: [
                'Was involved in a sociology project',
                'Analyzed how customers choose between a kiosk and a counter',
                'Helped with some research',
              ],
              right: 1,
              why: 'A specific verb and a specific object tell the reader what you did. “Involved” and “helped” hide it.',
            },
            {
              do: 'Choose the method',
              ask: 'Which method phrase is best?',
              replies: [
                'using lots of data',
                'using two theories, two observations and a short interview',
                'using a variety of skills',
              ],
              right: 1,
              why: 'It names the real methods and amounts. “Lots of data” and “a variety of skills” cannot be checked.',
            },
            {
              do: 'Choose the result',
              ask: 'Which ending is best for a small project?',
              replies: [
                'and revolutionized how cafés work',
                'and wrote a 2-page brief with findings and limits',
                'and proved the kiosk is better',
              ],
              right: 1,
              why: 'It names a real product and does not overclaim. A small project cannot revolutionize or prove anything, and employers notice.',
            },
          ],
          record: 'In your own words: write your own résumé line for your project, with your real numbers.',
          after: 'Verb, method, product, no inflation. That is a line an employer can believe.',
        },
      },
      { say: 'Where to keep it: a portfolio folder with the brief as a PDF, a one-line description and the date. Check the privacy list again before sharing online.' },
      {
        say: 'Interviews often ask, “Tell me about a project.” Answer in four beats. This is called the STAR method.',
        board: {
          title: 'A sixty-second answer (STAR)',
          lines: [
            'Situation: the case and the question',
            'Task: what you set out to find out',
            'Action: the evidence and the two theories',
            'Result: what fit, what did not, what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'In a sixty-second answer, which belongs in the “Result” beat?',
          replies: [
            'What the café sells and when it opened',
            'The weather on the days you observed',
            'The list of every note you took',
            'What fit, what did not, and what you would do next',
          ],
          right: 3,
          why: 'The result is what you found and learned, including the part that did not fit. The other items are background or detail an interviewer does not need yet.',
        },
      },
      { say: 'What next? SOC 203 teaches research methods, including surveys. SOC 302 covers movements, SOC 201 social problems. Statistics helps with all.' },
      { say: 'For reading, try The Sociological Imagination by C. Wright Mills, about seeing private troubles as public issues. Your project did that, small.' },
      {
        explain: {
          ask: 'In your own words, what did your project show you that reading about theory could not?',
          look: ['evidence', 'fit', 'limits', 'predict', 'learned'],
          model: 'Reading showed me what the theories say. Doing the project showed me how hard it is to turn them into predictions, how messy real evidence is, and how some predictions fit and others do not. I learned to state limits honestly.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Your sixty-second answer',
          kind: 'write',
          prompt: 'Write your sixty-second interview answer in 5 to 7 sentences. Cover the situation, the task, your actions with two theories and the result, including one limit.',
          starter: 'I did a project.',
          tests: [
            { name: 'Says the question or case', uses: 'question|wanted to (know|find|understand)|asked|case', flags: 'i' },
            { name: 'Names the evidence you gathered', uses: 'observ|interview|document|conversation|counted', flags: 'i' },
            { name: 'Names two theories or ideas', count: 'Weber|Marx|Durkheim|Goffman|Bourdieu|Foucault|function|conflict|interaction|rationaliz|social capital|Du Bois', min: 2, flags: 'i' },
            { name: 'States what you found', uses: 'found|result|fit|learned|showed|suggest', flags: 'i' },
            { name: 'States a limit or next step', uses: 'limit|small|next|could not|cannot|would', flags: 'i' },
            { name: '5 to 7 sentences', sentences: [5, 7] },
            { name: '70 to 170 words', words: [70, 170] },
          ],
          hints: [
            'Open with the situation: the place you studied and the question you wanted to answer.',
            'Say what you did with two theories and your evidence, then give the result, including a limit and what you would do next.',
          ],
          solution: 'For a class project, I wanted to understand why customers at a campus café choose a self-order screen or the counter. I planned three kinds of evidence: a sign, two short observations and one conversation. I used Weber’s idea of rationalization, which predicted more screen use in long lines, and an interaction view, which predicted that regulars would use the counter. I found that the efficiency prediction fit well, and the regulars prediction fit only partly. My main limit is that I only watched one café for a short time. If I did it again, I would add more sessions and a short survey.',
          review: 'A good answer tells a short story: the question, what was done, what was found, including a partial fit, and an honest limit and next step.',
          after: 'That is a real answer to a real interview question, and it is true.',
        },
      },
      { say: 'That is SOC 301 finished. You now have the theories, the practice, the job skills and a project you made yourself. Keep using them.' },
    ],
    recap: [
      'The brief is two pages: the answer on top, the case and evidence, two theories with what fit, rival explanations and limits, and a next step.',
      'Before sharing, remove names, photos and identifying details, and state your limits plainly.',
      'A résumé line gives a strong verb, your real method and numbers, and a real product. Never inflate it.',
      'Answer “Tell me about a project” in four beats: situation, task, action, result, with an honest limit.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'STAR method', means: 'situation, task, action, result: a shape for telling a project story' },
      { term: 'brief', means: 'a short document that gives an answer and the evidence for it' },
      { term: 'anonymize', means: 'remove details that could identify a person' },
      { term: 'next step', means: 'the follow-up you would do if you continued the work' },
    ],
    homework: {
      deed: 'Finish the brief, clean it, and show it to one person',
      how: '1. Assemble your two-page brief: the answer on top, the case and evidence, two theories with what fit, a rival explanation and limits, and a next step. Add your counts or prediction table.\n2. Run the privacy list: remove names, photos and identifying details.\n3. Write one résumé line with your real numbers and a 60-second STAR answer.\n4. Save the brief as a PDF in a portfolio folder and send it to one person who will read it, such as a friend, teacher or mentor, and ask for one comment.',
    },
  },
];

export const EXAM = [
  {
    ask: 'In Marx’s terms, which person belongs to the proletariat?',
    replies: [
      'A software engineer who owns no company and sells her time for a salary',
      'A factory owner who hires workers',
      'A landlord who lives on rents from many buildings',
      'A shareholder who lives on dividends',
    ],
    right: 0,
    why: 'Class depends on your relation to the means of production. The proletariat owns none and must sell its labor. The others own property that produces income.',
  },
  {
    ask: 'A researcher spends a month riding with taxi drivers to learn what “a good fare” means to them. Whose approach is this?',
    replies: [
      'Marx’s class analysis',
      'Durkheim’s social facts',
      'Weber’s verstehen, interpretive understanding',
      'Merton’s manifest functions',
    ],
    right: 2,
    why: 'Weber held that to explain action you first grasp the meaning it has for the actors. That is verstehen.',
  },
  {
    ask: 'A town’s only factory closes. Rules and routines fade, and many people feel lost. Which Durkheim term fits best?',
    replies: [
      'Surplus value',
      'Anomie',
      'Verstehen',
      'Panopticon',
    ],
    right: 1,
    why: 'Anomie is a state of weak or failing norms, as when a major source of work and routine disappears.',
  },
  {
    ask: 'A school bell and grades system leads students to monitor their own conduct, even when no teacher is in the room. Whose idea fits?',
    replies: [
      'Bourdieu’s cultural capital',
      'Du Bois’s color line',
      'Blumer’s third premise',
      'Foucault’s discipline and self-surveillance',
    ],
    right: 3,
    why: 'Foucault argued that modern power works through routines, records and the chance of being watched, so people come to police themselves.',
  },
  {
    ask: 'A false rumor that a bank is failing makes customers withdraw their money, and the bank does fail. This is an example of…',
    replies: [
      'Anomie',
      'A latent function',
      'Alienation',
      'A self-fulfilling prophecy',
    ],
    right: 3,
    why: 'Merton described how a belief defined as real can bring about the very thing believed. It follows the Thomas theorem.',
  },
  {
    ask: 'A waiter is polished with customers and relaxed in the kitchen. Goffman’s terms for this are…',
    replies: [
      'Mechanical and organic solidarity',
      'Front stage and back stage',
      'Base and superstructure',
      'Structure and agency',
    ],
    right: 1,
    why: 'Goffman’s dramaturgy compares social life to theater, with a performance for an audience and a place where it is dropped.',
  },
  {
    ask: 'A Black woman’s discrimination claim fails because the court sees “race” and “sex” as separate and neither fits her case. Who named the idea behind this problem?',
    replies: [
      'Kimberlé Crenshaw, with intersectionality',
      'Pierre Bourdieu, with habitus',
      'Émile Durkheim, with anomie',
      'Herbert Blumer, with the three premises',
    ],
    right: 0,
    why: 'Crenshaw coined intersectionality in 1989 using such cases. Overlapping systems can create experiences that no single category captures.',
  },
  {
    ask: 'Two students have identical grades, but only one was raised knowing how to approach professors and ask for letters. Which concept names this advantage?',
    replies: [
      'Surplus value',
      'Mechanical solidarity',
      'Cultural capital',
      'The panopticon',
    ],
    right: 2,
    why: 'Bourdieu’s cultural capital covers knowledge, tastes and manners that pay off in institutions, usually passed down by upbringing.',
  },
  {
    ask: 'Which question is a good fit for symbolic interactionism?',
    replies: [
      'How many people did the factory employ?',
      'Who owns the biggest firms in the town?',
      'What does a school’s tax rate do for local stability?',
      'How do people come to treat a gesture as respectful or rude?',
    ],
    right: 3,
    why: 'Interactionism asks how meanings arise in encounters. The others are about counts, ownership and function.',
  },
  {
    ask: 'An analyst applies one theory to a case and says it explains everything. Why is that a weak habit?',
    replies: [
      'Because theories can never be used on real cases',
      'Because every theory is false',
      'Because each theory leaves some things dark, so you should say what it misses',
      'Because only functionalism is allowed in sociology',
    ],
    right: 2,
    why: 'Every perspective lights up some things and not others. Stating what a theory cannot explain keeps the analysis honest.',
  },
  {
    ask: 'A passage says rules can make work predictable but may cost workers their judgment. A classmate summarizes it as “The author thinks rules are evil.” What is wrong with that?',
    replies: [
      'Nothing, because a summary should show what the author feels',
      'It turns a described trade-off into a verdict the passage never gives',
      'It should have included a number',
      'It is too long to be a summary',
    ],
    right: 1,
    why: 'The passage describes a trade-off: predictability gained, judgment lost. A summary keeps both sides and adds no opinion the author did not state.',
  },
  {
    ask: 'Counties with more bookstores have higher average incomes. A writer says reading in bookstores raised each person’s income. Which error is this?',
    replies: [
      'Presentism',
      'A straw man',
      'A just-so story',
      'The ecological fallacy',
    ],
    right: 3,
    why: 'The data are about counties, but the claim is about each person. A pattern across groups does not tell you what happens to individuals, and other things, such as wealth, could explain both.',
  },
  {
    ask: 'In a survey, 30 of 150 night-shift workers and 60 of 200 day-shift workers joined a gym program. How many percentage points higher is the day-shift rate?',
    replies: [
      '5 points',
      '50 points',
      '10 points',
      '30 points',
    ],
    right: 2,
    why: 'Night shift is 30 ÷ 150 = 20%. Day shift is 60 ÷ 200 = 30%. The gap is 30 − 20 = 10 percentage points. Compare rates, not raw counts.',
  },
  {
    ask: 'A team averaged 50 people over a year and 8 people left. What is the yearly turnover rate?',
    replies: [
      '16%',
      '8%',
      '25%',
      '6.25%',
    ],
    right: 0,
    why: 'Turnover is people who left divided by average headcount: 8 ÷ 50 = 0.16, so 16%.',
  },
  {
    ask: 'Exit interviews were promised confidential. A manager asks which person said the schedule was unfair. What is the best answer?',
    replies: [
      'Say who it was, since managers need to know',
      'Guess from the dates people left',
      'Decline to name anyone, report the theme, and offer an anonymous survey',
      'Delete the schedule theme from the report',
    ],
    right: 2,
    why: 'Keeping a promise of confidentiality is part of the work. Report the theme, not the person, and offer a safe way to learn more.',
  },
  {
    ask: 'Which question is best for learning why a customer skips a new app feature?',
    replies: [
      'Don’t you find the feature confusing?',
      'Tell me about the last time you thought of using it.',
      'Would you use it if it were free?',
      'Rate the feature from one to ten.',
    ],
    right: 1,
    why: 'It asks for a real recent event and does not hint at an answer. The others lead the person, ask for a guess, or give a score with no reason.',
  },
  {
    ask: 'A news story cites a group’s press release as proof that “thousands” are unhappy, with no method listed. What should a brief writer do?',
    replies: [
      'Repeat it as fact because it was published',
      'Drop it and never mention the group’s view',
      'Treat it as strong evidence because the number is large',
      'Report it as the group’s view and look for data that can be checked',
    ],
    right: 3,
    why: 'An advocacy group’s view is worth reporting as theirs, but with no method it cannot be checked. Look for evidence that shows who, how and when.',
  },
  {
    ask: 'Which note from a field study is an observation, not an interpretation?',
    replies: [
      'At 12:10, six people stood in line and two left without ordering.',
      'People were annoyed by the wait.',
      'The line shows customers dislike the owners.',
      'Everyone prefers the kiosk.',
    ],
    right: 0,
    why: 'It records time, numbers and actions anyone could check. The others guess at feelings, motives or everyone’s preferences, which need their own evidence.',
  },
  {
    ask: 'You watched 30 customers at one café, and 21 used the kiosk. Which claim best fits that evidence?',
    replies: [
      'This proves the kiosk is better for everyone',
      'Kiosks are always chosen over cashiers',
      'At this café, most customers chose the kiosk, which fits efficiency, though the sample is small',
      'Nothing can be said from 30 people',
    ],
    right: 2,
    why: 'A calibrated claim says where, how many and that the evidence fits, and names the limit. The others claim proof or universals, or throw away real evidence.',
  },
  {
    ask: 'Which résumé line best describes a small class project?',
    replies: [
      'Did a sociology thing for fun.',
      'Analyzed why students pick quiet floors, using two theories, 3 observations and 4 interviews; wrote a brief.',
      'Expert in all of sociological theory.',
      'Proved that students need more quiet space.',
    ],
    right: 1,
    why: 'It has a strong verb, the real method and amounts, and a real product. The others are vague, inflated or claim proof a small project cannot give.',
  },
];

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
];

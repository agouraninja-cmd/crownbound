// SOC 302 — Social Movements & Change. Professor Luz Echeverri, the Community
// Room in the Agora (stations: the demonstration table, the survey wall;
// Priyanka the graduate assistant). Why people join movements (grievances are
// not enough; the free-rider problem; ties, availability, identity and
// frames), organizing, resources and strategy (resource mobilization,
// political opportunity, WUNC, the repertoire, why civil resistance has often
// won), famous movements and their results (Montgomery, suffrage, Prohibition,
// the ERA, Occupy, and what "success" means), and social media, protest and
// the future (speed against capacity, Arab Spring, Me Too, Black Lives Matter,
// slacktivism, surveillance, hybrid organizing). The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'soc302-1',
    title: 'Why people join movements',
    minutes: 13,
    goals: [
      'Explain why anger alone does not make a movement',
      'Describe the free-rider problem and what overcomes it',
      'Use ties, availability, identity and framing to explain who joins',
    ],
    steps: [
      {
        say: 'Welcome to SOC 302. Pull up a chair in the Community Room. Today’s puzzle: why would anyone go to the meeting?',
        board: {
          title: 'SOC 302 · Lesson 1: Why People Join',
          lines: [
            'Grievances are everywhere. Movements are rare.',
            'The free-rider problem',
            'Ties, availability, identity, frames',
          ],
        },
      },
      { say: 'Think of a street where the rent keeps rising. Almost everyone is angry. Yet on Thursday night, eleven people come to the meeting. Why those eleven?' },
      { say: 'That is the oldest question in this field. Complaints are common. Organized action is not.' },
      {
        say: 'First, what are we even talking about? Here is a working definition.',
        board: {
          title: 'A social movement is…',
          lines: [
            'a group of people acting together',
            'over time, not for one day',
            'to change something, or to stop a change',
            'often using tactics outside regular channels',
            'Both sides count: movements and countermovements',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is most clearly a social movement?',
          replies: [
            'A joke that spreads online for one afternoon',
            'A company’s advertising campaign',
            'A network of local groups pushing for new tenant protections for years',
            'One person writing a letter to the mayor',
          ],
          right: 2,
          why: 'A movement is collective, organized and sustained. A joke fades, an ad is run by a company for profit, and one letter is one person. The network lasts and acts together.',
        },
      },
      { say: 'Back to our puzzle. An economist, Mancur Olson, gave a sharp answer in 1965 in a book called The Logic of Collective Action.' },
      {
        say: 'His point: if a win helps everyone, then each person has a reason to let someone else do the work. That is the free-rider problem.',
        board: {
          title: 'The free-rider problem',
          lines: [
            'A win that helps everyone is a public good',
            'You get the benefit whether you help or not',
            'So the easy choice is to stay home',
            'If everyone thinks so, nothing happens',
          ],
        },
      },
      {
        solve: {
          title: 'Sixty tenants, one lawyer',
          prompt: 'A lawyer to fight an illegal rent hike costs $3,000. A win is worth $200 to each of the 60 tenants in the building. If every tenant pays an equal share, how many dollars does each one come out ahead?',
          answer: 150,
          unit: 'dollars',
          hints: [
            'Split the $3,000 bill evenly across 60 tenants.',
            '$3,000 ÷ 60 = $50 each. Then subtract that share from the $200 each tenant gains.',
          ],
          solution: 'Each share is $3,000 ÷ 60 = $50. Each tenant gains $200, so each is $200 − $50 = $150 ahead. Yet one tenant alone would pay $3,000 for a $200 gain, a loss.',
          after: 'Everyone gains if all chip in, yet no one wants to go first. That is the trap.',
        },
      },
      { say: 'So how do real groups get around it? They add reasons to join that come only from joining. Olson called them selective incentives.' },
      { say: 'Some are material, like a discount or a job. Many are social: friendship, respect, belonging, or the feeling that you did the right thing.' },
      {
        say: 'Later work found more. Here are four pushes that help explain who actually joins.',
        board: {
          title: 'Four pushes toward joining',
          lines: [
            'Grievance: you feel something is wrong',
            'Ties: someone you know asks you, and is going',
            'Availability: few things stop you from going',
            'Identity and frame: “this is about people like me”',
          ],
        },
      },
      { say: 'Sociologist Doug McAdam studied Freedom Summer, 1964. Hundreds of mostly white students applied to register Black voters in Mississippi. It was risky.' },
      { say: 'Some who were accepted went. Some backed out. Their opinions were much alike. What differed was ties: those who went knew others who were going.' },
      {
        check: {
          ask: 'Two students back a cause equally. Dana’s close friends are all signing up. Lee knows nobody involved. Who is likelier to show up first?',
          replies: [
            'Lee, because outsiders are more motivated',
            'Dana, because her friends make staying home costly',
            'Neither: belief alone decides',
            'Lee, because fewer friends means fewer distractions',
          ],
          right: 1,
          why: 'Like the Freedom Summer volunteers, the person with friends going is pulled in by them. Belief is needed but is not enough. Personal invitations are among the best predictors.',
        },
      },
      { say: 'McAdam also noted something plain: biographical availability. A person with no kids, no fixed shift and no heavy duties can say yes more easily.' },
      {
        say: 'The last push is framing, from Snow and Benford. A frame is a way of explaining a problem so it moves people to act. It has three jobs.',
        board: {
          title: 'The three jobs of a frame',
          lines: [
            'Diagnostic: what is wrong, and who is to blame',
            'Prognostic: what should be done',
            'Motivational: why you should act, and act now',
            '“Rent is up 40%. The owner can be made to bargain.',
            ' Your neighbors will be there Thursday, so join us.”',
          ],
        },
      },
      {
        lab: {
          title: 'Priyanka’s interview cards',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned up four interview cards. She is tagging why each person did or did not join. Help her tag them.',
          steps: [
            {
              do: 'Read card one',
              ask: '“I was angry about rent for years. Then my neighbor knocked and said, ‘We meet Thursday. Come with me.’ I went.” What pulled her in?',
              replies: ['Anger alone', 'A neighbor’s personal invitation', 'A news article'],
              right: 1,
              why: 'She had been angry for years and did nothing. The invitation from someone she knew is what changed her behavior. Anger was the fuel, the tie was the match.',
            },
            {
              do: 'Read card two',
              ask: '“I agree with them. But I work two jobs and have a toddler. I can’t do meetings.” Which idea fits best?',
              replies: ['A weak frame', 'The free-rider problem', 'Lack of biographical availability'],
              right: 2,
              why: 'He supports the cause but life leaves him no free hours. That is not free-riding or a bad message. He is simply unavailable.',
            },
            {
              do: 'Read card three',
              ask: '“If they win, my street gets the new crosswalk whether I go or not. So I stayed home.” Which idea fits best?',
              replies: ['Free-rider problem', 'Strong collective identity', 'Selective incentive'],
              right: 0,
              why: 'The crosswalk will help him either way, so his own effort seems unneeded. That is the free-rider logic, exactly as Olson described it.',
            },
            {
              do: 'Read card four',
              see: '“My roommates and my whole team went. I’d have felt strange staying home, and honestly it felt good to be part of it.” Priyanka tags it: ties, identity and a selective incentive (belonging).',
            },
          ],
          record: 'In your own words: which of the four pushes would matter most for you to join something?',
          after: 'Notice that two of her coders must tag the same cards and agree. That is how she keeps her own hopes out of it.',
        },
      },
      {
        check: {
          ask: 'A flyer says: “Our park is being sold. The council votes Tuesday. Come to City Hall and tell them no.” Which frame jobs does it do?',
          replies: [
            'Only diagnostic: it says what is wrong',
            'Diagnostic and prognostic, and the call to come is motivational',
            'None, because it names no group',
            'Only motivational: it never says what is wrong',
          ],
          right: 1,
          why: 'It names the problem (a sale), the action (tell the council no) and gives a reason to act now (Tuesday’s vote). That covers all three jobs.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “People join movements because they are angry.” What would you add or correct?',
          look: ['ties', 'free', 'availability', 'frame', 'invite'],
          model: 'Anger is common but most angry people never act. Joining depends on being asked by someone you know, being free to go, a frame that fits your identity, and rewards that outweigh the free-rider temptation to let others do it.',
        },
      },
      { say: 'Next time: once people are in, what does a movement need to last, and how does it choose what to do?' },
    ],
    recap: [
      'Grievances are common and movements are rare, so anger alone does not explain who joins.',
      'The free-rider problem: if a win helps everyone, staying home is tempting. Groups add selective incentives, like belonging.',
      'People join through ties, availability, identity and frames. Being asked by someone you know is one of the strongest pushes.',
    ],
    words: [
      { term: 'social movement', means: 'organized, lasting collective action to change society or resist a change' },
      { term: 'free-rider problem', means: 'the pull to let others do the work when you will share the benefit anyway' },
      { term: 'public good', means: 'a benefit that people get whether or not they helped to win it' },
      { term: 'selective incentive', means: 'a reward only for those who take part, such as belonging or a perk' },
      { term: 'biographical availability', means: 'having few duties that keep you from taking part' },
      { term: 'frame', means: 'a way of explaining a problem that moves people to act: what, why, how' },
    ],
    homework: {
      deed: 'Interview someone about why they joined a group or cause',
      how: 'Ask a friend, relative or classmate who joined a club, union, campaign or team cause. Ask four things: who invited you, what bothered you, what it cost you, and what you got out of it. Write the answers, then tag them: tie, availability, identity, frame.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'soc302-2',
    title: 'Organizing, resources and strategy',
    minutes: 14,
    goals: [
      'Name the resources a movement needs and the openings it can use',
      'Describe Tilly’s four signs of a strong show of force: WUNC',
      'Choose a goal, a target and a first tactic for a small campaign',
    ],
    steps: [
      {
        say: 'Last time we asked who joins. Today: once people are in the room, what does it take to turn them into a force?',
        board: {
          title: 'Lesson 2: Organizing and Strategy',
          lines: [
            'Resources a movement needs',
            'Openings: political opportunity',
            'Tactics, and why they work',
          ],
        },
      },
      { say: 'Say two hundred tenants hate their landlord. Anger is not an organization. Nobody has a list, a room, a budget or a plan.' },
      {
        say: 'In 1977, McCarthy and Zald argued that grievances are fairly steady. What changes is whether a group can gather resources: resource mobilization.',
        board: {
          title: 'Resources a movement gathers',
          lines: [
            'People and their time',
            'Money',
            'Skills: law, media, speaking, organizing',
            'Legitimacy: respected people who back it',
            'Networks and places to meet',
          ],
        },
      },
      { say: 'Aldon Morris showed that Black churches, colleges and local groups gave the civil rights movement leaders, meeting space, money and networks.' },
      {
        check: {
          ask: 'A town has many angry residents, but no meeting place, no money, no skilled leaders and no allies. What does resource mobilization predict?',
          replies: [
            'A big movement, since anger drives action',
            'Little organized action, until resources appear',
            'A movement, but only a violent one',
            'Nothing, because theory cannot predict',
          ],
          right: 1,
          why: 'The theory says grievances alone are not enough. Without people, places, skills and money, anger usually stays private or fades.',
        },
      },
      { say: 'The second ingredient is outside the movement: the openings in the world around it. Charles Tilly and Sidney Tarrow call this political opportunity.' },
      {
        say: 'Think of a door that is open a crack or slammed shut.',
        board: {
          title: 'Political opportunity: is the door open?',
          lines: [
            'Are institutions open to outside pressure?',
            'Are the people in power divided?',
            'Does the movement have allies inside?',
            'How costly is repression?',
            'A shock, such as a scandal, can open a door',
          ],
        },
      },
      { say: 'When elites split, a movement can play one side against the other. A friendly court or a council member who wants your votes is an ally.' },
      {
        say: 'Tilly also gave us a test for a show of force in the street. A crowd matters when it looks like four things at once. He called it WUNC.',
        board: {
          title: 'WUNC: what makes a show of force count',
          lines: [
            'Worthiness: sober, respectable, a fair cause',
            'Unity: marching together, same signs and message',
            'Numbers: head counts, signatures, turnout',
            'Commitment: costs paid, sacrifice, staying power',
          ],
        },
      },
      { say: 'Tilly also noted a repertoire of contention: marches, petitions, strikes, boycotts, sit-ins, lawsuits, lobbying. Each era has its familiar set.' },
      { say: 'Piven and Cloward added that ordinary people have little money but one big lever: they can stop cooperating, by striking or boycotting.' },
      {
        say: 'Now, is there evidence about which kinds of campaigns win? Yes. Erica Chenoweth and Maria Stephan studied 323 campaigns from 1900 to 2006.',
        board: {
          title: 'Why civil resistance often won',
          lines: [
            'Campaigns studied: 323 (1900–2006)',
            'Nonviolent campaigns succeeded about 53%',
            'Violent campaigns succeeded about 26%',
            'Nonviolent ones drew bigger, more varied crowds',
            'More people could join, so more pressure on the regime',
          ],
        },
      },
      { say: 'Those are results for campaigns trying to topple regimes or win independence, not every kind of cause. It is a strong pattern, not a law.' },
      {
        check: {
          ask: 'A group wants more people to join a regime-changing campaign. By the Chenoweth and Stephan findings, which feature of nonviolent action helps most?',
          replies: [
            'It is cheaper to print signs for it',
            'It is easier for children, elders and many kinds of people to join',
            'It makes arrests impossible',
            'It guarantees the government will talk',
          ],
          right: 1,
          why: 'Their explanation is participation: low-risk, low-barrier actions draw larger and more varied crowds, which puts more pressure on those in power. Nothing guarantees a result.',
        },
      },
      {
        lab: {
          title: 'Plan a bus-stop campaign',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a case: riders want a bus stop at the clinic. Let’s plan the campaign step by step.',
          steps: [
            {
              do: 'Choose the goal',
              ask: 'Which goal is best for a campaign?',
              replies: [
                'Make the bus system better for everybody',
                'Show the city that riders are angry',
                'The transit board adds a Route 9 stop at the clinic by September',
              ],
              right: 2,
              why: 'A good goal is specific, winnable and has a date. “Better for everybody” can never be won or lost, and “show anger” is a feeling, not a result.',
            },
            {
              do: 'Pick the target',
              ask: 'Who has the power to say yes?',
              replies: ['The transit board, which votes on stops', 'The whole city', 'The bus drivers'],
              right: 0,
              why: 'A target is the person or body who can grant the demand. A vague “everyone” cannot be pressured. The board decides, so pressure goes to the board.',
            },
            {
              do: 'Take the first step',
              see: 'Riders collect 400 signatures on the bus itself, and three riders speak at the board meeting. The board thanks them and tables the matter.',
            },
            {
              do: 'Escalate',
              ask: 'The board has put it off. What is the best next move?',
              replies: [
                'Give up, since they said no',
                'A bigger turnout at the next meeting, and ask the council members who appoint the board',
                'Insult the board on social media',
              ],
              right: 1,
              why: 'Escalation means raising the pressure in steps and widening it to those who hold power over the target. Quitting or insults cost the group its legitimacy.',
            },
          ],
          record: 'In your own words: how do a goal, a target and a tactic fit together?',
          after: 'Goal, target, tactic, then escalation. That is the skeleton of nearly every campaign, from a bus stop to a national bill.',
        },
      },
      {
        solve: {
          title: 'How many volunteer evenings?',
          prompt: 'A tenants’ union of 120 units wants a majority of units to sign before it goes to the landlord. 47 have signed. A volunteer gets about 6 signatures an evening. How many volunteer-evenings are needed? Round up to a whole number.',
          answer: 3,
          unit: 'evenings',
          hints: [
            'A majority of 120 is more than half: 61 units.',
            '61 − 47 = 14 more signatures. Divide by 6 per evening, then round up.',
          ],
          solution: 'A majority of 120 is 61. 61 − 47 = 14 signatures still needed. 14 ÷ 6 = 2.33, and you cannot work a third of an evening, so round up to 3 evenings.',
          after: 'Good organizers count like this constantly: a goal, a number, a plan.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, why do organization and resources matter more than how angry people are?',
          look: ['resources', 'organiz', 'grievance', 'leaders', 'plan'],
          model: 'Anger is common and steady, so it cannot explain why movements appear when they do. A movement needs people, money, skills, leaders, a place to meet and a plan. Anger without those stays scattered.',
        },
      },
      { say: 'Next time we test all this on the great cases, the winners, the losers and the ones in between.' },
    ],
    recap: [
      'Resource mobilization: grievances are steady, so what matters is gathering people, money, skills, legitimacy and networks.',
      'Political opportunity: divided elites, allies and open institutions give a movement room to win.',
      'A show of force counts when it has WUNC: worthiness, unity, numbers and commitment. Good strategy links goal, target and tactic.',
    ],
    words: [
      { term: 'resource mobilization', means: 'the view that movements arise where groups can gather people, money and skills' },
      { term: 'political opportunity', means: 'openings in the political world that make winning more likely' },
      { term: 'WUNC', means: 'Tilly’s signs of a strong show: worthiness, unity, numbers, commitment' },
      { term: 'repertoire of contention', means: 'the familiar set of protest tactics a society uses in a given time' },
      { term: 'target', means: 'the person or body with the power to grant a movement’s demand' },
      { term: 'escalation', means: 'raising pressure in steps when a first tactic fails' },
    ],
    homework: {
      deed: 'Make a resource-and-target map for a real campaign',
      how: 'Pick a real campaign: a campus group, a petition, a local fight. Write a page: its goal, the target who can say yes, five resources it has or lacks (people, money, skills, legitimacy, networks), and its tactics so far. Then add one tactic you would try next.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'soc302-3',
    title: 'Famous movements and their results',
    minutes: 14,
    goals: [
      'Describe what a movement won, lost or changed in several well-known cases',
      'Say what “success” can mean beyond getting a law passed',
      'Compare a case that won with one that did not, using causes',
    ],
    steps: [
      {
        say: 'We have the tools. Now let’s use them on real history: what happened, and why this movement won while that one did not.',
        board: {
          title: 'Lesson 3: Movements and Results',
          lines: [
            'Montgomery, suffrage, Prohibition',
            'The ERA and Occupy',
            'What “success” means',
          ],
        },
      },
      { say: 'First, a warning. Asking “did it win?” is too simple. A movement can win its law and lose its purpose, or lose its law and change the culture.' },
      {
        say: 'Sociologist William Gamson, in 1975, suggested two tests. We will add two more of our own.',
        board: {
          title: 'Four ways to judge success',
          lines: [
            'Acceptance: is the group treated as a real voice?',
            'New advantages: did its members actually gain?',
            'Lasting change: did the change stick and spread?',
            'Side effects: what did it cost? Did it spark a backlash?',
          ],
        },
      },
      { say: 'Case one: Montgomery, Alabama. On December 1, 1955, Rosa Parks was arrested for refusing to give up her bus seat.' },
      { say: 'She was an NAACP officer, and local groups had already been ready for a test. Within days Black residents began a boycott of the city buses.' },
      {
        say: 'The boycott lasted 381 days. Churches ran carpools. A 26-year-old minister, Martin Luther King Jr., led the new Montgomery Improvement Association.',
        board: {
          title: 'Montgomery bus boycott, 1955–56',
          lines: [
            'Goal: end segregated seating on city buses',
            'Resources: churches, carpools, NAACP, local leaders',
            'Tactic: boycott, a withheld-cooperation lever',
            'A lawsuit ran alongside it, Browder v. Gayle',
            'Result: Supreme Court ruling, buses integrated Dec 1956',
          ],
        },
      },
      { say: 'Notice the pairing: a boycott that cost the bus company money, and a lawsuit that cost the city its legal case. Two levers at once.' },
      { say: 'It fed a larger wave. The Civil Rights Act of 1964 and Voting Rights Act of 1965 followed years of marches, sit-ins and campaigns like Selma.' },
      {
        check: {
          ask: 'Which pairing best describes how the Montgomery boycott won?',
          replies: [
            'A single speech persuaded the council',
            'Boycott pressure plus a court case, organized through churches and local groups',
            'Violence forced the city to give in',
            'The bus company ended segregation on its own',
          ],
          right: 1,
          why: 'It combined a lever of withheld cooperation, a legal route, and strong local organization. That mix of resources and tactics is what the earlier lessons predict.',
        },
      },
      { say: 'Case two: the women’s suffrage movement. It began as a national cause at the Seneca Falls convention in New York in 1848.' },
      { say: 'The Nineteenth Amendment came in August 1920, after decades of petitions, state campaigns, parades and, near the end, pickets at the White House.' },
      {
        solve: {
          title: 'The long road to the vote',
          prompt: 'The Seneca Falls convention was in 1848. The Nineteenth Amendment was ratified in 1920. How many years did the movement take from its first big convention to the amendment?',
          answer: 72,
          unit: 'years',
          hints: ['Subtract the earlier year from the later one.', '1920 − 1848.'],
          solution: '1920 − 1848 = 72 years. Many early organizers never lived to vote. And many Black women in the South still faced barriers at the polls until the Voting Rights Act of 1965.',
          after: 'Seventy-two years. Real change can outlast the people who began it.',
        },
      },
      { say: 'Case three: Prohibition. The temperance movement, with groups like the WCTU and the Anti-Saloon League, won an amendment.' },
      { say: 'The Eighteenth Amendment took effect in 1920. It was repealed by the Twenty-first Amendment in 1933. A win is not always permanent.' },
      {
        say: 'Two cases that fell short. The Equal Rights Amendment (ERA) passed Congress in 1972 but fell short of the 38 states it needed by its deadline.',
        board: {
          title: 'Two that fell short, or are argued',
          lines: [
            'ERA: passed Congress 1972; missed ratification deadline',
            'Late state votes since: do they count? Still argued',
            'Occupy Wall Street: began September 2011, New York',
            '“We are the 99 percent”: no single concrete demand',
            'Encampments cleared that fall; inequality entered the debate',
          ],
        },
      },
      { say: 'The ERA also met a countermovement: STOP ERA, led by Phyllis Schlafly, organized against it. Big changes often draw organized opposition.' },
      { say: 'Occupy had energy but no leaders to negotiate and no list of demands. Defenders say it shifted the talk about inequality: a different kind of result.' },
      {
        check: {
          ask: 'Why do researchers say Occupy produced less direct policy change than suffrage did?',
          replies: [
            'Its supporters were too young to vote',
            'It lacked a specific demand and an organization able to bargain, among other things',
            'It was entirely violent',
            'Nobody noticed it',
          ],
          right: 1,
          why: 'No single reason explains it, but a movement with no concrete ask and no negotiating leaders gives the target nothing to say yes to. Suffrage had both.',
        },
      },
      { note: { prompt: 'Pick one movement from today. Which of the four tests (acceptance, new advantages, lasting change, side effects) does it pass, and which not?', example: 'A tenants’ union: accepted by the city, still no rent cap.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Montgomery and Occupy compared',
          kind: 'write',
          prompt: 'In 4 to 8 sentences, compare the Montgomery bus boycott and Occupy Wall Street. Name the goal or demand of each and at least one difference in organization.',
          starter: 'Both were protests.',
          tests: [
            { name: 'Names Montgomery or the bus boycott', uses: 'Montgomery|bus boycott', flags: 'i' },
            { name: 'Names Occupy', uses: 'Occupy', flags: 'i' },
            { name: 'Talks about the goal or demand', uses: 'goal|demand|aim', flags: 'i' },
            { name: 'Talks about organization, leaders, churches or networks', uses: 'organiz|leader|church|network', flags: 'i' },
            { name: 'Uses a contrast word', uses: 'while|whereas|but|however|unlike|in contrast', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '50 to 160 words', words: [50, 160] },
          ],
          hints: [
            'Start with Montgomery: a specific goal, ending bus segregation, and strong church-based organization.',
            'Then Occupy: broad concerns about inequality, no single demand and no formal leaders. Use a word like “unlike” to contrast them.',
          ],
          solution: 'The Montgomery bus boycott had a clear goal: end segregated seating on city buses. It was organized through churches, carpools and a new improvement association with named leaders. Occupy Wall Street, in contrast, protested inequality in general and had no single demand. It also refused formal leaders, so there was nobody for officials to bargain with. The boycott won a court ruling, while Occupy’s main effect was to change the conversation.',
          review: 'A good answer states each movement’s goal accurately, contrasts their organization and ties the difference to the results without claiming only one cause.',
          after: 'That comparison is the heart of the subject: same word, “protest,” very different machinery.',
        },
      },
      { say: 'Next time: what happens to all of this when the organizing tool is a phone?' },
    ],
    recap: [
      'Judge success in several ways: acceptance, new advantages, lasting change and side effects, not only whether a law passed.',
      'Montgomery won with strong local organization and two levers at once, a boycott and a court case. Suffrage took 72 years.',
      'Wins can be undone, as with Prohibition. A movement with no concrete demand or bargaining leaders, like Occupy, struggles to win policy.',
    ],
    words: [
      { term: 'boycott', means: 'refusing to buy from or use something, to pressure its owner' },
      { term: 'suffrage', means: 'the right to vote' },
      { term: 'amendment', means: 'a formal change to a constitution' },
      { term: 'acceptance', means: 'a movement being treated as a real, legitimate voice' },
      { term: 'backlash', means: 'a strong, organized reaction against a change' },
      { term: 'countermovement', means: 'a movement formed to oppose another movement' },
    ],
    homework: {
      deed: 'Score one movement on the four tests of success',
      how: 'Pick a movement you have heard of, old or new. In half a page write its goal, then score it on acceptance, new advantages, lasting change and side effects, with one fact for each. Then name two causes that help explain its result.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'soc302-4',
    title: 'Social media, protest and the future',
    minutes: 13,
    goals: [
      'Say what social media makes easier for movements and what it does not',
      'Explain why crowds that form quickly can be fragile',
      'Judge an online campaign by what it builds offline',
    ],
    steps: [
      {
        say: 'Last lesson: the machinery of winning. Today we ask what changes when the organizing tool is a phone in your pocket.',
        board: {
          title: 'Lesson 4: Social Media and Change',
          lines: [
            'What gets easier',
            'What stays hard',
            'Arab Spring, Me Too, Black Lives Matter',
            'Where movements may go next',
          ],
        },
      },
      { say: 'Start with what you already know. Anyone can post. Messages travel in minutes. Video can reach millions before a news crew is on the way.' },
      {
        say: 'In terms of our earlier lessons, social media cuts the costs of reaching people, naming a grievance and gathering a crowd.',
        board: {
          title: 'What social media makes easier',
          lines: [
            'Reaching people without a newspaper or TV station',
            'Spreading a frame fast, with pictures and stories',
            'Finding others who share a grievance',
            'Calling a crowd within hours',
          ],
        },
      },
      { say: 'Example one: the Arab Spring. In December 2010 a Tunisian street vendor, Mohamed Bouazizi, set himself on fire. Video spread, and protests grew.' },
      { say: 'Tunisia’s president left in January 2011. In Egypt, huge crowds filled Tahrir Square from January 25, and President Mubarak resigned on February 11.' },
      { say: 'Then the Egyptian government cut off the internet for several days. The crowds were still there. The tool was not the movement.' },
      { say: 'Within a few years, Egypt had a new strongman, and Syria, Libya and Yemen were at war. Fast success did not mean lasting change.' },
      {
        say: 'Sociologist Zeynep Tufekci, in Twitter and Tear Gas, studied networked protest. A crowd can form fast, but the slow organizing work may never be done.',
        board: {
          title: 'Speed versus capacity (Tufekci)',
          lines: [
            'Old movements: years of building before a big march',
            'That work built skills, trust and leadership',
            'Online crowds can form first and skip that work',
            'Result: huge turnout, little ability to bargain or adapt',
          ],
        },
      },
      {
        check: {
          ask: 'A hashtag brings 20,000 to a rally in two days. A month later the group has no meetings, no list and no leaders. What does Tufekci’s idea suggest?',
          replies: [
            'The movement is stronger than any old one',
            'It has speed but little organizing capacity, so it may fade or struggle to bargain',
            'The rally never really happened',
            'Social media guarantees future growth',
          ],
          right: 1,
          why: 'Fast crowds can look powerful. But capacity, meaning trust, leadership and the ability to plan the next step, is built slowly, and without it a movement is easy to ignore or divide.',
        },
      },
      { say: 'Example two: Me Too. Tarana Burke began using the phrase in 2006 to support survivors. In October 2017 the hashtag went viral.' },
      { say: 'Millions posted. Some powerful men lost their jobs, and some states passed new workplace laws. The hashtag helped, but so did Burke’s years of work.' },
      { say: 'Example three: Black Lives Matter. The hashtag began in 2013. After George Floyd was killed in 2020, protests spread across the country.' },
      {
        lab: {
          title: 'The life of a hashtag',
          at: 0,
          intro: 'Come to the demonstration table. I have charted a hashtag for a local campaign. Let’s read the chart like organizers.',
          steps: [
            {
              do: 'Watch the first two days',
              see: 'Posts climb from 2,000 on day one to 400,000 on day two, driven by one video. Thousands of people say they will come to a rally.',
            },
            {
              do: 'Check day five',
              ask: 'By day five, posts are down to 30,000. What does the drop most likely mean?',
              replies: [
                'The campaign failed',
                'The platform banned the hashtag',
                'Online attention fades quickly, so what was built during the spike matters most',
              ],
              right: 2,
              why: 'Attention usually spikes and decays fast, whatever the cause. A drop alone proves nothing about failure. What matters is what the organizers turned the spike into.',
            },
            {
              do: 'Count who showed up',
              see: 'The event page says 4,000 people clicked “going.” At the plaza, a volunteer counts 600 people.',
            },
            {
              do: 'Open the sign-up sheet',
              ask: 'A week later, which is most valuable to the organizers?',
              replies: [
                'A list of 300 people who gave phone numbers and agreed to a meeting',
                'The total number of posts',
                'The number of followers they gained',
              ],
              right: 0,
              why: 'Posts and followers are cheap signals. A list of people who gave contact details and agreed to meet is capacity: the start of ties, commitment and a plan.',
            },
          ],
          record: 'In your own words: what should a campaign do with the first 48 hours of attention?',
          after: 'Convert attention into relationships. That is the oldest rule of organizing, and it still holds.',
        },
      },
      {
        solve: {
          title: 'Clicks and crowds',
          prompt: 'An event page shows 4,000 people clicked “going,” and 600 showed up. What percent of the clicks turned into people in the plaza?',
          answer: 15,
          tolerance: 0.5,
          unit: 'percent',
          hints: ['Divide the people who came by the people who clicked.', '600 ÷ 4,000 = 0.15. Multiply by 100.'],
          solution: '600 ÷ 4,000 = 0.15, which is 15%. For a different event the rate could be higher or lower, so use your own counts, not a rule of thumb.',
          after: 'A click is cheap and a trip to the plaza is not. Compare them before you trust a number online.',
        },
      },
      {
        say: 'Critics call easy online support slacktivism. There is something to it. Tilly’s lens: online, numbers are easy and commitment is hard to show.',
        board: {
          title: 'What stays hard, and what is new',
          lines: [
            'Commitment and risk need strong ties, usually offline',
            'Platforms can be shut off or watched by states',
            'Misinformation and fake “grassroots” accounts',
            'Harassment can drive people out',
            'Countermovements use the same tools',
          ],
        },
      },
      {
        check: {
          ask: 'A group posts that a petition has 80,000 signatures. Which question tells you most about commitment?',
          replies: [
            'How many of the signers will attend a meeting or give time?',
            'How many likes did the post get?',
            'How long is the petition’s text?',
            'Which platform was used?',
          ],
          right: 0,
          why: 'WUNC’s “C” is commitment, shown by costs people are willing to pay. A signature costs seconds. Showing up or giving time shows depth.',
        },
      },
      { say: 'Where next? The climate movement shows one pattern. In August 2018, 15-year-old Greta Thunberg began striking from school outside Sweden’s parliament.' },
      { say: 'Her photo spread online and students in many countries joined Fridays for Future, with school strikes and marches. Online spark, offline action.' },
      { say: 'Most strong modern movements are hybrids: online to find people and spread a frame, offline to build trust and pressure. Expect that to continue.' },
      { note: { prompt: 'Pick a cause you follow online. What would it have to build offline to last?', example: 'A local list, regular meetings, trained volunteers.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Judge a hashtag campaign',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, assess a hashtag campaign you know (for example Me Too, Black Lives Matter or Fridays for Future). Give one thing social media made easier, one limit, and what organizing it needs offline.',
          starter: 'Hashtags are useful.',
          tests: [
            { name: 'Names a campaign or movement', uses: 'hashtag|Me Too|Black Lives Matter|Arab Spring|Fridays', flags: 'i' },
            { name: 'Names what social media made easier (speed, reach, cost)', uses: 'fast|quick|speed|reach|cheap|easy|easier|spread', flags: 'i' },
            { name: 'Names a limit or weakness', uses: 'limit|weak|fade|slacktiv|surveil|misinformation|shut|fragile|fleeting|cheap signal', flags: 'i' },
            { name: 'Mentions offline organizing, meetings, ties or commitment', uses: 'offline|in person|in-person|meeting|organiz|ties|commitment|capacity', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '50 to 150 words', words: [50, 150] },
          ],
          hints: [
            'Pick one case, such as Black Lives Matter, and name something the hashtag made faster or cheaper, like reaching people.',
            'Then give one limit, such as attention fading or weak commitment online, and say what offline work, like meetings and trained leaders, makes it last.',
          ],
          solution: 'The Me Too hashtag spread in a matter of days, which let millions of people see they were not alone. Social media made it easy and cheap to reach a huge audience. But online attention fades fast, and a post asks little of anyone. Lasting change needed offline work: advocates like Tarana Burke had built support for years, and laws and workplace rules had to be argued for in person. The hashtag was a spark, not the whole organization.',
          review: 'A good answer separates what the platform did (speed, reach) from what it did not do (commitment, capacity), and says what offline organizing the campaign needs.',
          after: 'You just did what researchers do: gave credit to the tool, and also named what it cannot replace.',
        },
      },
    ],
    recap: [
      'Social media lowers the cost of reaching people, spreading a frame and calling a crowd quickly.',
      'Fast crowds can lack capacity: trust, leaders and a plan. Clicks are cheap, so commitment must be checked offline.',
      'Most strong movements today are hybrids: online to find and inform people, offline to build ties and apply pressure.',
    ],
    words: [
      { term: 'capacity', means: 'a movement’s ability to plan, bargain and adapt, built by organizing' },
      { term: 'slacktivism', means: 'low-cost online support, like a like or a click, that asks little' },
      { term: 'networked protest', means: 'protest organized through social media rather than long-built groups' },
      { term: 'astroturfing', means: 'fake grassroots support, run by a hidden sponsor' },
      { term: 'hybrid organizing', means: 'using online tools to find people and offline work to build power' },
      { term: 'digital surveillance', means: 'watching people’s online activity, which can chill protest' },
    ],
    homework: {
      deed: 'Audit one online campaign for what it built offline',
      how: 'Pick a campaign you can look up. Find its posts and its website. Make a short list: how it reached people, what it asked them to do, whether it held any in-person meetings or events, and whether it collected a list of members. Give it a score from 1 to 5 for capacity.',
    },
  },
  {
    id: 'soc302-5',
    title: 'Writing a frame that works',
    minutes: 12,
    goals: [
      'Test a message against five plain questions',
      'Rewrite a weak appeal into a clear, specific ask',
      'Spot the mistakes that make a flyer fail',
    ],
    steps: [
      {
        say: 'Welcome back to Unit 2. In Unit 1 you learned what a frame does. Now you practice, because writing one is a skill, and skills come from reps.',
        board: {
          title: 'SOC 302 · Lesson 5: Frames in Practice',
          lines: ['Weak frame, strong frame', 'Five questions to test any message', 'Mistakes people really make'],
        },
      },
      {
        say: 'Here is a flyer I found on a laundry room wall. Read it as a stranger would: “Landlords are greedy and we are all fed up. Do something!”',
      },
      {
        say: 'It has anger and a villain. It has no one who can act, no action, and no date. Nobody could do anything with it, even someone who agrees.',
        board: {
          title: 'A weak frame',
          lines: [
            'Landlords are greedy and we are all fed up. Do something!',
            'Who can act? Unclear',
            'What exactly to do? Unclear',
            'By when? Unstated',
          ],
        },
      },
      {
        say: 'So here is a test you can run on any message in a minute. Five questions. If you cannot answer one, the frame has a hole.',
        board: {
          title: 'The five-question frame check',
          lines: [
            '1. Who has the power to change this?',
            '2. What exactly do we want them to do?',
            '3. By when?',
            '4. What is the reader asked to do?',
            '5. Why would this reader act, and why now?',
          ],
        },
      },
      {
        check: {
          ask: 'A flyer reads: “Come to a meeting sometime to talk about housing.” Which of the five questions does it fail most clearly?',
          replies: [
            'Who has the power to change this',
            'What exactly we want, and by when',
            'Whether the flyer has a title',
            'Whether the reader is angry',
          ],
          right: 1,
          why: 'It names no specific goal and no date, so a reader cannot picture a result or a deadline. A vague “sometime” is easy to put off forever.',
        },
      },
      {
        say: 'Now a worked rewrite. Same laundry room, same facts, better frame. Notice how every question gets an answer.',
        board: {
          title: 'A stronger frame',
          lines: [
            'Rent at Elm Court is up 40% on all 61 units.',
            'Manager Ms. Cole can freeze it at lease renewal.',
            'Sign our request at the mailboxes by Friday.',
            'We hand it to her Monday at 5 PM, together.',
          ],
        },
      },
      {
        say: 'See the work it does. It gives a number, names a person, asks one small thing, sets a date, and says “together,” a reason to join.',
      },
      {
        say: 'Notice also what it leaves out. It does not call anyone greedy. People who agree do not need the insult, and people on the fence are put off by it.',
      },
      {
        code: {
          title: 'Write the frame for a park',
          kind: 'write',
          prompt: 'The city plans to sell Riverside Park lot to a developer. The council votes on Tuesday, June 3. Write a 3 to 5 sentence flyer that names who decides, asks for one specific action, and gives a date.',
          starter: 'People are upset about the park and something has to be done soon.',
          tests: [
            {
              name: 'Names who decides (council, mayor, commissioner)',
              uses: 'council|mayor|commission|board',
              flags: 'i',
            },
            {
              name: 'Asks for an action (a verb like come, sign, call, email, speak)',
              uses: '\\b(come|sign|call|email|write|speak|attend|join|tell|vote)\\b',
              flags: 'i',
            },
            { name: 'Gives a date or day', uses: 'Tuesday|June|\\bby\\b|\\d', flags: 'i' },
            { name: 'Names the park or the problem', uses: 'park|lot|sale|sell', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
          ],
          hints: [
            'Start with the problem: the city wants to sell the lot, and the council votes Tuesday, June 3.',
            'Then one clear ask, such as “Come to City Hall Tuesday at 6 PM and tell the council no.” One action is better than three.',
          ],
          solution: 'The city council plans to sell the Riverside Park lot to a developer. They vote on Tuesday, June 3. Come to City Hall at 6 PM and tell the council to keep the park. Bring a neighbor, because a full room is hard to ignore.',
          review: 'A good flyer names who decides, makes one concrete ask, and gives a date. It does not insult anyone or ask for five different things.',
          after: 'That is a flyer a stranger could act on. Notice it took four sentences, not a page.',
        },
      },
      {
        say: 'Now the mistakes I see most. Most come from good intentions, which is why they survive.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Blaming everyone, so no one is responsible',
            'Asking for everything at once',
            'Jargon the neighbors do not use',
            'A date buried, or no date',
            'Facts with no ask at the end',
          ],
        },
      },
      {
        check: {
          ask: 'Which ask is best for a first flyer?',
          replies: [
            '“Sign the request to freeze rent, at the mailboxes by Friday.”',
            '“Fix housing in our city.”',
            '“Join our movement for justice.”',
            '“Learn more about rent laws.”',
          ],
          right: 0,
          why: 'It is small, specific, doable in a minute and has a deadline. The others are vague or too big to do today.',
        },
      },
      {
        say: 'A frame must fit its audience. Students feel a rent hike as the cost of a semester. Retirees on fixed income feel it as a threat to staying home.',
      },
      {
        say: 'One more habit: put the ask first. Many readers stop after two lines, so the action goes at the top and the reasons follow.',
      },
      {
        say: 'That is the identity push from Unit 1 at work. The facts stay the same. Your wording picks which part of a person’s life the problem touches.',
      },
      {
        say: 'The best test costs nothing. Hand the draft to someone who knows nothing about it. After ten seconds, ask them: “What am I being asked to do?”',
        board: {
          title: 'The stranger test',
          lines: [
            'Hand it over, say nothing',
            'Count ten seconds',
            'Ask: what am I being asked to do?',
            'If they cannot say it, rewrite',
          ],
        },
      },
      {
        check: {
          ask: 'A stranger reads your flyer and says, “It sounds important. So what do you want me to do?” What does that tell you?',
          replies: [
            'The stranger did not care',
            'The flyer needs more facts',
            'The flyer should be longer',
            'The ask is missing or buried',
          ],
          right: 3,
          why: 'If the reader cannot find the ask, the frame has failed, however good the facts are. Move the ask to the top and make it one clear action.',
        },
      },
      {
        note: {
          prompt: 'Find a flyer or post asking for something. Which of the five questions does it leave unanswered?',
          example: 'It never says by when.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A frame can be tested with five questions: who can change it, what exactly, by when, what the reader does, and why now.',
      'Strong frames name a person or body with power, make one small ask and set a date. Blame without an ask does little.',
      'Hand a draft to a stranger. If they cannot say what they are being asked to do after ten seconds, rewrite it.',
    ],
    words: [
      {
        term: 'frame check',
        means: 'five plain questions used to test whether a message can move someone to act',
      },
      { term: 'ask', means: 'the one specific thing you want the reader to do' },
      { term: 'decision-maker', means: 'the person or body with the power to say yes' },
      {
        term: 'stranger test',
        means: 'handing a draft to someone new to see if they can say what to do',
      },
    ],
    homework: {
      deed: 'Rewrite one real flyer or post with the five-question check',
      how: '1. Find a real flyer, post or email asking people to act (a bulletin board, your inbox or a group page).\n2. Copy it and answer the five questions under it. Mark each one clear or missing.\n3. Rewrite it in under 60 words so all five are answered.\n4. Show the rewrite to someone and ask the stranger-test question. Note what they said.\n5. Save both versions as one page or photo.',
    },
  },
  {
    id: 'soc302-6',
    title: 'Mapping who holds the power',
    minutes: 12,
    goals: [
      'Tell a decision-maker from someone with influence',
      'Count votes and place people on a simple power map',
      'Avoid the common mistakes of assuming support',
    ],
    steps: [
      {
        say: 'A frame needs a person who can say yes. Today’s skill is finding that person, and then finding who can move them.',
        board: {
          title: 'SOC 302 · Lesson 6: Mapping the Power',
          lines: ['Authority and influence', 'Allies, opponents, undecided', 'Counting votes'],
        },
      },
      {
        say: 'Take our crosswalk. People are angry about a dangerous crossing on Maple Street. Who can make a crosswalk happen? Not “the city.” A body, a vote.',
      },
      {
        say: 'Here is a distinction that saves months. Authority is the power to decide. Influence is the power to move the decider. You need both.',
        board: {
          title: 'Authority and influence',
          lines: [
            'Authority: can say yes or no',
            'Influence: can move someone who can',
            'The traffic engineer recommends',
            'The council votes',
            'A respected pastor may sway a member',
          ],
        },
      },
      {
        check: {
          ask: 'A neighborhood leader is admired by council members but has no vote. Which description fits?',
          replies: [
            'Authority, because everyone respects her',
            'Neither, because she holds no office',
            'Influence, because she can move those who decide',
            'Opposition, because she is outside the council',
          ],
          right: 2,
          why: 'Influence is power over decisions through other people. Authority is the formal right to decide, which she does not have.',
        },
      },
      {
        say: 'A power map is just a page. List every person who touches the decision. Then sort them into four groups, and be honest about each one.',
        board: {
          title: 'A simple power map',
          lines: [
            'Decision-makers: who votes or signs',
            'Allies: firmly with us',
            'Opponents: firmly against',
            'Undecided: could move',
            'Influencers: who they listen to',
          ],
        },
      },
      {
        say: 'The most useful group is the undecided. Allies already agree. Opponents rarely move. Your time works hardest on people who might.',
      },
      {
        say: 'Why not start with the biggest name in town? Because a famous voice with no vote and no tie to the deciders does little for a crosswalk.',
      },
      {
        say: 'Look for the shortest line between you and each decider. A neighbor who voted for the member is often shorter than a famous name.',
      },
      {
        solve: {
          title: 'Counting the votes',
          prompt: 'The council has 9 members and a motion needs 5 yes votes. You count 3 firm yes, 2 firm no and 4 undecided. How many of the undecided must you win?',
          answer: 2,
          hints: ['You need 5 yes votes. You already have 3.', '5 − 3 = ?'],
          solution: 'You need 5 and have 3 firm yes, so you need 5 − 3 = 2 more. Both must come from the 4 undecided, since the 2 firm no are unlikely to move.',
          after: 'Two out of four. Now you know exactly whose doors to knock on.',
        },
      },
      {
        say: 'Counting votes tells you what to do next. If you need two of four, learn who those four listen to and which neighbors elected them.',
      },
      {
        lab: {
          title: 'Place four people on the map',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has four sticky notes about the crosswalk fight. Help her place each on the power map.',
          steps: [
            {
              do: 'Read note one',
              ask: '“The city traffic engineer reviews crossing requests and writes a recommendation to the council.” Where does she fit?',
              replies: ['An opponent', 'Influence on the deciders, since she recommends', 'A bystander'],
              right: 1,
              why: 'She does not vote, but her recommendation shapes how members vote. Staff are easy to overlook and often matter a great deal.',
            },
            {
              do: 'Read note two',
              ask: '“Council member Reyes said, ‘I’m open to it, send me information.’” Where does she go?',
              replies: ['Undecided: she asked for information', 'Ally: she is friendly', 'Opponent: she did not say yes'],
              right: 0,
              why: 'Open to it is not a yes. Friendly words and a firm vote are different things, so mark her undecided until she commits.',
            },
            {
              do: 'Read note three',
              ask: '“Pastor Okafor’s congregation is half of Ward 2. Member Hale attends there.” What is the pastor’s role?',
              replies: ['Influencer of an undecided member', 'Decision-maker', 'Opponent'],
              right: 0,
              why: 'He has no vote, but a member who attends his church listens to him. A request through him could carry weight.',
            },
            {
              do: 'Read note four',
              see: 'Priyanka writes: “Member Dale voted no on the last two safety requests and said the budget is tight.” She marks him opponent: not worth most of your time, but worth a short, courteous note.',
            },
          ],
          record: 'In your own words: who would you talk to first on this map, and why?',
          after: 'Notice the order: undecided members, then the people those members trust. Not the loudest voice.',
        },
      },
      {
        say: 'Now the mistakes. The first is mistaking friendly for committed. Someone who nods in a meeting has said nothing about how they will vote.',
        board: {
          title: 'Common mistakes in power mapping',
          lines: [
            'Friendly is not committed',
            'Forgetting staff who write recommendations',
            'Aiming at the loudest, not the deciding, voice',
            'Never updating the map',
            'Treating opponents as people to defeat, not to understand',
          ],
        },
      },
      {
        check: {
          ask: 'A member says, “I love what you’re doing,” but will not say how she will vote. How do you list her?',
          replies: [
            'Ally, since she said she loves it',
            'Opponent, since she avoided the question',
            'Undecided until she commits',
            'Remove her from the map',
          ],
          right: 2,
          why: 'Warm words are not a vote. Mark undecided and ask a specific question: “Can we count on your yes on Tuesday?”',
        },
      },
      {
        say: 'One more habit: treat opponents as people with reasons. A member worried about the budget may back you if you hand them a cost estimate.',
      },
      {
        say: 'Keep your map current. Opinions move after a meeting or a news story. Update it weekly, with a date, to see which way people drift.',
      },
      {
        say: 'To check your work, show the map to someone who knows the decision. If they say “You left out the finance director,” you caught a gap cheaply.',
      },
      {
        check: {
          ask: 'You discover the finance director must approve the crosswalk’s cost before the council votes. What should you do?',
          replies: [
            'Ignore her, since she does not vote',
            'Add her to the map as a decision-maker for money and learn what she needs',
            'Wait until after the vote',
            'Ask the pastor to deal with her',
          ],
          right: 1,
          why: 'Anyone who can block or approve a step belongs on the map. Learn what she needs, such as a cost estimate and a funding source.',
        },
      },
      {
        note: {
          prompt: 'Pick a decision in your own life, at work, school or housing. Who has authority and who has influence?',
          example: 'The landlord decides; the property manager has the landlord’s ear.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Authority is the power to decide. Influence is power over those who decide. A good map shows both.',
      'Sort people into decision-makers, allies, opponents and undecided. The undecided deserve most of your time.',
      'Friendly is not committed. Update the map weekly and have someone check it for gaps.',
    ],
    words: [
      { term: 'authority', means: 'the formal right to make a decision' },
      { term: 'influence', means: 'the power to move those who decide' },
      {
        term: 'power map',
        means: 'a page that lists everyone who touches a decision and where they stand',
      },
      { term: 'undecided', means: 'a person who has not committed and might still move' },
    ],
    homework: {
      deed: 'Draw a power map for one real local decision',
      how: '1. Pick a small local decision: a crossing, a bus stop, a campus rule, a library hour, a building policy.\n2. Find who decides. A city or school website often lists the board members, their emails and meeting dates.\n3. Make a page with four boxes: decision-makers, allies, opponents, undecided. Put real names in them, even if you must guess and mark it with a question mark.\n4. Add a fifth list of two or three people the undecided listen to.\n5. Save it as a photo or a file and date it.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
  {
    id: 'soc302-7',
    title: 'Counting what you have: resources and asks',
    minutes: 12,
    goals: [
      'Take stock of a group’s people, skills and ties',
      'Build a ladder of asks from small to large',
      'Estimate turnout from how many you ask, and avoid mixing up signatures with showing up',
    ],
    steps: [
      {
        say: 'A map shows who to reach. Now the other half: what do you actually have in your hands to reach them with? Today we count honestly.',
        board: {
          title: 'SOC 302 · Lesson 7: Counting Resources',
          lines: ['A resource audit', 'The ladder of asks', 'Turning asks into turnout'],
        },
      },
      {
        say: 'Remember the resource list from Unit 1: people, money, skills, legitimacy, networks, places. Today you do it with a pencil, for a real group.',
      },
      {
        say: 'Start with a resource audit. It takes ten minutes, and it usually finds things the group had forgotten it had.',
        board: {
          title: 'A resource audit',
          lines: [
            'People: how many, and how many hours',
            'Skills: writer, speaker, designer, driver',
            'Money: even $50 counts',
            'Places: a room, a table, a bulletin board',
            'Ties: who knows a reporter, a member, a pastor',
          ],
        },
      },
      {
        say: 'The skills column surprises people. A quiet member may be a designer, a bilingual speaker, or the one who knows the building’s super.',
      },
      {
        check: {
          ask: 'A group lists 12 people, a free church basement, one person who speaks Spanish and Vietnamese, and $40. Which belongs in a resource audit?',
          replies: [
            'All of them, because each is a resource',
            'Only the $40, since it is money',
            'Only the people',
            'None, since it is too small',
          ],
          right: 0,
          why: 'A resource is anything that helps. A free room, a bilingual speaker and twelve people can matter more than money, especially for a small campaign.',
        },
      },
      {
        say: 'Write each item down with a name beside it. “Some people have cars” is useless; “Dee can drive six people on Thursday” is a resource.',
      },
      {
        say: 'Next, the ladder of asks. People rarely jump to a big commitment. They climb. Your job is to put the next rung within reach.',
        board: {
          title: 'A ladder of asks',
          lines: [
            'Rung 1: sign, like, or say yes',
            'Rung 2: come once',
            'Rung 3: bring one other person',
            'Rung 4: take a small job',
            'Rung 5: lead a piece of the work',
          ],
        },
      },
      {
        say: 'The mistake is asking everyone for the top rung, or only the bottom. A good group offers every rung, and watches who is ready to climb.',
      },
      {
        say: 'Each rung is a small yes, and small yeses build trust. That trust is what later lets you ask for something bigger.',
      },
      {
        solve: {
          title: 'From asks to attendance',
          prompt: 'You ask 120 neighbors to sign a request. Suppose 40% sign. Of those who sign, suppose 25% come to the hearing. How many people come?',
          answer: 12,
          hints: ['First find how many sign: 40% of 120.', '40% of 120 is 48. Now take 25% of 48.'],
          solution: '40% of 120 = 48 signers. 25% of 48 = 12 people at the hearing. The numbers are only an example; your own tally will give your own rates.',
          after: 'Twelve of a hundred and twenty. Your own rates will differ, which is why counting matters.',
        },
      },
      {
        say: 'Here is the lesson in that sum. A hundred and twenty signatures is not a hundred and twenty people in the room. Each step of the ladder loses some.',
      },
      {
        check: {
          ask: 'A campaign has 500 online signatures. A leader says, “So 500 will show up!” What is the best reply?',
          replies: [
            '“Yes, a signature means commitment.”',
            '“No one will come.”',
            '“Signatures are worthless.”',
            '“Let’s see how many have ever come to anything.”',
          ],
          right: 3,
          why: 'Signatures are a real sign of support, but showing up is a much higher rung. Check actual past turnout instead of assuming.',
        },
      },
      {
        solve: {
          title: 'Working backward',
          prompt: 'You need 30 people at the hearing. Suppose personal, face-to-face asks bring 60% to attend. How many people must you ask personally?',
          answer: 50,
          hints: ['If 60% of those asked will come, then 0.6 × (people asked) = 30.', '30 ÷ 0.6 = ?'],
          solution: 'People asked × 0.60 = 30, so people asked = 30 ÷ 0.60 = 50. Always plan from the turnout you need back to the asks you must make.',
          after: 'Fifty conversations. That is a few evenings, which is useful to know before you begin.',
        },
      },
      {
        say: 'Also keep a notebook of surprises. If twice as many came as you expected, find out why, and do more of it.',
      },
      {
        say: 'Real groups find that personal asks beat mass messages by a wide margin, which is why the one-on-one matters, and we will use it in Unit 3.',
        board: {
          title: 'How to check your own numbers',
          lines: [
            'Tally every ask and every yes',
            'Count who actually came, not who said yes',
            'Compare the rates week to week',
            'Change one thing and compare again',
            'Keep the tally on one sheet',
          ],
        },
      },
      { say: 'Now you try the audit yourself, on a group you actually know.' },
      {
        code: {
          title: 'Audit a group you know',
          kind: 'write',
          prompt: 'In 4 to 6 sentences, list the resources of a real group you know (a team, club, family business or tenants’ group). Name people, a skill, a place and a tie, and say what is missing.',
          starter: 'My group has a lot of members.',
          tests: [
            {
              name: 'Mentions people or members',
              uses: 'people|members|volunteer|students|neighbors|friends',
              flags: 'i',
            },
            {
              name: 'Mentions a skill',
              uses: 'skill|good at|designer|writer|speaker|speaks|can drive|organiz|cook|photograph',
              flags: 'i',
            },
            {
              name: 'Mentions a place or a tie',
              uses: 'room|basement|space|hall|office|tie|knows|connection|contact',
              flags: 'i',
            },
            {
              name: 'Says what is missing',
              uses: 'missing|lack|need|short|no one|not yet|without',
              flags: 'i',
            },
            { name: '4 to 6 sentences', sentences: [4, 6] },
          ],
          hints: [
            'Name the group, then the people: how many and who. Then one skill and one place.',
            'Finish with what you lack, such as money, a leader, or a contact at the school board.',
          ],
          solution: 'The tenants’ group has about fifteen active neighbors and a few more who come now and then. One member is a good writer and another speaks Spanish. We meet in the laundry room, and the building’s super is friendly. What we lack is anyone who knows how to reach the property owner. We also have no money for printing.',
          review: 'A good audit is specific and honest: real numbers and names of skills, ties and places, and a clear statement of what is missing.',
          after: 'You counted a place and a tie. Groups often forget those.',
        },
      },
      {
        check: {
          ask: 'Which is the better next ask for someone who just signed your petition?',
          replies: [
            '“Lead the campaign.”',
            '“Give $500.”',
            '“Come to Thursday’s 30-minute meeting.”',
            '“Quit your job for this.”',
          ],
          right: 2,
          why: 'The next rung should be close to the last one. A short meeting is a small step up from a signature.',
        },
      },
      {
        note: {
          prompt: 'Which rung of the ladder have you reached in a group you belong to? What got you to the next one?',
          example: 'A friend invited me to bring snacks.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A resource audit counts people, skills, money, places and ties, and also names what is missing.',
      'The ladder of asks lets people climb from signing to coming to taking on a job. Each step loses some people.',
      'Plan backward from the turnout you need to the asks you must make, and tally real attendance, not just signatures.',
    ],
    words: [
      {
        term: 'resource audit',
        means: 'a list of what a group already has: people, skills, money, places, ties',
      },
      {
        term: 'ladder of asks',
        means: 'a series of requests from small to large that people can climb',
      },
      { term: 'turnout', means: 'the number of people who actually show up' },
      { term: 'conversion rate', means: 'the share who take the next step after being asked' },
    ],
    homework: {
      deed: 'Run a resource audit and ask ladder for a real group',
      how: '1. Pick a group you belong to or could help (a club, team, building or family project).\n2. Make a page with five columns: people, skills, money, places, ties. Fill each with real items.\n3. Write what is missing at the bottom.\n4. Write a five-rung ladder of asks for a small goal that group might have, from “say yes” to “lead a piece.”\n5. Save it as a page or photo.',
    },
  },
  {
    id: 'soc302-8',
    title: 'Diagnosing a stalled campaign',
    minutes: 13,
    goals: [
      'Use the Unit 1 tools to find what is missing in a stalled campaign',
      'Separate a wrong target from a weak group from a closed door',
      'Avoid copying a famous tactic without its conditions',
    ],
    steps: [
      {
        say: 'Most campaigns stall. That is not failure, it is normal. The skill is to say why, and to change the right thing.',
        board: {
          title: 'SOC 302 · Lesson 8: Diagnosing a Stall',
          lines: [
            'The toolkit as a checklist',
            'Wrong target, weak group, closed door',
            'Copying tactics carelessly',
          ],
        },
      },
      {
        say: 'You have the toolkit: why people join, resources, openings, a show of force. Today we use it like a doctor’s checklist, one item at a time.',
        board: {
          title: 'A diagnostic checklist',
          lines: [
            'Frame: is the ask clear?',
            'Target: is the right person aimed at?',
            'Resources: people, skills, ties, enough?',
            'Opening: is the door open or shut?',
            'Show of force: worthy, united, numerous, committed?',
          ],
        },
      },
      {
        say: 'Why a checklist? Because when a campaign stalls, people blame whatever hurts most. “The public doesn’t care.” That is rarely the real answer.',
      },
      {
        say: 'Three kinds of stall are most common. Learn to tell them apart, because each needs a different fix.',
        board: {
          title: 'Three common stalls',
          lines: [
            'Wrong target: the person cannot grant it',
            'Weak group: not enough capacity',
            'Closed door: the opening is not there yet',
          ],
        },
      },
      {
        say: 'Wrong target is easy to miss because every institution looks alike from outside. Ask staff, “Who actually decides this?” They usually know.',
      },
      {
        say: 'Say the stall out loud in one sentence: “We are stuck because ___.” If you cannot fill the blank with evidence, you are guessing.',
      },
      {
        say: 'A wrong target is the cheapest to fix. The group is strong and the ask is clear, but it goes to someone with no power. Redirect it.',
      },
      {
        check: {
          ask: 'A group collects 900 signatures asking the city council to lower state-set college tuition. Nothing happens. The best diagnosis is:',
          replies: ['Weak group', 'Wrong target', 'Closed door', 'Weak frame'],
          right: 1,
          why: 'The city council does not set state tuition. The ask should go to the state body that does. The group may be fine; it aimed at the wrong person.',
        },
      },
      {
        lab: {
          title: 'Four stalled campaigns',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned four cards, each a campaign that stalled. Help her say what is missing.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Online petition: 900 signatures. We invited everyone to the hearing. Two came.” What is the best diagnosis?',
              replies: ['Support is wide but shallow: low commitment and capacity', 'Closed door', 'Wrong target'],
              right: 0,
              why: 'Signatures are the bottom rung. Two of nine hundred shows few were asked a closer, personal question. The fix is more conversations and a smaller next ask.',
            },
            {
              do: 'Read card two',
              ask: '“Our volunteers are passionate, but we argue about who leads, and our demand changes every week.” What is missing?',
              replies: ['A clear, shared ask and agreed way of deciding', 'More money', 'A different target'],
              right: 0,
              why: 'Unity is one of the four signs of a strong show of force. A group that cannot agree on its demand sends mixed signals and tires out.',
            },
            {
              do: 'Read card three',
              ask: '“The council is united against us, has been for years, and no member would meet us.” What is the likely situation?',
              replies: [
                'A weak frame',
                'Too many people at meetings',
                'A closed door: build allies, wait for an opening or change venue',
              ],
              right: 2,
              why: 'When those in power are united and no ally exists, tactics alone rarely help. Look for a split, a new official, or another body that can act.',
            },
            {
              do: 'Read card four',
              see: 'Priyanka reads: “We copied a famous sit-in. Three of us did it. The building manager called the police.” She writes in the margin: the famous sit-in had hundreds, church backing and a lawsuit running beside it.',
            },
          ],
          record: 'In your own words: which of these stalls is easiest to fix, and which hardest?',
          after: 'Notice that only one card needed more people. The others needed a different aim, a shared plan or patience.',
        },
      },
      {
        say: 'That last card is the most common mistake in the field. People copy a famous tactic without the conditions that made it work.',
        board: {
          title: 'Copying a tactic without its conditions',
          lines: [
            'Famous wins are the ones we hear about',
            'We rarely hear about the same tactic failing',
            'Ask what resources and openings it had',
            'Ask what ran alongside it',
          ],
        },
      },
      {
        say: 'This is called survivorship bias. We study the successes because they are visible, and forget the many identical attempts that fizzled in silence.',
      },
      {
        check: {
          ask: 'A leader says, “The famous boycott worked, so we’ll boycott our dining hall.” Which question should you ask first?',
          replies: [
            'Is boycotting always the best tactic?',
            'Do we have the people, organization and pressure point that boycott had?',
            'Was that boycott legal?',
            'How famous was it?',
          ],
          right: 1,
          why: 'A tactic works through conditions: enough people, a lever that hurts the target, and organization. Check you have them before you copy it.',
        },
      },
      {
        say: 'Test your diagnosis against evidence. If you say “weak group,” point at a number: few volunteers, low turnout, one active leader.',
      },
      {
        say: 'A closed door is not the end. Doors open: a scandal, an election, a retirement. Groups that kept their people together were ready when they did.',
      },
      {
        say: 'And change one thing at a time. If you change the target, the ask and the tactic together, you will not know which fixed it.',
      },
      {
        code: {
          title: 'Diagnose a stall',
          kind: 'write',
          prompt: 'A student group asked the dining hall manager to add a vegetarian option. The manager says the menu is set by the university’s food contractor. In 4 to 6 sentences, diagnose the stall and give one change.',
          starter: 'The group failed.',
          tests: [
            {
              name: 'Names the target or who decides (contractor, university)',
              uses: 'contractor|university|target|decide|decision',
              flags: 'i',
            },
            {
              name: 'Says wrong target or redirect',
              uses: 'wrong|redirect|aim|target|instead|direct',
              flags: 'i',
            },
            {
              name: 'Gives one change or next step',
              uses: 'should|next|change|ask|send|meet|write|go to',
              flags: 'i',
            },
            { name: 'Mentions the manager', uses: 'manager', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
          ],
          hints: [
            'The manager cannot grant the request, so the target was wrong. Say who can.',
            'Then give one change: send the same ask to the food contractor or the university office that manages the contract.',
          ],
          solution: 'The group aimed at the wrong target. The dining hall manager does not set the menu, since the food contractor does. The ask itself was clear, so the frame is probably fine. The next step is to find who at the university manages the contractor and send the same request there. The manager can still be a friendly source of information.',
          review: 'A good diagnosis names the wrong-target problem, says who actually decides, and proposes one next step rather than blaming the group.',
          after: 'You fixed it by changing one thing, the target. That is how stalls get solved.',
        },
      },
      {
        check: {
          ask: 'A campaign has a clear ask, the right target and 40 active volunteers, but the target says, “Not this year.” What is the best move?',
          replies: [
            'Keep the group together, add allies and look for an opening',
            'Give up',
            'Change the ask to something unrelated',
            'Switch to a violent tactic',
          ],
          right: 0,
          why: 'The door is closed for now. Keep capacity alive, add allies and watch for a shock or a change among decision-makers that opens it.',
        },
      },
      {
        note: {
          prompt: 'Think of a campaign or group effort that stalled. Which of the three stalls was it?',
          example: 'Wrong target: we asked the teacher, but the school sets the rule.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Use the toolkit as a checklist: frame, target, resources, opening and show of force. Do not blame the public first.',
      'Three stalls need three fixes: redirect a wrong target, build capacity for a weak group, and wait or build allies for a closed door.',
      'Do not copy a famous tactic without its conditions, and change one thing at a time so you can tell what worked.',
    ],
    words: [
      { term: 'wrong target', means: 'asking someone who has no power to grant the request' },
      { term: 'closed door', means: 'a time when those in power are united and unreachable' },
      {
        term: 'survivorship bias',
        means: 'studying the visible wins and forgetting similar efforts that failed',
      },
      { term: 'diagnosis', means: 'naming what is actually wrong before choosing a fix' },
    ],
    homework: {
      deed: 'Diagnose a real stalled effort with the checklist',
      how: '1. Pick a real effort that stalled: a petition, a club request, a neighborhood complaint. Ask someone involved if you can. Your own counts too.\n2. Write the five checklist items and mark each fine, weak or unknown, with a sentence of evidence.\n3. Name which stall it is: wrong target, weak group or closed door.\n4. Write one change to try first.\n5. Save the page.',
    },
  },
  {
    id: 'soc302-9',
    title: 'The organizer’s one-on-one',
    minutes: 13,
    goals: [
      'Run a short one-on-one conversation that listens before it asks',
      'Keep a contact sheet that is useful and respects consent',
      'Send a follow-up that names what you heard and one next step',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3, where we look at how paid people do this work today. Our first case is the most basic tool of an organizer: the conversation.',
        board: {
          title: 'SOC 302 · Lesson 9: The One-on-One',
          lines: ['A day at the tenants’ union', 'Listen, connect, ask', 'The contact sheet and the follow-up'],
        },
      },
      {
        say: 'Meet Maya, a new organizer at the Eastside Tenants’ Union, a made-up group. Her director says: “Before our first meeting, have thirty conversations.”',
      },
      {
        say: 'Not thirty pitches. Thirty one-on-ones. The difference matters, and it is the whole skill.',
        board: {
          title: 'What a one-on-one is',
          lines: [
            '20 to 30 minutes, in person or by phone',
            'Mostly listening, not pitching',
            'Learn their story and what they care about',
            'End with one small, specific next step',
          ],
        },
      },
      {
        say: 'From Unit 1, you know people join through ties and invitations. A one-on-one is how an organizer builds that tie on purpose, one neighbor at a time.',
      },
      {
        say: 'Here is the shape of a good one. Five moves, in order. Most of the time goes to the second.',
        board: {
          title: 'The five moves',
          lines: [
            '1. Open: who you are, why you came',
            '2. Listen: their story, their worry',
            '3. Connect: link it to the shared problem',
            '4. Ask: one small, specific step',
            '5. Close: what happens next, and thank you',
          ],
        },
      },
      {
        check: {
          ask: 'Maya spends her first twenty minutes explaining the union’s history. The neighbor looks bored. What should she change?',
          replies: [
            'Talk faster',
            'Ask about the neighbor’s own story first and listen',
            'Skip the ask',
            'Bring a longer handout',
          ],
          right: 1,
          why: 'People join over their own concerns, not an organization’s story. Starting with questions shows interest and tells her what matters to this person.',
        },
      },
      {
        say: 'She might ask: “What has living here been like lately?” Then “What have you tried?” and “Why does that matter to you?” Then she waits.',
      },
      {
        say: 'The ask comes late, and it is small. “Would you come Thursday for thirty minutes? I will walk over with you.” That is a ladder rung from Lesson 7.',
      },
      {
        say: 'And a no? A no is information. “Not now, I work nights” is the availability problem from Unit 1. Ask what would help, and thank them.',
      },
      {
        say: 'Now the tools. Organizers keep a contact sheet, usually in Excel or Google Sheets. Here are the columns Maya uses.',
        board: {
          title: 'A contact sheet',
          lines: [
            'Name, unit or address',
            'How they like to be reached',
            'Their issue, in their words',
            'Next step they agreed to, and date',
            'OK to text or email? yes or no',
          ],
        },
      },
      {
        say: 'Consent matters. Ask before adding anyone to a text list. In the U.S., mass texts to people who have not agreed can break the law.',
      },
      {
        check: {
          ask: 'A neighbor tells Maya, “Please don’t text me, just knock.” What should she do?',
          replies: [
            'Mark “no texts” on the sheet and knock next time',
            'Text anyway, since texts are cheaper',
            'Delete the neighbor',
            'Ask the neighbor to change their mind',
          ],
          right: 0,
          why: 'Respecting the preference builds trust and keeps the group within the law. Record it so every volunteer honors it.',
        },
      },
      {
        say: 'Keep the sheet private, and write the log within an hour of each talk, while the details are fresh. Memory fades faster than anyone expects.',
        board: {
          title: 'After every conversation',
          lines: [
            'Write the log within the hour',
            'Quote their issue in their words',
            'Record the next step and a date',
            'Mark consent and preferences',
          ],
        },
      },
      {
        solve: {
          title: 'Reading the sheet',
          prompt: 'After a week Maya has 30 conversations. 18 neighbors agreed to a next step, and 12 of those followed through. What percent of those who agreed actually followed through? Round to one decimal.',
          answer: 66.7,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Divide the number who followed through by the number who agreed.',
            '12 ÷ 18 = 0.666…, then multiply by 100.',
          ],
          solution: '12 ÷ 18 = 0.6667, which is 66.7%. Follow-through of those who agreed is a useful number: it shows whether the asks are the right size.',
          after: 'Two in three. Not bad, and she can raise it with a quick reminder the day before.',
        },
      },
      {
        say: 'Which brings us to the follow-up. Within 48 hours, send a short message: one line showing you heard them, and the next step with a time.',
      },
      {
        code: {
          title: 'Write the follow-up',
          kind: 'write',
          prompt: 'Maya talked with Mr. Ortiz, who said the broken heater worries him most. He agreed to come Thursday at 6 PM. Write her 2 to 4 sentence follow-up text. Mention his heater, the time and say thanks.',
          starter: 'Hi, join our union. It is great.',
          tests: [
            { name: 'Mentions the heater or what he said', uses: 'heater|heat', flags: 'i' },
            { name: 'Names the time', uses: 'Thursday|6', flags: 'i' },
            { name: 'Says thanks', uses: 'thank', flags: 'i' },
            { name: 'Names the sender, Maya', uses: 'Maya', flags: 'i' },
            { name: '2 to 4 sentences', sentences: [2, 4] },
          ],
          hints: [
            'Open by showing you heard him: “Thanks for talking with me about the heater.”',
            'Then the plan: “See you Thursday at 6 PM at the laundry room. — Maya.”',
          ],
          solution: 'Hi Mr. Ortiz, this is Maya from the tenants’ union. Thank you for telling me about the broken heater. I will see you Thursday at 6 PM in the laundry room, and I will save you a seat.',
          review: 'A good follow-up is short, shows what the person said in their own words, and names one next step with a time.',
          after: 'That is the message a person can say yes to. Notice it is three sentences.',
        },
      },
      {
        check: {
          ask: 'Which follow-up is best?',
          replies: [
            '“Thanks for your time. We will be in touch.”',
            '“Join us! Link below for our mission statement.”',
            '“Please pass this to your friends.”',
            '“Thanks for telling me about the heater. See you Thursday at 6 in the laundry room.”',
          ],
          right: 3,
          why: 'It repeats what he said, gives a specific time and place, and asks for one thing. The others are vague or ask for more than the person agreed to.',
        },
      },
      {
        say: 'At week’s end Maya tells her director: conversations held, who agreed, who came, and one story. Numbers plus a story are the result.',
      },
      {
        note: {
          prompt: 'Who in your life could you have a 20-minute listening conversation with this week? What would you ask first?',
          example: 'My neighbor. “What’s the best and worst part of living here?”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A one-on-one is mostly listening. Open, listen, connect, ask for one small step and close with what happens next.',
      'A contact sheet records each person’s issue in their words, their next step and consent. Respect preferences about texts.',
      'Send a short follow-up within 48 hours that shows what you heard and names one next step with a time.',
    ],
    words: [
      {
        term: 'one-on-one',
        means: 'a short, personal conversation where an organizer listens and builds a tie',
      },
      {
        term: 'contact sheet',
        means: 'a private list of people, their issues, next steps and consent',
      },
      {
        term: 'follow-through rate',
        means: 'the share of people who did what they agreed to do',
      },
      { term: 'follow-up', means: 'a short message after a talk that names the next step' },
    ],
    homework: {
      deed: 'Have a one-on-one conversation and write the follow-up',
      how: '1. Choose someone you know a little: a neighbor, classmate or coworker. Ask for 20 minutes to hear about their experience of a place you share.\n2. Ask three questions: what is it like lately, what have you tried, why does it matter to you. Listen without arguing.\n3. Write a log: their words, the issue, any next step they offered. Ask first if you may keep notes.\n4. Send a two-sentence thank-you that names what they said.\n5. Save the log and the message.',
    },
  },
  {
    id: 'soc302-10',
    title: 'A plan for the director’s desk',
    minutes: 13,
    goals: [
      'Turn a vague assignment into a goal with a number and a date',
      'Lay out a simple timeline, budget and list of who does what',
      'Write a one-page plan a director can approve',
    ],
    steps: [
      {
        say: 'Case two. A manager hands you a big, vague task. Your job is to turn it into a plan someone can approve by Friday.',
        board: {
          title: 'SOC 302 · Lesson 10: The Director’s Plan',
          lines: ['From a vague wish to a goal', 'Timeline, budget, owners', 'One page, ready to approve'],
        },
      },
      {
        say: 'Meet Jordan, a coordinator at Harbor Neighbors, a nonprofit. The director says: “Get the county to fund a winter shelter. Plan by Friday.”',
      },
      {
        say: 'That is a wish, not a plan. A plan answers who, what, by when, how much and who does which part. Let’s build it step by step.',
        board: {
          title: 'A goal you can check',
          lines: [
            'Specific: what exactly will change',
            'Measurable: a number',
            'Achievable: for your people and time',
            'Relevant: it serves the mission',
            'Time-bound: a deadline',
          ],
        },
      },
      {
        say: 'Offices call this a SMART goal, after the five words on the board. Add an owner of your own, and a stranger could check it later and say yes or no.',
      },
      {
        check: {
          ask: 'Which is the better goal for Jordan’s campaign?',
          replies: [
            'Raise awareness about homelessness',
            'Make the county care',
            'Get five county commissioners to hear our proposal for a 40-bed shelter by November 15',
            'Help as many people as we can',
          ],
          right: 2,
          why: 'It names who, what, how many and by when. You could check it on November 16. The others cannot be measured or ended.',
        },
      },
      {
        say: 'Notice the wish hides the hard questions. Fund how much? From which budget? Heard by whom? A plan forces you to answer them in writing.',
      },
      {
        say: 'Next, a theory of change. It is just an if-then chain: if we do this, then that follows, and so the goal is reached. Jordan writes hers on a page.',
        board: {
          title: 'A theory of change',
          lines: [
            'If 200 residents ask in person,',
            'then commissioners see wide support,',
            'and if three of five commit to vote yes,',
            'then the budget includes the shelter',
          ],
        },
      },
      {
        say: 'Notice it uses Unit 1 ideas. Numbers and attendance are a show of force. The commissioners are the decision-makers on the power map from Lesson 6.',
      },
      {
        say: 'Each “if” in the chain is a bet. Write down what you will look for to learn if a bet is failing, so you can change course early.',
      },
      {
        say: 'Now the timeline. Jordan uses a Google Sheet with four columns: task, owner, due date and status. Plain, shareable and easy to update.',
        board: {
          title: 'A timeline in a spreadsheet',
          lines: [
            'Task: one clear action',
            'Owner: one named person',
            'Due date: an actual date',
            'Status: not started, doing, done',
          ],
        },
      },
      {
        say: 'One owner per task. “The team will do it” means nobody will. A name next to each line is the cheapest way to get things done.',
      },
      {
        solve: {
          title: 'Printing budget',
          prompt: 'Jordan needs 400 flyers at $0.06 each, plus two rolls of tape at $4 each. What is the total cost in dollars?',
          answer: 32,
          unit: 'dollars',
          hints: ['Flyers: 400 × $0.06.', '400 × 0.06 = 24. Tape: 2 × 4 = 8. Add them.'],
          solution: 'Flyers: 400 × $0.06 = $24. Tape: 2 × $4 = $8. Total $24 + $8 = $32. Small budgets are easy to approve when every line is shown.',
          after: 'Thirty-two dollars. A director can say yes to that in a minute.',
        },
      },
      {
        solve: {
          title: 'Volunteer hours',
          prompt: 'Six volunteers each give 3 hours a week for 8 weeks. How many volunteer hours is that in all?',
          answer: 144,
          unit: 'hours',
          hints: ['Hours per week for the whole group: 6 × 3.', '18 hours a week × 8 weeks = ?'],
          solution: '6 × 3 = 18 hours a week. 18 × 8 = 144 hours. Showing volunteer time is a way of showing what the plan will really cost, even where no money changes hands.',
          after: 'A hundred forty-four hours of work. That is a real budget line, too.',
        },
      },
      {
        say: 'One rule of the trade: U.S. nonprofits face limits on lobbying, and charities may not back candidates at all. Before you act, ask your director.',
      },
      {
        check: {
          ask: 'Jordan wants to ask supporters to email commissioners about the shelter budget. What should she do first?',
          replies: [
            'Send the email right away',
            'Check with her director or the group’s adviser about lobbying rules',
            'Ask supporters to keep it secret',
            'Cancel the shelter plan',
          ],
          right: 1,
          why: 'Rules about lobbying and campaign activity apply to nonprofits, and they differ by kind of group. A quick check protects the group.',
        },
      },
      {
        say: 'Finally, the memo. A director reads dozens of things a week, so the plan must fit on one page with the request at the bottom.',
      },
      {
        code: {
          title: 'The one-page plan',
          kind: 'write',
          prompt: 'Write Jordan’s memo to her director in 4 to 7 sentences. Give the goal with a number and date, one way you will reach it, the cost, and what you need from the director.',
          starter: 'We should help the homeless this winter.',
          tests: [
            { name: 'States a goal with a number', uses: '\\d', flags: 'i' },
            {
              name: 'Names a date or deadline',
              uses: 'by |November|December|January|deadline|week|month',
              flags: 'i',
            },
            { name: 'Mentions cost, budget or hours', uses: 'cost|budget|\\$|hours', flags: 'i' },
            {
              name: 'Says what is needed from the director',
              uses: 'need|approve|approval|request|ask you|please',
              flags: 'i',
            },
            { name: '4 to 7 sentences', sentences: [4, 7] },
          ],
          hints: [
            'Open with the goal: five commissioners, 40 beds, by November 15.',
            'Then your plan, the cost ($32 and 144 volunteer hours), and finish with what you need: “Please approve by Friday.”',
          ],
          solution: 'Our goal is to get five county commissioners to hear our proposal for a 40-bed warming shelter by November 15. We will collect 200 resident requests and bring them to the hearing. The cost is about $32 for printing supplies and 144 volunteer hours over eight weeks. I will own the timeline and the volunteer list. I need your approval by Friday to begin, and your check on lobbying rules for our emails.',
          review: 'A good plan memo gives a measurable goal and date, a clear way to reach it, a cost and a specific request. It fits one page.',
          after: 'That is a memo a director can approve in two minutes.',
        },
      },
      {
        note: {
          prompt: 'Take a vague goal of your own. Rewrite it with a number, a date and an owner.',
          example: 'Get fit → Walk 20 minutes, 4 days a week, until June 30.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A goal you can check has a number, a date and an owner. “Raise awareness” is a wish, not a goal.',
      'A plan has a theory of change, a timeline with one owner per task, and a budget that shows time as well as money.',
      'U.S. nonprofits face limits on lobbying and campaigns. Ask your director before you act. End with a one-page memo with a clear request.',
    ],
    words: [
      {
        term: 'SMART goal',
        means: 'a goal that is specific, measurable, achievable, relevant and time-bound',
      },
      {
        term: 'theory of change',
        means: 'an if-then chain from what you do to the result you want',
      },
      { term: 'timeline', means: 'a list of tasks, owners and due dates' },
      {
        term: 'lobbying',
        means: 'trying to influence a law or government decision; rules limit it for nonprofits',
      },
    ],
    homework: {
      deed: 'Write a one-page plan for a small real goal',
      how: '1. Pick a small goal for a club, team, family task or neighborhood idea that you could really start.\n2. Write it with a number, a date and one owner.\n3. Write a two-line if-then chain: if we do ___, then ___.\n4. Make a table with task, owner, due date and status for five tasks.\n5. Add a short budget of money and hours. Save it as one page.',
      link: 'https://www.irs.gov/charities-non-profits/lobbying',
    },
  },
  {
    id: 'soc302-11',
    title: 'Speaking at a public meeting',
    minutes: 13,
    goals: [
      'Find the agenda and the sign-up rules of a public meeting',
      'Shape a three-minute statement with one ask, one fact and one story',
      'Add a written comment so your words reach the record',
    ],
    steps: [
      {
        say: 'Case three. Most local decisions are made in a room open to the public, on a weeknight, with a few people watching. You can walk in.',
        board: {
          title: 'SOC 302 · Lesson 11: Public Comment',
          lines: ['Finding the meeting', 'A three-minute statement', 'The written record'],
        },
      },
      {
        say: 'Meet Sam, a resident of Maple Street. He wants the city council to add a crosswalk. He has never spoken at a meeting. Here is what he needs to learn.',
      },
      {
        say: 'First, find the agenda. Cities and school boards usually post it online days ahead; many U.S. states’ open-meeting laws require it. Check yours.',
        board: {
          title: 'Before the meeting',
          lines: [
            'Find the date, time and place',
            'Read the agenda for your item',
            'Find the sign-up rule for public comment',
            'Find the time limit per speaker',
            'Find the clerk’s email',
          ],
        },
      },
      {
        say: 'The clerk is your friend. Clerks keep the agenda and the record. A short email, “How do I sign up to speak on item 7?” usually gets a quick answer.',
      },
      {
        check: {
          ask: 'Sam wants to speak about the crosswalk. What should he do first?',
          replies: [
            'Find the agenda and the sign-up rules for public comment',
            'Show up and interrupt the vote',
            'Wait for a newspaper to cover it',
            'Call every member at home',
          ],
          right: 0,
          why: 'The agenda and rules tell him when and how to speak. Calling members at home is intrusive, and interrupting can get him removed from the meeting.',
        },
      },
      {
        say: 'Why speak at all, when members have email? Because a resident saying a real address and a real story in public is hard to forget.',
      },
      {
        say: 'Most public comment gives each speaker two or three minutes. Many talk too long and get cut off, wasting the best part.',
      },
      {
        say: 'Three minutes is short. At a calm speaking pace, people say about 130 words a minute. That is a page, no more.',
        board: {
          title: 'Three minutes, in words',
          lines: [
            'About 130 words a minute',
            'Three minutes is about 390 words',
            'Leave room for a pause and for a thanks',
            'Aim for about 330 words',
            'Time yourself aloud, not in your head',
          ],
        },
      },
      {
        solve: {
          title: 'Cutting the draft',
          prompt: 'Sam’s draft is 450 words. At 130 words a minute he must finish in 3 minutes. How many words must he cut to fit exactly 3 minutes?',
          answer: 60,
          unit: 'words',
          hints: ['Three minutes at 130 words a minute is how many words?', '3 × 130 = 390. Then 450 − 390.'],
          solution: '3 × 130 = 390 words fit in three minutes. 450 − 390 = 60 words must go. In practice, cut a few more, so there is room to breathe.',
          after: 'Sixty words. About the length of one paragraph he can drop.',
        },
      },
      {
        say: 'Practice matters. Read it aloud twice, to a friend if you can. Where you stumble, the sentence is too long or too clever.',
      },
      {
        say: 'Now the shape. A good statement has three parts: one ask, one fact and one story. Then it says the ask again at the end.',
        board: {
          title: 'One ask, one fact, one story',
          lines: [
            'Open: your name, your street, your ask',
            'Fact: one number or record',
            'Story: one real moment, yours',
            'Close: repeat the ask, say thank you',
          ],
        },
      },
      {
        lab: {
          title: 'Three sample statements',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka printed three sample statements from a pretend meeting. Help her say what each does well or badly.',
          steps: [
            {
              do: 'Read statement one',
              ask: '“I am so upset. This city never listens. Everyone knows the streets are a disaster.” What is the main weakness?',
              replies: ['No ask, fact or story, only anger', 'Too short', 'Too polite'],
              right: 0,
              why: 'It gives the council nothing to do and nothing to check. Anger without an ask is easy to set aside.',
            },
            {
              do: 'Read statement two',
              ask: '“I live at 214 Maple. Last spring my daughter was nearly hit at the corner. Please add a marked crosswalk at Maple and 5th.” What does it do well?',
              replies: ['It insults the council', 'It is too long', 'It has a story and a specific ask'],
              right: 2,
              why: 'It gives an address, a true moment and a precise request in three sentences. A council member can picture the corner.',
            },
            {
              do: 'Read statement three',
              ask: '“I have six points. First, the history of traffic engineering since 1920 …” What goes wrong?',
              replies: [
                'It is too brief',
                'Too many points; the chair will cut it off at three minutes',
                'It names the street',
              ],
              right: 1,
              why: 'A long list means the best point may never be heard. Choose the one fact and the one story that matter most.',
            },
            {
              do: 'Read the clerk’s note',
              see: 'Priyanka reads a note on the sign-up card: “Please also email your comment to the clerk so it is added to the record.” She underlines it: a spoken comment may be gone by morning, a written one is kept.',
            },
          ],
          record: 'In your own words: what are the one fact and one story you would use on an issue you care about?',
          after: 'Short, specific and true. That is what gets remembered.',
        },
      },
      {
        say: 'Be courteous even if members are not. A calm, specific speaker is remembered; a shouting one is easy to dismiss.',
      },
      {
        say: 'Stay on your own topic and your own turn. Rules differ, but speakers are usually asked not to attack individuals by name.',
      },
      {
        say: 'The email to the clerk is the second half of the job. A written comment goes into the record, and members can read it at home, without the time limit.',
      },
      {
        check: {
          ask: 'Why also send a written comment to the clerk?',
          replies: [
            'It goes into the record and can be read later',
            'Because speaking is not allowed',
            'It replaces the need to come',
            'It is required by law everywhere',
          ],
          right: 0,
          why: 'A written comment is kept and can be read by members after the meeting. Rules differ by place, so check how your city handles it.',
        },
      },
      {
        code: {
          title: 'The three-minute statement',
          kind: 'write',
          prompt: 'Write Sam’s statement in 5 to 9 sentences (about 100 words). Give his name and street, one fact or story, and one clear ask for a crosswalk at Maple and 5th. End by thanking the council.',
          starter: 'I am here to say the streets are dangerous and the council does nothing.',
          tests: [
            { name: 'Says his name or street', uses: 'Maple|my name|I live|resident', flags: 'i' },
            {
              name: 'Makes an ask (please, I ask, I urge)',
              uses: 'please|I ask|I urge|I request|I am asking',
              flags: 'i',
            },
            { name: 'Names the crosswalk or the corner', uses: 'crosswalk|5th|corner', flags: 'i' },
            { name: 'Thanks the council', uses: 'thank', flags: 'i' },
            { name: '5 to 9 sentences', sentences: [5, 9] },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Open with who you are: “My name is Sam, and I live on Maple Street.” Then one true moment.',
            'Say the ask plainly: “Please add a marked crosswalk at Maple and 5th.” Close with thanks.',
          ],
          solution: 'My name is Sam, and I live at 214 Maple Street. Last spring my daughter was nearly hit by a car at the corner of Maple and 5th. Children cross there every morning on the way to school, and there is no marked crossing. I am asking the council to add a marked crosswalk at Maple and 5th. Many of my neighbors have signed a request, and I will leave a copy with the clerk. Thank you for your time and for considering it.',
          review: 'A good statement is short, personal and specific, with one clear ask repeated at the end and a thank-you.',
          after: 'About a hundred words, which is less than a minute. You have time to breathe.',
        },
      },
      {
        note: {
          prompt: 'Pick a local issue. What is your one fact and your one true story about it?',
          example: 'Fact: five crashes at one corner. Story: my neighbor’s fall.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Find the agenda, the sign-up rules, the time limit and the clerk before the meeting. Open-meeting rules vary, so check yours.',
      'Three minutes is about 390 words at a calm pace. Aim for fewer: one ask, one fact, one story, then the ask again.',
      'Send a written comment to the clerk too, so your words are in the record and members can read them later.',
    ],
    words: [
      {
        term: 'public comment',
        means: 'time set aside at a public meeting for residents to speak',
      },
      { term: 'agenda', means: 'the posted list of what a meeting will take up' },
      { term: 'clerk', means: 'the official who keeps a body’s agenda and record' },
      { term: 'the record', means: 'the official file of what was said and submitted' },
    ],
    homework: {
      deed: 'Write a three-minute statement and time yourself',
      how: '1. Pick a small local issue you care about. Find the city council, school board or campus body that decides it.\n2. Find its next meeting agenda and its public comment rules on its website.\n3. Write a statement of about 330 words or fewer with one ask, one fact and one story.\n4. Read it aloud with a timer. Cut until it fits your meeting’s limit.\n5. Email it to the clerk, or save it to send. Save the draft and the time.',
      link: 'https://www.usa.gov/local-governments',
    },
  },
  {
    id: 'soc302-12',
    title: 'Safety, honesty and the report',
    minutes: 13,
    goals: [
      'Protect the people who trust a campaign with their information',
      'Count honestly, and tell commitment from vanity numbers',
      'Write a short report that a board or funder can use',
    ],
    steps: [
      {
        say: 'Last case in Unit 3. The campaign is over. Now someone must tell the board what happened, honestly, and keep supporters safe in the meantime.',
        board: {
          title: 'SOC 302 · Lesson 12: Safety and the Report',
          lines: ['Protecting supporters', 'Honest counting', 'The half-page report'],
        },
      },
      {
        say: 'Meet Priya, communications coordinator at the tenants’ union. After a winter of work, her board and a small funder want a report.',
      },
      {
        say: 'First, people. Supporters trusted the group with names, addresses, phone numbers and photos. Keep that trust, because it is the group’s real asset.',
        board: {
          title: 'Protecting supporters',
          lines: [
            'Ask before using a name or photo',
            'Keep the list private and limited',
            'Use two-step login on shared accounts',
            'Share only what a task needs',
            'Tell people what you will do with their data',
          ],
        },
      },
      {
        say: 'Why it matters: supporters can face pressure from landlords or employers. A leaked list can do real harm and end trust for good.',
      },
      {
        check: {
          ask: 'A volunteer wants to post a photo of a meeting with everyone’s faces on the group’s page. What should Priya do first?',
          replies: [
            'Post it, since it was a public room',
            'Post only the best faces',
            'Keep every photo secret forever',
            'Ask the people pictured first and offer to crop or leave anyone out',
          ],
          right: 3,
          why: 'Consent is simple and respectful. Some people have safety, job or family reasons not to be seen, and they should decide for themselves.',
        },
      },
      {
        say: 'Public events have rules too. Many cities require a permit for a march that uses streets. Check your city’s rules, and plan for safety.',
        board: {
          title: 'Events, safely',
          lines: [
            'Check local rules and permits',
            'Stay in public space, not private property',
            'Bring a buddy and a way home',
            'Have a leader who can talk to officials',
            'Know your exit if things change',
          ],
        },
      },
      {
        say: 'The group does not give legal advice. For a legal worry, it points to a real lawyer, a legal aid office or a bar referral line.',
      },
      {
        say: 'Now the counting. In Unit 1 you met slacktivism, cheap support that asks little. Priya’s report must separate cheap numbers from costly ones.',
        board: {
          title: 'Cheap numbers and costly numbers',
          lines: [
            'Cheap: likes, views, followers',
            'Middle: signatures, sign-ups',
            'Costly: came to a meeting, gave time, gave money',
            'Costliest: took a job, brought others',
            'Report the costly ones first',
          ],
        },
      },
      {
        check: {
          ask: 'Which number best shows the campaign’s depth?',
          replies: [
            '6,000 views on a post',
            '1,200 followers',
            '38 people who came to two or more meetings',
            '300 likes on a photo',
          ],
          right: 2,
          why: 'Coming back to meetings costs time, so it shows commitment. Views, followers and likes cost almost nothing.',
        },
      },
      {
        solve: {
          title: 'Share of the goal',
          prompt: 'The goal was 500 signatures on the heating request. The group collected 380. What percent of the goal was reached?',
          answer: 76,
          unit: 'percent',
          hints: ['Divide what you got by the goal.', '380 ÷ 500 = 0.76, then multiply by 100.'],
          solution: '380 ÷ 500 = 0.76, which is 76% of the goal. Report the number and the goal side by side, so readers can judge for themselves.',
          after: 'Seventy-six percent. Honest, and clear. Neither a win nor a failure to hide.',
        },
      },
      {
        solve: {
          title: 'Commitment among volunteers',
          prompt: 'Of 38 volunteers who signed up, 14 came to two or more meetings. What percent is that? Round to the nearest whole number.',
          answer: 37,
          tolerance: 0.6,
          unit: 'percent',
          hints: ['Divide 14 by 38.', '14 ÷ 38 is about 0.368; multiply by 100 and round.'],
          solution: '14 ÷ 38 = 0.368, which is about 37%. This tells the board how many sign-ups became regular helpers, a better number than total sign-ups.',
          after: 'About one in three. That is a number the group can try to raise.',
        },
      },
      {
        say: 'Round numbers only when you must, and say so. A group that counts carefully is believed when it says it won.',
      },
      {
        say: 'Honesty is a practical rule. Never invent crowd sizes or make fake accounts to look bigger. That is astroturfing, and it ruins trust.',
      },
      {
        say: 'If you do not know a number, say so. “About 60, by sign-in sheet” beats “hundreds.” Boards remember who was straight with them.',
      },
      {
        say: 'Say what did not work, too. A report that lists only wins is not believed, and it teaches the group nothing for next time.',
      },
      {
        say: 'Last, the report itself. Half a page is plenty. Five short parts, in this order.',
        board: {
          title: 'A half-page report',
          lines: [
            'Aim: what we set out to do',
            'What we did, in one or two lines',
            'Numbers: costly ones first, with the goal',
            'What we learned',
            'Next step and what we need',
          ],
        },
      },
      {
        code: {
          title: 'Write the report',
          kind: 'write',
          prompt: 'Write Priya’s report in 5 to 8 sentences. State the aim, what the group did, two numbers with the goal, one lesson and one next step.',
          starter: 'The campaign went really well and everyone was great.',
          tests: [
            { name: 'States the aim or goal', uses: 'aim|goal|set out|hoped', flags: 'i' },
            { name: 'Gives numbers', uses: '\\d', flags: 'i' },
            {
              name: 'Mentions meetings, signatures or volunteers',
              uses: 'meeting|signature|volunteer',
              flags: 'i',
            },
            { name: 'Says what was learned', uses: 'learn|lesson|next time|found that', flags: 'i' },
            { name: 'Names a next step', uses: 'next|will|plan', flags: 'i' },
            { name: '5 to 8 sentences', sentences: [5, 8] },
          ],
          hints: [
            'Open with the aim, then the numbers: 380 of 500 signatures, and 14 of 38 volunteers at two or more meetings.',
            'Then one honest lesson, such as “personal asks worked better than the flyer,” and a next step.',
          ],
          solution: 'Our aim this winter was to win a heating repair plan for the Eastside buildings. We held six meetings, knocked on doors and collected signatures. We reached 380 of our 500-signature goal, which is 76%. Of 38 volunteers who signed up, 14 came to two or more meetings. We learned that personal asks brought far more people than flyers did. Next, we plan to hold a spring meeting and ask the owner for a repair schedule.',
          review: 'A good report is honest: it states the aim, gives numbers next to the goal, names one real lesson and a next step.',
          after: 'You showed the goal beside the number. That is what makes a report believable.',
        },
      },
      {
        note: {
          prompt: 'Think of a report you have written or read. Which number was cheap, and which was costly?',
          example: 'Page views were cheap; signed-up members were costly.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Protect the people who trust you: ask before using names or photos, keep lists private and limited, and check local rules before events.',
      'Separate cheap numbers (likes, views) from costly ones (showing up, giving time), and report costly ones first.',
      'Report honestly: aim, what you did, numbers beside the goal, what you learned, and the next step. Never invent or inflate.',
    ],
    words: [
      {
        term: 'consent',
        means: 'a person’s agreement, given freely, to how their information or image is used',
      },
      {
        term: 'vanity metric',
        means: 'an easy number, such as likes, that says little about real commitment',
      },
      { term: 'astroturfing', means: 'faking grassroots support to look bigger' },
      {
        term: 'permit',
        means: 'official permission needed for some events, such as a march on a street',
      },
    ],
    homework: {
      deed: 'Write a half-page honest report on a real small effort',
      how: '1. Pick a real small effort you took part in: a class project, a club drive, a fundraiser or a neighborhood task.\n2. Write its aim in one sentence.\n3. Collect two honest numbers and compare each to the goal. If you do not know one, write that.\n4. Write one thing you learned and one next step.\n5. Save it as one page. Do not name anyone without their okay.',
    },
  },
  {
    id: 'soc302-13',
    title: 'Project: choose a goal and plan it',
    minutes: 13,
    goals: [
      'Choose a goal small and safe enough to win in about a month',
      'Name the decision-maker, the ask and the date',
      'Write a one-page project plan using the tools from Units 2 and 3',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you carry one real project: a small campaign for a small local change. This is sitting one: choose it and plan it.',
        board: {
          title: 'SOC 302 · Lesson 13: Plan Your Project',
          lines: ['Choose a winnable goal', 'Use your tools, one page', 'Safe, legal and polite'],
        },
      },
      {
        say: 'The project in one sentence: ask one named decision-maker for one specific change, with eight people behind you, and see what happens.',
      },
      {
        say: 'Why small? Occupy had no concrete ask, so no one could say yes. A small ask can be won, and a first win teaches more than ten theories.',
        board: {
          title: 'A winnable first goal',
          lines: [
            'Specific: one change, not a cause',
            'One decision-maker you can reach',
            'A yes or no possible within a month',
            'Matters to people besides you',
            'Safe, legal and free',
          ],
        },
      },
      {
        say: 'Examples that students and neighbors have really pursued. These are ideas, so pick your own.',
        board: {
          title: 'Good first goals',
          lines: [
            'Saturday library hours: one hour earlier',
            'A bike rack at a campus or library entrance',
            'A crossing sign or a light at a bus stop',
            'A recycling bin in a school hallway',
            'A tenants’ request for one repair schedule',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal is the best first project?',
          replies: [
            'End all traffic deaths in the country',
            'Ask the school board to repaint a faded crosswalk by September',
            'Make everyone in town care about safety',
            'Change the national speed limit',
          ],
          right: 1,
          why: 'It has one decision-maker, one change and a date. The others are causes with no single person who can say yes.',
        },
      },
      {
        say: 'Now the rules of the road for this project. They matter as much as the goal, and they keep you and your supporters safe.',
        board: {
          title: 'Ground rules',
          lines: [
            'Public, legal and polite channels only',
            'No trespassing, no blocking, no pressure on a person',
            'Ask consent before using a name or number',
            'Tell the truth about your numbers',
            'No real money at risk',
          ],
        },
      },
      {
        say: 'Now your tools. First the frame check from Lesson 5: write your ask so it answers who, what, by when, what the reader does, and why now.',
      },
      {
        say: 'Say the goal aloud to someone who knows nothing about it. If they ask “So who decides that?”, you have found a gap before it cost you.',
      },
      {
        say: 'Then the power map from Lesson 6. Find the decision-maker. A city or school website usually lists the board, and a clerk’s email.',
      },
      {
        say: 'Then the ladder from Lesson 7. Your target is eight supporters, and the lowest rung might be as small as “reply yes to a short message.”',
      },
      {
        say: 'Put it all on one page. A plan you can read in a minute is a plan you will actually use. Here is the page.',
        board: {
          title: 'Your one-page project plan',
          lines: [
            'Goal in one sentence, with a date',
            'Decision-maker and how to reach them',
            'The ask, in the five-question frame',
            'Supporters: target number and the ladder',
            'Four sittings, one task each',
          ],
        },
      },
      {
        lab: {
          title: 'Screen four candidate goals',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has four goals students suggested. Help her screen each against the winnable-goal list.',
          steps: [
            {
              do: 'Read goal one',
              ask: '“Fix the housing crisis.” Which screen does it fail first?',
              replies: ['It has no single change or decision-maker', 'It is too polite', 'It is free'],
              right: 0,
              why: 'It names a cause, not a change one body can grant. Narrow it: one building’s repair schedule, or one board’s request.',
            },
            {
              do: 'Read goal two',
              ask: '“Ask the library board to open at 9 AM on Saturdays, not 10.” How does it do?',
              replies: [
                'It passes: one change, one body, one date',
                'It fails: too small',
                'It fails: no one can say yes',
              ],
              right: 0,
              why: 'The board decides hours, the change is specific, and it can be answered in a month. Small is a strength here.',
            },
            {
              do: 'Read goal three',
              ask: '“Make our school’s principal resign.” What is wrong?',
              replies: [
                'It is too safe',
                'It has too many allies',
                'It targets a person’s job, not a change; it is also hard to win and a poor first project',
              ],
              right: 2,
              why: 'Good first goals ask for a change, not a person’s removal. This one is confrontational and unlikely to be granted in a month.',
            },
            {
              do: 'Read goal four',
              see: 'Priyanka reads: “Install a free water refill station near the gym.” She ticks every box: one decision-maker (facilities), one change, a plausible date, and many people who would use it.',
            },
          ],
          record: 'In your own words: which of your own ideas passes all five screens?',
          after: 'Notice how small the passing goals are. That is on purpose.',
        },
      },
      {
        say: 'Pick your first rung carefully. Asking friends first is fine: their yes gives you a number and the nerve to ask strangers.',
      },
      {
        say: 'One more piece of planning: count backward. Decide how many supporters you want, then work out how many people you must ask to get them.',
      },
      {
        solve: {
          title: 'Asking enough people',
          prompt: 'You want 8 supporters. Suppose about 1 in 3 people you ask personally will say yes. How many people should you plan to ask?',
          answer: 24,
          hints: ['If one in three says yes, then asked × (1/3) = 8.', '8 × 3 = ?'],
          solution: 'People asked × 1/3 = 8, so people asked = 8 × 3 = 24. Plan on about two dozen conversations, and treat your real rate as the truth once you have it.',
          after: 'Twenty-four conversations. That is two evenings, not two months.',
        },
      },
      {
        check: {
          ask: 'Why plan four sittings with one task each, rather than doing everything in one weekend?',
          replies: [
            'It looks more professional',
            'Small steps are easier to finish, and each sitting gives you results to learn from',
            'Decision-makers only answer on weekdays',
            'Nothing else could be done',
          ],
          right: 1,
          why: 'Spacing gives people time to answer, and each result lets you adjust before the next step. Big weekends often burn out.',
        },
      },
      {
        code: {
          title: 'Write your goal sentence',
          kind: 'write',
          prompt: 'Write your project goal in 2 to 4 sentences: the change, who decides, how many supporters you will gather, and by what date. Use a real goal of your own if you have one; otherwise use the library example.',
          starter: 'I want to make things better in my community.',
          tests: [
            {
              name: 'Names a specific change',
              uses: 'ask|request|add|open|install|repaint|change|build|fix',
              flags: 'i',
            },
            {
              name: 'Names who decides (a board, office or person)',
              uses: 'board|council|library|office|principal|manager|director|committee|landlord|facilities|city|school',
              flags: 'i',
            },
            {
              name: 'Gives a supporter number',
              uses: '\\d+ (supporters|people|neighbors|students|signers)|\\b(eight|ten|twelve|fifteen)\\b',
              flags: 'i',
            },
            {
              name: 'Gives a date',
              uses: 'by |before |until |\\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)',
              flags: 'i',
            },
            { name: '2 to 4 sentences', sentences: [2, 4] },
          ],
          hints: [
            'Start with the change and who decides: “I will ask the library board to open at 9 AM on Saturdays.”',
            'Add the number and date: “I will gather eight supporters and send the request by March 15.”',
          ],
          solution: 'I will ask the library board to open one hour earlier on Saturdays. I will gather eight supporters from my neighborhood and send the board a short request with their names, with their permission. I will send it by March 15, so the board can consider it at its April meeting.',
          review: 'A good goal sentence names one change, one decider, a supporter number and a date, and it is small enough to finish.',
          after: 'One page of plan will grow from that sentence.',
        },
      },
      {
        note: {
          prompt: 'Which small change near you could you ask for, and who decides it?',
          example: 'A bike rack by the library; the library board.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A winnable first goal is specific, has one reachable decision-maker, can be answered in about a month and is safe and legal.',
      'Bring your tools: the five-question frame, a power map and a ladder of asks, all on one page with four sittings.',
      'Count backward from the supporters you want to the conversations you must have. Keep to public, polite and consented channels.',
    ],
    words: [
      {
        term: 'project plan',
        means: 'a one-page record of the goal, decider, ask, supporters and schedule',
      },
      {
        term: 'winnable goal',
        means: 'a small, specific change one body can grant within a short time',
      },
      {
        term: 'ground rules',
        means: 'the safety and ethics limits you keep, whatever happens',
      },
      {
        term: 'working backward',
        means: 'planning from the result you need to the actions required',
      },
    ],
    homework: {
      deed: 'Choose your project goal and write the one-page plan',
      how: '1. Pick a small change near you that passes the five screens. Write it as one sentence with a number of supporters and a date.\n2. Find the decision-maker and write their name, role and how to reach them (a site, an email, a meeting date).\n3. Write your ask with the five-question frame, in under 60 words.\n4. Write your ladder of asks and how many conversations you need.\n5. List four sittings with one task each. Save the page as your project plan.',
      link: 'https://www.usa.gov/elected-officials',
    },
  },
  {
    id: 'soc302-14',
    title: 'Project: do the work',
    minutes: 13,
    goals: [
      'Hold real one-on-one asks and record each answer',
      'Send a clear first ask to the decision-maker',
      'Keep an honest tally and handle yeses, nos and silence',
    ],
    steps: [
      {
        say: 'Sitting two: do the work. Your plan is a page. Today the page meets people, and people are the interesting part.',
        board: {
          title: 'SOC 302 · Lesson 14: Do the Work',
          lines: ['Ask people, one at a time', 'The first message to the decider', 'Tally everything honestly'],
        },
      },
      {
        say: 'You have three jobs this sitting. Have your conversations. Send your first ask. And keep a tally. Most of the learning is in the tally.',
      },
      {
        say: 'Start with people. From Lesson 9: open, listen, connect, ask for one small step, close. Your ask is short: “Would you add your name to this request?”',
        board: {
          title: 'Your conversation, in short',
          lines: [
            'Say who you are and what you are trying',
            'Ask what they think of the problem',
            'Listen to their story',
            'Ask for one small yes',
            'Note their consent and thank them',
          ],
        },
      },
      {
        say: 'Aim to ask in person or by voice where you can. A person looking at you answers far more often than a screen does.',
      },
      {
        say: 'Be ready for every answer. A yes is great. A no is information. A maybe usually means you asked too much, or at the wrong time.',
      },
      {
        check: {
          ask: 'A neighbor says, “I agree, but I do not want my name on anything.” What is the best response?',
          replies: [
            'Thank them; offer another way to help, or count them as a quiet supporter',
            'Add the name anyway',
            'Argue that names matter',
            'Cross them off',
          ],
          right: 0,
          why: 'Consent comes first. A quiet supporter still shows the support exists. Offer a smaller rung, such as telling you what they think.',
        },
      },
      {
        say: 'Keep a contact sheet with name, how they said yes, consent, and any note. The tally has three numbers: asked, said yes, and consented to be named.',
        board: {
          title: 'Your tally sheet',
          lines: [
            'Asked: every conversation, even the no’s',
            'Said yes: supports the request',
            'Consent: OK to name them, or not',
            'Notes: what they said, in their words',
          ],
        },
      },
      {
        solve: {
          title: 'Reading your tally',
          prompt: 'After 15 asks you have 5 supporters, one in three. You need 3 more supporters. At the same rate, how many more people must you ask?',
          answer: 9,
          hints: ['At one in three, each supporter needs about three asks.', '3 more supporters × 3 asks each = ?'],
          solution: 'Your rate is 5 of 15, or one in three. Three more supporters at that rate takes 3 × 3 = 9 more asks. Updating the plan from real numbers is exactly the point of keeping a tally.',
          after: 'Nine more conversations. Real numbers beat guesses.',
        },
      },
      {
        say: 'A note on the ask itself: keep it to one action. “Add your name” is easy. “Add your name, share it, and come to a meeting” is three asks.',
      },
      {
        say: 'If the rate is lower than you hoped, do not pad it. Honest numbers show you what to change. Padded numbers hide the problem until it is too late.',
      },
      {
        say: 'Now the first message to the decision-maker. It is a short email or form entry. The first message does not demand. It asks how to be heard.',
        board: {
          title: 'The first message',
          lines: [
            'Who you are, and where you live or study',
            'The specific change you ask for',
            'How many people support it, honestly',
            'What you would like next: a reply or a meeting',
            'Thanks, and your contact',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line is best for the first message to a board?',
          replies: [
            '“You have ignored us for years.”',
            '“Do something about the library.”',
            '“I will keep emailing until you agree.”',
            '“I am writing to ask the board to consider opening the library at 9 AM on Saturdays.”',
          ],
          right: 3,
          why: 'It is polite, specific and easy to forward to the right person. Threats and vague demands give the reader a reason to ignore you.',
        },
      },
      {
        code: {
          title: 'The first ask',
          kind: 'write',
          prompt: 'Write your first email to the decision-maker in 4 to 6 sentences. Say who you are, the specific change, how many people support it, what you would like next, and thank them.',
          starter: 'You people never do anything. Fix it now.',
          tests: [
            {
              name: 'Says who is writing (a resident, student, neighbor)',
              uses: 'I am|my name|I live|resident|student|neighbor',
              flags: 'i',
            },
            {
              name: 'Asks for a specific change',
              uses: 'ask|request|consider|add|open|install|repaint|change',
              flags: 'i',
            },
            {
              name: 'Gives a supporter number',
              uses: '\\d+|\\b(eight|nine|ten|eleven|twelve)\\b',
              flags: 'i',
            },
            {
              name: 'Asks for a next step (a reply, a meeting, the agenda)',
              uses: 'reply|meet|meeting|agenda|respond|let me know|hear from',
              flags: 'i',
            },
            { name: 'Thanks the reader', uses: 'thank', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
          ],
          hints: [
            'Start: “I am a resident of Maple Street writing to ask the library board to open one hour earlier on Saturdays.”',
            'Add the number and the next step: “Nine neighbors support this. May we be placed on your April agenda?”',
          ],
          solution: 'My name is Sam, and I am a resident of Maple Street. I am writing to ask the library board to consider opening one hour earlier on Saturdays. Nine of my neighbors have told me they support this, and they have agreed to be counted. Could you tell me how to place this request on your April agenda, or who I should meet? Thank you for your time and for the service you give the community.',
          review: 'A good first ask is polite, names one change, gives an honest number and requests a clear next step.',
          after: 'Send yours when it is ready. Replies often come in a few days, and sometimes not at all.',
        },
      },
      {
        say: 'One more safeguard: show your plan to one trusted person before you send the first message. A second pair of eyes catches tone problems.',
      },
      {
        say: 'Silence is common. Many offices are small and slow, and a message may sit for a week or more. Do not take it personally, and do not send ten emails.',
      },
      {
        say: 'Write down the date you sent it, so next sitting you can follow up properly. A date turns “I think I emailed them” into evidence.',
      },
      {
        check: {
          ask: 'You sent your ask three days ago and got no reply. What is the best action today?',
          replies: [
            'Send five more messages',
            'Post an angry public message',
            'Wait a few more days, then send one polite follow-up',
            'Give up',
          ],
          right: 2,
          why: 'A short wait and one courteous follow-up respects their time and shows you are serious. Flooding or shaming usually backfires.',
        },
      },
      {
        note: {
          prompt: 'Think of the people you will ask first. What will you say to the hardest one?',
          example: 'To my neighbor who is busy: “It is a two-minute ask.”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Hold your conversations, keep your tally of asked, said yes and consented, and honor each person’s choice about being named.',
      'Your first message is short, polite and specific: one change, an honest number and a clear next step. Send it and record the date.',
      'Do not pad numbers. Silence is common, so wait, then follow up once, politely.',
    ],
    words: [
      { term: 'tally', means: 'an honest count of asks, yeses and consents' },
      {
        term: 'quiet supporter',
        means: 'someone who backs the cause but does not want their name used',
      },
      { term: 'first ask', means: 'the first short message sent to the decision-maker' },
      { term: 'follow-up', means: 'one polite reminder after a reasonable wait' },
    ],
    homework: {
      deed: 'Ask 10 people and send your first message to the decider',
      how: '1. Ask at least ten people (your plan needs about two dozen in all, so finish the rest next sitting), in person or by phone. Use the short script: say who you are, ask what they think, listen, ask for one small yes.\n2. Record each on your tally: asked, yes or no, OK to name or not, one note.\n3. Count honestly. Write your rate, such as 4 yes of 10.\n4. Send your first message to the decision-maker. Write down the date.\n5. Save the tally and a copy of the message.',
    },
  },
  {
    id: 'soc302-15',
    title: 'Project: check it and improve it',
    minutes: 13,
    goals: [
      'Compare your tally and replies with your plan',
      'Diagnose what is stuck and change one thing',
      'Follow up politely and use the next rung when there is no answer',
    ],
    steps: [
      {
        say: 'Sitting three: check and improve. Real projects rarely go exactly to plan. This is the sitting where you read the evidence and adjust.',
        board: {
          title: 'SOC 302 · Lesson 15: Check and Improve',
          lines: ['Read your own results', 'Diagnose, change one thing', 'Follow up, and the next rung'],
        },
      },
      {
        say: 'Lay out what you have: your plan, your tally, the date you sent the ask, and any reply. Plan on the left, what happened on the right.',
      },
      {
        say: 'Compare three things. Did you reach your supporter target? Did the decision-maker reply? Did anything surprise you? Surprises are the most useful.',
        board: {
          title: 'Plan against what happened',
          lines: [
            'Supporters: target against actual',
            'Reply: yes, no, partly, or silence',
            'Rate: asked against said yes',
            'Surprise: what you did not expect',
          ],
        },
      },
      {
        say: 'Look for patterns in who said yes. People asked in person and people who live with the problem themselves often say yes most.',
      },
      {
        say: 'The point is not to grade yourself. It is to find the one thing to change. If you change five things, you will not know which one worked.',
      },
      {
        check: {
          ask: 'You asked 24 people and got 4 supporters; you hoped for 8. What does that tell you first?',
          replies: [
            'That you failed',
            'Your rate is one in six, lower than planned; check the frame, who you asked and how',
            'That nobody cares',
            'That you should stop',
          ],
          right: 1,
          why: 'The number points at the cause: a lower rate means the ask, the wording or the people asked may need to change. It is data, not a verdict.',
        },
      },
      {
        say: 'Now the Lesson 8 checklist: frame, target, resources, opening, show of force. Mark each fine, weak or unknown, with a sentence of evidence.',
        board: {
          title: 'The checklist again',
          lines: [
            'Frame: did people understand the ask?',
            'Target: is this the person who decides?',
            'Resources: enough people, skills, ties?',
            'Opening: any sign of interest or a split?',
            'Show of force: worthy, united, numerous, committed',
          ],
        },
      },
      {
        lab: {
          title: 'Read three project logs',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has three logs from other students’ projects. Help her find the one thing each should change.',
          steps: [
            {
              do: 'Read log one',
              ask: '“Asked 20 people, 3 said yes. Most said, ‘I do not know what you want me to do.’” What should change?',
              replies: ['The ask: make it one clear, specific action', 'The target', 'The date'],
              right: 0,
              why: 'People could not tell what was being asked. Rewrite the ask so it passes the five-question check, then try again.',
            },
            {
              do: 'Read log two',
              ask: '“Eleven supporters. Emailed the principal twice. No reply for ten days. The student council meets Tuesday.” What is the next move?',
              replies: [
                'Ask the student council or a teacher how requests are made and who decides',
                'Send ten more emails',
                'Quit',
              ],
              right: 0,
              why: 'A closed channel calls for a different route. Staff and elected representatives often know the real process and can put you on the agenda.',
            },
            {
              do: 'Read log three',
              ask: '“The manager said yes to half of the request. We asked for a bike rack and a covered bike shelter. They offered the rack.” What is this?',
              replies: [
                'A failure',
                'A loss that must be refused',
                'A partial win worth accepting and thanking, then asking about the rest later',
              ],
              right: 2,
              why: 'A partial yes is real change and builds trust. Accept it, thank them, and ask about the next step later.',
            },
            {
              do: 'Read the margin',
              see: 'Priyanka writes under all three: “Change ONE thing and write the date. Then we can learn which change worked.”',
            },
          ],
          record: 'In your own words: what is the one thing you would change in your own project?',
          after: 'Three logs, three different fixes. Reading evidence beats guessing.',
        },
      },
      {
        say: 'Check your tone, too. Reread what you sent as if you were the busy staffer. Would you know what to do in ten seconds?',
      },
      {
        say: 'The follow-up is part of the job. After about a week, send one short, courteous message that mentions your first one and its date.',
      },
      {
        say: 'Still no reply? Move up the ladder, not into anger. Call the office, ask the clerk about the agenda, or speak in public comment as in Lesson 11.',
        board: {
          title: 'When there is no answer',
          lines: [
            'One polite follow-up after about a week',
            'A phone call to the office or clerk',
            'Ask who else decides, or how to get on the agenda',
            'Public comment with your supporters',
            'Thank anyone who helps, even a little',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best second step when your email goes unanswered for two weeks?',
          replies: [
            'Post their name online with an insult',
            'Call or email the clerk, and ask how to get on the next agenda',
            'Send the same email daily',
            'Tell supporters it is hopeless',
          ],
          right: 1,
          why: 'The clerk knows the process, and an agenda slot is a real route to being heard. Insults and daily emails reduce your chances.',
        },
      },
      { say: 'Keep one hand on the clock. A project meant to take a month should not drift into a year; set a date to decide whether to push on.' },
      {
        say: 'Also decide, honestly, what a good enough outcome is. A partial yes or a date on an agenda may be a win for a first project.',
      },
      {
        say: 'And keep your supporters informed. A short update, such as “We sent the request on March 3 and will follow up next week,” keeps people with you.',
      },
      {
        code: {
          title: 'Write the follow-up',
          kind: 'write',
          prompt: 'Write your follow-up email in 3 to 5 sentences. Mention your first message and its date, restate the ask in one line, ask how to get on the agenda, and thank them.',
          starter: 'Why have you not answered me? This is ridiculous.',
          tests: [
            {
              name: 'Refers to the earlier message',
              uses: 'earlier|previous|last week|sent|wrote|follow|March|February|April|on \\w+ \\d',
              flags: 'i',
            },
            {
              name: 'Restates the ask',
              uses: 'ask|request|consider|open|add|install|change',
              flags: 'i',
            },
            {
              name: 'Asks about the agenda or the process',
              uses: 'agenda|process|meeting|who|how',
              flags: 'i',
            },
            { name: 'Thanks the reader', uses: 'thank', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
          ],
          hints: [
            'Open by naming your last message: “I wrote on March 3 asking the board to consider Saturday hours.”',
            'Then ask how to move forward: “Could you tell me how to place this on the April agenda?”',
          ],
          solution: 'I wrote on March 3 to ask the library board to consider opening one hour earlier on Saturdays. I am following up in case my message was missed. Nine neighbors support the request and are glad to share their comments. Could you tell me how to place it on the April agenda? Thank you very much for your help.',
          review: 'A good follow-up is brief and courteous, mentions the earlier message, restates the ask in one line and asks about the next step.',
          after: 'Polite and specific wins more often than angry and long.',
        },
      },
      {
        note: {
          prompt: 'What is the one thing you will change in your own project, and how will you know if it worked?',
          example: 'Change the ask to one action; see whether the rate rises.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Compare plan and results side by side: supporters, replies, your rate and the surprises. Treat numbers as data, not a verdict.',
      'Use the Lesson 8 checklist to find what is weak, then change ONE thing at a time and write the date.',
      'Follow up once, politely. If there is still no answer, climb the ladder: call, ask the clerk about the agenda, or speak in public comment.',
    ],
    words: [
      { term: 'rate', means: 'the share of people asked who said yes' },
      { term: 'partial win', means: 'a real but smaller yes than you asked for' },
      {
        term: 'one change',
        means: 'adjusting a single thing so you can tell whether it helped',
      },
      {
        term: 'escalate politely',
        means: 'moving to a stronger but courteous step when there is no answer',
      },
    ],
    homework: {
      deed: 'Review your results, change one thing and send a follow-up',
      how: '1. Put your plan beside your tally and any reply. Write target against actual for supporters, and your rate.\n2. Mark the five checklist items fine, weak or unknown with one line of evidence each.\n3. Choose ONE change to try and write today’s date next to it.\n4. Send a short, polite follow-up to the decision-maker, or call the clerk to ask how to be on an agenda.\n5. Save the page, the follow-up and the date.',
    },
  },
  {
    id: 'soc302-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Close the loop with supporters and the decision-maker',
      'Write a one-page case study that tells the truth',
      'Name the project on a résumé and tell it as a story in an interview',
    ],
    steps: [
      {
        say: 'Sitting four: finish and show. Whatever happened, you now have something most people never have: a real campaign, run by you, with evidence.',
        board: {
          title: 'SOC 302 · Lesson 16: Finish and Show',
          lines: ['Close the loop', 'The one-page case study', 'Résumé, portfolio, interview'],
        },
      },
      {
        say: 'Start with the outcome. It is one of four, and all four are worth writing down: won, partly won, not yet, or no. Each teaches something real.',
      },
      {
        say: 'Do not skip the thank-yous. People who were thanked and informed are the ones who say yes to your next project.',
      },
      {
        say: 'Then close the loop. Thank your supporters, tell them what happened and what is next. Thank the decision-maker and staff, even for a no.',
        board: {
          title: 'Close the loop',
          lines: [
            'Tell supporters what happened',
            'Thank the decision-maker and any staff',
            'Record the outcome and the date',
            'Ask what would help next time',
            'Keep the list private and honor consent',
          ],
        },
      },
      {
        check: {
          ask: 'The board said no this year but invited a new request in the fall. What is the right way to describe it?',
          replies: [
            'Not yet: a clear path and a date, with supporters and a record to build on',
            'A total failure',
            'A win',
            'Not worth mentioning',
          ],
          right: 0,
          why: 'An honest “not yet” with a path forward is real progress. Many campaigns win on a second try, because the group stayed together.',
        },
      },
      {
        say: 'Now the case study. One page, with the same five parts as the report in Lesson 12: aim, what you did, numbers, what you learned, next step.',
        board: {
          title: 'Your one-page case study',
          lines: [
            'Aim: the goal sentence and the date',
            'What you did: asks, message, follow-up',
            'Numbers: asked, yes, consent, replies',
            'What you learned: one honest lesson',
            'Next step: what you or others could do',
          ],
        },
      },
      {
        say: 'A good case study is useful to others. Someone could read yours and run the same kind of project, which is the real test.',
      },
      {
        say: 'Put numbers beside the goal, not alone. “Nine supporters of a goal of eight” is clear. “Lots of support” says nothing.',
      },
      {
        say: 'Now the résumé. A good bullet has a strong verb, what you did, a number and a result. Short, true and checkable.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Start with a verb: organized, wrote, gathered',
            'Say what, with a real number',
            'Give the result, or say it is pending',
            'Never stretch the truth',
            'One line, not a paragraph',
          ],
        },
      },
      {
        check: {
          ask: 'Which bullet is best, if the board has not yet decided?',
          replies: [
            'Led a citywide movement that transformed local libraries',
            'Was involved in activism',
            'Changed how the whole library works',
            'Organized 9 neighbors to ask the library board for Saturday hours; pending',
          ],
          right: 3,
          why: 'It has a verb, a number and an honest status. The others stretch the truth or say nothing a reader can check.',
        },
      },
      {
        solve: {
          title: 'Your numbers',
          prompt: 'You asked 30 people, and 11 became supporters. What percent of those you asked said yes? Round to one decimal.',
          answer: 36.7,
          tolerance: 0.2,
          unit: 'percent',
          hints: ['Divide the supporters by the people asked.', '11 ÷ 30 = 0.3666…, then multiply by 100.'],
          solution: '11 ÷ 30 = 0.3667, which is 36.7%. Your rate is a number you can use in a case study or an interview: “About one in three said yes.”',
          after: 'A rate is more convincing than a hope.',
        },
      },
      {
        say: 'In an interview, tell it as a story: the situation, your task, what you did and what happened. Interviewers call this the STAR method.',
        board: {
          title: 'Tell it as a story (STAR)',
          lines: [
            'Situation: what was the problem?',
            'Task: what did you set out to do?',
            'Action: what did you do, step by step?',
            'Result: what happened, with a number?',
          ],
        },
      },
      {
        say: 'Keep the story to about two minutes. Give the situation one sentence and spend most of your time on what you did and learned.',
      },
      {
        say: 'Be honest about the hard part. “Only one in three said yes, so I changed my wording” shows judgment, and judgment is what employers hire for.',
      },
      {
        code: {
          title: 'Your résumé line and your story',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, write a résumé bullet for your project, then a short STAR answer to “Tell me about a time you led something.” Use real numbers, and say honestly what happened.',
          starter: 'I did a big project that changed everything.',
          tests: [
            {
              name: 'Starts or contains an action verb',
              uses: 'organized|wrote|gathered|asked|led|sent|met|collected|surveyed|presented',
              flags: 'i',
            },
            { name: 'Gives a number', uses: '\\d+|\\b(eight|nine|ten|eleven|twelve)\\b', flags: 'i' },
            {
              name: 'Names a result or its status',
              uses: 'result|decided|approved|pending|agreed|declined|not yet|added|asked',
              flags: 'i',
            },
            {
              name: 'Names a lesson or what you changed',
              uses: 'learned|changed|adjust|lesson|next time|improv',
              flags: 'i',
            },
            { name: '4 to 7 sentences', sentences: [4, 7] },
          ],
          hints: [
            'Write the bullet first: verb, what, number, result or status.',
            'Then the story: the problem, your plan, what you did, the number, and one thing you changed after you looked at the results.',
          ],
          solution: 'Organized 11 neighbors to ask the library board for earlier Saturday hours; the request is pending a spring vote. The library opened late on Saturdays, so I set out to ask the board for one hour earlier. I asked 30 people, gathered 11 supporters, and wrote the board a short request. Only 4 of my first 20 asks said yes, so I changed my wording to a single clear ask, and 7 of the next 10 said yes. I also followed up once and asked how to get on the agenda. I learned that small, specific asks get answered.',
          review: 'A good answer has a strong bullet with a verb, a number and honest status, then a STAR story with a real lesson and no inflated claims.',
          after: 'That is a story an interviewer can follow, and it is true.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “What went wrong?” Which answer is best?',
          replies: [
            '“Nothing, it all worked.”',
            '“Everyone else let me down.”',
            '“Only one in three said yes, so I simplified my ask and the rate improved.”',
            '“I would rather not say.”',
          ],
          right: 2,
          why: 'Naming a real problem and what you did about it shows honesty and judgment. Claiming no problems is not believed.',
        },
      },
      {
        say: 'What next? Keep a portfolio folder: plan, tally, messages, case study. Leave out names of anyone who did not agree. Then choose a next step.',
        board: {
          title: 'What to do next',
          lines: [
            'Keep your folder: plan, tally, case study',
            'Join a local group or a real campaign as a volunteer',
            'Try a bigger ask with the same team',
            'Take SOC 203 or SOC 301 to go deeper',
          ],
        },
      },
      {
        note: {
          prompt: 'What did you learn from the project that you would not have learned from the reading alone?',
          example: 'That a short, specific ask gets answered.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Close the loop: tell supporters what happened, thank the decision-maker, and record the outcome honestly: won, partly, not yet or no.',
      'A one-page case study has the aim, what you did, numbers beside the goal, what you learned and a next step.',
      'Name the project on a résumé with a verb, a number and honest status, and tell it as a STAR story with a real lesson.',
    ],
    words: [
      {
        term: 'case study',
        means: 'a one-page account of a project: aim, actions, numbers, lessons',
      },
      { term: 'outcome', means: 'the result of a campaign: won, partly won, not yet or no' },
      {
        term: 'STAR method',
        means: 'situation, task, action, result: a way to tell a story in an interview',
      },
      { term: 'portfolio', means: 'a folder of your real work that you can show others' },
    ],
    homework: {
      deed: 'Finish your project: thank people, write the case study, add the résumé line',
      how: '1. Record the outcome and date: won, partly, not yet or no. Send thank-you notes to the decision-maker and to your supporters, telling them what happened.\n2. Write a one-page case study: aim, what you did, numbers beside the goal, what you learned, next step.\n3. Write one résumé bullet with a verb, a number and an honest status.\n4. Write a STAR answer of four short parts. Say it aloud once.\n5. Put the plan, tally, messages, case study and bullet in one folder, without anyone’s name who did not agree.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Almost every tenant in a building hates the landlord, but only a few join the tenants’ meeting. Which idea explains this best?',
    replies: [
      'Anger alone rarely leads to action; ties, availability and the free-rider pull matter',
      'Tenants who stay home do not care at all',
      'Movements only grow where people are happy',
      'The landlord must be secretly popular',
    ],
    right: 0,
    why: 'Grievances are common, movements rare. People join when asked by someone they know, when they are free to go, and when rewards outweigh the temptation to let others do it.',
  },
  {
    ask: 'A neighborhood association wins a new crosswalk. Which situation shows the free-rider problem?',
    replies: [
      'A member who paid dues but could not attend',
      'A neighbor who did nothing but uses the crosswalk like everyone else',
      'A leader who works long hours',
      'A group that loses its vote',
    ],
    right: 1,
    why: 'The crosswalk is a public good: everyone gets it whether or not they helped. The neighbor who did nothing but benefits is the free rider.',
  },
  {
    ask: 'Two weeks after a viral campaign, which is the best sign it built capacity and not just attention?',
    replies: [
      'A weekly meeting of volunteers who keep a contact list and split up the work',
      'A record number of followers on the campaign’s account',
      'A video that was shared a million times',
      'A hashtag that trended in several countries',
    ],
    right: 0,
    why: 'Capacity is trust, leaders and a plan, built by organizing. Followers, shares and trending are cheap signals of attention that can vanish quickly.',
  },
  {
    ask: 'A flyer says, “Rents are up 40%. The owner can be made to bargain. Your neighbors will be there Thursday, so come.” Which part is the prognostic frame?',
    replies: [
      '“Rents are up 40%”',
      '“Your neighbors will be there Thursday, so come”',
      '“The owner can be made to bargain”',
      'The flyer’s color',
    ],
    right: 2,
    why: 'A prognostic frame says what can be done. “Rents are up” is the diagnosis, and the line about neighbors gives a reason to act now, which is motivational.',
  },
  {
    ask: 'A group has many angry supporters but no skilled organizers, meeting place or money. What does resource mobilization theory predict?',
    replies: [
      'A fast victory',
      'A violent turn',
      'Automatic government help',
      'Little organized action until resources are gathered',
    ],
    right: 3,
    why: 'The theory says grievances are fairly steady, so what separates movements that appear from those that do not is whether people, money, skills and networks can be gathered.',
  },
  {
    ask: 'A march is quiet and orderly, everyone carries the same sign, 30,000 people come, and many gave up a work day to attend. Which of WUNC’s four are shown?',
    replies: [
      'Only numbers',
      'Worthiness, unity, numbers and commitment',
      'Only unity',
      'None of them',
    ],
    right: 1,
    why: 'Orderly conduct shows worthiness, matching signs show unity, 30,000 is numbers, and giving up a work day shows commitment.',
  },
  {
    ask: 'Researchers compared many campaigns against governments, and the nonviolent ones won more often. What explanation did Chenoweth and Stephan give?',
    replies: [
      'Peaceful crowds are never met with force, so nothing can stop them',
      'Nonviolent campaigns are always faster and cheaper to run',
      'Violent groups never find any supporters among ordinary people',
      'Lower-risk tactics drew bigger, more varied crowds, so more pressure on those in power',
    ],
    right: 3,
    why: 'Their main explanation is participation: easy, low-risk actions let many kinds of people join. It is a pattern, not a guarantee, and force can still be used against peaceful crowds.',
  },
  {
    ask: 'The Montgomery bus boycott lasted 381 days and ended after the Supreme Court’s ruling. Which pairing best explains how it won?',
    replies: [
      'A boycott that hit the bus company’s income, a lawsuit, and organization through churches and local groups',
      'A boycott alone, with no organization',
      'A court case alone',
      'A change in the bus company’s dress code',
    ],
    right: 0,
    why: 'Economic pressure, a legal route and strong local organization worked together. That mix of lever, opening and resources is what the theory predicts.',
  },
  {
    ask: 'A law won by a movement is repealed after thirteen years in force, as with the Eighteenth Amendment. What does this show about judging success?',
    replies: [
      'Movements never succeed',
      'Repeal proves the movement was never real',
      'A win can be reversed, so lasting change is a separate test from passing a law',
      'Laws never matter',
    ],
    right: 2,
    why: 'Prohibition took effect in 1920 and was repealed in 1933. Passing a law and keeping it are different tests, which is why success has several dimensions.',
  },
  {
    ask: 'A hashtag gets 250,000 posts in a weekend, but a week later the campaign has no member list and no meetings. What does Tufekci’s idea of speed versus capacity say?',
    replies: [
      'The campaign has great capacity',
      'It is fast but may lack the capacity to bargain, adapt and last',
      'Hashtags always win',
      'Nothing can be said without a poll',
    ],
    right: 1,
    why: 'Online crowds form quickly, but trust, leaders and a plan are built slowly. Without them a campaign can fade or be ignored even after a huge burst of attention.',
  },
  {
    ask: 'Which sentence best passes the five-question frame check for a flyer?',
    replies: [
      '“Everyone should care about the library.”',
      '“Come to a meeting sometime soon.”',
      '“Sign the request for Saturday hours at the desk by Friday; we deliver it to the library board Monday.”',
      '“The board is out of touch.”',
    ],
    right: 2,
    why: 'It names who decides, one specific action, a deadline and a plain next step. The others are vague, undated or only blame.',
  },
  {
    ask: 'A school board has 7 members and needs 4 yes votes. You count 2 firm yes, 2 firm no and 3 undecided. How many of the undecided must you win?',
    replies: ['Two', 'Three', 'One', 'All of them'],
    right: 0,
    why: 'You need 4 and have 2, so you need 2 more, both from the 3 undecided members. Counting tells you whom to talk with.',
  },
  {
    ask: 'You personally ask 80 neighbors to sign. Suppose 50% sign, and 20% of signers come to the hearing. How many come?',
    replies: ['4', '16', '20', '8'],
    right: 3,
    why: '50% of 80 is 40 signers. 20% of 40 is 8. Each rung of the ladder loses some people, so plan from turnout back to asks.',
  },
  {
    ask: 'A leader says, “Our 400 signatures mean 400 people will attend.” What is the best reply?',
    replies: [
      '“Agreed: a signature is full commitment.”',
      '“Let’s check how many signers have ever come to anything; attendance is a higher rung.”',
      '“Signatures mean nothing.”',
      '“Collect 400 more.”',
    ],
    right: 1,
    why: 'Signatures show support, but showing up costs more. Past attendance gives a realistic estimate.',
  },
  {
    ask: 'A group with a clear ask, 60 active volunteers and big turnout sends its request to a body with no authority over it. What is the best diagnosis?',
    replies: [
      'Weak group',
      'Closed door',
      'Wrong target: send the same ask to the body that decides',
      'Weak frame',
    ],
    right: 2,
    why: 'The group is strong and the ask is clear, so the fix is to redirect to the body that actually decides. Ask staff who decides.',
  },
  {
    ask: 'In an organizer’s one-on-one, what should the organizer do most of the time?',
    replies: [
      'Explain the group’s history',
      'Answer every objection',
      'Read the mission statement',
      'Ask questions and listen to the person’s own story',
    ],
    right: 3,
    why: 'People join over their own concerns. Listening shows respect and tells the organizer what matters to this person before the small ask.',
  },
  {
    ask: 'Sam’s statement is 520 words. The limit is 3 minutes, and he speaks about 130 words a minute. About how many words must he cut?',
    replies: ['130', '90', '60', '260'],
    right: 0,
    why: 'Three minutes at 130 words a minute is 390 words. 520 − 390 = 130 words to cut, and a little more leaves room to breathe.',
  },
  {
    ask: 'Which figure best shows the depth of a campaign in a report?',
    replies: [
      '12,000 views of a video',
      '45 people who came to three or more meetings',
      '2,000 followers',
      '800 likes',
    ],
    right: 1,
    why: 'Coming back to meetings costs time, so it shows commitment. Views, followers and likes cost almost nothing.',
  },
  {
    ask: 'Which is the best first project goal for a student?',
    replies: [
      'End poverty in the state',
      'Make the whole city care about transit',
      'Change a national law this year',
      'Ask the campus library to open one hour earlier on Saturdays, by a named date, to a named decider',
    ],
    right: 3,
    why: 'It is specific, has one reachable decision-maker and can be answered within a month. The others are causes, not asks.',
  },
  {
    ask: 'Your request is still pending. Which résumé bullet is honest and strongest?',
    replies: [
      'Led a citywide movement that transformed the library',
      'Was involved in activism',
      'Organized 14 neighbors to ask the library board for Saturday hours; decision pending',
      'Changed how the whole library works',
    ],
    right: 2,
    why: 'It has a verb, a number and an honest status that a reader can check. The others stretch the truth or say nothing.',
  },
];

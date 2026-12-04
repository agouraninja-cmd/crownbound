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
];

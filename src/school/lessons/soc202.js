// SOC 202 — Race, Ethnicity & Gender. Professor Luz Echeverri, the Community Room
// in the Agora (stations: the demonstration table, the survey wall; Priyanka the
// graduate assistant). Race, ethnicity and identity as social ideas (the Census,
// the one-drop rule, self-identity and ascription); prejudice, discrimination and
// structure (Merton, redlining, disparate impact, audit studies, and how to
// talk about hard topics with evidence); gender, work and family (sex and
// gender, the pay ratio, occupational segregation, the motherhood penalty, the
// second shift); immigration and a changing society (who counts, the waves,
// assimilation, what the research says). The U.S. as it is today. The shape of
// a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'soc202-1',
    title: 'Race, ethnicity and identity as social ideas',
    minutes: 13,
    goals: [
      'Tell race from ethnicity, and say what “socially constructed” does and does not mean',
      'Use the Census and the law to show that racial categories change',
      'Separate how a person identifies from how others label them',
    ],
    steps: [
      {
        say: 'Welcome back to the Community Room. This class takes up topics people feel strongly about, so we lean on evidence and say what we do not know.',
        board: {
          title: 'SOC 202 · Lesson 1: Race, Ethnicity, Identity',
          lines: [
            'Race and ethnicity: two different ideas',
            'Categories that society draws, and redraws',
            'Who you say you are, and who others say you are',
          ],
        },
      },
      { say: 'Start with a form you have filled out. It asks you to check a box for race. Who decided which boxes exist? Not nature. People did, in an office.' },
      {
        say: 'First, two words that get mixed up.',
        board: {
          title: 'Ethnicity and race',
          lines: [
            'Ethnicity: shared ancestry, culture, language, traditions',
            'Race: a social category based on traits seen as physical',
            'Ethnicity is mostly claimed from the inside',
            'Race is mostly assigned from the outside',
          ],
        },
      },
      { say: 'Biology first. People differ very little genetically, and most of the variation is among individuals within any large group, not between the groups.' },
      { say: 'So the lines we call “races” do not follow sharp genetic breaks. They follow history, law and habit. Sociologists call that a social construction.' },
      {
        say: 'You can watch the lines move. Look at how the Census has asked the question.',
        board: {
          title: 'The Census keeps redrawing the box',
          lines: [
            '1930: “Mexican” listed as a race; gone by 1940',
            '2000: first time people could mark more than one race',
            'Hispanic or Latino: asked as origin, apart from race',
            '2024: federal standards revised again',
          ],
        },
      },
      { say: 'Law drew lines too. In many states, anyone with known African ancestry was classed as Black. Virginia wrote that one-drop rule into law in 1924.' },
      { say: 'In the 1800s many Americans saw the Irish, then Italians and Jews, as lower “races.” Most are now counted as white. The line moved, not the people.' },
      {
        check: {
          ask: 'One woman was born in Lagos, Nigeria. Another’s family has lived in Georgia for generations. U.S. forms mark both as Black. What does that show?',
          replies: [
            'Race and ethnicity are the same thing',
            'One racial label can hold several ethnic groups with different cultures and histories',
            'One of them was classified wrongly',
            'Ethnicity is only about skin color',
          ],
          right: 1,
          why: 'Race is a broad label assigned by society. Inside it are many ethnic groups with their own languages, foods and histories. The label hides that.',
        },
      },
      { say: '“Socially constructed” does not mean “not real.” A border on a map is invented by people, and it still decides who may cross it.' },
      {
        say: 'Now identity. It has two parts, and they do not always match.',
        board: {
          title: 'Two sides of identity',
          lines: [
            'Self-identification: who you say you are',
            'Ascription: who others take you to be',
            'They can differ: a Dominican woman may be read as Black',
            'Both shape the life you live',
          ],
        },
      },
      { say: 'Big labels group many peoples. Student activists coined “Asian American” in the late 1960s. The federal government adopted “Hispanic” in the 1970s.' },
      { say: 'Herbert Gans noted in 1979 that many third-generation white Americans are “Irish” on St. Patrick’s Day only. He called it symbolic ethnicity.' },
      {
        check: {
          ask: 'A third-generation American wears green each March and cooks a family recipe, but his ethnicity never touches his job or street. What fits?',
          replies: [
            'Symbolic ethnicity: an identity he can choose to show or leave',
            'Structural discrimination',
            'Failed assimilation',
            'Ascription by the Census',
          ],
          right: 0,
          why: 'Gans’s point: for many white ethnics, ethnicity is optional and costless. For people who are marked by race whether they like it or not, identity is far less of a choice.',
        },
      },
      {
        lab: {
          title: 'The Census cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has laid out three cards from the history of counting people. Read them like a researcher.',
          steps: [
            {
              do: 'Read the 1930 card',
              see: 'The 1930 Census form lists “Mexican” as a race. By 1940 the category is gone, and Mexican Americans are counted as white. Same people. New box.',
            },
            {
              do: 'Say what changed',
              ask: 'What does that change show?',
              replies: [
                'Mexican Americans changed biologically between 1930 and 1940',
                'Officials draw categories, and can redraw them',
                'The 1930 count was a measuring mistake',
              ],
              right: 1,
              why: 'Nothing about the people changed in ten years. The categories did. That is what it means to call a racial category socially constructed.',
            },
            {
              do: 'Read the one-drop card',
              ask: 'In states that applied the one-drop rule, how was a person with one Black great-grandparent classed by law?',
              replies: ['White', 'Black', 'Free to choose'],
              right: 1,
              why: 'The rule counted any known African ancestry as Black. The law, not the person’s own view or looks, decided the category.',
            },
            {
              do: 'Read the 2000 card',
              see: 'Since 2000 people can mark more than one race. About 2 percent did in 2000. In 2020, about one in ten did, partly because the form and the way answers were coded changed.',
            },
            {
              do: 'Think like an analyst',
              ask: 'Why can the count of multiracial people jump even if families did not change?',
              replies: [
                'The form changed, and people feel freer to say it',
                'People moved between states',
                'Biology changed',
              ],
              right: 0,
              why: 'What a survey finds depends on how it asks. A new form or new coding rules can change the count without changing a single family.',
            },
          ],
          record: 'In your own words: why does the way a form is written change what we think is true about race?',
          after: 'Counting is not neutral. The boxes shape what the numbers can show, so always ask how a group was defined.',
        },
      },
      { say: 'In later lessons we compare groups as the Census defines them. We do it because inequality attaches to them, not because they are biology.' },
      { note: { prompt: 'Name one label you use for yourself, and one a stranger might use for you. Do they match? What does the gap tell you?', example: 'I say I’m Italian American. Strangers just say white. The gap is that my family story is invisible to them.' } },
      { pause: PAUSE },
      {
        code: {
          title: 'Real, but not natural',
          kind: 'write',
          prompt: 'In 3 to 6 sentences, explain why sociologists call race a social construction without saying it is unreal. Use one example from today.',
          starter: 'Race is fake.',
          tests: [
            { name: 'Says it is socially made (society, social, constructed)', uses: 'social|society|constructed|categor', flags: 'i' },
            { name: 'Says it still has real effects', uses: 'real|effect|consequence|matters|shapes', flags: 'i' },
            { name: 'Uses an example (Census, one-drop, Irish, Mexican, law)', uses: 'census|one-drop|irish|mexican|italian|law|form|box', flags: 'i' },
            { name: 'Does not call race “fake” or “not real”', lacks: 'is fake|isn’t real|is not real|doesn’t exist|does not exist', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '35 to 130 words', words: [35, 130] },
          ],
          hints: [
            'Start with what “constructed” means: the categories are drawn by societies and change over time.',
            'Then give the example: the Census listed “Mexican” as a race in 1930 and not in 1940. End with why it is still real: people act on the categories, so they shape lives.',
          ],
          solution: 'Sociologists say race is a social construction because societies draw the categories and redraw them. The Census listed “Mexican” as a race in 1930 and dropped it in 1940, though the people had not changed. That does not make race unreal. People treat one another according to the categories, and laws, jobs and neighborhoods have followed them. The lines are invented, but their effects are real.',
          review: 'A good answer says the categories are made and changed by society, gives one concrete example, and explains that social does not mean imaginary because people act on the categories.',
          after: 'Made by people, felt by people. Hold both halves and you have the idea.',
        },
      },
      { say: 'Next time we ask how these categories turn into unequal treatment, and how researchers measure it.' },
    ],
    recap: [
      'Ethnicity is shared culture and ancestry, mostly claimed. Race is a social category, mostly assigned.',
      'Racial categories change: the Census, the one-drop rule and the Irish all show lines being drawn and redrawn.',
      'Social construction does not mean unreal. People act on the categories, so the effects are real.',
      'Identity has two sides: how you identify and how others label you.',
    ],
    words: [
      { term: 'ethnicity', means: 'a group’s shared ancestry, culture, language and traditions' },
      { term: 'race', means: 'a social category based on traits seen as physical, drawn by society' },
      { term: 'social construction', means: 'an idea made and changed by society, real in its effects' },
      { term: 'one-drop rule', means: 'the law that classed anyone with known African ancestry as Black' },
      { term: 'ascription', means: 'the label others give you, whether or not you claim it' },
      { term: 'symbolic ethnicity', means: 'an ethnic identity shown at times, by choice, with little cost' },
    ],
    homework: {
      deed: 'Read one form’s race and ethnicity question, and write what it assumes',
      how: 'Find a real form: your college application, a doctor’s intake sheet or the Census’s sample form online. Copy the boxes. Write half a page: which categories appear, which are missing, and what each box assumes about who you are.',
      link: 'https://www.census.gov/topics/population/race.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'soc202-2',
    title: 'Prejudice, discrimination and structure',
    minutes: 13,
    goals: [
      'Tell prejudice, discrimination and structural discrimination apart',
      'Explain how a rule can produce unequal results with no one intending it',
      'Describe how researchers measure discrimination, and how to discuss it fairly',
    ],
    steps: [
      {
        say: 'Today’s words are used loosely in the news, so we will pin them down. Keep a pencil handy.',
        board: {
          title: 'Lesson 2: Prejudice, Discrimination, Structure',
          lines: [
            'Attitudes versus actions',
            'When no one intends it: structure',
            'How we measure it, and how to talk about it',
          ],
        },
      },
      {
        say: 'A stereotype is a simple belief about a group. Prejudice is a prejudgment. Discrimination is action: unequal treatment because of someone’s group.',
        board: {
          title: 'Belief, feeling, action, system',
          lines: [
            'Stereotype: a belief about a group',
            'Prejudice: a prejudgment, usually negative',
            'Discrimination: unequal treatment, an action',
            'Structural: built into rules and institutions',
          ],
        },
      },
      { say: 'Robert Merton pointed out in 1949 that attitude and action do not always travel together. You can have one without the other.' },
      {
        say: 'He crossed the two and got four kinds of people.',
        board: {
          title: 'Merton’s four types',
          lines: [
            'Not prejudiced, does not discriminate: all-weather liberal',
            'Not prejudiced, but goes along: fair-weather liberal',
            'Prejudiced, but held back by rules: timid bigot',
            'Prejudiced and acts on it: active bigot',
          ],
        },
      },
      { say: 'His lesson: you cannot read a heart from behavior. And a rule can treat people unequally with no hatred anywhere in the room.' },
      {
        check: {
          ask: 'A manager privately holds stereotypes about older workers, but hires fairly because the company audits every hire. Which of Merton’s types is she?',
          replies: [
            'Active bigot',
            'Timid bigot: prejudiced, but does not discriminate',
            'Fair-weather liberal',
            'All-weather liberal',
          ],
          right: 1,
          why: 'She holds the prejudice but the audit keeps her from acting on it. Prejudice without discrimination is Merton’s timid bigot.',
        },
      },
      { say: 'Now the big step. Institutional discrimination: ordinary rules and routines produce unequal results, whether or not anyone intends it.' },
      { say: 'The clearest U.S. case is housing. In the 1930s, federal agencies and banks rated neighborhoods for risk, and rated those with Black residents lowest.' },
      {
        say: 'Those areas were outlined in red on maps, and loans there were hard to get. The practice is called redlining. Follow it forward.',
        board: {
          title: 'Redlining, and what it left behind',
          lines: [
            'Owning a home built family wealth for millions after 1940',
            'Black families were mostly kept out of that path',
            'The Fair Housing Act of 1968 banned the practice',
            'Wealth passes down, so the gap outlasted the law',
          ],
        },
      },
      { say: 'Today the median white family holds several times the wealth of the median Black family. Homes are a large part of that story, but not all of it.' },
      { say: 'In Griggs v. Duke Power (1971), the Supreme Court held that job tests that screen out one race, with no job reason, can be illegal without intent.' },
      {
        check: {
          ask: 'A firm hires receptionists only if they can lift 100 pounds. Far fewer women pass. Lifting has nothing to do with the job. What is this?',
          replies: [
            'A stereotype and nothing else',
            'Not discrimination, because no one intended harm',
            'A neutral-looking rule with unequal effects and no job reason',
            'Merton’s timid bigot',
          ],
          right: 2,
          why: 'The rule looks neutral but screens out one group for no reason tied to the work. Under the Griggs idea, called disparate impact, that can be illegal even with clean intentions.',
        },
      },
      { say: 'How do you measure discrimination when people will not admit it? One answer is an audit study. You send matched applicants and change only one thing.' },
      {
        say: 'You met the best-known one in SOC 101. Here is the arithmetic of it.',
        board: {
          title: 'The résumé experiment (Bertrand and Mullainathan, 2004)',
          lines: [
            'Matched résumés, names assigned at random',
            'Boston and Chicago, real job ads',
            'Callbacks: 9.65% for white-sounding names',
            'Callbacks: 6.45% for Black-sounding names',
          ],
        },
      },
      { say: 'To say how much more: subtract, then divide by the smaller number. If 8 percent are called back against 4, that is 4 ÷ 4, or 100 percent more.' },
      {
        say: 'Last, talking about this well. These topics are hard because they are personal. A few ground rules make them workable.',
        board: {
          title: 'Talking about hard topics',
          lines: [
            'Give a claim, the evidence, and its source',
            'Talk about patterns in groups, not the person beside you',
            'Say what a study cannot show',
            'Disagree about evidence, not about anyone’s worth',
          ],
        },
      },
      {
        lab: {
          title: 'Sort the cases',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has four case cards. For each one, decide what kind of thing it is.',
          steps: [
            {
              do: 'Read case one',
              ask: 'A landlord tells one caller there are no vacancies, then tells a caller with a different accent there is one. What is this?',
              replies: [
                'Prejudice only',
                'Individual discrimination: unequal treatment by a person',
                'Structural discrimination',
              ],
              right: 1,
              why: 'It is an action, one person treating two callers differently. Structure would be a pattern built into rules that works with no one choosing it each time.',
            },
            {
              do: 'Read case two',
              ask: 'A teacher believes girls are weaker at math but grades every student by the same answer key. In Merton’s terms?',
              replies: [
                'Prejudiced, but not discriminating',
                'An active bigot',
                'An all-weather liberal',
              ],
              right: 0,
              why: 'The belief is prejudice. The answer key keeps it from becoming action. A fair process can limit what a belief does.',
            },
            {
              do: 'Read case three',
              ask: 'Schools in a state are funded mostly by local property taxes, so poor districts have less per student. Best description?',
              replies: [
                'A routine rule that produces unequal results: structural',
                'Individual prejudice by the school board',
                'Not a social pattern at all',
              ],
              right: 0,
              why: 'No one has to hold a prejudice for the rule to work this way. Neighborhoods shaped by earlier housing policy feed into school funding. That is how structures link up.',
            },
            {
              do: 'Read case four',
              ask: 'Why do researchers send matched résumés with different names, instead of just asking employers about bias?',
              replies: [
                'Because employers may not admit, or even notice, their own bias',
                'Because it costs less than a survey',
                'Because a name can never matter',
              ],
              right: 0,
              why: 'People rarely report discrimination about themselves. An audit design measures what they do, holding everything else equal.',
            },
          ],
          record: 'In your own words: how can a rule discriminate when no person involved holds a prejudice?',
          after: 'Intent and impact are two different questions. The law and the research ask about both.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between prejudice and discrimination, and give one example of structural discrimination.',
          look: ['attitude', 'action', 'rules', 'unequal', 'institution'],
          model: 'Prejudice is an attitude, a prejudgment about a group. Discrimination is an action, treating people unequally because of their group. Structural discrimination is when rules and routines of institutions produce unequal results even with no one intending it, as redlining did for housing and wealth.',
        },
      },
      { pause: PAUSE },
      {
        solve: {
          title: 'How much more?',
          prompt: 'In the 2004 résumé experiment, 9.65% of résumés with white-sounding names got a callback, against 6.45% for Black-sounding names. About what percent more callbacks did the first group get? Round to a whole number.',
          answer: 50,
          tolerance: 1,
          unit: 'percent more',
          hints: [
            'Subtract the smaller from the larger: 9.65 − 6.45 = 3.20.',
            'Divide that difference by the smaller number, 6.45, then multiply by 100. 3.20 ÷ 6.45 is about 0.50.',
          ],
          solution: 'Difference: 9.65 − 6.45 = 3.20. Divide by the smaller rate: 3.20 ÷ 6.45 ≈ 0.496. That is about 50 percent more callbacks.',
          after: 'Half again as many callbacks from résumés matched in quality, with only the name different. That is the result that made the study famous.',
        },
      },
      { say: 'Next time we turn to gender, and to what happens to it at work and at home.' },
    ],
    recap: [
      'A stereotype is a belief, prejudice an attitude, discrimination an action. Merton showed they can come apart.',
      'Structural discrimination is built into ordinary rules and institutions, and can work with no one intending it.',
      'Redlining shaped who built wealth through homes, and the gap outlasted the law. Disparate impact asks about a rule’s effects.',
      'Audit studies change one thing, like a name, to measure what people do. Discuss with claim, evidence and source.',
    ],
    words: [
      { term: 'prejudice', means: 'a prejudgment about a group, usually negative, held without good evidence' },
      { term: 'stereotype', means: 'an oversimplified belief about everyone in a group' },
      { term: 'discrimination', means: 'treating people unequally because of the group they belong to' },
      { term: 'structural discrimination', means: 'unequal results built into the rules and routines of institutions' },
      { term: 'redlining', means: 'refusing loans or services to whole neighborhoods, outlined on maps' },
      { term: 'disparate impact', means: 'a neutral-looking rule that harms one group and has no job reason' },
      { term: 'audit study', means: 'a test that sends matched applicants and changes one detail' },
    ],
    homework: {
      deed: 'Explain a gap with a claim, evidence and source, to a real person',
      how: 'Choose one gap you have heard about, such as home ownership or school funding. Find one number from a trustworthy source. Then tell a friend or relative the claim, the evidence and the source in under two minutes. Write down one question they asked.',
      link: 'https://www.census.gov/topics/housing.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'soc202-3',
    title: 'Gender, work and family',
    minutes: 13,
    goals: [
      'Separate sex, gender and gender identity',
      'Compute and read a pay ratio, and name what explains pay gaps',
      'Describe occupational segregation, the motherhood penalty and the second shift',
    ],
    steps: [
      {
        say: 'Today we take gender into the places where most adults spend their days: work and home. First, vocabulary.',
        board: {
          title: 'Lesson 3: Gender, Work and Family',
          lines: [
            'Sex, gender, gender identity',
            'The pay ratio, and what explains it',
            'Jobs, caregiving and the second shift',
          ],
        },
      },
      {
        say: 'Sociologists keep the words apart because they name different things.',
        board: {
          title: 'Three words',
          lines: [
            'Sex: biological categories, based on bodies',
            'Gender: the social meanings and roles attached to them',
            'Gender identity: how you see yourself, man, woman or neither',
          ],
        },
      },
      { say: 'Gender is learned early: clothes, toys, chores, praise. By school age most children know what is expected of boys and of girls.' },
      { say: 'In 1987 Candace West and Don Zimmerman called it “doing gender.” We act it out in daily interactions, and others hold us accountable for it.' },
      { say: 'At work, the first pattern is occupational segregation: many jobs are mostly one gender. Most nurses are women. Most electricians are men.' },
      { say: 'Census studies also find that when a job becomes more female, its pay tends to fall afterward. That suggests more than individual choice.' },
      {
        say: 'Now the pay gap. It is a ratio. Learn to compute it, because it gets misreported all the time.',
        board: {
          title: 'The pay ratio, worked',
          lines: [
            'Ratio = women’s median ÷ men’s median',
            '$900 ÷ $1,200 = 0.75, so women earn 75 cents per dollar',
            'The gap is 100% − 75% = 25%',
            'Ratio and gap are different numbers. Say which one.',
          ],
        },
      },
      { say: 'In recent years, women working full time in the U.S. have earned roughly 82 to 85 cents for each dollar men earn, depending on the measure.' },
      {
        check: {
          ask: 'A report says women’s median pay is 84% of men’s. Which sentence says the same thing?',
          replies: [
            'Women earn 84% more than men',
            'Women earn 84 cents for each dollar men earn',
            'The pay gap is 84%',
            'Women lose 84% of what men make',
          ],
          right: 1,
          why: 'The ratio is 0.84, so 84 cents per dollar. The gap is the rest: 16%. Mixing the two up is the most common error in headlines.',
        },
      },
      {
        say: 'Why the gap? Researchers find several parts, not one.',
        board: {
          title: 'What goes into the gap',
          lines: [
            'Different jobs and industries (segregation)',
            'Hours worked and years of experience',
            'Time out of work for caregiving',
            'Unequal treatment, which studies can also measure',
            'Often, a smaller gap remains after adjusting for these',
          ],
        },
      },
      { say: 'One measured piece: in a 2007 experiment led by Shelley Correll, apparent mothers were rated less competent and offered lower pay.' },
      { say: 'Apparent fathers were not penalized. Researchers call that the motherhood penalty.' },
      { say: 'Home is the other half. Arlie Hochschild’s 1989 book named it the second shift: employed women coming home to a second round of unpaid work.' },
      { say: 'Time-use surveys in the U.S. find that women do more housework and childcare on average than men. The gap has narrowed since the 1960s but not closed.' },
      {
        check: {
          ask: 'A man who teaches kindergarten is soon urged to apply for principal. Which term from the research fits best?',
          replies: [
            'Glass ceiling',
            'Second shift',
            'Glass escalator: men in female-dominated jobs often rise faster',
            'Occupational segregation, and nothing more',
          ],
          right: 2,
          why: 'Christine Williams found in 1992 that men in female-dominated jobs often get a lift upward. The glass ceiling is the barrier women meet near the top: about one in ten Fortune 500 CEOs is a woman.',
        },
      },
      {
        lab: {
          title: 'The pay table',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned a table of practice numbers. We will read it the way a careful researcher does.',
          steps: [
            {
              do: 'Read the first row',
              see: 'Practice numbers. Field A: women’s median weekly pay $1,000, men’s $1,250. The table says nothing yet about jobs, hours or age.',
            },
            {
              do: 'Compute the ratio',
              ask: 'What is women’s pay as a share of men’s in Field A?',
              replies: ['70%', '80%', '125%'],
              right: 1,
              why: '$1,000 ÷ $1,250 = 0.80, so 80%. The gap is 20%. The 125% flips it the wrong way: that is men’s pay as a share of women’s.',
            },
            {
              do: 'Read the second table',
              see: 'Practice numbers. Compare women and men in the same job, with the same hours and experience: the ratio rises to 94%.',
            },
            {
              do: 'Interpret it',
              ask: 'What does the jump from 80% to 94% suggest?',
              replies: [
                'Part of the gap comes from jobs and hours, but not all of it',
                'There is no gap',
                'Jobs and hours explain everything',
              ],
              right: 0,
              why: 'Adjusting shrinks the gap, so part of it is jobs and hours. Six points remain. Researchers keep asking what explains that rest, and what shaped the jobs and hours.',
            },
            {
              do: 'Pick the strongest test',
              ask: 'Which finding best tests unequal treatment, not just differences in choices?',
              replies: [
                'Matched résumés that differ only in signaling parenthood get different offers',
                'Women and men pick different majors',
                'Women work fewer paid hours on average',
              ],
              right: 0,
              why: 'Same qualifications, different treatment: that isolates treatment. The others are patterns. Sociologists ask what shapes majors and hours too.',
            },
          ],
          record: 'In your own words: why do sociologists ask what shapes “choices” instead of just accepting them?',
          after: 'Choices are made inside a world of norms, costs and options. That world is exactly what we study.',
        },
      },
      { note: { prompt: 'Think of a job someone in your family or neighborhood does. Is it mostly men or women? Why do you think it ended up that way?', example: 'My aunt is a dental hygienist. Almost all hygienists are women. It was marketed as a women’s job.' } },
      { pause: PAUSE },
      {
        solve: {
          title: 'Read the ratio',
          prompt: 'In a practice table, women’s median weekly pay in a field is $1,020 and men’s is $1,200. Women’s pay is what percent of men’s?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Women’s median goes on top, men’s on the bottom: $1,020 ÷ $1,200.',
            '1,020 ÷ 1,200 = 0.85. Multiply by 100 to get a percent.',
          ],
          solution: 'Ratio = women’s median ÷ men’s median = 1,020 ÷ 1,200 = 0.85, or 85%. That is 85 cents per dollar. The gap is 100% − 85% = 15%.',
          after: 'Now you can catch the headline that says “gap of 85%.” Ratio and gap are different numbers.',
        },
      },
      { say: 'Last lesson turns to a group that is changing the country’s makeup: immigrants.' },
    ],
    recap: [
      'Sex names bodies, gender the social meanings attached to them, and gender identity a person’s own sense of self.',
      'Pay ratio = women’s median ÷ men’s median. The gap is what is left over. Do not mix them.',
      'The gap has parts: jobs and industries, hours, caregiving breaks and unequal treatment, and some usually remains unexplained.',
      'Mothers face a measured penalty at hiring, and women still do more unpaid work at home on average, the second shift.',
    ],
    words: [
      { term: 'gender', means: 'the social meanings, roles and expectations attached to being a man or a woman' },
      { term: 'gender identity', means: 'a person’s own sense of being a man, a woman, both or neither' },
      { term: 'occupational segregation', means: 'the clustering of men and women in different kinds of jobs' },
      { term: 'pay ratio', means: 'one group’s median pay divided by another’s' },
      { term: 'motherhood penalty', means: 'the lower pay and ratings mothers receive, compared with others' },
      { term: 'second shift', means: 'the unpaid housework and childcare done after paid work' },
      { term: 'glass escalator', means: 'the faster rise men often get in female-dominated jobs' },
    ],
    homework: {
      deed: 'Compute the pay ratio for one real occupation from the BLS',
      how: 'On the Bureau of Labor Statistics page for median weekly earnings by sex and occupation, pick one job. Divide women’s median by men’s. Write the ratio, the gap and one reason the gap might exist.',
      link: 'https://www.bls.gov/cps/earnings.htm',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'soc202-4',
    title: 'Immigration and a changing society',
    minutes: 14,
    goals: [
      'Say who counts as foreign-born and tell the main legal statuses apart',
      'Describe the waves of U.S. immigration and the main theories of assimilation',
      'Report what the research says about immigrants, crime and wages, with its limits',
    ],
    steps: [
      {
        say: 'Our last topic is one of the most argued about, so evidence matters most here. Who immigrants are, how they fit in, and what we know.',
        board: {
          title: 'Lesson 4: Immigration and a Changing Society',
          lines: [
            'Who counts, and the waves',
            'Assimilation: three views',
            'What the research says, and its limits',
          ],
        },
      },
      {
        say: 'Foreign-born means born outside the United States. That group is not one status. Five kinds matter.',
        board: {
          title: 'The foreign-born',
          lines: [
            'Naturalized citizens',
            'Permanent residents (green card holders)',
            'Refugees and people granted asylum',
            'Temporary visa holders (students, workers)',
            'Unauthorized residents',
          ],
        },
      },
      { say: 'A refugee is approved for protection before coming to the U.S. An asylum seeker asks after reaching the border or being inside the country.' },
      { say: 'Roughly one in seven U.S. residents was born abroad. That is near the peak of almost 15 percent in 1890. The low was under 5 percent around 1970.' },
      {
        say: 'Who came has changed over time.',
        board: {
          title: 'The waves',
          lines: [
            '1820s–1880s: mostly Ireland and Germany',
            '1880–1920: Italy, Poland, Eastern Europe, many Jews',
            '1882: Chinese Exclusion Act; 1924: national-origins quotas',
            '1965: quotas ended; family ties and skills count',
            'After 1965: more from Latin America and Asia',
          ],
        },
      },
      { say: 'The 1965 Immigration and Nationality Act ended quotas that had favored northern Europe. Who came changed a great deal in the decades after.' },
      { say: 'Assimilation is the old question: do newcomers become like everyone else? The classic answer: yes, over generations, in language, jobs and homes.' },
      { say: 'A familiar pattern: the first generation speaks the home language, the second is bilingual, and the third mostly speaks English only.' },
      {
        say: 'Newer research found that one road does not fit everyone.',
        board: {
          title: 'Three views of fitting in',
          lines: [
            'Classic assimilation: converge with the mainstream over time',
            'Segmented: the path depends on where you land',
            'Portes and Zhou: school, neighborhood, community, money',
            'Pluralism: keep distinct cultures, and society changes too',
          ],
        },
      },
      {
        check: {
          ask: 'Maria was born in Texas to parents who arrived from Guatemala. What generation do sociologists usually call her?',
          replies: [
            'First generation',
            'Second generation: U.S.-born with a foreign-born parent',
            'Third generation',
            'She is not in a generation',
          ],
          right: 1,
          why: 'Sociologists usually count the foreign-born as first generation. Their U.S.-born children are second. Everyday speech sometimes uses the words differently, so check which meaning a source uses.',
        },
      },
      { say: 'Now evidence on two common claims. Crime first: a 2015 National Academies report found immigrants less likely to commit crimes than the U.S.-born.' },
      { say: 'Chicago studies led by Robert Sampson found the same: lower violence among immigrants than among the U.S.-born in similar neighborhoods.' },
      { say: 'Second, the economy. A 2016 National Academies review found immigration helps long-run growth, with a small average effect on U.S.-born wages.' },
      {
        say: 'It found the clearest wage losses among earlier immigrants and U.S.-born workers without a high school diploma. Averages hide who bears a cost.',
        board: {
          title: 'What research can and cannot tell you',
          lines: [
            'Averages hide differences by place, job and year',
            'A study measures a pattern, not any one person',
            'Costs and benefits land on different groups',
            'Evidence cannot settle what we should value',
          ],
        },
      },
      {
        check: {
          ask: 'A review finds immigration’s average effect on U.S.-born workers’ wages is small. Which conclusion is fair?',
          replies: [
            'No worker is ever hurt',
            'Wages rose for everyone',
            'The average can still hide a real cost to some groups',
            'Immigration has no effect on the economy',
          ],
          right: 2,
          why: 'An average mixes winners, losers and no change. Small on average is compatible with a real cost for particular groups, which is what the review found.',
        },
      },
      {
        lab: {
          title: 'Read the wall',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned numbers, a family card and a headline. Read each one the way a researcher would.',
          steps: [
            {
              do: 'Read the town card',
              see: 'Practice numbers. A town has 20,000 residents. The wall says 3,000 of them were born abroad.',
            },
            {
              do: 'Find the share',
              ask: 'What percent of the town is foreign-born?',
              replies: ['3%', '15%', '30%'],
              right: 1,
              why: '3,000 ÷ 20,000 = 0.15, or 15%. It is the part divided by the whole. The 30% flips it the wrong way.',
            },
            {
              do: 'Read the family card',
              ask: 'Mina was born in Seoul and came to the U.S. at age 6. What generation is she usually called?',
              replies: ['Second generation', 'First generation (some say 1.5)', 'Third generation'],
              right: 1,
              why: 'She was born abroad, so she is foreign-born, the first generation. Some researchers write 1.5 for children who arrive young, but she is still counted as foreign-born.',
            },
            {
              do: 'Test segmented assimilation',
              ask: 'Two children arrive the same year and end up in different places. Which fits segmented assimilation?',
              replies: [
                'The setting they land in differs: school, neighborhood, resources',
                'Their genes differ',
                'Assimilation always moves upward',
              ],
              right: 0,
              why: 'Portes and Zhou argued that where newcomers land, and what support is around them, shapes their path. Sameness of arrival does not mean sameness of outcome.',
            },
            {
              do: 'Read the headline',
              ask: 'A friend says, “Immigrants increase crime.” What is the best next move?',
              replies: [
                'Ask which study, what it measured and where, then compare crime rates per person',
                'Agree, since it sounds right',
                'Reply that every study shows the opposite',
              ],
              right: 0,
              why: 'Claim, evidence and source, from last time. Then compare rates, not counts, since more people means more of everything. The best studies say the opposite of the friend’s claim, with limits.',
            },
          ],
          record: 'In your own words: what would you want to know before believing a headline about immigrants?',
          after: 'That habit works on any topic: who, how measured, where, compared with what.',
        },
      },
      { note: { prompt: 'Trace your own family: when did they arrive here, or when did they live here before that? Which generation are you, by today’s definition?', example: 'My mom was born in Ohio, her parents in Poland. I am third generation.' } },
      { pause: PAUSE },
      {
        solve: {
          title: 'The foreign-born share',
          prompt: 'A county has 40,000 residents. The Census reports that 9,200 of them were born abroad. What percent of the county is foreign-born?',
          answer: 23,
          unit: 'percent',
          hints: [
            'Share = part ÷ whole. The part is 9,200, the whole is 40,000.',
            '9,200 ÷ 40,000 = 0.23. Multiply by 100.',
          ],
          solution: 'Share = 9,200 ÷ 40,000 = 0.23, or 23%. Compare that with the national figure of about one in seven, 14 percent.',
          after: 'Always divide by the right whole. A count tells you how many; a share tells you how common.',
        },
      },
      {
        code: {
          title: 'A fair summary',
          kind: 'write',
          prompt: 'In 4 to 7 sentences, summarize what research says about immigrants and either crime or wages. Name the source and give one limit.',
          starter: 'Immigrants are good for the country.',
          tests: [
            { name: 'Names a source or researchers', uses: 'national academies|sampson|researchers|study|studies|report|review', flags: 'i' },
            { name: 'Says what was found (crime, wages or growth)', uses: 'crime|violence|wage|growth|economy', flags: 'i' },
            { name: 'Gives a limit (average, varies, depends, cannot)', uses: 'average|vary|varies|depend|cannot|can’t|not all|limit|some groups|earlier immigrants', flags: 'i' },
            { name: 'Does not claim proof', lacks: 'proves|prove that|everyone knows|always|never', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '40 to 140 words', words: [40, 140] },
          ],
          hints: [
            'Start with the source: the National Academies, or Robert Sampson’s Chicago research. Say what it found about crime or wages.',
            'Then add a limit: averages hide differences, or the wage cost falls on earlier immigrants and U.S.-born workers without a high school diploma.',
          ],
          solution: 'The National Academies’ 2015 report found that immigrants are less likely to commit crimes than people born in the United States. Robert Sampson’s studies in Chicago found lower violence among immigrants than among the U.S.-born in similar neighborhoods. These are patterns for groups, not statements about any one person. They also say nothing about whether the country should admit more or fewer people, which depends on values as well as evidence.',
          review: 'A good answer names a source, states a finding in the source’s own measured terms, and says what the finding cannot show, without claiming proof or settling the policy argument.',
          after: 'That is the voice to aim for in any hard debate: what was found, by whom, and how far it goes.',
        },
      },
      { say: 'That is the class. Look at your own street again. Who lives on it, and where did their families come from?' },
    ],
    recap: [
      'Foreign-born means born abroad: citizens, residents, refugees, temporary visa holders and unauthorized residents. About one in seven U.S. residents.',
      'Waves changed who came: northwest Europe, then southern and eastern Europe, then, after 1965, mostly Latin America and Asia.',
      'Classic assimilation expects convergence; segmented assimilation says the setting matters; pluralism says cultures stay and society changes.',
      'Research finds immigrants less likely to commit crime, and a small average wage effect that falls on some groups. Evidence cannot settle values.',
    ],
    words: [
      { term: 'foreign-born', means: 'a person born outside the United States, whatever their status' },
      { term: 'refugee', means: 'a person approved for protection before arriving in the country' },
      { term: 'asylum', means: 'protection requested after arriving at the border or inside the country' },
      { term: 'assimilation', means: 'the process by which newcomers come to resemble the mainstream' },
      { term: 'segmented assimilation', means: 'the view that newcomers’ paths depend on where they land' },
      { term: 'pluralism', means: 'keeping distinct cultures within one society' },
      { term: 'first generation', means: 'people born abroad who moved to the country' },
      { term: 'second generation', means: 'U.S.-born people with at least one foreign-born parent' },
    ],
    homework: {
      deed: 'Interview someone about moving to a new place and write it up',
      how: 'Talk with a relative, neighbor or classmate who moved from another country or another part of the country. Ask: what was hardest, what helped, what changed about who you are. Write one page. Ask first and change names if they prefer.',
      link: 'https://www.census.gov/topics/population/foreign-born.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'soc202-5',
    title: 'Practice: reading the numbers on gaps',
    minutes: 12,
    goals: [
      'Compute a ratio, a gap and a “percent more” from two medians, and keep them apart',
      'Tell a percentage-point change from a percent change',
      'Say when a median tells the story better than a mean',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the ideas. Now you practice on numbers like the ones in real reports.',
        board: {
          title: 'Lesson 5: Reading the Numbers on Gaps',
          lines: [
            'Ratio, gap, and “percent more”',
            'Percentage points versus percent',
            'Median versus mean',
          ],
        },
      },
      { say: 'Most mistakes with gap data are small slips in arithmetic or wording. A headline can be wrong with every number correct.' },
      {
        say: 'Start with the pay ratio you met in lesson three. Here is one more worked case, with practice numbers.',
        board: {
          title: 'One case, three correct sentences',
          lines: [
            'Women’s median weekly pay: $1,040. Men’s: $1,300',
            'Ratio: 1,040 ÷ 1,300 = 0.80',
            'Gap: women earn 20% less than men',
            'Men earn 1,300 ÷ 1,040 = 1.25: 25% more',
          ],
        },
      },
      { say: 'Notice the twist. Women earn 20 percent less, yet men earn 25 percent more. Both are true because the starting point changes.' },
      { say: 'The rule: the group you divide by is the base. “Less than men” uses men as the base. “More than women” uses women.' },
      {
        check: {
          ask: 'A report says the ratio of women’s to men’s median pay is 0.90. Which sentence is correct?',
          replies: [
            'Women earn 10% less than men',
            'Men earn 10% more than women',
            'Women earn 90% less than men',
            'Women earn 9% less than men',
          ],
          right: 0,
          why: 'A ratio of 0.90 means women earn 90 cents per dollar, so 10 percent less than men, with men as the base. Men earn about 11 percent more, because the base is smaller.',
        },
      },
      {
        solve: {
          title: 'Percent more',
          prompt: 'Practice numbers: women’s median weekly pay is $950 and men’s is $1,250. About what percent more do men earn than women? Give one decimal place.',
          answer: 31.6,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'Women are the base here, because the question says “more than women.”',
            'Divide men’s pay by women’s pay, then subtract 1.',
          ],
          solution: '1,250 ÷ 950 = 1.3158. Subtract 1 and you get 0.3158, about 31.6 percent more. (The ratio of women to men is 950 ÷ 1,250 = 0.76, a 24 percent gap.)',
          after: 'Good. Say the base out loud every time and this slip goes away.',
        },
      },
      {
        say: 'Second trap: percentage points. When a rate is already a percent, a change in it can be said two ways.',
        board: {
          title: 'Points versus percent',
          lines: [
            'A rate falls from 8% to 6%',
            'Percentage points: 8 − 6 = 2 points',
            'Percent change: 2 ÷ 8 = 25% lower',
            'Name the unit, or readers hear the wrong size',
          ],
        },
      },
      { say: 'A quick test of your own sentence: swap the two groups and see if the sentence still makes sense. If it breaks, you have picked the wrong base.' },
      { say: 'Reporters say “fell 25 percent” when they mean two points, and readers imagine a collapse. Using “points” for the difference of two rates avoids it.' },
      {
        check: {
          ask: 'A poverty rate fell from 20 percent to 15 percent. Which sentence is accurate and clear?',
          replies: [
            'It fell by 5 percent',
            'It fell by 5 percentage points, which is 25 percent lower',
            'It fell by 25 percentage points',
            'It fell by 15 percent',
          ],
          right: 1,
          why: 'The difference is 5 points. Relative to the starting 20 percent, that is a quarter lower. “5 percent” alone is ambiguous, so say points.',
        },
      },
      {
        solve: {
          title: 'How big was the drop?',
          prompt: 'A city’s unemployment rate for one group was 8 percent last year and is 6 percent this year. By what percent did the rate fall?',
          answer: 25,
          unit: 'percent',
          hints: [
            'First find the change in points: 8 − 6.',
            'Divide that change by last year’s rate, 8, and turn it into a percent.',
          ],
          solution: 'The change is 2 points. 2 ÷ 8 = 0.25, so the rate fell 25 percent. In points it fell 2.',
        },
      },
      { say: 'Third trap: mean versus median. The mean adds everything up and divides. The median is the middle value. Income is lopsided, so they differ.' },
      {
        say: 'Five household incomes, in thousands: 30, 32, 35, 38 and 300. Work out both.',
        board: {
          title: 'One big number drags the mean',
          lines: [
            'Mean: (30+32+35+38+300) ÷ 5 = 87',
            'Median: the middle of 30, 32, 35, 38, 300 is 35',
            'Four of five households earn under 40',
            'Reports on income usually use the median',
          ],
        },
      },
      {
        check: {
          ask: 'A neighborhood’s mean household income is far above its median. What does that most likely mean?',
          replies: [
            'Most households earn more than the mean',
            'A few very high incomes pull the mean up',
            'The data is certainly wrong',
            'The median must be zero',
          ],
          right: 1,
          why: 'When a few very high values pull the mean up, the median sits lower and shows the typical household better. That is why income is usually reported as a median.',
        },
      },
      { say: 'Before you trust any figure, ask five things: which group, which measure, mean or median, what year, and who counted.' },
      { note: { prompt: 'Find one real headline with a number about a gap. Rewrite it in one sentence that names the base, the unit and the year.', example: 'Women who worked full time year-round earned about 82 percent of what men did in the year studied, so about 18 percent less, with men as the base.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we practice reading the studies behind those numbers, because a number is only as good as the way it was gathered.' },
    ],
    recap: [
      'Name the base. “Less than men” and “more than women” are different percentages from the same two medians.',
      'Say “percentage points” for the difference between two rates, and “percent” for the relative change.',
      'A few very high incomes pull the mean up, so income gaps are usually reported as medians.',
      'Check the five questions: group, measure, mean or median, year, who counted.',
    ],
    words: [
      { term: 'ratio', means: 'one number divided by another, such as women’s median ÷ men’s median' },
      { term: 'base', means: 'the group a percentage is measured against' },
      { term: 'percentage point', means: 'the unit for the difference between two percentages' },
      { term: 'median', means: 'the middle value when numbers are put in order' },
      { term: 'mean', means: 'the average: the total divided by how many there are' },
    ],
    homework: {
      deed: 'Check two real gap statistics for base, unit and year, and rewrite them clearly',
      how: '1) Find two news or report sentences about a gap in pay or income by race or gender. 2) For each, write down the numbers, the base, the unit (points or percent), the year and whether it says mean or median. 3) Redo the arithmetic yourself. 4) Rewrite each sentence so nobody could misread it. Keep the page.',
      link: 'https://www.bls.gov/cps/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'soc202-6',
    title: 'Practice: reading a survey or a study',
    minutes: 13,
    goals: [
      'Estimate a survey’s margin of error and read a result against it',
      'Spot the common limits of a study: small subgroups, wording and who answered',
      'Say what an audit study can show that a survey cannot',
    ],
    steps: [
      {
        say: 'Last time you practiced the numbers. Today you practice judging where numbers come from. Priyanka will help at the survey wall.',
        board: {
          title: 'Lesson 6: Reading a Survey or a Study',
          lines: [
            'Sample size and margin of error',
            'Small groups, wording, who answered',
            'Association, cause and audit studies',
          ],
        },
      },
      { say: 'A survey asks some people and speaks for many. If it picks at random, the answer is close to the truth, but only close.' },
      {
        say: 'How close? The margin of error tells you. For a yes-or-no question at 95 percent confidence there is a handy formula.',
        board: {
          title: 'Margin of error, worked',
          lines: [
            'About 1.96 × √(0.5 × 0.5 ÷ n)',
            'n = 1,000: 1.96 × 0.0158 = 0.031, about ±3 points',
            'n = 400: about ±5 points',
            'To halve the margin you need four times the people',
          ],
        },
      },
      { say: 'The margin fits the whole sample. A subgroup is smaller, so its margin is bigger. A poll of a thousand may have only 60 people in one group.' },
      { say: 'That is why careful reports often say a subgroup’s number is too uncertain to publish. Treat a result from a few dozen people as a hint.' },
      {
        check: {
          ask: 'A poll of 1,000 people finds 52 percent favor a policy, with a margin of error of ±3 points. What can you fairly say?',
          replies: [
            'A clear majority favors it',
            'Support is probably between about 49 and 55 percent, so a majority is not certain',
            'Exactly 52 percent of all adults favor it',
            'Nobody opposes it',
          ],
          right: 1,
          why: 'The true value is likely within three points of 52, so from about 49 to 55. That range includes less than half, so “a majority” is not safely established.',
        },
      },
      {
        solve: {
          title: 'Find the margin',
          prompt: 'A survey of 400 randomly chosen residents asks a yes-or-no question. Using 1.96 × √(0.25 ÷ n), what is the margin of error in percentage points? One decimal.',
          answer: 4.9,
          tolerance: 0.1,
          unit: 'points',
          hints: [
            'Work out 0.25 ÷ 400 first. Then take its square root.',
            '√0.000625 = 0.025. Multiply by 1.96 and by 100 to get points.',
          ],
          solution: '0.25 ÷ 400 = 0.000625. Its square root is 0.025. 1.96 × 0.025 = 0.049, about 4.9 percentage points.',
          after: 'And with 1,600 people it would be half that. Size buys precision slowly.',
        },
      },
      {
        say: 'The margin covers sampling luck only. It does not cover a badly worded question, people who never answer, or people who say what sounds good.',
        board: {
          title: 'What the margin of error leaves out',
          lines: [
            'Leading or confusing wording',
            'Who could not be reached, or would not reply',
            'Answers shaded toward what sounds acceptable',
            'A sample that was not random to begin with',
          ],
        },
      },
      { say: 'Now cause. A survey can show that two things go together. It struggles to show that one caused the other, since other differences come along.' },
      { say: 'An audit study handles that. Researchers send matched applications to real employers and change one thing, say the name, assigned at random.' },
      { say: 'Because only the name differs, a difference in callbacks is hard to explain any other way. That is a strong design for studying discrimination.' },
      {
        check: {
          ask: 'Why can an audit study say more about cause than a survey of workers’ pay?',
          replies: [
            'It asks many more people',
            'It randomly changes one detail, such as the name, so little else differs',
            'It uses a bigger margin of error',
            'It only measures what people say they feel',
          ],
          right: 1,
          why: 'Random assignment of the one detail makes the groups alike in everything else, so a gap in callbacks points to that detail. A survey compares people who differ in many ways.',
        },
      },
      {
        say: 'So match the tool to the question. Each has strengths, and a careful reader knows which one she is looking at.',
        board: {
          title: 'Survey versus audit study',
          lines: [
            'Survey: asks many people, finds links',
            'Audit: changes one detail at random',
            'Surveys reach more topics',
            'Audits can point to cause, in one setting',
          ],
        },
      },
      { say: 'But even a good audit study has limits. It measured callbacks, not final hires, in certain cities, for certain jobs, in a certain year.' },
      {
        lab: {
          title: 'Judge the poll cards',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned three poll results. Judge each as a careful reader would.',
          steps: [
            {
              do: 'Read the first card',
              see: 'A poll of 1,000 adults finds 46 percent in favor of a local measure, 41 percent against, and the rest unsure. Margin of error: ±3 points.',
            },
            {
              do: 'Compare the two sides',
              ask: 'Is it safe to say more people favor the measure than oppose it?',
              replies: [
                'Yes, 46 is more than 41',
                'Not clearly: with ±3 on each, the gap of 5 points is within the combined uncertainty',
                'No, because 13 percent are unsure',
              ],
              right: 1,
              why: 'Each number could be off by about three points, and the difference between two numbers can be off by more than either. A five-point lead is not a safe call.',
            },
            {
              do: 'Read the second card',
              see: 'The second card reports that among the 48 Asian American respondents, 70 percent agree. The note says the margin there is about ±14 points.',
            },
            {
              do: 'Judge the subgroup',
              ask: 'How should you treat that 70 percent?',
              replies: [
                'As a precise figure for all Asian Americans',
                'As rough: 48 people is a small sample, so the range is wide',
                'As proof the poll was rigged',
              ],
              right: 1,
              why: 'A subgroup of 48 gives a wide margin, here about 14 points. The result may be a useful clue, not a firm number.',
            },
            {
              do: 'Read the third card',
              ask: 'The third poll asks, “Do you agree that this wasteful program should end?” What is the problem?',
              replies: [
                'The sample was too large',
                'The wording pushes people toward one answer',
                'It used percentages',
              ],
              right: 1,
              why: 'The word “wasteful” leads the answer. Fair questions use neutral wording and offer balanced choices.',
            },
          ],
          record: 'In your own words: list the three questions you will ask of any poll before you quote it.',
          after: 'Sample, subgroup and wording. Ask those three of any poll and you will catch most of what goes wrong.',
        },
      },
      { note: { prompt: 'Write the three questions you will ask of any survey before you share its result with someone.', example: 'How many people were asked and how? What is the margin for the group I care about? How was the question worded?' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we open up one gap and ask what explains it. A raw number is only the start of the story.' },
    ],
    recap: [
      'A random sample of 1,000 gives about ±3 points. A smaller subgroup has a wider margin.',
      'The margin of error covers sampling luck, not bad wording, missing respondents or shaded answers.',
      'A lead smaller than the margins is not a safe call.',
      'Audit studies change one detail at random, so they say more about cause, but they have limits too.',
    ],
    words: [
      { term: 'margin of error', means: 'how far a survey result might be from the truth because of sampling' },
      { term: 'sample', means: 'the people actually asked, standing in for a larger group' },
      { term: 'subgroup', means: 'a smaller group within a sample, with a wider margin of error' },
      { term: 'random assignment', means: 'using chance to decide who or what gets which condition' },
      { term: 'leading question', means: 'a question worded to push people toward one answer' },
    ],
    homework: {
      deed: 'Pick one public poll and grade its sample, margin, subgroups and wording',
      how: '1) Find a recent poll on a social question from a major source (a news poll or the Pew Research Center). 2) Find the sample size, the dates, the method and the margin of error. 3) Write the exact wording of one question. 4) Pick one subgroup result and estimate its margin using 1.96 × √(0.25 ÷ n). 5) Write five sentences: what you can safely say, and what you cannot.',
      link: 'https://www.pewresearch.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'soc202-7',
    title: 'Practice: raw, adjusted and unexplained gaps',
    minutes: 13,
    goals: [
      'Separate a raw gap from an adjusted gap and say what each answers',
      'Show with numbers how job mix can create a gap that exists with equal pay inside each job',
      'Describe what an unexplained remainder does and does not prove',
    ],
    steps: [
      {
        say: 'Last time we judged where numbers come from. Today we take one gap apart. This is the kind of analysis a pay audit or a research paper does.',
        board: {
          title: 'Lesson 7: Raw, Adjusted and Unexplained Gaps',
          lines: [
            'Raw gap: everyone against everyone',
            'Adjusted gap: similar people against similar people',
            'The remainder and what it means',
          ],
        },
      },
      {
        say: 'A raw gap compares two whole groups. An adjusted gap compares people who match on things like job, hours and experience.',
        board: {
          title: 'Two questions, two numbers',
          lines: [
            'Raw: do the groups end up with different pay?',
            'Adjusted: is pay different for like-for-like work?',
            'Both are real. They answer different questions.',
          ],
        },
      },
      { say: 'People often argue as if one number cancels the other. It does not. A raw gap can be big while an adjusted one is small, and each tells you something.' },
      { say: 'Here is a made-up company where we can see it. Ten women and ten men. Everyone works full time.' },
      {
        say: 'There are two jobs: support, at $50,000, and manager, at $90,000. Pay is identical for the same job, whoever holds it.',
        board: {
          title: 'A practice company (invented numbers)',
          lines: [
            'Support pays $50,000. Manager pays $90,000.',
            'Women: 8 in support, 2 managers',
            'Men: 2 in support, 8 managers',
            'Same job, same pay, for everyone',
          ],
        },
      },
      {
        solve: {
          title: 'Women’s average pay',
          prompt: 'In the practice company, eight women earn $50,000 and two earn $90,000. What is the women’s average pay, in thousands of dollars?',
          answer: 58,
          unit: 'thousand dollars',
          hints: [
            'Add all ten salaries, in thousands: 8 × 50 plus 2 × 90.',
            '400 + 180 = 580 in total. Divide by ten.',
          ],
          solution: '8 × 50 = 400 and 2 × 90 = 180. The total is 580 thousand. Divided by ten women, the average is 58 thousand dollars.',
        },
      },
      { say: 'The same sum for the men: 2 × 50 plus 8 × 90 is 820, so the men’s average is 82 thousand.' },
      {
        solve: {
          title: 'The raw ratio',
          prompt: 'Women average $58,000 and men average $82,000. What is the ratio of women’s to men’s average pay? Two decimals.',
          answer: 0.71,
          tolerance: 0.005,
          hints: [
            'Divide the women’s average by the men’s average.',
            '58 ÷ 82 is a little over 0.7.',
          ],
          solution: '58 ÷ 82 = 0.707, about 0.71. Women earn about 29 percent less on average, though inside each job the pay is exactly equal.',
          after: 'A 29 percent raw gap with an adjusted gap of zero. Now the real question starts.',
        },
      },
      { say: 'So is nothing wrong? Not so fast. The adjusted gap is zero, yet the raw gap exists because of who holds which job. We have to ask why.' },
      {
        check: {
          ask: 'In the practice company pay is equal within each job, yet women earn far less overall. Which question does that leave?',
          replies: [
            'None, since equal pay within jobs settles everything',
            'Why are women concentrated in the lower-paid job?',
            'Why does the company pay support staff anything?',
            'Whether averages can be computed',
          ],
          right: 1,
          why: 'Equal pay within jobs means the gap comes from who is in which job. Sociologists then ask about hiring, promotion, schedules and caregiving, which is the structure we studied.',
        },
      },
      { say: 'Researchers do this with real data. They add controls such as occupation, hours and experience. The gap shrinks, often a lot, but rarely to zero.' },
      { say: 'What is left is the unexplained part: only what the model could not account for. It may hold discrimination, and things nobody measured.' },
      {
        say: 'That makes the remainder a clue, not a verdict. Good analysts say it plainly.',
        board: {
          title: 'How to word the remainder',
          lines: [
            'Not: “the rest is discrimination”',
            'Not: “the rest is nothing”',
            'Say: “this part is not explained by the factors we measured”',
            'Then say what else could be in it',
          ],
        },
      },
      { say: 'Also ask whether a control is part of the story. If women are steered into lower-paid jobs, controlling for occupation hides part of the effect.' },
      {
        check: {
          ask: 'A study controls for occupation and finds a small remaining pay gap. Why should you still ask how people ended up in their occupations?',
          replies: [
            'Occupation is never related to pay',
            'Controlling for a step on the path can hide part of the unequal result',
            'Controls make the gap bigger',
            'Occupation cannot be measured',
          ],
          right: 1,
          why: 'If unequal treatment shapes who gets which job, then matching on job removes some of what you wanted to see. Which controls to use depends on the question.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how can a raw pay gap be large when pay is equal within every job? What would you want to find out next?',
          look: ['job', 'raw', 'adjusted', 'concentrated', 'why', 'promotion'],
          model: 'The raw gap compares everyone, so it reflects which jobs people hold. If women are mostly in lower-paid jobs and men in higher-paid ones, the groups average differently even with equal pay inside each job. Next I would ask why people ended up in those jobs: hiring, promotion, schedules and caregiving.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next time we practice the last skill of this unit: writing a fair claim from evidence, so your words are as careful as your numbers.' },
    ],
    recap: [
      'A raw gap compares whole groups. An adjusted gap compares like with like. They answer different questions.',
      'A raw gap can be large with equal pay inside every job, if the groups sit in different jobs.',
      'The unexplained remainder is what the measured factors miss. It is a clue, not proof of discrimination or of fairness.',
      'Ask whether a control, like occupation, is itself shaped by unequal treatment.',
    ],
    words: [
      { term: 'raw gap', means: 'the difference between two whole groups, before any adjustment' },
      { term: 'adjusted gap', means: 'the difference left after comparing people alike in measured ways' },
      { term: 'control', means: 'a factor held equal in an analysis, such as hours or occupation' },
      { term: 'unexplained gap', means: 'the part of a difference the measured factors do not account for' },
      { term: 'composition', means: 'who is in which category, such as which jobs each group holds' },
    ],
    homework: {
      deed: 'Build a small practice table showing a raw gap that equal pay cannot erase',
      how: '1) In a spreadsheet or on paper, invent a team of 20 with two jobs and two pay levels. 2) Give each job one pay level for everyone. 3) Place the groups so that one group mostly holds the lower-paid job. 4) Compute each group’s average pay, the raw ratio and the pay ratio within each job. 5) Write three sentences on what the table shows and what you would ask next.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'soc202-8',
    title: 'Practice: making a fair claim from evidence',
    minutes: 13,
    goals: [
      'Write a claim with its evidence and its limit',
      'Fix an overclaim by naming the group, the measure and the source',
      'Answer a disagreement by asking about evidence rather than attacking a person',
    ],
    steps: [
      {
        say: 'This is the last lesson of the practice unit, and the most useful in daily life. You know the numbers. Now you say what they mean, fairly.',
        board: {
          title: 'Lesson 8: Making a Fair Claim from Evidence',
          lines: [
            'Claim, evidence, limit',
            'Fixing an overclaim',
            'Disagreeing about evidence, not about worth',
          ],
        },
      },
      { say: 'A fair claim on a hard topic has three parts. It says one thing, it points to evidence, and it says where the evidence stops.' },
      {
        say: 'We will call it claim, evidence, limit. Learn the pattern and you can use it in a paper, a meeting or a family argument.',
        board: {
          title: 'Claim, evidence, limit',
          lines: [
            'Claim: one specific statement',
            'Evidence: the number or study, with its source',
            'Limit: what this does not show',
            'Example: see the next board',
          ],
        },
      },
      {
        say: 'Here is one built from lesson four. Read it, then we take it apart.',
        board: {
          title: 'A fair claim, built in three parts',
          lines: [
            'Claim: Immigrants commit crimes less often than the U.S.-born.',
            'Evidence: a 2015 National Academies report found this.',
            'Limit: it describes groups, not any one person.',
          ],
        },
      },
      { say: 'Now the bad version. “Immigrants take jobs.” It names no group, no measure, no source, and no limit. It is built to win, not to inform.' },
      { say: 'Notice the fair version is longer and plainer than a slogan. That is the price of a claim someone else can check.' },
      {
        say: 'Overclaims share the same habits. Learn to spot them in other people’s writing and your own.',
        board: {
          title: 'Habits of an overclaim',
          lines: [
            '“All,” “always,” “never,” “everyone”',
            'No group or measure named',
            'No source, or “studies show”',
            'A cause claimed from a correlation',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the fairest claim?',
          replies: [
            'Women always get paid less than men',
            'In the year studied, full-time women earned about 82% of men’s pay (Census data)',
            'Pay gaps are a myth',
            'Studies show gender causes pay',
          ],
          right: 1,
          why: 'It names the group, the measure, the year and a source, and it claims no more than the figure shows. The others are absolute, vague or claim cause without evidence.',
        },
      },
      { say: 'Fixing an overclaim is a four-step edit: name the group, name the measure, name the source, then add the limit.' },
      {
        lab: {
          title: 'Sort the claim cards',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three claims on cards. Work out what is wrong with each and how to mend it.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'The card says, “People in that group just try less, which is why they earn less.” What is the main problem?',
              replies: [
                'It uses a percentage',
                'It blames a trait of a whole group and ignores the evidence on structure',
                'It is too short',
              ],
              right: 1,
              why: 'It states a stereotype as a cause with no evidence. Audit studies and wealth data point to structure, so a fair reader asks for evidence before accepting a trait explanation.',
            },
            {
              do: 'Read the second card',
              ask: 'The card says, “Cities with more immigrants have more crime, so immigrants cause crime.” What is missing?',
              replies: [
                'More cities',
                'A way to tell cause from a link between two things',
                'Nothing, the claim is sound',
              ],
              right: 1,
              why: 'Two things moving together do not show that one causes the other. Large cities have more of everything, and studies that compare groups find immigrants less likely to commit crimes.',
            },
            {
              do: 'Read the third card',
              see: 'The third card says: “In 2020, about one in ten Census respondents marked more than one race, though forms and coding had changed, so earlier counts are not directly comparable.”',
            },
            {
              do: 'Check its parts',
              ask: 'Which part of claim, evidence, limit does the clause after “though” supply?',
              replies: ['The claim', 'The evidence', 'The limit'],
              right: 2,
              why: 'It says what the number does not show: that counts across years are not directly comparable. That is the limit, and it makes the claim more trustworthy.',
            },
          ],
          record: 'In your own words: rewrite one overclaim you have heard recently as claim, evidence, limit.',
          after: 'A fair claim is smaller than an overclaim, and it is the one that survives questions.',
        },
      },
      { say: 'Now disagreement. On these topics people hold strong views, often tied to their own lives. You will not win by being louder.' },
      {
        say: 'Move the conversation to evidence, with questions that sound curious, not cornering.',
        board: {
          title: 'Questions that keep a talk going',
          lines: [
            '“What is that based on?”',
            '“What would count as evidence against it?”',
            '“Which group and which years do you mean?”',
            '“Where do we agree?”',
          ],
        },
      },
      { say: 'Try restating the other person’s point so well that they say, “Yes, that is what I mean.” Then give yours. People listen more once they feel heard.' },
      {
        check: {
          ask: 'A relative says, “Everybody knows immigrants don’t pay taxes.” Which reply best keeps the conversation on evidence?',
          replies: [
            'That is racist and I won’t discuss it',
            'Where did you read that? I read something different, and we can look at both',
            'You are wrong',
            'Then you don’t care about facts',
          ],
          right: 1,
          why: 'It asks about the source, offers to compare evidence and keeps the person in the conversation. Attacking the person usually ends the talk without moving anyone.',
        },
      },
      { note: { prompt: 'Write one sentence you often hear that is an overclaim, then rewrite it as a fair claim with evidence and a limit.', example: 'Heard: “Men and women are paid the same now.” Fair: “Within the same job pay is closer, but the median full-time woman still earns less than the median full-time man, per the Census Bureau.”' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Mend the overclaim',
          kind: 'write',
          prompt: 'Rewrite “Immigrants take jobs from Americans” as a fair paragraph of 3 to 5 sentences. Give a claim, evidence from lesson four, and a limit.',
          starter: 'Immigrants take jobs from Americans.',
          tests: [
            { name: 'Names the evidence (a review, report, study or National Academies)', uses: 'national academies|review|report|study|studies|research', flags: 'i' },
            { name: 'Names wages or jobs as the measure', uses: 'wage|job|employ|pay', flags: 'i' },
            { name: 'States a limit (average, some, but, however, cannot, not all)', uses: 'average|some |but |however|cannot|can’t|does not|not every|limit', flags: 'i' },
            { name: 'Avoids “always” and “never”', lacks: '\\balways\\b|\\bnever\\b|\\beveryone\\b', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Lesson four: a 2016 National Academies review found immigration helps long-run growth, with a small average effect on U.S.-born workers’ wages.',
            'End with the limit: the average hides who bears a cost, such as earlier immigrants and workers without a high school diploma.',
          ],
          solution: 'The claim that immigrants take jobs is too broad to be true as stated. A 2016 National Academies review found that immigration helps long-run economic growth and has a small average effect on the wages of U.S.-born workers. The average, however, can hide real costs for some groups, such as earlier immigrants and workers without a high school diploma. The evidence describes groups, not any one worker, and it cannot settle what we should value.',
          review: 'Look for a specific claim, one cited source with a measure (wages or jobs), and an honest limit that says the average hides differences. Penalize absolute words and a tone that attacks anyone.',
          after: 'Smaller, sourced, with a limit. That sentence will still stand when someone pushes back.',
        },
      },
      { say: 'That closes the practice unit. Next comes the working world: how people paid to do this work do it, starting with how a company hires fairly.' },
    ],
    recap: [
      'A fair claim has three parts: one specific claim, its evidence with a source, and a limit.',
      'Overclaims use “always” and “never,” name no group or measure, cite no source, or claim cause from a link.',
      'To mend an overclaim, name the group, the measure and the source, then add the limit.',
      'In a disagreement, ask what a view rests on and restate the other side before you answer.',
    ],
    words: [
      { term: 'claim', means: 'the one specific thing you say is true' },
      { term: 'evidence', means: 'the data or study you point to, with its source' },
      { term: 'limit', means: 'what the evidence does not show' },
      { term: 'overclaim', means: 'a statement stronger than its evidence' },
      { term: 'correlation', means: 'two things moving together, which does not prove one causes the other' },
    ],
    homework: {
      deed: 'Rewrite three overclaims as claim, evidence and limit, and show one person',
      how: '1) Collect three overclaims about race, ethnicity, gender or immigration from a comment thread, a headline or a conversation. 2) For each, find one real source with a number or finding (Census Bureau, Bureau of Labor Statistics, Pew Research Center or a National Academies report). 3) Rewrite each as claim, evidence, limit. 4) Read one aloud to a friend or relative and write what they asked back.',
      link: 'https://www.census.gov/topics/population/race.html',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'soc202-9',
    title: 'On the job: a fair-hiring check',
    minutes: 13,
    goals: [
      'Run an adverse-impact check on a hiring step with the four-fifths rule',
      'Say what a flag does and does not prove, and what a team does next',
      'Write a short, plain note about the result to a hiring manager',
    ],
    steps: [
      {
        say: 'Now the working world. Meet Dana, an HR coordinator at a 300-person company. Her manager asks, “Are we hiring fairly for warehouse leads?”',
        board: {
          title: 'Lesson 9: A Fair-Hiring Check',
          lines: [
            'The case: warehouse lead hiring',
            'The four-fifths rule, worked',
            'What to do with a flag, and the note to send',
          ],
        },
      },
      { say: 'Dana does not start with anyone’s intentions. She starts with counts: who applied at each step, and who moved on.' },
      {
        say: 'In the U.S., employers with 15 or more employees fall under Title VII of the Civil Rights Act of 1964. It bars job discrimination.',
        board: {
          title: 'The rules around hiring',
          lines: [
            'Title VII (1964): race, color, religion, sex, national origin',
            'Applies to employers with 15 or more employees',
            'EEOC: the agency that enforces it',
            'Tests and rules must relate to the job',
          ],
        },
      },
      { say: 'You already know from lesson two that a neutral-looking rule can still have unequal effects. Dana’s tool for spotting that is the selection rate.' },
      {
        say: 'A selection rate is the share of a group’s applicants who get through a step. Divide, for each group. Then compare each group to the highest rate.',
        board: {
          title: 'The four-fifths rule of thumb',
          lines: [
            'Selection rate = selected ÷ applicants, for each group',
            'Impact ratio = a group’s rate ÷ the highest group’s rate',
            'Below 0.80 (four-fifths): a flag worth looking at',
            'From the EEOC’s guidelines on hiring tests',
          ],
        },
      },
      {
        say: 'Dana’s data: 60 men applied and 30 were hired. 40 women applied and 12 were hired. She works out each rate.',
        board: {
          title: 'Dana’s numbers (practice data)',
          lines: [
            'Men: 30 ÷ 60 = 0.50 (50%)',
            'Women: 12 ÷ 40 = 0.30 (30%)',
            'Impact ratio: 0.30 ÷ 0.50 = 0.60',
            '0.60 is below 0.80: a flag',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: the impact ratio',
          prompt: 'Practice data: 50 applicants from Group A and 20 were hired. 30 applicants from Group B and 6 were hired. What is Group B’s impact ratio? Two decimals.',
          answer: 0.5,
          tolerance: 0.01,
          hints: [
            'Group A’s rate is 20 ÷ 50 and Group B’s is 6 ÷ 30. Find both.',
            'B’s rate is 0.20 and A’s is 0.40. Divide B’s rate by the higher rate, A’s.',
          ],
          solution: 'Group A: 20 ÷ 50 = 0.40. Group B: 6 ÷ 30 = 0.20. Impact ratio: 0.20 ÷ 0.40 = 0.50. That is below 0.80, so it is flagged.',
        },
      },
      {
        check: {
          ask: 'Dana’s check gives an impact ratio of 0.60 for women. What does that flag mean?',
          replies: [
            'The company has proved it discriminated',
            'The company has proved it did not discriminate',
            'The step needs a closer look to see why the rates differ',
            'The rule only applies to men',
          ],
          right: 2,
          why: 'The four-fifths rule is a rule of thumb. A ratio under 0.80 is a signal to investigate, not a verdict. The next question is where the gap arises and whether the step is job-related.',
        },
      },
      { say: 'Next Dana asks where it happens. Hiring is a funnel: applying, a resume screen, an interview, an offer. She runs the same check at each step.' },
      { say: 'Say the screen passes 70 percent of men and 68 percent of women, but the interview passes 60 and 35. The interview is the step to study.' },
      {
        say: 'Then she asks whether the step is job-related. Tests and interviews should measure what the work needs, the same way for every candidate.',
        board: {
          title: 'What fair hiring practice looks like',
          lines: [
            'Write the job’s real requirements first',
            'Ask every candidate the same core questions',
            'Score against the requirements, not a gut feeling',
            'Keep notes on why each person was chosen',
          ],
        },
      },
      {
        check: {
          ask: 'A hiring team wants to cut gut-feeling bias in interviews. Which step helps most?',
          replies: [
            'Let each interviewer ask whatever feels right',
            'Use the same questions and a written scoring guide for every candidate',
            'Skip notes to keep things private',
            'Hire whoever the manager likes best',
          ],
          right: 1,
          why: 'A structured interview, with the same questions and scoring rules, ties the decision to the job’s requirements. It is among the better-supported ways to make hiring fairer.',
        },
      },
      { say: 'A word on small numbers. With 8 applicants in a group, one more hire changes the ratio a lot. Dana notes that and does not overreact to it.' },
      { say: 'The law is not a calculator. Counts raise a question, and HR counsel or an employment lawyer helps decide what to do.' },
      { note: { prompt: 'In your own words: why is an impact ratio below 0.80 a reason to look closer rather than a final answer?', example: 'It shows rates differ, but not why. The cause could be a test, a screen, a small sample, or something job-related, so you investigate the step.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Dana’s note to the manager',
          kind: 'write',
          prompt: 'Write Dana’s 4 to 6 sentence note to the hiring manager. Give the two selection rates, the impact ratio and what she suggests next. Use plain words, no blame.',
          starter: 'Hi, we have a problem with discrimination.',
          tests: [
            { name: 'Gives both rates (50% and 30%, or 0.50 and 0.30)', uses: '50|0\\.5', flags: 'i' },
            { name: 'Gives the impact ratio (0.60 or 60%)', uses: '0\\.6|60', flags: 'i' },
            { name: 'Mentions the four-fifths or 80 percent guideline', uses: 'four-fifths|4/5|0\\.8|80', flags: 'i' },
            { name: 'Suggests a next step (interview, review, step, look, check)', uses: 'interview|review|step|look|check|investigate|examine', flags: 'i' },
            { name: 'Does not say discrimination is proven', lacks: 'proves|proven|we discriminated|clearly discriminat', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Open with the facts: men were hired at 50 percent and women at 30 percent, so the impact ratio is 0.60.',
            'Say that 0.60 is below the four-fifths guideline of 0.80, so it deserves a closer look, and propose reviewing the steps, starting with the interview.',
          ],
          solution: 'Hi Marcus. I checked last quarter’s hiring for warehouse leads. Men were hired at a rate of 50 percent and women at 30 percent, so the impact ratio for women is 0.60. That is below the four-fifths guideline of 0.80, which means it deserves a closer look, not that anyone did anything wrong. I suggest we review each step of the process, starting with the interview, and write down the job requirements. I would also like HR counsel to read the findings before we change anything.',
          review: 'Look for the correct rates and ratio, the guideline named as a flag rather than proof, a calm tone with no blame, and a concrete next step such as reviewing steps and consulting counsel.',
          after: 'Facts first, no verdict, one next step. That is a note a manager can act on.',
        },
      },
      { say: 'Next time we turn to pay, and the spreadsheet work of asking whether a company pays people fairly.' },
    ],
    recap: [
      'A selection rate is selected ÷ applicants. The impact ratio compares each group’s rate with the highest.',
      'An impact ratio below 0.80 is a flag to look closer. It is a rule of thumb, not proof either way.',
      'Check each step of the hiring funnel, and ask whether the step is tied to the job’s real requirements.',
      'Structured interviews and written scoring make decisions easier to defend and fairer.',
    ],
    words: [
      { term: 'Title VII', means: 'the 1964 U.S. law against job discrimination by race, color, religion, sex or national origin' },
      { term: 'EEOC', means: 'the Equal Employment Opportunity Commission, which enforces the job discrimination laws' },
      { term: 'selection rate', means: 'the share of a group’s applicants who pass a step' },
      { term: 'impact ratio', means: 'one group’s selection rate divided by the highest group’s rate' },
      { term: 'four-fifths rule', means: 'a rule of thumb that flags an impact ratio under 0.80' },
      { term: 'structured interview', means: 'one with the same questions and scoring for every candidate' },
    ],
    homework: {
      deed: 'Run a four-fifths check on practice hiring data and write the note',
      how: '1) In a spreadsheet, invent a hiring funnel with three steps (apply, interview, offer) for two groups of at least 30 applicants each. 2) For each step compute each group’s selection rate and the impact ratio. 3) Find the step with the lowest ratio. 4) Write a 5-sentence note to a pretend manager: the numbers, the flag, and one next step. Use invented data only.',
      link: 'https://www.eeoc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'soc202-10',
    title: 'On the job: a pay-equity review in a spreadsheet',
    minutes: 13,
    goals: [
      'Compare pay within a job using the median and a ratio in a spreadsheet',
      'Name the main laws and the privacy care a pay review needs',
      'Write a short, careful summary of findings for a decision-maker',
    ],
    steps: [
      {
        say: 'Meet Chen, an analyst at a 200-person firm. The owner asks, “Do we pay people fairly?” Chen answers with a spreadsheet, not a guess.',
        board: {
          title: 'Lesson 10: A Pay-Equity Review',
          lines: [
            'The case: do we pay people fairly?',
            'Compare like jobs in a spreadsheet',
            'Handle pay data with care, and report plainly',
          ],
        },
      },
      {
        say: 'Two U.S. laws frame the work. The Equal Pay Act of 1963 requires equal pay for substantially equal work, regardless of sex. Title VII covers pay too.',
        board: {
          title: 'The rules around pay',
          lines: [
            'Equal Pay Act (1963): equal pay for equal work, any sex',
            'Title VII (1964): no pay bias by race, sex, and more',
            'Many states add their own laws: check your state',
            'Some states require pay ranges in job postings',
          ],
        },
      },
      { say: 'Chen begins by comparing like with like. You learned why in lesson seven: a raw company-wide gap mixes jobs, so the first step is the same job.' },
      {
        say: 'Chen’s sheet has one row per employee: job title, level, hire date, sex, race or ethnicity if the company records it, and pay.',
        board: {
          title: 'A pay-review sheet',
          lines: [
            'One row per employee, one column per fact',
            'Group by job title and level first',
            'Compare MEDIAN pay by group inside each job',
            'In a sheet: =MEDIAN(B2:B7)',
          ],
        },
      },
      {
        say: 'Why the median? One high earner drags a mean. MEDIAN finds the middle of a range, so sort by group first. AVERAGEIF averages by group.',
        board: {
          title: 'Chen’s practice data: Analyst II',
          lines: [
            'Women: 61,000  63,000  64,000  66,000  70,000  72,000',
            'Men: 66,000  68,000  70,000  71,000  75,000',
            'Median is the middle of the sorted list',
            'With six numbers, average the middle two',
          ],
        },
      },
      {
        solve: {
          title: 'The women’s median',
          prompt: 'Analyst II women’s pay is 61,000, 63,000, 64,000, 66,000, 70,000 and 72,000. What is the median?',
          answer: 65000,
          hints: [
            'The list is already in order. With six numbers, the median is the average of the third and fourth.',
            'Average 64,000 and 66,000.',
          ],
          solution: 'Six values, so the median is the average of the 3rd and 4th: (64,000 + 66,000) ÷ 2 = 65,000.',
        },
      },
      { say: 'For the men, with five values, the median is the middle one, the third: 70,000. Now Chen compares the two.' },
      {
        solve: {
          title: 'The ratio',
          prompt: 'Analyst II: women’s median pay is $65,000 and men’s is $70,000. What is the ratio of women’s to men’s median pay? Two decimals.',
          answer: 0.93,
          tolerance: 0.005,
          hints: [
            'Divide women’s median by men’s median.',
            '65,000 ÷ 70,000 is a little under 0.93.',
          ],
          solution: '65,000 ÷ 70,000 = 0.9286, about 0.93. Women in this job have a median 7 percent below men’s median.',
          after: 'Seven percent in one job, with a small group. Worth a look, not a verdict.',
        },
      },
      {
        check: {
          ask: 'Chen finds a 7 percent gap in one job with six women and five men. What is the careful response?',
          replies: [
            'Announce that the company discriminates',
            'Ignore it because the numbers are small',
            'Treat it as a lead: check tenure and starting pay, then other jobs',
            'Raise every woman’s pay by 7 percent at once',
          ],
          right: 2,
          why: 'A small group can swing by chance, and differences in tenure or starting pay can explain some of it. The right move is to investigate, then act on what the evidence supports.',
        },
      },
      { say: 'Real reviews often use regression, which holds job, level and tenure equal. For a first look, grouping by job is the start.' },
      { say: 'Chen also checks starting pay and raises, since a gap often begins at hiring and widens with each raise.' },
      { say: 'And pay data is private. Chen shares totals and medians, not names. A group of two is easy to identify, so small groups are combined or left out.' },
      {
        say: 'Because the review can turn up legal questions, companies often run it with their lawyers. Chen asks before sending anything around.',
        board: {
          title: 'Care with pay data',
          lines: [
            'Report group figures, not named individuals',
            'Combine groups too small to stay anonymous',
            'Limit who can open the file',
            'Ask HR or counsel before sharing the findings',
          ],
        },
      },
      {
        check: {
          ask: 'Chen’s group of two women in a job has pay that would reveal both salaries. What should the report do?',
          replies: [
            'Show both salaries',
            'Combine the group with a similar one, or leave it out',
            'Post it on the office wall',
            'Round everything to zero',
          ],
          right: 1,
          why: 'Small groups can identify real people. Reports combine them or omit them so the review does not reveal individual pay.',
        },
      },
      { say: 'The result is a short memo, not a spreadsheet. The owner needs findings, limits and options in a few lines.' },
      { note: { prompt: 'Draft the first two sentences of a memo that tells an owner what the review found for one job, with its limit.', example: 'In the Analyst II job, women’s median pay is 93 percent of men’s. The group is small, so this is a lead to investigate, not a conclusion.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Chen’s memo',
          kind: 'write',
          prompt: 'Write Chen’s 4 to 6 sentence memo to the owner on the Analyst II finding. State the ratio, name the limit, and say what you will check next. No blame.',
          starter: 'We underpay women.',
          tests: [
            { name: 'States the ratio or gap (0.93, 93 percent or 7 percent)', uses: '0\\.93|93|7 percent|7%|seven percent', flags: 'i' },
            { name: 'Names a limit (small group, few people, six, five, sample)', uses: 'small|few|six|five|sample|limit', flags: 'i' },
            { name: 'Says what to check next (tenure, performance, starting pay, other jobs)', uses: 'tenure|performance|starting|other jobs|experience|check|review', flags: 'i' },
            { name: 'Uses the median', uses: 'median', flags: 'i' },
            { name: 'Does not claim discrimination as proven', lacks: 'proves|proven|we discriminate|clearly discriminat|definitely', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Lead with the finding: in the Analyst II job, women’s median pay is 93 percent of men’s, about 7 percent lower.',
            'Then the limit (only six women and five men) and the next check: tenure, performance, starting pay, and whether other jobs show the same pattern.',
          ],
          solution: 'In the Analyst II job, women’s median pay is $65,000 and men’s is $70,000, a ratio of 0.93, or about 7 percent lower. The group is small, with six women and five men, so chance could explain some of it. Before drawing any conclusion I will check tenure, performance ratings and starting pay for each person. I will also compare the other jobs to see whether the same pattern shows up. I suggest we ask counsel to review the findings before any pay changes.',
          review: 'Check that the ratio is right, that the small group is named as a limit, that nothing is overclaimed, and that the next steps are specific. A good memo is short enough for an owner to read in a minute.',
          after: 'A finding, its limit and a plan. That is a memo an owner can act on.',
        },
      },
      { say: 'Next we look at a different tool: public Census data, and how a community worker profiles the people she serves.' },
    ],
    recap: [
      'Compare pay within the same job first, using the median, and compute the ratio of one group’s median to the other’s.',
      'In a spreadsheet, MEDIAN finds the middle of a range, and AVERAGEIF averages by group.',
      'Small groups can swing by chance and can identify people, so combine or omit them and share only totals.',
      'The Equal Pay Act and Title VII frame pay review in the U.S., and states add laws, so check yours.',
    ],
    words: [
      { term: 'Equal Pay Act', means: 'the 1963 U.S. law requiring equal pay for substantially equal work regardless of sex' },
      { term: 'pay equity review', means: 'a check of whether similar jobs pay similarly across groups' },
      { term: 'MEDIAN', means: 'the spreadsheet function that finds the middle value' },
      { term: 'regression', means: 'a method that compares people while holding other factors equal' },
      { term: 'anonymity', means: 'keeping individuals unidentifiable in a report' },
    ],
    homework: {
      deed: 'Build a practice pay-equity sheet and write a short memo about it',
      how: '1) In Google Sheets or Excel, invent 16 employees in two job titles with pay, tenure and group. 2) Use MEDIAN to find the median pay of each group in each job. 3) Compute the ratio for each job. 4) Write a 5-sentence memo: the ratios, the limit, and your next check. Use invented data only, never real coworkers’ pay.',
      link: 'https://www.eeoc.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'soc202-11',
    title: 'On the job: profiling a community with Census data',
    minutes: 13,
    goals: [
      'Find a place’s facts in Census Bureau tools and read an estimate with its margin of error',
      'Tell the decennial census from the American Community Survey',
      'Turn community data into a short, useful profile for an organization',
    ],
    steps: [
      {
        say: 'Meet Ms. Okoro, who runs a branch library. Her director asks, “Who lives in our service area, and what do they need from us?”',
        board: {
          title: 'Lesson 11: Profiling a Community',
          lines: [
            'The case: a library branch’s service area',
            'Census tools, and the margin of error',
            'From a table to a one-page profile',
          ],
        },
      },
      { say: 'Ms. Okoro could guess from the desk. But the people who come in are not everyone who lives nearby. Public data shows the rest.' },
      {
        say: 'Two Census sources do most of the work. They are not the same thing.',
        board: {
          title: 'Two Census sources',
          lines: [
            'Decennial census: every 10 years, counts everyone',
            'American Community Survey (ACS): yearly sample',
            'ACS asks income, language, birthplace, education',
            'ACS gives estimates, each with a margin of error',
          ],
        },
      },
      { say: 'The ACS has two versions. One-year estimates cover places of 65,000 or more. Five-year estimates pool five years and cover small areas.' },
      {
        say: 'Her tools are free. QuickFacts gives fast figures for states, counties and cities. data.census.gov holds the full tables.',
        board: {
          title: 'Where to look',
          lines: [
            'QuickFacts: fast numbers for a county or city',
            'data.census.gov: full tables, by topic',
            'Tables on place of birth, language at home, income',
            'Always note the year and the survey',
          ],
        },
      },
      { say: 'Next to every ACS estimate is a margin of error, at 90 percent confidence. It says how far the estimate could be from the truth. Always look at it.' },
      {
        say: 'An example. A tract shows about 1,800 foreign-born residents, give or take 400. The real number is likely between 1,400 and 2,200.',
        board: {
          title: 'Reading an estimate (practice data)',
          lines: [
            'Estimate: 1,800 foreign-born residents',
            'Margin of error: ±400',
            'Likely range: 1,400 to 2,200',
            'If the margin is as large as the estimate, be careful',
          ],
        },
      },
      {
        solve: {
          title: 'The top of the range',
          prompt: 'The ACS estimate for a tract is 1,800 foreign-born residents, with a margin of error of ±400. What is the top of the likely range?',
          answer: 2200,
          hints: [
            'The range runs from the estimate minus the margin to the estimate plus the margin.',
            '1,800 + 400.',
          ],
          solution: 'The range is 1,800 − 400 = 1,400 up to 1,800 + 400 = 2,200. The top of the range is 2,200.',
        },
      },
      {
        solve: {
          title: 'A share',
          prompt: 'Of 12,000 residents in the tract, the ACS estimates 1,800 are foreign-born. What percent is that?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Divide the part by the whole: 1,800 ÷ 12,000.',
            '1,800 ÷ 12,000 = 0.15.',
          ],
          solution: '1,800 ÷ 12,000 = 0.15, so 15 percent of the tract’s residents are foreign-born, by this estimate.',
          after: 'And you know to say it is an estimate. Ms. Okoro always does.',
        },
      },
      {
        check: {
          ask: 'A small area’s estimate is 40 residents who speak a certain language at home, with a margin of error of ±55. How should Ms. Okoro treat it?',
          replies: [
            'As exactly 40 people',
            'As unreliable, since the margin is larger than the estimate',
            'As proof nobody speaks it',
            'As 95 people',
          ],
          right: 1,
          why: 'When the margin is as large as the estimate, the true number could be near zero or far higher. She should look at a bigger area or the five-year data before relying on it.',
        },
      },
      { say: 'The Census asks about race and about Hispanic origin as separate questions, as you saw in lesson one. Tables handle each, and some combine them.' },
      { say: 'And she never asks a patron about immigration status. Public data shows the community. Services are open to everyone who comes.' },
      {
        say: 'Many public agencies must offer language access. Title VI of the Civil Rights Act covers anyone taking federal funds, which can mean translated forms.',
        board: {
          title: 'What a profile changes',
          lines: [
            'Languages spoken at home → which signs and forms to translate',
            'Age mix → story time, tutoring or senior hours',
            'Income and internet access → free computers, hotspots',
            'Always check against what staff see',
          ],
        },
      },
      {
        check: {
          ask: 'The data shows many residents speak Spanish at home and one in five households has no home internet. Which action best follows?',
          replies: [
            'Close the computer lab',
            'Translate sign-up forms and keep free computers and hotspots available',
            'Assume everyone prefers English',
            'Ask patrons for their immigration status',
          ],
          right: 1,
          why: 'The data points to a need for Spanish-language materials and for internet access. Asking about status is neither needed nor appropriate for a library.',
        },
      },
      {
        lab: {
          title: 'Read the community card',
          at: 1,
          intro: 'Come to the survey wall. Priyanka has pinned a practice card of ACS figures for the library’s service area. Read it the way Ms. Okoro would.',
          steps: [
            {
              do: 'Read the language row',
              see: 'Practice card. People who speak Spanish at home: 2,400, margin ±300. Vietnamese: 260, margin ±310. Population: 14,000.',
            },
            {
              do: 'Judge the Spanish figure',
              ask: 'Is the Spanish figure reliable enough to plan around?',
              replies: [
                'No, the margin is too big',
                'Yes, the margin is small compared with the estimate',
                'There is no way to tell',
              ],
              right: 1,
              why: 'A margin of 300 on 2,400 is small, so the range is roughly 2,100 to 2,700. She can plan around it.',
            },
            {
              do: 'Judge the Vietnamese figure',
              ask: 'What about the Vietnamese figure?',
              replies: [
                'It is exactly 260',
                'It is unreliable: the margin is larger than the estimate',
                'It proves no Vietnamese speakers live there',
              ],
              right: 1,
              why: 'The margin is 310 on an estimate of 260, so the true number could be near zero or well over 500. She should check a larger area or ask community partners.',
            },
            {
              do: 'Compute the Spanish share',
              ask: 'About what share of the 14,000 residents speak Spanish at home?',
              replies: ['About 7%', 'About 17%', 'About 34%'],
              right: 1,
              why: '2,400 ÷ 14,000 = 0.171, about 17 percent. State it as an estimate with its margin.',
            },
          ],
          record: 'In your own words: how would you write the language finding for the director in two sentences?',
          after: 'Plan on the solid numbers and treat the shaky ones as questions to ask the community.',
        },
      },
      { say: 'A profile starts a conversation. Ms. Okoro checks it against what her staff and her neighbors tell her.' },
      { note: { prompt: 'Write one sentence you could put in a profile, with an estimate, its margin of error and the source.', example: 'About 17 percent of residents speak Spanish at home (estimate about 2,400, ±300; ACS five-year, practice data).' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, a different kind of problem at work: what to do when a coworker comes to you with a concern about how she was treated.' },
    ],
    recap: [
      'The decennial census counts everyone every ten years. The American Community Survey is a yearly sample with estimates and margins of error.',
      'QuickFacts gives fast figures and data.census.gov holds full tables. Always note the year and the survey.',
      'An estimate with a margin as big as itself is unreliable. Look at a bigger area or ask the community.',
      'A profile turns data into action, such as translated forms or computer access, while services stay open to everyone.',
    ],
    words: [
      { term: 'American Community Survey', means: 'the Census Bureau’s yearly sample survey of income, language, birthplace and more' },
      { term: 'estimate', means: 'a survey-based number that is likely near, not exactly at, the truth' },
      { term: 'QuickFacts', means: 'the Census Bureau’s tool for fast figures about states, counties and cities' },
      { term: 'census tract', means: 'a small area of a few thousand people used for local statistics' },
      { term: 'language access', means: 'giving people who speak little English meaningful ways to use a service' },
    ],
    homework: {
      deed: 'Pull Census QuickFacts for your county and write five lines with margins',
      how: '1) Open QuickFacts and search your county or city. 2) Copy five figures: for example foreign-born share, language other than English at home, median household income, and share with a bachelor’s degree. 3) Open one table on data.census.gov and note the margin of error for one figure. 4) Write five sentences that state each figure with its year and source, and say which you would trust most.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'soc202-12',
    title: 'On the job: when a coworker brings you a problem',
    minutes: 13,
    goals: [
      'Respond to a coworker’s concern with listening, facts and the right referral',
      'Write a facts-only note, and tell what you saw from what you assume',
      'Say what a manager’s duties are and where to find a real professional',
    ],
    steps: [
      {
        say: 'Meet Alex, a team lead. After a meeting a teammate, Sam, says: “I get talked over, and I’m always the one asked to take notes. Is it me?”',
        board: {
          title: 'Lesson 12: When a Coworker Brings You a Problem',
          lines: [
            'The case: Sam’s concern',
            'Listen, record facts, refer on',
            'Rules, duties, and the limits of your role',
          ],
        },
      },
      { say: 'What Alex does next matters. If he waves it off, Sam stops speaking up. If he tries to investigate alone, he can make things worse.' },
      {
        say: 'Start by listening and making room. You do not need to decide who is right in the moment.',
        board: {
          title: 'Alex’s first response',
          lines: [
            'Listen without arguing or fixing',
            'Thank them for telling you',
            'Ask what happened, when and who was there',
            'Do not promise secrecy you cannot keep',
          ],
        },
      },
      { say: 'That last line matters. Managers are often required by company policy to report certain concerns to HR. Alex should say so kindly, up front.' },
      { say: 'He can say, “Thank you for telling me. I may need to pass some of this to HR, and I will tell you first.” That is honest and kind.' },
      {
        check: {
          ask: 'Sam says, “Please don’t tell anyone.” What is Alex’s best reply?',
          replies: [
            'I promise it stays between us',
            'Thank you for trusting me. I may have to involve HR, and I will tell you first',
            'Let’s forget it happened',
            'I will confront the person tomorrow',
          ],
          right: 1,
          why: 'It is honest about his duties and keeps Sam informed. A secrecy promise he may have to break would cost Sam’s trust later.',
        },
      },
      { say: 'Two things in Sam’s story link to what you learned. Being talked over is an impact, and who takes notes is a pattern in office housework.' },
      { say: 'Alex should not decide whether anyone meant harm. Lesson two taught that impact and intent are separate. The facts and the pattern matter either way.' },
      {
        say: 'Then facts. A note kept at the time is worth more than a memory months later. Alex helps Sam keep one, and keeps his own.',
        board: {
          title: 'A facts-only note',
          lines: [
            'Date, time and place',
            'What was said or done, in words as close as possible',
            'Who was there',
            'Leave out guesses about motives',
          ],
        },
      },
      {
        say: 'Compare. “Dev is sexist and hates me” is a guess. “On March 4 in the 10 a.m. meeting, Dev spoke over me three times when I began to answer” is a fact.',
        board: {
          title: 'Fact or guess?',
          lines: [
            'Guess: “He is biased against me”',
            'Fact: “He spoke over me three times on March 4”',
            'Guess: “They think I am less capable”',
            'Fact: “I was asked to take notes at the last four meetings”',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in a facts-only note?',
          replies: [
            'Priya clearly resents having a woman on the team',
            'On May 2 Priya assigned the notes to me at all four stand-ups this week',
            'Everyone here is biased',
            'I feel like nobody respects me',
          ],
          right: 1,
          why: 'It states dates, actions and numbers anyone can check. The others are conclusions about motives or feelings, which belong in a conversation, not in the record.',
        },
      },
      {
        say: 'Next, the fix inside the team that Alex controls. Office tasks like notes and scheduling should rotate, and he can start tomorrow.',
        board: {
          title: 'What Alex can do himself',
          lines: [
            'Rotate notes, scheduling and cleanup by a list',
            'Ask each person for their view before he decides',
            'Credit ideas by name, and note who gave them',
            'Follow up with Sam in a week',
          ],
        },
      },
      { say: 'For the interruptions he can set a norm: finish your point before the next person starts. Say it for everyone, not only as a reaction to one person.' },
      { say: 'He should know the laws without playing lawyer. Title VII bars harassment based on protected traits and bars retaliation against someone who reports.' },
      { say: 'Someone treated unfairly can also go outside the company. EEOC charges have strict deadlines, often 180 or 300 days, so ask the EEOC or a lawyer.' },
      { note: { prompt: 'Write how you would answer Sam in two sentences, being honest about what you can and cannot do.', example: 'Thank you for telling me. I believe you, and I will rotate notes starting Monday; I may also need to bring this to HR, and I will tell you first.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'The handoff note to HR',
          kind: 'write',
          prompt: 'Alex sends HR a short note. Write 4 to 6 sentences with dates and actions, no guesses about motives. Say Sam knows HR is being told.',
          starter: 'Sam says Dev hates women and is a terrible person.',
          tests: [
            { name: 'Gives dates or numbers (a date, three times, four meetings)', uses: '\\d|three|four|twice|once', flags: 'i' },
            { name: 'Says what happened (talked over, interrupted, assigned notes)', uses: 'talk|interrupt|spoke over|notes|assigned|asked', flags: 'i' },
            { name: 'Says Sam knows HR is being told', uses: 'sam (is aware|knows|asked|agreed|was told)|told sam|let sam know|sam knows', flags: 'i' },
            { name: 'Names a step taken (rotate, norm, follow up)', uses: 'rotat|norm|follow|started|began|schedule', flags: 'i' },
            { name: 'No guesses about motives', lacks: 'hates|sexist|racist|biased against|terrible|obviously|clearly wants', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 120 words', words: [45, 120] },
          ],
          hints: [
            'Say what Sam reported in facts: spoken over three times in the March 4 meeting, and asked to take notes at the last four meetings.',
            'Then what you did (started rotating notes, set a rule about finishing your point) and that Sam knows you are telling HR.',
          ],
          solution: 'Sam, a member of my team, spoke to me today about two things. Sam reports being spoken over three times in the March 4 meeting and being asked to take notes at the last four meetings. I have started rotating the note-taking and told the team to let each person finish a point. I told Sam I would pass this to HR, and Sam knows I am writing to you. I have not spoken to the other people involved and I would like your guidance on next steps. I will follow up with Sam in a week.',
          review: 'A good note states dates and actions without guessing motives, says what the lead has done within his own authority, says that Sam knows about the report and asks HR for guidance rather than investigating alone.',
          after: 'Facts, what you did, who knows, and a request for guidance. That is what HR needs to do its job.',
        },
      },
      { say: 'Next we begin the project of the unit: a real one you will plan, build, check and finish in your own community.' },
    ],
    recap: [
      'Listen first, thank the person and do not promise secrecy you may not be able to keep.',
      'A facts-only note has dates, actions, numbers and witnesses, and leaves motives out.',
      'Fix what is in your own hands, such as rotating office tasks, and refer the rest to HR rather than investigating alone.',
      'Title VII bars harassment and retaliation. Outside charges have strict deadlines, so a real lawyer or the EEOC can advise.',
    ],
    words: [
      { term: 'retaliation', means: 'punishing someone for reporting a concern or taking part in a complaint' },
      { term: 'protected trait', means: 'a characteristic, such as race or sex, that anti-discrimination law covers' },
      { term: 'facts-only note', means: 'a record of dates, actions and words without guesses about motive' },
      { term: 'referral', means: 'passing a concern to the people trained to handle it' },
      { term: 'norm', means: 'an unwritten or stated rule of how a group behaves' },
    ],
    homework: {
      deed: 'Rewrite a loaded note as facts only, and write your reply to Sam',
      how: '1) Take this practice complaint: “Dev ignores me because he thinks women can’t lead.” 2) Rewrite it as a facts-only note with an invented date, place, what was said and who was there. 3) Write two sentences you would say to the coworker who came to you. 4) Look up your school’s or employer’s harassment and reporting policy, and note who you would contact. Keep the page.',
      link: 'https://www.eeoc.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'soc202-13',
    title: 'Your project: plan a community brief',
    minutes: 13,
    goals: [
      'Choose a place, two groups and one measure for a one-page community brief',
      'Write the question, the sources and the limits before collecting anything',
      'Say who will read the brief and what you want them to do with it',
    ],
    steps: [
      {
        say: 'This starts your unit project: a one-page community brief on one gap in your own county, built from public data. You will keep it and show it.',
        board: {
          title: 'Lesson 13: Plan a Community Brief',
          lines: [
            'The project: one gap, one place, one page',
            'This lesson: plan it',
            '14 collect · 15 check · 16 finish and show',
          ],
        },
      },
      { say: 'Everything in this class goes into it: categories and their limits, gap arithmetic, margins of error, fair claims. Nothing new to learn, only to use.' },
      {
        say: 'A brief is useful when it answers one question, for one reader. Start with a question shaped like this.',
        board: {
          title: 'The shape of a good question',
          lines: [
            'How does GROUP A compare with GROUP B',
            'on MEASURE, in PLACE,',
            'and how does that compare with the state or the U.S.?',
          ],
        },
      },
      {
        say: 'Here are four starter questions drawn from the class. You may use one or write your own in the same shape.',
        board: {
          title: 'Four starter questions',
          lines: [
            'Median earnings: women and men in my county',
            'Median household income: by race of the householder',
            'Foreign-born residents: share, and languages at home',
            'Homeownership: by race of the householder',
          ],
        },
      },
      { say: 'Pick a place you know: your county, or the city around your school. You will notice more, and you can check your numbers against what you see.' },
      {
        check: {
          ask: 'Which question is ready to research?',
          replies: [
            'Is my town fair to everyone?',
            'How do women’s and men’s median earnings compare in my county and state?',
            'Why does inequality exist?',
            'Are immigrants good for the economy?',
          ],
          right: 1,
          why: 'It names the groups, the measure and the place, and gives a comparison. The others are too broad to answer with a few numbers, or ask for a verdict.',
        },
      },
      { say: 'Next, name the measure exactly. “Earnings” is not enough. Say median, full-time or all workers, and which survey, because each changes the number.' },
      {
        say: 'Your sources come from the Census Bureau, which you met in lesson eleven. Write down which ones now, so you can find them again.',
        board: {
          title: 'Your data sources',
          lines: [
            'QuickFacts: quick figures for your county and state',
            'data.census.gov: ACS five-year tables, with margins',
            'Median earnings by sex: table B20017',
            'Place of birth: B05002. Income: B19013',
          ],
        },
      },
      { say: 'Table numbers can change, so search the name if one is missing. Race tables add a letter, like B19013B. Use five-year estimates for small places.' },
      {
        check: {
          ask: 'Why choose the ACS five-year estimates for a small county?',
          replies: [
            'They are the newest',
            'They pool five years, so small areas get steadier numbers',
            'They have no margin of error',
            'They count every person',
          ],
          right: 1,
          why: 'One-year estimates cover only larger places. Five-year estimates pool data, giving more reliable figures for smaller areas, though they blur changes from year to year.',
        },
      },
      { say: 'Next, ethics. Use public, published data only. Describe groups and places, never named people, and claim no cause you did not test.' },
      { say: 'Write down what you will not claim before you begin. It is easier to stay fair when the limit is already on paper.' },
      {
        say: 'Last, your reader. A brief for a library director reads differently from one for a classmate. Name one real person and what you hope they do.',
        board: {
          title: 'Your one-page plan',
          lines: [
            'Question, in the shape above',
            'Measure, source, year, estimate type',
            'What I will not claim',
            'My reader, and what I hope they do',
          ],
        },
      },
      {
        lab: {
          title: 'Sharpen the question',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three draft plans from other students. Help each one get ready to research.',
          steps: [
            {
              do: 'Read the first draft',
              ask: 'The draft asks, “Is there a race gap in my city?” What does it most need?',
              replies: [
                'A longer title',
                'A named measure, two groups and a comparison place',
                'More adjectives',
              ],
              right: 1,
              why: 'A gap in what? Between whom? Compared with where? Naming a measure, groups and a comparison turns a mood into a question you can answer with numbers.',
            },
            {
              do: 'Read the second draft',
              ask: 'The draft says, “I will prove discrimination in my county.” What is the problem?',
              replies: [
                'It picks the wrong county',
                'It decides the answer before looking and claims a cause the data cannot show',
                'It uses public data',
              ],
              right: 1,
              why: 'Gap data shows a difference, not its cause. A fair plan asks what the numbers show and says what they cannot.',
            },
            {
              do: 'Read the third draft',
              see: 'The third draft reads: “Median earnings, women and men, my county, ACS five-year, latest year, compared with my state. Not claiming cause. Reader: the library director.”',
            },
            {
              do: 'Judge it',
              ask: 'What would you still add before collecting data?',
              replies: [
                'The exact table, and what the director might do with it',
                'A joke',
                'A guess at the answer',
              ],
              right: 0,
              why: 'The table name makes the work repeatable, and the hoped-for action keeps the brief useful. The rest of the plan is sound.',
            },
          ],
          record: 'In your own words: what is the one question your brief will answer?',
          after: 'A narrow question you can answer beats a big one you cannot.',
        },
      },
      { note: { prompt: 'Write your project question in the shape: how does GROUP A compare with GROUP B on MEASURE in PLACE, and with the state or U.S.?', example: 'How do women’s and men’s median earnings compare in Lane County, and how does that compare with Oregon?' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Your one-page plan',
          kind: 'write',
          prompt: 'Write your plan in 4 to 6 sentences: the question, the measure and source, what you will not claim, and who will read it. Use your own place, or invent one.',
          starter: 'I will study inequality.',
          tests: [
            { name: 'Names a measure (earnings, income, share, rate, homeownership)', uses: 'earning|income|share|rate|homeown|percent|median', flags: 'i' },
            { name: 'Names the source (Census, ACS, QuickFacts)', uses: 'census|acs|american community|quickfacts', flags: 'i' },
            { name: 'Says what it will not claim (cause, prove, not claim)', uses: 'not claim|will not|won’t|cannot|can’t|not prove|not show|no claim', flags: 'i' },
            { name: 'Names a reader', uses: 'reader|director|council|teacher|friend|classmate|neighbor|read by|for my|librar', flags: 'i' },
            { name: 'Names a comparison (state, U.S., nation)', uses: 'state|u\\.s\\.|nation|compare', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '45 to 130 words', words: [45, 130] },
          ],
          hints: [
            'Start with your question: how do two groups compare on one measure in your place, and how does that compare with your state?',
            'Then name the source (ACS five-year, from the Census Bureau), what you will not claim (the cause), and one real reader.',
          ],
          solution: 'My question is how women’s and men’s median earnings compare in my county, and how that compares with my state. I will use the American Community Survey five-year estimates from the Census Bureau, reading the figures and margins of error from data.census.gov. I will not claim to know why any gap exists, because these numbers cannot show cause. The brief is for my library director, who has asked what the community needs. I hope she will use it when she plans programs for the coming year.',
          review: 'A good plan names the groups, the measure, the source, a comparison place, one limit stated before the work, and a real reader. It does not decide its conclusion in advance.',
          after: 'That plan is your contract with yourself. Next lesson you collect the numbers.',
        },
      },
      { say: 'Do the homework carefully. The numbers you find next will only be as good as the plan behind them.' },
    ],
    recap: [
      'A good project question names two groups, one measure, a place and a comparison.',
      'Write the exact measure, source, year and estimate type before collecting anything.',
      'Decide what you will not claim up front, and use public data on groups, never named people.',
      'Name a real reader and the action you hope the brief will lead to.',
    ],
    words: [
      { term: 'brief', means: 'a short document that gives one reader what they need to decide or act' },
      { term: 'measure', means: 'the exact thing counted or averaged, such as median full-time earnings' },
      { term: 'comparison place', means: 'a larger area, like the state, used to put a local number in context' },
      { term: 'five-year estimate', means: 'ACS figures pooled over five years, steadier for small areas' },
      { term: 'scope', means: 'what a project will cover, and what it leaves out on purpose' },
    ],
    homework: {
      deed: 'Write your one-page project plan: question, measure, source, limits, reader',
      how: '1) Choose your place and write your question in the lesson’s shape. 2) Open QuickFacts and data.census.gov and confirm the measure you want exists for your county and for your state. 3) Write the plan on one page: the question, the exact measure, the survey and year, what you will not claim, and who will read the brief and what you hope they do. 4) Save it as plan.txt or a document. You will build on it next time.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'soc202-14',
    title: 'Your project: collect and compute the numbers',
    minutes: 13,
    goals: [
      'Copy estimates and their margins of error into a sheet with sources, not from memory',
      'Compute ratios and shares with formulas and label every unit',
      'Keep a record clear enough that someone else could repeat it',
    ],
    steps: [
      {
        say: 'Step two of your project: collect and compute. You have a plan. Now you pull real figures into a spreadsheet and work them out.',
        board: {
          title: 'Lesson 14: Collect and Compute',
          lines: [
            'Copy the estimate and its margin together',
            'Use formulas, label units, record the source',
            'Keep the raw data apart from your work',
          ],
        },
      },
      { say: 'The first rule of data work is never to type a number from memory. Copy it from the source, and write down exactly where it came from.' },
      {
        say: 'On data.census.gov, search your table, set your county, and download or copy the table. Each estimate comes with a margin of error, and you want both.',
        board: {
          title: 'Where the numbers come from',
          lines: [
            'Search the table name or number',
            'Choose your geography: county, then state',
            'Pick the ACS five-year estimates, latest year',
            'Copy estimate and margin of error together',
          ],
        },
      },
      {
        say: 'Set up your spreadsheet with two tabs. One keeps the raw copy untouched. The other is where you work.',
        board: {
          title: 'A clean sheet',
          lines: [
            'Tab 1, raw: paste the download, change nothing',
            'Tab 2, work: one row per figure',
            'Columns: measure, place, estimate, margin, source',
            'Add a note row: table, year, date you accessed it',
          ],
        },
      },
      { say: 'Why the raw tab? If a number looks wrong later, you can check your work against the original. Without it, you can only trust your memory.' },
      {
        say: 'Now compute with formulas, not by hand. If you type a ratio by hand and the input changes, the answer silently goes wrong.',
        board: {
          title: 'Formulas for your sheet',
          lines: [
            'Ratio: =B2/C2 (women’s median ÷ men’s median)',
            'Share: =B3/B4 (part ÷ whole), format as a percent',
            'Gap: =1-B5, format as a percent',
            'Label the unit in the column header',
          ],
        },
      },
      {
        solve: {
          title: 'The county ratio',
          prompt: 'Practice figures: a county’s median earnings are $38,400 for women and $47,000 for men. What is the ratio of women’s to men’s median earnings? Two decimals.',
          answer: 0.82,
          tolerance: 0.005,
          hints: [
            'In the sheet this is =women ÷ men.',
            '38,400 ÷ 47,000 is a little over 0.8.',
          ],
          solution: '38,400 ÷ 47,000 = 0.817, about 0.82. Women’s median earnings are about 18 percent below men’s, with men as the base.',
        },
      },
      {
        check: {
          ask: 'You compute the ratio as =C2/B2 instead of =B2/C2 and get 1.22. What went wrong?',
          replies: [
            'Nothing, 1.22 is the ratio of women to men',
            'You divided men by women: 1.22 means men earn 22% more, not the women-to-men ratio',
            'The data is broken',
            'You should round up',
          ],
          right: 1,
          why: 'The order sets the base. Men divided by women gives 1.22, which says men earn about 22 percent more than women. Check that your formula matches your sentence.',
        },
      },
      {
        solve: {
          title: 'A share',
          prompt: 'Practice figures: your county has 28,000 residents and the ACS estimates 2,100 of them are foreign-born. What percent is that? One decimal.',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Part ÷ whole: 2,100 ÷ 28,000.',
            '2,100 ÷ 28,000 = 0.075.',
          ],
          solution: '2,100 ÷ 28,000 = 0.075, so about 7.5 percent of residents are foreign-born, by this estimate.',
          after: 'Record it with its margin. A bare share looks more certain than it is.',
        },
      },
      { say: 'Do the same for your comparison place, the state. You need your local figure and the state’s, from the same table and the same year.' },
      { say: 'Watch the mixing mistakes. Do not mix a one-year figure with a five-year one. Do not mix different tables. Do not compare years that differ.' },
      {
        check: {
          ask: 'Your county figure is from the five-year ACS and the state figure is from last year’s one-year ACS. What is the problem?',
          replies: [
            'None, they are both ACS',
            'They pool different years, so the comparison is not like with like',
            'The state figure is always wrong',
            'The county figure has no margin of error',
          ],
          right: 1,
          why: 'Different survey versions cover different periods and have different precision. Compare county and state from the same product and the same year.',
        },
      },
      { say: 'Keep a log as you go: the date, the table, the year, what you changed. A good log lets a stranger repeat your work in ten minutes.' },
      { say: 'If a table will not give you what you want, narrow the plan, not the truth. Change the measure or place and write down why.' },
      { say: 'Make the sheet readable by someone else. Use plain column names, such as “Women’s median earnings,” not shorthand only you understand.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words: why keep a raw tab and use formulas instead of typing results, and what does a source line let someone do?',
          look: ['raw', 'check', 'formula', 'source', 'repeat', 'mistake'],
          model: 'A raw tab keeps the original numbers so I can check my work, and formulas recalculate when inputs change so I do not leave a wrong typed result behind. A source line with the table, year and date lets someone else find the same figures and repeat what I did.',
        },
      },
      { say: 'Next time you check the work, with margins of error and fresh eyes. For now, get the figures in and the formulas right.' },
    ],
    recap: [
      'Copy each estimate with its margin of error from the source, never from memory.',
      'Keep a raw tab untouched and a work tab with formulas, labeled units and a source line per figure.',
      'Compare like with like: the same table, the same year and the same survey version for county and state.',
      'A log of what you did lets someone else repeat it, and lets you find your own mistakes.',
    ],
    words: [
      { term: 'raw data', means: 'the original numbers exactly as downloaded, kept unchanged' },
      { term: 'formula', means: 'a spreadsheet instruction that computes a result and updates if inputs change' },
      { term: 'source line', means: 'a note giving the table, year, place and date a figure came from' },
      { term: 'geography', means: 'the place a figure covers, such as a county or a state' },
      { term: 'reproducible', means: 'documented well enough that someone else can get the same result' },
    ],
    homework: {
      deed: 'Collect your figures with margins into a two-tab sheet and compute the ratios',
      how: '1) Follow your plan and open the table on data.census.gov for your county, then for your state. 2) Paste the downloads into a tab named raw and leave it unchanged. 3) In a tab named work, make one row per figure with estimate, margin of error and a source line. 4) Use formulas to compute your ratio or share for the county and the state. 5) Write a short log of what you did. Save the sheet.',
      link: 'https://data.census.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'soc202-15',
    title: 'Your project: check and improve the brief',
    minutes: 13,
    goals: [
      'Test whether a difference is bigger than its margin of error, using the combined margin',
      'Run basic sanity checks on your own numbers and wording',
      'Get a reader’s feedback and revise an overclaim into a fair statement',
    ],
    steps: [
      {
        say: 'Step three: check and improve. Anyone can make a number look right. A careful person tries to break it before someone else does.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Is the difference bigger than the margins?',
            'Sanity checks on numbers and wording',
            'A reader, and a revision',
          ],
        },
      },
      { say: 'Your county’s women’s median earnings are lower than men’s. But each is an estimate with a margin. Is the gap real, or could it be noise?' },
      {
        say: 'The Census Bureau gives a standard way to check. For two estimates, combine their margins of error. Square each, add, and take the square root.',
        board: {
          title: 'The margin of a difference',
          lines: [
            'Women: $38,400, margin ±$2,000',
            'Men: $47,000, margin ±$3,000',
            'Difference: $8,600',
            'Margin of the difference: √(2,000² + 3,000²) ≈ $3,606',
          ],
        },
      },
      { say: 'The gap of 8,600 is more than double its margin of about 3,600. So the difference is very unlikely to be an accident of sampling.' },
      { say: 'This beats just checking whether the ranges overlap. It is a rule of thumb from Census guidance, and it assumes the two estimates are independent.' },
      {
        solve: {
          title: 'Margin of a difference',
          prompt: 'Two ACS estimates, both in percentage points, have margins of error of 3 and 4. What is the margin of error of their difference?',
          answer: 5,
          unit: 'points',
          hints: [
            'Square each margin and add them: 3² + 4².',
            '9 + 16 = 25. Take the square root.',
          ],
          solution: 'The combined margin is √(3² + 4²) = √(9 + 16) = √25 = 5 percentage points. A difference smaller than 5 points could be sampling noise.',
          after: 'Nice, a 3-4-5 triangle. The same trick works with any two margins.',
        },
      },
      {
        solve: {
          title: 'Your project’s check',
          prompt: 'Women’s median earnings are $38,400 (margin ±$2,000) and men’s $47,000 (margin ±$3,000). What is the margin of the difference, to the nearest dollar?',
          answer: 3606,
          tolerance: 10,
          unit: 'dollars',
          hints: [
            'Square 2,000 and 3,000, add them, then take the square root.',
            '4,000,000 + 9,000,000 = 13,000,000. The square root is about 3,606.',
          ],
          solution: '2,000² = 4,000,000 and 3,000² = 9,000,000. Their sum is 13,000,000, and its square root is about 3,606. The gap of $8,600 is well over that.',
        },
      },
      {
        check: {
          ask: 'A difference of 2 points has a combined margin of 5 points. What can you fairly say?',
          replies: [
            'The groups clearly differ',
            'The data cannot show a real difference, since 2 is within the margin',
            'The groups are exactly equal',
            'The survey was wrong',
          ],
          right: 1,
          why: 'A difference smaller than its margin could be sampling noise. You cannot claim a difference, and you also cannot claim the groups are equal, only that the data cannot tell.',
        },
      },
      {
        say: 'Now the sanity checks. They catch most errors before anyone else sees them.',
        board: {
          title: 'Sanity checks',
          lines: [
            'Re-add and redo every formula with a calculator',
            'Right units: dollars or percent, points or percent',
            'Right place, year and table for both figures',
            'Does the number sound plausible, or off by 10×?',
          ],
        },
      },
      { say: 'Then check your words against the numbers. If your sentence says “far less,” is a ratio of 0.97 far less? Match your wording to the size.' },
      { say: 'Next, get a reader. Hand your draft to the person you named and ask them to say back, in their own words, what it claims. Do not explain it first.' },
      {
        check: {
          ask: 'Your reader says your brief shows that women are paid less because of bias. Your brief did not claim that. What should you do?',
          replies: [
            'Tell the reader they are wrong',
            'Treat it as feedback: add a limit sentence saying the data shows a gap, not cause',
            'Delete the whole brief',
            'Leave it as it is',
          ],
          right: 1,
          why: 'If a reader leaves with a claim you did not make, the draft allowed it. Adding a plain limit sentence fixes that for every later reader.',
        },
      },
      { say: 'Then revise. Cut every sentence that claims more than your numbers show. A shorter, truer brief is more persuasive than a longer, shaky one.' },
      {
        say: 'A revision pass has four moves. Do them in order, and read the page aloud once at the end.',
        board: {
          title: 'A revision pass',
          lines: [
            'Cut any sentence that claims more than the numbers',
            'Replace vague words with the numbers themselves',
            'Put the limit where a reader will see it',
            'Read it aloud: does it say what you mean?',
          ],
        },
      },
      { say: 'Keep a short list of what you changed and why. That list is also a good answer in an interview later: “Here is a mistake I caught.”' },
      { note: { prompt: 'Write down two checks you ran on your numbers and one thing a reader got wrong about your draft.', example: 'I recomputed the ratio and checked the year matched. My reader thought I was blaming employers, so I added a limit sentence.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Revise an overclaim',
          kind: 'write',
          prompt: 'The draft says, “Women in my county earn far less than men because employers are biased.” Rewrite it in 3 to 5 sentences using the figures from this lesson: $38,400 and $47,000, with margins. State the gap and what the data cannot show.',
          starter: 'Women in my county earn far less than men because employers are biased.',
          tests: [
            { name: 'Gives both medians (38,400 and 47,000)', uses: '38,400', flags: 'i' },
            { name: 'Says the gap is larger than the margins', uses: 'margin|larger than|beyond|more than|outside', flags: 'i' },
            { name: 'Says the data cannot show cause', uses: 'cannot show|can’t show|does not show|doesn’t show|not show why|not explain|cause|why', flags: 'i' },
            { name: 'Names the source or survey', uses: 'census|acs|american community', flags: 'i' },
            { name: 'Does not blame employers as fact', lacks: 'because employers|because of bias|employers are biased', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'State the finding with its source: women’s median earnings were $38,400 and men’s $47,000, a gap of $8,600, per the ACS five-year estimates.',
            'Say the gap is larger than its margin of about $3,600, then say the numbers describe the gap but cannot show why it exists.',
          ],
          solution: 'In my county, women’s median earnings were $38,400 and men’s were $47,000, according to the American Community Survey five-year estimates. The gap of $8,600 is well beyond the combined margin of error of about $3,600, so it is unlikely to be a sampling accident. These figures describe the difference but cannot show why it exists. Explaining it would need other evidence, such as jobs, hours and hiring practices.',
          review: 'Check that both figures are exact, that the gap is compared with the combined margin, that the source is named, and that cause is left open rather than asserted. The tone should be calm.',
          after: 'The gap is stated plainly and the cause is left open. That is the shape of a trustworthy finding.',
        },
      },
      { say: 'Next time you finish and show it, then see how to put it on a résumé and in a conversation.' },
    ],
    recap: [
      'To test a difference, combine margins: square each, add, and take the square root. If the gap is bigger, it is unlikely to be noise.',
      'A difference smaller than its margin cannot show a real gap, and cannot show equality either.',
      'Sanity checks: redo formulas, check units, place and year, and ask whether the number is plausible.',
      'Ask a reader to say back what your brief claims. Fix any claim they heard that you did not make.',
    ],
    words: [
      { term: 'combined margin', means: 'the margin of a difference: the square root of the sum of the squared margins' },
      { term: 'sampling noise', means: 'chance variation in an estimate because only some people were asked' },
      { term: 'sanity check', means: 'a quick test that a result is plausible and consistent' },
      { term: 'feedback', means: 'a reader’s reaction, used to improve the work' },
      { term: 'revision', means: 'changing a draft to make it clearer, truer or shorter' },
    ],
    homework: {
      deed: 'Check your project numbers, get one reader’s feedback and revise your draft',
      how: '1) Write a first draft of your brief: the finding in two or three sentences. 2) Compute the combined margin of your main difference and note whether the gap is larger. 3) Do the four sanity checks and write what you found. 4) Give the draft to your reader without explaining it and ask them to say back what it claims. 5) Revise and keep both versions.',
      link: 'https://www.census.gov/programs-surveys/acs',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'soc202-16',
    title: 'Your project: finish, show and use it',
    minutes: 13,
    goals: [
      'Assemble a one-page brief with a headline finding, a simple chart and a source line',
      'Present it to a real person and ask for one reaction',
      'Describe the project honestly on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'The last step: finish and show it. A good analysis nobody sees does little good. Today you put it on one page and decide how to use it.',
        board: {
          title: 'Lesson 16: Finish, Show and Use It',
          lines: [
            'The one-page brief',
            'Showing it to a real person',
            'Résumé, portfolio, interview, what next',
          ],
        },
      },
      {
        say: 'One page, built the same way every time. People read the top and the chart first, so those carry the weight.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Headline: the finding, in one plain sentence',
            'Three key numbers, each with its margin of error',
            'One simple chart, labeled',
            'A claim, evidence, limit paragraph, and a source line',
          ],
        },
      },
      { say: 'Your headline states what the data shows, not a feeling. “Women’s median earnings in Lane County are 18 percent below men’s” beats “Pay is unfair.”' },
      { say: 'Your chart should be the simplest that works. For two numbers, a bar chart with two bars is enough. Label the bars, the unit and the year.' },
      {
        say: 'Charts can mislead without a single wrong number. Know the traps so you do not fall into one.',
        board: {
          title: 'Chart traps',
          lines: [
            'Bars should start at zero, or differences look bigger',
            'Label units and the year on the chart',
            'Show margins of error where you can',
            'Do not use a chart to say more than the numbers do',
          ],
        },
      },
      {
        check: {
          ask: 'A bar chart of $38,400 and $47,000 starts its axis at $37,000. Why is that a problem?',
          replies: [
            'It uses the wrong colors',
            'It makes the women’s bar look tiny, which exaggerates the gap',
            'It hides the dollar sign',
            'It adds a margin of error',
          ],
          right: 1,
          why: 'Bars show size by their length, so they should start at zero. A cut axis makes a small difference look huge, a quiet way to overclaim.',
        },
      },
      { say: 'The source line goes at the bottom, small but complete: the survey, the table, the year, the place and the date you accessed it.' },
      { say: 'Then the limit sentence, which you wrote in lesson fifteen. It tells the reader what the numbers cannot show. Put it where they will not miss it.' },
      {
        say: 'Show it to your named reader. Hand it over, say nothing, and watch. Then ask one question.',
        board: {
          title: 'Showing it',
          lines: [
            'Give it to your real reader, in person or by email',
            'Say nothing at first, and let them read',
            'Ask: “What is the main thing this says?”',
            'Ask: “What would you do with it?”',
          ],
        },
      },
      {
        check: {
          ask: 'After reading your brief, your reader says it surprised them and asks what the limit means. What is your best move?',
          replies: [
            'Argue until they agree',
            'Explain it kindly, and rewrite that sentence so the next reader does not need to ask',
            'Remove the limit sentence',
            'Say it was obvious',
          ],
          right: 1,
          why: 'A question about the limit shows the sentence was unclear. Rewriting it helps every later reader, which is the point of testing with a real person.',
        },
      },
      { say: 'Now use it. Your project is a real piece of work, so you can name it. The trick is to be honest about size and to be specific.' },
      {
        say: 'A résumé bullet has a pattern: a strong verb, what you did, how, and the result. Keep it to one line or two.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what + method + result',
            'Analyzed ACS five-year data for a county brief',
            'Compared earnings by sex, with margins of error',
            'Shared a one-page brief with a library director',
          ],
        },
      },
      { say: 'Do not inflate it. “Led a research study” overstates a one-page brief. “Analyzed Census data and wrote a brief” is accurate, and accurate is strong.' },
      {
        check: {
          ask: 'Which résumé line is the most accurate and specific?',
          replies: [
            'Expert in sociological research',
            'Analyzed ACS earnings data for one county and wrote a brief for a library director',
            'Did a big research project on inequality',
            'Responsible for community data',
          ],
          right: 1,
          why: 'It names the data, the task and the audience, and it claims only what you did. The others are vague or inflated.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, what you set out to do, what you did and what happened. Include a mistake you caught.' },
      { say: 'Keep a portfolio folder with the brief, the sheet with its sources and your log. When someone asks to see your work, you can send it in a minute.' },
      { say: 'For next steps: SOC 203, Social Research Methods, teaches surveys and interviews in depth. SOC 201 covers the problems these gaps connect to.' },
      {
        lab: {
          title: 'Judge the finished pages',
          at: 0,
          intro: 'Come to the demonstration table. Priyanka has three finished briefs from other students. Choose what you would be proud to hand to a reader.',
          steps: [
            {
              do: 'Read the first headline',
              ask: 'Which headline is best for a brief?',
              replies: [
                'Our county has a pay crisis',
                'Women’s median earnings in Hill County are 82% of men’s (ACS, 2018–2022)',
                'Inequality is everywhere',
              ],
              right: 1,
              why: 'It states a specific finding with its source and period. The others are slogans that give a reader nothing to check.',
            },
            {
              do: 'Look at the chart',
              ask: 'The chart has two bars, one labeled with its dollar value and year, and an axis starting at zero. What is the verdict?',
              replies: [
                'Sound: clear labels, honest axis',
                'Misleading because it has labels',
                'Too simple to use',
              ],
              right: 0,
              why: 'Labeled units, a zero baseline and only two bars make the gap easy to see without exaggeration.',
            },
            {
              do: 'Read the closing line',
              see: 'The brief ends: “These figures describe a gap but cannot show its cause. Source: ACS 5-year, table B20017, Hill County, accessed Dec. 5.”',
            },
            {
              do: 'Judge the ending',
              ask: 'What does that closing line do well?',
              replies: [
                'States the limit and the source so a reader can check the work',
                'Makes the brief longer',
                'Hides the numbers',
              ],
              right: 0,
              why: 'A limit and a complete source line let a reader trust the page and verify it, which is what a good brief must allow.',
            },
          ],
          record: 'In your own words: what one change would most improve your own brief before you show it?',
          after: 'Clear headline, honest chart, stated limit, complete source. Do those four and the page works.',
        },
      },
      { explain: { ask: 'In your own words: how would you describe this project in a job interview, and which mistake would you mention?', look: ['situation', 'data', 'Census', 'margin', 'mistake', 'result', 'reader'], model: 'I wanted to understand an earnings gap in my county, so I used Census ACS data, computed the ratio with margins of error, and wrote a one-page brief for a library director. I caught that my first draft implied a cause the data could not show, and added a limit sentence. My reader understood it and asked for the sheet.' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        code: {
          title: 'Name your project',
          kind: 'write',
          prompt: 'Write one résumé bullet (one or two sentences), then a 2 to 3 sentence interview answer about your project. Be accurate: name the data, what you did and the reader. Mention one thing you checked or fixed.',
          starter: 'Did research on inequality.',
          tests: [
            { name: 'Names the data (Census, ACS)', uses: 'census|acs|american community', flags: 'i' },
            { name: 'Names what you did (analyzed, compared, computed, wrote)', uses: 'analy|compar|comput|calculat|wrote|built', flags: 'i' },
            { name: 'Names a reader or audience', uses: 'director|council|teacher|classmate|friend|reader|librar|neighbor|brief for|audience', flags: 'i' },
            { name: 'Mentions a check or fix (margin, checked, caught, revised, fixed)', uses: 'margin|checked|caught|revis|fix|corrected|feedback', flags: 'i' },
            { name: 'Does not inflate (led, expert, groundbreaking)', lacks: 'expert|groundbreaking|led a|pioneer|revolution', flags: 'i' },
            { name: '3 to 5 sentences', sentences: [3, 5] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'The bullet: a verb, the data, the method and the result, such as analyzing ACS data on earnings and writing a one-page brief for your reader.',
            'The answer: say what you wanted to find out, what you did, and a mistake you caught, such as a claim about cause your data could not show.',
          ],
          solution: 'Analyzed ACS five-year Census data on earnings by sex for one county, tested the gap against its margins of error, and wrote a one-page brief for a library director. In an interview I would say that I wanted to understand a local earnings gap, so I pulled the figures into a spreadsheet and computed the ratio. I caught that my first draft implied a cause the data could not show, so I added a limit sentence and checked my numbers again. My reader understood the finding and asked for the sheet.',
          review: 'The bullet should be accurate, specific and modest. The interview answer should tell a short story with the data, the work, a real fix and the audience. Penalize inflated words and vague claims.',
          after: 'Accurate, specific and honest. That is how to talk about real work.',
        },
      },
      { say: 'That finishes the unit and this class’s practice. You now have a brief you made yourself. Keep it, show it, and keep asking how a number was made.' },
    ],
    recap: [
      'A one-page brief has a plain headline, three key numbers with margins, one honest chart, a limit paragraph and a full source line.',
      'Bars should start at zero. Label units and years, and never let a chart say more than the numbers do.',
      'Show it to your real reader, say nothing, and ask what the main point is. Fix whatever they misread.',
      'Describe the work accurately on a résumé and in interviews: the data, what you did, the audience and a fix you made.',
    ],
    words: [
      { term: 'headline', means: 'the one-sentence finding that opens a brief' },
      { term: 'baseline', means: 'the starting value of a chart’s axis, which should be zero for bars' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé bullet', means: 'a short line naming a strong verb, what you did, how and the result' },
      { term: 'audience', means: 'the people a piece of work is made for' },
    ],
    homework: {
      deed: 'Finish your one-page brief, show it to your reader and write your résumé line',
      how: '1) Build the page: a plain headline, three numbers with margins, a two-bar chart that starts at zero with labeled units and year, a claim, evidence and limit paragraph, and a full source line. 2) Show it to your named reader without explaining, and ask what the main point is and what they would do with it. 3) Write what they said and one change you made. 4) Write one résumé bullet and a 3-sentence interview answer. 5) Save the page, the sheet and your notes in a portfolio folder.',
      link: 'https://www.census.gov/data/data-tools.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which pair is described correctly?',
    replies: [
      'Race is mostly claimed from inside; ethnicity is mostly assigned from outside',
      'Ethnicity is shared ancestry and culture; race is a social category based on traits seen as physical',
      'Race is shared culture; ethnicity is skin color',
      'They are two names for the same biological fact',
    ],
    right: 1,
    why: 'Ethnicity is about shared ancestry, culture and language, and is mostly claimed. Race is a category society assigns, based on traits seen as physical.',
  },
  {
    ask: 'The 1930 Census listed “Mexican” as a race and the 1940 Census did not. What does this best show?',
    replies: [
      'Mexican Americans changed biologically',
      'The 1930 form was misread',
      'Race is entirely imaginary and has no effects',
      'Racial categories are drawn by officials and can be redrawn',
    ],
    right: 3,
    why: 'The people did not change. The category did. That is what social construction means, and it does not mean the categories have no effects.',
  },
  {
    ask: 'A teacher privately holds a stereotype about girls and math, but grades every student by the same answer key. In Merton’s terms she is…',
    replies: [
      'An active bigot',
      'An all-weather liberal',
      'Prejudiced but not discriminating',
      'A fair-weather liberal',
    ],
    right: 2,
    why: 'She holds a prejudice, but a fair process keeps it from becoming action. Prejudice without discrimination is Merton’s timid bigot.',
  },
  {
    ask: 'A bank in the 1930s refuses loans to a whole neighborhood outlined in red on a map, mostly because of who lives there. This is called…',
    replies: [
      'Zoning',
      'Redlining',
      'Naturalization',
      'Symbolic ethnicity',
    ],
    right: 1,
    why: 'Redlining denied loans and services to outlined neighborhoods. Because home ownership built family wealth, its effects outlasted the 1968 Fair Housing Act.',
  },
  {
    ask: 'An employer’s hiring test screens out far more Black applicants and has no link to job performance. Under the idea from Griggs v. Duke Power, this can be…',
    replies: [
      'Fine, because no one intended harm',
      'Only a stereotype',
      'Impossible to challenge in court',
      'Illegal under disparate impact, even without intent',
    ],
    right: 3,
    why: 'Griggs held that a test with unequal effects and no job relation can violate the law without proof of bad intent.',
  },
  {
    ask: 'In an audit study, 9% of résumés with one set of names get callbacks and 6% with another. About how much more is that?',
    replies: [
      'About 3% more',
      'About 33% more',
      'About 50% more',
      'About 67% more',
    ],
    right: 2,
    why: 'Take the difference, 3 points, and divide by the smaller rate: 3 ÷ 6 = 0.5, so about 50 percent more.',
  },
  {
    ask: 'Women’s median weekly pay in a field is $900 and men’s is $1,200. Which statement is right?',
    replies: [
      'Women earn 75 cents per dollar, a 25% gap',
      'The pay gap is 75%',
      'Women earn 125% of what men earn',
      'Women earn 25 cents per dollar',
    ],
    right: 0,
    why: '$900 ÷ $1,200 = 0.75, so 75 cents per dollar. The gap is the rest, 25%. Ratio and gap are different numbers.',
  },
  {
    ask: 'A study finds apparent mothers get lower pay offers than equally qualified applicants who seem to be non-mothers, while apparent fathers do not. This is the…',
    replies: [
      'Glass escalator',
      'Second shift',
      'Disparate impact',
      'Motherhood penalty',
    ],
    right: 3,
    why: 'The motherhood penalty is the lower rating and pay mothers receive. Fathers in the same experiment were not penalized.',
  },
  {
    ask: 'Two children arrive in the U.S. in the same year and end up on very different paths. Which idea says the setting they land in shapes their path?',
    replies: [
      'Classic assimilation',
      'Segmented assimilation',
      'Symbolic ethnicity',
      'The glass escalator',
    ],
    right: 1,
    why: 'Segmented assimilation (Portes and Zhou) holds that school, neighborhood, community and money shape where newcomers end up. Classic assimilation expects one road toward the mainstream.',
  },
  {
    ask: 'Priya was born in Mumbai and moved to the U.S. at age 20. Her daughter was born in Ohio. Which description is standard?',
    replies: [
      'Priya is second generation and her daughter is first',
      'Both are second generation',
      'Priya is first generation and her daughter is second',
      'Neither belongs to a generation',
    ],
    right: 2,
    why: 'Sociologists usually count the foreign-born as first generation and their U.S.-born children as second.',
  },
  {
    ask: 'Women’s median pay is 80 percent of men’s in a field. Using women as the base, about how much more do men earn?',
    replies: [
      'About 20 percent more',
      'About 25 percent more',
      'About 80 percent more',
      'About 125 percent more',
    ],
    right: 1,
    why: 'Men’s pay divided by women’s is 1 ÷ 0.80 = 1.25, so men earn 25 percent more. “20 percent less” and “25 percent more” describe the same gap from different bases.',
  },
  {
    ask: 'A group’s unemployment rate falls from 10 percent to 7 percent. Which statement is correct and clear?',
    replies: [
      'It fell by 3 percent and by 30 points',
      'It fell by 7 percentage points',
      'It fell by 10 percentage points',
      'It fell by 3 percentage points, which is 30 percent lower',
    ],
    right: 3,
    why: 'The difference between two rates is 3 points. Compared with the starting 10 percent, that is 30 percent lower. Saying “points” avoids confusion.',
  },
  {
    ask: 'A poll of 1,000 adults finds 51 percent favor a measure and 49 percent oppose it, with a margin of error of ±3 points. What is a fair conclusion?',
    replies: [
      'The result is too close to call a winner',
      'A clear majority favors the measure',
      'Exactly 51 percent of all adults favor it',
      'The margin of error only matters for subgroups',
    ],
    right: 0,
    why: 'A two-point lead is within the ±3 margin, so the true result could be on either side. The margin matters for the whole sample as well as for subgroups.',
  },
  {
    ask: 'A company pays the same salary for each job, but women mostly hold the lower-paid job. Which statement is right?',
    replies: [
      'There can be no raw gap',
      'There is no question left to ask',
      'The raw gap comes from who holds which job, which still raises questions about hiring and promotion',
      'The adjusted gap must be large',
    ],
    right: 2,
    why: 'Equal pay inside each job makes the adjusted gap small, but the raw gap is large because of job mix. The next question is how people ended up in those jobs.',
  },
  {
    ask: 'A hiring step selects 12 of 40 Group X applicants and 18 of 40 Group Y applicants. What is Group X’s impact ratio, and what does it suggest?',
    replies: [
      '0.67, below 0.80, so the step deserves a closer look',
      '0.67, above 0.80, so there is nothing to examine',
      '0.30, which proves discrimination',
      '1.50, which favors Group X',
    ],
    right: 0,
    why: 'Group X’s rate is 12 ÷ 40 = 0.30 and Group Y’s is 18 ÷ 40 = 0.45. 0.30 ÷ 0.45 = 0.67, below the four-fifths guideline of 0.80. It is a flag, not proof.',
  },
  {
    ask: 'An ACS estimate says 40 residents speak a language at home, with a margin of error of ±55. How should an analyst treat it?',
    replies: [
      'As exactly 40 residents',
      'As proof that no one speaks it',
      'As a firm figure because it is a Census number',
      'As unreliable, since the margin is larger than the estimate',
    ],
    right: 3,
    why: 'With a margin bigger than the estimate, the true count could be near zero or well above 40. Check a larger area or the five-year data before relying on it.',
  },
  {
    ask: 'A coworker tells you about being talked over in meetings and says, “Please keep this secret.” What is the best reply?',
    replies: [
      'Promise to tell no one, ever',
      'Tell them it is probably nothing',
      'Thank them, say you may need to involve HR, and promise to tell them first',
      'Confront the other person the same day',
    ],
    right: 2,
    why: 'A manager may be required to report certain concerns. Being honest about that and keeping the person informed protects their trust and follows the rules.',
  },
  {
    ask: 'Which sentence is a fair claim on a hard topic?',
    replies: [
      'In 2022 in one county, women’s median earnings were 82% of men’s (ACS), and the data cannot show why',
      'Everyone knows women always earn less',
      'Studies prove the pay gap is a myth',
      'Gender causes the pay gap',
    ],
    right: 0,
    why: 'It names the groups, the measure, the place, the year and a source, and it states what the data cannot show. The others use absolutes or claim cause without evidence.',
  },
  {
    ask: 'Women’s and men’s median earnings in your county differ by $8,600, and the combined margin of error is about $3,600. What is the best reading?',
    replies: [
      'The gap is probably a sampling accident',
      'The gap proves employers discriminate',
      'The gap is larger than its margin, so it is unlikely to be noise, though the data cannot show its cause',
      'No conclusion is possible from any Census data',
    ],
    right: 2,
    why: 'A difference well beyond its combined margin is unlikely to be sampling noise. That says the gap exists in the estimates, not why it exists.',
  },
  {
    ask: 'Which résumé line best describes a one-page community brief you made from Census data?',
    replies: [
      'Expert in sociological research methods',
      'Led a groundbreaking study of inequality',
      'Responsible for community data',
      'Analyzed ACS data on earnings by sex for one county and wrote a one-page brief for a library director',
    ],
    right: 3,
    why: 'It names the data, the task and the reader, and claims only what was done. The others are vague or inflated, and an interviewer will ask questions they cannot answer.',
  },
];

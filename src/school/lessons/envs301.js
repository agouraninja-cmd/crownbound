// ENVS 301 — Environmental Policy & Law. Professor Bram Haverkamp, the Compass
// Room (the Hall of Natural Sciences). Why markets and rules protect the
// environment, the big U.S. laws (air, water, endangered species, NEPA), how a
// regulation is made and enforced, and cost-benefit analysis with environmental
// justice. Stations: 0 the demonstration table (the pond of beads: the commons),
// 1 the stream table (a pipe and the runoff: point and nonpoint sources).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'envs301-1',
    title: 'Why markets and rules protect the environment',
    minutes: 13,
    goals: [
      'Explain an externality and why a market ignores it',
      'Describe the tragedy of the commons and how communities escape it',
      'Compare a rule, a tax and a tradable permit for cutting pollution',
    ],
    steps: [
      {
        say: "Welcome back to the Compass Room. Today we leave the stream for the question under every environmental law: why does anyone need one?",
        board: {
          title: 'ENVS 301 · Lesson 1: Why markets and rules?',
          lines: [
            'Prices leave out some costs: externalities',
            'Shared resources get overused: the commons',
            'Tools: standards, taxes, tradable permits, liability',
            'Every tool trades cost against certainty',
          ],
        },
      },
      { say: 'Markets are good at many things. A price tells a farmer what to grow. But a price carries only the costs that the buyer or seller pays.' },
      {
        say: 'A cost that lands on a third person who was never in the deal is an externality. A mill that dumps waste into a river is the classic case.',
        board: {
          title: 'Externality',
          lines: [
            'A cost (or benefit) of a deal that falls on someone outside it',
            'Mill sells paper at $10, spends $6 to make it',
            'River damage downstream: $5 a unit, paid by others',
            'True cost is $11, but the mill sees only $6',
          ],
        },
      },
      { say: 'With no one to bill, the mill makes more paper, and more waste, than if it paid the whole cost. Nobody has to be wicked. The price is simply wrong.' },
      {
        check: {
          ask: 'A power plant’s smoke drifts to a town that buys none of its electricity and gets asthma cases. Which word fits that cost?',
          replies: ['A subsidy', 'An externality', 'A public good'],
          right: 1,
          why: 'The town pays a cost of a deal it was not part of. That is an externality. A subsidy is a payment to a producer, and a public good is something everyone can use without paying.',
        },
      },
      { say: 'The second problem is shared resources. Fish in the ocean, groundwater, air. Nobody owns them, so nobody has a reason to hold back.' },
      {
        say: 'In 1968 Garrett Hardin called it the tragedy of the commons. Each herder keeps the whole gain of one more cow, and the lost grass is shared.',
        board: {
          title: 'The commons',
          lines: [
            'A shared resource that no one owns or guards',
            'Each user: the whole gain from taking more',
            'The cost of overuse: split among everyone',
            'Result: each acts sensibly, and the group loses',
          ],
        },
      },
      { say: 'You can feel it in a shared fridge or a shared parking lot. Try it with fish: here is a bowl, four fishers and a rule you can change.' },
      {
        lab: {
          title: 'The pond of beads',
          at: 0,
          intro: 'Come to the demonstration table. Here is a bowl of beads that stand for fish, and four of us who share it.',
          steps: [
            {
              do: 'Set up the pond',
              see: 'A bowl holds 24 beads. Four fishers may each take as many as they like each season. At season end whatever is left doubles, up to a top of 24.',
            },
            {
              do: 'Run a season at 3 each',
              see: 'Twelve beads are taken and twelve are left. They double back to 24. The pond is full again, and everyone ate well.',
            },
            {
              do: 'Run a season where each takes 4',
              see: 'Each fisher feels they took only a little more. Sixteen taken, eight left, which double to 16. The pond no longer refills to the top.',
            },
            {
              do: 'Try 4 each again',
              ask: 'The pond holds 16 and each of four takes 4. What is left to double?',
              replies: [
                'Nothing; the pond is emptied and cannot recover',
                '16, so the pond refills',
                'Eight, which double to 16 again',
              ],
              right: 0,
              why: 'Four fishers at 4 each take all 16. Zero doubles to zero. A harvest that looked only a bit too high collapsed the stock.',
            },
            {
              do: 'Replay with a limit of 3 each, and a monitor',
              see: 'The monitor checks each fisher. The pond stays at 24. The cost is paying the monitor, and every fisher still wishes for one more bead.',
            },
            {
              do: 'Ask why no one stopped alone',
              ask: 'Why did no single fisher hold back at 3 voluntarily?',
              replies: [
                'Fishers are simply greedy people',
                'One extra bead is all theirs, but the loss is split four ways',
                'Beads cost nothing to take',
              ],
              right: 1,
              why: 'The gain from taking more is private, and the harm is shared. Each person’s best move, taken together, empties the pond. That is the tragedy of the commons.',
            },
          ],
          record: 'In your own words: how is the pond like a river that many factories dump into?',
          after: 'Not every commons collapses. Elinor Ostrom won a 2009 Nobel Prize for showing communities with clear rules and monitoring often manage them well.',
        },
      },
      { say: 'So what do we do? Governments have four main tools for pollution, and each makes a different trade.' },
      { say: 'A standard is a rule everyone follows. A tax prices each unit. A tradable permit sets a cap firms can trade. Liability bills the polluter after harm.' },
      {
        say: 'Each tool makes a different trade. Look at what each one guarantees, and what it leaves to chance.',
        board: {
          title: 'Four policy tools',
          lines: [
            'Standard: "no more than X"; certain, but the same for all',
            'Tax: a price per ton; cost is certain, the amount is not',
            'Cap and trade: a total cap, firms trade permits',
            'Liability: pay for harm done; works only if you can prove it',
          ],
        },
      },
      { say: 'The U.S. Acid Rain Program, from the 1990 Clean Air Act Amendments, capped sulfur dioxide from power plants and let them trade. It worked well.' },
      { say: 'The idea is that cutting is cheap for some firms and costly for others. Let the cheap cutters cut more, and the whole job costs less. Try it.' },
      {
        solve: {
          title: 'The gains from trading',
          prompt: 'Two plants must together cut 100 tons. Plant A cuts for $20 a ton, Plant B for $50 a ton. If each is ordered to cut 50 tons, the total cost is $3,500. How many dollars are saved if A cuts all 100 tons instead?',
          answer: 1500,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Equal rule: A cuts 50 × $20 and B cuts 50 × $50. Add them.',
            'Equal rule costs $1,000 + $2,500 = $3,500. If A cuts all 100: 100 × $20 = $2,000. Subtract.',
          ],
          solution: 'Equal rule: 50 × $20 + 50 × $50 = $1,000 + $2,500 = $3,500. If A cuts all 100: 100 × $20 = $2,000. The saving is $3,500 − $2,000 = $1,500. (This assumes a flat cost per ton and that A can cut 100.)',
          after: 'In a real permit market B would pay A to cut its share. Both come out ahead, and the total cut is the same.',
        },
      },
      {
        check: {
          ask: 'A cap-and-trade system sets a total cap and lets firms buy and sell permits. What is its main advantage over giving every firm the same standard?',
          replies: [
            'Firms with cheap cuts cut more, so the cap is met at a lower total cost',
            'It guarantees every factory pollutes less than before',
            'It needs no monitoring',
          ],
          right: 0,
          why: 'The total is capped, but firms that can cut cheaply sell permits to those who cannot. That lowers total cost. It still needs careful monitoring, and an individual plant may emit more than before.',
        },
      },
      {
        check: {
          ask: 'A town’s well draws from an aquifer many farms share, and the water table has dropped for years. Which fits best?',
          replies: [
            'An externality, because a well is private',
            'A shared resource where each user’s gain is private and the loss is shared',
            'A public good, which cannot be overused',
          ],
          right: 1,
          why: 'An aquifer is a common-pool resource. Each farm gets the full benefit of pumping while the falling water table hurts all of them. Groundwater is used up by use; a public good is not.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why will a profit-seeking firm produce too much pollution unless something changes?',
          look: ['externality', 'cost', 'price', 'others', 'pays'],
          model: 'Pollution harms other people, so the firm does not pay that cost and it is not in its price. The firm sees only its own costs, so it makes more than it would if it paid the full cost. A rule, tax or permit puts the missing cost back in.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the laws that actually did this. Air, water, endangered species, and the one that makes agencies look before they leap.' },
    ],
    recap: [
      'An externality is a cost that lands on people outside a deal, so the price leaves it out.',
      'In a commons each user keeps the gain and shares the loss, so shared resources get overused.',
      'The tools are standards, taxes, tradable permits and liability, and each trades cost against certainty.',
      'Cap and trade meets a cap at lower cost, because cheap cutters cut more.',
    ],
    words: [
      { term: 'externality', means: 'a cost or benefit of a deal that falls on someone outside it' },
      { term: 'commons', means: 'a shared resource nobody owns, like fish or groundwater' },
      { term: 'standard', means: 'a rule that limits how much of a pollutant may be released' },
      { term: 'cap and trade', means: 'a total limit on emissions with permits that firms can trade' },
      { term: 'liability', means: 'legal responsibility to pay for harm you caused' },
    ],
    homework: {
      deed: 'Find three externalities in one day of your life',
      how: 'Over one day, list three things you bought or did that put a cost on someone else: for each say who pays, how, and what tool (standard, tax, permit or liability) could put that cost back. Then pick the one you think a tool would fix best and explain in two sentences what tool and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'envs301-2',
    title: 'The big laws: air, water, endangered species',
    minutes: 14,
    goals: [
      'Say what the Clean Air Act, Clean Water Act and Endangered Species Act each do',
      'Tell a point source from a nonpoint source and who regulates each',
      'Explain what NEPA requires, and what it does not',
    ],
    steps: [
      {
        say: 'In 1969 the Cuyahoga River in Cleveland caught fire, and an oil well off Santa Barbara spilled for days. The country was paying attention.',
        board: {
          title: 'ENVS 301 · Lesson 2: The big laws',
          lines: [
            'NEPA 1969/70: look before you leap',
            'Clean Air Act 1970 · Clean Water Act 1972',
            'Endangered Species Act 1973',
            'All passed by Congress; carried out by agencies',
          ],
        },
      },
      { say: 'Earth Day was April 22, 1970. That year Congress passed the modern Clean Air Act. The Environmental Protection Agency opened its doors in December.' },
      { say: 'Remember the pattern: Congress writes a law, an agency like the EPA writes the detailed rules, and states often run the program day to day.' },
      {
        say: 'The Clean Air Act is built on health. EPA sets national air quality standards for six common pollutants. Each state must plan how to meet them.',
        board: {
          title: 'Clean Air Act (1970; big 1990 update)',
          lines: [
            'Six criteria pollutants: ozone, particulates, carbon monoxide,',
            'lead, sulfur dioxide, nitrogen dioxide',
            'Standards protect health (primary) and welfare (secondary)',
            'States write plans; areas that miss are "nonattainment"',
            'EPA also sets vehicle and toxic-air standards',
          ],
        },
      },
      { say: 'The law has EPA set each standard on health grounds. The courts have held it may not weigh industry’s cost in that step. That choice still matters.' },
      {
        check: {
          ask: 'A county’s air has more ozone than the national health standard allows. What is that county called under the Clean Air Act?',
          replies: ['A nonattainment area', 'An attainment area', 'A criteria zone'],
          right: 0,
          why: 'A place that does not meet a national standard is a nonattainment area, and its state must write a plan with tighter rules to get under it. An attainment area already meets the standard.',
        },
      },
      {
        say: 'The Clean Water Act aims at water that is fishable and swimmable. Its central rule: no pollutant from a pipe into U.S. waters without a permit.',
        board: {
          title: 'Clean Water Act (1972)',
          lines: [
            'Point source: a pipe, a ditch, a discrete outlet',
            'NPDES permit: limits + monitoring + reporting',
            'Nonpoint source: runoff from farm fields and open land',
            'Section 404: Army Corps permit to dredge or fill wetlands',
          ],
        },
      },
      { say: 'The key words are point source. A pipe can be permitted and inspected. Runoff from ten thousand fields has no pipe, and the law reaches it weakly.' },
      { say: 'One catch: a city’s storm sewers gather street runoff into pipes, so most cities need stormwater permits too. Farm runoff is exempt by law.' },
      {
        lab: {
          title: 'A pipe and the runoff',
          at: 1,
          intro: 'Come to the stream table. We have a pretend factory pipe and a pretend farm field. Both pollute, and the law treats them very differently.',
          steps: [
            {
              do: 'Open the pipe into the stream',
              see: 'A thin stream of blue dye enters the sand channel from a single tube. You can point to exactly where it enters and measure how much.',
            },
            {
              do: 'Sprinkle dyed water over the whole slope',
              see: 'Red dye in rain-like droplets spreads over the whole sand field, soaks in, and seeps into the stream along its entire length. There is no single place to point to.',
            },
            {
              do: 'Decide which one fits a discharge permit',
              ask: 'Which of the two would normally get a Clean Water Act (NPDES) discharge permit?',
              replies: [
                'The red dye spread across the slope',
                'The blue dye from the single tube',
                'Neither; the law covers neither',
              ],
              right: 1,
              why: 'A discrete pipe is a point source, so the polluter needs a permit with limits and reporting. Diffuse runoff is a nonpoint source and is handled mostly through state programs and voluntary measures.',
            },
            {
              do: 'Ask which is easier to catch',
              see: 'The pipe can be sampled at the end, checked for limits, and the owner held to account. The field has to be managed with practices such as buffers and cover crops.',
            },
            {
              do: 'Predict what the cleanup looks like',
              ask: 'Farm runoff is a leading source of nutrient pollution in many places. What tool fits it best?',
              replies: [
                'A single end-of-pipe permit',
                'Nothing can be done',
                'Practices and incentives on thousands of fields, plus limits on the water body as a whole',
              ],
              right: 2,
              why: 'There is no pipe to put a limit on. States set a cap on the total pollutant the water can take, called a TMDL, and use programs and payments to change practices across the watershed.',
            },
          ],
          record: 'In your own words: why is a nonpoint source harder to regulate than a point source?',
          after: 'Since 1972 pipe pollution has fallen a great deal. Much of what remains comes off the land, with no pipe to regulate.',
        },
      },
      { say: 'Drinking water has its own law, the Safe Drinking Water Act of 1974. EPA sets limits on contaminants, and public water systems must test and report.' },
      { say: 'The Endangered Species Act of 1973 protects plants and animals at risk of extinction. The Fish and Wildlife Service lists land and freshwater species.' },
      {
        say: 'NOAA Fisheries lists the marine ones. Here is what a listing does.',
        board: {
          title: 'Endangered Species Act (1973)',
          lines: [
            'Listed as endangered or threatened on the best science alone',
            'It is illegal to "take" a listed animal: harm, harass, kill',
            'Federal agencies must not jeopardize a listed species',
            'Critical habitat is designated; it binds federal actions only',
          ],
        },
      },
      { say: 'In 1978 the Supreme Court, in TVA v. Hill, halted a nearly finished dam over a small fish, the snail darter. Congress then added exemptions.' },
      { say: 'The National Environmental Policy Act, NEPA, is different. It sets no limits. It makes federal agencies study the effects of major actions first.' },
      {
        say: 'NEPA is about process. Here is how the study works, from the short form to the long.',
        board: {
          title: 'NEPA: look before you leap',
          lines: [
            'For a major federal action: build a road, issue a permit',
            'Environmental assessment (EA) → finding of no significant impact',
            'or a full environmental impact statement (EIS)',
            'It requires a thorough look, not the greenest choice',
          ],
        },
      },
      {
        check: {
          ask: 'A federal agency finishes a long environmental impact statement showing a highway will harm a wetland, and then builds it anyway. Did it break NEPA?',
          replies: [
            'Yes, NEPA forbids any project that harms a wetland',
            'No, because NEPA applies only to private projects',
            'Not necessarily; NEPA requires the study and honest disclosure, not a particular outcome',
          ],
          right: 2,
          why: 'NEPA is procedural: take a hard look and tell the public. Other laws, like the wetland permit, can still block the project. NEPA’s rules have changed lately, so check them.',
        },
      },
      {
        check: {
          ask: 'A federal agency plans a project that would likely push a listed fish toward extinction. What does the Endangered Species Act say?',
          replies: [
            'Nothing; the Act binds only private landowners',
            'It must not jeopardize a listed species, so it has to change or rethink the project',
            'The agency may go ahead as long as it publishes a study',
          ],
          right: 1,
          why: 'The Act binds federal agencies too: they must not jeopardize a listed species. That is why a nearly finished dam was halted over a snail darter, until Congress stepped in.',
        },
      },
      {
        note: {
          prompt: 'Make a one-line card for each law: name, year, and one thing it does. Put NEPA last, and mark the one that sets no limits.',
          example: 'NEPA 1970: agencies must study effects of big projects; sets no limits.',
        },
      },
      { pause: PAUSE },
      { say: 'The laws set the goals. Next we follow one rule from a draft to the day an inspector walks onto a site.' },
    ],
    recap: [
      'The Clean Air Act sets health-based national air standards; states write plans, and areas that miss are nonattainment.',
      'The Clean Water Act makes a discharge from a point source illegal without a permit; runoff is a nonpoint source and much harder to control.',
      'The Endangered Species Act lists species on science, bars "take," and binds federal agencies.',
      'NEPA requires federal agencies to study and disclose effects; it does not require the greenest choice.',
    ],
    words: [
      { term: 'criteria pollutant', means: 'one of six common air pollutants with a national health standard' },
      { term: 'point source', means: 'a single identifiable outlet such as a pipe or ditch' },
      { term: 'nonpoint source', means: 'diffuse pollution such as runoff from land' },
      { term: 'NPDES permit', means: 'a Clean Water Act permit that limits what a point source may discharge' },
      { term: 'take', means: 'under the Endangered Species Act: to harm, harass or kill a listed animal' },
      { term: 'EIS', means: 'environmental impact statement: the full study NEPA requires for major federal actions' },
    ],
    homework: {
      deed: 'Look up the air and water rules for your own county',
      how: 'Search for EPA’s Green Book (nonattainment areas) and find whether your county meets each air standard. Then search your state environmental agency’s website for one NPDES-permitted discharger near you. Write down the facility, the water it discharges into and one limit in its permit.',
      link: 'https://www.epa.gov/green-book',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'envs301-3',
    title: 'How regulations are made and enforced',
    minutes: 13,
    goals: [
      'Follow a rule from statute to notice and comment to the final rule',
      'Say how environmental rules are enforced, and who can sue',
      'Write a short public comment that an agency must take seriously',
    ],
    steps: [
      {
        say: 'A law like the Clean Air Act sets goals. The detail, how much of a chemical and measured how, lives in regulations. Today: where those come from.',
        board: {
          title: 'ENVS 301 · Lesson 3: Making and enforcing rules',
          lines: [
            'Congress writes a statute; an agency fills in the details',
            'Proposed rule → public comment → final rule',
            'Permits, inspections and reports',
            'Courts and citizens can hold everyone to account',
          ],
        },
      },
      { say: 'An agency may only make rules Congress has authorized. And it must follow the Administrative Procedure Act, a law from 1946 that sets the steps.' },
      {
        say: 'The central step is notice and comment. The agency publishes a proposed rule, the public can respond, and the agency must answer the important points.',
        board: {
          title: 'Rulemaking in order',
          lines: [
            '1. Statute gives the agency its authority',
            '2. Proposed rule published in the Federal Register',
            '3. Public comment period (often 30 to 60 days)',
            '4. Agency answers significant comments; final rule published',
            '5. Rule is codified in the Code of Federal Regulations',
          ],
        },
      },
      { say: 'The Federal Register is the daily paper of federal rules. The Code of Federal Regulations sorts them by subject. Title 40 is the environment.' },
      {
        check: {
          ask: 'An agency publishes a proposed rule and then, in a final rule, ignores a detailed comment that raised a serious technical flaw. What is the risk?',
          replies: [
            'None; comments are only a courtesy',
            'The comment automatically becomes law',
            'A court may strike it as arbitrary and capricious for not answering',
          ],
          right: 2,
          why: 'Under the APA a court can set aside a rule that is arbitrary and capricious. Failing to answer a significant, well-supported comment is a classic reason.',
        },
      },
      { say: 'A final rule can be challenged in court. Judges ask whether the agency followed process, had evidence, and read the statute correctly.' },
      { say: 'In 2024 the Supreme Court, in Loper Bright, ended deference to an agency’s reasonable reading of a vague law. Courts now decide what a statute means.' },
      {
        say: 'Now enforcement. Most facilities report their own emissions, and inspectors check the reports and visit. Penalties run from a letter to a prison cell.',
        board: {
          title: 'Enforcement ladder',
          lines: [
            'Inspection and review of self-reported data',
            'Notice of violation; order to fix it',
            'Civil penalty and consent decree (a court-backed deal)',
            'Criminal charges for knowing violations',
            'Citizen suits after 60 days’ notice',
          ],
        },
      },
      { say: 'Agencies often hand daily work to the states. The state runs the permits and EPA oversees it. That arrangement is called cooperative federalism.' },
      { say: 'The last rung is not the government’s. Under most major laws a citizen group can sue a violator after 60 days’ notice if the government has not acted.' },
      {
        check: {
          ask: 'A factory has dumped waste for years, still does, and reports nothing. The government has not acted. In many laws, what can a local group do?',
          replies: [
            'Give notice, wait the required period, and then sue to enforce the law',
            'Nothing; only the government may enforce',
            'Fine the factory directly',
          ],
          right: 0,
          why: 'Citizen-suit provisions let a group enforce the law when the government does not, after 60 days’ notice, for a violation still going on. A group cannot fine anyone itself; a court orders the remedy.',
        },
      },
      { say: 'Not every rule is a big one. Agencies also issue guidance, which explains how they read a rule. Guidance is not binding the way a rule is.' },
      { say: 'The public comment is the one door that is open to everyone. A comment is not a vote. Agencies count reasons, not signatures.' },
      {
        say: 'What makes a comment work: say your position, give a reason, back it with a specific fact or experience, and ask for a clear change.',
        board: {
          title: 'A comment an agency can use',
          lines: [
            'Position: support or oppose, and which part',
            'Reason: why, in one sentence',
            'Evidence: a number, a place, a source',
            'Ask: what the agency should change or keep',
          ],
        },
      },
      {
        code: {
          title: 'Write a public comment',
          kind: 'write',
          prompt: 'Imagine an agency proposes to limit soot from small foundries. Write a comment of about four to six sentences that states your position, gives a reason, includes at least one specific number or fact, and asks the agency for something.',
          starter: 'I think this rule is bad and you should not pass it.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'States a position (support, oppose or urge)', uses: '\\b(support\\w*|oppos(e|ed|es|ing|ition)|urg(e|ed|es|ing))\\b', flags: 'i' },
            { name: 'Gives a reason with because or since', uses: '\\b(because|since)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Makes a request (I ask, please or I request)', uses: '\\b(I ask|I urge|please|I request|I recommend)\\b', flags: 'i' },
          ],
          hints: [
            'Open with your position: “I support the proposed rule on soot from small foundries.”',
            'Add a reason with “because” and a specific fact, like a number from your own experience or a source. Close with a request that starts “I ask the agency to…”.',
          ],
          solution: 'I support the proposed limit on soot from small foundries. I live about 400 meters from one, and my son’s asthma has worsened since it expanded. The rule matters because fine soot goes deep into the lungs. I ask the agency to keep the stricter limit in section 3, and to require the foundry to report its emissions every year. Thank you for considering my comment.',
          review: 'A good comment has a clear position, one reason, specific evidence and a precise request. It stays civil, and it is about the rule rather than about the people.',
          after: 'Specific beats loud. A comment with a fact and a clear ask is one an agency staffer can use in the record.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does an agency have to publish a proposed rule and respond to comments before a rule becomes final?',
          look: ['public', 'comment', 'respond', 'court', 'arbitrary'],
          model: 'So the people affected can see it and raise facts or problems the agency missed, and so the agency has to give reasons. A court can overturn a final rule if the agency ignored important comments or acted arbitrarily.',
        },
      },
      { pause: PAUSE },
      { say: 'Rules cost money, and they buy cleaner air and water. Next time: how we weigh the two, and who gets left out of the weighing.' },
    ],
    recap: [
      'Congress sets the goal, and an agency writes the detailed rule through notice and comment under the APA.',
      'A rule is proposed in the Federal Register, finalized after comments are answered, and codified in the CFR.',
      'Enforcement runs from inspections and notices to penalties, consent decrees and criminal charges; states often run the programs.',
      'Citizens can comment on a rule, and may sue to enforce a law after notice. A strong comment gives a position, reason, evidence and request.',
    ],
    words: [
      { term: 'notice and comment', means: 'the process of publishing a proposed rule and taking public responses' },
      { term: 'Federal Register', means: 'the daily government publication where proposed and final rules appear' },
      { term: 'CFR', means: 'the Code of Federal Regulations, the collected federal rules by subject' },
      { term: 'arbitrary and capricious', means: 'the standard a court uses to strike down an unreasoned agency action' },
      { term: 'consent decree', means: 'a court-approved settlement that sets what a violator must do' },
      { term: 'citizen suit', means: 'a lawsuit by a private party to enforce an environmental law' },
    ],
    homework: {
      deed: 'Read one proposed rule and its public comments',
      how: 'Go to regulations.gov and search for an open or recent environmental proposed rule, such as one from EPA or the Fish and Wildlife Service. Read its summary, then skim five public comments. Write down which ones gave a specific fact or ask, and one thing the best of them did that the weakest did not.',
      link: 'https://www.regulations.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'envs301-4',
    title: 'Cost-benefit analysis and environmental justice',
    minutes: 13,
    goals: [
      'Set the costs and benefits of a project side by side, in present value',
      'Name what a cost-benefit analysis leaves out',
      'Explain environmental justice and who often bears pollution',
    ],
    steps: [
      {
        say: 'A rule that saves a lake but closes a plant is not free. Cost-benefit analysis adds it all up, and shows what the adding leaves out.',
        board: {
          title: 'ENVS 301 · Lesson 4: Costs, benefits and justice',
          lines: [
            'List costs and benefits, in dollars where you can',
            'Move future dollars to today: discounting',
            'Say what you could not count',
            'Ask who pays, and who benefits',
          ],
        },
      },
      { say: 'Federal agencies do this for major rules, such as a limit on mercury from power plants. Governments also do it for big projects: a bridge, a dam.' },
      {
        say: 'Costs are often easy to price: equipment, labor, lost output. Benefits take more work: health costs avoided, flood damage prevented, fish caught.',
        board: {
          title: 'The two columns',
          lines: [
            'Costs: equipment, operations, jobs lost, prices up',
            'Benefits: illness avoided, damage avoided, lives saved',
            'Hard to price: a view, a species, a quiet river',
            'Net benefit = benefits − costs, both in today’s dollars',
          ],
        },
      },
      { say: 'Why today’s dollars? A dollar next year is worth less than a dollar now, since you could invest or spend it. So future amounts are discounted.' },
      {
        say: 'Present value divides a future amount by (1 + r) for each year, where r is the discount rate. Higher rates make the future count for less.',
        board: {
          title: 'Present value',
          lines: [
            'PV = FV ÷ (1 + r)^t',
            'FV = amount in the future; t = years from now',
            'Example: $1,000 in 10 years at 5%',
            '1.05^10 = 1.629 → PV = $1,000 ÷ 1.629 = $614',
          ],
        },
      },
      {
        check: {
          ask: 'A benefit of $5,000 will arrive 30 years from now. As the discount rate goes up, what happens to its present value?',
          replies: ['It falls', 'It rises', 'It stays the same'],
          right: 0,
          why: 'A bigger rate divides the future dollars by a larger number, so the present value shrinks. That is why discount rates matter so much for problems like climate change, whose benefits arrive late.',
        },
      },
      { say: 'A wetland restoration costs $100,000 now. It will prevent $150,000 of flood damage, but ten years from now. At 4% a year, is it worth it?' },
      {
        solve: {
          title: 'Is the wetland worth it?',
          prompt: 'Restoring a wetland costs $100,000 now. It will avoid $150,000 in flood damage 10 years from now. Use a 4% discount rate: PV = FV ÷ (1.04)^10, with 1.04^10 = 1.4802. What is the present value of the benefit?',
          answer: 101338,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            'PV = $150,000 ÷ 1.4802.',
            '150,000 ÷ 1.4802 is about 101,300.',
          ],
          solution: 'PV = $150,000 ÷ 1.4802 ≈ $101,300. The cost is $100,000, so the net benefit is only about +$1,300. At a higher rate, say 7%, the PV falls below the cost and the answer flips.',
          after: 'A project that barely passes at 4% fails at 7%. Always show the result at more than one discount rate.',
        },
      },
      { say: 'Good analysts also run a sensitivity analysis: they change the uncertain numbers, like the rate and the damages, and see if the answer flips.' },
      {
        check: {
          ask: 'A study of protecting a salmon run counts fishing income but ignores that a community values the fish as part of its culture. Best response?',
          replies: [
            'The study is correct; only dollars are real',
            'Add an invented dollar figure without saying so',
            'Note the omission openly, and consider that the net benefit is understated',
          ],
          right: 2,
          why: 'Some values resist pricing. A fair study says what it left out, and treats its total as incomplete. Hiding a made-up number is worse than admitting a gap.',
        },
      },
      {
        say: 'Totals hide who gets what. A project can have a positive net benefit while one neighborhood takes most of the harm. That is environmental justice.',
        board: {
          title: 'Environmental justice',
          lines: [
            'EPA’s idea: fair treatment and meaningful involvement',
            'of all people, whatever their race, origin or income',
            'Warren County, N.C., 1982: a PCB landfill protest',
            'Title VI, Civil Rights Act (1964): no discrimination by race,',
            'color or national origin in federally funded programs',
          ],
        },
      },
      { say: 'In 1982 residents of Warren County, North Carolina, a largely Black rural county, lay in the road to stop trucks of PCB-tainted soil.' },
      { say: 'A 1987 United Church of Christ report found hazardous waste sites more likely in communities of color. Later studies found similar patterns.' },
      { say: 'In 1994 an executive order told agencies to weigh these effects. Presidents can change orders, and this one was withdrawn in 2025. Check what stands.' },
      {
        check: {
          ask: 'A highway brings $30 million in net benefits, but its diesel exhaust settles mostly on one low-income area. What does the justice question ask?',
          replies: [
            'Whether the total is positive; that is the whole question',
            'Who bears the harm, whether they had a say, and how to reduce it',
            'Whether the neighborhood can move',
          ],
          right: 1,
          why: 'A positive total does not mean the burden is fair. The justice questions are about distribution and a real voice in the decision, and about ways to reduce or compensate the harm.',
        },
      },
      {
        note: {
          prompt: 'Think of a local project in the news. Write one cost, one benefit, one thing that is hard to price, and who would bear the harm.',
          example: 'A new landfill: cost of trucking; benefit of cheap disposal; hard to price: quiet; harm falls on the nearest neighbors.',
        },
      },
      { pause: PAUSE },
      { say: 'Law, markets, rules, numbers and fairness. That is a policy analyst’s whole kit, and you now have a working version of each part.' },
    ],
    recap: [
      'Cost-benefit analysis puts costs and benefits in today’s dollars with PV = FV ÷ (1 + r)^t.',
      'A higher discount rate shrinks the value of future benefits, so test more than one rate.',
      'A fair study states what it could not price and runs a sensitivity analysis.',
      'Environmental justice asks who bears the harm and who has a say, not only whether the total is positive.',
    ],
    words: [
      { term: 'cost-benefit analysis', means: 'comparing the costs and benefits of a choice, usually in dollars' },
      { term: 'discount rate', means: 'the yearly percent used to shrink future amounts to present value' },
      { term: 'present value', means: 'what a future amount of money is worth today' },
      { term: 'sensitivity analysis', means: 'testing how the answer changes when uncertain inputs change' },
      { term: 'environmental justice', means: 'fair treatment and real involvement for all people in environmental decisions' },
    ],
    homework: {
      deed: 'Write a one-page cost-benefit sketch of a local choice',
      how: 'Choose a real local choice, such as a bike lane, a recycling program or a new park. List three costs and three benefits, price whichever you can with a source, and run the present value of one future benefit at two discount rates. Add a short paragraph on who benefits, who pays, and what you could not price.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A factory’s price for its goods leaves out the cost of the soot its smokestack puts on a nearby town. Economists call that cost:',
    replies: ['A subsidy', 'A tariff', 'An externality', 'A public good'],
    right: 2,
    why: 'A cost that falls on people outside the deal is an externality. Because the factory does not pay it, the price is too low and output too high.',
  },
  {
    ask: 'Why does a shared fishery tend to be overfished without rules?',
    replies: [
      'Each fisher keeps the whole gain from one more fish while the loss is shared by all',
      'Fish populations always crash regardless of harvest',
      'Fishers do not know fish exist',
      'Taxes on fish are always too high',
    ],
    right: 0,
    why: 'The private gain and shared loss mean that each person’s best move, repeated by all, empties the stock. That is the tragedy of the commons.',
  },
  {
    ask: 'Two plants must cut 100 tons total. Plant X cuts at $10 a ton and Plant Y at $40 a ton. Which plan costs least?',
    replies: [
      'Each cuts 50 tons, whatever the cost',
      'Y cuts all 100 tons',
      'X cuts as much as it can, and Y cuts only the rest',
      'Neither cuts; they pay a fine',
    ],
    right: 2,
    why: 'The cheapest way has the low-cost cutter do as much as possible. Cap-and-trade works by letting permits flow to that result while keeping the total cut fixed.',
  },
  {
    ask: 'The Clean Air Act sets national health-based standards for which kind of thing?',
    replies: [
      'Six common pollutants, such as ozone and particulates',
      'Every chemical made in the U.S.',
      'Only carbon dioxide',
      'The cleanliness of bottled water',
    ],
    right: 0,
    why: 'The criteria pollutants are ozone, particulate matter, carbon monoxide, lead, sulfur dioxide and nitrogen dioxide. States must plan to meet their standards.',
  },
  {
    ask: 'Runoff from many farm fields carries nitrogen into a river. Under the Clean Water Act, this is generally:',
    replies: [
      'A point source needing an NPDES permit for each field',
      'A nonpoint source, handled mostly through state programs and total limits on the water body',
      'Legal to discharge without limits anywhere',
      'Regulated only by NEPA',
    ],
    right: 1,
    why: 'Diffuse runoff has no discrete outlet, so it is a nonpoint source. It is controlled mostly by state programs, practices and incentives, and total limits (TMDLs) on the water.',
  },
  {
    ask: 'Which of these is a requirement of NEPA?',
    replies: [
      'Federal agencies must always choose the least harmful alternative',
      'Private homeowners must file an impact statement',
      'Federal agencies must study and disclose the environmental effects of major actions',
      'Projects with any harm to a wetland are banned',
    ],
    right: 2,
    why: 'NEPA is a process law: look hard, tell the public, consider alternatives. It does not require the greenest outcome. Other laws can set limits.',
  },
  {
    ask: 'Under the Endangered Species Act, a species is listed based on:',
    replies: [
      'The best available science about its risk of extinction',
      'The cost to industry of protecting it',
      'A vote of the state in which it lives',
      'Whether it is popular',
    ],
    right: 0,
    why: 'Listing decisions turn on the best available scientific information. Costs are weighed in other steps, such as critical habitat decisions.',
  },
  {
    ask: 'An agency issues a final rule that never answers an important, well-supported public comment. What is the likely legal risk?',
    replies: [
      'None, since comments are advisory',
      'Congress must immediately vote on it',
      'The comment becomes part of the rule',
      'A court may strike it as arbitrary and capricious',
    ],
    right: 3,
    why: 'The Administrative Procedure Act requires reasoned decisions. Ignoring a significant comment is a common reason courts send a rule back.',
  },
  {
    ask: 'A project’s benefit is $200,000 in 8 years. At a 5% discount rate (1.05^8 = 1.477), its present value is closest to:',
    replies: ['$296,000', '$200,000', '$148,000', '$135,000'],
    right: 3,
    why: 'PV = $200,000 ÷ 1.477 ≈ $135,400. Dividing, not multiplying, brings a future amount back to today.',
  },
  {
    ask: 'A project has a positive total net benefit, but its pollution falls mostly on one low-income neighborhood that had little say. What does environmental justice ask?',
    replies: [
      'Nothing, because the total is positive',
      'Whether the burden is fair, whether people had a real voice, and how to reduce or offset the harm',
      'Whether property values rose citywide',
      'Whether the project is legal in another state',
    ],
    right: 1,
    why: 'Environmental justice looks at how harms and benefits are shared and who takes part in decisions. A positive total can hide an unfair burden.',
  },
];

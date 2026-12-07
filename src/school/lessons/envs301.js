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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'envs301-5',
    title: 'Which law applies? Sorting real cases',
    minutes: 14,
    goals: [
      'Sort a messy case with four questions: what, where, who and what is at risk',
      'Name the law, the agency and the tool that fit a case',
      'Catch the common mistakes in matching a case to a law',
    ],
    steps: [
      {
        say: 'Unit two is practice. Out in the world nobody hands you a card that says Clean Water Act. You get a story, and you have to sort it.',
        board: {
          title: 'ENVS 301 · Lesson 5: Which law applies?',
          lines: [
            'Practice: from a messy story to the right laws',
            'Ask four questions of every case',
            'Name the law, the agency and the tool',
            'Say out loud what you are unsure of',
          ],
        },
      },
      { say: 'A neighbor calls the county: foam is going into the creek, and the air near the shop smells like paint. Do not guess a law yet. Ask questions.' },
      {
        say: 'Four questions sort most cases. What is released? Where does it go? Who is acting? What is at risk?',
        board: {
          title: 'Four sorting questions',
          lines: [
            '1. What: smoke, wastewater, fill, lost habitat?',
            '2. Where: air, water, wetland, land, a species?',
            '3. Who: a private firm, a farm, a federal agency?',
            '4. At risk: health, water quality, a listed species?',
            'Then name the law, the permit and the agency',
          ],
        },
      },
      {
        say: 'Case one. A small metal shop vents paint fumes through a roof stack. It is a private business, and the fumes go into the air.',
        board: {
          title: 'Case 1: the paint shop',
          lines: [
            'What: paint fumes (volatile organic compounds)',
            'Where: air · Who: a private business',
            'Law: Clean Air Act, run mostly by the state',
            'Tool: a state air permit and emission limits',
            'Unsure: the shop’s size decides which limits apply',
          ],
        },
      },
      { say: 'Case two. A county wants to widen a road through a national forest, using federal highway money, near a cave where a listed bat roosts.' },
      { say: 'Federal money and federal land make this a federal action, so NEPA applies. A listed bat means the Endangered Species Act applies too.' },
      { say: 'Notice that the laws stack. NEPA asks for a study. The Endangered Species Act says do not jeopardize the bat. One does not replace the other.' },
      {
        check: {
          ask: 'A dairy’s manure lagoon overflows through a ditch into a creek. Which law’s permit rule is most directly in play?',
          replies: [
            'The Clean Air Act’s ozone plans',
            'The Clean Water Act: a ditch is a point source, so a discharge needs a permit',
            'NEPA, because no one studied it first',
          ],
          right: 1,
          why: 'A ditch is a discrete outlet, so this is a point source, and discharging to a creek without a permit breaks the Clean Water Act. NEPA covers federal actions, not a private overflow.',
        },
      },
      { say: 'Cards beat lectures. At the sample shelf I keep case cards from old consulting reports. Sort four of them before you read my answers.' },
      {
        lab: {
          title: 'Four case cards',
          at: 2,
          intro: 'Come to the sample shelf. There is a box of case cards here. Read each one and name what fits.',
          steps: [
            {
              do: 'Read card one: the foamy creek',
              ask: 'Foam pours from one pipe at a laundry into a creek. Which rule fits?',
              replies: [
                'A Clean Water Act discharge (NPDES) permit, since it is a pipe',
                'A Clean Air Act state plan',
                'A NEPA impact statement',
              ],
              right: 0,
              why: 'One pipe is a point source, so the laundry needs an NPDES permit with limits and reporting. The Clean Air Act and NEPA do not fit.',
            },
            {
              do: 'Read card two: the smog days',
              ask: 'A city often fails the national ozone standard. What term and tool fit?',
              replies: [
                'Point source; an NPDES permit',
                'Nonattainment area; the state writes a plan with tighter limits',
                'Critical habitat; a take permit',
              ],
              right: 1,
              why: 'An area that misses a national air standard is a nonattainment area, and its state must write a plan with tighter limits to reach it.',
            },
            {
              do: 'Read card three: the leaking tank',
              ask: 'An old gas station’s underground tank leaks into the soil. What is the honest answer?',
              replies: [
                'Our four laws fit it exactly, and no others exist',
                'The Endangered Species Act covers it',
                'Other laws fit better, such as the hazardous waste law’s tank rules; look them up',
              ],
              right: 2,
              why: 'Underground tanks fall under rules in the hazardous waste law, and cleanup is often run by the state. When a case does not fit, say so and look up the right law.',
            },
            {
              do: 'Read card four: the bridge',
              see: 'A state builds a bridge with federal money across a stream with a wetland edge. NEPA applies because of the federal money, and filling the wetland needs a Section 404 permit.',
            },
          ],
          record: 'In your own words: which card was hardest to sort, and which question settled it?',
          after: 'Two of those four needed more than one law. That is normal. Name them all, and note the ones you must confirm.',
        },
      },
      {
        say: 'Here are the mistakes I see most. Every one is a way to sound sure and be wrong.',
        board: {
          title: 'Five sorting mistakes',
          lines: [
            'Naming one law when two or three stack',
            'Using NEPA on a private project with no federal link',
            'Calling diffuse field runoff a point source because it is dirty',
            'Forgetting state and local rules on top of federal',
            'Stopping at the law: who enforces it?',
          ],
        },
      },
      {
        check: {
          ask: 'A landowner clears trees on her own land with no federal permit, money or land. A neighbor demands a NEPA impact statement. Is that right?',
          replies: [
            'Yes; NEPA covers every tree cut',
            'Yes, but only for trees over a foot wide',
            'No; NEPA binds federal actions, and this has no federal link',
          ],
          right: 2,
          why: 'NEPA applies to federal actions. State or local tree rules, or the Endangered Species Act, could still matter, so you would check those instead.',
        },
      },
      { say: 'One honest habit: when a case does not fit, say so. Our laws are not all of them. Hazardous waste, Superfund and toxic chemicals have their own.' },
      {
        check: {
          ask: 'What is the most reliable sign that a project is a federal action for NEPA?',
          replies: [
            'A federal permit, money or land is involved',
            'The project is large',
            'Neighbors are angry about it',
          ],
          right: 0,
          why: 'NEPA is triggered by a federal decision: a permit, funding or federal land. Size and anger matter politically, but they do not make a project federal.',
        },
      },
      { say: 'Now write like a consultant. A triage note is short: what the case is, which laws seem to apply, and what you would confirm.' },
      {
        code: {
          title: 'A triage note',
          kind: 'write',
          prompt: 'A small brewery wants to send its washdown water through a pipe into a creek, and to add a gas-fired boiler. Write a triage note of three to five sentences: name the laws that seem to apply, say why, and name one thing you would confirm with the state agency.',
          starter: 'It probably needs some permits.',
          tests: [
            { name: 'Between 45 and 120 words', words: [45, 120] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names the Clean Water Act or an NPDES permit', uses: 'Clean Water Act|NPDES', flags: 'i' },
            { name: 'Names the Clean Air Act or an air permit', uses: 'Clean Air Act|air permit', flags: 'i' },
            { name: 'Says why: the pipe or point source', uses: '\\b(pipe|point source)\\b', flags: 'i' },
            { name: 'Names something to confirm or check', uses: '\\b(confirm|check|ask|call|contact)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the water: it leaves through a pipe, which is a point source, so think of the Clean Water Act.',
            'Then the boiler sends gases to the air. Finish with one thing you would confirm with the state agency, such as the boiler’s size.',
          ],
          solution: 'Two laws seem to apply. The washdown water leaves through a pipe, which is a point source, so the brewery likely needs a Clean Water Act (NPDES) permit, or must send the water to the city sewer instead. The gas-fired boiler puts combustion gases in the air, so the Clean Air Act and a state air permit may apply. I would confirm with the state agency whether the boiler is small enough for a simpler permit, and whether the sewer option exists.',
          review: 'A good triage note names every law that plausibly applies, ties each to a fact in the case, and says plainly what is still unknown. It does not promise an outcome.',
          after: 'That is a real first-day note. It tells the client where to look without pretending to know what the agency will say.',
        },
      },
      {
        note: {
          prompt: 'Write your own four sorting questions on a card you could keep at a desk, with one example case under each.',
          example: 'What: dust. Where: air. Who: a quarry. At risk: lungs. So: Clean Air Act, state air permit.',
        },
      },
      { pause: PAUSE },
      { say: 'You can sort a case now. Next we put numbers under it, starting with benefits that arrive year after year.' },
    ],
    recap: [
      'Sort a case by four questions: what is released, where it goes, who is acting, and what is at risk.',
      'Laws stack: a federal road near a listed bat can bring NEPA and the Endangered Species Act together.',
      'NEPA needs a federal link; a ditch is a point source; diffuse field runoff is not, however dirty.',
      'When a case does not fit your four laws, say so and look up the right one.',
    ],
    words: [
      { term: 'triage', means: 'sorting a case by what matters first, before the detailed work' },
      { term: 'federal action', means: 'a project with a federal permit, money or land, which can trigger NEPA' },
      { term: 'stacking', means: 'two or more laws applying to the same project at once' },
      { term: 'consultation', means: 'the talk between a federal agency and the wildlife service about a listed species' },
    ],
    homework: {
      deed: 'Sort three local news stories by law and write a one-page note',
      how: '1. Find three local news stories about pollution, development or wildlife (a newspaper site or your city’s news page works). 2. For each, answer the four sorting questions in a line each. 3. Name the law or laws that seem to apply and the agency that would enforce them. 4. Mark one thing in each you are unsure of and how you would check it. 5. Put all three on one page and save or print it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'envs301-6',
    title: 'Cost-benefit practice: benefits over several years',
    minutes: 14,
    goals: [
      'Discount a stream of yearly benefits to present value',
      'Work out a net present value and a benefit-cost ratio',
      'Test a second discount rate and say whether the answer flips',
    ],
    steps: [
      {
        say: 'In lesson four you discounted one payment. Real projects pay back a little every year. Today we do the same move once per year, then add it up.',
        board: {
          title: 'ENVS 301 · Lesson 6: Benefits over time',
          lines: [
            'Benefits often arrive every year for years',
            'Discount each year, then add the results',
            'NPV = PV of benefits − up-front cost',
            'Test a second rate: does the answer flip?',
          ],
        },
      },
      { say: 'Think of avoided repairs, cleaner water, fewer sick days. None comes in one lump. They trickle in, and each year’s trickle is worth a bit less today.' },
      { say: 'The method is the one you know. Year one is divided by (1 + r). Year two by (1 + r) squared. Year three by (1 + r) cubed. Then you add them.' },
      {
        say: 'A worked case. A town spends $25,000 on a stormwater retrofit. It avoids $10,000 a year of flood cleanup for three years. Use 5%.',
        board: {
          title: 'Worked case at 5%',
          lines: [
            'Cost now: $25,000 · Benefit: $10,000 a year, 3 years',
            'Year 1: 10,000 ÷ 1.05 = 9,524',
            'Year 2: 10,000 ÷ 1.1025 = 9,070',
            'Year 3: 10,000 ÷ 1.1576 = 8,638',
            'PV of benefits = $27,232 · NPV = +$2,232',
          ],
        },
      },
      { say: 'A positive net present value means benefits beat cost in today’s money. The benefit-cost ratio says it another way: 27,232 over 25,000 is about 1.09.' },
      {
        say: 'Same project, same cash, but a 10% rate. Watch what happens to a close call.',
        board: {
          title: 'The same project at 10%',
          lines: [
            'Year 1: 10,000 ÷ 1.10 = 9,091',
            'Year 2: 10,000 ÷ 1.21 = 8,264',
            'Year 3: 10,000 ÷ 1.331 = 7,513',
            'PV of benefits = $24,869 · NPV = −$131',
            'Ratio 0.99: the answer flips',
          ],
        },
      },
      { say: 'A project that wins by a hair at 5% and loses by a hair at 10% is a close call. Say so. Do not pick the rate that gives the answer you like.' },
      { say: 'In a spreadsheet, the NPV function discounts the first cell by one year, which matches this method. You subtract the up-front cost yourself.' },
      {
        check: {
          ask: 'Two projects cost the same and pay the same total. X pays in years 1 to 3, Y in years 8 to 10. At any positive rate, which has more present value?',
          replies: [
            'Y, since it pays later',
            'X, since earlier dollars are discounted less',
            'They are equal, since the totals match',
          ],
          right: 1,
          why: 'Money that arrives sooner is divided by a smaller number, so it keeps more of its value. Same total, earlier timing, higher present value.',
        },
      },
      { say: 'Your turn. A rain garden costs $15,000 now and avoids $6,000 a year of cleanup for three years. Use 5%. The yearly factors are 1.05, 1.1025, 1.1576.' },
      {
        solve: {
          title: 'NPV of a rain garden at 5%',
          prompt: 'A rain garden costs $15,000 now and avoids $6,000 of cleanup in each of the next 3 years. At a 5% discount rate, what is the net present value? (Divide each year by 1.05, 1.1025 and 1.157625, add, then subtract the cost.)',
          answer: 1339,
          tolerance: 4,
          unit: 'dollars',
          hints: [
            'Year 1: 6,000 ÷ 1.05 = 5,714. Year 2: 6,000 ÷ 1.1025 = 5,442. Year 3: 6,000 ÷ 1.157625 = 5,183.',
            'The three add to about 16,339. Subtract the $15,000 cost.',
          ],
          solution: '6,000 ÷ 1.05 = 5,714; 6,000 ÷ 1.1025 = 5,442; 6,000 ÷ 1.157625 = 5,183. Sum = 16,339. NPV = 16,339 − 15,000 = about $1,339, a winner at 5%.',
          after: 'A winner at 5%. Now check it at a harsher rate, as an honest analyst would.',
        },
      },
      { say: 'Same rain garden, but the town’s finance office insists on 10%. The factors are now 1.10, 1.21 and 1.331. Does it still win?' },
      {
        solve: {
          title: 'The same garden at 10%',
          prompt: 'At a 10% rate, the rain garden’s benefits are worth less than its $15,000 cost. By how many dollars does the cost exceed the present value of the benefits? (Divide $6,000 by 1.10, 1.21 and 1.331 and add.)',
          answer: 79,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            '6,000 ÷ 1.10 = 5,455. 6,000 ÷ 1.21 = 4,959. 6,000 ÷ 1.331 = 4,508.',
            'The three add to about 14,921. Compare that with 15,000.',
          ],
          solution: '6,000 ÷ 1.10 = 5,455; ÷ 1.21 = 4,959; ÷ 1.331 = 4,508. Sum = 14,921. The cost of 15,000 exceeds it by about $79, so the NPV is −$79 and the answer flips.',
          after: 'Plus $1,339 at 5%, minus $79 at 10%. The honest report says exactly that, and says the project is a close call.',
        },
      },
      {
        say: 'Here are the mistakes that sink real analyses. Learn them as habits you check.',
        board: {
          title: 'Four common mistakes',
          lines: [
            'Adding the years without discounting them',
            'Counting year 1 as year 0, or the reverse',
            'Counting one benefit twice: illness AND its clinic bills',
            'Mixing inflated and constant dollars',
          ],
        },
      },
      {
        check: {
          ask: 'An analysis counts $50,000 of avoided hospital bills and $50,000 of avoided illness costs, but the bills are part of the illness costs. What is wrong?',
          replies: [
            'Nothing; more benefits are always better',
            'The discount rate is too low',
            'It counts one benefit twice, so the benefits are overstated',
          ],
          right: 2,
          why: 'Hospital bills are already inside the cost of illness. Listing both counts the same dollars twice. Check that each benefit is listed once.',
        },
      },
      {
        check: {
          ask: 'A report says: “At 3% the NPV is positive, so the project is clearly good.” What is missing?',
          replies: [
            'A second, higher rate, and a statement of whether the answer flips',
            'Nothing; one rate is enough',
            'A larger cost estimate',
          ],
          right: 0,
          why: 'One rate hides how much the answer depends on it. Showing a low and a high rate lets a reader see whether the conclusion holds.',
        },
      },
      {
        note: {
          prompt: 'Write the four mistakes in your own words, and for each one the quick check that would catch it.',
          example: 'No discounting: my total is just the sum of the years, so I redo it with each year divided down.',
        },
      },
      { pause: PAUSE },
      { say: 'You can now judge a project over time, and say when it is a close call. Next: emissions arithmetic, where the numbers decide who is breaking the law.' },
    ],
    recap: [
      'Discount each year’s benefit by (1 + r) to that year’s power, add them, then subtract the cost for the NPV.',
      'The benefit-cost ratio is the present value of benefits divided by cost; above 1 means benefits win.',
      'Always test a second rate, and say plainly when the answer flips; that is a close call.',
      'Check for no discounting, year-count slips, double counting and mixed kinds of dollars.',
    ],
    words: [
      { term: 'net present value', means: 'the present value of the benefits minus the cost, in today’s dollars' },
      { term: 'benefit-cost ratio', means: 'the present value of benefits divided by the cost' },
      { term: 'double counting', means: 'counting the same benefit twice under two names' },
      { term: 'close call', means: 'a result that flips from a win to a loss when an input changes a little' },
    ],
    homework: {
      deed: 'Build a 3-year cost-benefit sheet and run it at two rates',
      how: '1. Open a free spreadsheet (Google Sheets or Excel). 2. Pick a real small project, such as a rain barrel, LED bulbs or a bike commute, and write its up-front cost and a yearly benefit with a source for each number. 3. List three years of benefits in cells and type =NPV(0.05, the three cells) − the cost. 4. Change the rate to 0.10 and note whether the sign flips. 5. Write two sentences saying what you would tell a friend.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'envs301-7',
    title: 'Emissions math: tons, limits and permits',
    minutes: 13,
    goals: [
      'Turn a rate and hours into tons, keeping the units straight',
      'Compare an emission total with a permit limit or cap',
      'Price a compliance choice: buy permits or add a control',
    ],
    steps: [
      {
        say: 'Permits are written in numbers: pounds an hour, tons a year. If you cannot do the arithmetic, you cannot tell whether a plant is breaking the law.',
        board: {
          title: 'ENVS 301 · Lesson 7: Emissions math',
          lines: [
            'Emissions = rate × time',
            'Chemistry can change the mass: sulfur becomes SO2',
            'Compare with the limit: same units, same period',
            'Price the choices: permits or controls',
          ],
        },
      },
      { say: 'The arithmetic is simple. What goes wrong is units, periods and chemistry. We will practice all three on realistic plants.' },
      { say: 'First, units. In U.S. permits a ton is usually a short ton: 2,000 pounds. A metric tonne is 1,000 kilograms. Check which one a document means.' },
      {
        say: 'Rates become totals by multiplying by time. Then convert pounds to tons. Write the units beside every number as you go.',
        board: {
          title: 'From a rate to tons',
          lines: [
            '5 lb an hour × 8,000 hours a year = 40,000 lb',
            '40,000 lb ÷ 2,000 lb per ton = 20 tons a year',
            'Check the period: hourly, daily and annual limits differ',
            'Units go beside every number',
          ],
        },
      },
      { say: 'Now chemistry. Coal contains sulfur. Burn it, and each pound of sulfur joins oxygen to make two pounds of sulfur dioxide, since SO2 weighs twice S.' },
      {
        say: 'A worked case. A boiler burns 500 tons of coal a day, 1.2% sulfur, 300 days a year. Its annual cap is 3,000 tons of SO2.',
        board: {
          title: 'Worked case: a coal boiler',
          lines: [
            'Sulfur: 500 × 0.012 = 6 tons a day',
            'SO2: 6 × 2 = 12 tons a day, if nothing is captured',
            'Per year: 12 × 300 = 3,600 tons',
            'Cap: 3,000 tons a year',
            'Over by 600 tons',
          ],
        },
      },
      { say: 'That 600 is the gap. Three ways to close it: burn cleaner coal, add a scrubber that captures SO2, or buy 600 permits from a plant under its cap.' },
      {
        check: {
          ask: 'A plant emits 12,000 pounds of nitrogen oxides in a year. How many short tons is that?',
          replies: ['24 tons', '6 tons', '12 tons'],
          right: 1,
          why: 'A short ton is 2,000 pounds. 12,000 ÷ 2,000 = 6 tons. Dividing the wrong way, or using 1,000, gives the other answers.',
        },
      },
      { say: 'Your turn. A smaller boiler burns 250 tons of coal a day at 0.8% sulfur and runs 320 days a year. All the sulfur leaves as SO2; none is captured.' },
      {
        solve: {
          title: 'SO2 per year',
          prompt: 'A boiler burns 250 tons of coal a day with 0.8% sulfur and runs 320 days a year. All the sulfur leaves as SO2. How many tons of SO2 does it emit in a year?',
          answer: 1280,
          tolerance: 1,
          unit: 'tons',
          hints: [
            'Sulfur a day: 250 × 0.008 = 2 tons. SO2 weighs twice as much, so 4 tons of SO2 a day.',
            'Multiply the daily SO2 by 320 days.',
          ],
          solution: 'Sulfur: 250 × 0.008 = 2 tons a day. SO2 = 2 × 2 = 4 tons a day. Over 320 days: 4 × 320 = 1,280 tons a year.',
          after: 'Good. Its cap is 1,000 tons, so it is 280 tons over. Now put a price on closing that gap.',
        },
      },
      { say: 'The plant can buy 280 permits, or add a scrubber costing $60,000 a year. At what permit price are the two choices equal? That is the break-even.' },
      {
        solve: {
          title: 'The break-even permit price',
          prompt: 'The boiler is 280 tons over its cap. A scrubber costs $60,000 a year. At what price per permit (one permit per ton) would buying 280 permits cost exactly the same? Ignore any permits the scrubber would leave to sell.',
          answer: 214.29,
          tolerance: 0.5,
          unit: 'dollars per permit',
          hints: [
            'Break-even is where 280 permits at price P cost $60,000.',
            'P = 60,000 ÷ 280.',
          ],
          solution: 'Permits cost 280 × P. Set that equal to $60,000. P = 60,000 ÷ 280 = about $214.29. Below that price, buying permits is cheaper; above it, the scrubber wins.',
          after: 'Now you can say: buy permits if they cost under about $214, and build the scrubber if they cost more.',
        },
      },
      { say: 'One caution. A scrubber would cut emissions to about 128 tons, leaving 872 spare permits. If sold or saved, they lower the scrubber’s true cost.' },
      {
        check: {
          ask: 'A plant with a 1,000-ton cap emits 128 tons after adding a scrubber. A fair cost comparison with buying permits should:',
          replies: [
            'Ignore the spare permits, since they are not emissions',
            'Count what the spare permits are worth; the net cost is below the sticker price',
            'Assume the plant must throw the spare permits away',
          ],
          right: 1,
          why: 'In a trading program a spare permit has value. A careful analyst nets that out, or says plainly that the comparison leaves it out.',
        },
      },
      {
        say: 'Before you trust any emissions number, run this check. It takes a minute and catches most errors.',
        board: {
          title: 'Check your arithmetic',
          lines: [
            'Same units and the same period on both sides?',
            'Did chemistry change the mass (S to SO2)?',
            'Is it a rate (per hour) or a total (per year)?',
            'Does the answer pass a sniff test?',
          ],
        },
      },
      {
        check: {
          ask: 'A permit limits a plant to 5 lb of a pollutant per hour. In an 8-hour shift it emitted 44 lb. Is it within the limit?',
          replies: [
            'No: 44 ÷ 8 = 5.5 lb an hour, over the limit of 5',
            'Yes; 44 pounds is a small number',
            'It cannot be known without the year’s total',
          ],
          right: 0,
          why: 'An hourly limit is a rate. Divide the total by the hours: 44 ÷ 8 = 5.5 lb an hour, which is over 5. A year’s total would not change that.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist for checking an emissions number, in the order you would do it. Use your own words.',
          example: 'First units, then the period, then whether chemistry changes the mass, then a sniff test.',
        },
      },
      { pause: PAUSE },
      { say: 'Numbers in hand, you can now read the document they live in. Next time: how to read a permit closely, line by line.' },
    ],
    recap: [
      'Emissions are a rate times time; keep units next to every number, and a U.S. ton is usually 2,000 pounds.',
      'Chemistry can change mass: burning sulfur makes SO2, twice the weight of the sulfur.',
      'Compare totals with limits only in the same period; an hourly limit needs an hourly rate.',
      'To price compliance, find the break-even permit price, and net out what spare permits are worth.',
    ],
    words: [
      { term: 'short ton', means: 'the common U.S. ton of 2,000 pounds' },
      { term: 'emission rate', means: 'how much pollutant is released per unit of time, like pounds an hour' },
      { term: 'cap', means: 'a total limit on emissions for a period' },
      { term: 'break-even', means: 'the price at which two choices cost the same' },
      { term: 'scrubber', means: 'equipment that captures pollutants from a smokestack before release' },
    ],
    homework: {
      deed: 'Estimate your own weekly car or bus CO2 in pounds and tons',
      how: '1. For one week, write down each trip’s miles (your phone’s map app or the car’s trip meter) and, if you drive, the gallons of gasoline you buy. 2. Gasoline burns to about 8.9 kilograms of CO2 a gallon; multiply your gallons by 8.9 for kilograms. 3. Multiply kilograms by 2.2 for pounds, then divide by 2,000 for short tons. 4. Write each step with its units. 5. Multiply your week by 52 for a rough year, and say one thing that makes it an estimate. If you do not drive, use the miles and the EPA calculator’s figure for a bus or train instead.',
      link: 'https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'envs301-8',
    title: 'Reading a permit and a rule closely',
    minutes: 13,
    goals: [
      'Find the limits, monitoring and reporting duties in a permit',
      'Tell must from may from should, and an average from a maximum',
      'Write a plain-language summary of what a permit requires',
    ],
    steps: [
      {
        say: 'A permit is where law becomes a to-do list. Most people never read one closely. Today you will.',
        board: {
          title: 'ENVS 301 · Lesson 8: Reading a permit closely',
          lines: [
            'A permit has three jobs: limits, monitoring, reporting',
            'Learn the verbs: shall, may, should',
            'Read the units, the averaging period and the dates',
            'Then say it in plain words',
          ],
        },
      },
      { say: 'Real permits run dozens of pages, and the part you act on is small. Find the limits, how you measure, and when you report. The rest is background.' },
      {
        say: 'Here is an excerpt from an invented permit for a plant that discharges to Mill Creek. Read it as an operator would.',
        board: {
          title: 'Invented permit: Outfall 001 to Mill Creek',
          lines: [
            'pH shall be between 6.0 and 9.0 at all times',
            'Suspended solids: 30 mg/L monthly average',
            'Suspended solids: 60 mg/L daily maximum',
            'Sampling: one grab sample each week',
            'Report each month by the 28th; keep records 3 years',
          ],
        },
      },
      { say: '“Shall” in a legal document means must. “May” is permission. “Should” is advice. Mixing them up is how people fail inspections.' },
      { say: 'Now the averaging period. A monthly average is the mean of the month’s samples. A daily maximum caps each sample. You can pass one and fail the other.' },
      {
        say: 'Four weekly samples. Check both limits. Work through it, then you try one.',
        board: {
          title: 'Worked: four weekly samples',
          lines: [
            'Suspended solids (mg/L): 20, 30, 36, 26',
            'Daily maximum 60: every sample passes',
            'Average: (20 + 30 + 36 + 26) ÷ 4 = 28',
            'Monthly limit is 30: the average passes too',
          ],
        },
      },
      {
        check: {
          ask: 'A permit says: “The permittee shall sample the outfall weekly.” What does that mean?',
          replies: [
            'Sampling weekly is a suggestion',
            'Sampling weekly is allowed but not required',
            'Sampling weekly is required',
          ],
          right: 2,
          why: '“Shall” means must. Weekly sampling is a duty, and skipping a week is a violation. “May” would be permission, and “should” advice.',
        },
      },
      { say: 'Your turn. The next month’s four weekly samples were 24, 38, 33 and 41 mg/L. Find the monthly average, then compare it with 30.' },
      {
        solve: {
          title: 'The monthly average',
          prompt: 'Four weekly suspended-solids samples were 24, 38, 33 and 41 mg/L. What is the monthly average, in mg/L? (The monthly limit is 30.)',
          answer: 34,
          tolerance: 0.1,
          unit: 'mg/L',
          hints: [
            'Add the four samples: 24 + 38 + 33 + 41.',
            'The sum is 136. Divide by 4.',
          ],
          solution: '24 + 38 + 33 + 41 = 136. 136 ÷ 4 = 34 mg/L. That is over the monthly limit of 30, even though no sample went over the 60 maximum.',
          after: 'Over the limit of 30. Notice that no single sample broke 60.',
        },
      },
      { say: 'That is the trap. No single sample went over 60, yet the month failed. Good operators watch the running average, not only each result.' },
      {
        check: {
          ask: 'The permit says pH shall be between 6.0 and 9.0 at all times. A probe reads 9.4 for ten minutes. Is that a violation?',
          replies: [
            'Yes; “at all times” means a reading outside the range counts',
            'Only if it lasts a whole day',
            'No; the day’s average is what counts',
          ],
          right: 0,
          why: '“At all times” means no averaging, so a reading outside 6.0 to 9.0 counts. How the permit says to measure also matters, so read that part too.',
        },
      },
      {
        say: 'Know where to look in the permit and its papers. It saves hours.',
        board: {
          title: 'Where to look',
          lines: [
            'Limits table: the number and where it applies',
            'Monitoring: how often, and what kind of sample',
            'Reporting: forms, due dates, who receives them',
            'Special conditions: extra duties for this site',
            'Fact sheet: why the limits were set',
          ],
        },
      },
      { say: 'Most permits come with a fact sheet. It explains where each limit came from, in plainer language than the permit. It is gold for anyone new.' },
      {
        check: {
          ask: 'You want to know why an agency chose a particular limit in a permit. Where do you look first?',
          replies: [
            'The fact sheet that accompanies the permit',
            'The monthly report form',
            'The plant’s sampling log',
          ],
          right: 0,
          why: 'The fact sheet explains the basis for the limits and conditions. The report form and sampling log show what must be reported and what was measured, not why.',
        },
      },
      { say: 'Last, say it plainly. Operators are busy. A good summary turns the permit into five or six sentences they will actually read.' },
      {
        code: {
          title: 'A plain summary for the operators',
          kind: 'write',
          prompt: 'Using the invented permit excerpt, write four to six sentences for the plant’s operators: what they must measure and how often, the pH range, the two limits for suspended solids, and the date reports are due.',
          starter: 'Check the water.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says how often to sample (weekly)', uses: '\\bweek(ly)?\\b', flags: 'i' },
            { name: 'Mentions pH', uses: '\\bpH\\b' },
            { name: 'Gives the 30 mg/L average', uses: '\\b30\\b' },
            { name: 'Gives the 60 mg/L maximum', uses: '\\b60\\b' },
            { name: 'Gives the 28th as the report date', uses: '\\b28(th)?\\b' },
          ],
          hints: [
            'Start with what to do and when: every week, take one grab sample.',
            'Then give the pH range, the two numbers for suspended solids (an average and a single-sample maximum), and the due date.',
          ],
          solution: 'Every week, take one grab sample from Outfall 001 and test it for suspended solids and pH. The pH must stay between 6.0 and 9.0 at all times. Suspended solids may not average more than 30 mg/L across the month, and no single sample may top 60 mg/L. Send the month’s report by the 28th of the next month. Keep every record for at least three years.',
          review: 'A good summary is accurate to the number, uses plain verbs like must and may not, and keeps the average and the maximum apart. It does not add duties the permit does not state.',
          after: 'That summary is something an operator can tape above a desk. Accuracy to the number is what makes it trustworthy.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a plant pass every daily maximum and still violate its permit?',
          look: ['average', 'monthly', 'limit', 'samples'],
          model: 'A permit can have both a daily maximum and a monthly average. Each sample can be under the maximum while the average of all samples is over the monthly limit. Passing one does not mean passing the other.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice done. Next is the work itself: a client with a wetland, and the email you owe her.' },
    ],
    recap: [
      'A permit’s working parts are its limits, its monitoring duties and its reporting duties.',
      '“Shall” means must, “may” means permitted, and “should” is advice.',
      'A monthly average and a daily maximum are separate limits; a plant can pass one and fail the other.',
      'The fact sheet explains why the limits were set; a plain summary turns a permit into a to-do list.',
    ],
    words: [
      { term: 'shall', means: 'in a legal document, must; a required duty' },
      { term: 'monthly average', means: 'the mean of the month’s samples, which must stay under a limit' },
      { term: 'daily maximum', means: 'the highest any single sample may be' },
      { term: 'outfall', means: 'the place where a plant’s treated water leaves the pipe for a water body' },
      { term: 'fact sheet', means: 'the document that explains why a permit’s limits were set' },
    ],
    homework: {
      deed: 'Find one real discharge permit and write its limits in plain words',
      how: '1. Go to the EPA ECHO site and search for a facility with an NPDES permit near you, or use your state agency’s permit search. 2. Open its permit or fact sheet. 3. Write down the outfall, what it discharges to, two limits and the units, how often it samples, and when it reports. 4. Write a five-sentence plain summary an operator could read. 5. Mark one thing you could not understand.',
      link: 'https://echo.epa.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'envs301-9',
    title: 'On the job: a wetland, a warehouse and a client',
    minutes: 14,
    goals: [
      'Screen a building site for wetlands, stormwater, species and federal links',
      'Name what is known, what is unknown and who decides each part',
      'Write a client email that says what to do next without promising an outcome',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are a consultant, and a client has called. We will work the case the way a real firm does.',
        board: {
          title: 'ENVS 301 · Lesson 9: A wetland, a warehouse, a client',
          lines: [
            'The case: a client wants to build on a six-acre lot',
            'Screen: wetlands, stormwater, species, federal link',
            'Say what you know, what you do not, who decides',
            'Tell the client in an email she can act on',
          ],
        },
      },
      { say: 'Dana runs a delivery business. She wants a 20,000-square-foot warehouse on a six-acre lot, grading about four acres. A low, wet corner worries her.' },
      { say: 'You do not give a yes or no on day one. You screen the site, list the permits that may apply, and say what you still need to find out.' },
      {
        say: 'A screen is a short checklist. It keeps you from missing the big thing, and it is the first page of most consulting files.',
        board: {
          title: 'Site screen checklist',
          lines: [
            'Wetlands or streams on or next to the lot?',
            'How many acres will be disturbed?',
            'Listed species or critical habitat nearby?',
            'Any federal money, permit or land involved?',
            'Local zoning, grading and stormwater rules?',
          ],
        },
      },
      { say: 'Wetlands first. A wetland scientist walks the lot and maps what is there, called a delineation. The Army Corps of Engineers decides what is covered.' },
      { say: 'Since the 2023 Sackett decision, a wetland is covered only if it has a continuous surface connection to a covered water. Many wet spots fall outside.' },
      { say: 'State and local rules may still protect them. Never tell a client a wet corner is free to fill. Say it may fall outside federal law; check the state.' },
      { say: 'Filling a covered wetland needs a Section 404 permit from the Corps. Small fills often fit a nationwide permit with conditions. Big ones take longer.' },
      {
        say: 'Stormwater is the second big item. A building site strips cover and sends muddy runoff to the creek, so there is a permit for that.',
        board: {
          title: 'Construction stormwater',
          lines: [
            'One acre or more disturbed: a construction permit',
            'It requires a plan: the SWPPP',
            'Silt fences, basins, stable entrances, inspections',
            'States and cities may add their own rules',
          ],
        },
      },
      {
        check: {
          ask: 'Dana’s lot would disturb only 0.6 acre, not part of a larger project. Does the federal one-acre trigger apply?',
          replies: [
            'Yes; every site needs the permit',
            'Probably not, but state and local rules may still apply',
            'Only if it rains during construction',
          ],
          right: 1,
          why: 'The federal trigger is one acre or more. A smaller site often falls below it, but states and cities add their own grading and erosion rules, so you still check.',
        },
      },
      { say: 'For species, the Fish and Wildlife Service has a free tool, IPaC. Enter the site, and it lists the listed species and habitat the project might touch.' },
      { say: 'A private project with no federal link needs no NEPA study. But a Corps wetland permit is a federal action, so NEPA can arrive through that door.' },
      {
        check: {
          ask: 'IPaC shows a listed bat in Dana’s county. She says her private project can ignore it. What do you tell her?',
          replies: [
            'She is right; only federal projects must care',
            'Only if the lot is over ten acres',
            'No one may take a listed species, so talk with the Fish and Wildlife Service early',
          ],
          right: 2,
          why: 'The ban on harming a listed species applies to private landowners too. Talking with the Fish and Wildlife Service early shows what is needed, often before any money is spent.',
        },
      },
      { say: 'Let me show you why stormwater is a permit issue. At the stream table, we will pave a slope.' },
      {
        lab: {
          title: 'Paving the slope',
          at: 1,
          intro: 'Come to the stream table. The sand is a pretend building lot. We will see what paving does to the water leaving it.',
          steps: [
            {
              do: 'Sprinkle water on the bare sand slope',
              see: 'Most of the water soaks in. A thin, clear trickle reaches the stream, and it arrives slowly.',
            },
            {
              do: 'Lay a plastic sheet on the slope and sprinkle again',
              see: 'Water runs off at once in a sheet. The stream rises fast and turns cloudy with sand it picks up along the edges.',
            },
            {
              do: 'Compare the two runs',
              ask: 'What does paving do to runoff from the lot?',
              replies: [
                'Less water leaves, and it is cleaner',
                'More water leaves faster, carrying sediment and other pollutants',
                'Nothing changes, since the same rain falls',
              ],
              right: 1,
              why: 'Paved surfaces stop water soaking in, so more of it runs off, faster, and picks up sediment and oil on the way. That is the damage stormwater rules aim at.',
            },
            {
              do: 'Add a shallow basin at the foot of the slope',
              see: 'The basin fills and lets the water out slowly. Sand settles on its floor, and the stream runs clearer.',
            },
            {
              do: 'Ask what the basin is for',
              ask: 'Why do construction permits require basins, silt fences and a plan?',
              replies: [
                'To slow runoff and catch sediment before it reaches a stream',
                'To make the lot look tidy',
                'To raise water levels downstream',
              ],
              right: 0,
              why: 'Slowing the water lets sediment settle out, so less reaches the creek. The plan makes sure someone checks the controls after every storm.',
            },
          ],
          record: 'In your own words: how does a warehouse lot change the water that leaves it?',
          after: 'Now Dana’s paved lot is not an abstraction. Her permit and her basin are there for exactly that reason.',
        },
      },
      {
        check: {
          ask: 'Who decides whether a particular wetland is covered by the Clean Water Act?',
          replies: [
            'The Army Corps of Engineers, based on a delineation of what is there',
            'The client, once she signs a form',
            'The wetland scientist alone',
          ],
          right: 0,
          why: 'The scientist maps the site, but the Corps makes the call about whether a wetland is covered. You describe the map to the client and say who decides.',
        },
      },
      {
        say: 'Now the result: an email Dana can act on. Busy clients read the first lines and skim the rest, so the order matters.',
        board: {
          title: 'The client email',
          lines: [
            'Lead with the bottom line, in plain words',
            'What we know · what we do not know yet',
            'Next steps, and who does each one',
            'Honest timing: permits can take weeks to months',
            'Never promise what an agency decides',
          ],
        },
      },
      { say: 'Write it as you would send it. Plain words, short sentences, no jargon she has to look up. If you use a term like delineation, say what it is.' },
      {
        code: {
          title: 'Email to the client',
          kind: 'write',
          prompt: 'Write the email to Dana in four to eight sentences: the bottom line, what you know, what you still need, and the first next step. Plain words, and no promises about what an agency will decide.',
          starter: 'Hi Dana, you can build it, no problem.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Four to nine sentences', sentences: [4, 9] },
            { name: 'Mentions the wetland or its delineation', uses: '\\b(wetland|delineation)\\b', flags: 'i' },
            { name: 'Mentions stormwater or acres', uses: '\\b(stormwater|acres?)\\b', flags: 'i' },
            { name: 'Gives a next step', uses: '\\b(next step|first step|next|I recommend|I suggest)\\b', flags: 'i' },
            { name: 'Gives honest timing (weeks or months)', uses: '\\b(weeks|months)\\b', flags: 'i' },
            { name: 'Makes no guarantees', lacks: '\\b(guarantee|guaranteed|definitely will|no problem at all)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the short answer: it looks possible, but a few things need checking first.',
            'Say what you know (a possible wetland, about four acres of disturbance), what you do not know (species), and the first next step. Add honest timing.',
          ],
          solution: 'Hi Dana, the short answer is that your warehouse looks possible, but we need to check three things first. The low corner may be a wetland, and a wetland scientist should map it before we design around it. Because you will disturb about four acres, you will also need a construction stormwater permit and a plan for silt control. I do not yet know whether any listed species live nearby, so I will run the Fish and Wildlife Service’s online tool this week. The first next step is to hire the wetland scientist. Permits like these can take weeks to months, so please plan your schedule with that in mind.',
          review: 'A good client email gives a bottom line first, separates known from unknown, names the next step and an honest timeline, and promises nothing an agency decides.',
          after: 'That email would not embarrass a firm. It tells her what to do, and it does not promise what only the Corps can decide.',
        },
      },
      {
        note: {
          prompt: 'Write three questions you would ask Dana in a first phone call, before you give any advice.',
          example: 'Where exactly is the lot? How many acres will you clear? Is any money or approval coming from the government?',
        },
      },
      { pause: PAUSE },
      { say: 'That is a day of a real consultant. Next case: your manager hands you a proposed federal rule and asks for one page.' },
    ],
    recap: [
      'A site screen checks wetlands, acres disturbed, listed species, federal links and local rules before any advice.',
      'The Corps decides what wetlands are covered; the Clean Water Act’s reach narrowed after Sackett, but states may still protect them.',
      'One acre or more of disturbance usually needs a construction stormwater permit and a plan; private owners may not harm listed species either.',
      'A good client email gives the bottom line first, separates known from unknown, names the next step and promises no outcome.',
    ],
    words: [
      { term: 'delineation', means: 'a scientist’s map of where wetlands are on a site' },
      { term: 'Section 404', means: 'the Clean Water Act permit from the Corps for filling covered waters or wetlands' },
      { term: 'SWPPP', means: 'stormwater pollution prevention plan: the plan a construction permit requires' },
      { term: 'IPaC', means: 'the Fish and Wildlife Service’s online tool that lists species a project might touch' },
      { term: 'site screen', means: 'a short checklist of environmental issues to check before advising on a site' },
    ],
    homework: {
      deed: 'Screen a real vacant lot using only free public maps',
      how: '1. Pick a vacant lot or a development site near you that you can see from a public street. Do not walk onto private land. 2. Open the Fish and Wildlife Service’s IPaC tool and draw the area to see the species list. 3. Open FEMA’s flood map and note whether the site is in a flood zone. 4. Look at your county’s online zoning map and write the zone. 5. Write a half-page site screen with the five checklist items, marking what you could and could not learn.',
      link: 'https://ipac.ecosphere.fws.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'envs301-10',
    title: 'On the job: a briefing memo on a proposed rule',
    minutes: 13,
    goals: [
      'Find the key facts in a Federal Register notice and its docket',
      'Pull out what changes, who is affected, the numbers and the deadline',
      'Write a one-page briefing memo with the bottom line first',
    ],
    steps: [
      {
        say: 'Case two. You work for a trade group of small foundries. Monday, your manager says EPA proposed a soot rule, and she wants one page by Wednesday.',
        board: {
          title: 'ENVS 301 · Lesson 10: The briefing memo',
          lines: [
            'The case: one page for your manager by Wednesday',
            'Find the notice and docket; read in layers',
            'Pull out: what changes, who, numbers, deadline',
            'Bottom line first; name your sources',
          ],
        },
      },
      { say: 'Nobody expects you to read two thousand pages by Wednesday. They expect you to read the right fifteen, and to tell them what matters.' },
      { say: 'Start with the Federal Register notice. Its top has labeled parts, and the summary and dates take two minutes and tell you most of the story.' },
      {
        say: 'Learn the parts of a proposed rule notice. They are the same for almost every agency.',
        board: {
          title: 'Parts of a proposed rule notice',
          lines: [
            'SUMMARY: what the agency proposes, in a paragraph',
            'DATES: when comments are due',
            'ADDRESSES: where to send comments',
            'FOR FURTHER INFORMATION: a named contact',
            'SUPPLEMENTARY INFORMATION: the long explanation',
          ],
        },
      },
      { say: 'Regulations.gov holds the docket: the notice, its studies and the comments. A big rule often has a regulatory impact analysis of costs and benefits.' },
      { say: 'Read in layers. Summary and dates first. Then who is affected. Then the numbers. Skim the rest, and go deep only where your reader needs it.' },
      {
        say: 'The memo itself has a standard shape. A busy reader may stop after two sentences, so those two must carry the point.',
        board: {
          title: 'One-page briefing memo',
          lines: [
            'Bottom line: what it is and what we should do',
            'What changes: the new requirement, in a line or two',
            'Who is affected, and how many',
            'Costs and benefits: the agency’s numbers, with source',
            'Deadline and options',
          ],
        },
      },
      { say: 'You write the bottom line last, but you put it first. If your reader stops after the first two sentences, she should still know what to do.' },
      {
        check: {
          ask: 'In a Federal Register notice, where do you find the date comments are due?',
          replies: ['SUMMARY', 'DATES', 'FOR FURTHER INFORMATION'],
          right: 1,
          why: 'The DATES section gives the comment deadline and any hearing dates. SUMMARY says what is proposed, and the contact section names who to ask.',
        },
      },
      { say: 'Always say whose numbers they are. “EPA estimates” is honest. If you doubt a figure, say so separately and say why. Never quietly change it.' },
      {
        check: {
          ask: 'Which document in a major rule’s docket usually lays out the agency’s cost and benefit estimates?',
          replies: [
            'The regulatory impact analysis',
            'The public comments',
            'The notice’s contact list',
          ],
          right: 0,
          why: 'The regulatory impact analysis is where the agency shows its cost and benefit estimates and how it got them. Comments are opinions from the public.',
        },
      },
      { say: 'Here is an invented proposal. Your manager will ask for one number first: what does it cost one foundry?' },
      {
        say: 'Read the invented proposal. Everything in the memo will come from these lines.',
        board: {
          title: 'Invented proposal: small-foundry soot',
          lines: [
            'Limit soot from 0.04 to 0.02 pounds per million BTU',
            'Affects 120 small foundries nationwide',
            'EPA estimates cost: $40 million a year',
            'EPA estimates benefits: $90 million a year',
            'Comments due 60 days after publication',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per foundry',
          prompt: 'EPA estimates the rule would cost $40 million a year across 120 small foundries. About how much is that per foundry per year, if the cost is spread evenly?',
          answer: 333333,
          tolerance: 1000,
          unit: 'dollars a year',
          hints: [
            'Divide the total cost by the number of foundries.',
            '40,000,000 ÷ 120.',
          ],
          solution: '$40,000,000 ÷ 120 = about $333,333 a year per foundry. In the memo, call it “about $333,000, if spread evenly,” since real costs vary with size.',
          after: 'That one number will be the first thing your members ask. Note that it is an average, not each plant’s bill.',
        },
      },
      {
        check: {
          ask: 'You doubt the agency’s benefit number. What should your memo do?',
          replies: [
            'Replace it with your own number without saying so',
            'Leave the benefits out',
            'Report it as the agency’s estimate and flag your doubts and reasons separately',
          ],
          right: 2,
          why: 'A memo must be trustworthy. Report the agency’s figure as the agency’s, and put your doubt beside it, with your reason, so the reader can judge both.',
        },
      },
      { say: 'Write the memo now. Open with the bottom line and a recommendation, then what changes, who is affected, the numbers named as EPA’s, and the deadline.' },
      {
        code: {
          title: 'The briefing memo',
          kind: 'write',
          prompt: 'Using the invented proposal, write a briefing memo of five to ten sentences for your manager. Open with a recommendation, then say what changes, who is affected, EPA’s numbers (named as EPA’s) and the deadline.',
          starter: 'This rule is important.',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: 'Makes a recommendation', uses: '\\b(recommend|recommendation|we should)\\b', flags: 'i' },
            { name: 'Names the numbers as EPA’s', uses: 'EPA (estimates|projects|says|expects)|according to EPA', flags: 'i' },
            { name: 'Says how many foundries (120)', uses: '\\b120\\b' },
            { name: 'Gives a cost or benefit figure', uses: '\\$\\s?(40|90) million' },
            { name: 'Gives the deadline (60 days)', uses: '\\b(60|sixty) days\\b', flags: 'i' },
          ],
          hints: [
            'Open with “Bottom line:” and a recommendation, such as support with a request for a longer phase-in.',
            'Then give the change, the 120 foundries, “EPA estimates” the costs and benefits, and the 60-day comment deadline.',
          ],
          solution: 'Bottom line: I recommend that we submit a comment supporting the soot limit but asking EPA for a longer phase-in for small foundries. The proposal would cut the allowed soot from 0.04 to 0.02 pounds per million BTU. About 120 small foundries nationwide would be affected. EPA estimates the cost at $40 million a year and the benefits at $90 million a year, which works out to about $333,000 a year per foundry in costs. We have not checked EPA’s benefit figure ourselves, so we should read the regulatory impact analysis before we repeat it. Comments are due 60 days after publication, so we should draft by day 40.',
          review: 'A good memo puts the recommendation first, states the change in one line, attributes numbers to EPA, keeps the average cost clearly an average, and gives the deadline with a work plan.',
          after: 'A reader could act on that without opening the docket. That is the whole point of a briefing memo.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a briefing memo in order, and one sentence on why the bottom line goes first.',
          example: 'Bottom line, what changes, who is affected, numbers, deadline. The reader may stop early.',
        },
      },
      { pause: PAUSE },
      { say: 'From the policy desk to the plant floor. Next case: the monthly discharge report, where honesty is the whole job.' },
    ],
    recap: [
      'A Federal Register notice names the proposal in its SUMMARY and the comment deadline in DATES; the docket holds the studies and comments.',
      'A major rule’s regulatory impact analysis has the agency’s cost and benefit estimates; always say they are the agency’s.',
      'A briefing memo opens with the bottom line and a recommendation, then the change, who is affected, the numbers and the deadline.',
      'Turn totals into per-unit numbers a reader remembers, and say when one is an average.',
    ],
    words: [
      { term: 'docket', means: 'the public file for a rule: notice, studies and comments, on regulations.gov' },
      { term: 'regulatory impact analysis', means: 'the agency’s study of a major rule’s costs and benefits' },
      { term: 'bottom line', means: 'the one-or-two-sentence answer and recommendation, put first' },
      { term: 'phase-in', means: 'a schedule that brings a new requirement in gradually' },
    ],
    homework: {
      deed: 'Write a one-page briefing memo on a real proposed rule or local item',
      how: '1. On regulations.gov or federalregister.gov, find a real proposed environmental rule that is open for comment. If none interests you, use a local council or planning agenda item. 2. Read its summary and dates, then the part about who is affected. 3. Write a one-page memo to an imaginary manager: bottom line and recommendation, what changes, who is affected, the agency’s numbers named as its own, and the deadline. 4. List your sources at the bottom. 5. Save it as a file.',
      link: 'https://www.federalregister.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'envs301-11',
    title: 'On the job: the monthly discharge report',
    minutes: 14,
    goals: [
      'Work out a pollutant load from flow and concentration',
      'Check sample records and handle an exceedance honestly',
      'Write a factual note to a manager that includes the fix and the notice',
    ],
    steps: [
      {
        say: 'Case three. You are the compliance tech at a small cheese plant. It treats wastewater and discharges to a creek under a permit. Each month you report.',
        board: {
          title: 'ENVS 301 · Lesson 11: The monthly discharge report',
          lines: [
            'The case: a compliance tech at a food plant',
            'Lab data in, limits beside it, report out',
            'Loads, averages and honest exceedances',
            'Never adjust data: report it, and fix the cause',
          ],
        },
      },
      { say: 'That report is the DMR, the discharge monitoring report. You enter each result, the limit and whether you met it. An official signs it as true.' },
      {
        say: 'Know what goes in it. Most states take it online, but the content is the same.',
        board: {
          title: 'What the report holds',
          lines: [
            'Sample results from a certified lab, with dates',
            'Flow at the outfall, in million gallons a day',
            'Concentration (mg/L) and load (lb a day)',
            'Average and maximum, against the limits',
            'Any violation, with its cause and fix',
          ],
        },
      },
      { say: 'A limit can be a concentration or a load. A load is how much pollutant leaves in a day. The same concentration in more water is more pounds.' },
      {
        say: 'The conversion is standard in water work. Memorize the 8.34.',
        board: {
          title: 'Load formula',
          lines: [
            'Load (lb a day) = flow (MGD) × conc. (mg/L) × 8.34',
            'MGD = million gallons per day',
            '8.34 is the weight in pounds of one gallon of water',
            'Example: 0.25 × 20 × 8.34 = 41.7 lb a day',
          ],
        },
      },
      {
        check: {
          ask: 'The concentration in the discharge stays the same, but the flow doubles. What happens to the daily load?',
          replies: ['It doubles', 'It halves', 'It stays the same'],
          right: 0,
          why: 'Load is flow times concentration times a constant. Double the flow at the same concentration and twice as many pounds leave each day.',
        },
      },
      { say: 'Your turn. This month’s flow was 0.40 MGD and the suspended solids were 15 mg/L. What is the load in pounds a day?' },
      {
        solve: {
          title: 'The daily load',
          prompt: 'Flow is 0.40 MGD and suspended solids are 15 mg/L. Using load (lb a day) = flow × concentration × 8.34, what is the load?',
          answer: 50.04,
          tolerance: 0.3,
          unit: 'pounds a day',
          hints: [
            'Multiply 0.40 × 15 first.',
            '0.40 × 15 = 6. Then 6 × 8.34.',
          ],
          solution: '0.40 × 15 = 6. 6 × 8.34 = 50.04 pounds a day. If the permit limit were 55 lb a day, the plant would be under it.',
          after: 'About 50 pounds a day. A load limit and a concentration limit can pass or fail independently, so check both.',
        },
      },
      { say: 'A number is only as good as its sample. Marisol, our field technician, has a rack of labeled bottles at the sample shelf. Check them like an auditor.' },
      {
        lab: {
          title: 'Reading the bottle labels',
          at: 2,
          intro: 'Come to the sample shelf. Marisol has set out three sample bottles. Read each label, and decide what you can do with the result.',
          steps: [
            {
              do: 'Read bottle one’s label',
              see: 'Site: Outfall 001. Date and time written. Collector’s initials. Preservative noted. Delivered to the lab on ice.',
            },
            {
              do: 'Read bottle two’s label',
              ask: 'Bottle two has a site and a date, but no time and no initials. What is the right move?',
              replies: [
                'Use the result; the lab ran it anyway',
                'Flag it, find out what happened, and document whether it is usable',
                'Fill in the time and initials so it looks complete',
              ],
              right: 1,
              why: 'Gaps in the record can make a result unusable. Flag it and document what you find. Never invent details to fill the gap; that is falsifying a record.',
            },
            {
              do: 'Read bottle three’s record',
              see: 'The label is complete, but the cooler log shows it sat warm for most of a day, longer than the lab allows.',
            },
            {
              do: 'Decide about bottle three',
              ask: 'How should bottle three be handled?',
              replies: [
                'Report the result as it is and ignore the warm day',
                'Tell the lab and your manager, note the problem, and resample if the permit allows',
                'Throw it out and say nothing',
              ],
              right: 1,
              why: 'A warm sample may give a wrong result. Tell the lab and your manager, document the problem, and follow the permit on resampling. Hiding it would be the worst choice.',
            },
          ],
          record: 'In your own words: what does a sample label need to tell a stranger?',
          after: 'Marisol’s rule holds: a sample without its location, its date and its story is just dirt.',
        },
      },
      {
        say: 'Now the hard day: a number over the limit. Here is the order I follow. Every step matters, and the first one is to stay calm.',
        board: {
          title: 'When a limit is exceeded',
          lines: [
            'Confirm: recheck the number, the units and the sample',
            'Tell your manager the same day',
            'Read the permit for required notice; some is quick',
            'Report it on the DMR exactly as it happened',
            'Find the cause, fix it, write down what you did',
          ],
        },
      },
      { say: 'Knowingly falsifying a monitoring report is a federal crime under the Clean Water Act. A late honest report is bad; a false one is far worse.' },
      {
        check: {
          ask: 'A result is 52 mg/L against a 45 limit. A coworker says to rerun the test and report only the low result. What is right?',
          replies: [
            'Do it; more tests make better data',
            'Report all valid results; a rerun needs a documented reason, not a hoped-for number',
            'Round it down to 45',
          ],
          right: 1,
          why: 'Choosing the convenient number is falsification. A rerun is fine only with a real, written reason, and all valid results go in the report.',
        },
      },
      { say: 'Anyone can look up a plant’s record on EPA’s ECHO site: permits, inspections, violations, penalties. Assume regulators, neighbors and reporters will.' },
      {
        check: {
          ask: 'What can anyone see about a permitted plant on EPA’s ECHO site?',
          replies: [
            'Only the plant’s own sample data',
            'Nothing; enforcement records are private',
            'Permits, inspection history, violations and penalties',
          ],
          right: 2,
          why: 'ECHO is a public site. Its records of permits, inspections and violations are open to anyone, which is one reason honest reporting matters.',
        },
      },
      { say: 'Last piece: the note to your manager about an exceedance. Short, factual, and with the fix and the notice in it.' },
      {
        code: {
          title: 'The exceedance note',
          kind: 'write',
          prompt: 'On the 14th a sample showed 52 mg/L suspended solids; the daily maximum is 45. A jammed clarifier scraper was found. Write a note to your manager of four to eight sentences: what happened, the number and the limit, what you did, and the notice to the agency.',
          starter: 'Everything is fine.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'States the result (52)', uses: '\\b52\\b' },
            { name: 'States the limit (45)', uses: '\\b45\\b' },
            { name: 'Names the cause (clarifier or scraper)', uses: '\\b(clarifier|scraper)\\b', flags: 'i' },
            { name: 'Mentions the agency or regulator', uses: '\\b(agency|state|regulator)\\b', flags: 'i' },
            { name: 'Says to notify or report', uses: '\\b(notice|notify|report|tell|inform)\\w*\\b', flags: 'i' },
            { name: 'Does not hide or adjust data', lacks: '\\b(hide|cover up|delete|adjust the number)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the facts: the date, the result and the limit.',
            'Then the cause, the fix you made, and that you will notify the state agency as the permit requires and report the number as measured.',
          ],
          solution: 'On the 14th our weekly sample came back at 52 mg/L suspended solids, above the daily maximum of 45 mg/L. I found that the clarifier scraper had jammed, so solids were carried over to the outfall. I cleared the jam the same day, and a resample is set for the 16th. Please read the permit’s notice section with me today so we notify the state agency on time. I will report the 52 mg/L on this month’s DMR exactly as measured and attach a short note on the cause and the fix.',
          review: 'A good exceedance note is factual, gives the number and the limit, names the cause and the fix, and commits to honest reporting and any required notice. It does not blame or hide.',
          after: 'Facts, cause, fix, notice. That note protects the plant, the creek and you.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is honest reporting of a violation better for the plant than hiding it?',
          example: 'Records are public and checked; a false report is a crime, while an honest one shows the plant fixed it.',
        },
      },
      { pause: PAUSE },
      { say: 'One more case: choosing where a project goes, and who lives next to it. Fairness is a job skill too.' },
    ],
    recap: [
      'A discharge monitoring report holds results, flow, concentration, load, averages and any violations, signed as true.',
      'Load in pounds a day equals flow in MGD times concentration in mg/L times 8.34.',
      'A sample record must be complete and honest; flag gaps, never fill them in or pick the convenient result.',
      'On an exceedance, confirm, tell your manager, follow the permit’s notice rules, report it as it happened, and fix the cause.',
    ],
    words: [
      { term: 'DMR', means: 'discharge monitoring report, the periodic report of a permitted plant’s results' },
      { term: 'load', means: 'the weight of a pollutant leaving a plant per day' },
      { term: 'exceedance', means: 'a result above a permit limit' },
      { term: 'chain of custody', means: 'the written record of who handled a sample and when' },
      { term: 'ECHO', means: 'EPA’s public site for permit, inspection and violation records' },
    ],
    homework: {
      deed: 'Look up a real facility’s record on ECHO and write a short brief',
      how: '1. Go to EPA’s ECHO site and search for a facility near you with a water discharge permit. 2. Open its detailed report. 3. Write down its permit number, its inspection count over the last five years, and any violations or penalties shown. 4. Write five sentences summarizing its record fairly, with no guesses beyond the data. 5. Say one question you would ask the plant manager.',
      link: 'https://echo.epa.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'envs301-12',
    title: 'On the job: a siting review and the community',
    minutes: 13,
    goals: [
      'Screen sites by who lives nearby and who bears the traffic and noise',
      'Compare burdens per person, not only in total',
      'Write a plain public notice that invites real comment',
    ],
    steps: [
      {
        say: 'Case four. You are a city planner. A transit agency wants a diesel bus depot, three sites are on the table, and council wants a recommendation.',
        board: {
          title: 'ENVS 301 · Lesson 12: Siting and the community',
          lines: [
            'The case: where should a bus depot go?',
            'Screen: who lives near, who bears the traffic',
            'Compare burdens per person, not just totals',
            'Tell the public plainly, and listen',
          ],
        },
      },
      { say: 'Your job is not to find a villain. It is to put the facts side by side honestly, including the ones that will be unpopular.' },
      {
        say: 'A siting screen is a checklist, like the site screen in lesson nine, but it adds the people around the site.',
        board: {
          title: 'Siting screen',
          lines: [
            'Who lives within a half mile: how many, and who?',
            'Truck and bus routes: which streets, how many trips?',
            'Air, noise and light near homes and schools',
            'Land use: zoning, floodplain, existing pollution',
            'Federal money? Then NEPA and Title VI apply',
          ],
        },
      },
      { say: 'Census data gives population, age and income by neighborhood, free at data.census.gov. Some states have maps too, like California’s CalEnviroScreen.' },
      { say: 'Federal screening tools have been changed or taken offline lately. Check what is online today, and write down which tool and date you used.' },
      {
        say: 'Totals hide a lot. Look at the same trucks counted two ways.',
        board: {
          title: 'Burden per person',
          lines: [
            'Site X: 300 truck trips a day past 4,000 residents',
            'Spread across the whole city: 80,000 residents',
            'Per resident: 300 ÷ 4,000 = 0.075 trips',
            'Citywide: 300 ÷ 80,000 = 0.00375 trips',
          ],
        },
      },
      { say: 'Same trucks, very different experience. The total is identical. What changed is who stands next to the road.' },
      {
        check: {
          ask: 'Site X puts 300 truck trips a day past 4,000 residents, instead of spreading them over a city of 80,000. What does that show?',
          replies: [
            'The total harm changed',
            'The total is the same, but the burden per nearby resident is much higher',
            'Nothing; totals alone decide fairness',
          ],
          right: 1,
          why: 'The truck count did not change. The concentration of it on a few streets did, so each nearby resident bears far more. Per-person numbers reveal that.',
        },
      },
      { say: 'Your turn. Site Y would put 150 trips a day past 6,000 residents. Spread over 90,000 residents the same trips would be a far lighter load per person.' },
      {
        solve: {
          title: 'How much heavier per person?',
          prompt: 'Site Y: 150 truck trips a day past 6,000 residents. The same 150 trips spread across 90,000 residents. How many times higher is the per-resident exposure at Site Y?',
          answer: 15,
          tolerance: 0.1,
          unit: 'times',
          hints: [
            'Per resident at Site Y: 150 ÷ 6,000 = 0.025. Spread out: 150 ÷ 90,000.',
            'The trips cancel in the ratio, so it is just 90,000 ÷ 6,000.',
          ],
          solution: '150 ÷ 6,000 = 0.025 trips per resident. 150 ÷ 90,000 = about 0.00167. The ratio is 90,000 ÷ 6,000 = 15, so exposure is 15 times higher per nearby resident.',
          after: 'Fifteen times. In a report you would write “about 15 times,” and say who the 6,000 are.',
        },
      },
      {
        say: 'When a site carries a heavy burden you have four moves, in this order of preference.',
        board: {
          title: 'Ways to reduce a burden',
          lines: [
            'Avoid: choose a site or route that misses homes',
            'Reduce: cleaner buses, walls, trees, limited hours',
            'Compensate: air filters or a park, a last resort',
            'Involve: ask early, and change the plan if they are right',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is mitigation, not compensation?',
          replies: [
            'Rerouting buses off residential streets',
            'Paying neighbors a one-time check',
            'Giving each home a gift card',
          ],
          right: 0,
          why: 'Mitigation lowers the harm itself. Compensation pays people for harm that stays. Rerouting cuts the traffic past homes, so it is mitigation.',
        },
      },
      { say: 'A public meeting only works if people can come. Hold it in the evening, near the neighborhood, with plain-word notice in the languages people speak.' },
      {
        check: {
          ask: 'A council posts its notice only at city hall and holds the meeting at 2 PM on a Tuesday downtown. What is the weakness?',
          replies: [
            'None; it followed the rules',
            'Evening meetings are illegal',
            'The residents most affected may never see the notice or be able to attend',
          ],
          right: 2,
          why: 'A meeting nobody affected can attend is a formality, not a hearing. Notice where people look, and meet when and where they can come.',
        },
      },
      { say: 'Write the notice. No jargon, no spin: what is proposed, when and where, and how to comment.' },
      {
        code: {
          title: 'A plain public notice',
          kind: 'write',
          prompt: 'Write a notice for the public meeting in three to six sentences: what is proposed, when and where (make up a time and place), how to comment, and a plain promise about what the city will do with the comments.',
          starter: 'There will be a meeting about the depot.',
          tests: [
            { name: 'Between 55 and 130 words', words: [55, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Says what is proposed', uses: '\\bpropos\\w*|\\bplans\\b', flags: 'i' },
            { name: 'Gives a time (like 6:30 p.m.)', uses: '\\b\\d{1,2}(:\\d\\d)?\\s?(a\\.m\\.|p\\.m\\.|am|pm)', flags: 'i' },
            { name: 'Says how to comment', uses: '\\bcomment\\w*\\b', flags: 'i' },
            { name: 'Gives a way to reach the city', uses: '\\b(email|call|write|phone|online|mail)\\b', flags: 'i' },
            { name: 'Avoids jargon', lacks: '\\b(stakeholders?|synergy|leverage)\\b', flags: 'i' },
          ],
          hints: [
            'Open with what is proposed, in plain words, and invite people.',
            'Give a time and a place, then a way to comment by email or phone, then one honest promise about what happens to the comments.',
          ],
          solution: 'The city is proposing a new bus depot at one of three sites, and we want to hear from the people who live nearby. Come to the community meeting on Thursday, June 12, at 6:30 p.m. at the Oak Street Library. You can also comment by email at depot@examplecity.gov or by phone at 555-0100 until June 30. Every comment will be read and posted, and the city will explain in writing how it changed the plan, or why it did not.',
          review: 'A good notice is plain and specific: what, when, where, how to comment, and what the city will do with comments. It sounds like a neighbor, not a lawyer, and promises only what the city can deliver.',
          after: 'A notice like that can be read in thirty seconds and acted on. That is what meaningful involvement starts with.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a project with a positive total benefit still be unfair?',
          look: ['who', 'burden', 'neighbors', 'total'],
          model: 'The total adds everyone together, but the harm may fall on a few nearby people while the benefit is shared widely. Looking at per-person burden and who had a say shows what the total hides.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now worked four real cases. Next unit is yours: one project, from plan to finished brief, in your own town.' },
    ],
    recap: [
      'A siting screen adds the people around a site: how many, who, which streets, and what they would bear.',
      'Compare burdens per person; the same total can be light spread out and heavy on a few.',
      'Reduce burdens in order: avoid, reduce, compensate, and involve people early.',
      'A public notice is plain, gives time, place and how to comment, and promises only what the city will do.',
    ],
    words: [
      { term: 'siting', means: 'choosing where a facility such as a depot or plant will be built' },
      { term: 'burden', means: 'the harm a project puts on the people who live near it' },
      { term: 'mitigation', means: 'steps that reduce a harm itself, such as rerouting traffic' },
      { term: 'Title VI', means: 'the civil rights law barring discrimination in programs with federal money' },
    ],
    homework: {
      deed: 'Compare two real local sites or routes by burden per person',
      how: '1. Pick a real or imagined local project, such as a trash transfer site or a truck route, with two possible locations. 2. Use Census QuickFacts or data.census.gov to find the population of the nearest neighborhood or town for each. 3. Make up a clear trips-a-day number for the project and compute trips per resident for each location. 4. Write one paragraph saying which site you would choose and who would object. 5. Write a three-sentence public notice for the meeting.',
      link: 'https://data.census.gov/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'envs301-13',
    title: 'Your project: plan a policy brief',
    minutes: 12,
    goals: [
      'Choose a real, open local environmental decision for your brief',
      'Write the question your brief will answer, and who will read it',
      'Make a plan with sources and dates you can keep',
    ],
    steps: [
      {
        say: 'Unit four is one project. You will write a two-page policy brief on a real environmental decision near you, and send a comment on it.',
        board: {
          title: 'ENVS 301 · Lesson 13: Plan your policy brief',
          lines: [
            'Your project: a two-page brief on a real local decision',
            'Four sittings: plan · gather · check · finish',
            'Choose a decision with a public record and a date',
            'Write the plan: question, reader, sources, dates',
          ],
        },
      },
      { say: 'Four lessons, four sittings of homework. Each lesson teaches what that step needs, and your homework is that step, done in real life.' },
      { say: 'A brief is not an essay. It answers one question for one reader with little time: should the decision-maker do this, and why?' },
      {
        say: 'The choice of decision matters more than any other choice you make. A good one makes everything after it easier.',
        board: {
          title: 'A good decision to pick',
          lines: [
            'Real and local: a council item, a permit, a state rule',
            'Open: a record you can read and a date you can meet',
            'Small enough to grasp in four sittings',
            'Environmental: air, water, land, species, waste',
            'Something you can say a fair thing about',
          ],
        },
      },
      { say: 'Where to look: your city or county agendas and minutes, your state environmental agency’s public notices, and regulations.gov for federal ones.' },
      { say: 'Pick a decision with a deadline you can meet. A hearing in two days is too soon. A decision made last year is history, not a project.' },
      {
        check: {
          ask: 'Which is the best choice for your project?',
          replies: [
            'A county permit decision made last year',
            'A council item on a stormwater fee, vote in five weeks, staff report online',
            'The future of the global climate',
          ],
          right: 1,
          why: 'It is local, open, has a record to read and a date to meet, and is small enough to finish. The other two are over, or too big to answer in two pages.',
        },
      },
      {
        say: 'Here is the shape of the finished brief. You already own every part of it from this course.',
        board: {
          title: 'Your brief, section by section',
          lines: [
            'Question: should [who decides] do [what]?',
            'Bottom line: your answer, in two sentences',
            'What is proposed, and the law that governs it',
            'Costs and benefits, and who bears them',
            'Recommendation, one change you ask for, and sources',
          ],
        },
      },
      { say: 'Lesson five gives you the law, six and seven the numbers, eight and ten the reading, twelve the fairness, and nine to eleven how to write to a reader.' },
      {
        check: {
          ask: 'Which is a good question for a policy brief?',
          replies: [
            'Is pollution bad?',
            'What is the history of the Clean Water Act?',
            'Should the county board approve the quarry permit as written, or add a wetland buffer?',
          ],
          right: 2,
          why: 'A brief question names the decision-maker and offers a choice they can actually make. The other two have no decision attached.',
        },
      },
      { say: 'List who is affected: neighbors, the applicant, the agency, workers, a downstream town. A brief that sees only one side is an advertisement.' },
      {
        say: 'Now write your plan on one card. It is short, and it keeps you honest when the project gets messy.',
        board: {
          title: 'Plan card',
          lines: [
            'Decision: what, where, and who decides',
            'Reader: the office or person who decides',
            'Law that applies: your triage from lesson 5',
            'Three sources I will read, and when',
            'My four sitting dates and the deadline',
          ],
        },
      },
      { say: 'Write it as a short paragraph. You can change it later. A plan written down beats one in your head, and you will use it in every lesson to come.' },
      {
        code: {
          title: 'Your plan card',
          kind: 'write',
          prompt: 'Write your plan card as a paragraph of three to six sentences: the decision and who decides, the question your brief will ask, the law you think applies, and one date you must meet. Use a real decision if you have chosen one; otherwise an example.',
          starter: 'I will write about pollution.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Asks a question with should or whether', uses: '\\b(should|whether)\\b', flags: 'i' },
            { name: 'Names who decides', uses: '\\b(council|board|commission|agency|committee|EPA|department)\\b', flags: 'i' },
            { name: 'Names a law, permit or rule', uses: '\\b(Clean Water Act|Clean Air Act|NEPA|Endangered Species Act|zoning|state law|permit)\\b', flags: 'i' },
            { name: 'Gives a date or deadline', uses: '\\b(by|before|due|deadline)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
          ],
          hints: [
            'Start with the decision and who decides, such as a county board voting on a permit.',
            'Add the question (“whether the board should…”), the law that seems to apply, and the date you must send your comment by.',
          ],
          solution: 'My brief is about the county board’s vote on a gravel quarry permit next to Mill Creek. The question is whether the board should approve the permit as written or add a wetland buffer and a limit on truck hours. The Clean Water Act’s stormwater rules and the county’s zoning code seem to apply. I will read the staff report, the draft permit and the public comments, and I must send my comment by June 20, before the vote on June 24.',
          review: 'A good plan card names a real decision and who makes it, asks a question with a choice in it, names the law that seems to apply, and has a date. It is specific enough that a stranger could find the decision.',
          after: 'That card is your compass for the next three sittings. Tape it where you will see it.',
        },
      },
      {
        check: {
          ask: 'Your comment deadline is 28 days away, and you have four sittings. Which plan is wiser?',
          replies: [
            'Space the sittings over about three weeks, finishing with days to spare',
            'Do all four on day 27',
            'Skip the checking step to save time',
          ],
          right: 0,
          why: 'Spacing the work lets you notice mistakes and gather what you missed. A deadline day always has surprises, so leave days in hand.',
        },
      },
      {
        note: {
          prompt: 'Write your four sitting dates and one thing you will do at each. Put them in your calendar after class.',
          example: 'Mon: plan. Thu: gather facts. Next Mon: check numbers. Thu: finish and send.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan in hand, next time you gather the record and build your numbers. Bring your decision, and bring your skepticism.' },
    ],
    recap: [
      'Your project is a two-page policy brief on one real, open local environmental decision, finished in four sittings.',
      'Choose a decision with a public record, a date you can meet and a size you can grasp.',
      'A brief asks one question of one reader, naming who decides and the choice they face.',
      'Write a plan card with the decision, reader, law, sources and dates, and keep the sitting dates.',
    ],
    words: [
      { term: 'policy brief', means: 'a short document that tells a decision-maker what to do and why' },
      { term: 'decision-maker', means: 'the person or body that makes the choice your brief is about' },
      { term: 'stakeholder', means: 'a person or group affected by a decision' },
      { term: 'public record', means: 'documents about a decision that the public may read' },
    ],
    homework: {
      deed: 'Choose your decision and write your plan card',
      how: '1. Search your city or county website for agendas and public notices, or regulations.gov for a federal item, and find an open environmental decision with a date ahead. 2. Save the link to its record. 3. Write your plan card: the decision, who decides, your question, the law you think applies, three sources, and the deadline. 4. Put your four sitting dates in your calendar. 5. Keep the card; you will use it all unit.',
      link: 'https://www.regulations.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'envs301-14',
    title: 'Your project: gather the record and the numbers',
    minutes: 14,
    goals: [
      'Read a public record in layers and note every fact with its source',
      'Judge how much to trust each source',
      'Build a small cost-benefit table with per-person numbers',
    ],
    steps: [
      {
        say: 'Today is the digging. Your goal is a notebook page of facts, each with a source and a page, and one small table of costs and benefits.',
        board: {
          title: 'ENVS 301 · Lesson 14: Gather the record and the numbers',
          lines: [
            'Read the record in layers; note the page of each fact',
            'Judge your sources: primary beats secondary',
            'Build a small cost-benefit table',
            'Turn big totals into per-person amounts',
          ],
        },
      },
      { say: 'Read the staff report or the notice first. It is the agency’s own account, and it names the other documents worth your time.' },
      {
        say: 'Write each fact with its source on the same line. In week three you will thank yourself for it.',
        board: {
          title: 'A notebook line',
          lines: [
            'Source, page: the fact',
            'Example: Staff report, p. 12: 40 truck trips a day',
            'Add the date you read it, and the link',
            'Quote exactly in quotation marks; paraphrase otherwise',
          ],
        },
      },
      {
        say: 'Not every source weighs the same. A reviewer sorts them quickly, and so should you.',
        board: {
          title: 'Source strength',
          lines: [
            'Primary: the law, the permit, the agency report, the data',
            'Expert: a university or agency study, a named scientist',
            'Secondary: a news story that names its sources',
            'Weak: unsigned posts, slogans, one angry comment',
          ],
        },
      },
      { say: 'Weak does not mean useless. A neighbor’s comment on how the creek smells is evidence of an experience. It is not a measurement, so say which it is.' },
      { say: 'Reviewers sort sources into the agency’s own, the experts’ and everyone else’s. Weigh them in that order.' },
      { say: 'Try sorting sources the way a reviewer would, at the sample shelf.' },
      {
        lab: {
          title: 'The evidence tray',
          at: 2,
          intro: 'Come to the sample shelf. Four documents are laid out in a tray. Decide how you would use each one.',
          steps: [
            {
              do: 'Open the tray',
              see: 'Four cards lie in it: the county’s staff report, a university water-quality study, a local news story and an anonymous social media post.',
            },
            {
              do: 'Look for the permitted truck trips',
              ask: 'Where would you find the permitted number of truck trips?',
              replies: [
                'In the draft permit or the staff report',
                'In the social media post',
                'In a news headline',
              ],
              right: 0,
              why: 'The permit and staff report are primary sources, so the number comes from the document that sets it. A post or headline repeats it, at best.',
            },
            {
              do: 'Look at the social media post',
              ask: 'The post says the quarry “poisoned” the creek, with no data. How do you use it?',
              replies: [
                'Quote it as a fact',
                'Treat it as a lead to check against measured data, not as evidence itself',
                'Ignore everything neighbors say',
              ],
              right: 1,
              why: 'A claim with no data is a lead. Check it against measurements. Neighbors’ experience can still matter as testimony, but label it that way.',
            },
            {
              do: 'Check the news story',
              ask: 'The story gives a creek sediment number but names no source. What next?',
              replies: [
                'Use it; news is always right',
                'Round it up to be safe',
                'Find the original source, or leave the number out',
              ],
              right: 2,
              why: 'A number with no source cannot be checked. Trace it to its origin, or do not use it. Guessing or rounding up makes it worse.',
            },
          ],
          record: 'In your own words: which of your own sources are primary, and which are not?',
          after: 'Primary sources carry the numbers. The rest add color and leads, and you label them that way.',
        },
      },
      {
        say: 'Now the small table. It does not need to be fancy. It needs to be honest and sourced.',
        board: {
          title: 'Mini cost-benefit table',
          lines: [
            'Three costs: a number, who pays, a source',
            'Three benefits, the same way',
            'One future amount, discounted at two rates',
            'One line on what you could not price',
          ],
        },
      },
      { say: 'Do not invent numbers. If the record has no cost, write “not given” and say who could supply it. An honest blank beats a made-up figure.' },
      {
        check: {
          ask: 'The record has no estimate of the cost to neighbors. What does an honest brief do?',
          replies: [
            'Makes up a plausible number',
            'States that the cost is not given and says who could supply it',
            'Leaves the cost out silently',
          ],
          right: 1,
          why: 'An honest gap is useful: it tells the decision-maker what to ask for. A made-up number misleads, and a silent omission hides a problem.',
        },
      },
      { say: 'Big totals mean little to a reader. Divide them: cost per household per year, trips per resident. Those numbers get remembered.' },
      {
        solve: {
          title: 'The cost per household',
          prompt: 'A stormwater fee will raise $1.8 million a year from 24,000 households. About how much is that per household per month?',
          answer: 6.25,
          tolerance: 0.05,
          unit: 'dollars a month',
          hints: [
            'First find the cost per household per year: 1,800,000 ÷ 24,000.',
            'That is $75 a year. Divide by 12 months.',
          ],
          solution: '$1,800,000 ÷ 24,000 = $75 a year per household. $75 ÷ 12 = $6.25 a month. In a brief, write “about $6 a month for a typical household,” and say it is an average.',
          after: 'About six dollars a month. A reader remembers that far better than 1.8 million.',
        },
      },
      {
        check: {
          ask: 'Which version of the same fact will a council member remember best?',
          replies: [
            'About $6 a month for a typical household',
            'A total of $1.8 million a year',
            'The program has three phases',
          ],
          right: 0,
          why: 'A small, concrete, per-person number is easy to picture and repeat. The total is true but abstract, and the phases say nothing about cost.',
        },
      },
      { say: 'Add your law line, too. From your triage in lesson five, name the law, the permit and who enforces it. Copy any rule number exactly.' },
      {
        check: {
          ask: 'Two sources give different creek sediment numbers. What do you do?',
          replies: [
            'Pick the one that fits your view',
            'Average them',
            'Report both, say how each was measured, and note the gap',
          ],
          right: 2,
          why: 'Differences often come from method, place or date. Reporting both with their basis lets the reader judge, and shows you did not choose to suit yourself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how will you decide which sources to trust most, and what will you do when two of them disagree?',
          look: ['primary', 'source', 'check', 'both', 'measured'],
          model: 'I will trust primary sources, like the permit, the staff report and measured data, most. When two disagree I will look at how each was measured, report both, and say which I find stronger and why.',
        },
      },
      { pause: PAUSE },
      { say: 'Your record is in your notebook. Next sitting you attack your own draft, before anyone else does.' },
    ],
    recap: [
      'Note every fact with its source, page and date, so you can find and defend it later.',
      'Primary sources carry the numbers; weak sources are leads or testimony, and you label them so.',
      'Never invent a number: write “not given” and say who could supply it.',
      'Turn totals into per-household or per-person figures, and report both when sources disagree.',
    ],
    words: [
      { term: 'primary source', means: 'the original document or data, such as the law, permit or agency report' },
      { term: 'notebook line', means: 'a fact written with its source, page and date' },
      { term: 'per-household figure', means: 'a total divided by the number of households, to make it concrete' },
      { term: 'not given', means: 'an honest note that the record does not state a figure' },
    ],
    homework: {
      deed: 'Fill your notebook with ten sourced facts and a mini table',
      how: '1. Open the record for your decision: the staff report, notice or permit. 2. Write at least ten facts, each with its source, page and date read. 3. Mark each source primary, expert, secondary or weak. 4. Build your mini table in a spreadsheet or on paper: three costs, three benefits, each with a number, who pays and a source, writing “not given” where needed. 5. Compute at least one per-household or per-person number, and mark one cost or benefit that repeats over several years so you can discount it next sitting.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'envs301-15',
    title: 'Your project: check it and make it stronger',
    minutes: 13,
    goals: [
      'Check every number in your brief against its source',
      'Test your result at a second discount rate and report whether it flips',
      'Answer the best objection and test the brief on a real reader',
    ],
    steps: [
      {
        say: 'Your draft is a first draft. Today you attack it, kindly, before a reader or an official does.',
        board: {
          title: 'ENVS 301 · Lesson 15: Check it and make it stronger',
          lines: [
            'Check every number: source, units, arithmetic',
            'Run a second discount rate',
            'State the strongest case against you',
            'Test it on a real reader, then revise',
          ],
        },
      },
      {
        say: 'Start with the numbers. A wrong number loses the whole brief, and the reader may never tell you why.',
        board: {
          title: 'Number check',
          lines: [
            'Does each number match its source, to the digit?',
            'Units: per year or total? tons or pounds? dollars or millions?',
            'Redo each calculation once, a different way',
            'Is every claim sourced or marked as my judgment?',
          ],
        },
      },
      { say: 'Next, sensitivity. Run your discounted number at a low and a high rate, like 3% and 7%. If your conclusion flips, say so plainly in the brief.' },
      { say: 'See how much the rate matters. A $1,000 benefit ten years out is worth $744.09 today at 3%, and $508.35 at 7%.' },
      {
        solve: {
          title: 'How much does the rate matter?',
          prompt: 'A $1,000 benefit arrives 10 years from now. Its present value is $744.09 at 3% and $508.35 at 7%. By what percent does the present value fall when the rate rises from 3% to 7%?',
          answer: 31.7,
          tolerance: 0.3,
          unit: 'percent',
          hints: [
            'Find the drop first: 744.09 − 508.35.',
            'The drop is 235.74. Divide it by the starting value, 744.09, and multiply by 100.',
          ],
          solution: '744.09 − 508.35 = 235.74. 235.74 ÷ 744.09 = 0.3168, so the value falls about 31.7%. A benefit far in the future is very sensitive to the rate.',
          after: 'Nearly a third gone from a change of rate alone. That is why you show two rates.',
        },
      },
      { say: 'Do not hide a flip. A brief that says “positive at 3%, negative at 7%” earns trust. One that hides it loses it at the first hard question.' },
      {
        check: {
          ask: 'Your project passes at 3% and fails at 7%. What should the brief say?',
          replies: [
            'Only the 3% result, since it supports your view',
            'The result at both rates, and that the answer depends on the rate',
            'Only the 7% result',
          ],
          right: 1,
          why: 'Both results are true, and the reader needs both. Saying the answer depends on the rate is honest and shows you understand the project’s limits.',
        },
      },
      { say: 'Now argue the other side. Steelman means stating the best version of the view you disagree with, in words its holders would accept.' },
      {
        say: 'This is how you stop being easy to dismiss. Do it carefully.',
        board: {
          title: 'Steelman steps',
          lines: [
            'Find the strongest reason the other side has',
            'Use their facts and their words, not a caricature',
            'Say what is true in it, then where you differ',
            'If it changes your mind a little, change the brief',
          ],
        },
      },
      { say: 'A brief that answers the best objection is far harder to dismiss. Officials read many that never mention one.' },
      {
        check: {
          ask: 'Which is a steelman of the quarry owner’s view?',
          replies: [
            'Opponents of the buffer are not worth answering',
            'Opponents of the buffer just want to save money',
            'The owner points to real job losses and delayed road work, and here is why that matters',
          ],
          right: 2,
          why: 'A steelman states the other side’s best case fairly, in terms they would recognize. The other two are dismissals, not arguments.',
        },
      },
      { say: 'Try it. Write the strongest argument against a wetland buffer on a quarry permit, then one sentence on where you still differ.' },
      {
        code: {
          title: 'The strongest opposing argument',
          kind: 'write',
          prompt: 'Imagine your brief supports adding a wetland buffer to a quarry permit. Write the strongest argument against it in three to five sentences, in words the quarry’s owner would accept, then one sentence on where you still differ.',
          starter: 'The owner is just greedy.',
          tests: [
            { name: 'Between 55 and 140 words', words: [55, 140] },
            { name: 'Three to seven sentences', sentences: [3, 7] },
            { name: 'Gives a reason with because or since', uses: '\\b(because|since)\\b', flags: 'i' },
            { name: 'Names a real concern (cost, jobs, time, delay or price)', uses: '\\b(cost|jobs|time|delay|price)\\w*\\b', flags: 'i' },
            { name: 'Says where you still differ', uses: '\\b(however|but|still|differ)\\b', flags: 'i' },
            { name: 'Does not call anyone names', lacks: '\\b(stupid|greedy|lying|liars?|idiots?|evil)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “The quarry’s owner would say…” and give a real reason, with because.',
            'Name a real cost, such as jobs or road prices, admit what is fair in it, then say where you still differ.',
          ],
          solution: 'The quarry’s owner would say a 100-foot buffer takes a tenth of the mineable land, because the best gravel lies along the creek. Fewer tons mean fewer jobs and higher prices for the county’s road projects. The owner would add that the site already has a stormwater permit and that the state inspects it twice a year. These are fair points, and the jobs matter. However, I still differ because the buffer protects the creek’s trout, and the permit as written has no limit on sediment from the haul road.',
          review: 'A good steelman states the other side’s best reasons fairly, concedes what is true in them, then says exactly where the writer still differs. It never insults.',
          after: 'That paragraph makes your brief stronger. A reader who sees their view stated fairly will keep reading.',
        },
      },
      { say: 'Finally, a real reader. Ask someone who is not in your class to read the first half page and tell you, in their own words, what you want.' },
      {
        say: 'This test finds problems nothing else does. Run it exactly like this.',
        board: {
          title: 'The reader test',
          lines: [
            'Give them only the first half page',
            'Ask: what is this about, and what is being asked?',
            'Do not explain; watch where they get stuck',
            'Fix those spots, not the reader',
          ],
        },
      },
      {
        check: {
          ask: 'A friend reads your bottom line and says, “So you want the city to ban trucks?” You never said that. What does it tell you?',
          replies: [
            'The bottom line is unclear; rewrite it until it says what you mean',
            'The friend did not read carefully; leave it',
            'Add more statistics',
          ],
          right: 0,
          why: 'If a fair reader misreads you, the writing is the problem. Rewrite the bottom line until a stranger can state it back correctly.',
        },
      },
      {
        note: {
          prompt: 'Write the four checks of this lesson as a list you can run on any document: numbers, rate, objection, reader.',
          example: 'Numbers match sources. Result at two rates. Best objection answered. A stranger can restate my ask.',
        },
      },
      { pause: PAUSE },
      { say: 'You have a checked, stronger draft. Next sitting you finish it, send it, and learn how to tell people what you did.' },
    ],
    recap: [
      'Check every number against its source, its units and a second calculation before anyone else sees it.',
      'Report the result at a low and a high discount rate, and say plainly when it flips.',
      'Steelman the best objection: state it fairly, concede what is true, then say where you differ.',
      'Test the first half page on a real reader; if they misread it, rewrite the writing, not the reader.',
    ],
    words: [
      { term: 'sensitivity', means: 'how much a result changes when an input such as the rate changes' },
      { term: 'steelman', means: 'stating the strongest fair version of a view you disagree with' },
      { term: 'reader test', means: 'asking a stranger to restate what a document wants' },
      { term: 'objection', means: 'a reason someone may give against your position' },
    ],
    homework: {
      deed: 'Check your brief: numbers, two rates, an objection and a reader',
      how: '1. Check at least five numbers in your draft against their sources and note any you fixed. 2. In a spreadsheet, run your discounted figure at 3% and 7% and write whether the conclusion changes. 3. Write one paragraph that states the best objection to your position fairly. 4. Ask one person outside class to read your first half page and tell you in their own words what it asks; write down what they said. 5. Make at least one change from what you learned.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'envs301-16',
    title: 'Your project: finish it, send it, show it',
    minutes: 14,
    goals: [
      'Polish and send your brief or comment through the real channel',
      'Write résumé bullets and a short portfolio entry for the project',
      'Tell the project in sixty seconds, and name what to learn next',
    ],
    steps: [
      {
        say: 'Last sitting. You will finish the brief, send it, and then work out how to tell people what you did.',
        board: {
          title: 'ENVS 301 · Lesson 16: Finish it, send it, show it',
          lines: [
            'Polish: two pages, plain words, sources listed',
            'Send it where the decision is made',
            'Name it on a résumé and in a portfolio',
            'Tell it in sixty seconds in an interview',
          ],
        },
      },
      {
        say: 'Polish first. A checklist saves you from the mistakes you can no longer see in your own writing.',
        board: {
          title: 'Final polish checklist',
          lines: [
            'The title is the question; the bottom line is two sentences',
            'Two pages at most, with headings a reader can skim',
            'Every number sourced; both discount rates shown',
            'The other side’s best point answered',
            'Sources listed at the end, with dates read',
          ],
        },
      },
      { say: 'Cut. Read it aloud once. Wherever you stumble, the reader will too. Use shorter sentences, shorter words, and one idea in a paragraph.' },
      { say: 'Most decisions have a door for the public: a comment form, a clerk’s email, a hearing sign-up. Find it in the notice and use it.' },
      { say: 'Send your brief, or a short comment with it attached. Sign it, be civil and be specific. Officials weigh facts and clear requests far above anger.' },
      { say: 'If no comment window is open, email the staff contact or your council member instead. This is your own analysis as a citizen. It is not legal advice.' },
      {
        check: {
          ask: 'Where should you send a comment on a pending permit decision?',
          replies: [
            'To the address or form the public notice names, or the staff contact',
            'Only to social media',
            'To any agency you can find',
          ],
          right: 0,
          why: 'Comments count when they go through the channel the notice names. Social media posts are not part of the record, and the wrong agency may never pass yours on.',
        },
      },
      {
        say: 'Now name it. A résumé bullet is short: a verb, what you did with a number, and the result.',
        board: {
          title: 'Résumé bullet formula',
          lines: [
            'Start with a verb: wrote, analyzed, compared, presented',
            'Say what, with a number: pages, rates, sources',
            'Say the result: submitted, shared with, adopted',
            'Keep it to one or two lines',
          ],
        },
      },
      { say: 'Weak: “Did a school project on the environment.” Strong: “Wrote a two-page policy brief on a county quarry permit and submitted it as public comment.”' },
      {
        check: {
          ask: 'Which résumé bullet is strongest?',
          replies: [
            'Interested in environmental policy',
            'Did a project about a quarry',
            'Wrote a two-page policy brief on a county permit and submitted it as public comment',
          ],
          right: 2,
          why: 'It starts with a verb, says what and how big, and names the result. The other two say nothing a reader can check.',
        },
      },
      { say: 'A portfolio is a folder or one web page: the brief as a PDF, a paragraph about it, and the link to the record. Keep private details off it.' },
      {
        say: 'In an interview, you will be asked about it. A simple shape keeps the story short and clear.',
        board: {
          title: 'Sixty-second story',
          lines: [
            'Situation: the decision, in one sentence',
            'Task: what you set out to answer',
            'Action: sources read, numbers run, a comment sent',
            'Result: what you found, and what you learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your project. Which opening fits the sixty-second story?',
          replies: [
            'I care about the planet.',
            'The county was deciding on a quarry permit; I asked whether a buffer was worth it.',
            'It was hard.',
          ],
          right: 1,
          why: 'It opens with the situation and the task, so the listener knows what you did and why. The others are feelings with no facts behind them.',
        },
      },
      { say: 'To go on: Water and Soil Resources for the science, Field Methods and GIS for maps and data, and economics or public administration.' },
      { say: 'Write your résumé bullets now, while the details are fresh. Use real numbers from your own project.' },
      {
        code: {
          title: 'Two résumé bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets, each on its own line starting with a hyphen and a space, and each starting with a verb. One is about the brief itself, and one is about the numbers or the comment you sent. Put a real number in each.',
          starter: 'Did a project on the environment.',
          tests: [
            { name: 'Between 28 and 90 words', words: [28, 90] },
            { name: 'Two or three lines that start with “- ”', count: '^- ', min: 2, max: 3, flags: 'm' },
            { name: 'Each starts with a strong verb', count: '^- (Wrote|Analyzed|Compared|Drafted|Submitted|Presented|Researched|Evaluated|Built|Reviewed)', min: 2, flags: 'm' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Start each line with “- ” and then a verb such as Wrote or Compared.',
            'Give a number in each: pages, discount rates, sources, or a date. Say a result, such as submitting public comment.',
          ],
          solution: '- Wrote a two-page policy brief on a county quarry permit, citing seven public sources and naming the law that applies\n- Compared costs and benefits at 3% and 7% discount rates and submitted public comment before the June 20 deadline',
          review: 'A good bullet begins with a strong verb, names what was done with a number, and states a result or an audience. It is one or two lines, not a paragraph.',
          after: 'Those two lines are real, checkable work. An employer can ask about every word of them, and you can answer.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what did you learn from this project that you would use in a job or in your own town?',
          look: ['learned', 'numbers', 'reader', 'rate', 'fair', 'source'],
          model: 'I learned to read a public record, trace each number to its source, test a result at more than one discount rate, state the other side’s best case fairly, and write so a busy reader can act on it.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this course asking why markets need rules. You finish it having used the rules yourself, on a real decision. Well done.' },
    ],
    recap: [
      'Polish to two pages, cut, read it aloud, and list your sources with the dates you read them.',
      'Send it through the channel the notice names, or to the staff contact, signed, civil and specific.',
      'A résumé bullet starts with a verb, gives a number and states a result.',
      'Tell the project as situation, task, action, result in about sixty seconds.',
    ],
    words: [
      { term: 'public comment', means: 'a written statement sent to an agency or board about a pending decision' },
      { term: 'portfolio', means: 'a folder or page showing your work, such as a brief with a short summary' },
      { term: 'résumé bullet', means: 'one short line naming what you did, how big, and the result' },
      { term: 'sixty-second story', means: 'a short answer: situation, task, action and result' },
    ],
    homework: {
      deed: 'Send your brief, then write your résumé bullets and story',
      how: '1. Make your final changes from your checklist and save the brief as a two-page PDF. 2. Send it or a short comment with it through the channel the notice names, or email the staff contact or your council member; keep a copy of what you sent. 3. Write two résumé bullets about the project, with numbers. 4. Write a sixty-second story in four sentences: situation, task, action and result. 5. Make a folder with the brief, your bullets and the link to the record.',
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
  {
    ask: 'A small brewery pipes its washdown water straight into a creek. It uses no federal money. Which permit comes first to mind?',
    replies: [
      'A Clean Air Act ozone plan',
      'A NEPA environmental impact statement',
      'An NPDES discharge permit, because a pipe is a point source',
      'An Endangered Species Act critical habitat designation',
    ],
    right: 2,
    why: 'A pipe into a creek is a point source, and the Clean Water Act requires a permit for it. NEPA needs a federal action, and the other two do not fit.',
  },
  {
    ask: 'A project costs $10,000 now and returns $4,000 in each of years 1 to 3. At 10% the benefits are worth about $9,947 today. What is the NPV?',
    replies: [
      'About −$53, so it narrowly fails at 10%',
      'About +$2,000, from adding $12,000 and subtracting $10,000',
      'About +$53, so it narrowly passes',
      'About −$4,000',
    ],
    right: 0,
    why: 'Discounting shrinks $12,000 of benefits to $9,947, which is $53 less than the cost. Adding without discounting is the common mistake behind +$2,000.',
  },
  {
    ask: 'A boiler burns 100 tons of coal a day at 2% sulfur. All the sulfur leaves as SO2, and SO2 weighs twice the sulfur. How many tons of SO2 a day?',
    replies: ['2 tons', '0.4 tons', '8 tons', '4 tons'],
    right: 3,
    why: 'Sulfur is 100 × 0.02 = 2 tons a day. Burning it doubles the mass to SO2, so 4 tons a day. Forgetting the doubling gives 2.',
  },
  {
    ask: 'A permit limits a plant to 5 lb of a pollutant per hour. It emits 44 lb in 8 hours. Is it within the limit?',
    replies: [
      'Yes; 44 pounds is under 50',
      'No; 44 ÷ 8 = 5.5 lb an hour, over 5',
      'Yes; the limit is 5 and there were 8 hours',
      'It cannot be told without the year’s total',
    ],
    right: 1,
    why: 'An hourly limit is compared with an hourly rate, so divide: 44 ÷ 8 = 5.5, which is over 5. The year’s total is a different limit.',
  },
  {
    ask: 'A permit has a monthly average limit of 30 mg/L and a daily maximum of 60. Weekly samples were 20, 25, 28 and 62. Which is true?',
    replies: [
      'Only the monthly average is exceeded',
      'Only the daily maximum is exceeded',
      'Both the daily maximum and the monthly average are exceeded',
      'Neither limit is exceeded',
    ],
    right: 2,
    why: 'The 62 is over the 60 maximum. The average is (20 + 25 + 28 + 62) ÷ 4 = 33.75, over 30. Each limit is checked on its own.',
  },
  {
    ask: 'Flow is 0.5 million gallons a day and suspended solids are 30 mg/L. Using load = flow × concentration × 8.34, what is the load?',
    replies: [
      'About 125 pounds a day',
      'About 15 pounds a day',
      'About 250 pounds a day',
      'About 1,250 pounds a day',
    ],
    right: 0,
    why: '0.5 × 30 = 15, and 15 × 8.34 = 125.1 pounds a day. Leaving out the 8.34 gives 15, the most common slip.',
  },
  {
    ask: 'A client will disturb 3 acres for a warehouse, and part of the lot is wet. What do you tell her to expect?',
    replies: [
      'No permits, because the project is private',
      'Probably a construction stormwater permit and plan, plus a wetland check by a scientist',
      'Only a NEPA statement',
      'A guarantee that the Corps will approve a fill',
    ],
    right: 1,
    why: 'Three acres is over the one-acre trigger, and a wet area needs a delineation. Never promise what an agency decides, and NEPA applies only to federal actions.',
  },
  {
    ask: 'Your lab result is over a permit limit. A coworker suggests dropping it and reporting only a lower rerun. What is right?',
    replies: [
      'Do it, since more data is better',
      'Round it down to the limit',
      'Wait until next month to decide',
      'Report all valid results; a rerun needs a documented reason, not a hoped-for number',
    ],
    right: 3,
    why: 'Picking the convenient number is falsification, which is a crime under the Clean Water Act. Report all valid data, document any real cause, and follow the notice rules.',
  },
  {
    ask: 'A depot would add 150 truck trips a day past 6,000 residents instead of spreading them over a city of 90,000. How much heavier is the load per nearby resident?',
    replies: [
      'About 15 times heavier',
      'About 150 times heavier',
      'The same, since the trips are the same',
      'About 1.5 times heavier',
    ],
    right: 0,
    why: 'Per resident the trips divide by the people, so the ratio is 90,000 ÷ 6,000 = 15. Totals look the same, but per-person burdens are very different.',
  },
  {
    ask: 'Your project brief passes at a 3% discount rate and fails at 7%. What should the brief do?',
    replies: [
      'Report only 3%, since it supports your view',
      'Drop the discounting entirely',
      'Report both rates and say plainly that the answer depends on the rate',
      'Report only 7% to be safe',
    ],
    right: 2,
    why: 'Both results are true, and the reader needs both. Showing the flip is honest and makes the brief harder to attack.',
  },
];

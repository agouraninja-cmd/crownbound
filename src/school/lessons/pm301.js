// PM 301 — Fair Housing & Landlord-Tenant Law. Professor Bayo Oyelaran, the
// Model Apartment, in the Land Office. Four lessons and the final test; the
// shape is written at the top of ./index.js. This is general education, not
// legal advice: landlord-tenant law differs by state, and each lesson says so.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'pm301-1',
    title: 'The Fair Housing Act and the protected classes',
    minutes: 13,
    goals: [
      'Name the seven federally protected classes',
      'Spot discrimination in an ad, a showing or a rule, including steering and harassment',
      'Rewrite an ad so that it describes the home and nothing else',
    ],
    steps: [
      {
        say: 'Welcome to the hardest class and the most important. One careless sentence at a showing can break federal law. We make sure you never say it.',
        board: {
          title: 'The Fair Housing Act',
          lines: [
            'The seven protected classes',
            'What the law covers',
            'Steering, harassment, retaliation',
            'Ads that describe the home, not the people',
          ],
        },
      },
      { say: 'The Fair Housing Act is a federal law from 1968. It bans discrimination in renting, selling, financing and advertising. See the poster by the door.' },
      {
        say: 'It protects seven classes. The first five came in 1968 and 1974. Disability and family status came in 1988. Copy the list.',
        board: {
          title: 'The seven protected classes',
          lines: [
            'Race · Color',
            'Religion · National origin',
            'Sex (orientation, identity: check your state)',
            'Disability',
            'Familial status: children under 18, or pregnancy',
          ],
        },
      },
      { say: 'That is seven: race, color, religion, national origin, sex, disability and familial status. No one may be treated worse for any of them.' },
      { say: 'HUD has enforced “sex” to cover sexual orientation and gender identity under some administrations, not others. Many states protect both outright.' },
      { say: 'Many states and cities add more: source of income, age, marital status, veteran status. The federal list is a floor. Check your own state.' },
      { say: 'Familial status covers households with a child under 18, or a pregnant woman. You may not refuse them, steer them, or add rules only they must follow.' },
      { say: 'One narrow exception: qualifying senior housing, such as some 55-and-older communities, may limit children. A building cannot just call itself that.' },
      {
        check: {
          ask: 'A building says, “No children under 12.” Which statement is right?',
          replies: [
            'It is fine if the owner lives there',
            'It discriminates by familial status, unless it truly qualifies as senior housing',
            'It is legal if posted',
            'It is a safety rule, so it is allowed',
          ],
          right: 1,
          why: 'Barring children is a familial-status violation, and a posted rule is covered even where the owner lives on site. Only true senior housing may do it.',
        },
      },
      {
        say: 'What does the law cover? More than the lease. Advertising, showings, application, rent, deposits, repairs, rules, harassment, and even evictions.',
        board: {
          title: 'Ways it goes wrong',
          lines: [
            'Disparate treatment: treating people differently',
            'Disparate impact: a neutral rule that hits a group',
            'Steering: guiding people toward or away from a place',
            'Harassment: unwelcome conduct, or sex for repairs',
            'Retaliation: punishing someone for asserting fair housing rights',
          ],
        },
      },
      { say: 'Disparate treatment is the obvious one: a manager says no, or yes, because of who someone is. It is the one most people picture.' },
      { say: 'Disparate impact is quieter. A fair-looking rule, like a ban on anyone with a criminal record, can hit one group harder, so it must serve a real need.' },
      { say: 'Steering is telling a family, “You’d like the building across town, it has a playground.” Even a kind comment steers if it rests on who they are.' },
      {
        lab: {
          title: 'What would you say?',
          at: 0,
          intro: 'Come to the demonstration table. Rosa has written five sentences used at real showings. You tell me which ones cross the line.',
          steps: [
            {
              do: 'Read the first sentence',
              ask: '“This building is mostly families, so you’ll probably feel more comfortable on the other side of town.” Is this a problem?',
              replies: ['No: it is only advice', 'No: it is a compliment', 'Yes: it steers a person away'],
              right: 2,
              why: 'It guides a person away from a place because of who they are, or who lives there. Describe the home’s features and let them choose.',
            },
            {
              do: 'Read the second sentence',
              ask: '“The unit is on the second floor, and there are 14 stairs.” Is this a problem?',
              replies: ['No: it describes the home', 'Yes: it targets disabled people', 'Yes: it is a safety warning'],
              right: 0,
              why: 'It states a fact about the home. Facts like stairs, price and size are exactly what you should tell everyone, in the same way.',
            },
            {
              do: 'Read the third sentence',
              see: '“We don’t get many people from that country here, it’s a quiet building.” This is discrimination on national origin, and it implies who “belongs.”',
            },
            {
              do: 'Read the fourth sentence',
              see: '“I can lower your rent if we spend a little time together.” This is quid pro quo sexual harassment: a housing benefit offered for sex. It is illegal.',
            },
            {
              do: 'Read the fifth sentence',
              ask: '“You filed a fair housing complaint against me, so I’m not renewing your lease.” What is it?',
              replies: ['Good management', 'A normal nonrenewal', 'Retaliation'],
              right: 2,
              why: 'Punishing someone for asserting fair housing rights is retaliation, which the Act bars on its own. It does not matter whether the complaint turns out to be right.',
            },
          ],
          record: 'In your own words: how would you answer a prospect who asks, “Who lives in this building?”',
          after: 'Describe the home, never the neighbors. That one habit prevents most violations.',
        },
      },
      {
        say: 'Advertising is covered too. An ad may not say or hint a preference. Words and pictures both count, and the ad speaks for the owner and the manager.',
        board: {
          title: 'Ad words to avoid',
          lines: [
            '“No kids,” “adults only,” “perfect for young couples”',
            '“Christian home,” “near church” as a draw',
            '“Single man preferred,” “ideal for professionals”',
            'Instead: bedrooms, rent, features, location, date',
          ],
        },
      },
      {
        check: {
          ask: 'Which listing is safest?',
          replies: [
            '“Perfect for a quiet couple”',
            '“Ideal for singles”',
            '“Sunny one-bedroom. $1,250. Laundry on site. Available Aug 1.”',
            '“Adults only, no exceptions”',
          ],
          right: 2,
          why: 'Only the sunny one-bedroom ad describes the home. The others tell certain people they are welcome and others that they are not.',
        },
      },
      {
        code: {
          title: 'Rewrite the ad',
          kind: 'write',
          prompt: 'Rewrite this ad so it describes only the home. Keep the facts: one bedroom, $1,250 a month, laundry on site, a bus line two blocks away. Write 2 to 4 sentences.',
          starter: 'Quiet building, perfect for young professionals. No kids. Walk to church. Great for a single man. One-bedroom, $1,250, laundry on site, bus line two blocks away.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Says it is a one-bedroom', uses: 'bedroom', flags: 'i' },
            { name: 'States the rent', uses: '1,?250' },
            { name: 'Mentions the laundry', uses: 'laundry', flags: 'i' },
            { name: 'Mentions the bus line', uses: 'bus', flags: 'i' },
            { name: 'Says nothing about who should or should not live there', lacks: '\\b(kids?|child(ren)?|young|professionals?|church|singles|single (man|woman|person|people|parent|mom|dad|professional)|couples?|adults?|(?<!single[- ])famil(y|ies)(?! room)|men|man|women|woman|students?|seniors?|retired)\\b', flags: 'i' },
          ],
          hints: [
            'Delete every phrase about who the home is for. Keep only facts about the home itself.',
            'Say how many bedrooms, the rent, the laundry and where the bus line is, in plain sentences.',
          ],
          solution: 'One-bedroom apartment, $1,250 a month. Laundry is on site, and a bus line is two blocks away.',
          review: 'The professor looks for an ad that gives facts about the home only, with no mention of who should live there, in clear sentences.',
          after: 'That ad is just as useful, and now it is legal. Features, price, location, date.',
        },
      },
      { say: 'Know the exceptions, then forget them. Small owner-occupied buildings and some owners renting a single house are exempt from parts of the law.' },
      { say: 'A professional manager should never count on one. An 1866 law bars race bias in any rental, and the ad rule covers even exempt owners.' },
      {
        say: 'If you break the rules, the cost is real. A resident can file with HUD within one year or sue in court within two years.',
        board: {
          title: 'If a violation is found',
          lines: [
            'Complaint to HUD: within 1 year',
            'Federal lawsuit: within 2 years',
            'Penalties can reach tens of thousands of dollars',
            'Plus damages, attorney’s fees, and a record',
            'Testers may check how you treat callers',
          ],
        },
      },
      { pause: 'Questions on the classes, the ways it goes wrong, or the ads?' },
      {
        note: {
          prompt: 'In your own words: list the seven protected classes and one sentence you will never say at a showing.',
          example: 'Race, color, religion, national origin, sex, disability and familial status. I will never say who “fits in” here.',
        },
      },
    ],
    recap: [
      'The Fair Housing Act protects race, color, religion, national origin, sex, disability and familial status. States add more.',
      'Discrimination can be unequal treatment, a neutral rule with unjustified impact, steering, harassment or retaliation.',
      'Describe the home, never the neighbors, in ads and in person.',
      'A complaint can come within a year of the act. Penalties are heavy, and the exceptions are narrow: a manager should not count on them.',
    ],
    words: [
      { term: 'protected class', means: 'a group the Fair Housing Act forbids housing providers to discriminate against' },
      { term: 'familial status', means: 'having a child under 18 in the household, or being pregnant' },
      { term: 'disparate treatment', means: 'treating people differently because of a protected class' },
      { term: 'disparate impact', means: 'a neutral rule that harms a protected group without a real need' },
      { term: 'steering', means: 'guiding people toward or away from a home or area because of a protected class' },
      { term: 'retaliation', means: 'punishing someone for asserting their fair housing rights' },
    ],
    homework: {
      deed: 'Review ten real rental listings for fair-housing problems',
      how: 'Open ten rental listings on any public site. Underline any wording about people rather than the home. Rewrite any problem ad as facts about the home. Then find your own state’s fair housing agency page and write down any protected classes it adds to the federal seven.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_overview',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'pm301-2',
    title: 'Disability: accommodations and assistance animals',
    minutes: 14,
    goals: [
      'Tell a reasonable accommodation from a reasonable modification, and who pays for each',
      'Handle a request, including what you may and may not ask',
      'Explain how assistance animals differ from pets under fair housing',
    ],
    steps: [
      {
        say: 'Disability is the biggest source of fair housing complaints. It is also where doing right takes a little more thought. Let’s go carefully.',
        board: {
          title: 'Disability and Housing',
          lines: [
            'Who is covered',
            'Accommodation and modification',
            'Handling a request',
            'Assistance animals',
          ],
        },
      },
      { say: 'Under the Act, a person has a disability if a physical or mental impairment substantially limits a major life activity. A record of one counts too.' },
      { say: 'Major life activities include walking, seeing, hearing, learning and working. Being regarded as disabled counts. Current illegal drug use does not.' },
      {
        say: 'Two ideas matter. An accommodation changes a rule or practice. A modification changes the physical home. Copy this down.',
        board: {
          title: 'Accommodation vs modification',
          lines: [
            'Accommodation: a change in a rule, policy or service',
            'e.g. an assigned parking spot near the door',
            'Modification: a change to the physical space',
            'e.g. a grab bar, a ramp, a lower peephole',
            'Both must be reasonable',
          ],
        },
      },
      { say: 'The owner usually bears an accommodation’s cost. In most private housing the resident pays for a modification. Subsidized housing can differ.' },
      { say: 'The manager may not refuse a reasonable modification. Where it is reasonable, the owner may require the interior restored at move-out.' },
      {
        check: {
          ask: 'A resident who uses a wheelchair asks for an assigned parking space near the door, though spaces are first-come. What is this?',
          replies: [
            'A modification: it changes the building',
            'A reasonable accommodation: a change to a rule',
            'A violation of the lease',
            'An unreasonable favor',
          ],
          right: 1,
          why: 'Changing a parking rule for a person with a disability is an accommodation. It usually costs the owner little, so it is typically reasonable.',
        },
      },
      { say: 'A request can come in any form: a letter, a call, a casual remark. There are no magic words. It need not say “reasonable accommodation.”' },
      {
        say: 'How you respond matters. Take the request seriously, write it down, and talk with the resident. Do not make it hard.',
        board: {
          title: 'Handling a request',
          lines: [
            'Log it the day it is made',
            'If the disability and need are obvious: no proof needed',
            'If not: you may ask for reliable information about need',
            'Never ask for the diagnosis or medical records',
            'Reply promptly, in writing; no reply can be a denial',
          ],
        },
      },
      { say: 'The need must connect to the disability. Limited mobility can justify a close parking spot. Wanting a shady spot does not.' },
      { say: 'You may deny only for limited reasons: an undue financial or administrative burden, a fundamental change to the housing, or a direct threat.' },
      { say: 'Even then, the law expects you to talk and look for another option. Do not just say no. “Can we do this another way?” is the question.' },
      {
        lab: {
          title: 'A request at the leasing desk',
          at: 1,
          intro: 'Come to the leasing desk. A resident just told Rosa she has a disability and needs her dog with her. The lease says no pets. Let’s handle it.',
          steps: [
            {
              do: 'Hear the request',
              see: 'The resident says, “I have anxiety and my dog helps me. I need to keep her here.” She has not used any special words.',
            },
            {
              do: 'Decide what Rosa says first',
              ask: 'What is the best first reply?',
              replies: [
                '“No pets, it’s in your lease.”',
                '“Prove it with your medical records.”',
                '“Thank you for telling me. Let me see how we can make this work.”',
              ],
              right: 2,
              why: 'The request counts even without special words. The first step is to take it seriously and open a conversation. The lease’s no-pets rule is exactly what an accommodation can bend.',
            },
            {
              do: 'Ask about the need',
              ask: 'The disability is not obvious. What may Rosa ask?',
              replies: [
                'For reliable information that she has a disability and needs the animal for it',
                'For her diagnosis and medical records',
                'For proof of the animal’s training certificate',
              ],
              right: 0,
              why: 'You may confirm the disability and the need. You may not ask for the diagnosis or records, and you may not require a training certificate or a registration.',
            },
            {
              do: 'Settle the fees',
              ask: 'The lease has a $300 pet deposit and $35 monthly pet rent. What applies to this dog?',
              replies: [
                'Both, it is a dog',
                'Only the deposit',
                'Neither: an assistance animal is not a pet, so no pet fees',
              ],
              right: 2,
              why: 'Assistance animals are not pets under fair housing, so no pet deposit, fee or pet rent. The resident is still responsible for any damage the animal causes.',
            },
            {
              do: 'Write it down',
              see: 'Rosa sends a short written approval and adds a note to the file. She also reminds the resident of the usual rules everyone follows: clean up after the dog, and keep her under control.',
            },
          ],
          record: 'In your own words: what may you ask, what may you not ask, and what may you not charge?',
          after: 'Ask only what you need, charge nothing extra, and answer quickly. That is the whole job.',
        },
      },
      {
        say: 'Now the animals. A service animal under the ADA is a dog, and sometimes a miniature horse, trained to do work or tasks for a person with a disability.',
        board: {
          title: 'Assistance animals',
          lines: [
            'Service animal: trained to do work or tasks',
            'Support animal: gives comfort or help; no special training',
            'Both are assistance animals under fair housing',
            'Neither is a pet: no pet fees or pet deposits',
            'The resident pays for any damage',
          ],
        },
      },
      { say: 'Fair housing is broader than the ADA. A support animal, helping by comfort or presence without task training, can be an assistance animal at home.' },
      { say: 'You can say no if that animal is a direct threat or would cause serious damage that cannot be reduced. Judge its behavior, not its breed.' },
      {
        check: {
          ask: 'A resident’s dog is a breed an insurer dislikes. The resident has a documented need for it. What should the manager do?',
          replies: [
            'Deny it, because of the breed',
            'Evaluate the actual animal’s behavior, not its breed',
            'Charge a larger deposit',
            'Ignore the request',
          ],
          right: 1,
          why: 'Breed or size restrictions in the lease do not apply to an assistance animal. Only a direct threat or serious damage, shown by that animal’s conduct, justifies a denial.',
        },
      },
      {
        code: {
          title: 'Reply to a resident',
          kind: 'write',
          prompt: 'A resident writes: “I have a disability and I need my dog with me. Your lease says no pets.” Write the manager’s reply in 3 to 6 sentences.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Thanks the resident', uses: 'thank|appreciate', flags: 'i' },
            { name: 'Refers to the request for an accommodation or an assistance animal', uses: 'accommodation|assistance animal|service animal|support animal|service dog', flags: 'i' },
            { name: 'Mentions the dog or the animal', uses: '\\b(dog|animal)\\b', flags: 'i' },
          ],
          hints: [
            'Start by thanking the resident and saying you will work with them. Do not start with the no-pets rule.',
            'Say the request is a reasonable accommodation, mention the dog, and give one clear next step, such as a short call.',
          ],
          solution: 'Thank you for telling us. We take your request seriously and will treat it as a request for a reasonable accommodation for your assistance animal, so the lease’s no-pets rule does not by itself decide it. Please call me or reply with a good time to talk. If your disability is not obvious, we may ask for brief, reliable information about your need for the dog, but never your diagnosis. We are glad to help.',
          review: 'The professor looks for a warm, prompt reply that treats the request as an accommodation, does not demand a diagnosis or medical records, and gives a clear next step.',
          after: 'That is a reply that protects the resident, the owner and you.',
        },
      },
      { say: 'One more rule: buildings of four or more units first occupied after March 1991 must meet basic accessibility design standards.' },
      { pause: 'Questions on accommodations, modifications or animals?' },
      {
        explain: {
          ask: 'Explain what a manager may ask and may not ask when a resident requests an assistance animal, and why no pet fee applies.',
          look: ['disability', 'need', 'diagnosis', 'pet', 'fee', 'damage'],
          model: 'I may ask for reliable information that the person has a disability and needs the animal. I may not ask for a diagnosis or medical records. It is not a pet, so there is no pet deposit, fee or rent, but the resident pays for damage it causes.',
        },
      },
    ],
    recap: [
      'An accommodation changes a rule, usually at the owner’s cost. A modification changes the space, usually at the resident’s cost.',
      'A request can be in any form. Log it, reply promptly, and never ask for a diagnosis or medical records.',
      'Assistance animals are not pets: no pet fees or deposits, but the resident pays for damage.',
      'Deny only for undue burden, a fundamental change or a direct threat, judged on the specific animal, not its breed.',
    ],
    words: [
      { term: 'reasonable accommodation', means: 'a change in a rule, policy or service that lets a person with a disability use their home' },
      { term: 'reasonable modification', means: 'a physical change to a home or its common areas for a person with a disability' },
      { term: 'service animal', means: 'a dog (or in some cases a miniature horse) trained to do work or tasks for a person with a disability' },
      { term: 'support animal', means: 'an animal that helps a person with a disability through its presence, without task training' },
      { term: 'direct threat', means: 'a real, specific risk of harm that cannot be reduced, shown by an individual’s conduct' },
      { term: 'undue burden', means: 'a cost or effort so large that the request is not reasonable' },
    ],
    homework: {
      deed: 'Read HUD’s guidance on assistance animals and note five rules',
      how: 'Search for HUD’s notice on assistance animals in housing (FHEO-2020-01). Read the summary and write down five rules: what a housing provider may ask, what it may not ask, whether it may charge a fee, what makes an animal a direct threat, and who pays for damage. Then write a short reply to a made-up request.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/assistance_animals',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'pm301-3',
    title: 'Deposits, repairs and the right to quiet enjoyment',
    minutes: 13,
    goals: [
      'Handle a security deposit: collect it, hold it, and return it with an itemized list',
      'Explain the duty to keep a home habitable, and what a resident may do if it is not',
      'Follow the rules on entering a home, and say why retaliation is not allowed',
    ],
    steps: [
      {
        say: 'Now the law of the lease. State law decides most of this, so expect differences. I give you the idea, and you check your state’s rules.',
        board: {
          title: 'Deposits, Repairs, Entry',
          lines: [
            'The security deposit',
            'The duty to repair: habitability',
            'Entry and quiet enjoyment',
            'Retaliation',
          ],
        },
      },
      { say: 'The security deposit is the resident’s money, held as protection for the owner. It is not rent. Only lawful deductions become the owner’s.' },
      {
        say: 'States set the rules. Many cap the amount, say where it must be held, and give a deadline to return it, often between 14 and 60 days.',
        board: {
          title: 'State rules on deposits',
          lines: [
            'A maximum amount (some states have none)',
            'Where it is held, and sometimes interest',
            'A deadline to return it after move-out',
            'An itemized list of every deduction',
            'Penalties for missing the deadline in some states',
          ],
        },
      },
      { say: 'What may come out? Unpaid rent, damage beyond normal wear, and sometimes cleaning needed to return the home to its move-in state. Check your state.' },
      {
        say: 'The line is normal wear versus damage. Normal wear is what living in a home does. Damage is what an accident or neglect does.',
        board: {
          title: 'Wear vs damage',
          lines: [
            'Normal wear: faded paint, minor carpet wear, small nail holes',
            'Damage: burns, large holes, pet stains, broken fixtures',
            'You cannot charge for normal wear',
            'The move-in report and photos decide close calls',
          ],
        },
      },
      {
        solve: {
          title: 'The deposit refund',
          prompt: 'A resident paid a $1,800 deposit. At move-out: $650 of unpaid rent, $240 to repair a carpet burn, and $300 to repaint after normal wear. Only proper charges may be deducted. What refund is owed?',
          answer: 910,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Repainting after normal wear cannot be charged. Leave it out.',
            'Subtract the proper charges, $650 and $240, from $1,800.',
          ],
          solution: 'Allowed: $650 unpaid rent + $240 burn repair = $890. Not allowed: $300 for normal wear. Refund: 1,800 − 890 = $910, with an itemized list sent by the state’s deadline.',
          after: 'Nine hundred ten. Send the list and the money together, and keep copies.',
        },
      },
      {
        check: {
          ask: 'A resident moved out after four years. The manager wants to charge $400 to repaint, saying the paint is faded. What is the right call?',
          replies: [
            'It is normal wear after four years, so no charge',
            'Charge it, paint is a deposit item',
            'Charge half of it',
            'Charge it with a late fee',
          ],
          right: 0,
          why: 'Faded paint after years of ordinary living is normal wear. The cost of keeping a home in shape belongs to the owner, not the resident’s deposit.',
        },
      },
      { say: 'Next, repairs. In nearly every state, a rental carries an implied warranty of habitability: the home must be fit to live in, whatever the lease says.' },
      {
        say: 'Habitable means the basics work: heat, water, hot water, plumbing, electricity, a weatherproof roof, safe stairs, working locks and smoke alarms.',
        board: {
          title: 'A habitable home',
          lines: [
            'Heat, water, hot water, plumbing, electricity',
            'Weather-tight roof, windows and doors',
            'Safe floors, stairs and railings',
            'Working locks and smoke alarms',
            'Free of serious pests and mold hazards',
          ],
        },
      },
      { say: 'Local housing codes spell it out. If a home is unfit, remedies vary by state: repair and deduct, rent paid to a court, ending the lease, or suing.' },
      { say: 'Residents usually must give written notice and reasonable time first. You don’t give legal advice. You fix problems fast and keep a paper trail.' },
      {
        lab: {
          title: 'Three calls at the model unit',
          at: 2,
          intro: 'Come into the model unit. Hector has had three calls this week. Each one tests what you know about repairs and entry.',
          steps: [
            {
              do: 'Take the first call',
              ask: 'In January a resident reports no heat. The furnace needs a part that arrives Friday. What does the manager do?',
              replies: [
                'Say it is on the list and wait for the part',
                'Tell the resident to buy space heaters',
                'Act today: provide temporary heat, and keep the resident informed',
              ],
              right: 2,
              why: 'Heat is a basic of habitability, and many places treat a winter outage as an emergency. Provide temporary heat at once, keep the resident informed, and keep records.',
            },
            {
              do: 'Take the second call',
              see: 'A resident says Hector walked in at 7 AM yesterday to replace a filter, without telling her. He had not given notice. She was alone and frightened.',
            },
            {
              do: 'Judge the entry',
              ask: 'Was that entry proper?',
              replies: [
                'Yes, the owner owns the building',
                'No: routine work needs the notice and reasonable hours the state requires',
                'Yes, filters count as emergencies',
              ],
              right: 1,
              why: 'The resident has the right to quiet enjoyment. Except in emergencies, entry needs notice (often 24–48 hours) and a reasonable time of day. Hector’s early entry broke that.',
            },
            {
              do: 'Take the third call',
              see: 'A resident who reported mold to the city last week now gets a non-renewal letter, with no reason given. She asks, “Is this because I called?”',
            },
            {
              do: 'Name the problem',
              ask: 'What legal risk does the non-renewal create?',
              replies: ['None, non-renewal needs no reason', 'A late-fee claim', 'A retaliation claim'],
              right: 2,
              why: 'In many states, ending a tenancy soon after a resident complains about conditions is presumed retaliation. The owner must be ready to prove another reason.',
            },
          ],
          record: 'In your own words: what must you give before entering, and what are the exceptions?',
          after: 'Notice, reasonable hours, a reason. The exception is a true emergency, and only that.',
        },
      },
      { say: 'Every repair call is a legal event as well as a service call. Log it, answer it quickly, fix it, and write down what was done and when.' },
      { say: 'Quiet enjoyment is a resident’s right to use their home without unreasonable interference. It covers entry, harassment and lockouts.' },
      { say: 'Retaliation means punishing a resident for using their rights: complaining, calling an inspector, joining a tenants’ group. Many states forbid it.' },
      {
        check: {
          ask: 'A resident calls the city inspector about a broken stair railing. A week later the manager raises her rent sharply. What is the risk?',
          replies: [
            'None, rent is the owner’s business',
            'The inspector pays the difference',
            'The resident must move out',
            'It may be treated as retaliation, which is not allowed',
          ],
          right: 3,
          why: 'A sudden rent increase after a complaint looks like punishment. Many states presume retaliation, and the owner then has the burden to show a legitimate reason.',
        },
      },
      { pause: 'Questions on deposits, habitability or entry?' },
      {
        note: {
          prompt: 'In your own words: what is the difference between normal wear and damage, and who pays for each?',
          example: 'Normal wear, like faded paint, is the owner’s cost. Damage, like a burn or pet stain, can come from the deposit.',
        },
      },
    ],
    recap: [
      'State law sets deposit limits, deadlines and the itemized list. Normal wear is never charged to the resident.',
      'Nearly every state implies a warranty of habitability: heat, water, safe and working systems.',
      'Except in an emergency, entry needs notice and a reasonable time of day.',
      'Retaliating for a complaint or use of rights is not allowed, and a timing coincidence can be enough to be questioned.',
    ],
    words: [
      { term: 'security deposit', means: 'money a resident pays at move-in as protection against unpaid rent or damage' },
      { term: 'normal wear', means: 'the expected aging of a home from ordinary living, which a resident does not pay for' },
      { term: 'itemized statement', means: 'the written list of each deduction from a deposit, with its cost' },
      { term: 'implied warranty of habitability', means: 'the legal promise that a rental is fit to live in, whatever the lease says' },
      { term: 'quiet enjoyment', means: 'a resident’s right to use their home without unreasonable interference' },
      { term: 'retaliation', means: 'a penalty for a resident’s complaint or use of legal rights' },
    ],
    homework: {
      deed: 'Look up your state’s deposit and entry rules and write a one-page summary',
      how: 'Search for your state’s landlord-tenant handbook or attorney general page. Write down: the maximum deposit, the deadline to return it, what must be in the itemized statement, how much notice is needed to enter, and what remedies a resident has if repairs are not made. Note anything that surprised you.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'pm301-4',
    title: 'Notices and eviction: ending a tenancy lawfully',
    minutes: 14,
    goals: [
      'Name the kinds of notice that end or cure a tenancy, and count a notice period',
      'Walk an eviction through the court steps in order',
      'Explain why self-help eviction is illegal, and what to do instead',
    ],
    steps: [
      {
        say: 'Last lesson. Most residents leave on their own. When one does not, there is one lawful road, and no shortcut. Let’s learn that road.',
        board: {
          title: 'Notices and Eviction',
          lines: [
            'Kinds of notice',
            'The court process, step by step',
            'Self-help is illegal',
            'Mistakes that lose cases',
          ],
        },
      },
      { say: 'A tenancy can end four ways: the lease runs out, both sides agree, the resident gives notice, or the owner ends it for a lawful reason by notice.' },
      {
        say: 'Most notices fall into three kinds. Which one you use depends on the problem. Copy them down.',
        board: {
          title: 'Kinds of notice',
          lines: [
            'Pay or quit: pay the rent owed, or leave',
            'Cure or quit: fix the lease violation, or leave',
            'Unconditional quit: leave, with no chance to fix',
            'Plus notice to end a month-to-month tenancy',
            'Days required: set by your state',
          ],
        },
      },
      { say: 'The days required vary a lot by state, from a few to a month or more. So do wording and delivery rules. A defective notice can undo everything.' },
      { say: 'Counting has its own rules. Often day one is the day after delivery, and weekends may count or not. Read your state’s rule, then count twice.' },
      {
        solve: {
          title: 'When does the notice period end?',
          prompt: 'A 14-day pay-or-quit notice is delivered on March 3. In this example, counting starts the day after delivery and every calendar day counts. On what day of March does the period end?',
          answer: 17,
          tolerance: 0,
          unit: 'March',
          accept: ['March 17', 'March 17th', 'Mar 17', 'Mar. 17', '17th', '3/17'],
          hints: [
            'Day 1 is March 4, the day after delivery.',
            'Day 14 is March 4 plus 13 more days.',
          ],
          solution: 'Day 1 = March 4. Day 14 = March 4 + 13 = March 17. The resident has through March 17. The earliest filing in court is March 18.',
          after: 'March 17. Filing early, even by a day, can get the case thrown out.',
        },
      },
      {
        check: {
          ask: 'A manager serves a 3-day notice but the state requires 5 days. What happens when the case reaches court?',
          replies: [
            'The notice is defective, so the case can be dismissed',
            'The judge fixes it for free',
            'The resident automatically loses',
            'Nothing, 3 days is close enough',
          ],
          right: 0,
          why: 'A court enforces the notice rules strictly. A short or wrongly delivered notice usually means starting over, which costs weeks of rent and delay.',
        },
      },
      { say: 'Be careful with money. In many states, accepting rent after a pay-or-quit notice can cancel the notice. Check the rule before you take a payment.' },
      {
        say: 'If the notice period passes and the problem is not fixed, the owner goes to court. Only a court can order a resident out. Copy the steps.',
        board: {
          title: 'The eviction process',
          lines: [
            '1. Proper written notice, and the period passes',
            '2. The owner files in court',
            '3. The resident is served and may respond',
            '4. A hearing, then a judgment',
            '5. A court order for possession, carried out by the sheriff',
          ],
        },
      },
      { say: 'The resident can defend. Common defenses: a defective notice, rent already paid, poor conditions, discrimination, retaliation. Your files matter.' },
      { say: 'Even after a judgment for the owner, only the sheriff or marshal removes people, on the date set by the court. Not the manager. Not the owner.' },
      {
        say: 'Now the rule that matters most. Self-help means getting the resident out yourself. It is illegal in nearly every state, and the penalties are real.',
        board: {
          title: 'Self-help is illegal',
          lines: [
            'Changing the locks',
            'Shutting off water, heat or power',
            'Removing doors, windows or belongings',
            'Threats, harassment or moving their things out',
            'Even if the resident owes months of rent',
          ],
        },
      },
      { say: 'Residents can sue for damages, often more than the rent owed, plus attorney’s fees. In some states a lockout can even be a crime.' },
      {
        lab: {
          title: 'The owner calls the desk',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has the owner on the phone. He is angry: a resident is three months behind. Let’s see how she handles it.',
          steps: [
            {
              do: 'Hear the owner’s idea',
              see: 'The owner says, “Just change the locks tonight and put his stuff on the curb. He’ll get the message.” Rosa stays calm.',
            },
            {
              do: 'Decide Rosa’s answer',
              ask: 'What does Rosa say?',
              replies: [
                '“Okay, I’ll do it tonight.”',
                '“We can’t do that, it’s illegal. Let’s start with a proper notice.”',
                '“Wait until the weekend, when no one is looking.”',
              ],
              right: 1,
              why: 'A manager must refuse an unlawful instruction. A lockout exposes the owner and the manager to lawsuits and penalties. The lawful way is a notice, then court.',
            },
            {
              do: 'Pick the first lawful step',
              ask: 'What should Rosa do first on the lawful path?',
              replies: [
                'File in court the same day',
                'Shut off the resident’s water',
                'Check the lease and state law, then serve a proper pay-or-quit notice',
              ],
              right: 2,
              why: 'The notice comes first, correctly worded and counted. Filing before the period ends, or without a proper notice, gets the case dismissed.',
            },
            {
              do: 'Take a surprise call',
              see: 'Two days later the resident calls and offers half the rent owed. Rosa does not accept it yet. She tells him she will call back after checking the notice rules.',
            },
            {
              do: 'Decide what to do with the payment',
              ask: 'Why did Rosa hold off on the payment?',
              replies: [
                'In many states, accepting rent after the notice can waive it',
                'She does not want money',
                'Partial rent is always illegal',
              ],
              right: 0,
              why: 'A payment can restart or cancel a notice, depending on the state and the lease. Check the rule and the written policy first, then respond in writing.',
            },
          ],
          record: 'In your own words: why is the lawful route, a notice and then court, better for the owner than a lockout?',
          after: 'The slow road is the only road. Rosa will keep the owner out of court as a defendant.',
        },
      },
      { say: 'Document everything. Dates of notices, copies, how they were delivered, ledgers and photos. In court, what is on paper is what happened.' },
      { say: 'Fair housing runs through evictions. Enforce the same rules for everyone. An eviction after an accommodation request gets a hard look.' },
      { say: 'Some federally backed or assisted properties require longer notice, such as 30 days for unpaid rent. If yours has federal money, ask first.' },
      {
        check: {
          ask: 'A resident violates a no-smoking rule. The lease allows a cure period. What notice fits best?',
          replies: [
            'A lockout the same night',
            'No notice, just a fine',
            'An unconditional quit, always',
            'A cure-or-quit notice, which allows the resident to fix it',
          ],
          right: 3,
          why: 'A violation that can be fixed usually gets a cure-or-quit notice first. If it is fixed in time, the tenancy continues. If not, the owner can proceed to court.',
        },
      },
      { pause: 'Any questions on notices, counting or the process?' },
      {
        explain: {
          ask: 'Explain why an owner should never change the locks on a resident who owes rent, and what the owner should do instead.',
          look: ['illegal', 'court', 'notice', 'sheriff', 'lawful', 'self-help'],
          model: 'Changing the locks is self-help, which is illegal in nearly every state, even if rent is owed. The owner should serve a proper written notice, wait the full period, file in court, win a judgment, and let the sheriff carry out the order.',
        },
      },
    ],
    recap: [
      'Use the right notice, pay or quit, cure or quit, or quit, with the days, wording and delivery your state requires.',
      'The steps are notice, filing, service, hearing, judgment, then the sheriff’s order for possession.',
      'Self-help is illegal: no lockouts, no utility shutoffs and no removing belongings, whatever the resident owes.',
      'Count notice periods carefully, document everything, and check before accepting rent after a notice.',
    ],
    words: [
      { term: 'pay or quit', means: 'a notice telling a resident to pay the rent owed or leave' },
      { term: 'cure or quit', means: 'a notice telling a resident to fix a violation or leave' },
      { term: 'unlawful detainer', means: 'the court case, by that or another name, to recover a home from a resident who will not leave' },
      { term: 'writ of possession', means: 'the court order that lets the sheriff return a home to the owner' },
      { term: 'self-help eviction', means: 'forcing a resident out without a court, such as a lockout; illegal' },
      { term: 'waiver', means: 'giving up a right, as accepting rent after a notice may do' },
    ],
    homework: {
      deed: 'Map your state’s eviction timeline from notice to sheriff',
      how: 'Find your state’s landlord-tenant statutes or court self-help site. Write the steps in order with the number of days at each: the notice, the court filing, the response time, the hearing and the writ. Add one note on what the state says about self-help and about accepting rent after a notice.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these is a federally protected class under the Fair Housing Act?',
    replies: ['Source of income', 'Age of an adult', 'Familial status', 'Credit score'],
    right: 2,
    why: 'Familial status, having a child under 18 or being pregnant, is federally protected. Source of income is protected only in some states and cities.',
  },
  {
    ask: 'A prospect asks, “Do many families live here?” What is the safest response?',
    replies: ['“I can describe the unit, the rent and the building’s rules.”', '“Mostly adults.”', '“A few, you’d fit in.”', '“It’s mostly families.”'],
    right: 0,
    why: 'Describing who lives in a building can steer. Stick to the home, the price and the rules that apply to everyone.',
  },
  {
    ask: 'A resident asks to install a grab bar in the bathroom because of a disability. In most private housing, who pays?',
    replies: ['The owner, always', 'The manager personally', 'The resident, and the manager may not refuse it', 'The city'],
    right: 2,
    why: 'A physical change is a modification. In most private housing the resident pays, and the manager must allow a reasonable one.',
  },
  {
    ask: 'A resident’s disability is not obvious, and she asks to keep an assistance animal. What may the manager ask for?',
    replies: ['Her diagnosis', 'Her medical records', 'A training certificate for the animal', 'Reliable information about her disability-related need'],
    right: 3,
    why: 'You may ask for reliable information that she has a disability and needs the animal. You may not ask for the diagnosis, records or a training certificate.',
  },
  {
    ask: 'An apartment charges a $300 pet deposit and $40 monthly pet rent. A resident has an approved assistance dog. What applies?',
    replies: ['Neither charge', 'The deposit only', 'The pet rent only', 'Both charges'],
    right: 0,
    why: 'An assistance animal is not a pet. No pet deposit, fee or rent may be charged, though the resident still pays for damage the animal causes.',
  },
  {
    ask: 'A $1,500 deposit. Unpaid rent is $400, a carpet burn repair is $200, and repainting after normal wear is $250. What refund is owed?',
    replies: ['$650', '$900', '$1,100', '$850'],
    right: 1,
    why: 'Only the rent ($400) and the burn ($200) are proper charges. Normal wear cannot be charged. Refund: 1,500 − 600 = $900.',
  },
  {
    ask: 'The manager walks into an apartment at 7 AM for a routine filter change, with no notice. What is wrong?',
    replies: ['Nothing, the owner owns the unit', 'It violates the entry rules and the right to quiet enjoyment', 'It is fine for filters', 'The resident must pay a fee'],
    right: 1,
    why: 'Routine entry needs notice and a reasonable hour. Only a true emergency allows entry without notice.',
  },
  {
    ask: 'A resident three months behind is told, “Pay tonight or the locks change.” The owner changes them. What is this?',
    replies: ['A normal eviction', 'A fair notice', 'A legal use of the deposit', 'Illegal self-help'],
    right: 3,
    why: 'Only a court can order a resident out, carried out by the sheriff. A lockout is self-help, which is illegal in nearly every state.',
  },
  {
    ask: 'Which is the correct order of a lawful eviction?',
    replies: ['Notice, filing, hearing and judgment, then the sheriff’s order', 'Lockout, then notice, then court', 'Filing, then notice, then lockout', 'Judgment, then notice, then hearing'],
    right: 0,
    why: 'The notice period must pass before filing, and the sheriff acts only on the court’s order after judgment.',
  },
  {
    ask: 'A resident reports mold to the city. Two weeks later she gets a non-renewal letter with no reason. What is the risk?',
    replies: ['None: a non-renewal needs no reason', 'A claim that the owner retaliated', 'A deposit penalty', 'A higher rent'],
    right: 1,
    why: 'In many states, ending a tenancy soon after a complaint about conditions is presumed retaliation, and the owner must show another reason.',
  },
];

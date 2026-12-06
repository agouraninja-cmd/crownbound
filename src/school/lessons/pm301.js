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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'pm301-5',
    title: 'Spotting violations in real ads, rules and showings',
    minutes: 12,
    goals: [
      'Run the same-for-everyone test on any sentence, rule or practice',
      'Catch the slips managers really make, even the friendly ones',
      'Answer a prospect’s question about the neighbors without steering',
    ],
    steps: [
      {
        say: 'In the first unit you learned the law. Now you practice using it, because no violation comes labeled. It sounds like a helpful tip or a joke.',
        board: {
          title: 'Practice: spotting violations',
          lines: [
            'The same-for-everyone test',
            'Slips that sound friendly',
            'A rule that looks neutral',
            'Your own paper trail',
          ],
        },
      },
      { say: 'Real violations rarely sound hateful. They sound like service: “I’ll save you a trip, that building is mostly seniors.” That is steering.' },
      {
        say: 'So use a test you can run in two seconds on any sentence, rule or habit. It has three questions. Copy them.',
        board: {
          title: 'The three-question test',
          lines: [
            '1. Would I say this the same way to every prospect?',
            '2. Does it describe the home, or the people?',
            '3. Does this rule apply to everyone, the same way?',
            'Any “no” or “people”: stop and rethink',
          ],
        },
      },
      { say: 'Take rules. “No bikes on the balcony” applies to everyone. “No strollers in the hall” hits families, so it needs a real reason.' },
      { say: 'Occupancy limits are a favorite trap. Two people per bedroom is widely seen as reasonable, but it is not a magic number. Size and layout matter too.' },
      {
        check: {
          ask: 'A family of five applies for a two-bedroom. Your written policy is two people per bedroom. Safest move?',
          replies: [
            'Apply your written policy, same as for everyone',
            'Refuse, because families with children are noisy',
            'Allow it only if they pay extra rent',
            'Suggest they look at larger units across town',
          ],
          right: 0,
          why: 'A written limit applied the same way to everyone is the safe path. Extra rent for children is discrimination, and pointing a family elsewhere is steering.',
        },
      },
      {
        say: 'Here are the slips I see most often. They are made by good people trying to be helpful. Learn their faces.',
        board: {
          title: 'Slips people really make',
          lines: [
            'Steering: “You’d like the other building”',
            'Questions: “Do you have kids? Where are you from?”',
            'Uneven service: a fast reply for some, slow for others',
            'Special rules: pool hours for children only',
            'Jokes about a group: “just kidding” is no defense',
          ],
        },
      },
      { say: 'Questions are a quiet danger. Ask about income, rental history and who will live there. Never ask about religion, disability or plans for children.' },
      { say: 'Uneven service counts. If you show the unit twice for one prospect and once for another, or waive a fee for some, a tester will notice.' },
      {
        lab: {
          title: 'Audit the leasing desk',
          at: 1,
          intro: 'Come to the leasing desk. Rosa pulled five real-sounding moments from last month. Run the test on each one and tell me what you find.',
          steps: [
            {
              do: 'Read the first moment',
              ask: 'A prospect asks, “Are there many Spanish speakers here?” A manager answers, “Not really, it’s a quiet building.” What went wrong?',
              replies: [
                'Nothing, it was honest',
                'It tells a person who belongs, which is steering on national origin',
                'It was too short an answer',
              ],
              right: 1,
              why: 'The manager described the neighbors, and “quiet building” hints who fits. Say, “I can’t speak to who lives here, but here is the home.”',
            },
            {
              do: 'Read the second moment',
              ask: 'The pool rule: “Children under 14 may swim only 10 AM to 2 PM.” Is this fine?',
              replies: [
                'Yes, it is a safety rule',
                'No: a rule aimed only at children needs a real, documented safety reason',
                'Yes, if posted',
              ],
              right: 1,
              why: 'A rule that applies only to children has to rest on a real safety need, such as a lifeguard or code requirement, not on convenience. Neutral rules are safest.',
            },
            {
              do: 'Read the third moment',
              see: 'A manager waived the $50 application fee for a prospect she liked and charged everyone else. She never wrote down why. Unequal fees, with no stated reason, look like disparate treatment.',
            },
            {
              do: 'Read the fourth moment',
              ask: 'A prospect says she uses a wheelchair. The manager tells her, “Our second-floor units might be hard for you.” What is the safer reply?',
              replies: [
                'Keep the comment, it is kind',
                'Show her every available unit, say which have stairs, and let her choose',
                'Offer only the ground floor, so there is no trouble',
              ],
              right: 1,
              why: 'Describe the facts, such as stairs and floor, and let the person decide. Choosing for her is a quiet form of steering.',
            },
            {
              do: 'Read the fifth moment',
              see: 'A manager asked an applicant, “Is that your husband or a boyfriend?” Marital status can be protected where you live, and the question is not about income or rental history. Skip it.',
            },
          ],
          record: 'In your own words: which of the five slips would you be most likely to make on a busy day, and what will you say instead?',
          after: 'Notice how each slip felt helpful. The test catches them because it never asks about intent.',
        },
      },
      {
        check: {
          ask: 'A prospect says she is expecting. You say, “Congratulations! The second-floor unit has laundry, but only two bedrooms.” Best reading?',
          replies: [
            'Pregnancy is familial status, and you gave facts without steering, which is fine',
            'You must now refuse the unit',
            'You must raise the rent',
            'You must steer her to the ground floor',
          ],
          right: 0,
          why: 'Pregnancy is protected under familial status. You are free to be warm and to describe the home. You may not change terms or steer because of it.',
        },
      },
      {
        say: 'Now check your own work. A rule you cannot show is a rule you cannot defend. The fix is a paper trail that proves you treated everyone alike.',
        board: {
          title: 'Your paper trail',
          lines: [
            'Written screening criteria, used for every applicant',
            'An inquiry log: who asked, when, how you replied',
            'The same fee, the same forms, the same steps',
            'Reasons written down for every denial',
            'Keep the files; many managers hold them for 3+ years',
          ],
        },
      },
      { say: 'A tester is a trained person who calls or visits to compare how you treat different callers. You never know who it is. Treat everyone alike.' },
      { say: 'If a prospect asks about the neighborhood, do not describe people. Point to public facts they can check, like the police department’s website.' },
      {
        code: {
          title: 'Answer without steering',
          kind: 'write',
          prompt: 'A prospect asks, “Is this a good area for a family like ours? What kind of people live around here?” Write a 3 to 5 sentence reply that gives facts, not opinions, and invites a showing.',
          starter: 'Oh yes, it’s a great area for families like yours. Mostly quiet professionals live around here, so you’d fit right in.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says you answer everyone the same way', uses: 'same way|every(one|body| prospect| applicant)|all (of )?our (prospects|applicants)', flags: 'i' },
            { name: 'Points to a public source they can check', uses: 'police|public|website|statistics|city|official', flags: 'i' },
            { name: 'Gives a fact about the home', uses: 'bedroom|laundry|yard|rent|\\$|parking|floor', flags: 'i' },
            { name: 'Invites a showing', uses: 'showing|tour|visit|see (it|the)', flags: 'i' },
            { name: 'Does not describe or rank the neighbors', lacks: 'people like you|fit in|those people|your kind|mostly (quiet|young|older|families|professionals|retired|students)|great area|good area|safe area', flags: 'i' },
          ],
          hints: [
            'Say that you answer this the same way for everyone, then give a fact or two about the home.',
            'Point them to a public source, like the city police website, and invite them to visit at different hours.',
          ],
          solution: 'I answer neighborhood questions the same way for everyone, so I can’t describe who lives nearby. I can tell you about the home: it is a two-bedroom with a laundry room and a fenced yard. For area facts, the city police department publishes public crime statistics, and you can visit at any hour. I’d be glad to set up a showing.',
          review: 'The professor looks for a reply that declines to describe or rank the neighbors, gives facts about the home, points to a public source, and invites a showing, in a warm, plain tone.',
          after: 'Warm, useful and legal. The prospect got more help than the steering answer ever gave.',
        },
      },
      { say: 'One more habit. Before you send any ad, read it aloud and ask who it welcomes and who it quietly warns off. If the answer is anyone, rewrite it.' },
      { pause: 'Questions about the test, the slips, or the paper trail?' },
      {
        note: {
          prompt: 'In your own words: write the three-question test, and one slip you may be tempted to make.',
          example: 'Same to everyone? Home or people? Same rule for all? My slip: giving friendly tips about who lives where.',
        },
      },
    ],
    recap: [
      'Run the three-question test on every sentence, rule and habit: same for everyone, about the home, applies to all.',
      'The common slips sound helpful: steering, personal questions, uneven service, rules aimed at one group.',
      'Keep a paper trail: written criteria, an inquiry log, the same fees and forms, and a reason for every denial.',
      'Never describe the neighbors. Give facts about the home and point to public sources.',
    ],
    words: [
      { term: 'tester', means: 'a person who poses as a prospect to compare how different callers are treated' },
      { term: 'inquiry log', means: 'a record of who asked about a unit, when, and how you answered' },
      { term: 'screening criteria', means: 'the written standards, such as income and rental history, applied to every applicant' },
      { term: 'occupancy limit', means: 'a written cap on how many people may live in a unit, applied to all' },
      { term: 'paper trail', means: 'records that show you treated everyone alike' },
    ],
    homework: {
      deed: 'Write your own screening criteria sheet and inquiry log',
      how: '1. In a document or spreadsheet, write a one-page set of screening criteria for an imaginary two-bedroom: income rule, rental history, ID, occupancy limit. 2. Make an inquiry log with columns for date, name, question, your reply and next step. 3. Fill in three pretend inquiries using the same steps for each. 4. Save both files.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/fair_housing_act_overview',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'pm301-6',
    title: 'Working an accommodation request from start to finish',
    minutes: 13,
    goals: [
      'Follow the steps from request to written answer and file',
      'Decide common cases: rent dates, parking, a transfer, an assistance animal',
      'Write a prompt, respectful reply that asks for nothing it should not',
    ],
    steps: [
      {
        say: 'Last unit you learned what you may ask. Today you run a request from the first word to the closed file, the way a busy office really does it.',
        board: {
          title: 'An accommodation, start to finish',
          lines: [
            'Receive and log',
            'Weigh it: need, reasonable, burden',
            'Answer in writing',
            'Follow up and file',
          ],
        },
      },
      { say: 'Step one is to recognize it. A request may come at the counter, by text or in a remark. If a resident ties a need to a disability, it is a request.' },
      { say: 'Log it the same day with the date, the words used and who took it. A request you can’t prove you received is a request you may be accused of ignoring.' },
      {
        say: 'Step two is to weigh it. Ask these four questions in order. Copy them, because you will use them for the rest of your career.',
        board: {
          title: 'Four questions to weigh a request',
          lines: [
            '1. Does the person have a disability? (often obvious)',
            '2. Is the request linked to it? (the nexus)',
            '3. Is it reasonable, with no undue burden?',
            '4. If not, is there another way to meet the need?',
          ],
        },
      },
      { say: 'Take a case. A resident’s disability benefit arrives on the 3rd, but rent is due the 1st. He asks to pay on the 4th. That links to his disability.' },
      { say: 'Moving one resident’s due date costs the owner almost nothing. That is usually reasonable, so the answer is yes, with no late fee.' },
      {
        check: {
          ask: 'A resident asks to pay rent on the 4th because her disability payment arrives on the 3rd. Best response?',
          replies: [
            'Say no: the lease says the 1st',
            'Ask for her medical file first',
            'Treat it as an accommodation, grant it if reasonable, and waive the late fee',
            'Charge a fee for the exception',
          ],
          right: 2,
          why: 'A rent date change linked to a disability is a classic accommodation. It is cheap, so it is usually reasonable. Charging for it, or demanding records, is the mistake.',
        },
      },
      { say: 'Now an animal case that confuses veterans. A resident hands you a certificate bought online for $79 and says her dog is an emotional support animal.' },
      { say: 'Under federal guidance, a certificate sold online does not by itself prove a need. But do not just refuse. Ask for reliable information.' },
      { say: 'Reliable information can be a short letter from a doctor, nurse practitioner or therapist who knows her situation. You still never ask for records.' },
      {
        lab: {
          title: 'Four requests on the desk',
          at: 1,
          intro: 'Come to the leasing desk. Four requests are waiting on Rosa’s desk, each a different kind. Decide how you would answer each, then we compare.',
          steps: [
            {
              do: 'Open the first request',
              ask: 'A resident with a spinal injury asks for a closer parking space. Spaces are first-come. What is the best answer?',
              replies: [
                'Deny: it is unfair to others',
                'Grant an assigned space near the door and note it in the file',
                'Offer a bus pass instead',
              ],
              right: 1,
              why: 'Assigning a space is a small, cheap change linked to a mobility need. It is the textbook accommodation and the obvious yes.',
            },
            {
              do: 'Open the second request',
              ask: 'A resident whose disability is not obvious asks to keep an animal and provides a letter from her therapist. What now?',
              replies: [
                'Require a vet’s training certificate too',
                'Accept the letter as reliable, then treat it as an assistance animal',
                'Ask the therapist for her notes',
              ],
              right: 1,
              why: 'A letter from a provider who knows her is reliable. Do not demand training proof, a registry or notes. You may later address real behavior problems.',
            },
            {
              do: 'Open the third request',
              see: 'A resident asks to move to the ground floor, but none is open. You are not required to evict another resident or build a unit. You may offer the next one that opens and note the request.',
            },
            {
              do: 'Open the fourth request',
              ask: 'A resident’s approved dog bit a neighbor last week. May you act?',
              replies: [
                'No: assistance animals can never be removed',
                'Yes, remove it at once because of its breed',
                'Yes: judge its real conduct, not breed, and act on a direct threat',
              ],
              right: 2,
              why: 'An actual direct threat is a lawful reason to deny or revoke. But the finding must rest on the animal’s own conduct, not its breed or size, and on whether the risk can be lowered.',
            },
          ],
          record: 'In your own words: which of the four were easy yeses, and which needed you to think twice?',
          after: 'Most requests are an easy yes. Save your caution for the few that truly need it.',
        },
      },
      {
        say: 'Step three is the answer. Put it in writing, and send it promptly. A silence can count as a denial, and a delay can be a violation of its own.',
        board: {
          title: 'The written answer',
          lines: [
            'Thank the resident',
            'State your decision clearly',
            'Name any condition you apply to everyone',
            'Offer an alternative if you deny',
            'Keep the medical details out of the letter',
          ],
        },
      },
      { say: 'Most requests end in one line: yes. The hard ones are rare, and the steps never change. Copy the checklist.',
        board: {
          title: 'The request file',
          lines: [
            'Date and words of the request',
            'Your four-question weighing',
            'The written answer, with its date',
            'Any alternative offered',
          ],
        },
      },
      { say: 'Confidentiality is part of the job. Never tell neighbors, staff with no need, or the owner’s friends why a resident has an accommodation.' },
      {
        check: {
          ask: 'You deny a request because it would be an undue burden. What must you do next?',
          replies: [
            'Nothing: a denial ends it',
            'Talk with the resident and look for another way to meet the need',
            'Report them to HUD',
            'Raise their rent',
          ],
          right: 1,
          why: 'Denial is rarely the end. The law expects a real conversation about another way to meet the need, and you should write down what was offered.',
        },
      },
      {
        code: {
          title: 'Write the reply',
          kind: 'write',
          prompt: 'Mr. Dale asked to pay rent on the 4th because of his disability payment. Write a 4 to 6 sentence reply that approves it, waives late fees for that, and asks for no medical details.',
          starter: 'Mr. Dale, we got your note. Please send a doctor’s letter with your diagnosis, and there will be a $25 fee to change the due date.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Thanks him', uses: 'thank', flags: 'i' },
            { name: 'Approves the request', uses: 'approv|grant|agree|yes', flags: 'i' },
            { name: 'Names the 4th', uses: '4th|fourth', flags: 'i' },
            { name: 'Says no late fee will be charged', uses: 'late fee|no fee|no charge|waive', flags: 'i' },
            { name: 'Does not ask for medical details or charge for it', lacks: 'diagnos|medical (record|history|file)|doctor.?s letter|\\$25|send (us )?proof', flags: 'i' },
          ],
          hints: [
            'Thank him, say plainly that you approve paying on the 4th, and say there will be no late fee.',
            'End by offering to put the change in his file and to answer questions. Do not ask about his condition.',
          ],
          solution: 'Thank you for telling us, Mr. Dale. We approve your request to pay rent on the 4th of each month. No late fee will be charged when you pay by the 4th. We have noted this in your file. Please call me with any questions.',
          review: 'The professor looks for a reply that thanks him, approves clearly, waives the late fee for the change, and asks for no medical details, in a polite and prompt tone.',
          after: 'Short, warm and clear. That is what a good manager’s accommodation letter looks like.',
        },
      },
      { pause: 'Questions on the four steps or the cases?' },
      {
        explain: {
          ask: 'Explain in your own words what you do in the first week after a resident makes an accommodation request.',
          look: ['log', 'reasonable', 'writing', 'confidential', 'alternative'],
          model: 'I log it the same day, weigh whether it is linked to a disability and reasonable, answer in writing, offer an alternative if I deny, and keep the details confidential.',
        },
      },
    ],
    recap: [
      'Run a request in four steps: receive and log, weigh it, answer in writing, follow up and file.',
      'Weigh it with four questions: disability, link to the need, reasonable without undue burden, any other way.',
      'Most requests, like a rent date or a parking space, are cheap and reasonable. Say yes quickly.',
      'Never ask for diagnoses or records, charge for an accommodation, or share the details with anyone who does not need them.',
    ],
    words: [
      { term: 'nexus', means: 'the link between a person’s disability and what they are asking for' },
      { term: 'reliable information', means: 'a short statement, often from a provider who knows the person, that confirms a need' },
      { term: 'confidentiality', means: 'keeping a resident’s disability information from anyone who does not need it' },
      { term: 'alternative', means: 'another way to meet the need when the first request cannot be granted' },
    ],
    homework: {
      deed: 'Write an accommodation request log and three sample replies',
      how: '1. Make a log page with columns: date received, who, request, decision, date answered, notes. 2. Invent three requests: a parking space, a rent date change, and an assistance animal with a provider’s letter. 3. For each, write a two-line decision and a short reply letter like the one you wrote in class. 4. Check that none asks for a diagnosis or records.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp/assistance_animals',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'pm301-7',
    title: 'Deposit math: wear, damage, proration and deadlines',
    minutes: 13,
    goals: [
      'Sort a condition into normal wear or damage, using a record',
      'Work out a refund and a prorated deduction',
      'Find a deposit deadline and avoid the common mistakes',
    ],
    steps: [
      {
        say: 'Deposits are where small errors turn into small-claims court. In unit one you learned the rules. Today you do the arithmetic and the judgment calls.',
        board: {
          title: 'Practice: deposit math',
          lines: [
            'Wear or damage?',
            'Refund arithmetic',
            'Proration of old items',
            'The deadline',
          ],
        },
      },
      { say: 'First judgment: normal wear or damage. Wear is what happens when people simply live somewhere. Damage goes beyond that, by accident or neglect.' },
      {
        say: 'Copy these pairs. The left side is wear, which the owner pays for. The right side is damage, which can come out of the deposit.',
        board: {
          title: 'Wear vs damage',
          lines: [
            'Faded paint  |  Crayon or marker on walls',
            'Worn carpet in walkways  |  Pet urine stains, burns',
            'Small nail holes  |  Large holes in drywall',
            'Loose door handle  |  Door kicked in',
            'Dusty blinds  |  Bent or missing slats',
          ],
        },
      },
      { say: 'How do you prove it? With the record. Photos and a signed move-in checklist show the earlier condition. Without them, it is word against word.' },
      { say: 'Now arithmetic. Start with the deposit, subtract only what is lawful and documented, and refund the rest. Rent owed, damage and extra cleaning count.' },
      {
        solve: {
          title: 'The refund',
          prompt: 'A $1,800 deposit. Unpaid rent is $350. Cleaning beyond normal is $120. A broken blind slat is $45. Repainting faded walls is $400. How much is refunded?',
          answer: 1285,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$1,285', '1285.00'],
          hints: [
            'Repainting faded walls is normal wear. It is the owner’s cost and cannot come out of the deposit.',
            'Add the three lawful deductions: 350 + 120 + 45. Subtract that from 1,800.',
          ],
          solution: 'Lawful deductions: 350 + 120 + 45 = 515. Repainting faded walls is normal wear, so it is not charged. Refund: 1,800 − 515 = $1,285.',
          after: 'Good. The $400 repaint was the trap, and you caught it.',
        },
      },
      {
        check: {
          ask: 'Which of these may be deducted from the deposit?',
          replies: [
            'Repainting walls that faded over a three-year lease',
            'Replacing carpet worn thin in the hallway',
            'Repairing a hole someone kicked in a door',
            'A general “turnover fee” not in the lease',
          ],
          right: 2,
          why: 'A kicked-in door is damage. Faded paint and worn carpet are normal wear, and a fee that is not in the lease or the law cannot be taken from the deposit.',
        },
      },
      { say: 'Now old things. A resident who burns a carpet is not charged for a brand-new one if the old one was already worn out.' },
      { say: 'Many states and courts expect you to prorate: charge only the share of the item’s life that was left. Check your state, but practice the method now.' },
      {
        say: 'Here is the method. Find the item’s expected life, and the age at move-out. The remaining share is what the resident can fairly be charged.',
        board: {
          title: 'Prorating a damaged item',
          lines: [
            'Remaining life = expected life − age at move-out',
            'Share = remaining life ÷ expected life',
            'Charge = share × cost of replacement',
            'Carpet is often rated 5–10 years; paint 3–5',
          ],
        },
      },
      {
        solve: {
          title: 'Prorate the carpet',
          prompt: 'A pet stained a bedroom carpet beyond cleaning. Replacement costs $1,200. The carpet was rated for 10 years and was 6 years old at move-out. What can be charged?',
          answer: 480,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$480', '480.00'],
          hints: [
            'Remaining life is 10 − 6 = 4 years, so the share is 4 of 10.',
            'Multiply 4/10 by $1,200.',
          ],
          solution: 'Remaining life = 10 − 6 = 4 years. Share = 4 ÷ 10 = 0.4. Charge = 0.4 × 1,200 = $480.',
          after: 'Exactly. The owner absorbs the part of the carpet’s life that was already gone.',
        },
      },
      {
        lab: {
          title: 'The move-out walk',
          at: 2,
          intro: 'Come into the model unit. A resident just moved out. Walk through with Hector and sort each item into wear, damage or needs a record.',
          steps: [
            {
              do: 'Look at the walls',
              ask: 'The bedroom paint is dull and scuffed after four years. There are six small nail holes. How do you classify it?',
              replies: ['Damage: charge repainting', 'Normal wear: no charge', 'Damage: charge for patching'],
              right: 1,
              why: 'Scuffs, dullness and small nail holes are what living in a home looks like. Painting between residents is a cost of doing business.',
            },
            {
              do: 'Look at the kitchen counter',
              ask: 'There is a round burn mark from a hot pan, a small gouge near the sink. What now?',
              replies: [
                'Damage: charge a reasonable repair or prorated replacement',
                'Normal wear: ignore it',
                'Charge a flat $500 to be safe',
              ],
              right: 0,
              why: 'A burn is damage beyond normal use. Charge only a documented, reasonable amount, prorated if your state expects it, and keep the repair invoice.',
            },
            {
              do: 'Check the move-in checklist',
              see: 'The signed checklist from move-in lists the counter as “clean, no marks,” with a dated photo. That record is what makes the charge defensible. Without it, you could not prove the burn is new.',
            },
            {
              do: 'Test the smoke alarm',
              ask: 'The smoke alarm chirps with a dead battery. Is it a deposit item?',
              replies: [
                'Yes, charge a new alarm',
                'A dead battery is routine. A removed or broken alarm is damage',
                'No, never touch it',
              ],
              right: 1,
              why: 'A battery is routine upkeep. If the resident removed the alarm or damaged it, that is damage and a safety problem to fix right away.',
            },
          ],
          record: 'In your own words: what record would you want before charging for any damage?',
          after: 'No record, no charge. Make the checklist and the photos part of every move-in.',
        },
      },
      { say: 'Itemize every deduction on paper: what, where, cost and a receipt or estimate. “Cleaning and repairs, $300” is not an itemized statement.' },
      { say: 'Last piece: the deadline. Every state sets the days after move-out to return the deposit or send an itemized statement, and it varies widely.' },
      { say: 'Some examples: 14 days in New York, 21 in California, 30 in Texas. In many states, missing it costs the right to deduct. Look up yours.' },
      {
        solve: {
          title: 'Find the deadline',
          prompt: 'The resident moved out on March 10. Your state’s deadline is 21 days after move-out. On what date must the refund or statement go out? Answer like “April 5”.',
          answer: 'March 31',
          accept: ['Mar 31', '3/31', 'March 31st'],
          hints: [
            'March has 31 days. From March 10, count forward 21 days.',
            'March 10 plus 21 days is March 31.',
          ],
          solution: 'March 10 + 21 days = March 31. Send it on or before that date, to the forwarding address the resident gave.',
          after: 'Good. In real life, mail it a few days early. Late means trouble in many states.',
        },
      },
      {
        say: 'Before you mail any statement, run this check. It takes one minute and catches nearly every deposit mistake I have seen. Copy it.',
        board: {
          title: 'Before you mail the statement',
          lines: [
            'Every deduction is damage or rent owed, never wear',
            'Each has a photo or invoice behind it',
            'Old items are prorated, if your state says so',
            'The math adds up; the deadline is met',
            'Mailed to the forwarding address, proof kept',
          ],
        },
      },
      {
        check: {
          ask: 'The deposit statement says “repairs and cleaning: $300” with no detail and no receipts. What is wrong?',
          replies: [
            'Nothing, it is a fair total',
            'It is not itemized, so it may not hold up',
            'It is too low',
            'It should be sent by text',
          ],
          right: 1,
          why: 'Most states require an itemized statement, with each deduction listed and backed up. A single lump sum is easy to challenge.',
        },
      },
      { pause: 'Questions on wear, proration or deadlines?' },
      {
        note: {
          prompt: 'In your own words: write the proration formula, and one example of normal wear and one of damage.',
          example: 'Charge = (life − age) ÷ life × cost. Wear: faded paint. Damage: a hole in the drywall.',
        },
      },
    ],
    recap: [
      'Normal wear is the owner’s cost. Damage and unpaid rent may come out of the deposit.',
      'Prove damage with a dated move-in checklist and photos. No record, no charge.',
      'Prorate old items: charge the share of the life that was left, times the replacement cost. Check your state.',
      'Know your state’s deadline, itemize every deduction and mail it early to the forwarding address.',
    ],
    words: [
      { term: 'normal wear', means: 'the ordinary aging of a home from people living there; not chargeable' },
      { term: 'damage', means: 'harm beyond normal wear, from accident or neglect; can be deducted' },
      { term: 'proration', means: 'charging only the share of an item’s remaining life, not its full replacement cost' },
      { term: 'move-in checklist', means: 'a signed, dated list and photos of the unit’s condition when the resident arrived' },
      { term: 'forwarding address', means: 'where the resident asks mail to go after move-out' },
    ],
    homework: {
      deed: 'Make a move-in checklist and a deposit worksheet for one room',
      how: '1. Photograph one room of your own home from all four walls, floor and ceiling, with a dated filename. 2. Write a checklist for it: walls, floor, windows, fixtures, each with condition and notes. 3. Make a worksheet with columns for item, wear or damage, cost, age, expected life and charge. 4. Fill in two imaginary damages and prorate them.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'pm301-8',
    title: 'Counting days: notices, defects and the court timeline',
    minutes: 13,
    goals: [
      'Count a notice period correctly under a stated rule',
      'Find the defects that make a notice fail',
      'Lay out a notice-to-sheriff timeline and the mistakes that restart it',
    ],
    steps: [
      {
        say: 'Evictions are won and lost on paperwork and counting. A court can toss a case over a wrong number or date. Let’s get it right.',
        board: {
          title: 'Practice: notices and timelines',
          lines: [
            'Counting days under a rule',
            'The defects that void a notice',
            'Waiver: the costly kindness',
            'The whole timeline',
          ],
        },
      },
      { say: 'In unit one you met pay-or-quit and cure-or-quit notices. Today you practice the details. They are state law, so we use a stated rule.' },
      {
        say: 'Here is our practice rule. In your real state the rule may differ, so read your statute. Copy it, and use it for the problems.',
        board: {
          title: 'Practice counting rule',
          lines: [
            'Day 1 is the day after the notice is served',
            'Count every calendar day, weekends included',
            'If the last day is a weekend, it moves to Monday',
            'Pay-or-quit period for the practice: as stated',
          ],
        },
      },
      {
        solve: {
          title: 'Count it',
          prompt: 'A 3-day pay-or-quit notice is served on Tuesday, June 3. Using the practice rule, on which day does the period end? Answer with a weekday.',
          answer: 'Friday',
          accept: ['Fri', 'Friday, June 6', 'June 6'],
          hints: [
            'Day 1 is the day after service: Wednesday, June 4.',
            'Day 2 is Thursday, June 5. Day 3 is Friday, June 6, a weekday.',
          ],
          solution: 'Day 1 is Wednesday June 4, day 2 is Thursday June 5, day 3 is Friday June 6. It is a weekday, so the period ends Friday.',
          after: 'Good. Never count the day you served the notice.',
        },
      },
      {
        solve: {
          title: 'A weekend in the way',
          prompt: 'A 3-day notice is served on Wednesday. Using the practice rule, on which weekday does the period end? Answer with a weekday.',
          answer: 'Monday',
          accept: ['Mon'],
          hints: [
            'Day 1 is Thursday, day 2 is Friday, day 3 is Saturday.',
            'Saturday is a weekend, so it moves to Monday.',
          ],
          solution: 'Day 1 Thursday, day 2 Friday, day 3 Saturday. The last day is a weekend, so under the practice rule it moves to Monday.',
          after: 'Right. Your real state may count it differently, so always look up the rule.',
        },
      },
      {
        check: {
          ask: 'You file the court case on day 2 of a 3-day notice, because the resident clearly won’t pay. What is the risk?',
          replies: [
            'None: they can’t pay anyway',
            'The case can be dismissed for filing before the notice period ended',
            'The deposit is forfeited',
            'The judge sets rent lower',
          ],
          right: 1,
          why: 'A notice period must run in full before you file. Filing early is a common reason a court dismisses a case, and you start over.',
        },
      },
      {
        say: 'Next, defects that void a notice. Courts expect strictness, because a tenant can lose a home. A small mistake can cost weeks. Copy these.',
        board: {
          title: 'Defects that sink a notice',
          lines: [
            'Wrong amount, or amounts that are not rent',
            'Wrong name, address or unit number',
            'Wrong notice length for your state',
            'Missing required wording or a state form',
            'Served the wrong way, with no proof of service',
          ],
        },
      },
      { say: 'Why so strict? Because the court only sees the paper. If the paper is wrong, the judge cannot fix it for you, and you start the clock again.' },
      { say: 'The amount matters most. A pay-or-quit should demand rent only. In some states, adding late fees or utilities to the demand can void the notice.' },
      { say: 'Service matters too. States list the ways: by hand, with an adult at home, or posting and mailing. Record how, when and by whom.' },
      {
        lab: {
          title: 'Find the flaws',
          at: 0,
          intro: 'Come to the demonstration table. Here is a draft notice Rosa wrote in a hurry. Read it with me and find what would get it thrown out.',
          steps: [
            {
              do: 'Read the amount',
              ask: 'The notice demands $1,450. Rent is $1,300, the rest is a $50 late fee and $100 in repairs. What is the problem?',
              replies: [
                'There is no problem',
                'The demand includes things that are not rent, so it may be defective',
                'The amount is too low',
              ],
              right: 1,
              why: 'Rent is what a pay-or-quit should demand. Late fees and repair charges belong in a separate bill, and mixing them can void the notice in many states.',
            },
            {
              do: 'Read the date and the period',
              see: 'The notice says “3 days” and is dated June 3. But the state in this practice needs 5 days. A notice with too short a period is void, and you must restart it.',
            },
            {
              do: 'Read the names',
              ask: 'The lease names Maria Ortiz and Carlos Ortiz. The notice names only “Mr. Ortiz.” What is the best fix?',
              replies: [
                'Leave it',
                'Name every adult on the lease, with the right address and unit',
                'Use only the first name',
              ],
              right: 1,
              why: 'Name each adult on the lease, as written, with the full address and unit. A wrong or missing name is an easy way to lose.',
            },
            {
              do: 'Read the service line',
              see: 'It says only “delivered.” Good proof says who served it, on what date and time, and how: by hand, left with an adult, or posted and mailed. Write it down at once.',
            },
          ],
          record: 'In your own words: write the four checks you run before any notice goes out.',
          after: 'Amount, names, period and service. Check these four every time, then check them again.',
        },
      },
      {
        say: 'Now waiver. Waiver means giving up a right by your own behavior. It is the costliest kindness in the business, and it is easy to do by accident.',
        board: {
          title: 'Waiver: the costly kindness',
          lines: [
            'Accepting rent after a notice may waive the notice',
            'Even partial rent, even by mistake',
            'Many states: acceptance restarts or cancels the case',
            'Ask your attorney before taking any money',
          ],
        },
      },
      {
        check: {
          ask: 'After a pay-or-quit notice, the resident pays half the rent. A new clerk deposits it. What may have happened?',
          replies: [
            'Nothing: half is not enough to matter',
            'The owner may have waived the notice, depending on state law, and may need to start over',
            'The deposit is forfeited',
            'The resident wins automatically',
          ],
          right: 1,
          why: 'In many states, accepting any rent after the notice can waive it. Tell everyone who handles payments, and ask your attorney before accepting money in a case.',
        },
      },
      { say: 'Good records make it smooth: the lease, the ledger, the notice, the proof of service and a log of every call. Your attorney will ask for them.' },
      { say: 'A kind word helps too. Many residents catch up when someone calls early and offers a plan. A written payment plan can end a case without a hearing.' },
      { say: 'Now the whole timeline. It runs in order, and each step has to be right before the next. Look it over, and remember your state fills in the numbers.' },
      {
        say: 'Copy the order. In this class you never skip a step, and you never reorder them. Self-help skips the court, and that is illegal.',
        board: {
          title: 'The lawful order',
          lines: [
            '1. Notice served, period runs',
            '2. Case filed; summons served',
            '3. Hearing and judgment',
            '4. Writ of possession',
            '5. Sheriff carries it out',
          ],
        },
      },
      { pause: 'Questions on counting, defects or waiver?' },
      {
        note: {
          prompt: 'In your own words: write the four checks on a notice, and the one thing you must never do with rent after a notice is served.',
          example: 'Amount, names, period, service. I never accept rent in a case without asking my attorney.',
        },
      },
    ],
    recap: [
      'Count the days with your state’s rule: day 1 is the day after service, and know what happens when the last day is a weekend.',
      'A notice fails for the wrong amount, wrong names, wrong length, missing wording or bad proof of service.',
      'Accepting rent after a notice may waive it. Ask your attorney before taking any money in a case.',
      'The lawful order never changes: notice, filing, hearing, writ, sheriff. Never skip a step.',
    ],
    words: [
      { term: 'proof of service', means: 'a record of who delivered a notice, how, when, and to whom' },
      { term: 'defective notice', means: 'a notice with a mistake serious enough that a court will not accept it' },
      { term: 'waiver', means: 'giving up a right by your own behavior, such as accepting rent after a notice' },
      { term: 'summons', means: 'the court paper that tells the resident to answer the case by a date' },
    ],
    homework: {
      deed: 'Build a notice checklist and a timeline for your state',
      how: '1. Find your state’s landlord-tenant statute or its court self-help page for evictions. 2. Write the notice length for nonpayment, how days are counted and the approved ways to serve. 3. Make a one-page checklist: amount, names, unit, period, wording, service. 4. Draw a timeline from notice to sheriff with the days your state uses, and note where you are unsure.',
      link: 'https://www.lawhelp.org',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'pm301-9',
    title: 'On the job: setting up a fair housing program',
    minutes: 13,
    goals: [
      'List the five parts of a working fair housing program',
      'Choose the real documents and tools that carry each part',
      'Report on the program to an owner in a clear email',
    ],
    steps: [
      {
        say: 'Meet Ms. Alvarez. She bought a 24-unit building and hired you to run it. Her first question: “What keeps us from a fair housing complaint?”',
        board: {
          title: 'On the job: the program',
          lines: [
            'The owner’s question',
            'Five parts of a program',
            'The tools and documents',
            'The email that reports it',
          ],
        },
      },
      { say: 'She wants no lecture. She wants a program: things in place that make the right thing the easy thing. You can build it in a week.' },
      {
        say: 'There are five parts. Almost every careful management company has them, and an insurance company or a lawyer will ask about them. Copy the list.',
        board: {
          title: 'The five parts',
          lines: [
            '1. The poster and the logo',
            '2. Written criteria, used for everyone',
            '3. An inquiry log and consistent forms',
            '4. Training, with a signed record',
            '5. A complaint procedure',
          ],
        },
      },
      { say: 'Part one is visible. Federal rules call for the HUD fair housing poster in rental offices. Put the Equal Housing logo on ads and the website.' },
      { say: 'Part two is the criteria sheet: income, rental history, ID, occupancy limit, on one page. Every applicant gets it, and every denial points to it.' },
      { say: 'Criminal records need care. A blanket ban can fall unevenly on groups, and an arrest is not a conviction. Write that policy with the attorney.' },
      {
        say: 'Part three is the log. A spreadsheet works. So does property software such as AppFolio, Buildium or Yardi. What matters is a date on every contact.',
        board: {
          title: 'The inquiry log',
          lines: [
            'Date and time, name, how they reached you',
            'Unit asked about',
            'What you sent or showed',
            'Application given? Same packet as everyone',
            'Outcome and the reason, written down',
          ],
        },
      },
      { say: 'Part four is training. Everyone who talks to prospects gets it when hired and every year after. Keep a signed sheet with the date and the topics.' },
      {
        check: {
          ask: 'An insurer asks how you prove your staff know fair housing rules. What is the best answer?',
          replies: [
            'We told them once',
            'A signed training record with dates and topics for each person',
            'They are good people',
            'The owner knows them',
          ],
          right: 1,
          why: 'A dated, signed record shows the program is real. Good intentions cannot be shown to an investigator or an insurer. A document can.',
        },
      },
      { say: 'Part five is the complaint procedure. If someone says they were treated unfairly, never argue or get even. Write it down, tell the owner, keep it.' },
      { say: 'Why does a program matter? Because an investigator asks, “What did you do to prevent this?” A program is your answer, and it lowers the penalty.' },
      { say: 'Then call the owner’s attorney or insurer. If HUD or a state agency calls, be polite, refer them to the owner, and do not destroy or change any file.' },
      {
        lab: {
          title: 'Audit the leasing office',
          at: 1,
          intro: 'Come to the leasing desk. Rosa’s office is a good test. Walk it with me and tell me which of the five parts are in place and which are missing.',
          steps: [
            {
              do: 'Look at the wall',
              ask: 'The poster is in a closet, and ads show no logo. Which part is weak?',
              replies: ['Part one: the poster and logo', 'Part four: training', 'Part five: complaints'],
              right: 0,
              why: 'The poster belongs where visitors see it, and the logo goes on ads and the website. It is the cheapest part to fix.',
            },
            {
              do: 'Open the applicant files',
              see: 'Three files hold a criteria sheet. Two do not, and one denial has no written reason. A program works only when every file looks the same. You would fix this first.',
            },
            {
              do: 'Check the training sheet',
              ask: 'The sheet is blank for the two newest hires. What do you do?',
              replies: [
                'Nothing: they will learn on the job',
                'Schedule training this week and record it',
                'Fire them',
              ],
              right: 1,
              why: 'New staff handle prospects from day one. Train them quickly, then keep the signed record on file.',
            },
            {
              do: 'Ask about complaints',
              ask: 'A resident said Rosa treated her unfairly, and Rosa was upset. What is the right step?',
              replies: [
                'Tell the resident she is wrong',
                'Log it, tell the owner, preserve the records and take no action against the resident',
                'Delete the notes',
              ],
              right: 1,
              why: 'Log it, inform the owner, keep every record, and never retaliate. Arguing or deleting notes only makes a small problem large.',
            },
          ],
          record: 'In your own words: which of the five parts would be hardest to keep up on a busy day, and why?',
          after: 'Programs fail where they depend on memory. Put every part on paper or in the software.',
        },
      },
      {
        say: 'Last, tell the owner. Ms. Alvarez does not read long reports. Lead with the answer, then what you did, what you need, and by when.',
        board: {
          title: 'The owner email',
          lines: [
            'Line one: the answer, in plain words',
            'What is done and what is left',
            'What you need from the owner, with a date',
            'Keep it short; attach the documents',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening line suits an email to a busy owner?',
          replies: [
            'I wanted to share some thoughts about fair housing law, which is complicated',
            'The fair housing program is in place except training, which finishes Friday',
            'Please read the attached 40-page policy',
            'Nothing new this week',
          ],
          right: 1,
          why: 'Lead with the status and the one open item with its date. An owner can act on that in ten seconds.',
        },
      },
      {
        code: {
          title: 'The owner email',
          kind: 'write',
          prompt: 'Write Ms. Alvarez a 5 to 8 sentence email: the program is set up. Mention the poster, the criteria sheet, the log, training and the complaint step, and ask for one decision.',
          starter: 'Hi, fair housing is complicated. We put some things in place. Let me know if you want to talk about it sometime.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Mentions the poster', uses: 'poster', flags: 'i' },
            { name: 'Mentions the criteria', uses: 'criteria', flags: 'i' },
            { name: 'Mentions the log', uses: '\\blog\\b|inquiry', flags: 'i' },
            { name: 'Mentions training', uses: 'training|trained', flags: 'i' },
            { name: 'Mentions the complaint step', uses: 'complaint', flags: 'i' },
            { name: 'Asks for a decision', uses: 'please (approve|confirm|let me know|decide)|decision|approve|need you to', flags: 'i' },
          ],
          hints: [
            'Open with one line of status, then give one sentence for each of the five parts.',
            'Close with the single thing you need from her and a date, such as approving the training day.',
          ],
          solution: 'Ms. Alvarez, the fair housing program is in place except one training session. The HUD poster is up in the office, and our ads carry the Equal Housing logo. Every applicant now gets the same criteria sheet. We log each inquiry with the date and the reply. All staff are trained, and their signed record is on file. Any complaint goes to me and then to you the same day. Please approve a short refresher on Friday.',
          review: 'The professor looks for a short, plain email with a status line first, one sentence for each of the five parts, and one clear request with a date.',
          after: 'That email shows an owner a program, not a promise. That is what employers pay for.',
        },
      },
      { pause: 'Questions about the five parts or the email?' },
      {
        note: {
          prompt: 'In your own words: list the five parts of a fair housing program, and one document that proves each.',
          example: 'Poster and logo; criteria sheet; inquiry log; signed training sheet; complaint procedure with a dated log.',
        },
      },
    ],
    recap: [
      'A fair housing program has five parts: poster and logo, written criteria, an inquiry log, training with a record, and a complaint procedure.',
      'Each part lives on paper or in software, so it does not depend on anyone’s memory.',
      'On a complaint: log it, tell the owner, keep every record, and never retaliate.',
      'Report to an owner with the status first, what is open, and the one decision you need.',
    ],
    words: [
      { term: 'Equal Housing Opportunity logo', means: 'the house-and-equals-sign symbol that housing providers put on ads and offices' },
      { term: 'criteria sheet', means: 'a one-page written standard for applicants, used the same way for everyone' },
      { term: 'training record', means: 'a signed, dated sheet showing who was trained and on what' },
      { term: 'complaint procedure', means: 'the steps staff follow when someone says they were treated unfairly' },
      { term: 'property software', means: 'a program such as AppFolio, Buildium or Yardi that tracks units, residents and work' },
    ],
    homework: {
      deed: 'Draft a one-page fair housing program for an imaginary building',
      how: '1. Pick an imaginary 12-unit building. 2. Write one short paragraph for each of the five parts: what it is, who does it, and the document that proves it. 3. Write the owner email that reports it, in five to eight sentences. 4. Save both pages and read them aloud once to catch long sentences.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'pm301-10',
    title: 'On the job: a no-hot-water repair dispute',
    minutes: 13,
    goals: [
      'Run a habitability repair from report to resolution with a paper trail',
      'Enter a unit lawfully, with notice, and know the emergency exception',
      'Write a calm update to a resident who is threatening to withhold rent',
    ],
    steps: [
      {
        say: 'Case: Dana Ruiz in unit 2B has had no hot water for three days. She texts that she is going to withhold rent until it is fixed. Where do you start?',
        board: {
          title: 'On the job: the repair dispute',
          lines: [
            'Triage and log',
            'Enter with notice',
            'Fix it, and keep records',
            'Write to the resident',
          ],
        },
      },
      { say: 'Start with the facts, not the threat. Hot water is part of a habitable home. A report like this is urgent, so treat it that way and do it today.' },
      {
        say: 'Habitability means the home is safe and fit to live in. Most states require the basics below. Copy them, since you will use them to triage everything.',
        board: {
          title: 'What a habitable home needs',
          lines: [
            'Heat, hot and cold running water',
            'Working plumbing, electricity and locks',
            'Working smoke alarms',
            'No serious pests, leaks or structural hazards',
            'Details vary by state and city: check yours',
          ],
        },
      },
      { say: 'Log it first, with the date and time and her words. In property software this is a work order. On paper it is a form. Either way it needs a number.' },
      { say: 'Call the maintenance tech, here Hector, right away. Tell the resident when someone will come. A fast, honest reply takes the heat out of a dispute.' },
      {
        say: 'Now entry. Routine entry needs notice, often 24 hours, at a reasonable hour. A repair she asked for is a good reason to enter. Copy the steps.',
        board: {
          title: 'Entering the unit',
          lines: [
            'Give written notice, with the date and a time window',
            'Knock, call out, and wait before opening',
            'Enter without notice only in a true emergency',
            'Fire, flood or gas: that is an emergency',
            'A missed deadline is not an emergency',
          ],
        },
      },
      {
        check: {
          ask: 'Hector needs to look at the water heater tomorrow. What should you send Dana?',
          replies: [
            'Nothing: repairs need no notice',
            'A written notice naming tomorrow and a time window, and a call to confirm',
            'A text saying “we’re coming in”',
            'A warning about her rent',
          ],
          right: 1,
          why: 'Give written notice with a time window, even for a repair she wants. Call to confirm. Entry without notice is reserved for true emergencies.',
        },
      },
      { say: 'Now her threat. Some states let tenants withhold rent or repair-and-deduct, under strict conditions. Others do not. Never advise her.' },
      { say: 'Retaliation is the trap. Answer a repair complaint with a nonrenewal or eviction notice and you invite a claim. Fix the heater, then deal with rent.' },
      {
        lab: {
          title: 'The water heater',
          at: 2,
          intro: 'Come to the utility closet in the model unit. Hector will show you the water heater. Together we decide what to do, and what not to do.',
          steps: [
            {
              do: 'Look at the brass valve',
              ask: 'The valve on the side is dripping a little. What does it do, and what do you never do?',
              replies: [
                'It relieves pressure; never cap or plug it',
                'It drains the tank; cap it to stop the drip',
                'It sets the heat; turn it down',
              ],
              right: 0,
              why: 'The relief valve opens if heat or pressure climbs too high. Capping it can turn a tank into a bomb. Call a pro for any drip.',
            },
            {
              do: 'Check the tank’s age',
              ask: 'The label shows the tank is 12 years old, and there is rust at the base. What is likely?',
              replies: [
                'It is nearly done, so plan to replace it',
                'It is brand new',
                'It needs more water',
              ],
              right: 0,
              why: 'A tank heater lasts about ten years, and a slow drip at its base means it is nearly done. Get a replacement quote and tell the owner.',
            },
            {
              do: 'Ask who does the work',
              ask: 'The heater runs on gas. Who should repair or replace it?',
              replies: [
                'You, with a video',
                'Dana, to save time',
                'A licensed plumber or technician',
              ],
              right: 2,
              why: 'Gas and water heater work belongs to licensed professionals. Never ask a resident to do it, and never do it yourself without training.',
            },
            {
              do: 'Plan the owner call',
              see: 'A replacement costs more than your spending limit in the management agreement. Call the owner today with the quote and the photos. A few days’ delay without hot water makes a bigger case.',
            },
          ],
          record: 'In your own words: what are the first three things you do when a resident reports no hot water?',
          after: 'Log it, get a tech there fast, and ask the owner for approval when it costs more than your limit.',
        },
      },
      { say: 'Tell the owner early. A management agreement usually sets a spending limit. Above it, you need approval, so send the quote and photos the same day.' },
      {
        say: 'Paper everything: dated photos, the work order, the tech’s notes, the invoice and each message to Dana. If a judge sees this, the file is your case.',
        board: {
          title: 'The repair file',
          lines: [
            'Work order with date and time of the report',
            'Photos of the problem and of the fix',
            'Notice of entry and the visit notes',
            'Vendor invoice and the owner’s approval',
            'Every message to the resident, kept',
          ],
        },
      },
      { say: 'Keep her informed. Even a short update each day, “the part arrives Thursday,” lowers the temperature far more than silence ever does.' },
      { say: 'If it drags on or the city is called, a code enforcement inspector may visit. Welcome them, show the file, and fix what they cite by their deadline.' },
      {
        check: {
          ask: 'Dana says she is withholding rent. Hot water is still out. What is your best next move?',
          replies: [
            'Serve a pay-or-quit tonight',
            'Keep fixing it fast, keep records, and ask your attorney about the rent',
            'Refuse to talk to her',
            'Shut off her water to match',
          ],
          right: 1,
          why: 'Fix the problem first and ask your attorney before any rent step. A fast notice can look like retaliation, and shutting off services is illegal self-help.',
        },
      },
      {
        code: {
          title: 'Write to Dana',
          kind: 'write',
          prompt: 'Write Dana a 5 to 7 sentence message: apologize, say Hector will visit tomorrow between 9 and 11 AM with notice, and say how she can reach you. Do not mention rent or blame.',
          starter: 'Dana, you should not have waited three days to tell us. If you withhold rent we will start eviction. Maintenance will come at some point.',
          tests: [
            { name: 'Five to seven sentences', sentences: [5, 7] },
            { name: 'Apologizes', uses: 'sorry|apolog', flags: 'i' },
            { name: 'Names the hot water', uses: 'hot water', flags: 'i' },
            { name: 'Gives a day and time window', uses: 'tomorrow', flags: 'i' },
            { name: 'Mentions the time window', uses: '9|nine|between', flags: 'i' },
            { name: 'Says how to reach you', uses: 'call|text|reach|phone|email', flags: 'i' },
            { name: 'No threats or blame', lacks: 'withhold|evict|lawsuit|your fault|blame|should not have|legal action', flags: 'i' },
          ],
          hints: [
            'Start with an apology, name the problem, and give the day and time when Hector will come.',
            'Close with how to reach you and what to do if it gets worse. Leave out rent and blame.',
          ],
          solution: 'Dana, I’m sorry you have been without hot water for three days. Our technician, Hector, will visit tomorrow between 9 and 11 AM. This is your written notice of that entry. If you can’t be home, he will knock and call out first. Please call or text me at any time with questions. I will update you as soon as he has looked at it.',
          review: 'The professor looks for a calm, apologetic message with a clear day and time window, a way to reach you, and no threats, blame or talk of rent.',
          after: 'Calm, specific and kind. Most disputes cool down when a resident sees a plan.',
        },
      },
      { pause: 'Questions on the repair, the entry or the message?' },
      {
        explain: {
          ask: 'Explain in your own words how you handle a no-hot-water report from the first text to the fixed heater.',
          look: ['log', 'notice', 'owner', 'records', 'retaliat'],
          model: 'I log it, send a tech fast with written notice of entry, tell the owner if it costs more than my limit, keep records, update the resident, and never retaliate.',
        },
      },
    ],
    recap: [
      'Treat loss of hot water, heat or other basics as urgent: log it, get a tech there, and tell the resident when.',
      'Enter with written notice and a time window. Entry without notice is only for true emergencies.',
      'Never cap a relief valve or do gas or water heater work yourself. Use licensed pros.',
      'Keep the repair file, and answer a repair complaint with repairs, never a notice or a threat.',
    ],
    words: [
      { term: 'work order', means: 'a numbered, dated record of a repair request and what was done' },
      { term: 'habitable', means: 'safe and fit to live in, with basics like heat, water and working locks' },
      { term: 'notice of entry', means: 'a written notice giving the date and time window of a visit to a unit' },
      { term: 'relief valve', means: 'a safety valve on a water heater that opens before pressure gets dangerous' },
      { term: 'code enforcement', means: 'the city office that inspects housing and orders repairs' },
    ],
    homework: {
      deed: 'Write a repair policy and a notice of entry template',
      how: '1. Write a one-page repair policy: how reports are made, what counts as an emergency, who answers and how fast. 2. Draft a notice of entry template with date, time window, reason and your contact. 3. Look up your state’s entry-notice rule (hours of notice) and write it at the top. 4. Save both pages.',
      link: 'https://www.hud.gov/states',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'pm301-11',
    title: 'On the job: the move-out file and the deposit letter',
    minutes: 13,
    goals: [
      'Build a move-out file that supports every deduction',
      'Prepare an itemized statement and compute the refund',
      'Write the cover letter that goes with it',
    ],
    steps: [
      {
        say: 'Case: Sam Chen moved out on the 28th. His deposit was $1,500. The owner asks you to “see what we can keep.” You turn that into a file and a letter.',
        board: {
          title: 'On the job: the move-out file',
          lines: [
            'Compare move-in and move-out',
            'Collect the proof',
            'The itemized statement',
            'The letter and the mailing',
          ],
        },
      },
      { say: 'Reframe it. The goal is not to keep as much as possible. It is to return everything that is not documented damage or unpaid rent, correctly.' },
      {
        say: 'Start with two documents side by side: the move-in checklist Sam signed and today’s move-out checklist. The differences are your starting list.',
        board: {
          title: 'The move-out file',
          lines: [
            'Signed move-in checklist and photos',
            'Move-out checklist and dated photos',
            'Repair invoices or written estimates',
            'The rent ledger, showing what is owed',
            'A forwarding address from the resident',
          ],
        },
      },
      { say: 'Some states, such as California, require offering a pre-move-out inspection so the resident can fix things first. Elsewhere it still helps.' },
      { say: 'Walk the unit with a camera. Take wide shots and close-ups, name files by date and room, and write down what you see before you decide anything.' },
      {
        check: {
          ask: 'The move-in checklist says “carpet: good.” The move-out photos show a large stain. What is the best next step?',
          replies: [
            'Charge full replacement at once',
            'Get an estimate, then charge a reasonable, prorated amount',
            'Ignore it',
            'Ask the next tenant to pay',
          ],
          right: 1,
          why: 'The two records show a change. Get a real estimate, charge only a reasonable amount, and prorate where your state expects it.',
        },
      },
      { say: 'Do not rush to charge. If you are unsure whether something is wear or damage, the safer call is to leave it off. A small loss beats a court loss.' },
      { say: 'Now the statement. List each deduction on its own line: what it was, where, the cost, and the invoice or estimate behind it. Attach copies.' },
      {
        solve: {
          title: 'Sam’s refund',
          prompt: 'Deposit $1,500. Unpaid rent $200. Wall damage repair $85 (invoice). Oven cleaning beyond normal $60 (invoice). Worn carpet in the hall $300 (not charged). What is the refund?',
          answer: 1155,
          tolerance: 0.5,
          unit: 'dollars',
          accept: ['$1,155', '1155.00'],
          hints: [
            'The worn carpet is normal wear, so it is not charged. Add only the other three.',
            '200 + 85 + 60 = 345. Subtract that from 1,500.',
          ],
          solution: 'Charges: 200 + 85 + 60 = 345. The worn carpet is normal wear, so nothing is charged for it. Refund: 1,500 − 345 = $1,155.',
          after: 'Correct. The statement’s total must match the math, line by line.',
        },
      },
      {
        say: 'One more discipline before mailing. Check the statement against this list. It takes a minute and prevents most disputes.',
        board: {
          title: 'Check before you mail',
          lines: [
            'Every line has a photo or invoice',
            'No normal wear is charged',
            'The math is right and the total matches',
            'The deadline is met, with a day to spare',
            'Copies kept, proof of mailing kept',
          ],
        },
      },
      { say: 'Mail it by the deadline to the forwarding address, with the refund check. Use first-class mail and keep a copy and proof of mailing.' },
      {
        say: 'Remember that Sam can ask for the photos, dispute a charge, or take you to small claims court. Many states add penalties for bad-faith withholding.',
        board: {
          title: 'If the resident disputes it',
          lines: [
            'Stay calm; reply in writing',
            'Send copies of the proof',
            'Fix any real mistake and refund the difference',
            'Many states add penalties for wrongful withholding',
            'Small claims court: bring the whole file',
          ],
        },
      },
      {
        lab: {
          title: 'Build the statement',
          at: 2,
          intro: 'Come into the model unit with Hector. We will walk Sam’s unit with the move-in checklist in hand, and decide what goes on the statement.',
          steps: [
            {
              do: 'Check the bathroom',
              ask: 'There is a cracked tile near the tub that the move-in checklist does not list. What do you need before charging?',
              replies: [
                'Nothing, charge it',
                'A dated photo, an estimate, and a check that it is damage, not wear or a settling crack',
                'A note from the owner',
              ],
              right: 1,
              why: 'Confirm that it is new damage, with a photo and an estimate. A crack from settling or old age is not the resident’s fault.',
            },
            {
              do: 'Check the kitchen',
              ask: 'The oven is greasy and the fridge has old food. The checklist says both were clean. What is fair?',
              replies: [
                'Charge actual cleaning cost, with an invoice',
                'Charge a flat $200',
                'Charge nothing, ever',
              ],
              right: 0,
              why: 'Cleaning beyond normal is chargeable at actual cost, with an invoice. A flat guess is easy to challenge.',
            },
            {
              do: 'Check the living room',
              see: 'The blinds are dusty and the paint is a little scuffed after four years. Both are normal wear. Leave them off the statement. It is the owner’s cost of keeping a unit ready for the next resident.',
            },
            {
              do: 'Check the front door',
              ask: 'The resident left two keys but not the mailbox key. What now?',
              replies: [
                'Charge for the mailbox lock’s replacement only if your lease says so and the cost is real',
                'Charge for the whole door',
                'Ignore it',
              ],
              right: 0,
              why: 'Charge only a real, documented cost that your lease allows. A missing mailbox key might cost a few dollars to replace, not the whole door.',
            },
          ],
          record: 'In your own words: what three things must be behind each charge on a statement?',
          after: 'A photo, a record of the earlier condition, and a real cost. Without all three, leave it off.',
        },
      },
      { say: 'Keep your tone out of the paperwork. Words like “filthy” or “trashed” read badly to a judge. Write what you saw, with the date, and nothing more.' },
      { say: 'When Sam writes back with a question, answer within two days, in plain words, with copies. A calm answer ends most disputes without a court.' },
      {
        check: {
          ask: 'Sam disputes the $60 oven charge and shows a receipt that the oven was cleaned. You see an error. What do you do?',
          replies: [
            'Refuse: the statement is final',
            'Fix the mistake, send the $60 and a short note in writing',
            'Threaten to add a fee',
            'Ignore him',
          ],
          right: 1,
          why: 'Correct a real error promptly and put it in writing. A manager who corrects a mistake quickly almost never ends up in court.',
        },
      },
      {
        code: {
          title: 'The cover letter',
          kind: 'write',
          prompt: 'Write the 4 to 6 sentence cover letter that goes with Sam’s check. Say the refund is $1,155, point to the enclosed itemized statement, and invite questions. Keep it neutral.',
          starter: 'Sam, you left the place a mess, and we kept what we could. Your check is attached. Don’t call.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'States the refund', uses: '1,?155' },
            { name: 'Mentions the itemized statement', uses: 'itemized', flags: 'i' },
            { name: 'Says it is enclosed', uses: 'enclos|attached', flags: 'i' },
            { name: 'Invites questions', uses: 'question', flags: 'i' },
            { name: 'Stays neutral, no insults', lacks: 'mess|filthy|trash|disgust|destroyed|don.?t call', flags: 'i' },
          ],
          hints: [
            'Say the refund amount, and that the itemized statement is enclosed with copies of the invoices.',
            'End by inviting questions, with a phone number or email, and keep your tone neutral.',
          ],
          solution: 'Dear Sam, enclosed is your security deposit refund of $1,155. The enclosed itemized statement lists each deduction with its invoice. Photos and records are available if you would like to see them. Please contact me with any questions. Thank you for living with us, and good luck at your new home.',
          review: 'The professor looks for a neutral, courteous letter that states the refund, points to the itemized statement and its proof, and invites questions.',
          after: 'Neutral, complete and polite. A letter like this is what a judge likes to see.',
        },
      },
      { pause: 'Questions on the file, the statement or the letter?' },
      {
        note: {
          prompt: 'In your own words: list the documents in a move-out file, and what you do first when you get a dispute.',
          example: 'Move-in and move-out checklists, photos, invoices, ledger, forwarding address. On a dispute, I reply in writing with copies and fix any real mistake.',
        },
      },
    ],
    recap: [
      'Build the move-out file: the signed move-in checklist, move-out photos, invoices, the ledger and a forwarding address.',
      'List each deduction on its own line with the proof behind it, and leave normal wear off.',
      'Mail the refund and itemized statement by your state’s deadline and keep proof of mailing.',
      'If the resident disputes a charge, answer in writing with copies and fix any real mistake promptly.',
    ],
    words: [
      { term: 'move-out checklist', means: 'a dated record and photos of the unit’s condition when the resident leaves' },
      { term: 'itemized statement', means: 'a list of each deduction with its reason, cost and proof' },
      { term: 'pre-move-out inspection', means: 'an early walk-through that lets the resident fix problems before leaving' },
      { term: 'small claims court', means: 'a simple court for disputes over modest sums, such as a deposit' },
      { term: 'proof of mailing', means: 'a receipt or certificate showing what was mailed and when' },
    ],
    homework: {
      deed: 'Do a mock move-out for a room and write the deposit letter',
      how: '1. Choose one room of your own home. Photograph it and write a short move-out checklist. 2. Invent a $1,000 deposit, two damages with costs and one item of normal wear. 3. Make an itemized statement and compute the refund. 4. Write a four-sentence cover letter. Save all three pages.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'pm301-12',
    title: 'On the job: the eviction file and working with an attorney',
    minutes: 14,
    goals: [
      'Say no to a lockout and offer the owner the lawful path',
      'Assemble an eviction file an attorney can use',
      'Report a case’s status and options to an owner in writing',
    ],
    steps: [
      {
        say: 'Case: a resident is two months behind. The owner texts you, “Just change the locks tomorrow.” You have to say no, and still solve the owner’s problem.',
        board: {
          title: 'On the job: the eviction file',
          lines: [
            'Say no to self-help, and why',
            'Check the protections',
            'Build the file for the attorney',
            'Report to the owner',
          ],
        },
      },
      { say: 'First, the owner. Use plain words: a lockout is illegal, and the owner, not the resident, pays for it. In the same message, offer the lawful way.' },
      { say: 'A lockout can bring damages, penalties and attorney’s fees in many states. Cutting off power or water does the same. It is faster to do it right once.' },
      {
        say: 'Before any notice, ask whether anything protects this resident. These checks catch real traps. Copy them.',
        board: {
          title: 'Check before you act',
          lines: [
            'Subsidized or voucher housing: extra notice rules',
            'Domestic violence protections for covered housing',
            'Military service: courts require a status check',
            'Local rules: just-cause or rent-control',
            'Any pending request for an accommodation',
          ],
        },
      },
      { say: 'Subsidized housing has its own rules and notices. Some federally assisted housing also protects victims of domestic violence from eviction for that.' },
      { say: 'Before a default judgment, federal law requires checking whether the resident is in active military service. Your attorney handles this form.' },
      {
        check: {
          ask: 'A resident behind on rent recently asked for an accommodation, and you never answered. Before a notice, what is wise?',
          replies: [
            'Ignore the request: rent is separate',
            'Answer the request and ask your attorney first',
            'Raise the rent',
            'Add a late fee',
          ],
          right: 1,
          why: 'An unanswered request is a risk by itself. Resolve it, document everything, and let the attorney decide how the rent case proceeds.',
        },
      },
      { say: 'Now the human step. Many residents fall behind after a job loss or illness. A call, a written payment plan or local rental assistance can end it.' },
      { say: 'Dialing 2-1-1 connects many people to local help. A written plan with dates, signed by both sides, often costs less than court. Ask the owner first.' },
      {
        say: 'If it must go to court, hand the attorney a complete file. A thin file costs weeks and money. Copy what the attorney will ask for.',
        board: {
          title: 'The eviction file',
          lines: [
            'The signed lease and any addenda',
            'The rent ledger, line by line',
            'The notice, with proof of service',
            'A log of calls, texts and any payments',
            'Photos or reports, if the case is not about rent',
          ],
        },
      },
      {
        lab: {
          title: 'Assemble the file',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has a stack of papers on one resident. Help me sort which belong in the file and which would hurt the case.',
          steps: [
            {
              do: 'Open the ledger',
              ask: 'The ledger shows a $75 late fee charged twice and a $40 payment never posted. What do you do?',
              replies: [
                'Send it as it is',
                'Correct the ledger and note why before it goes to the attorney',
                'Delete the payment',
              ],
              right: 1,
              why: 'A ledger with errors undermines the whole case. Fix and document the corrections, and never delete a payment.',
            },
            {
              do: 'Open the notice',
              see: 'The notice is signed, but the proof of service is blank. Fill in who served it, when, and how, now, while you remember. A notice with no proof of service may not hold in court.',
            },
            {
              do: 'Open the call log',
              ask: 'The log shows a text where a manager wrote, “Pay or I’ll make your life miserable.” What do you do?',
              replies: [
                'Remove it',
                'Include it and tell the attorney, because hiding evidence is worse',
                'Edit the words',
              ],
              right: 1,
              why: 'Never alter or hide records. Give the attorney everything so they can plan around it. Retrain staff on tone.',
            },
            {
              do: 'Open the payments',
              ask: 'The resident left $300 with the front desk this morning, after the notice. What now?',
              replies: [
                'Deposit it quietly',
                'Don’t decide: call the attorney before accepting or refusing, and write it down',
                'Burn the receipt',
              ],
              right: 1,
              why: 'Accepting money after a notice may waive it. Ask the attorney, give the resident a clear written answer, and log the time and amount.',
            },
          ],
          record: 'In your own words: which documents are in your eviction file, and what do you never do to a record?',
          after: 'A clean, honest file is faster, cheaper and safer. Never change a record. Add notes instead.',
        },
      },
      { say: 'At the hearing you may be the witness. Bring originals. Answer only what you are asked, in short sentences, from your records. Be polite.' },
      {
        say: 'If the judge rules for the owner, the court issues a writ, and only the sheriff or marshal carries it out. Follow your state’s rules on belongings.',
        board: {
          title: 'After the judgment',
          lines: [
            'The court issues a writ of possession',
            'The sheriff or marshal sets the date',
            'Never move anything out yourself',
            'Follow your state’s rules on belongings',
            'Then the deposit statement, as in any move-out',
          ],
        },
      },
      { say: 'Privacy matters. A case is not gossip, so do not discuss it with neighbors. Dignity is part of the job, and a calm manager gets better outcomes.' },
      {
        check: {
          ask: 'The sheriff has not yet come, and the resident is gone. The owner wants the belongings thrown out today. What do you do?',
          replies: [
            'Throw them out now',
            'Follow your state’s rules on abandoned belongings, and ask your attorney',
            'Sell them',
            'Give them to a neighbor',
          ],
          right: 1,
          why: 'States have specific rules about stored or abandoned belongings, including notice and a waiting period. Following them protects the owner from a second lawsuit.',
        },
      },
      {
        code: {
          title: 'The status email',
          kind: 'write',
          prompt: 'Write the owner a 5 to 8 sentence status email: say you will not change the locks, name the lawful steps and the attorney, offer a payment plan, and ask for a decision.',
          starter: 'We will change the locks tomorrow and shut off the water until she pays. That should fix it quickly.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Says the locks stay as they are', uses: 'lock', flags: 'i' },
            { name: 'Mentions the attorney', uses: 'attorney|lawyer', flags: 'i' },
            { name: 'Offers a payment plan', uses: 'payment plan|plan', flags: 'i' },
            { name: 'Names a lawful step', uses: 'notice|court|hearing|sheriff', flags: 'i' },
            { name: 'Asks for a decision', uses: 'decision|approve|please (let me know|confirm|reply)|which', flags: 'i' },
            { name: 'No self-help', lacks: '(we|i) (will|can) (change|swap) the locks|shut off (the )?(power|water|utilities)|throw (her|his|their) (things|belongings) out', flags: 'i' },
          ],
          hints: [
            'Say clearly that you cannot change the locks, and that only a court can order a resident out.',
            'Offer two options with dates: a payment plan, or the notice and court path with the attorney, and ask which she prefers.',
          ],
          solution: 'Ms. Alvarez, I can’t change the locks or shut off any services, because only a court can order a resident out and self-help would expose us to damages. I have the lease, ledger and notice ready for our attorney. The lawful path is notice, a court filing, a hearing and the sheriff. I can first offer a payment plan, which often costs less and is quicker. Please tell me which you prefer by Thursday.',
          review: 'The professor looks for a clear, respectful no to self-help, the lawful steps with the attorney, a payment plan option, and a request for a decision.',
          after: 'Clear, honest and useful. An owner who gets that email keeps you as manager.',
        },
      },
      { pause: 'Questions on the file, the hearing or the email?' },
      {
        explain: {
          ask: 'Explain in your own words why you never change the locks, and what you do instead when a resident falls two months behind.',
          look: ['court', 'self-help', 'notice', 'attorney', 'plan'],
          model: 'Only a court can order a resident out, so a lockout is illegal self-help. I check protections, offer a payment plan, send a correct notice, and build the file for the attorney.',
        },
      },
    ],
    recap: [
      'Say no to a lockout or a utility shutoff, explain that it costs the owner, and offer the lawful path.',
      'Before a notice, check subsidized-housing rules, domestic violence protections, military status, local rules and open requests.',
      'Give the attorney a complete, honest file: lease, ledger, notice with proof of service, a log, and every payment. Never change a record.',
      'Treat residents with dignity and keep a case private. Report to the owner with the options, the steps and a requested decision.',
    ],
    words: [
      { term: 'self-help', means: 'removing a resident without a court order, such as a lockout; illegal in nearly every state' },
      { term: 'writ of possession', means: 'a court order that lets the sheriff return a home to the owner' },
      { term: 'default judgment', means: 'a ruling for one side when the other does not respond to the case' },
      { term: 'payment plan', means: 'a written, dated agreement to catch up on rent in steps' },
      { term: 'rental assistance', means: 'local or charitable help paying rent, often found through 2-1-1' },
    ],
    homework: {
      deed: 'Build a sample eviction file index and a status email',
      how: '1. Invent a case: a resident two months behind on $1,200 rent. 2. Make a one-page file index listing each document, its date and where it is kept. 3. Write the owner status email with options and dates. 4. Look up your area’s rental assistance at 211.org (or by calling 2-1-1) and write down two programs.',
      link: 'https://www.211.org',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'pm301-13',
    title: 'Project: plan your Renter’s Rights Playbook',
    minutes: 12,
    goals: [
      'Choose a project that you can finish in four short sittings',
      'List the four parts of the playbook and the official source for each',
      'Write a plan that says what, for whom, and by when',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one thing and keep it: a Renter’s Rights Playbook for your own state. A few pages to use, show and trust.',
        board: {
          title: 'Your project',
          lines: [
            'A Renter’s Rights Playbook for one state',
            'Four parts, drawn from this class',
            'Built from official sources',
            'Four sittings: plan, draft, test, show',
          ],
        },
      },
      { say: 'Why this project? Nearly every adult rents or owns property at some point. A playbook you wrote protects you and shows an employer you can read law.' },
      {
        say: 'The playbook has four parts, each built from what this class taught. Each part is one or two pages. Copy the list.',
        board: {
          title: 'The four parts',
          lines: [
            '1. Fair housing: a policy page and a criteria sheet',
            '2. Accommodation requests: steps and a reply template',
            '3. Move-in and move-out: checklist and deposit statement',
            '4. Notices and timeline: your state’s steps, in order',
          ],
        },
      },
      { say: 'It is education, not legal advice. You advise no one and handle no real case. Say so on the cover, in your own words.' },
      { say: 'Pick one state, where you live or plan to work. Rules differ so much that an “all states” playbook would be wrong. One state keeps it true.' },
      {
        check: {
          ask: 'Why does the playbook cover only one state?',
          replies: [
            'Federal law does not apply',
            'Deposit, entry and eviction rules differ by state, so one state keeps it accurate',
            'It makes the job easier for the professor',
            'Every state is identical',
          ],
          right: 1,
          why: 'The Fair Housing Act is federal, but deposits, entry notice, repairs and eviction steps are state law. One state lets you be exact.',
        },
      },
      { say: 'Now sources. A playbook is only as good as what it stands on. Use official pages first: your state’s statute, court help site, attorney general, HUD.' },
      {
        say: 'Use this order of trust for every fact you write. Copy it, because you will use it again in lesson 15 when you check your work.',
        board: {
          title: 'Where facts come from',
          lines: [
            '1. The statute or court rules, in your state’s own words',
            '2. State agencies: attorney general, housing agency',
            '3. HUD, for the federal Fair Housing Act',
            '4. Legal aid and bar association guides',
            'Blogs and forums: leads, never proof',
          ],
        },
      },
      {
        lab: {
          title: 'Scope the playbook',
          at: 0,
          intro: 'Come to the demonstration table. Here is a draft plan with some mistakes. Let’s decide what stays, what is cut, and what is missing.',
          steps: [
            {
              do: 'Read the scope',
              ask: 'The draft says, “A complete guide to all housing law in every state.” What is wrong?',
              replies: [
                'It is too modest',
                'It is far too large to finish and too general to be accurate',
                'Nothing is wrong',
              ],
              right: 1,
              why: 'A project you cannot finish teaches nothing. Narrow it to one state and four parts, so it is real and done.',
            },
            {
              do: 'Read the sources',
              ask: 'The draft lists one source: a forum post by “LandlordGuy.” What do you do?',
              replies: [
                'Keep it, since it is popular',
                'Replace it with the statute or an official page, and keep the forum only as a lead',
                'Add more forums',
              ],
              right: 1,
              why: 'A forum post is someone’s opinion. Find the statute or the state agency page that says it, and cite that.',
            },
            {
              do: 'Read the schedule',
              see: 'The draft puts all the work in one weekend. A better plan splits it: sitting one, plan. Sitting two, draft. Sitting three, test and fix. Sitting four, finish and show. Four short sittings are easier than one long one.',
            },
            {
              do: 'Read the cover note',
              ask: 'The draft promises, “This will tell you what to do about any landlord problem.” What is wrong?',
              replies: [
                'It sounds like legal advice, and it overpromises',
                'It is too short',
                'It is too friendly',
              ],
              right: 0,
              why: 'A student playbook is education. Say what it covers, say it is not legal advice, and tell readers to ask a licensed attorney or legal aid for their own case.',
            },
          ],
          record: 'In your own words: what state will you choose, and why?',
          after: 'Small, specific and honest. That is a project you can actually finish.',
        },
      },
      { say: 'Keep the size small. Four parts of one or two pages each is about seven pages. A finished small playbook beats an unfinished big one every time.' },
      { say: 'Make a source list now. For each of the four parts, write one official page you expect to use. You will add to it, but never start with nothing.' },
      {
        say: 'Here is the schedule to copy. Each sitting is thirty to sixty minutes, and each lesson’s homework is one sitting.',
        board: {
          title: 'Four sittings',
          lines: [
            'Lesson 13: plan, sources, schedule',
            'Lesson 14: draft the four parts',
            'Lesson 15: test, check, ask a reader',
            'Lesson 16: finish, proofread, show',
          ],
        },
      },
      { say: 'Set your four sittings on a calendar. Thirty to sixty minutes each, on days you already have time. A plan with dates is a plan you will keep.' },
      { say: 'Choose your reader, too: a new renter, a new manager or a friend. Use plain words, short sentences and no jargon you cannot explain.' },
      {
        check: {
          ask: 'Which source is best for your state’s deposit deadline?',
          replies: [
            'A forum post',
            'Your state’s statute, or its attorney general or housing agency page',
            'A friend’s memory',
            'A national blog from ten years ago',
          ],
          right: 1,
          why: 'The statute and the state agency are the authority. Cite them, and note the date you checked, because laws change.',
        },
      },
      {
        code: {
          title: 'Write the plan',
          kind: 'write',
          prompt: 'Write a 5 to 8 sentence project plan: your state, the four parts, the official sources you will use, who will read it, and when you will finish.',
          starter: 'I will write about housing law. It will cover everything. I will look things up online whenever.',
          tests: [
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Names a state', uses: 'state', flags: 'i' },
            { name: 'Names fair housing', uses: 'fair housing', flags: 'i' },
            { name: 'Names deposits or move-out', uses: 'deposit|move-out|move out', flags: 'i' },
            { name: 'Names notices or eviction', uses: 'notice|eviction|timeline', flags: 'i' },
            { name: 'Names an official source', uses: 'statute|attorney general|HUD|housing agency|court', flags: 'i' },
            { name: 'Gives a finish date or schedule', uses: 'by |before |week|sitting|friday|monday|saturday|sunday', flags: 'i' },
          ],
          hints: [
            'Say which state you chose, then name the four parts: fair housing, requests, deposits and move-out, and notices.',
            'Name one official source for each part, say who the reader is, and give a finish date.',
          ],
          solution: 'I will write a Renter’s Rights Playbook for my state. It has four parts: fair housing, accommodation requests, deposits and move-out, and notices and the eviction timeline. I will use the state statute, the attorney general’s site and HUD as sources. It is for a new renter and is not legal advice. I will finish it in four sittings by the end of the month.',
          review: 'The professor looks for a specific, finishable plan: one state, the four parts, official sources, a named reader and a date, in plain sentences.',
          after: 'A plan that names its sources and its date is already half the project.',
        },
      },
      { pause: 'Questions on the project, the four parts or the sources?' },
      {
        note: {
          prompt: 'In your own words: write your state, the four parts, and the first official page you will open.',
          example: 'Texas. Fair housing, requests, deposits and move-out, notices. First page: the state’s property code on landlord and tenant.',
        },
      },
    ],
    recap: [
      'Your project is a Renter’s Rights Playbook for one state, in four parts: fair housing, requests, deposits and move-out, and notices.',
      'It is education, not legal advice: say so on the cover.',
      'Build from the statute and official agencies first. Forums and blogs are leads only.',
      'Plan four short sittings with dates, a named reader and a source list.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers, and what it leaves out' },
      { term: 'primary source', means: 'the original authority, such as the statute itself, not someone’s summary' },
      { term: 'source list', means: 'the pages you rely on, with the date you checked each' },
      { term: 'playbook', means: 'a short, practical guide a person can follow step by step' },
    ],
    homework: {
      deed: 'Choose your state and write your project plan and source list',
      how: '1. Choose one state. 2. Find that state’s landlord-tenant statute or its official tenant guide online and save the page address. 3. For each of the four parts, list one official source. 4. Write the five-to-eight sentence plan from class, and put your four sitting dates on a calendar. Save the plan and the source list in one file.',
      link: 'https://www.hud.gov/states',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'pm301-14',
    title: 'Project: draft the four parts of your playbook',
    minutes: 14,
    goals: [
      'Draft each of the four parts in plain language',
      'Use placeholders so a template can be reused',
      'Mark every fact with a source or a question to check',
    ],
    steps: [
      {
        say: 'This is the building sitting. You write the four parts. They will be rough, and that is fine. In lesson 15 you test and tighten them.',
        board: {
          title: 'Draft the four parts',
          lines: [
            'Fair housing page and criteria sheet',
            'Request steps and reply template',
            'Checklist and deposit statement',
            'Notice timeline for your state',
          ],
        },
      },
      { say: 'A rule of drafting: get it down, then fix it. A messy page you can improve beats a blank page you are afraid of. Set a timer for ten minutes a part.' },
      {
        say: 'Part one, fair housing. One page with two pieces: a short policy statement, and the criteria sheet from lesson 5. Copy the outline.',
        board: {
          title: 'Part 1: fair housing',
          lines: [
            'Policy: we treat everyone the same, in plain words',
            'The seven federal classes, plus your state’s extras',
            'Criteria sheet: income, history, ID, occupancy',
            'Three-question test, at the bottom',
          ],
        },
      },
      { say: 'Look up your state’s extra protected classes, such as source of income or marital status. Add them with the page you found them on.' },
      {
        say: 'Part two, requests. Write the four steps: log, weigh, answer in writing, file. Then write a reply template with blanks you can fill in.',
        board: {
          title: 'Part 2: a reply template',
          lines: [
            'Dear [Name], thank you for your request on [date].',
            'We approve / we need [reliable information].',
            'We apply no extra fee. We keep this confidential.',
            'Please contact [name] at [phone] with questions.',
          ],
        },
      },
      { say: 'Square-bracket placeholders let you reuse a letter without copying a person’s name by mistake. Check for leftover brackets before you send one.' },
      {
        check: {
          ask: 'Why use square-bracket placeholders in a template?',
          replies: [
            'To make the letter longer',
            'So the same letter can be reused with the right details filled in',
            'To hide information from the reader',
            'They are required by law',
          ],
          right: 1,
          why: 'A template with obvious blanks is fast to use and easy to check. Always search the finished letter for any bracket left behind.',
        },
      },
      {
        say: 'Part three, move-in and move-out. A checklist with a row per room, and a statement template. You built both in lessons 7 and 11. Now polish them.',
        board: {
          title: 'Part 3: checklist and statement',
          lines: [
            'Checklist: room, item, condition, photo, initials',
            'Statement: item, reason, cost, age, life, charge',
            'The refund formula, written out',
            'Your state’s deadline and where to send it',
          ],
        },
      },
      { say: 'Include the proration formula and one worked example with real numbers. A worked example is the best proof that you understand it.' },
      {
        lab: {
          title: 'Test a template',
          at: 1,
          intro: 'Come to the leasing desk. Rosa is trying out a template draft. Look at it with her and tell her what to fix before it goes in a playbook.',
          steps: [
            {
              do: 'Read the greeting',
              ask: 'The template opens, “Dear Tenant, per your demand.” What is the better opening?',
              replies: [
                '“Dear [Name], thank you for your request.”',
                '“To whom it may concern.”',
                '“Hey.”',
              ],
              right: 0,
              why: 'A respectful, plain opening with a name placeholder sets the tone and is easy to reuse.',
            },
            {
              do: 'Read the middle',
              see: 'It says, “Please send your doctor’s diagnosis.” That asks for what you may not ask. Replace it with “If the need is not obvious, please send reliable information confirming it,” and say nothing about diagnoses.',
            },
            {
              do: 'Read the math',
              ask: 'The statement lists charges of $90 and $150, a deposit of $1,000, and a refund of $800. Is it right?',
              replies: ['Yes', 'No: the refund should be $760', 'No: the refund should be $850'],
              right: 1,
              why: '90 + 150 = 240. Then 1,000 − 240 = 760. Always recompute the arithmetic before a template goes in.',
            },
            {
              do: 'Read the ending',
              see: 'It ends, “Don’t call.” A good ending invites questions and lists a name, a phone number and an email. Tone is part of the law’s spirit, and a judge reads it too.',
            },
          ],
          record: 'In your own words: which fix would you have missed on a first read?',
          after: 'Read a template as the resident would. That is how you catch what the writer cannot see.',
        },
      },
      {
        say: 'Part four, the timeline. List your state’s steps in order with the days at each. Copy the format, then fill in the numbers from the statute.',
        board: {
          title: 'Part 4: the timeline',
          lines: [
            'Notice type and number of days, with source',
            'How days are counted; how it is served',
            'Filing, hearing and judgment: typical wait',
            'Writ and sheriff; belongings rules',
            'A line: “check with an attorney” and the date checked',
          ],
        },
      },
      { say: 'Write in short sentences and active voice. “Send the notice” beats “the notice shall be transmitted.” Your reader is busy and probably worried.' },
      { say: 'Where you cannot find an answer, write a question mark and a note. “Days to serve a summons: ?” An honest blank is better than a confident guess.' },
      { say: 'Add the date you checked each source. Laws change, and a reader who sees “checked March 4” knows how fresh the page is.' },
      {
        code: {
          title: 'Draft a reply template',
          kind: 'write',
          prompt: 'Write the 4 to 6 sentence reply template for Part 2. Use [Name], [date] and [phone] placeholders, approve a request, charge no fee, and ask for no diagnosis.',
          starter: 'Dear Tenant, per your demand we will think about it. Send your diagnosis and $25.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Uses a [Name] placeholder', uses: '\\[name\\]', flags: 'i' },
            { name: 'Uses a [date] placeholder', uses: '\\[date\\]', flags: 'i' },
            { name: 'Uses a [phone] placeholder', uses: '\\[phone\\]', flags: 'i' },
            { name: 'Approves or offers to approve', uses: 'approv|grant|agree', flags: 'i' },
            { name: 'Says there is no fee', uses: 'no (extra |additional )?(fee|charge)', flags: 'i' },
            { name: 'Asks for no diagnosis or records', lacks: 'diagnos|medical (record|history|file)|\\$25', flags: 'i' },
          ],
          hints: [
            'Open with “Dear [Name]” and thank them for the request on [date], then say you approve it.',
            'Say there is no extra fee, and end by inviting questions at [phone]. Do not ask for a diagnosis.',
          ],
          solution: 'Dear [Name], thank you for your request of [date]. We approve it and have noted it in your file. There is no extra fee or charge for this change. We will keep this information confidential. Please call [phone] with any questions.',
          review: 'The professor looks for a short, polite, reusable template with [Name], [date] and [phone] placeholders, a clear approval, no fee, and no request for medical details.',
          after: 'That template can be reused for years. Check it for leftover brackets before you ever send one.',
        },
      },
      {
        check: {
          ask: 'You cannot find your state’s deadline for returning a deposit. What do you write?',
          replies: [
            'A confident guess',
            'The number from another state',
            'A question mark and a note to check the statute',
            'Nothing, and skip the line',
          ],
          right: 2,
          why: 'An honest blank is better than a wrong number. Mark it, then check the statute before anyone relies on the page.',
        },
      },
      { pause: 'Questions on any of the four parts or the sources?' },
      {
        explain: {
          ask: 'Explain in your own words why you mark every fact in your playbook with a source or a question mark.',
          look: ['source', 'checked', 'guess', 'laws change', 'honest'],
          model: 'Each fact needs a source and a date, because laws change. If I cannot find it, a question mark is honest, and a guess could mislead a reader.',
        },
      },
    ],
    recap: [
      'Draft each part quickly, then improve it. Ten minutes a part is enough for a first pass.',
      'Use bracketed placeholders in templates, and check for leftover brackets before sending.',
      'Mark each fact with a source and the date you checked, and write a question mark where you are unsure.',
      'Recompute every number and read each letter as the resident would.',
    ],
    words: [
      { term: 'template', means: 'a reusable document with blanks to fill in for each case' },
      { term: 'placeholder', means: 'a bracketed blank, like [Name], to be replaced before use' },
      { term: 'worked example', means: 'a real case with numbers, shown step by step' },
      { term: 'draft', means: 'a first version that you expect to improve' },
    ],
    homework: {
      deed: 'Draft all four parts of your playbook, one to two pages each',
      how: '1. Draft Part 1: policy page with the seven federal classes and your state’s extras, plus the criteria sheet. 2. Draft Part 2: the four steps and a reply template with placeholders. 3. Draft Part 3: a checklist, a statement template and one worked example. 4. Draft Part 4: your state’s timeline with days and sources, and question marks where unsure. Save each as a page in one file.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'pm301-15',
    title: 'Project: test, check and improve your playbook',
    minutes: 13,
    goals: [
      'Test the playbook against realistic scenarios and fix what fails',
      'Check each fact against its official source',
      'Get honest feedback and write a clear “when to get a professional” box',
    ],
    steps: [
      {
        say: 'Your draft exists. Now we find out whether it works. The best test of a guide is a real situation. We run five and see where the playbook breaks.',
        board: {
          title: 'Test and improve',
          lines: [
            'Run it against scenarios',
            'Check facts against sources',
            'Ask a real reader',
            'Add a “call a professional” box',
          ],
        },
      },
      { say: 'Testing feels like criticizing your own work. Think of it as a friend you do not want to let down. A guide that fails a reader is worse than none.' },
      {
        say: 'Write five short scenarios, that cover your four parts. You will check whether your playbook answers each one. Copy the set.',
        board: {
          title: 'Five test scenarios',
          lines: [
            '1. An ad says “perfect for a young couple”',
            '2. A resident asks to pay on the 4th for a disability reason',
            '3. A move-out with worn carpet and a kicked-in door',
            '4. A resident is 8 days late on a 5-day notice',
            '5. An owner says, “Just change the locks”',
          ],
        },
      },
      { say: 'For each scenario, put a finger on the page that answers it. If you cannot find it in thirty seconds, a reader will not either. That is a gap.' },
      {
        check: {
          ask: 'Scenario 5 says, “Just change the locks.” What should your playbook say?',
          replies: [
            'Change them quickly',
            'Never use self-help; follow notice, filing, hearing, judgment and the sheriff',
            'Change them if the resident is away',
            'Wait a month, then change them',
          ],
          right: 1,
          why: 'Self-help is illegal in nearly every state. A good playbook says no clearly and shows the lawful path with the steps in order.',
        },
      },
      { say: 'Testing tip: use scenarios from this class’s own labs. You already know the right answers, so you will spot at once when your page gives a wrong one.' },
      { say: 'Next, check your facts. Open each source and compare it line by line with what you wrote. It is slow, and it makes the playbook trustworthy.' },
      { say: 'Mistakes hide in numbers and in words like “must,” “may” and “can.” “Must give 3 days” and “may give 3 days” are different laws. Read each one twice.' },
      {
        lab: {
          title: 'Run the scenarios',
          at: 0,
          intro: 'Come to the demonstration table. A student’s playbook is open here. Run each scenario against it with me and mark what holds and what does not.',
          steps: [
            {
              do: 'Run scenario 1: the ad',
              ask: 'The playbook says “avoid anything discriminatory” but gives no examples. Is that enough?',
              replies: [
                'Yes, it is accurate',
                'No: add the three-question test and two example rewrites',
                'No: delete the page',
              ],
              right: 1,
              why: 'A rule without examples is hard to use. Add the test and a sample rewrite so a reader can act on the page.',
            },
            {
              do: 'Run scenario 4: the late notice',
              ask: 'The timeline says “5 days” with no source or date. What is the fix?',
              replies: [
                'Leave it, it is probably right',
                'Find the statute, cite it, and write the date checked',
                'Change it to 3 days',
              ],
              right: 1,
              why: 'A number with no source cannot be trusted. Open the statute, cite it and date the check.',
            },
            {
              do: 'Run scenario 3: the move-out',
              see: 'The statement charges the full $900 carpet replacement. The playbook’s own proration formula would charge less for an old carpet. The test caught a mismatch between two pages. Fix the example to use the formula.',
            },
            {
              do: 'Run scenario 2: the request',
              ask: 'The reply template asks for “proof of your condition.” What do you change?',
              replies: [
                'Nothing',
                'Ask only for reliable information about the need if it is not obvious, never records',
                'Ask for a doctor’s signature',
              ],
              right: 1,
              why: 'You may confirm the need when it is not obvious, but never demand records or a diagnosis. Fix the wording.',
            },
          ],
          record: 'In your own words: which of your own pages do you expect to fail a scenario, and why?',
          after: 'Every gap you find now is one a reader never hits. That is what testing is for.',
        },
      },
      {
        say: 'Now get a real reader: someone who has rented or works in housing. Ask what was unclear, and do not argue. Copy the questions.',
        board: {
          title: 'Ask your reader',
          lines: [
            'Where did you get lost or bored?',
            'What word did you not understand?',
            'What would you want added?',
            'Is anything here wrong, as far as you know?',
          ],
        },
      },
      { say: 'Ask for opinions on clarity, not legal sign-off. A property manager or tenant group may be glad to read it, but they are not your lawyer.' },
      { say: 'Do not cut a hard question just because the page cannot answer it. Add a line that says “ask a professional,” and say who. That is honest and useful.' },
      { say: 'Fix what the reader found, then read the whole thing aloud once. Your tongue trips on sentences that are too long. Cut them in two.' },
      {
        check: {
          ask: 'Your reader says, “I got lost on page three.” What is the best response?',
          replies: [
            'Explain that they misread it',
            'Ask where exactly, and rewrite that part more simply',
            'Delete page three',
            'Add more legal terms',
          ],
          right: 1,
          why: 'A confused reader is information. Ask where, and rewrite in plainer words. Never defend the page.',
        },
      },
      {
        say: 'Last, the box every honest guide has: when to get a professional. It tells readers that your playbook is general, and it names who to call.',
        board: {
          title: 'When to get a professional',
          lines: [
            'This guide is education, not legal advice',
            'Call an attorney or legal aid for a real dispute',
            'Eviction papers, discrimination claims, injuries',
            'Local rules may add to the ones listed here',
            'Include a legal aid or bar referral page',
          ],
        },
      },
      {
        code: {
          title: 'Write the professional box',
          kind: 'write',
          prompt: 'Write the 3 to 5 sentence “When to get a professional” box for your playbook. Say it is not legal advice, name when to call an attorney or legal aid, and say rules can change.',
          starter: 'This guide tells you exactly what to do in any situation. Just follow it and you will win.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says it is not legal advice', uses: 'not legal advice|education|general information', flags: 'i' },
            { name: 'Names an attorney or legal aid', uses: 'attorney|lawyer|legal aid', flags: 'i' },
            { name: 'Says when to call', uses: 'eviction|notice|dispute|court|discrimination|served', flags: 'i' },
            { name: 'Says laws change or differ', uses: 'change|differ|vary|local', flags: 'i' },
            { name: 'Makes no guarantee', lacks: 'exactly what to do|you will win|guarantee|always win|any situation', flags: 'i' },
          ],
          hints: [
            'Start by saying this guide is general information, not legal advice.',
            'Say to call an attorney or legal aid for an eviction notice, a court paper or a dispute, and that rules can change.',
          ],
          solution: 'This playbook is general information, not legal advice. If you receive an eviction notice, court papers or face a dispute, call an attorney or your local legal aid office. Laws differ by city and change over time, so check the date on each source. Use this guide to ask better questions, not to replace a professional.',
          review: 'The professor looks for a clear, humble box: not legal advice, when to call an attorney or legal aid, and that laws vary and change, with no guarantees.',
          after: 'Honest and useful. A reader trusts a guide more when it says what it cannot do.',
        },
      },
      { pause: 'Questions on testing, source checking or the reader’s feedback?' },
      {
        note: {
          prompt: 'In your own words: list the four ways you will improve the playbook this week.',
          example: 'Run five scenarios, check each fact against its source, ask a reader, write the professional box.',
        },
      },
    ],
    recap: [
      'Test the playbook against five realistic scenarios and fix every gap you find in thirty seconds of looking.',
      'Check each fact against its source, line by line, with special care for numbers and words like “must” and “may.”',
      'Ask a real reader where they got lost, then rewrite in plainer words. Do not defend the page.',
      'Add a “when to get a professional” box: not legal advice, who to call, and that laws change.',
    ],
    words: [
      { term: 'scenario', means: 'a short, realistic situation used to test whether a guide works' },
      { term: 'gap', means: 'a case the guide does not answer, or answers badly' },
      { term: 'legal aid', means: 'a nonprofit that offers free or low-cost legal help to people who qualify' },
      { term: 'fact-check', means: 'comparing each claim line by line with its original source' },
    ],
    homework: {
      deed: 'Test your playbook with five scenarios and get one reader’s feedback',
      how: '1. Write five scenarios like the ones in class. 2. For each, note which page answers it, and fix any that you cannot answer in thirty seconds. 3. Compare every number in your timeline and deposit pages with its official source and write the date checked. 4. Ask one real person to read it and tell you where they got lost. Add the “when to get a professional” box. Save the changes.',
      link: 'https://www.lawhelp.org',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'pm301-16',
    title: 'Project: finish it, show it, and what to learn next',
    minutes: 12,
    goals: [
      'Assemble a clean, dated playbook with a cover, contents and sources',
      'Turn the project into résumé lines and an interview answer',
      'Choose your next steps in this field',
    ],
    steps: [
      {
        say: 'You have a tested playbook. Today you finish it, and you learn to show it. A project nobody sees does nothing for you, so we make it easy to share.',
        board: {
          title: 'Finish and show',
          lines: [
            'Assemble the document',
            'Résumé lines and portfolio',
            'The interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Assemble it as one document, saved as a PDF. A reader should find every part in under a minute. Copy the order.',
        board: {
          title: 'The finished playbook',
          lines: [
            'Cover: title, your name, state, date',
            'A line: education, not legal advice',
            'Contents, with the four parts',
            'The four parts, one to two pages each',
            'Sources, with the date checked',
          ],
        },
      },
      { say: 'Put the date on the cover and in the file name. “Renters-Rights-Playbook-Texas-2026.pdf” tells a reader how current it is before they open it.' },
      { say: 'Proofread it in three passes. First, facts against sources. Second, spelling and brackets. Third, read it aloud. Each pass catches different errors.' },
      {
        check: {
          ask: 'You find a leftover “[Name]” on page four of your PDF. What does that tell you?',
          replies: [
            'It is harmless',
            'You skipped the bracket search in your proofreading',
            'The template is wrong',
            'The PDF is corrupt',
          ],
          right: 1,
          why: 'A leftover placeholder is a classic miss. Search for “[” in the final file every time, before you send it to anyone.',
        },
      },
      { say: 'Where does it live? Keep one copy on your computer and one in the cloud. If you keep a portfolio, add it with a short description.' },
      { say: 'Share it kindly. Send it to a friend about to rent, or add it to your portfolio. If someone asks about a real dispute, point them to legal aid.' },
      { say: 'Do not put real people’s information in it. No names, addresses or case details of an actual landlord or tenant. Use invented examples only.' },
      {
        say: 'Now name it for an employer. A résumé line has an action verb, what you made, and a result or detail. Copy the pattern and the example.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what you made + a concrete detail',
            'Researched and wrote a 7-page tenant-rights playbook',
            'Built for [State]: fair housing, deposits, eviction timeline',
            'Cited the statute for each rule; tested on five cases',
          ],
        },
      },
      { say: 'Be exact and modest. “Wrote” and “researched” are true. “Expert in housing law” is not, and an interviewer will test it. Real details beat big claims.' },
      {
        lab: {
          title: 'The interview',
          at: 1,
          intro: 'Come to the leasing desk. Rosa will interview you for a leasing job. Answer as you would about your playbook, and we will compare answers.',
          steps: [
            {
              do: 'Hear the first question',
              ask: 'Rosa asks, “Tell me about a project you’re proud of.” Which answer is best?',
              replies: [
                '“I wrote a seven-page guide, tested it on five cases, cited the statute.”',
                '“I know all about housing law.”',
                '“I did a school project.”',
              ],
              right: 0,
              why: 'Specific, true and brief. It names what you made, how you checked it and what you learned.',
            },
            {
              do: 'Hear the second question',
              ask: 'Rosa asks, “A prospect asks who lives in the building. What do you say?”',
              replies: [
                '“Mostly families, you’ll fit in.”',
                '“I can’t describe who lives here. I can tell you about the home.”',
                '“I’m not sure.”',
              ],
              right: 1,
              why: 'This is lesson 5 in one sentence. It shows you know steering and can stay helpful.',
            },
            {
              do: 'Hear the third question',
              see: 'Rosa asks, “What do you do if you are unsure about a rule?” A strong answer: “I check the statute or ask my attorney or supervisor, and I do not guess.” Employers prize people who know what they do not know.',
            },
            {
              do: 'Hear the fourth question',
              ask: 'Rosa asks, “What would you improve in your project?”',
              replies: [
                '“Nothing, it is perfect.”',
                '“I’d add another state and have a property manager review the deposit page.”',
                '“I don’t know.”',
              ],
              right: 1,
              why: 'Naming a real next step shows you can improve your own work. Perfection is not believable.',
            },
          ],
          record: 'In your own words: write your thirty-second answer to “Tell me about a project you’re proud of.”',
          after: 'Short, specific and honest. Practice it out loud until it is easy.',
        },
      },
      {
        say: 'What to learn next? A few real roads. Many states require a license to manage property for others, so check yours. Copy the list.',
        board: {
          title: 'What to learn next',
          lines: [
            'Check your state’s license rules for property managers',
            'Fair housing training offered by your state or trade groups',
            'The NAA’s Certified Apartment Manager course',
            'PM 302: property budgets and owner reporting',
            'Entry jobs: leasing agent, assistant manager',
          ],
        },
      },
      { say: 'The best next step is practice. Work as a leasing agent or assistant, volunteer with a tenants’ group, or sit in on an open local housing hearing.' },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Expert in landlord-tenant law',
            'Wrote a 7-page Ohio tenant-rights playbook, cited and tested on five cases',
            'Helped with housing',
            'Good at rules',
          ],
          right: 1,
          why: 'It has a verb, a concrete product, a detail and a check. Vague or inflated lines raise doubts instead of answering them.',
        },
      },
      {
        code: {
          title: 'Your interview answer',
          kind: 'write',
          prompt: 'Write a 4 to 6 sentence answer to “Tell me about a project you’re proud of.” Say what you made, how you checked it, one thing you learned and one thing you would improve.',
          starter: 'I did a project about housing. It was good. I learned a lot about law and I am an expert now.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Names the playbook or guide', uses: 'playbook|guide', flags: 'i' },
            { name: 'Says how it was checked', uses: 'tested|checked|sources?|statute|reviewed|scenarios?', flags: 'i' },
            { name: 'Says what was learned', uses: 'learned|realized|found', flags: 'i' },
            { name: 'Names something to improve', uses: 'improve|next|would add|would change|another', flags: 'i' },
            { name: 'Makes no inflated claim', lacks: 'expert|know everything|know all|perfect', flags: 'i' },
          ],
          hints: [
            'Say what you made and for which state, then how you tested it and checked sources.',
            'Add one thing you learned, and one thing you would improve next time.',
          ],
          solution: 'I wrote a seven-page renter’s rights playbook for my state. I checked every rule against the statute and tested it on five realistic cases. I learned that small errors in wording, like “may” instead of “must,” change what the law means. Next I would add the local city rules and ask a property manager to review the deposit pages.',
          review: 'The professor looks for a short, specific, honest answer: what he made, how he checked it, what he learned and what he would improve, with no inflated claims.',
          after: 'That is a real answer from a real project. Keep the playbook and say it aloud until it is natural.',
        },
      },
      { say: 'You began with seven protected classes on a poster. Now you can run a fair, lawful office. Keep the playbook and update it when the laws change.' },
      { pause: 'Questions about finishing, showing or next steps?' },
      {
        explain: {
          ask: 'Explain in your own words how you would describe your playbook on a résumé, and why you avoid saying “expert.”',
          look: ['verb', 'specific', 'sources', 'true', 'detail'],
          model: 'I would use a verb and a concrete detail, like writing a seven-page playbook cited to the statute. I avoid “expert” because it is not provable and an interviewer will test it.',
        },
      },
    ],
    recap: [
      'Finish as one dated PDF: cover, not-legal-advice line, contents, four parts, and sources with dates.',
      'Proofread in three passes: facts, spelling and leftover brackets, and aloud. Use invented examples only.',
      'Write a résumé line with a verb, what you made and a concrete detail. Stay exact and modest.',
      'Next: check your state’s license rules, take fair housing training, practice on a real job, and keep learning.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of work you can show an employer' },
      { term: 'proofread', means: 'read a finished document closely to catch errors before sharing it' },
      { term: 'résumé line', means: 'a short bullet that names a verb, what you made and a concrete result' },
      { term: 'Certified Apartment Manager', means: 'a credential from the National Apartment Association for apartment managers' },
    ],
    homework: {
      deed: 'Finish your playbook as a PDF and write your résumé line and answer',
      how: '1. Assemble the playbook in order: cover with date, not-legal-advice line, contents, four parts, sources. 2. Proofread in three passes and search the file for “[”. 3. Save it as a PDF with the state and year in the file name. 4. Write one résumé line and your four-to-six sentence interview answer, and say the answer aloud twice. Show the PDF to one real person.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp',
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
  {
    ask: 'An ad reads, “Quiet building, ideal for a professional couple.” What is the best fix?',
    replies: [
      'Leave it: it is flattering',
      'Describe only the home: bedrooms, rent, features and the date available',
      'Add “no children” to be clear',
      'Say “no students” instead',
    ],
    right: 1,
    why: 'Words about who should live there signal a preference. An ad that describes the home alone is safe and just as useful.',
  },
  {
    ask: 'A resident whose disability payment arrives on the 3rd asks to pay rent on the 4th. What is the best handling?',
    replies: [
      'Deny it: the lease says the 1st',
      'Ask for her diagnosis first',
      'Charge a small fee for the exception',
      'Treat it as an accommodation, grant it if reasonable, and waive the late fee',
    ],
    right: 3,
    why: 'A cheap rule change linked to a disability is a classic reasonable accommodation. A fee or a demand for medical details would be the mistake.',
  },
  {
    ask: 'A resident hands over a certificate bought online for $79 to support her assistance animal. Her need is not obvious. What may you do?',
    replies: [
      'Ask for reliable information from a provider who knows her, rather than rejecting it outright',
      'Reject it and refuse the animal',
      'Demand her full medical records',
      'Charge a pet deposit until she proves it',
    ],
    right: 0,
    why: 'An online certificate alone is not enough, but you may ask for reliable information about the need. Records and pet fees are not allowed.',
  },
  {
    ask: 'A $2,000 deposit. Unpaid rent is $300, a kicked-in door is $150, and repainting after normal wear is $500. What is the refund?',
    replies: [
      '$1,050',
      '$1,500',
      '$1,550',
      '$1,200',
    ],
    right: 2,
    why: 'Normal wear is not chargeable. Deduct only 300 + 150 = 450, so the refund is 2,000 − 450 = $1,550.',
  },
  {
    ask: 'A damaged carpet costs $900 to replace. It was rated for 9 years and was 6 years old at move-out. What prorated charge is fair?',
    replies: [
      '$900',
      '$600',
      '$450',
      '$300',
    ],
    right: 3,
    why: 'Remaining life is 9 − 6 = 3 years, a third of the rating. One third of $900 is $300.',
  },
  {
    ask: 'Under a stated rule, day 1 is the day after service and weekends count. A 3-day notice is served on Monday. When does it end?',
    replies: [
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
    ],
    right: 2,
    why: 'Day 1 is Tuesday, day 2 Wednesday and day 3 Thursday. Never count the day of service.',
  },
  {
    ask: 'After you serve a pay-or-quit notice, the resident pays half the rent and a clerk deposits it. What is the main risk?',
    replies: [
      'The deposit is forfeited',
      'Accepting rent may waive the notice, so you may have to start over',
      'The resident wins automatically',
      'The rent doubles',
    ],
    right: 1,
    why: 'In many states, taking rent after a notice can waive it. Tell everyone who handles payments, and ask your attorney before accepting money in a case.',
  },
  {
    ask: 'A resident reports no hot water, then says she will withhold rent. What is the best first response?',
    replies: [
      'Serve a pay-or-quit tonight',
      'Ignore her until rent is due',
      'Log it, get a tech there fast with written notice of entry, and ask your attorney about the rent',
      'Shut off her water to match',
    ],
    right: 2,
    why: 'Hot water is a habitability issue. Fix it quickly, keep records, and avoid anything that looks like retaliation. Shutting off services is illegal self-help.',
  },
  {
    ask: 'An owner texts you, “Just change the locks on the resident two months behind.” What is the right answer?',
    replies: [
      'Do it when the resident is out',
      'Do it after a warning text',
      'Wait a week, then do it',
      'Refuse, explain that only a court can order a resident out, and offer the lawful path or a payment plan',
    ],
    right: 3,
    why: 'A lockout is illegal self-help in nearly every state and exposes the owner to damages. The lawful path is notice, filing, hearing, judgment and the sheriff.',
  },
  {
    ask: 'What should you do before sharing your finished playbook with anyone?',
    replies: [
      'Check facts against official sources, test it on scenarios, and add a “not legal advice” note',
      'Add as many legal terms as possible',
      'Promise readers they will win any dispute',
      'Copy a forum’s advice without checking it',
    ],
    right: 0,
    why: 'Checking facts, testing on cases and stating its limits make a guide trustworthy. Overpromising or copying unchecked advice undermines it.',
  },
];

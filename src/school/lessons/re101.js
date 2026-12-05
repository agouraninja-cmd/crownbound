// RE 101 — Real Estate Principles. Professor Marisol Quintanilla, the Closing
// Room, in the Land Office. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 're101-1',
    title: 'What you own: land, fixtures and the bundle of rights',
    minutes: 12,
    goals: [
      'Say what counts as real property and what counts as personal property',
      'Decide whether an item is a fixture that goes with the house',
      'Name the bundle of rights an owner holds, and the limits the government sets',
    ],
    steps: [
      {
        say: "Welcome to Real Estate Principles. I've sold homes for thirty years, and I still start every class with one question: what do you actually own?",
        board: {
          title: 'What You Own',
          lines: [
            'Real property and personal property',
            'Fixtures: when an item becomes part of the house',
            'The bundle of rights',
            'What the government can still do',
          ],
        },
      },
      { say: 'Real property is land, plus everything permanently attached to it, plus the rights that come with it.' },
      { say: 'A house, a well, a fence, a tree growing in the yard: all real property, all part of the land.' },
      { say: 'Land is more than the surface. It includes the air above, within reason, and the ground below.' },
      { say: 'Minerals and water below the ground, and air space above it, are rights that can be sold separately.' },
      {
        say: 'Anything that is not real property is personal property. It moves. Copy down the split.',
        board: {
          title: 'Two kinds of property',
          lines: [
            'Real property: land + attachments + rights of ownership',
            'Personal property: movable things (a couch, a car, a lamp)',
            'A deed passes real property',
            'A bill of sale passes personal property',
          ],
        },
      },
      { say: 'The tricky part is the line between them. A thing that starts out movable can become part of the land. We call it a fixture.' },
      {
        say: 'Courts ask four questions to decide if something is a fixture. Copy them down.',
        board: {
          title: 'Is it a fixture?',
          lines: [
            '1. Attachment: how firmly is it fixed to the building?',
            '2. Adaptation: was it made or fitted for this property?',
            '3. Agreement: what does the contract say?',
            '4. Intention: did the owner mean it to stay?',
            'The contract is the best answer. Write exclusions in it.',
          ],
        },
      },
      {
        check: {
          ask: 'A built-in dishwasher is plumbed and wired into the kitchen cabinets. The contract does not mention it. Does it go with the house?',
          replies: [
            'No. Appliances are always personal property.',
            'Yes. It is built in and attached, so it is normally a fixture.',
            'Only if the buyer pays extra for it.',
          ],
          right: 1,
          why: 'It is fastened and fitted to the kitchen, so it is normally a fixture. A freestanding appliance that just plugs in is not. List appliances in the contract either way.',
        },
      },
      {
        lab: {
          title: 'Fixture or not?',
          at: 0,
          intro: 'Come over to the demonstration table. I have set out five items from five different houses. Decide, one at a time, what each one is.',
          steps: [
            {
              do: 'Examine the ceiling fan',
              see: 'It is wired into the ceiling box. Taking it down needs tools and leaves a hole in the drywall. It is firmly attached and was chosen for this room.',
            },
            {
              do: 'Examine the freestanding refrigerator',
              ask: 'The contract is silent. Does the refrigerator convey with the house?',
              replies: ['Yes, it is in the kitchen', 'Yes, it is a fixture', 'No, not unless it is listed'],
              right: 2,
              why: 'It is not attached or built in, so it is personal property. If the buyer expects it, the contract has to say so.',
            },
            {
              do: 'Examine the wall-mounted television',
              ask: 'The bracket is screwed into the studs. The TV hangs on it. What is the usual answer?',
              replies: ['The bracket is a fixture; the TV is personal property', 'Both are fixtures', 'Neither is a fixture'],
              right: 0,
              why: 'The bracket is attached to the building. The television is just hanging on it. Many sellers take the TV and leave the bracket, and the contract should say so.',
            },
            {
              do: "Look at a tenant's bolted-down bakery oven",
              see: 'A tenant bolted it to the floor for her business. It is attached, but it is a trade fixture: she installed it for her trade, and she may take it out before her lease ends if she repairs the damage.',
            },
            {
              do: 'Consider the chandelier the seller loves',
              ask: 'The seller wants to take the dining room chandelier. What should happen?',
              replies: ['Exclude it in writing and hang a replacement', 'Take it quietly on moving day', 'Nothing. It is personal property'],
              right: 0,
              why: 'A hardwired chandelier is normally a fixture and goes to the buyer. If the seller wants it, the listing and the contract must exclude it.',
            },
          ],
          record: 'In your own words: how do you decide whether an item is a fixture?',
          after: 'More closings are held up over a chandelier than you would believe. Write it down, every time.',
        },
      },
      {
        say: 'Now, what an owner actually has. Picture a bundle of sticks. Each stick is one right. You will see it in the frame by the door.',
        board: {
          title: 'The bundle of rights',
          lines: [
            'Possession: to hold and occupy it',
            'Control: to use it in lawful ways',
            'Enjoyment: to use it quietly, without interference',
            'Exclusion: to keep others off',
            'Disposition: to sell it, give it away, or leave it in a will',
          ],
        },
      },
      { say: 'An owner can hand over one stick and keep the rest. A lease gives a tenant possession for a time. An easement gives a neighbor the right to cross.' },
      { say: 'The biggest bundle is called fee simple, ownership with no time limit that can be sold or inherited. A lease is a smaller bundle: a leasehold.' },
      {
        check: {
          ask: 'An owner lets a neighbor drive across the back of her lot to reach his barn. Which is true?',
          replies: [
            'She no longer owns the back of the lot.',
            'She gave away the land.',
            'She gave up one stick, a right to cross, and kept the rest.',
            'She can no longer sell the lot.',
          ],
          right: 2,
          why: 'An easement is one stick handed over. She still owns the land and can sell it. The new owner takes it subject to the easement.',
        },
      },
      {
        say: 'Ownership is never absolute. The government keeps four powers. Remember them as PETE.',
        board: {
          title: 'Four government powers',
          lines: [
            'Police power: zoning, building and safety codes',
            'Eminent domain: take land for public use, pay fair value',
            'Taxation: property taxes, with a lien if unpaid',
            'Escheat: land goes to the state if there are no heirs',
          ],
        },
      },
      {
        check: {
          ask: 'A city needs a strip of your lot to widen a road. It offers you a fair price. Which power is that?',
          replies: ['Escheat', 'Eminent domain', 'Taxation', 'Police power'],
          right: 1,
          why: 'Eminent domain lets government take private land for a public use, and the Constitution requires just compensation. Police power regulates how you use land; it does not buy it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the bundle of rights, and name two limits on it.',
          example: 'An owner holds a bundle of rights: possess, control, enjoy, exclude, dispose. They can be handed over one at a time. Zoning and eminent domain limit them.',
        },
      },
      { pause: 'Any questions so far? Fixtures and easements are the two ideas people mix up most. Ask now.' },
      { say: 'Next time: how a piece of land is described on paper, and where the deed is kept so the whole world can find it.' },
    ],
    recap: [
      'Real property is land, what is permanently attached to it, and the rights of ownership. Everything movable is personal property.',
      'A fixture is attached, fitted to the property, and meant to stay. The contract should say which items are included.',
      'An owner holds a bundle of rights and can hand over one stick, as with a lease or an easement, and keep the rest.',
      'The government can regulate, tax, take for public use with pay, and take land with no heirs: PETE.',
    ],
    words: [
      { term: 'real property', means: 'land, what is permanently attached to it, and the rights of ownership' },
      { term: 'personal property', means: 'movable things that are not part of the land' },
      { term: 'fixture', means: 'an item attached to real property so that it becomes part of it' },
      { term: 'bundle of rights', means: "an owner's rights: possession, control, enjoyment, exclusion, disposition" },
      { term: 'fee simple', means: 'the fullest ownership: no time limit, and free to sell or leave to heirs' },
      { term: 'easement', means: "one person's right to use part of another's land for a stated purpose" },
      { term: 'eminent domain', means: "the government's power to take private land for public use, paying fair value" },
    ],
    homework: {
      deed: 'List 10 items in your home as fixture or personal property',
      how: "Walk through your home or apartment with paper. List ten items, such as a ceiling light, a curtain rod, a mounted TV, a stove, a bookshelf. Mark each fixture or personal property and give the reason in a few words. Then ask yourself which of them you'd want written into a sale contract.",
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 're101-2',
    title: 'Describing and recording land: lots, deeds, the county',
    minutes: 13,
    goals: [
      'Recognize the three ways land is legally described',
      'Read a rectangular-survey description and find its acreage',
      'Say what a deed must contain and what recording it does',
    ],
    steps: [
      {
        say: 'Last time we said what you own. Today: how you point at it on paper. A deed has to identify one piece of earth, and only that piece.',
        board: {
          title: 'Describing and Recording Land',
          lines: [
            'Why an address is not enough',
            'Three ways to describe land',
            'What a deed must have',
            'Recording at the county',
          ],
        },
      },
      { say: 'Your street address will not do. Streets get renamed and renumbered. A legal description is a stable, exact description that a surveyor could find.' },
      {
        say: 'There are three standard methods. Most states use more than one, depending on where and when the land was divided.',
        board: {
          title: 'Three methods',
          lines: [
            'Lot and block: a plat map of a subdivision',
            'Metes and bounds: walk the boundary, distance by distance',
            'Rectangular survey: a grid of townships and sections',
            'Lot and block is the one you will see most in towns',
          ],
        },
      },
      { say: 'Lot and block is the easy one. A developer records a map, a plat. Each parcel is a lot: "Lot 14, Block 3, Maple Run, Plat Book 12, page 40."' },
      {
        say: 'Metes and bounds starts at a marked point, walks the edges by direction and distance, and ends where it began.',
        board: {
          title: 'Metes and bounds',
          lines: [
            'Beginning at an iron pin (the point of beginning);',
            'thence N 88° E, 150.00 feet;',
            'thence S 2° E, 100.00 feet;',
            'thence S 88° W, 150.00 feet;',
            'thence N 2° W, 100.00 feet to the point of beginning.',
          ],
        },
      },
      { say: 'Metes are the distances. Bounds are the boundaries. A boundary that does not return to the point of beginning is a description with an error in it.' },
      {
        check: {
          ask: 'A deed describes land starting at an old oak tree and ends "to the place of beginning." Which method is it?',
          replies: ['Lot and block', 'Rectangular survey', 'Street address', 'Metes and bounds'],
          right: 3,
          why: 'Walking a boundary from a starting point and returning to it is metes and bounds. Old, odd-shaped parcels, especially in the original states, often use it.',
        },
      },
      {
        say: 'The rectangular survey sliced much of the Midwest and West into a grid. Look at the township grid on the wall as I explain.',
        board: {
          title: 'The township grid',
          lines: [
            '1 township = 6 miles square = 36 sections',
            '1 section = 1 square mile = 640 acres',
            '1 acre = 43,560 square feet',
            'Sections are numbered 1 to 36, snaking back and forth',
            'A quarter section = 160 acres; a "forty" = 40 acres',
          ],
        },
      },
      {
        say: 'You read a rectangular description from the END backward, because each phrase cuts the one after it.',
        board: {
          title: 'Reading the fractions',
          lines: [
            'The N 1/2 of the SE 1/4 of Section 9',
            'Section 9 = 640 acres',
            'SE 1/4 = 160 acres',
            'N 1/2 of that = 80 acres',
          ],
        },
      },
      {
        solve: {
          title: 'How many acres?',
          prompt: 'A deed describes "the E 1/2 of the NE 1/4 of the SW 1/4 of Section 22." How many acres is that? Work from the end of the description backward.',
          answer: 20,
          unit: 'acres',
          hints: [
            'A section is 640 acres. The SW 1/4 of it is 160 acres.',
            'The NE 1/4 of those 160 acres is 40 acres. Then take the east half.',
          ],
          solution: 'Section = 640 acres. SW 1/4 = 640 ÷ 4 = 160. NE 1/4 of that = 160 ÷ 4 = 40. E 1/2 of that = 40 ÷ 2 = 20 acres.',
          after: 'Twenty acres. Once you read from the end, it is only division.',
        },
      },
      { pause: 'Any questions on the three methods? Which one a property uses depends on its history, not on what you like best.' },
      {
        say: 'Now the paper that moves ownership: the deed. Come to the closing table. Gloria has one ready for us to take apart.',
      },
      {
        lab: {
          title: 'Reading a deed',
          at: 1,
          intro: 'Gloria has a warranty deed on the table. We will read it the way a title examiner does, part by part.',
          steps: [
            {
              do: 'Read the opening',
              see: 'WARRANTY DEED. Grantor: Harold Pruitt, a single man. Grantee: Nia and Marcus Cole. "For ten dollars and other good and valuable consideration, grantor conveys to grantee…"',
            },
            {
              do: 'Find the legal description',
              ask: 'It reads "Lot 14, Block 3, Maple Run Subdivision, Plat Book 12, page 40." Which method is it?',
              replies: ['Lot and block', 'Metes and bounds', 'Rectangular survey'],
              right: 0,
              why: 'A numbered lot on a recorded plat is lot and block. The plat book and page tell you where the official map is filed.',
            },
            {
              do: 'Check the signature block',
              see: 'Harold Pruitt has signed. Below his name a notary has stamped: "acknowledged before me." The grantee did not need to sign.',
            },
            {
              do: 'Ask why the notary is there',
              ask: 'Why does the deed carry a notary acknowledgment?',
              replies: [
                'It pays the transfer tax',
                'A deed is never valid without one',
                'Most counties will not record a deed without one',
              ],
              right: 2,
              why: 'The acknowledgment proves the grantor really signed, so the county will accept the deed for recording. Whether an unrecorded deed is still valid between the parties depends on state law.',
            },
            {
              do: 'Take it to the county recorder',
              see: "The recorder's clerk stamps the date and time, a book and page or document number, and files the deed under both names, grantor and grantee. Now anyone can find it.",
            },
            {
              do: 'Think about not recording',
              ask: 'Why do the Coles record right away?',
              replies: [
                'Recording is what makes Harold sign',
                'Public record protects them against a later buyer or lender',
                'Recording lowers their taxes',
              ],
              right: 1,
              why: 'Recording gives the world constructive notice. A later buyer cannot claim not to know. How the law ranks competing buyers varies by state, but recording promptly is always safest.',
            },
          ],
          record: 'In your own words: name three things you would look for on a deed.',
          after: 'That is what a title examiner does all day: read the chain of deeds, link by link.',
        },
      },
      {
        say: 'Here is what a valid deed needs. Learn it, because it is on every licensing exam.',
        board: {
          title: 'A valid deed',
          lines: [
            'In writing, signed by the grantor (the seller)',
            'A grantor with legal capacity; a named grantee',
            'Words of conveyance: "grants," "conveys"',
            'A legal description of the land',
            'Delivered by the grantor and accepted by the grantee',
          ],
        },
      },
      {
        say: 'The county recorder keeps deeds and mortgages. The tax assessor is another office: it values property for tax. Each parcel also has a parcel number.',
      },
      { say: 'A title company reads the chain of title: every deed from the first owner to today. A gap or doubtful link is called a cloud on the title.' },
      {
        check: {
          ask: 'Where do you go to see who is listed as owner and what deeds are recorded against a parcel?',
          replies: ['The county recorder', 'The post office', 'The tax collector', 'The city building inspector'],
          right: 0,
          why: 'The recorder keeps the official deeds and mortgages. The assessor shows the value and the tax. Many counties now put both online.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do we record a deed at the county, and what does it let others know?',
          example: 'Recording puts the deed in the public record so anyone can find out who owns the land. A later buyer is treated as knowing about it, so I am protected.',
        },
      },
    ],
    recap: [
      'A legal description identifies one parcel exactly: lot and block, metes and bounds, or the rectangular survey.',
      'Read a rectangular description from the end backward. A section is 640 acres; a quarter section is 160.',
      'A valid deed is written and signed by the grantor, names a grantee, describes the land, and is delivered and accepted.',
      'Recording at the county gives the world notice of the deed. Record promptly.',
    ],
    words: [
      { term: 'legal description', means: 'the exact written description of a parcel that a surveyor could find' },
      { term: 'plat', means: 'a recorded map dividing land into numbered lots and blocks' },
      { term: 'metes and bounds', means: 'a description that walks the boundary by direction and distance' },
      { term: 'section', means: 'one square mile, 640 acres, in the rectangular survey' },
      { term: 'grantor', means: 'the person who gives up the property in a deed (the seller)' },
      { term: 'grantee', means: 'the person who receives the property in a deed (the buyer)' },
      { term: 'recording', means: 'filing a deed at the county so it becomes public record' },
      { term: 'chain of title', means: 'the ordered series of deeds from the first owner to today' },
    ],
    homework: {
      deed: 'Find a real parcel record on a county website',
      how: "Search the internet for your county's assessor or recorder property search (try your own address or a family member's). Find the parcel number, the owner, and the legal description or lot and block. Write down which method it uses and the acreage or lot size. If there's a recorded deed, note its date.",
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 're101-3',
    title: 'Who does what: agents, brokers, lenders, escrow, title',
    minutes: 12,
    goals: [
      'Tell a salesperson from a broker, and a listing agent from a buyer\'s agent',
      'Say what a lender, appraiser, escrow officer and title company each do',
      'Work out how a commission is split',
    ],
    steps: [
      {
        say: 'A sale looks like two people and a house. Behind it are six or seven professionals, each with one job. Know the jobs and you know who to call.',
        board: {
          title: 'Who Does What',
          lines: [
            'Agents and brokers',
            'The lender and the appraiser',
            'Escrow and title',
            'How the commission is paid',
          ],
        },
      },
      {
        say: 'Start with the license. A salesperson or agent is licensed by the state, but must work under a broker.',
        board: {
          title: 'Agent and broker',
          lines: [
            'Salesperson/agent: licensed, works under a broker',
            'Broker: licensed to run a brokerage and supervise agents',
            'The broker is responsible for the work of supervised agents',
            'The brokerage (not the agent) is paid the commission',
            'Names and rules vary by state',
          ],
        },
      },
      { say: 'The listing agent represents the seller and markets the house. A buyer\'s agent represents the buyer.' },
      { say: 'In the U.S., rules changed in 2024: buyers now generally sign a written agreement with their agent before touring, and pay is negotiated.' },
      {
        check: {
          ask: 'A newly licensed salesperson opens his own office and starts taking listings on his own. What is wrong?',
          replies: [
            'He must work for a title company',
            'Nothing, an agent license is enough',
            'He needs a mortgage license',
            'A salesperson must work under a licensed broker',
          ],
          right: 3,
          why: 'In most states a salesperson cannot run a brokerage. He needs a broker license, which usually takes more experience and another exam.',
        },
      },
      {
        say: 'Next the lender, whose money pays most of the price. Most buyers borrow. The person who works with the buyer is the loan officer.',
        board: {
          title: 'The lender',
          lines: [
            'Loan officer: takes the application and guides the buyer',
            'Processor: gathers documents',
            'Underwriter: decides if the loan is approved',
            'Funding: the loan money is sent at closing',
            'A mortgage broker shops several lenders for the buyer',
          ],
        },
      },
      { say: 'Pre-qualification is a quick estimate from what the buyer says. Pre-approval means the lender has seen the paperwork.' },
      { say: 'Sellers trust pre-approvals. Dev will tell you that is why his offer was taken seriously.' },
      { say: 'The lender orders an appraisal from an independent, licensed appraiser to confirm the house is worth the loan.' },
      { say: 'The buyer usually pays for it, but the appraiser works for the lender.' },
      { say: 'The buyer separately hires a home inspector. An inspection is about condition. An appraisal is about value.' },
      {
        say: 'Now the two names that confuse everyone: escrow and title. Walk with me to the closing table and let Gloria show you.',
      },
      {
        lab: {
          title: 'Following the money and the paper',
          at: 1,
          intro: 'Gloria runs escrow here. Watch what happens to the buyer\'s money and to the paper over the weeks of a sale.',
          steps: [
            {
              do: 'Watch the earnest money arrive',
              see: "Dev's $5,000 earnest money check goes into Gloria's trust account. Not to the seller. Not into an agent's pocket. It stays there until closing.",
            },
            {
              do: 'Ask Gloria who tells her to release it',
              ask: 'Who decides when the earnest money is released?',
              replies: [
                'The listing agent alone',
                'The contract and both parties\' written instructions',
                'Whoever asks first',
              ],
              right: 1,
              why: 'Escrow is neutral. Gloria follows the contract and the written instructions of both sides. If they disagree, she holds the money until they resolve it.',
            },
            {
              do: 'Open the title report',
              see: 'The title company searched the public record. It lists the owner of record, an old mortgage that must be paid off at closing, and a utility easement across the back of the lot.',
            },
            {
              do: 'Read the lender\'s approval',
              ask: 'The underwriter writes "clear to close." What does that mean?',
              replies: [
                'The buyer has signed everything',
                'The house has no defects',
                'All the lender\'s conditions are met and it will fund the loan',
              ],
              right: 2,
              why: 'Clear to close means the lender has finished its checks and is ready to send the money. It says nothing about the house being perfect.',
            },
            {
              do: 'Watch closing day',
              see: "Gloria pays off the seller's old mortgage, the agents' commissions and the fees, sends the seller the rest, pays the county to record the new deed, and tells the agents it is done.",
            },
          ],
          record: 'In your own words: what is escrow, and why does it have to be neutral?',
          after: 'Neutral is the whole job. Gloria works for the deal, not for either side.',
        },
      },
      {
        say: 'Title has two jobs: a search of the public record for liens and claims, and insurance against what the search missed. RE 202 goes deeper.',
        board: {
          title: 'Escrow vs. title',
          lines: [
            'Escrow: neutral holder of money and documents until closing',
            'Title company: searches the record, insures the title',
            'Often one company does both',
            'In some states a lawyer, not an escrow company, closes',
          ],
        },
      },
      {
        say: 'Last, the commission. In the usual setup it comes out of the sale proceeds at closing, to the brokerages, and each brokerage splits with its agent.',
        board: {
          title: 'How a commission flows',
          lines: [
            'Sale price × commission % = total commission',
            'Split between the listing and buyer brokerages',
            'Each brokerage splits with its agent (e.g. 70/30)',
            'Everything is negotiable. Nothing is set by law.',
          ],
        },
      },
      {
        solve: {
          title: "The listing agent's share",
          prompt: 'A home sells for $400,000. The total commission is 5%, split equally between the listing brokerage and the buyer\'s brokerage. The listing agent keeps 70% of her brokerage\'s half. What does she earn?',
          answer: 7000,
          unit: 'dollars',
          hints: [
            'Total commission: 5% of $400,000 is $20,000. Half of that goes to each brokerage.',
            'The listing brokerage gets $10,000. The agent keeps 70% of that.',
          ],
          solution: '5% × $400,000 = $20,000. Half = $10,000 to the listing brokerage. 70% × $10,000 = $7,000 to the listing agent. The brokerage keeps $3,000.',
          after: 'Seven thousand. From that she pays her own costs, and she was not paid until closing.',
        },
      },
      {
        check: {
          ask: 'A salesperson wants to keep a buyer\'s $2,000 earnest money in her desk drawer until closing. What is wrong?',
          replies: [
            'It must go into a trust or escrow account under state rules',
            'Nothing, as long as she locks the drawer',
            'It must be given to the seller right away',
            'It should be spent on marketing',
          ],
          right: 0,
          why: "Other people's money must be kept in a trust or escrow account, never mixed with personal funds. Mishandling it is one of the fastest ways to lose a license.",
        },
      },
      { pause: 'Any questions? If any of those roles are still muddy, ask. Dev still gets them mixed up, and he just closed on a house.' },
      {
        note: {
          prompt: 'In your own words: who is the neutral party in a sale, and who does each other professional work for?',
          example: 'Escrow is neutral. The listing agent works for the seller, the buyer\'s agent for the buyer, the underwriter for the lender, the appraiser for the lender.',
        },
      },
    ],
    recap: [
      'A salesperson works under a broker. The brokerage is paid the commission and splits it with the agent.',
      'The lender decides and funds the loan; the appraiser checks value for the lender; the inspector checks condition for the buyer.',
      'Escrow is the neutral holder of money and papers. Title searches the record and insures against what it misses.',
      'Commission is negotiable. Total, then the split between brokerages, then each brokerage and its agent.',
    ],
    words: [
      { term: 'broker', means: 'a person licensed to run a brokerage and supervise agents' },
      { term: 'listing agent', means: "the agent who represents the seller and markets the home" },
      { term: 'underwriter', means: "the lender's decision-maker who approves or denies the loan" },
      { term: 'pre-approval', means: "a lender's written approval after reviewing a buyer's documents" },
      { term: 'appraisal', means: "an independent opinion of a home's value, ordered by the lender" },
      { term: 'escrow', means: 'a neutral third party holding money and documents until conditions are met' },
      { term: 'title company', means: 'the company that searches the record and sells title insurance' },
      { term: 'earnest money', means: "the buyer's good-faith deposit, held in escrow" },
    ],
    homework: {
      deed: 'Interview someone who bought a home about who was involved',
      how: "Ask a friend or relative who bought a home recently to name everyone involved: agent, lender, appraiser, inspector, title or escrow. For each, ask what they did and when the person first heard from them. Write a one-line job description for each. Note which one the person understood least.",
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 're101-4',
    title: 'A sale from listing to closing, step by step',
    minutes: 13,
    goals: [
      'Read a listing sheet and calculate a price per square foot',
      'Put the steps of a sale in order, from listing to recording',
      'Prorate property taxes at closing',
    ],
    steps: [
      {
        say: 'Time to put it all together. We will follow one house from the day it is listed to the day the keys change hands.',
        board: {
          title: 'A Sale, Start to Finish',
          lines: [
            'Reading a listing',
            'Offer, acceptance, contract',
            'The weeks between: inspection, appraisal, loan, title',
            'Closing, recording, keys',
          ],
        },
      },
      { say: 'First the listing. The seller signs a listing agreement with a broker. It sets the price, its length and the commission.' },
      { say: 'Then the home goes on the MLS, the multiple listing service: a shared database of local homes for sale.' },
      { say: 'Buyers see MLS listings on the websites they browse. Come to the wall of listings.' },
      {
        lab: {
          title: 'Reading a listing sheet',
          at: 2,
          intro: 'Dev is studying these sheets for his own search. Read one with him and see what the numbers say.',
          steps: [
            {
              do: 'Read the header of 1418 Alder Lane',
              see: 'Active. $425,000. 3 bedrooms, 2 baths, 1,700 square feet. Lot 0.18 acre. Built 1996. Days on market: 41.',
            },
            {
              do: 'Work out the price per square foot',
              ask: 'What is the price per square foot of 1418 Alder Lane?',
              replies: ['$250', '$25', '$400'],
              right: 0,
              why: '$425,000 divided by 1,700 square feet is $250. Compare it with what nearby homes sold for per square foot, not with their asking prices.',
            },
            {
              do: 'Look at the days on market',
              ask: 'Nearby homes usually sell in about 20 days. What might 41 days suggest?',
              replies: [
                'The roof must be bad',
                'The house has been sold',
                'It may be priced above the market, so there may be room to negotiate',
              ],
              right: 2,
              why: 'A long time on the market is a clue, not proof. It might be price, condition, photos or timing. Ask the agent.',
            },
            {
              do: 'Read the fine print',
              see: 'Taxes $5,100 a year. HOA $85 a month. Remarks: "Sold as is. Buyer to verify square footage and schools."',
            },
            {
              do: 'Check a different sheet',
              ask: 'Another sheet says "Contingent." What does that mean?',
              replies: [
                'The house is off the market forever',
                'There is an accepted offer, but conditions still have to be met',
                'Only cash buyers may offer',
              ],
              right: 1,
              why: 'Contingent usually means a contract is signed but conditions like inspection or financing remain. The exact words, like pending, vary by MLS.',
            },
          ],
          record: 'In your own words: what three things would you check on any listing sheet before visiting?',
          after: 'Listings are advertising. The sheet tells you where to look, not what is true. Verify everything.',
        },
      },
      {
        say: 'Now the steps. Copy this list. It is the backbone of the whole class.',
        board: {
          title: 'The steps of a sale',
          lines: [
            '1. Listing agreement; the home goes on the MLS',
            '2. Showings; the buyer makes an offer',
            '3. Acceptance: now there is a contract',
            '4. Earnest money goes to escrow',
            '5. The contingency period (inspection, loan, appraisal, title)',
          ],
        },
      },
      {
        say: 'The rest of it, after the contingencies are cleared.',
        board: {
          title: 'The steps, continued',
          lines: [
            '6. Lender gives "clear to close"',
            '7. Final walk-through, a day or so before closing',
            '8. Closing: documents signed, funds sent',
            '9. The deed and the mortgage are recorded',
            '10. Keys: the buyer takes possession',
          ],
        },
      },
      { say: 'A written offer, once the seller accepts and tells the buyer, is a binding contract. It must be in writing. RE 202 covers that.' },
      { say: 'Contingencies are the buyer\'s ways out. A major flaw or a low appraisal lets the buyer renegotiate or cancel by the deadline.' },
      {
        check: {
          ask: 'The appraisal comes in $15,000 below the price. The contract has an appraisal contingency. What can the buyer do?',
          replies: [
            'Force the lender to approve the loan',
            'Nothing, the price is fixed',
            'Skip closing and lose the deposit',
            'Renegotiate, pay the gap, or cancel and keep the deposit, by the deadline',
          ],
          right: 3,
          why: 'A contingency gives the buyer options, but they expire. Past the deadline the buyer may lose the deposit by walking away.',
        },
      },
      {
        check: {
          ask: 'During the walk-through the buyer finds the seller never fixed the broken step he promised to repair. What should he do?',
          replies: [
            'Raise it before signing, so it is fixed or credited at closing',
            'Say nothing and sue later',
            'Sign, then call the seller next week',
            'Cancel without telling anyone',
          ],
          right: 0,
          why: 'The walk-through is the last chance to get a promised repair done or credited. After closing, the buyer has far less leverage.',
        },
      },
      { say: 'The walk-through is short and important. The buyer checks that the home is in the agreed condition and that anything promised to be fixed was fixed.' },
      { say: 'In the U.S., on most home loans, the buyer must get the Closing Disclosure three business days before signing. RE 201 reads it line by line.' },
      { say: 'At closing the money is divided up, and that includes some costs the two sides share by the day, like property tax. That is called proration.' },
      {
        solve: {
          title: 'Prorating the property tax',
          prompt: 'Annual property tax is $3,650. The buyer will pay the whole year\'s bill later. The seller owned the house for the first 120 days of the year, and a year is 365 days. How much does the seller credit the buyer at closing?',
          answer: 1200,
          unit: 'dollars',
          hints: [
            'Find the tax per day: $3,650 divided by 365 days is $10 a day.',
            'The seller owes for 120 days. Multiply the daily rate by 120.',
          ],
          solution: '$3,650 ÷ 365 = $10 per day. The seller owned the house 120 days, so owes 120 × $10 = $1,200, credited to the buyer, who will pay the full bill. (Some contracts use a 360-day year; check the contract.)',
          after: 'Twelve hundred. That small credit shows up on every closing statement in the country.',
        },
      },
      {
        say: 'Finally closing: papers signed, loan funded, everyone paid by escrow, deed and mortgage recorded at the county. Then keys.',
        board: {
          title: 'On closing day',
          lines: [
            'Buyer signs the note, mortgage and closing papers',
            'Seller signs the deed',
            'Lender funds; escrow pays off the old loan and the fees',
            'Deed and mortgage are recorded',
            'Possession as the contract says',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what happens between an accepted offer and getting the keys.',
          look: ['contingency', 'inspection', 'appraisal', 'closing', 'record'],
          model: 'After the seller accepts, there is a contract. The buyer pays earnest money into escrow. During the contingency period the buyer inspects, the lender appraises and approves the loan, and title is searched. If it all clears, there is a walk-through, then closing: papers signed, money paid, deed recorded, keys handed over.',
        },
      },
      { pause: 'That was the whole journey. Questions about any step? This list is the map for every class that follows.' },
    ],
    recap: [
      'A listing sheet gives price, size, days on market and fees. Price per square foot is price divided by square feet.',
      'An accepted written offer is a contract. Contingencies let the buyer back out or renegotiate, but only before their deadlines.',
      'Between contract and closing: earnest money, inspection, appraisal, loan approval, title search, walk-through.',
      'At closing, papers are signed, money moves through escrow, the deed is recorded, and taxes are prorated.',
    ],
    words: [
      { term: 'MLS', means: 'the multiple listing service, the local shared database of homes for sale' },
      { term: 'contingency', means: 'a condition in a contract that must be met or the buyer may cancel' },
      { term: 'walk-through', means: "the buyer's final look at the home just before closing" },
      { term: 'closing', means: 'the meeting or process where documents are signed and ownership passes' },
      { term: 'proration', means: 'splitting a cost between buyer and seller by the days each owns the home' },
      { term: 'Closing Disclosure', means: "the lender's final statement of loan terms and costs, due 3 business days before closing" },
    ],
    homework: {
      deed: 'Pick one listing and write its price per square foot and 3 questions',
      how: "Open a real estate website and pick a home for sale in your area. Write down the price, the square feet, and the days on market, and work out the price per square foot. Then find the price per square foot of two nearby homes that sold. Write three questions you would ask the agent. If you like, look up the same listing's history.",
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 're101-5',
    title: 'Practice: fixtures, rights and the fine print',
    minutes: 12,
    goals: [
      'Sort a home inventory into included, excluded and unclear items',
      'Tell an easement from a license and say who it binds',
      'Run a lot-coverage limit from zoning and check a plan against it',
    ],
    steps: [
      {
        say: 'Welcome to Practice. Unit one gave you the ideas. This unit is reps. Today you will use fixtures, rights and zoning on messy, real cases.',
        board: {
          title: 'Practice Day: Rights and Fixtures',
          lines: [
            'Sort an inventory: in, out, unclear',
            'Easement or license?',
            'Zoning numbers: lot coverage',
            'Check your own work',
          ],
        },
      },
      { say: 'Start with the worked case. A seller leaves a bathroom mirror glued to the wall and a second mirror hanging on a nail. Which one goes with the house?' },
      {
        say: 'Run the four questions from lesson one. The glued mirror is attached and fitted. The hanging one is not. Copy the pattern.',
        board: {
          title: 'Worked case: two mirrors',
          lines: [
            'Glued to the wall, cut to the space: fixture, stays',
            'Hung on a nail: personal property, goes',
            'Unclear? Do not guess. Name it in the contract.',
            'Both mirrors: write "included" or "excluded".',
          ],
        },
      },
      { say: 'The mistake is assuming. The buyer assumes the light fixture stays. The seller assumes it leaves. Nobody asked, and closing day gets tense.' },
      {
        check: {
          ask: 'A curtain rod is screwed into the window frame. Curtains hang from it. Without a contract mention, what is the usual result?',
          replies: [
            'Both rod and curtains stay',
            'Neither stays',
            'The rod stays as a fixture; the curtains are personal property',
            'The curtains stay; the rod goes',
          ],
          right: 2,
          why: 'The rod is screwed to the building, so it is a fixture. The curtains just hang on it and are personal property. If you want them, list them.',
        },
      },
      { say: 'Fixtures cause more fights than price does. A buyer sees a house as a whole. A seller sees a list of things she paid for.' },
      {
        say: 'Good professionals write inventories in plain words. Specific beats vague, every time.',
        board: {
          title: 'Writing it down',
          lines: [
            'Vague: "appliances stay"',
            'Better: "Refrigerator, gas range, dishwasher stay."',
            'Excluded: "Dining room chandelier; seller to hang a fixture."',
            'Name brand, color or location when two are alike.',
          ],
        },
      },
      {
        lab: {
          title: 'The walk-through inventory',
          at: 0,
          intro: 'Come to the demonstration table. A seller handed me her list of items. Mark up each line the way an agent would before the contract is written.',
          steps: [
            {
              do: 'Read the first line: "garage door opener"',
              ask: 'The opener is bolted to the ceiling and wired in. How do you mark it?',
              replies: ['Fixture; the opener stays', 'Personal property; the seller takes it', 'Leave it off the list'],
              right: 0,
              why: 'It is attached and fitted to the garage, so it is a fixture. The remote controls normally come with it, and it helps to write "with remotes."',
            },
            {
              do: 'Read the next line: "backyard shed"',
              ask: 'It sits on concrete blocks, unbolted. The buyer expects it. What is the safe move?',
              replies: ['Assume it is personal property', 'Assume it is a fixture', 'Write "shed stays" or "shed excluded"'],
              right: 2,
              why: 'A shed could go either way depending on how it sits and is used. Never leave an item like this to assumption. Write it down.',
            },
            {
              do: 'Read the third line: "planted rose bushes"',
              ask: 'Growing plants rooted in the yard are what kind of property?',
              replies: ['Real property, part of the land', 'Personal property', 'Neither'],
              right: 0,
              why: 'Plants growing in the ground are part of the land. Potted plants are personal property. A seller who wants a rose bush must dig it up and exclude it first.',
            },
            {
              do: 'Read the last line: "window air conditioner"',
              see: 'A plug-in unit that sits in the window opening. It is easy to remove and not built in, so it is personal property. Note it as excluded unless the buyer wants it.',
            },
          ],
          record: 'In your own words: which two items on this list needed the contract most, and why?',
          after: 'That list is a contract in the making. Five minutes of marking it up saves an argument at the table.',
        },
      },
      {
        say: 'Next, rights. People confuse an easement with a license. An easement is a right in the land that is recorded and runs with it.',
        board: {
          title: 'Easement or license?',
          lines: [
            'Easement: a right in the land, often recorded',
            'It passes to every later owner of the land',
            'License: permission, and the owner can take it back',
            'A neighbor who parks on your lot "any time": likely a license',
          ],
        },
      },
      {
        check: {
          ask: 'A utility company has a recorded easement along the back of a lot. The owner sells the lot. What happens to the easement?',
          replies: [
            'It ends when the owner sells',
            'It stays; the new owner takes the lot subject to it',
            'The buyer must renegotiate it',
            'The seller keeps it',
          ],
          right: 1,
          why: 'A recorded easement runs with the land. It binds each new owner. That is why you read the title report before you buy.',
        },
      },
      { say: 'A license is the weaker cousin. If a neighbor parks on your grass with your blessing, you can end that tomorrow, and a new owner owes him nothing.' },
      { say: 'Zoning is the last of the four powers we have not used in numbers. A city may limit what share of a lot a building may cover.' },
      { say: 'That limit is lot coverage. It is set by the city, and it is one of the first things a buyer with a building plan should ask about.' },
      {
        solve: {
          title: 'Lot coverage',
          prompt: 'Zoning allows buildings to cover at most 25% of the lot. The lot is 12,000 square feet. What is the largest footprint allowed, in square feet?',
          answer: 3000,
          unit: 'sq ft',
          hints: [
            'Turn 25% into a decimal first: 0.25.',
            'Multiply the lot size by 0.25.',
          ],
          solution: '25% = 0.25. 12,000 × 0.25 = 3,000 square feet of footprint.',
          after: 'Three thousand. Notice it is a footprint, not total floor area. A second story does not count against it.',
        },
      },
      {
        check: {
          ask: 'A buyer wants a 3,400 square foot footprint on that same 12,000 square foot lot. What is the right move?',
          replies: [
            'Build it anyway, since the buyer owns the land',
            'Ask the seller whether it is allowed',
            'Call the city planning office, since the limit is 3,000 and a variance would be needed',
            'Assume the lender will approve it',
          ],
          right: 2,
          why: 'Zoning is the city\'s rule, not the seller\'s. Over the limit, the owner would need a variance or a different plan. Ask the city, and get the answer in writing.',
        },
      },
      { say: 'How do you check your own work? Reread each contract line. Could a stranger tell, with no one explaining, what is included?' },
      { say: 'If a line needs you standing next to it to explain it, it is not finished. Rewrite it until it speaks for itself.' },
      {
        note: {
          prompt: 'Write the one sentence you would add to a contract to keep a hardwired item you love when you sell.',
          example: 'Seller excludes the dining room chandelier and will install a comparable fixture before closing.',
        },
      },
      { pause: 'Any questions? Fixtures and zoning numbers show up on the license exam and in real life. Ask about anything that still feels fuzzy.' },
      { say: 'Next time we go back to land descriptions, with harder ones and a plat to read.' },
    ],
    recap: [
      'List items in a sale in specific words: included, excluded, with brand or place when needed. Never leave a doubtful item to assumption.',
      'A recorded easement runs with the land and binds the next owner. A license is only permission and can be taken back.',
      'Lot coverage is lot size times the allowed percent. Check numbers with the city, not the seller.',
    ],
    words: [
      { term: 'license', means: 'permission to use land that the owner can take back; not a right in the land' },
      { term: 'inventory', means: 'the written list of items that stay or go with a property' },
      { term: 'lot coverage', means: 'the share of a lot that buildings may cover, set by zoning' },
      { term: 'footprint', means: "the ground area a building covers" },
      { term: 'variance', means: 'official permission to break a zoning rule in a particular case' },
    ],
    homework: {
      deed: 'Write a sale inventory for your own home: in, out, unclear',
      how: "1. Walk through your home or apartment with paper.\n2. List 15 items that a buyer might ask about: lights, appliances, window coverings, shelves, outdoor items, plants.\n3. Mark each as included, excluded or unclear, and give a few words of reason.\n4. Write the exact contract wording for the three trickiest items.\n5. Keep the page. It is the first section of a real home-sale file.",
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 're101-6',
    title: 'Practice: legal descriptions, acreage and the plat',
    minutes: 13,
    goals: [
      'Find the acreage of a rectangular-survey description from the end backward',
      'Spot a metes-and-bounds description that does not close',
      'Read a plat for lot size, setbacks and easements',
    ],
    steps: [
      {
        say: 'Today is land descriptions, harder. You know the three methods. Now you will use them the way a title examiner does, and catch the errors.',
        board: {
          title: 'Practice: Land Descriptions',
          lines: [
            'Acreage from fractions, end to start',
            'Does the boundary close?',
            'Reading a plat: lot, setbacks, easements',
            'A fence is not a boundary',
          ],
        },
      },
      { say: 'First, a worked case. "The S 1/2 of the NE 1/4 of the NE 1/4 of Section 5." Read it from the end, shrinking the land at each step.' },
      {
        say: 'Section, then the quarter, then the quarter again, then half. Four small steps, and each one is simple division.',
        board: {
          title: 'Worked case',
          lines: [
            'Section 5 = 640 acres',
            'NE 1/4 of it = 160 acres',
            'NE 1/4 of that = 40 acres',
            'S 1/2 of that = 20 acres',
          ],
        },
      },
      {
        solve: {
          title: 'Another description',
          prompt: 'How many acres is "the W 1/2 of the SE 1/4 of the NW 1/4 of Section 30"? Work from the end backward.',
          answer: 20,
          unit: 'acres',
          hints: [
            'The NW 1/4 of a section is 160 acres. The SE 1/4 of that is 40.',
            'Then the west half of 40 acres.',
          ],
          solution: 'Section = 640 acres. NW 1/4 = 160. SE 1/4 of that = 40. W 1/2 of that = 20 acres.',
        },
      },
      { say: 'Why does a legal description matter this much? Because a deed that points at the wrong piece of earth conveys the wrong piece of earth.' },
      { say: 'Watch for the word "and." "The N 1/2 of the NE 1/4 and the S 1/2 of the SE 1/4" is two parcels added together. Work each one, then add.' },
      {
        solve: {
          title: 'Parcels added together',
          prompt: 'A deed conveys "the N 1/2 of the NE 1/4 of Section 8 and the NE 1/4 of the SE 1/4 of Section 8." How many acres in all?',
          answer: 120,
          unit: 'acres',
          hints: [
            'The first parcel: the NE 1/4 is 160 acres, and the north half of it is 80.',
            'The second parcel: the SE 1/4 is 160 acres; its NE 1/4 is 40. Add them.',
          ],
          solution: 'First parcel: 640 ÷ 4 = 160, ÷ 2 = 80 acres. Second: 160 ÷ 4 = 40 acres. Total 80 + 40 = 120 acres.',
          after: 'One hundred twenty. Reading too fast and missing "and" is the number-one error on this kind of question.',
        },
      },
      { say: 'Now closure. A boundary that does not return to its start has an error in it. A surveyor or title examiner will send it back.' },
      { say: 'The cheap way to catch it is to sketch the walk on paper. If your pencil does not land where you started, something is off.' },
      {
        say: 'Here is a square lot, 100 feet on a side, described by a careless writer. Find the problem.',
        board: {
          title: 'Does it close?',
          lines: [
            'Beginning at an iron pin;',
            'thence N 100 feet;',
            'thence E 100 feet;',
            'thence S 100 feet;',
            'thence W 60 feet to the point of beginning.',
          ],
        },
      },
      {
        check: {
          ask: 'What is wrong with that description?',
          replies: [
            'Nothing, since it ends at the point of beginning',
            'The last call is only 60 feet, so it stops 40 feet short and does not close',
            'It should use lot and block',
            'Metes and bounds cannot describe a square',
          ],
          right: 1,
          why: 'Going north 100, east 100 and south 100 leaves you 100 feet east of the start. A 60 foot return stops 40 feet short. The last call must be 100 feet.',
        },
      },
      {
        lab: {
          title: 'Reading a plat',
          at: 0,
          intro: 'Come to the demonstration table. I have a recorded plat of a small subdivision. Read it the way a buyer\'s agent would before an offer.',
          steps: [
            {
              do: 'Find Lot 7 on the plat',
              see: 'Lot 7 is a rectangle 80 feet wide and 120 feet deep. A dashed line runs 25 feet in from the street, and another 20 feet in from the back lot line. The notes call them building lines.',
            },
            {
              do: 'Work out the buildable depth',
              ask: 'The lot is 120 feet deep, with building lines 25 feet from the front and 20 feet from the back. How deep can a house be?',
              replies: ['120 feet', '75 feet', '95 feet'],
              right: 1,
              why: '120 − 25 − 20 = 75 feet of depth in which to build. A house cannot cross a building line without a variance.',
            },
            {
              do: 'Check the side lot line notes',
              see: 'A strip along the east side is marked "10 ft public utility easement." The sewer and power lines run there. No building goes on it.',
            },
            {
              do: 'Plan a garden shed',
              ask: 'The buyer wants a shed in the east strip, right on the easement. What is the wise answer?',
              replies: [
                'Build it, since the lot is his',
                'Do not; the shed could be removed or damaged if the utility needs the strip',
                'Ask the neighbor to approve it',
              ],
              right: 1,
              why: 'The utility has a right to use the easement and may remove what blocks it, at the owner\'s cost. Check easements before planning anything.',
            },
          ],
          record: 'In your own words: what three things does a plat tell a buyer before making an offer?',
          after: 'A plat is free and public. A good agent reads it before the first showing, not after the inspection.',
        },
      },
      { say: 'A plat is the other tool. It is drawn once by a surveyor, recorded at the county, and every lot in the subdivision is tied to it.' },
      { say: 'Last idea. A fence is not a boundary. Fences get built crooked, or in the wrong place, and stay that way for years.' },
      {
        say: 'Only a survey by a licensed surveyor shows the true line and where things sit on it. When in doubt, order one.',
        board: {
          title: 'Fence vs. survey',
          lines: [
            'A fence shows where someone built, not where the line is',
            'A survey marks the true boundary and any encroachment',
            'Encroachment: a structure that crosses a line',
            'Order a survey when lines are unclear',
          ],
        },
      },
      {
        check: {
          ask: 'A buyer sees a fence and assumes it marks the lot line. What is the best step before closing?',
          replies: [
            'Walk the fence line and trust it',
            'Ask the seller where the line is',
            'Compare it to the plat on the listing photos',
            'Order a boundary survey, since a fence may not follow the legal line',
          ],
          right: 3,
          why: 'A survey is the proof. A seller\'s memory and a fence are only clues. A shed or driveway over the line is expensive to discover after closing.',
        },
      },
      {
        solve: {
          title: 'Square feet and acres',
          prompt: 'A rectangular lot measures 200 feet by 217.8 feet. How many acres is it? One acre is 43,560 square feet.',
          answer: 1,
          unit: 'acre',
          hints: [
            'Area of a rectangle: length times width.',
            '200 × 217.8 = 43,560 square feet. Then divide by 43,560.',
          ],
          solution: '200 × 217.8 = 43,560 square feet. 43,560 ÷ 43,560 = 1 acre.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you check that a description is right: its acreage, its closure and the lot itself.',
          look: ['acre', 'closes', 'survey', 'plat'],
          model: 'For fractions, start at the end and divide down from 640 acres. For a boundary, make sure the last call returns to the beginning. For the lot itself, read the plat and order a survey if lines are unclear.',
        },
      },
      { say: 'One more habit: write the parcel number from the county records next to any description you study. It ties the words to one record.' },
      { pause: 'Questions on descriptions? These are on every licensing exam, and they decide real property lines. Ask about anything.' },
    ],
    recap: [
      'Work a rectangular description from the end backward from 640 acres, and add the parts when you see "and."',
      'A metes-and-bounds description must return to its point of beginning. A short or long last call is an error.',
      'A plat shows lot size, building lines and easements. A fence does not mark the legal line; a licensed survey does.',
      'Acres equal square feet divided by 43,560.',
    ],
    words: [
      { term: 'plat', means: 'a recorded map that divides land into numbered lots and shows streets and easements' },
      { term: 'building line', means: 'a line on a plat or in zoning past which buildings may not go; also called a setback' },
      { term: 'closure', means: 'a boundary that ends at its starting point' },
      { term: 'encroachment', means: 'a structure, such as a fence or shed, that crosses a property line' },
      { term: 'survey', means: 'a licensed surveyor\'s measurement and map of a parcel and its lines' },
    ],
    homework: {
      deed: 'Find a parcel on your county map and read its description',
      how: "1. Search for your county's assessor or GIS parcel map (for example, \"[your county] parcel viewer\").\n2. Look up your own address, or any home on your street.\n3. Write down its parcel number, lot size in square feet or acres, and its legal description if the site shows one.\n4. Name which of the three methods the description uses.\n5. If it is a rectangular or metes-and-bounds description, work out the acreage or check the closure. Save your page.",
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 're101-7',
    title: 'Practice: commissions, splits and the money trail',
    minutes: 13,
    goals: [
      'Work a commission from price to agent pay with percentages and splits',
      "Work backward from a commission to a sale price",
      "Compute a seller's net from a settlement-style list",
    ],
    steps: [
      {
        say: 'Today is money. Agents get paid when a deal closes, and the arithmetic has to be right every time. Your name is on those numbers.',
        board: {
          title: 'Practice: Commission Math',
          lines: [
            'Percent to dollars, split, agent share',
            'Working backward to the price',
            "A seller's net sheet",
            'Where the money is paid out',
          ],
        },
      },
      { say: 'One note first. A commission is negotiable and is set in the listing agreement, never by law. In the U.S., rules on buyer-agent pay changed in 2024.' },
      { say: 'Check your state and your brokerage for the current rules. The math in this lesson does not change either way.' },
      {
        say: 'Worked case: a home sells for $420,000. The total commission is 6%. Walk it step by step, writing the percent as a decimal.',
        board: {
          title: 'Worked case',
          lines: [
            '6% = 0.06',
            '$420,000 × 0.06 = $25,200 total',
            'Split between two brokerages: $12,600 each',
            'Agent gets 70% of one share: $8,820',
          ],
        },
      },
      { say: 'Percent means per hundred. So 6% is six hundredths, written 0.06. Say it that way every time and the slips go away.' },
      { say: 'The common mistakes are all in the decimal. 6% is 0.06, not 0.6. And the agent is not paid the whole share; her brokerage keeps its part.' },
      {
        check: {
          ask: 'A home sells for $200,000 and the commission is 3.5%. What is the commission in dollars?',
          replies: ['$70,000', '$7,000', '$700', '$3,500'],
          right: 1,
          why: '3.5% is 0.035. $200,000 × 0.035 = $7,000. Moving the decimal two places is the usual slip.',
        },
      },
      {
        solve: {
          title: 'The agent\'s pay',
          prompt: 'A home sells for $380,000. The total commission is 5%, split 50/50 between the two brokerages. The agent keeps 65% of her brokerage\'s share. What does she earn?',
          answer: 6175,
          unit: 'dollars',
          hints: [
            '5% of $380,000 is the total. Then take half.',
            'Half is $9,500. Now take 65% of that.',
          ],
          solution: '$380,000 × 0.05 = $19,000. Half = $9,500. 65% of $9,500 = $6,175.',
          after: 'Six thousand one seventy-five. Three steps, each easy. Write each one down so you can find an error.',
        },
      },
      {
        say: 'Now backward. Sometimes you know the commission and need the price. You divide by the rate instead of multiplying.',
        board: {
          title: 'Forward and backward',
          lines: [
            'Forward: price × rate = commission',
            'Backward: commission ÷ rate = price',
            'Always check by running it forward again',
          ],
        },
      },
      {
        solve: {
          title: 'Working backward',
          prompt: 'A listing brought a 3% commission of $9,600 to one brokerage. What was the sale price?',
          answer: 320000,
          unit: 'dollars',
          hints: [
            'Price × 0.03 = $9,600. So the price is $9,600 divided by 0.03.',
            '9,600 ÷ 0.03 is the same as 960,000 ÷ 3.',
          ],
          solution: '$9,600 ÷ 0.03 = $320,000. Check: $320,000 × 0.03 = $9,600.',
        },
      },
      {
        check: {
          ask: 'A commission of $12,000 was earned at a 4% rate. What was the sale price?',
          replies: ['$480,000', '$300,000', '$30,000', '$3,000,000'],
          right: 1,
          why: 'Divide the commission by the rate: $12,000 ÷ 0.04 = $300,000. Check: $300,000 × 0.04 = $12,000.',
        },
      },
      { say: 'Why does a seller want the net sheet before listing? Because the price on the sign is not the money in her pocket.' },
      {
        say: 'Next, the seller\'s net sheet. It shows a seller what she will really take home. A good agent builds it before the listing is signed.',
        board: {
          title: "Seller's net sheet",
          lines: [
            'Sale price',
            '− Commission',
            '− Mortgage payoff',
            '− Other closing costs (taxes, title, fees)',
            '= Estimated cash to the seller',
          ],
        },
      },
      {
        solve: {
          title: "Seller's net",
          prompt: 'A home sells for $350,000. Commission is 5%. The mortgage payoff is $212,400. Other seller closing costs total $4,100. What does the seller net?',
          answer: 116000,
          unit: 'dollars',
          hints: [
            'Commission is 5% of $350,000, which is $17,500.',
            '350,000 − 17,500 − 212,400 − 4,100.',
          ],
          solution: '$350,000 × 0.05 = $17,500. $350,000 − $17,500 = $332,500. − $212,400 = $120,100. − $4,100 = $116,000.',
          after: 'One hundred sixteen thousand. That is a number a seller can plan her next home around.',
        },
      },
      {
        lab: {
          title: 'The disbursement sheet',
          at: 1,
          intro: 'Come to the closing table. Gloria has the final disbursement sheet. Follow where the commission goes.',
          steps: [
            {
              do: "Read the commission lines",
              see: 'Two lines: one to the listing brokerage, one to the buyer\'s brokerage. Each is paid by the escrow officer at closing, out of the seller\'s proceeds, per the contract.',
            },
            {
              do: 'Look for the agents on the sheet',
              ask: 'Does escrow pay the agents directly?',
              replies: [
                'Yes, each agent gets a check from escrow',
                'No, escrow pays the brokerages and each brokerage pays its agent',
                'Neither; the buyer pays them at the door',
              ],
              right: 1,
              why: 'In most states a salesperson works under a broker and can only be paid by that broker. Escrow pays the brokerage.',
            },
            {
              do: 'Check a referral fee line',
              see: 'A third line, a $400 referral fee, goes to another brokerage that sent the seller. It is disclosed on the sheet, and it is allowed because it is paid between licensed brokers for a real referral.',
            },
            {
              do: 'Spot a questionable line',
              ask: 'A line shows a "thank you" payment from the title company to the listing agent for sending her business. What is that?',
              replies: [
                'A normal bonus',
                'A kickback that federal law (RESPA) prohibits',
                'A tax credit',
              ],
              right: 1,
              why: 'Federal law bans paying or accepting anything of value for referring settlement-service business. The line should never be there.',
            },
          ],
          record: 'In your own words: who actually pays whom at a closing, and why does the order matter?',
          after: 'The paper trail is the job. If the numbers are clean, nobody calls you after closing.',
        },
      },
      { say: 'Notice the order on that sheet. The payoff comes out of the seller\'s money before she sees a dollar. Lenders get paid first.' },
      {
        note: {
          prompt: 'Write the steps for turning a price and a commission rate into what an agent earns, in your own words.',
          example: 'Price times the rate as a decimal. Split between the brokerages. Take the agent\'s percent of her brokerage\'s share.',
        },
      },
      { pause: 'Any questions? Commission math is on every licensing exam, and it is on every paycheck. Ask about anything.' },
      { say: 'Keep every figure on paper as you work, one line a step. When a number looks wrong, that page is how you find the slip.' },
      { say: 'Next time: prorations and the settlement statement, where the small dates and daily rates add up.' },
    ],
    recap: [
      'Commission equals price times the rate as a decimal, then split between brokerages, then the agent keeps her percent of her brokerage\'s share.',
      'To go backward from a commission to a price, divide by the rate.',
      'A net sheet subtracts commission, payoff and other costs from the price to show what a seller takes home.',
      'Escrow pays brokerages, which pay their agents. Paying for referrals of settlement business is a kickback under federal law.',
    ],
    words: [
      { term: 'commission', means: 'the fee paid to a brokerage when a sale closes, usually a percent of the price' },
      { term: 'split', means: "how a commission is divided between brokerages, or between a brokerage and its agent" },
      { term: 'net sheet', means: "an estimate of the cash a seller will keep after the sale" },
      { term: 'payoff', means: 'the amount needed to pay off the seller\'s loan at closing' },
      { term: 'RESPA', means: 'the federal law on settlement services; it bans kickbacks for referrals' },
    ],
    homework: {
      deed: 'Build a seller net sheet for a home near you',
      how: "1. Pick a recently sold home in your area from a public listing site, or invent one with a realistic price.\n2. Assume a total commission of 5% and a loan payoff of 55% of the price.\n3. Assume other costs of 1.5% of the price.\n4. Build the net sheet on paper or in a spreadsheet, with one line for each step.\n5. Check your arithmetic by adding the pieces back up to the price. Save the page.",
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 're101-8',
    title: 'Practice: prorations and the settlement statement',
    minutes: 13,
    goals: [
      'Prorate taxes, dues and rent between a buyer and a seller by day',
      'Use the contract\'s convention for the closing day and the year',
      'Compute the cash a buyer needs to close',
    ],
    steps: [
      {
        say: 'Today we split bills by the day. At closing, a buyer and a seller each pay only for the days they own the house. That split is called a proration.',
        board: {
          title: 'Practice: Prorations',
          lines: [
            'Cost per day = yearly cost ÷ days',
            'Count the days each side owns',
            'Who credits whom?',
            'Cash to close',
          ],
        },
      },
      { say: 'First, the rule. The contract says what the year is, 365 days or 12 months of 30, and which party owns the closing day. Read it before you count.' },
      { say: 'Most contracts give the closing day to the buyer. We will use that: the seller owns up through the day before closing.' },
      {
        say: 'Worked case. Taxes are $4,380 a year and unpaid. The seller owned Jan 1 through Aug 31. The buyer will pay the whole bill.',
        board: {
          title: 'Worked case: taxes owed',
          lines: [
            '$4,380 ÷ 365 = $12 a day',
            'Jan–Aug = 31+28+31+30+31+30+31+31 = 243 days',
            '243 × $12 = $2,916',
            'Seller credits buyer $2,916 at closing',
          ],
        },
      },
      {
        check: {
          ask: 'In that case, why does the seller credit the buyer?',
          replies: [
            'The seller owes a fee for selling',
            'The buyer will pay the full unpaid bill, which includes the seller\'s days',
            'The county asks for it',
            'The lender requires it',
          ],
          right: 1,
          why: 'The bill is unpaid and will come due after closing, so the buyer pays it all. The seller must make up the days she owned, so she credits the buyer.',
        },
      },
      { say: 'Why count by the day? Because nobody closes on the first of the month, and everybody wants to pay only for the days that are theirs.' },
      { say: 'Flip it. If the seller has already paid the whole year in advance, the buyer owes the seller for the days the buyer will own.' },
      {
        solve: {
          title: 'HOA dues',
          prompt: 'HOA dues are $240 a month, paid by the seller in advance for the whole month. Closing is on the 11th. Use a 30-day month, and the buyer owns from the 11th on. How much does the buyer pay the seller?',
          answer: 160,
          unit: 'dollars',
          hints: [
            'Daily rate is $240 ÷ 30.',
            'The buyer owns the 11th through the 30th, which is 20 days.',
          ],
          solution: '$240 ÷ 30 = $8 a day. Days 11 through 30 = 20 days. 20 × $8 = $160, paid by the buyer to the seller.',
        },
      },
      { say: 'Add one more habit: write the day count out, month by month, as we did for the taxes. A guessed count is the commonest error.' },
      { say: 'Rent works the same way if the house has a tenant. The seller collected rent that belongs partly to the buyer, so she hands it over.' },
      {
        check: {
          ask: 'The seller collected $1,500 rent for June. Buyer owns from June 21. With a 30-day month, what is the credit to the buyer?',
          replies: ['$1,500', '$750', '$500', '$1,000'],
          right: 2,
          why: '$1,500 ÷ 30 = $50 a day. The buyer owns June 21 through 30, which is 10 days, so $500. The seller credits the buyer.',
        },
      },
      {
        say: 'Now put prorations on the statement. A buyer\'s side lists the price, the loan, the deposit and the costs, and subtracts what is already paid.',
        board: {
          title: "A buyer's cash to close",
          lines: [
            'Price',
            '− Loan amount',
            '− Earnest money already paid',
            '+ Buyer\'s closing costs',
            '− Seller credits (prorations, repairs)',
          ],
        },
      },
      {
        solve: {
          title: 'Cash to close',
          prompt: 'Price $300,000. Loan $240,000. Earnest money already paid $6,000. Buyer closing costs $7,500. Seller credits the buyer $1,200 for taxes. What cash must the buyer bring to closing?',
          answer: 60300,
          unit: 'dollars',
          hints: [
            'Start with the price minus the loan: the down payment.',
            '60,000 − 6,000 + 7,500 − 1,200.',
          ],
          solution: '$300,000 − $240,000 = $60,000. − $6,000 earnest money = $54,000. + $7,500 costs = $61,500. − $1,200 credit = $60,300.',
          after: 'Sixty thousand three hundred. The buyer needs that number days ahead, not at the table.',
        },
      },
      { say: 'Real settlement statements show prorations twice, once on the buyer\'s side and once on the seller\'s. A credit to one is a debit to the other.' },
      {
        say: 'Common mistakes: using the wrong year length, counting the closing day for the wrong party, and flipping who credits whom.',
        board: {
          title: 'Catch your own errors',
          lines: [
            'Is it 365 days or 360? Read the contract.',
            'Who owns the closing day?',
            'Paid already, or not yet paid?',
            'Does the sign make sense: who owes whom?',
          ],
        },
      },
      {
        check: {
          ask: 'A worker works out a proration and finds the buyer owes the seller $4,000 for taxes the seller has not paid. What should she check?',
          replies: [
            'Nothing, since the answer looks fine',
            'Whether the bill was already paid, since an unpaid bill means the seller credits the buyer',
            'The buyer\'s credit score',
            'The seller\'s age',
          ],
          right: 1,
          why: 'If taxes are unpaid, the seller owes her days to the buyer, who will pay the whole bill. A flipped direction means someone misread paid versus unpaid.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how to prorate a bill: the daily rate, the days each side owns, and who credits whom.',
          look: ['daily', 'days', 'credit', 'unpaid'],
          model: 'Divide the yearly cost by the days in the year. Count each side\'s days. If the bill is unpaid, the seller credits the buyer for her days. If it is paid ahead, the buyer repays the seller for his days.',
        },
      },
      { pause: 'Any questions? Prorations trip up more new agents than anything else, so ask now. Ask about the day count, the credit, anything.' },
      { say: 'Next time we leave the classroom for the job itself: how a real agent works with a real buyer, starting from a stack of listings.' },
    ],
    recap: [
      'A proration splits a bill by the day: the yearly cost divided by the days in the year, times the days each side owns.',
      'Read the contract for the year length and who owns the closing day before counting.',
      'Unpaid bills: the seller credits the buyer. Bills paid ahead: the buyer repays the seller.',
      'Cash to close is price minus loan minus earnest money, plus costs, minus credits.',
    ],
    words: [
      { term: 'proration', means: 'dividing a cost between buyer and seller by the days each owns the property' },
      { term: 'credit', means: 'an amount subtracted from what one side owes at closing' },
      { term: 'earnest money', means: 'the deposit a buyer puts down with an offer, applied to the price at closing' },
      { term: 'cash to close', means: "the money a buyer must bring to closing beyond the loan and the deposit" },
      { term: 'HOA', means: 'homeowners association, which charges dues for shared areas and services' },
    ],
    homework: {
      deed: 'Prorate your own monthly bill as if closing were on the 12th',
      how: "1. Pick a monthly bill you pay, such as rent, an HOA fee or an insurance premium. Or invent one near $200 a month.\n2. Suppose a closing happens on the 12th of a 30-day month, with the buyer owning from the 12th.\n3. Work out the daily rate and the days each side owns.\n4. Say who credits whom if the month was paid in advance. Write your steps.\n5. Check the answer by adding both sides' shares back up to the full bill.",
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 're101-9',
    title: 'On the job: the buyer consultation and comparing listings',
    minutes: 13,
    goals: [
      'Walk a new buyer through the first meeting and what to put in writing',
      'Compare listings fairly with price per square foot and days on market',
      'Answer neighborhood questions without steering, and report back by email',
    ],
    steps: [
      {
        say: 'Welcome to the job. From here on, each lesson is one case from a working agent\'s week. Today: a first-time buyer named Dev sits down at your desk.',
        board: {
          title: 'On the Job: Meeting a Buyer',
          lines: [
            'The first meeting',
            'The tools: MLS, pre-approval, written agreement',
            'Comparing listings with numbers',
            'Fair housing, and the follow-up email',
          ],
        },
      },
      { say: 'Dev is 29. He has saved a down payment and has never bought anything bigger than a car. He wants to know where to start.' },
      { say: 'Your first job is not to show houses. It is to learn what he wants, what he can afford and how he wants to work with you.' },
      {
        say: 'Here is the order most agents follow with a new buyer. Copy it down.',
        board: {
          title: 'First meeting checklist',
          lines: [
            '1. Pre-approval letter from a lender',
            '2. Needs vs. wants: bedrooms, commute, budget',
            '3. A written agreement on how you work and are paid',
            '4. Set up a search in the MLS',
            '5. Tour a few homes, then adjust',
          ],
        },
      },
      { say: 'The MLS is the multiple listing service: the shared database of homes for sale. Licensed agents use it to search and compare.' },
      { say: 'Public sites show part of it. The MLS adds days on market, price history and past sales nearby. That is how you answer Dev with facts.' },
      {
        check: {
          ask: 'Dev asks to tour homes tomorrow. Which is the sound first step?',
          replies: [
            'Show houses with no paperwork, to be friendly',
            'Review his pre-approval and agree in writing how you will work and be paid',
            'Tell him which areas to avoid',
            'Ask him to waive the inspection to look serious',
          ],
          right: 1,
          why: 'A pre-approval shows his budget. A written agreement says what you do for him and how you are paid. The rules on this changed in 2024, so check your state and brokerage.',
        },
      },
      {
        say: 'Now a rule that protects everyone: fair housing. Federal law bans housing discrimination on seven grounds.',
        board: {
          title: 'Fair housing',
          lines: [
            'Protected: race, color, religion, sex, national origin,',
            'familial status, disability (federal); states add more',
            'Never steer a buyer toward or away from an area',
            'Answer with facts and official sources, not opinions',
          ],
        },
      },
      {
        check: {
          ask: 'Dev asks, "Is this a good area for families like mine?" What does a careful agent do?',
          replies: [
            'Say which neighborhoods have the "right kind" of people',
            'Say it is safe, since she knows it well',
            'Point him to official sources, such as school ratings and crime data, and let him judge',
            'Refuse to talk about any area',
          ],
          right: 2,
          why: 'Steering is illegal even when well meant. Give objective facts from official sources, such as the school district and local police data, and let the buyer decide.',
        },
      },
      { say: 'Back to the numbers. Dev has found three listings. You can read them like the pros do. Come to the wall of listings.' },
      {
        lab: {
          title: 'Three listings, side by side',
          at: 2,
          intro: 'Come to the wall of listings. Dev has pinned three homes. Compare them the way you would before an email to him.',
          steps: [
            {
              do: 'Read listing A',
              see: 'A: 1,500 sq ft, 3 bed, asking $390,000, 12 days on market. Price per square foot is $390,000 ÷ 1,500 = $260.',
            },
            {
              do: 'Work out listing B',
              ask: 'B has 1,800 sq ft and asks $432,000. What is its price per square foot?',
              replies: ['$260', '$240', '$280'],
              right: 1,
              why: '$432,000 ÷ 1,800 = $240. That is $20 less per square foot than A, so B gives more space for the money.',
            },
            {
              do: 'Read listing C',
              see: 'C: 1,350 sq ft, asking $351,000, 58 days on market, price reduced twice. Price per square foot is $260, the same as A.',
            },
            {
              do: 'Think about the 58 days',
              ask: 'Nearby homes usually sell in about 3 weeks. What might C\'s 58 days and two reductions suggest?',
              replies: [
                'The home is certain to be defective',
                'Something may be putting buyers off, so ask why and look closer',
                'The seller will accept any offer',
              ],
              right: 1,
              why: 'A long time on the market is a clue, not a verdict. It may be price, condition, location or timing. Ask the listing agent and read the inspection later.',
            },
          ],
          record: 'In your own words: what does price per square foot tell you, and what does it leave out?',
          after: 'Price per square foot is a start. It leaves out condition, lot, location and layout, so never let it decide alone.',
        },
      },
      {
        say: 'When you report to a client, keep to three parts: the recommendation, two reasons with numbers, and the next step.',
        board: {
          title: 'The follow-up email',
          lines: [
            'Subject: say what it is about',
            '1. What you recommend, in one sentence',
            '2. Two reasons, each with a number',
            '3. The next step, with a date',
          ],
        },
      },
      {
        code: {
          title: 'Email to Dev',
          kind: 'write',
          prompt: 'Write a short email to Dev. Recommend which two of the three homes to tour, using the price per square foot. A is $260, B is $240 and C is $260 with 58 days on market. Give a next step.',
          starter: 'Hi Dev, all three of the homes look nice. Let me know which one you like.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Uses the $240 figure for B', uses: '\\$240' },
            { name: 'Says square foot or feet', uses: 'square (foot|feet)|sq\\.? ?ft' },
            { name: 'Mentions the 58 days', uses: '58' },
            { name: 'Gives a next step: tour, call or schedule', uses: 'tour|schedule|call|visit' },
            { name: 'Makes no claim about who lives where', lacks: 'safe (area|neighborhood)|right kind|good neighborhood' },
          ],
          hints: [
            'Lead with the recommendation: which two homes, in one sentence.',
            'Give two reasons with numbers: B at $240 a square foot, and why C needs a closer look.',
            'End with a next step and a day, such as touring Saturday.',
          ],
          solution: 'Hi Dev, I recommend we tour A and B this Saturday. B is the best value at $240 per square foot, and it has 300 more square feet than A at $260. C is also $260 a square foot, but it has sat 58 days with two price cuts, so I will ask the listing agent why before we spend a morning there. Can I book A and B for 10 a.m.? Please send me your pre-approval letter beforehand. Thanks, Marisol',
          review: 'The professor looks for a clear recommendation, two numbers used correctly, a sensible handling of the 58 days, and a next step with a time.',
          after: 'That is an email Dev can act on. It would never need a phone call to decode.',
        },
      },
      { say: 'One more duty. As Dev\'s agent, you owe him loyalty and honesty. You tell him what you know about a house, good or bad.' },
      { say: 'You also never promise what you cannot know: not that prices will rise, not that a neighborhood will stay the same.' },
      {
        note: {
          prompt: 'Write your own checklist for a first meeting with a buyer, in your own words.',
          example: 'Pre-approval first. Then needs and wants. Then a written agreement on how I work and am paid. Then the search.',
        },
      },
      { pause: 'Any questions about working with a buyer? Ask about the order, the paperwork, or how to talk about neighborhoods.' },
      { say: 'Next time we turn to the other side: a seller with an older house, and what an agent must disclose.' },
    ],
    recap: [
      'A first meeting covers a pre-approval, needs versus wants, a written agreement on how you work and are paid, and a search in the MLS.',
      'Compare listings with price per square foot and days on market, but treat them as clues, not verdicts.',
      'Fair housing means never steering. Answer neighborhood questions with facts and official sources.',
      'A good follow-up email has a recommendation, two reasons with numbers, and a next step.',
    ],
    words: [
      { term: 'MLS', means: 'the multiple listing service: the shared database of homes for sale that agents use' },
      { term: 'pre-approval', means: "a lender's letter saying how much a buyer can likely borrow" },
      { term: 'steering', means: 'guiding buyers toward or away from areas based on who lives there; illegal' },
      { term: 'days on market', means: 'how long a home has been listed without selling' },
      { term: 'fair housing', means: 'the laws that ban discrimination in selling, renting and financing homes' },
    ],
    homework: {
      deed: 'Compare three real listings by price per square foot and write the email',
      how: "1. On a public listing site, pick three homes for sale in your area with similar bedrooms.\n2. Make a small table: address, price, square feet, price per square foot, days on market.\n3. Pretend a first-time buyer asked you to narrow the list to two.\n4. Write a 100-word email using the three-part format: recommendation, two numbers, next step.\n5. Do not comment on who lives in any area. Save the table and the email.",
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 're101-10',
    title: 'On the job: disclosures and the transaction file',
    minutes: 13,
    goals: [
      'Say what a seller and an agent must disclose before a sale',
      'Know when the federal lead paint disclosure applies',
      'Build a transaction file that shows what was done and when',
    ],
    steps: [
      {
        say: 'Today you are the listing agent. A seller, Mrs. Ortega, wants to sell her 1962 house. Before the first photo, you have paperwork to do.',
        board: {
          title: 'On the Job: Disclosures and Files',
          lines: [
            'Disclosure: what the seller must tell',
            'The lead paint rule for older homes',
            'What an agent may never hide',
            'The transaction file',
          ],
        },
      },
      { say: 'Selling a house is not selling a used car. In most states a seller must tell the buyer about known problems that affect value or safety.' },
      { say: 'Many states require a written seller\'s disclosure form. The name and the questions differ by state, so use the form your state or brokerage supplies.' },
      {
        say: 'The idea behind it is called a material fact: something a reasonable buyer would want to know before deciding.',
        board: {
          title: 'Material facts',
          lines: [
            'Roof, basement or plumbing problems the seller knows of',
            'Past flooding, termites, or unpermitted work',
            'Disputes, liens, or shared-driveway agreements',
            'Hidden (latent) defects matter most',
          ],
        },
      },
      { say: 'A latent defect is one a buyer could not see on an ordinary visit, like a leak behind a finished wall. Sellers answer for those most.' },
      {
        check: {
          ask: 'Mrs. Ortega says the basement flooded in 2019 and was fixed. A buyer\'s inspector might not find it. What should the disclosure say?',
          replies: [
            'Nothing, since it was fixed',
            'Nothing, since the buyer can inspect',
            'That the basement flooded in 2019 and what repair was done',
            'Only that the basement is "dry"',
          ],
          right: 2,
          why: 'A known past flood is the kind of fact buyers want, even if it was repaired. The honest disclosure is short and factual: what happened and what was done.',
        },
      },
      {
        say: 'Now the federal rule. For a home built before 1978, the buyer must get an EPA lead paint pamphlet and any known lead hazards disclosed.',
        board: {
          title: 'Lead paint: built before 1978',
          lines: [
            'Give the buyer the EPA lead pamphlet',
            'Disclose known lead paint or hazards, and any reports',
            'A signed disclosure goes in the contract',
            'Buyer gets 10 days to test, unless both agree otherwise',
          ],
        },
      },
      {
        check: {
          ask: 'Which house needs the federal lead paint disclosure?',
          replies: [
            'A house built in 1976',
            'A house built in 1984',
            'A house built in 2001',
            'Only houses with chipping paint',
          ],
          right: 0,
          why: 'The rule covers homes built before 1978, whether or not the paint is visibly chipping, because lead was banned from housing paint in 1978.',
        },
      },
      { say: 'Disclosure protects the seller too. A seller who tells the truth in writing is far harder to blame later than one who stayed quiet.' },
      { say: 'Mrs. Ortega\'s 1962 house is covered. The form goes in the file, and the buyer gets a ten-day window to test unless both agree otherwise.' },
      { say: 'Here is the hardest moment for an agent. A seller says, "Don\'t mention the roof leak. Let the buyer find it."' },
      { say: 'You cannot take part in hiding a known material fact. You explain the risk to her, and if she insists, you decline to represent that listing.' },
      {
        lab: {
          title: 'Building the transaction file',
          at: 0,
          intro: 'Come to the demonstration table. I have a blank folder for Mrs. Ortega\'s listing. Fill it the way a brokerage requires.',
          steps: [
            {
              do: 'Add the listing agreement',
              see: 'The signed listing agreement goes first: the price, the term, the commission and the seller\'s signature. Everything else hangs off it.',
            },
            {
              do: 'Add the disclosures',
              ask: 'Which two disclosure items belong in this 1962 house\'s file?',
              replies: [
                'The state seller\'s disclosure form and the federal lead paint disclosure',
                'A page of photos only',
                'Neither, until an offer arrives',
              ],
              right: 0,
              why: 'Both belong in the file from the start, ready before any offer comes in. The lead form is federal law for pre-1978 homes. The state form depends on your state.',
            },
            {
              do: 'Log a seller request',
              ask: 'Mrs. Ortega says, "Keep the roof leak quiet." What goes in the file?',
              replies: [
                'Nothing, so no one finds out',
                'A dated note of what she said and how you explained your duty',
                'A promise to keep quiet',
              ],
              right: 1,
              why: 'A dated note protects you and shows you acted honestly. You never promise silence about a known material fact.',
            },
            {
              do: 'Close the file after the sale',
              see: 'Offers, counteroffers, inspection and repair addenda, the closing statement and every email that changed the deal. Brokers must keep records for years. The number differs by state, so check yours.',
            },
          ],
          record: 'In your own words: why does an agent keep a dated note of every important conversation?',
          after: 'If someone questions a sale years later, the file is your only memory. Keep it clean.',
        },
      },
      {
        say: 'Write the facts in the file the same day you learn them. A note made a week later is weaker than one made on the day.',
        board: {
          title: 'A good file note',
          lines: [
            'Date and time',
            'Who said what, in plain words',
            'What you advised',
            'What was decided',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a seller must disclose, and what an agent does when a seller asks to hide something.',
          look: ['material', 'known', 'disclose', 'decline'],
          model: 'A seller must disclose known material facts that a buyer could not easily see. An agent explains the risk and will not take part in hiding one; if the seller insists, the agent declines the listing.',
        },
      },
      { pause: 'Any questions? Disclosure rules differ by state, so ask about anything you want to look up for your own.' },
      { say: 'Next time: the title commitment and the survey. That is where hidden problems with the land itself come out.' },
    ],
    recap: [
      'Sellers and agents must disclose known material facts, especially hidden defects. The state form varies; honesty does not.',
      'Homes built before 1978 need the federal lead paint pamphlet and disclosure, and the buyer gets a testing window.',
      'An agent never takes part in hiding a known material fact, even at the seller\'s request.',
      'The transaction file keeps dated notes and every signed paper so the deal can be shown years later.',
    ],
    words: [
      { term: 'material fact', means: 'a fact a reasonable buyer would want to know before deciding to buy' },
      { term: 'latent defect', means: 'a problem a buyer cannot see on an ordinary visit' },
      { term: 'seller\'s disclosure', means: 'a form in which a seller lists known problems with the property' },
      { term: 'listing agreement', means: 'the contract in which a seller hires a brokerage to sell the home' },
      { term: 'transaction file', means: 'the broker\'s record of every paper and note in a sale' },
    ],
    homework: {
      deed: 'Find your state\'s seller disclosure form and read it',
      how: "1. Search for \"[your state] seller property disclosure form\" and open a sample form from a state agency or Realtor association.\n2. List five questions on it that surprised you.\n3. Note whether your state requires the form or only recommends it. If unsure, say so.\n4. Write two sentences on why the lead paint form is separate and federal.\n5. Save your list. You are only reading, not advising anyone.",
      link: 'https://www.epa.gov/lead/real-estate-disclosure',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 're101-11',
    title: 'On the job: the title commitment and the survey',
    minutes: 13,
    goals: [
      'Read the three parts of a title commitment and what each asks of you',
      'Explain a title exception to a buyer in plain English',
      'Say why a buyer needs an owner\'s policy and a survey',
    ],
    steps: [
      {
        say: 'Today the buyers, Nia and Marcus, are three weeks from closing. The title company sends its title commitment. Read it before anyone signs.',
        board: {
          title: 'On the Job: Title and Survey',
          lines: [
            'The title commitment, part by part',
            'Clearing problems before closing',
            "Owner's and lender's policies",
            'The survey, and telling the buyer',
          ],
        },
      },
      { say: 'The title company has searched the public records for every deed, lien and claim. The commitment says what it will insure, and on what terms.' },
      {
        say: 'A standard commitment has three parts. Each one tells you something different.',
        board: {
          title: 'The three parts',
          lines: [
            'Schedule A: who, what land, what amount is insured',
            'Schedule B-I: Requirements to do before closing',
            'Schedule B-II: Exceptions the policy will not cover',
            'Read B-II slowly. That is where the surprises live.',
          ],
        },
      },
      {
        say: 'Keep one rule in mind as we read. The commitment is a draft of the policy, so an error caught now costs a phone call, not a lawsuit.',
        board: {
          title: 'Why read it early',
          lines: [
            'Errors in names or the legal description',
            'Liens that need a payoff',
            'Easements that change what the buyer can build',
            'Questions to ask the title officer',
          ],
        },
      },
      { say: 'Schedule A says who is buying, what estate, which legal description, and how much insurance. Check every name and number against the contract.' },
      { say: 'B-I is a to-do list. If an old mortgage still shows as open, B-I says it must be paid off and released before the policy issues.' },
      {
        check: {
          ask: 'The commitment says a prior mortgage must be paid and released before closing. Which part holds that?',
          replies: [
            'Schedule A',
            'Schedule B-I, the requirements',
            'Schedule B-II, the exceptions',
            'The survey',
          ],
          right: 1,
          why: 'B-I lists what must happen before the policy is issued, such as a payoff and recorded release of an old loan. B-II lists things the policy will not cover.',
        },
      },
      { say: 'B-II lists exceptions: matters the policy will not cover, such as easements and covenants. They are not always bad, but understand each one.' },
      {
        lab: {
          title: 'Reading the commitment',
          at: 1,
          intro: 'Come to the closing table. Gloria has the commitment for Nia and Marcus. Read it with me, part by part.',
          steps: [
            {
              do: 'Check Schedule A',
              see: 'Proposed insured: Nia Cole and Marcus Cole. Legal description: Lot 14, Block 3, Maple Run, Plat Book 12, page 40. Amount of insurance: $360,000. It matches the contract.',
            },
            {
              do: 'Look at Schedule B-I',
              ask: 'B-I says: "Pay off and obtain a release of the deed of trust to First County Bank." Why is that there?',
              replies: [
                'The buyers must pay it with their own money',
                'The seller\'s old loan is still a lien and must be paid and released at closing',
                'The bank is a party to the contract',
              ],
              right: 1,
              why: 'The seller\'s old loan is a lien on the land. It is normally paid from the seller\'s proceeds at closing and then released, so the buyers get clear title.',
            },
            {
              do: 'Read an exception in B-II',
              see: '"Utility easement, 10 feet along the rear lot line, shown on the recorded plat." This is the same strip we saw on the plat. It is common and usually harmless, but no shed or garage may go there.',
            },
            {
              do: 'Spot a problem exception',
              ask: 'Another line shows an unreleased 1998 mechanic\'s lien for $4,200. What do you do?',
              replies: [
                'Ignore it, since it is old',
                'Tell the title company and seller, and have it paid or released before closing',
                'Tell the buyers to pay it after closing',
              ],
              right: 1,
              why: 'An open lien can follow the land to the new owner. The seller must prove it is paid, and a release must be recorded before the title company will remove the exception.',
            },
          ],
          record: 'In your own words: what is the difference between a requirement and an exception on a commitment?',
          after: 'Requirements get done. Exceptions get explained. Know which is which and you are ahead of most buyers.',
        },
      },
      { say: 'Two policies come out of a closing. The lender\'s policy protects the bank\'s loan, and lenders require it. The owner\'s protects the buyer.' },
      {
        check: {
          ask: 'Marcus asks, "The bank already requires title insurance. Why buy an owner\'s policy too?"',
          replies: [
            'It is free with the lender\'s policy',
            'The lender\'s policy protects only the lender, not the buyer\'s own equity',
            'The county requires it',
            'The owner\'s policy covers the roof',
          ],
          right: 1,
          why: 'The lender\'s policy covers the bank\'s loan amount. If a hidden claim attacks the title, only an owner\'s policy defends the buyer\'s own ownership. It is paid once, at closing.',
        },
      },
      { say: 'Remember your limits. You may explain what a document says. Whether a defect in title is serious is a question for the title officer or a lawyer.' },
      { say: 'The survey is the other check. It shows where the house, fence and driveway sit against the true line, and whether a neighbor\'s crosses it.' },
      { say: 'A survey might show a neighbor\'s shed two feet over the line. Without a survey, the policy usually carries an exception, so many buyers order one.' },
      {
        say: 'Your job is to turn all this into plain words for Nia and Marcus. Keep it short, specific and calm.',
        board: {
          title: 'Explaining an exception',
          lines: [
            '1. Say what it is in one plain sentence',
            '2. Say what it means for them: can or cannot',
            '3. Say what to do, and who to ask',
            'No jargon. No "don\'t worry."',
          ],
        },
      },
      {
        code: {
          title: 'Explain it to Nia',
          kind: 'write',
          prompt: 'The commitment lists: "Utility easement, 10 feet along the rear lot line." Write 3 to 6 sentences to Nia explaining what it means for her and what she should do.',
          starter: 'Hi Nia, it is nothing, don\'t worry about the easement.',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'At least 3 sentences', sentences: [3, 8] },
            { name: 'Uses the word easement', uses: 'easement' },
            { name: 'Mentions the utility or utilities', uses: 'utilit' },
            { name: 'Says what she cannot do there', uses: '(cannot|can\'t|should not|shouldn\'t|do not|don\'t|no) (build|put|place|plant)' },
            { name: 'Does not just say not to worry', lacks: 'don\'t worry|nothing to worry|no problem at all|it is nothing' },
          ],
          hints: [
            'Start with what it is: a strip where the utility company has a right to run and reach its lines.',
            'Say what it means: no building or permanent structures on that 10 feet.',
            'End with what to do: ask the title company or the survey to show exactly where it lies.',
          ],
          solution: 'Hi Nia, the commitment lists a utility easement along the back 10 feet of the lot. It means the utility company has the right to run and repair lines in that strip. You still own the land and can plant a lawn there, but you cannot build a shed, deck or fence there that blocks access. The survey will show exactly where the strip lies, so please check it before you plan any outbuildings. Call me with questions.',
          review: 'The professor looks for a plain-English definition, what Nia can and cannot do, a next step, and no empty reassurance.',
          after: 'That is an explanation a buyer can use. She will know what to do with her yard.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three parts of a commitment, and what does each one tell you?',
          example: 'A shows who and what land. B-I is what must be done before closing. B-II is what the policy will not cover.',
        },
      },
      { pause: 'Any questions about the commitment or the survey? Ask about the parts or how to explain one to a client.' },
      { say: 'Next time: the Closing Disclosure and closing day itself, where everything we have done comes together on paper.' },
    ],
    recap: [
      'A title commitment has Schedule A (who, what land, how much), B-I (requirements to complete) and B-II (exceptions not covered).',
      'Open liens and old mortgages are cleared with a payoff and a recorded release before closing.',
      'The lender\'s policy protects the bank. Only an owner\'s policy protects the buyer\'s ownership.',
      'Explain an exception in plain words: what it is, what it means, and what to do. A survey shows where things really sit.',
    ],
    words: [
      { term: 'title commitment', means: 'the title company\'s promise to insure, listing the terms, requirements and exceptions' },
      { term: 'exception', means: 'a matter the title policy will not cover, such as an easement' },
      { term: 'requirement', means: 'something that must be done before the policy is issued' },
      { term: "owner's policy", means: "title insurance that protects the buyer's ownership" },
      { term: 'lien', means: 'a legal claim on property as security for a debt' },
    ],
    homework: {
      deed: 'Read a sample title commitment and mark its three parts',
      how: "1. Search for \"sample ALTA title commitment\" and open a sample from a title company or state land title association.\n2. Find Schedule A, B-I and B-II. Note the page for each.\n3. Pick two exceptions from B-II and write each one in one plain sentence.\n4. Write who you would ask if an exception were unclear (title officer, attorney).\n5. Save the marked-up copy. This is practice reading, not advice for anyone.",
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 're101-12',
    title: 'On the job: the Closing Disclosure and closing day',
    minutes: 13,
    goals: [
      'Check a Closing Disclosure against the contract and the Loan Estimate',
      'State the three-business-day rule and what can restart it',
      'Spot and avoid wire fraud on closing day',
    ],
    steps: [
      {
        say: 'Closing week. Dev\'s loan is nearly done. Today his Closing Disclosure arrives, and your job is to read it with him, line by line.',
        board: {
          title: 'On the Job: Closing Week',
          lines: [
            'The Closing Disclosure and the Loan Estimate',
            'The three-business-day rule',
            'Checking it against the contract',
            'Wire fraud, and the closing-day checklist',
          ],
        },
      },
      { say: 'The Closing Disclosure, the CD, is a five-page form from the lender. It shows the final loan terms, costs and the cash Dev must bring.' },
      { say: 'An earlier form, the Loan Estimate, gave Dev early numbers when he applied. The CD is what those numbers became. You compare the two.' },
      {
        say: 'Federal rules give the buyer time to read. For most home loans, the lender must deliver the CD at least three business days before the closing.',
        board: {
          title: 'The three-day rule',
          lines: [
            'CD delivered at least 3 business days before closing',
            'For this rule, Saturdays count as business days',
            'Sundays and federal holidays do not',
            'Some big changes restart the three days',
          ],
        },
      },
      {
        check: {
          ask: 'Dev is handed the CD in person on a Monday. What is the earliest closing day, with no holidays?',
          replies: ['Monday', 'Thursday', 'Wednesday', 'Tuesday'],
          right: 1,
          why: 'Counting the three business days after Monday gives Tuesday, Wednesday and Thursday. Closing may happen on Thursday at the earliest.',
        },
      },
      { say: 'Why the rule exists: buyers used to meet their final numbers at the table, with pens in hand. Three days lets them read and ask.' },
      { say: 'A few changes restart the three days: the APR rising past a set limit, the loan product changing, or a prepayment penalty being added.' },
      { say: 'A smaller change, like a fee moving by a few dollars, does not restart the clock, but the CD is corrected and Dev sees it before signing.' },
      {
        say: 'Now check it. These are the items that tell you whether the CD matches the deal Dev expected.',
        board: {
          title: 'Check the CD',
          lines: [
            'Names and the property address are spelled right',
            'Loan amount and interest rate match the Loan Estimate',
            'Price, earnest money and seller credits match the contract',
            'Taxes and prorations look right',
            'Cash to close is close to the Loan Estimate',
          ],
        },
      },
      {
        lab: {
          title: 'Closing-week dry run',
          at: 1,
          intro: 'Come to the closing table. Gloria has Dev\'s Closing Disclosure and his Loan Estimate laid side by side. Walk through it with her.',
          steps: [
            {
              do: 'Compare the loan amount and rate',
              see: 'Loan amount: $220,000 on both. Interest rate: 6.5% on both. Good. If the rate had moved without a reason, you would call the lender now.',
            },
            {
              do: 'Compare the cash to close',
              ask: 'The Loan Estimate said about $48,000. The CD says $62,150. What is the right move?',
              replies: [
                'Sign, since the CD is the final form',
                'Ask the lender and escrow to explain the difference line by line before signing',
                'Cancel the loan at once',
              ],
              right: 1,
              why: 'Some change is normal, but a $14,000 jump needs an explanation. Ask now, while there is time. Do not sign what you do not understand.',
            },
            {
              do: 'Check a proration against the contract',
              see: 'The contract says the seller credits the buyer for unpaid taxes. The CD shows a $900 credit to the buyer. That matches what we worked out in the practice lesson.',
            },
            {
              do: 'Open the closing instructions email',
              ask: 'An email "from the title company" asks Dev to wire his cash to a new account number. What do you do?',
              replies: [
                'Wire it fast, since closing is tomorrow',
                'Call the title company at a number you already trust and confirm the instructions',
                'Reply to the email to check',
              ],
              right: 1,
              why: 'Wire fraud is common. Criminals send fake instructions. Always confirm by phone at a number you already had, never one in the email.',
            },
          ],
          record: 'In your own words: what are the first three things you check on a Closing Disclosure?',
          after: 'Nobody reads a CD for fun. That is why the ones who read it are the ones who catch mistakes.',
        },
      },
      {
        check: {
          ask: 'The Closing Disclosure shows the buyer\'s name as "Devon" but his ID says "Dev Marsh." What should happen?',
          replies: [
            'Nothing, since the name is close enough',
            'Have the lender and title company correct it before signing',
            'Sign and fix it afterward',
            'Change it by hand on the form',
          ],
          right: 1,
          why: 'Names on the closing papers must match the ID and the deed. A small error now can cloud the record later. Have the lender correct it before signing.',
        },
      },
      {
        solve: {
          title: 'Does the cash add up?',
          prompt: 'Price $275,000. Loan $220,000. Earnest money paid $5,500. Buyer closing costs $6,200. Seller credit toward costs $3,000. Tax credit from seller $900. What is the cash to close?',
          answer: 51800,
          unit: 'dollars',
          hints: [
            'Price minus loan is the down payment: $55,000.',
            'Then subtract the earnest money, add the costs, and subtract both credits.',
          ],
          solution: '$275,000 − $220,000 = $55,000. − $5,500 = $49,500. + $6,200 = $55,700. − $3,000 = $52,700. − $900 = $51,800.',
          after: 'Fifty-one thousand eight hundred. If the CD says anything else, you now know where to look.',
        },
      },
      { say: 'On closing day Dev brings a photo ID and his funds in the form the title company asked for. Wires or cashier\'s checks are usual.' },
      { say: 'Before closing comes a final walk-through, usually a day or two ahead, to confirm the home\'s condition and that agreed repairs are done.' },
      {
        say: 'Here is the closing-day checklist you give a client. A good agent sends it two days ahead.',
        board: {
          title: 'Client checklist',
          lines: [
            'Read the CD and ask questions by tomorrow',
            'Photo ID and the funds, as the title company said',
            'Confirm wire instructions by phone, never by email alone',
            'Final walk-through done, repairs checked',
            'Utilities and insurance set to start today',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would help a buyer check a Closing Disclosure and protect his money in the last week.',
          look: ['Loan Estimate', 'cash to close', 'three', 'wire'],
          model: 'Compare the CD to the Loan Estimate and the contract, ask about any change in cash to close, confirm the three-business-day wait, and verify wire instructions by phone at a known number.',
        },
      },
      { pause: 'Any questions about closing week? Ask about the CD, the timing, or what to do if something looks wrong.' },
      { say: 'That ends the work of the job. Next we begin your own project: a property file on a real home, built step by step.' },
    ],
    recap: [
      'The Closing Disclosure shows final loan terms and cash to close. Compare it with the Loan Estimate and the contract.',
      'It must reach the buyer at least three business days before closing; a few big changes restart that wait.',
      'Ask about any large change in cash to close before signing. A correct CD adds up on paper.',
      'Confirm wire instructions by phone at a number you already trust. Fake instructions are a common fraud.',
    ],
    words: [
      { term: 'Closing Disclosure', means: 'the five-page form that shows a home loan\'s final terms and costs' },
      { term: 'Loan Estimate', means: 'the early form that gives a borrower\'s expected loan terms and costs' },
      { term: 'APR', means: 'annual percentage rate: the yearly cost of a loan, with some fees included' },
      { term: 'walk-through', means: 'the buyer\'s last visit to check the home\'s condition before closing' },
      { term: 'wire fraud', means: 'a scam that tricks someone into wiring money to a criminal\'s account' },
    ],
    homework: {
      deed: 'Make a closing-week checklist for a buyer and read a sample CD',
      how: "1. Search for \"sample Closing Disclosure\" on the CFPB website and open the sample form.\n2. Find three numbers: loan amount, interest rate, cash to close.\n3. Write a one-page checklist for a buyer in the last week, using the lesson's board as a start.\n4. Add two lines of your own, such as what to do if the cash to close changes.\n5. Save the checklist. It is practice, not advice for a real buyer.",
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 're101-13',
    title: 'Your project, step 1: plan a property file',
    minutes: 12,
    goals: [
      'Choose one real home and set the question your file will answer',
      'List the five sections of a property file and where each fact comes from',
      'Set the rules and a schedule for four sittings of work',
    ],
    steps: [
      {
        say: 'This is your project. Over four lessons you will build a property file on one real home. When you finish, you will have something to show.',
        board: {
          title: 'Your Project: A Property File',
          lines: [
            'Step 1: plan it (today)',
            'Step 2: gather and compare',
            'Step 3: check and improve',
            'Step 4: finish and show it',
          ],
        },
      },
      { say: 'A property file is what a careful buyer\'s agent puts together before an offer. It answers one question: what do we really know about this house?' },
      { say: 'It uses everything from this class: what you own, the legal description, who does what, and how a sale moves toward closing.' },
      {
        say: 'Pick a home that is for sale or recently sold in your area. Use public information only. Choose one you can see from the street.',
        board: {
          title: 'Choosing the home',
          lines: [
            'For sale now, or sold in the last year',
            'A house or condo near where you live',
            'Visible from a public street',
            'Public sources only; never contact the owner',
          ],
        },
      },
      { say: 'Stay on public ground. You look at it from the sidewalk, you read public records, and you do not knock on the door or go onto the land.' },
      {
        say: 'The file has five sections. Each one comes from a place you already know how to look.',
        board: {
          title: 'The five sections',
          lines: [
            '1. The listing: price, size, days on market, photos',
            '2. County records: parcel number, taxes, legal description',
            '3. Three comparable sales, with price per square foot',
            '4. Costs and timeline: what a buyer would need',
            '5. Questions to ask before an offer',
          ],
        },
      },
      {
        check: {
          ask: 'Which source gives you the parcel number, tax amount and legal description for a home?',
          replies: [
            'The listing photos',
            'The county assessor or recorder website',
            'A neighbor',
            'The mortgage lender\'s app',
          ],
          right: 1,
          why: 'The county keeps the public record: parcel number, assessed value, tax bill and often the legal description. Many counties put it online for free.',
        },
      },
      { say: 'Comparable sales, comps, are recent sales of similar homes nearby. They tell you what buyers really paid, not just what sellers asked.' },
      { say: 'A good comp is recent, close, and similar in size and type. Use three, and write down why each one qualifies.' },
      {
        say: 'Section four is the buyer\'s cost and timeline. Think about the down payment, closing costs and the weeks from an accepted offer to closing.',
        board: {
          title: 'Costs and timeline',
          lines: [
            'Down payment: a percent of the price',
            'Closing costs: a rough percent, stated as an estimate',
            'Timeline: offer, inspection, appraisal, closing',
            'Say clearly that these are estimates',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice for a project home follows the rules we set?',
          replies: [
            'A home you saw on a listing site and viewed from the sidewalk',
            'A neighbor\'s home you toured by asking to come inside',
            'A home you entered through an unlocked gate',
            'A home you called the owner about, posing as a buyer',
          ],
          right: 0,
          why: 'Public listing, public records, public street. You never enter, pretend or contact an owner. The project is research, not a transaction.',
        },
      },
      { say: 'Why a plan at all? Because a project with no dates is a wish. One with four dates on a calendar is a job, and jobs get done.' },
      { say: 'Now plan your time. Four sittings, one for each step, about half an hour each. Put them on a calendar today.' },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write a short plan (60 to 140 words): the home you chose, the county source you will use, the comps you will find, and when you will finish each step.',
          starter: 'I will study a house and write about it.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names the county or the county records', uses: 'county' },
            { name: 'Mentions comps or comparable sales', uses: 'comps?\\b|comparable' },
            { name: 'Gives days or dates for the steps', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|this week|next week|by the end', flags: 'i' },
            { name: 'Says public information only', uses: 'public' },
          ],
          hints: [
            'Name the home by its street and say where you saw it listed.',
            'Say you will use public records from the county and three comps.',
            'Give each step a day, such as step 2 on Wednesday.',
          ],
          solution: 'My project home is a three-bedroom house on Elm Street that I saw listed on a public site and viewed from the sidewalk. I will use only public information. On Wednesday I will find its parcel number, taxes and legal description on the county assessor website. On Saturday I will find three comps sold nearby in the last six months and work out price per square foot. Next Monday I will check my numbers, and by the end of next week I will write a one-page summary.',
          review: 'The professor looks for a specific home, public sources only, the comps and county records named, and a day for each step.',
          after: 'A plan with days on it is a promise to yourself. You are far more likely to finish.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what question will your property file answer, and for whom?',
          example: 'What does a first-time buyer need to know about 14 Elm Street before making an offer?',
        },
      },
      { pause: 'Any questions about the plan, the home you chose, or the five sections? Ask now, before the work begins.' },
      { say: 'Next time you gather the facts and work the comps, so bring your plan.' },
    ],
    recap: [
      'A property file answers one question about one home, using public information only.',
      'Its five sections are the listing, county records, three comps, costs and timeline, and questions to ask.',
      'Stay on public ground: a home you can see from the street, records anyone can read, and no contact with the owner.',
      'Put four sittings on a calendar before you start.',
    ],
    words: [
      { term: 'property file', means: 'a collection of facts about one home, gathered before an offer' },
      { term: 'comp', means: 'a comparable sale: a recent sale of a similar home nearby' },
      { term: 'parcel number', means: 'the county\'s ID for one piece of land, used to find its records' },
      { term: 'assessed value', means: 'the value the county sets on a property for tax purposes' },
    ],
    homework: {
      deed: 'Choose your project home and write the one-page plan',
      how: "1. Pick a real home for sale or recently sold near you, from a public listing site, and view it only from a public street if you go.\n2. Save the listing page or write down its address, price, size, bedrooms and days on market.\n3. Find your county's assessor or recorder website and note the page where you will look it up.\n4. Write the plan in 60 to 140 words, with a day for each of the four sittings.\n5. Put the four sittings on your calendar. Save the plan.",
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 're101-14',
    title: 'Your project, step 2: gather the facts and work the comps',
    minutes: 13,
    goals: [
      'Pull a home\'s facts from a listing and from the county record',
      'Choose three fair comps and work their price per square foot',
      'Estimate a range for the home from the comps, and say what it leaves out',
    ],
    steps: [
      {
        say: 'Step two is doing. Today you collect the facts and work the numbers. Keep your plan next to you and tick off each part as you go.',
        board: {
          title: 'Step 2: Gather and Compare',
          lines: [
            'Fill in sections 1 and 2: listing and county',
            'Pick three comps',
            'Price per square foot',
            'An estimated range',
          ],
        },
      },
      { say: 'Start with the listing. Write down the price, the square feet, the bedrooms and baths, the year built, the lot size and the days on market.' },
      { say: 'Next, the county record. Look up the parcel. Write the assessed value, annual tax and legal description. Leave the owner\'s name out.' },
      { say: 'Now compare the two sources. The numbers often differ a little. County square footage can be older or measured differently.' },
      {
        say: 'Write your facts in a table so each one shows its source. If you cannot name the source, you cannot trust the fact.',
        board: {
          title: 'Fact table',
          lines: [
            'Fact | Value | Source',
            'Price | $ | listing, date seen',
            'Square feet | | listing and county',
            'Annual tax | $ | county record',
            'Legal description | | county record',
          ],
        },
      },
      {
        check: {
          ask: 'Your listing says 1,600 square feet and the county says 1,520. What should you do?',
          replies: [
            'Pick the bigger number',
            'Pick the smaller number',
            'Record both, name the sources, and flag the difference to check',
            'Ignore the county number',
          ],
          right: 2,
          why: 'Differences are findings, not nuisances. Record both with their sources and flag the gap. A buyer may need a measurement to settle it.',
        },
      },
      { say: 'Why does this matter? A buyer deciding on a $400,000 purchase deserves facts that each trace back to a named record.' },
      { say: 'Now comps. For a fair set, choose sales that closed in about the last six months, within a mile or so, and similar in size and type.' },
      {
        lab: {
          title: 'Choosing and working comps',
          at: 2,
          intro: 'Come to the wall of listings. I have pinned the recent sales near a sample home, 1,600 square feet. Pick the fair ones and work the numbers.',
          steps: [
            {
              do: 'Read the first comp',
              see: 'Comp 1: sold 2 months ago, half a mile away, 1,640 sq ft, $412,000. Price per square foot is $412,000 ÷ 1,640 = about $251.22.',
            },
            {
              do: 'Work out comp 2',
              ask: 'Comp 2 sold for $398,500 and has 1,550 sq ft. What is its price per square foot, to the nearest dollar?',
              replies: ['$251', '$257', '$263'],
              right: 1,
              why: '$398,500 ÷ 1,550 = $257.10, or about $257 a square foot.',
            },
            {
              do: 'Read comp 3',
              see: 'Comp 3: sold 4 months ago, 0.8 miles away, 1,700 sq ft, $430,000. Price per square foot is about $252.94.',
            },
            {
              do: 'Check a comp that does not fit',
              ask: 'A fourth sale is a 900 square foot condo, 5 miles away, 14 months ago. Do you use it?',
              replies: [
                'Yes, since more comps are better',
                'No, since it is a different type, far away and old',
                'Yes, but only if its price is high',
              ],
              right: 1,
              why: 'A comp must be recent, close and similar. A condo of a different size from a year ago tells you little about a house today.',
            },
          ],
          record: 'In your own words: what three tests does a sale have to pass to be a good comp?',
          after: 'Three honest comps beat ten loose ones. Write down why each one made the cut.',
        },
      },
      {
        say: 'Here is the pattern for the whole comps step. Follow it in order and you will not skip anything.',
        board: {
          title: 'Working the comps',
          lines: [
            '1. Price ÷ square feet for each comp',
            '2. Average the three results',
            '3. Multiply by the subject home\'s square feet',
            '4. Write a range, not one number',
          ],
        },
      },
      { say: 'Average the three price-per-square-foot figures. Then multiply by the subject home\'s size to estimate a value.' },
      {
        solve: {
          title: 'The comps\' average',
          prompt: 'The three comps are $251.22, $257.10 and $252.94 per square foot. What is the average price per square foot, to the nearest cent?',
          answer: 253.75,
          tolerance: 0.02,
          unit: 'dollars per sq ft',
          hints: [
            'Add the three numbers.',
            '761.26 divided by 3.',
          ],
          solution: '$251.22 + $257.10 + $252.94 = $761.26. ÷ 3 = $253.75 per square foot.',
        },
      },
      {
        solve: {
          title: 'Estimate the home',
          prompt: 'Use $254 per square foot for the subject home, which has 1,600 square feet. What is the estimated value?',
          answer: 406400,
          unit: 'dollars',
          hints: [
            'Multiply the size by the price per square foot.',
            '1,600 × 254.',
          ],
          solution: '1,600 × $254 = $406,400.',
          after: 'About $406,000. Treat it as a ballpark, never a promise.',
        },
      },
      {
        say: 'A comps estimate is a rough guide. It leaves out condition, updates, lot, and the little things that make one house worth more.',
        board: {
          title: 'What the estimate leaves out',
          lines: [
            'Condition and age of roof, heating, kitchen',
            'Lot size, view, noise, street',
            'Layout, bathrooms, garage',
            'A professional appraisal is the real value',
          ],
        },
      },
      { say: 'Be honest about the spread, too. If your three comps differ a lot, say so and look for a reason before you average them.' },
      { say: 'Say so in your file. A careful note beats a confident number. Write a range, such as plus or minus five percent, and name what you left out.' },
      {
        check: {
          ask: 'Which statement belongs in your file about a comps estimate?',
          replies: [
            'This home is worth exactly $406,400.',
            'Comps suggest about $386,000 to $427,000; condition and the lot were not weighed.',
            'The seller should lower the price.',
            'This home will rise in value next year.',
          ],
          right: 1,
          why: 'A range with its limits is honest. A single exact value, an opinion for the seller, or a prediction about the future is more than the comps can tell you.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you chose your comps and what your estimate does not tell a buyer.',
          look: ['recent', 'close', 'similar', 'condition'],
          model: 'I chose sales that were recent, nearby and similar in size and type. The estimate leaves out condition, lot, layout and updates, so it is a range and not a promise.',
        },
      },
      { pause: 'Any questions about the facts, the comps or the estimate? Ask now, because next time we check all of it.' },
    ],
    recap: [
      'Fill your file from the listing and the county record, and write each fact with its source.',
      'A fair comp is recent, close and similar in size and type. Use three, and say why.',
      'Estimate value as average price per square foot times size, and show it as a range with what it leaves out.',
    ],
    words: [
      { term: 'comparable sale', means: 'a recent sale of a similar home nearby, used to guide a value' },
      { term: 'price per square foot', means: 'a sale price divided by the home\'s square feet' },
      { term: 'subject property', means: 'the home being studied or valued' },
      { term: 'range', means: 'a low and a high estimate rather than one exact number' },
    ],
    homework: {
      deed: 'Fill sections 1 to 3 of your property file with real numbers',
      how: "1. Fill in a fact table for your project home from its listing: price, square feet, bedrooms, baths, year built, days on market.\n2. Add the county record facts: parcel number, assessed value, annual tax and the legal description.\n3. Find three comps from public sale records or a listing site's sold section (some states keep sale prices off public record). Write why each qualifies.\n4. Work each comp's price per square foot and the average.\n5. Estimate a range for your home and note what it leaves out. Save the table.",
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 're101-15',
    title: 'Your project, step 3: check it and make it better',
    minutes: 13,
    goals: [
      'Audit your own file for numbers, sources and fairness',
      'Find and fix the usual errors in a property file',
      'Fill sections 4 and 5: the buyer\'s costs, timeline and questions',
    ],
    steps: [
      {
        say: 'Step three is the one most people skip. You check your own work as if you had to defend it to a client or a bank.',
        board: {
          title: 'Step 3: Check and Improve',
          lines: [
            'Audit the numbers and sources',
            'Look for the usual errors',
            'Section 4: costs and timeline',
            'Section 5: questions to ask',
          ],
        },
      },
      { say: 'A reader will ask three things. Where did this number come from? Does it add up? Is it fair? Your audit answers each one before they ask.' },
      {
        say: 'Here is a short audit list. Go down it one line at a time and write what you find.',
        board: {
          title: 'The audit list',
          lines: [
            'Each number has a source and a date',
            'Math: redo every calculation a second way',
            'Sources agree, or the gap is flagged',
            'Comps: recent, close and similar',
            'No opinions about people or areas',
          ],
        },
      },
      { say: 'Auditing feels slower than building. It is not. A single wrong divisor can move a value by ten thousand dollars.' },
      { say: 'Redo each calculation a second way. If you divided, multiply back. If you added, add in the other order. A slip shows up at once.' },
      {
        lab: {
          title: 'Audit a draft file',
          at: 0,
          intro: 'Come to the demonstration table. A student left a draft property file. Find what is wrong, as a reviewer would.',
          steps: [
            {
              do: 'Compare the listing and county',
              ask: 'The listing says built 1998. The county says 1989. What is the right note in the file?',
              replies: [
                'Use 1998, since the listing is newer',
                'Show both with sources, and flag it to confirm',
                'Leave the year out',
              ],
              right: 1,
              why: 'Two public sources disagree. Show both and flag it. The year matters, for example because homes built before 1978 need the lead paint disclosure.',
            },
            {
              do: 'Check a comp',
              ask: 'One comp sold 14 months ago, in a different town. What do you do?',
              replies: ['Keep it', 'Replace it with a closer, more recent sale', 'Weight it more'],
              right: 1,
              why: 'It fails two of the three tests: recent and close. Replace it and note why.',
            },
            {
              do: 'Check the arithmetic',
              see: 'The draft says $430,000 ÷ 1,700 = $264. The real answer is about $253. The writer divided by the wrong number, 1,630. A second way, 253 × 1,700 = $430,100, would have caught it.',
            },
            {
              do: 'Read the tone',
              ask: 'The draft says, "This neighborhood is the best, and families like ours will love it." What is wrong?',
              replies: [
                'Nothing, since it is positive',
                'It is an opinion and it describes people, which can read as steering',
                'It is too short',
              ],
              right: 1,
              why: 'Stick to facts you can source. A claim about what kind of people live somewhere can steer. Say what you can show, such as the school district name.',
            },
          ],
          record: 'In your own words: which of those four errors do you think you are most likely to make, and how will you catch it?',
          after: 'Every one of those errors is common. An audit takes ten minutes and saves the whole file.',
        },
      },
      { say: 'Fairness needs checking too. Read your file once as the seller and once as the buyer. Does it treat both honestly?' },
      { say: 'Now fill section four, the buyer\'s costs and timeline. Use clearly labeled estimates, and give each one a source or an assumption.' },
      {
        say: 'Rough ranges are fine, if you say they are rough. Lenders, not you, give the real numbers.',
        board: {
          title: 'Costs and timeline',
          lines: [
            'Down payment: often 3% to 20% of price, by loan type',
            'Closing costs: often 2% to 5% of price (an estimate)',
            'Monthly: loan, taxes, insurance, and any HOA fee',
            'Timeline: about 30 to 45 days from offer to closing',
          ],
        },
      },
      {
        solve: {
          title: 'Taxes as a percent',
          prompt: 'The county annual tax bill is $5,200 and the listing price is $400,000. The tax is what percent of the price?',
          answer: 1.3,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Divide the tax by the price.',
            '5,200 ÷ 400,000 = 0.013. Turn it into a percent.',
          ],
          solution: '$5,200 ÷ $400,000 = 0.013, which is 1.3%.',
          after: '1.3 percent. A buyer should know that after a sale, taxes are sometimes reassessed, so the next bill may differ.',
        },
      },
      {
        check: {
          ask: 'The seller\'s tax bill is $5,200. Which note in the file is most careful?',
          replies: [
            'The buyer will pay $5,200 a year.',
            'The seller\'s tax is $5,200; the buyer\'s may differ if the county reassesses.',
            'Taxes are not worth mentioning.',
            'Taxes are always 1.3% of the price.',
          ],
          right: 1,
          why: 'Report what the record says, and flag the limits. Some counties reassess at sale, and rules differ by state, so the buyer\'s bill may be different.',
        },
      },
      { say: 'Mark your assumptions in the file in plain words, such as "closing costs assumed at 3% of price," so a reader can change them.' },
      { say: 'Section five is your questions. A good property file ends with the things you would ask before an offer, in order of importance.' },
      {
        say: 'Write each question for a specific person: the listing agent, the title officer, the lender or an inspector.',
        board: {
          title: 'Questions before an offer',
          lines: [
            'Listing agent: why is it for sale, and any offers so far?',
            'Seller\'s disclosure and any lead paint disclosure?',
            'Title officer: any liens or easements?',
            'Inspector: age and condition of roof and systems?',
          ],
        },
      },
      {
        check: {
          ask: 'You are asking about a liens or easements issue. Whom is it best to ask?',
          replies: ['The inspector', 'The title officer', 'The appraiser', 'The county tax collector alone'],
          right: 1,
          why: 'Liens and easements are title matters, so the title officer or a real estate attorney answers them. An inspector looks at condition.',
        },
      },
      {
        note: {
          prompt: 'Write the three most important questions a buyer should ask about your project home, and whom to ask.',
          example: 'Ask the listing agent why it has sat 41 days. Ask the title officer about easements. Ask an inspector about the roof.',
        },
      },
      { say: 'Questions are the mark of a careful file. They show the reader what you know and exactly what you still have to find out.' },
      { pause: 'Any questions about your audit, the costs, or the questions section? Ask now, because next time we finish.' },
    ],
    recap: [
      'Audit your own file: every number has a source, every calculation is redone a second way, and sources that disagree are flagged.',
      'Replace any comp that is not recent, close and similar. Keep opinions about people and areas out.',
      'Costs and timelines are labeled estimates; the lender gives the real figures.',
      'End with specific questions, each for the right person: agent, title officer, lender or inspector.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of your own work for errors, sources and fairness' },
      { term: 'reassessment', means: 'a county\'s new valuation of a property for tax purposes' },
      { term: 'assumption', means: 'a stated guess used in a calculation, such as a closing-cost percent' },
      { term: 'second way', means: 'redoing a calculation by a different route to catch mistakes' },
    ],
    homework: {
      deed: 'Audit your file with the list, fix every error and finish sections 4 and 5',
      how: "1. Go down the audit list line by line on your own file. Mark each line pass or fix.\n2. Redo every calculation a second way and write both results.\n3. Replace any comp that is not recent, close and similar.\n4. Write section 4: down payment range, closing-cost estimate, monthly costs and timeline, each labeled as an estimate.\n5. Write section 5: five questions, each for a named person. Save a copy of the corrected file.",
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 're101-16',
    title: 'Your project, step 4: finish it, show it, name it',
    minutes: 12,
    goals: [
      'Write a one-paragraph summary a busy reader can use',
      'Describe the project truthfully on a résumé and in an interview',
      'Choose the next steps toward a license and the next classes',
    ],
    steps: [
      {
        say: 'Last step. Your file has facts, comps and questions. Today you finish it so someone can read it in two minutes, and you can talk about it.',
        board: {
          title: 'Step 4: Finish and Show',
          lines: [
            'A one-paragraph summary at the top',
            'Assemble and share the file',
            'Résumé and interview',
            'What to learn next',
          ],
        },
      },
      { say: 'A busy reader, such as a client or a broker, reads the first paragraph and decides whether to go on. Put the answer there.' },
      {
        say: 'A good summary has the home, the key numbers, the one thing to watch, and the next step. Keep it plain.',
        board: {
          title: 'The summary paragraph',
          lines: [
            'The home: address, size, asking price',
            'Key numbers: comps range, taxes',
            'One thing to watch: a flagged gap or a risk',
            'The next step: who to ask what',
          ],
        },
      },
      { say: 'Keep each sentence to one fact. If a number has a source, say it, such as "per the county record."' },
      { say: 'Do not oversell. Never promise that a home is a bargain, that prices will rise, or that a buyer should or should not make an offer.' },
      {
        code: {
          title: 'The summary paragraph',
          kind: 'write',
          prompt: 'Write the top paragraph of your file (70 to 150 words) for a sample home: 14 Elm Street, 1,600 sq ft, asking $415,000, comps near $386,000 to $427,000, county tax $5,200. Include one thing to watch and a next step.',
          starter: '14 Elm Street is a great house and a good deal. You should make an offer soon.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Gives the asking price and comps range', uses: '\\$415,000' },
            { name: 'Mentions the comps', uses: 'comps?\\b|comparable' },
            { name: 'Mentions the county tax', uses: 'tax' },
            { name: 'Names a next step with a person', uses: 'ask|call|confirm|order' },
            { name: 'Makes no promise or advice to buy', lacks: 'great (house|deal)|good deal|should (make|buy)|will (rise|go up)|guarantee', flags: 'i' },
          ],
          hints: [
            'Lead with the home and the asking price, then the comps range.',
            'Add the county tax and one thing to watch, such as the gap between the asking price and the middle of the comps.',
            'End with a next step: who to ask what, such as the title officer about easements.',
          ],
          solution: '14 Elm Street is a 1,600 square foot house asking $415,000. Three recent nearby comps suggest a range of about $386,000 to $427,000, so the asking price sits in the upper half of that range. The county tax bill is $5,200 a year, though a new owner\'s bill may differ if the county reassesses. One thing to watch is the county\'s smaller square footage, which I have not yet confirmed. Next steps: ask the listing agent about the measurement and order a title commitment to check for easements.',
          review: 'The professor looks for the key numbers used correctly, one honest thing to watch, a next step naming who to ask, and no promises or advice to buy.',
          after: 'A reader can act on that in two minutes. That is what a file is for.',
        },
      },
      { say: 'Now assemble. Put the summary first, then your five sections, then your sources and the date. Save it as one document, and name it plainly.' },
      {
        check: {
          ask: 'Which is the best way to order the pages of your finished file?',
          replies: [
            'Summary first, then the sections, then sources and the date',
            'Sections first, summary last',
            'Photos first',
            'Sources first, summary hidden at the end',
          ],
          right: 0,
          why: 'Busy readers want the answer first. The details follow for those who want them, and sources and dates let anyone check you.',
        },
      },
      { say: 'The file is also a piece for a portfolio: a folder of work you can show an employer, a teacher or a broker when they ask what you can do.' },
      { say: 'Show it. Ask a person you trust, or a teacher, to read it and tell you what is unclear. Leave out the owner\'s name, and fix what they ask.' },
      {
        say: 'On a résumé, say exactly what you did, with numbers, and nothing you did not do.',
        board: {
          title: 'Résumé wording',
          lines: [
            'Good: "Built a 6-page property file on a listed home,',
            'using county records and three comps, with the price per',
            'square foot and a labeled estimate range."',
            'Not: "Licensed agent" or "Appraised a home"',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is truthful and strong for this project?',
          replies: [
            'Appraised homes for buyers and sellers',
            'Acted as a real estate agent for a buyer',
            'Built a 6-page property file on a listed home using county records and three comps',
            'Expert in real estate valuation',
          ],
          right: 2,
          why: 'It says what you did, with a number. An appraiser and an agent each need a license, and a student with one class should not claim either.',
        },
      },
      { say: 'Be ready for the question, "What would you do differently?" A real answer, such as checking the title first, shows you learned from it.' },
      { say: 'In an interview, tell it in three beats: what you did, what you found, and what you would do differently. Practice it once aloud.' },
      {
        say: 'Next steps. Real estate sales is licensed. Your state\'s real estate commission sets the course hours, exam and rules. They differ by state.',
        board: {
          title: 'Next steps',
          lines: [
            'Check your state real estate commission\'s website',
            'A pre-licensing course, then a state exam',
            'A sponsoring broker, to work under',
            'Here: RE 201 Finance, 202 Law, 203 Appraisal, 204 Sales',
          ],
        },
      },
      {
        explain: {
          ask: 'Explain in your own words, as you would in an interview: what did you do on this project, what did you find, and what would you change?',
          look: ['county', 'comps', 'found', 'change'],
          model: 'I built a property file on a real listed home using county records and three comps. I found the listing and county disagreed on size, and that the comps gave a range. Next time I would start with the title questions.',
        },
      },
      { pause: 'Any last questions about the project, a résumé line, or licensing? This is the time to ask.' },
    ],
    recap: [
      'Open the file with a short summary: the home, the key numbers, one thing to watch and the next step. Promise and advise nothing.',
      'Assemble the file with the summary first and the sources and date last, then have someone read it.',
      'On a résumé, say exactly what you did, with a number. Never claim a license or a job you do not have.',
      'To work in sales you need your state\'s license; RE 201 to 204 are the next classes here.',
    ],
    words: [
      { term: 'summary', means: 'a short opening paragraph with the key facts and the next step' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show' },
      { term: 'real estate commission', means: 'the state body that licenses agents and sets the rules' },
      { term: 'sponsoring broker', means: 'the licensed broker an agent works under' },
    ],
    homework: {
      deed: 'Finish your property file, have one person read it, and write your résumé line',
      how: "1. Write the summary paragraph at the top of your file: the home, the key numbers, one thing to watch, a next step. No advice to buy.\n2. Assemble it as one document: summary, five sections, then sources and the date. Name the file plainly.\n3. Ask one person to read it and tell you what is unclear. Fix two things.\n4. Write one truthful résumé line for the project, with a number, and say your three-beat interview story aloud once.\n5. Look up your state's real estate commission and write down the pre-licensing hours it requires.",
    },
  },
];

export const EXAM = [
  {
    ask: 'A seller wants to take the ceiling fan she installed, but the contract does not mention it. What is the usual result?',
    replies: [
      'It stays only if the buyer asks for it',
      'She may take it, since she paid for it',
      'It stays: a hardwired fan is normally a fixture and conveys',
      'It becomes the real estate agent\'s property',
    ],
    right: 2,
    why: 'A hardwired fixture is attached and fitted to the house, so it conveys unless the contract excludes it. Exclusions belong in writing.',
  },
  {
    ask: 'A tenant bolts a commercial oven to the floor of her leased bakery. When the lease ends, what is the usual rule?',
    replies: [
      'She may remove it if she repairs the damage, as it is a trade fixture',
      'It belongs to the landlord automatically',
      'It belongs to the next tenant',
      'It belongs to the county',
    ],
    right: 0,
    why: 'Items a tenant attaches for her trade are trade fixtures. She may remove them before the lease ends, and she must repair any damage.',
  },
  {
    ask: 'An owner leases her house for a year. In bundle-of-rights terms, what has she given up for that year?',
    replies: [
      'Nothing, a lease transfers no rights',
      'All her rights',
      'The right of disposition only',
      'The right of possession; she keeps the rest',
    ],
    right: 3,
    why: 'A lease passes possession to the tenant for a time. The owner still holds title and can sell, subject to the lease.',
  },
  {
    ask: 'A deed says "Lot 9, Block 2, Cedar Court Subdivision, Plat Book 7, page 18." Which method is this?',
    replies: ['Metes and bounds', 'Lot and block', 'Street address', 'Rectangular survey'],
    right: 1,
    why: 'A numbered lot and block on a recorded plat is lot and block. The plat book and page say where the official map is filed.',
  },
  {
    ask: 'How many acres are in the "S 1/2 of the NW 1/4 of Section 3"?',
    replies: ['160', '40', '80', '320'],
    right: 2,
    why: 'A section is 640 acres. The NW 1/4 is 160 acres. The south half of that is 80 acres.',
  },
  {
    ask: 'A buyer receives a signed, delivered deed but never records it. What is the main risk?',
    replies: [
      'The deed becomes void after a week',
      'A later buyer or lender might not know of her claim',
      'The seller keeps the property tax bill',
      'The buyer must pay the seller a second time',
    ],
    right: 1,
    why: 'Recording gives the world notice. Without it a later buyer or lender who does not know may be protected. Record promptly.',
  },
  {
    ask: 'Which neutral third party holds the buyer\'s earnest money and releases it only under the contract?',
    replies: ['The escrow holder', 'The listing agent', 'The appraiser', 'The buyer\'s agent'],
    right: 0,
    why: 'Escrow is a neutral party who holds money and documents until the conditions are met. An agent holds a deposit only in a trust account.',
  },
  {
    ask: 'The lender wants to confirm that a house is worth the loan. Who does it hire, and who actually pays?',
    replies: [
      'An inspector, paid by the seller',
      'A surveyor, paid by the county',
      'The listing agent, paid by escrow',
      'An appraiser, usually paid by the buyer',
    ],
    right: 3,
    why: 'The appraiser is independent and values the home for the lender. The buyer usually pays the fee. An inspector checks condition, not value.',
  },
  {
    ask: 'A home sells for $500,000 with a 5% commission, split evenly between brokerages. The agent keeps 60% of her brokerage\'s share. What does she earn?',
    replies: ['$12,500', '$15,000', '$7,500', '$25,000'],
    right: 2,
    why: '5% of $500,000 is $25,000. Half is $12,500 for her brokerage. 60% of $12,500 is $7,500.',
  },
  {
    ask: 'Annual taxes are $7,300 and a year is 365 days. The seller owned the house 90 days of the year; the buyer will pay the bill. What does the seller credit the buyer?',
    replies: ['$7,300', '$1,800', '$900', '$2,190'],
    right: 1,
    why: '$7,300 ÷ 365 = $20 a day. 90 days × $20 = $1,800 credited to the buyer, who will pay the whole bill.',
  },
  {
    ask: 'How many acres are in "the N 1/2 of the SW 1/4 of the SE 1/4 of Section 30"?',
    replies: ['40', '80', '20', '10'],
    right: 2,
    why: 'Section = 640 acres. The SE 1/4 is 160. The SW 1/4 of that is 40. The north half of that is 20 acres.',
  },
  {
    ask: 'Annual taxes are $5,475 and are unpaid. The seller owned the house 120 days of the year; the buyer will pay the bill. Using 365 days, what is the proration?',
    replies: [
      'The seller credits the buyer $1,800',
      'The buyer credits the seller $1,800',
      'The seller credits the buyer $5,475',
      'No credit is needed',
    ],
    right: 0,
    why: '$5,475 ÷ 365 = $15 a day. 120 days × $15 = $1,800. The bill is unpaid and the buyer will pay it all, so the seller credits the buyer.',
  },
  {
    ask: 'A home sells for $460,000 with a 4% commission, split evenly between brokerages. The agent keeps 70% of her brokerage\'s share. What does she earn?',
    replies: ['$9,200', '$12,880', '$18,400', '$6,440'],
    right: 3,
    why: '4% of $460,000 is $18,400. Half is $9,200 for her brokerage. 70% of $9,200 is $6,440.',
  },
  {
    ask: 'A buyer asks his agent, "Is this a good area for families like mine?" What is the careful answer?',
    replies: [
      'Say which neighborhoods have the right kind of people',
      'Point him to official sources, such as school and crime data, and let him decide',
      'Say yes, since she knows the area well',
      'Refuse to say anything about any area',
    ],
    right: 1,
    why: 'Steering violates fair housing law even when well meant. Give objective facts and official sources, and let the buyer judge.',
  },
  {
    ask: 'Which sale needs the federal lead paint pamphlet and disclosure?',
    replies: [
      'A house built in 1992',
      'Only a house with peeling paint',
      'A house built in 1968',
      'A house built in 2005',
    ],
    right: 2,
    why: 'The federal rule covers homes built before 1978, whether or not paint is peeling, because lead was banned from housing paint in 1978.',
  },
  {
    ask: 'In a title commitment, where would you find "Pay off and release the existing deed of trust before closing"?',
    replies: [
      'Schedule B-I, the requirements',
      'Schedule A',
      'Schedule B-II, the exceptions',
      'The survey',
    ],
    right: 0,
    why: 'B-I lists what must be done before the policy is issued, such as paying off and releasing an old loan. B-II lists matters the policy will not cover.',
  },
  {
    ask: 'An email "from the title company" tells a buyer to wire his cash to a new account number. What is the right move?',
    replies: [
      'Wire it at once because closing is tomorrow',
      'Reply to the email to confirm',
      'Call the lender and ask it to wire it',
      'Phone the title company at a number you already trusted and confirm the instructions',
    ],
    right: 3,
    why: 'Fake wire instructions are a common fraud. Confirm by phone at a number you already had, never one from the email.',
  },
  {
    ask: 'A buyer is handed the Closing Disclosure in person on a Tuesday. With no holidays, what is the earliest closing day?',
    replies: ['Tuesday', 'Friday', 'Thursday', 'Wednesday'],
    right: 1,
    why: 'Three business days after Tuesday are Wednesday, Thursday and Friday. For this rule Saturdays count too, but Friday is the earliest.',
  },
  {
    ask: 'For a project property file, which sale is the best comp for a 1,600 square foot house?',
    replies: [
      'A 950 square foot condo sold 14 months ago, 6 miles away',
      'A 3,400 square foot house sold last month, 2 miles away',
      'A 1,640 square foot house sold 2 months ago, half a mile away',
      'The seller\'s asking price for another house',
    ],
    right: 2,
    why: 'A good comp is recent, close and similar in size and type. An asking price is not a sale.',
  },
  {
    ask: 'Which is the most truthful résumé line for a student who built a property file from county records and comps?',
    replies: [
      'Built a property file on a listed home using county records and three comps',
      'Appraised homes for buyers',
      'Worked as a licensed agent on a purchase',
      'Predicted home prices for clients',
    ],
    right: 0,
    why: 'It says exactly what he did. Appraising and selling need licenses, and predicting prices is a claim nobody can support.',
  },
];

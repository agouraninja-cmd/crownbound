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
];

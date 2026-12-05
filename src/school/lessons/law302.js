// LAW 302 — Property. Professor Gideon Vanterpool, the Deed Room in the
// Chancery at Gavelrock (stations: the demonstration table, with the bundle of
// sticks; the signing table, with Rosalind the notary). What ownership is — the
// bundle of rights and the estates in land; sharing land — co-owners, landlords
// and tenants; selling land — contract, deed, title and recording; and the
// limits on land — easements, covenants and zoning. Real property, American law
// as it is today; rules that differ by state are said to. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law302-1',
    title: 'What ownership is: the bundle of rights and estates',
    minutes: 13,
    goals: [
      'Explain ownership as a bundle of rights that can be split up',
      'Tell a fee simple from a life estate, and name the future interests',
      'Say what a fixture is, and how land is acquired',
    ],
    steps: [
      {
        say: 'Welcome to LAW 302. I’m Professor Vanterpool. Property is the oldest part of the law of things. We begin with the plainest question: what is owning?',
        board: {
          title: 'LAW 302 · Lesson 1: What Ownership Is',
          lines: [
            'Real property and personal property',
            'The bundle of rights',
            'Estates: how long ownership lasts',
            'Fixtures, and how land is acquired',
          ],
        },
      },
      { say: 'Say you own a house. What do you own? The building, the soil under it, the yard, and the space above it, within reason. That’s real property.' },
      { say: 'Personal property is everything movable: your bike, your laptop. Real property is land and what is attached to it. This class is about land.' },
      {
        say: 'Lawyers picture ownership as a bundle of sticks, like the one on the demonstration table. Each stick is a right.',
        board: {
          title: 'The bundle of rights',
          lines: [
            'Possess it    ·   Use it',
            'Keep others out    ·   Sell it',
            'Give it away    ·   Lease it',
            'Leave it in a will',
            'An owner can hand over one stick and keep the rest',
          ],
        },
      },
      { say: 'A lease hands the tenant possession and use, for a time. You keep the rest. An easement hands over one narrow stick. Ownership is not all or nothing.' },
      { say: 'The law doesn’t just ask what you own. It asks for how long. That is an estate: the size of your ownership in time.' },
      {
        say: 'The biggest estate is the fee simple absolute. It lasts forever; you can sell it, give it or will it. A deed “to Ana” is presumed to give her one.',
        board: {
          title: 'Estates in land',
          lines: [
            'Fee simple absolute: forever; sell, give or will it',
            'Life estate: lasts for a person’s life, then ends',
            'Future interests: who gets it next',
            '   remainder: goes to a named person when it ends',
            '   reversion: comes back to the grantor',
          ],
        },
      },
      { say: '“To Ana for life, then to Ben.” Ana holds a life estate. Ben holds a remainder: a right to the land when Ana dies. It waits.' },
      { say: '“To Ana for life” and nothing more: when she dies, the land returns to the grantor or the grantor’s heirs. That’s a reversion.' },
      { say: 'A life tenant can use the land and take its rents, but can’t commit waste: damage that spoils the land’s value for the one who comes next.' },
      {
        check: {
          ask: 'A deed reads, “To my sister Lena for life, then to my nephew Omar.” Lena dies. Who owns the land?',
          replies: ['The grantor', 'Lena’s heirs', 'Omar — his remainder takes effect', 'The state'],
          right: 2,
          why: 'Lena held a life estate, which ended at her death. Omar held the remainder, so the land passes to him. A life estate can’t be passed on by will past its owner’s life.',
        },
      },
      {
        lab: {
          title: 'The bundle of sticks',
          at: 0,
          intro: 'Come over to the demonstration table. The bundle of sticks is here. Let’s hand some sticks out and see what the owner keeps.',
          steps: [
            {
              do: 'Pick up the bundle',
              see: 'Seven sticks, each marked: possess, use, exclude, sell, give, lease, will. Held together in one hand, they are a fee simple absolute: all the rights, forever.',
            },
            {
              do: 'Lease the house to a tenant',
              ask: 'Maria leases her house to Ted for a year. Which sticks does Ted hold, and which does Maria keep?',
              replies: ['Ted holds possession and use for the year; Maria keeps ownership and the right to sell', 'Ted holds everything for the year', 'Ted holds nothing; a lease is just a promise'],
              right: 0,
              why: 'A lease passes possession and use for a time. Maria still owns the land, and can sell it, subject to the lease. Ownership splits across people and across time.',
            },
            {
              do: 'Give the power company one stick',
              ask: 'Maria lets the utility run power lines across her back yard. What has she handed over?',
              replies: ['The whole bundle', 'A single stick, a limited right to use her land', 'Nothing; it is only a favor'],
              right: 1,
              why: 'A right to use another’s land for one purpose is an easement. It’s one stick. Maria keeps all the rest, and we study easements in Lesson 4.',
            },
            {
              do: 'Sell the whole bundle',
              see: 'Maria hands the full bundle to a buyer. The buyer holds every stick Maria had: a fee simple, if she had one. A seller can pass on no more than she owns.',
            },
          ],
          record: 'In your own words: why is “bundle of sticks” a better picture of ownership than “owning a thing”?',
          after: 'Whenever someone says “I own it,” ask which sticks, for how long, and who holds the others.',
        },
      },
      { say: 'What counts as land? Things attached to it that are meant to stay: fixtures. A built-in dishwasher goes with the house. A freestanding couch does not.' },
      { say: 'Courts ask: how firmly is it attached, was it made for this place, did the owner mean it to stay? A seller may exclude an item in the contract.' },
      { say: 'How do people come to own land? Buying, a gift, inheriting — or adverse possession: using land long enough that the law gives it to you.' },
      {
        say: 'Adverse possession surprises people. It rests on the idea that land should be used, and old claims should end. A squatter must meet every element.',
        board: {
          title: 'Adverse possession',
          lines: [
            'Actual possession: he really uses it',
            'Open and notorious: the owner could see it',
            'Exclusive: not shared with the owner or the public',
            'Hostile: without the owner’s permission',
            'Continuous for the statutory period — 5 to 30 years, by state',
          ],
        },
      },
      {
        solve: {
          title: 'Who holds the life estate?',
          prompt: 'A deed reads: “To Dara for life, then to Eli, and if Eli has died, to Fran.” Dara is alive and Eli is alive. Who holds the life estate right now? Type her name.',
          answer: 'Dara',
          accept: ['dara'],
          hints: [
            'A life estate lasts for someone’s life. Whose life is named in “for life”?',
            'The person the land is given to “for life” holds the life estate now.',
          ],
          solution: 'The land is given “to Dara for life,” so Dara holds the life estate. Eli holds a remainder, waiting for Dara’s death; Fran’s interest only takes effect if Eli has died by then.',
          after: 'You’ve read a grant the way a title lawyer does: who holds it now, and who is waiting.',
        },
      },
      {
        check: {
          ask: 'A neighbor has put a shed on a corner of your land and used it for 3 years. Does it become his by adverse possession?',
          replies: ['Yes — three years is always enough', 'Yes, if he paid taxes on it', 'Yes — a permanent shed makes the land his at once', 'Probably not yet — the period is usually far longer, and he must meet every element'],
          right: 3,
          why: 'Statutory periods run from about 5 to 30 years, often 10 to 20. He must also be open, hostile, exclusive and continuous. Three years almost never gets there.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between a fee simple and a life estate?',
          look: ['forever', 'life', 'ends', 'remainder'],
          model: 'A fee simple lasts indefinitely and can be sold, given or left in a will. A life estate lasts only for a person’s life and then ends, and the land goes to a remainder holder or back to the grantor.',
        },
      },
    ],
    recap: [
      'Ownership is a bundle of rights: possess, use, exclude, sell, give, lease, will. One stick can go to someone else while the owner keeps the rest.',
      'An estate is ownership measured in time. A fee simple is forever; a life estate ends at a death. Remainders and reversions say who comes next.',
      'Fixtures go with the land. Land is acquired by purchase, gift, inheritance, or adverse possession, which needs every element for years.',
    ],
    words: [
      { term: 'real property', means: 'land and what is permanently attached to it' },
      { term: 'bundle of rights', means: 'the picture of ownership as many separate rights that can be split up' },
      { term: 'fee simple absolute', means: 'the largest estate: ownership that lasts forever and may be sold, given or willed' },
      { term: 'life estate', means: 'ownership that lasts for a person’s life and then ends' },
      { term: 'remainder', means: 'a future right to the land, held by a named person, once an earlier estate ends' },
      { term: 'reversion', means: 'the right of the grantor to take the land back when an estate ends' },
      { term: 'fixture', means: 'an item attached to land or a building in a way that makes it part of the property' },
      { term: 'adverse possession', means: 'gaining title by openly using land, without permission, for the full legal period' },
    ],
    homework: {
      deed: 'Look up one property record and read its owner and description',
      how: 'Search “[your county] property search” or “assessor.” Look up any address, your own or a landmark. Write down the owner, the lot’s legal description, and the date of its last sale. Say how it passed: sale, gift or inheritance. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law302-2',
    title: 'Sharing land: co-owners, landlords and tenants',
    minutes: 14,
    goals: [
      'Tell joint tenancy from tenancy in common, and what survivorship does',
      'Name the kinds of lease and the landlord’s main duties',
      'Say why a landlord can’t just change the locks',
    ],
    steps: [
      {
        say: 'Last time we split a bundle in time. Today we split it among people. Two ways: owners who share, and a landlord and tenant who divide it.',
        board: {
          title: 'LAW 302 · Lesson 2: Sharing Land',
          lines: [
            'Co-owners: tenancy in common and joint tenancy',
            'Survivorship: who takes a dead owner’s share',
            'Leases: the kinds, and what a landlord owes',
            'Evictions, subleases and assignments',
          ],
        },
      },
      { say: 'Two siblings inherit a farm. Four friends buy a cabin. When more than one person owns land together, the law asks how they hold it.' },
      {
        say: 'There are two common ways. They differ in one big place: what happens when a co-owner dies.',
        board: {
          title: 'Two ways to co-own',
          lines: [
            'Tenancy in common: separate shares, equal or not',
            '   each may sell or will his share; no survivorship',
            'Joint tenancy: equal shares, with survivorship',
            '   when one dies, the others take his share',
            '   needs words of survivorship; else, a tenancy in common',
          ],
        },
      },
      { say: 'In both, each owner may use the whole property. Nobody owns a corner. If they can’t agree, any co-owner can ask a court to partition: divide or sell.' },
      { say: 'Survivorship is why people choose joint tenancy: no will, no probate for that share. The cost is that you can’t leave your share to anyone else.' },
      { say: 'But one joint tenant can break it alone. If she sells her share, the buyer is a tenant in common, and the rest stay joint tenants among themselves.' },
      {
        say: 'Worked once by me. A, B and C are joint tenants, a third each. A sells to D. D is a tenant in common with a third. Then B dies.',
        board: {
          title: 'Worked: breaking a joint tenancy',
          lines: [
            'Start:  A, B, C — joint tenants, 1/3 each',
            'A sells to D:  D has 1/3 as a tenant in common',
            '   B and C are still joint tenants of the other 2/3',
            'B dies:  C takes B’s share by survivorship',
            'End:  C owns 2/3, D owns 1/3',
          ],
        },
      },
      {
        solve: {
          title: 'Four friends, one sale, one death',
          prompt: 'E, F, G and H own a cabin as joint tenants, a quarter each. E sells his share to J. Then F dies. What percent of the cabin does G now own? Give a number.',
          answer: 37.5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['37.5%', '37 1/2', '3/8'],
          hints: [
            'E’s sale makes J a tenant in common with 25 percent. F, G and H are still joint tenants of the other 75 percent.',
            'When F dies, G and H share the 75 percent equally between them. What is half of 75?',
          ],
          solution: 'E sells, so J holds 25% as a tenant in common. F, G and H stay joint tenants of 75%. When F dies, G and H keep it together, 37.5% each. J’s 25% is untouched.',
          after: 'Survivorship works only among the joint tenants who remain. A buyer outside the tenancy never gets it.',
        },
      },
      {
        solve: {
          title: 'A share left in a will',
          prompt: 'A owns 50 percent of a lot, and B and C own 25 percent each, all as tenants in common. A dies and leaves her share by will to her niece, N. The lot later sells for $240,000. How much does N receive?',
          answer: 120000,
          unit: 'dollars',
          accept: ['$120,000', '120000.00'],
          hints: [
            'A tenant in common can leave her share in a will. N steps into A’s 50 percent.',
            'N’s share is 50 percent of $240,000.',
          ],
          solution: 'There is no survivorship among tenants in common, so A’s 50% share passes under her will to N. N gets 50% of $240,000 = $120,000. B and C get $60,000 each.',
          after: 'That’s the difference: in a joint tenancy B and C would have taken A’s share, not her niece.',
        },
      },
      { say: 'In some states, spouses can hold as tenants by the entirety: survivorship, and neither spouse can sell the property alone.' },
      { say: 'Now landlord and tenant. A lease is both a contract and a transfer of the right to possess for a time. The tenant holds a leasehold estate.' },
      {
        say: 'Leases come in four shapes. How a tenancy ends depends on which one it is.',
        board: {
          title: 'Kinds of tenancy',
          lines: [
            'Term of years: a fixed end date; ends by itself',
            'Periodic: month to month; ends on proper notice',
            'At will: ends whenever either side wants',
            'Holdover: staying past the end of the lease',
            'In most states, a lease over a year must be in writing',
          ],
        },
      },
      {
        lab: {
          title: 'A lease at the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind is about to notarize a lease. Let’s read it as a tenant should.',
          steps: [
            {
              do: 'Read the term',
              see: '“This lease runs from August 1 through July 31.” That’s a term of years. It ends by itself on July 31, with no notice needed. A “month to month” lease would run until someone gave notice.',
            },
            {
              do: 'Read the repair clause',
              ask: 'In January the heat dies and the landlord ignores repeated requests. What does the law generally give the tenant?',
              replies: ['Nothing; a lease is a lease', 'An implied warranty of habitability: a livable home, with remedies by state', 'Only the right to leave without notice'],
              right: 1,
              why: 'In most states, a residential landlord impliedly promises a livable home: heat, water, safety. Remedies vary by state, from repair-and-deduct to rent withholding to suit. Check your state.',
            },
            {
              do: 'Read the late-rent clause',
              ask: 'The tenant is five days late. The landlord changes the locks while she is at work. Is that allowed?',
              replies: ['Yes — he owns the building', 'Generally no — most states require a court eviction, not self-help', 'Yes, if the lease says so'],
              right: 1,
              why: 'Self-help eviction — lockouts, shutting off utilities — is barred in most states. The landlord must file for eviction and win in court, even when the tenant truly owes rent.',
            },
            {
              do: 'Read the sublet clause',
              see: 'An assignment hands over the whole remaining lease. A sublease passes only part, and the new tenant answers to the first tenant. Either way the first tenant usually stays liable to the landlord.',
            },
          ],
          record: 'In your own words: why can’t a landlord simply lock out a tenant who hasn’t paid?',
          after: 'Rosalind stamps the page. A notary vouches for the signer, not the lease. You’ve read it for what it really does.',
        },
      },
      {
        check: {
          ask: 'A tenant moves out in month 3 of a 12-month lease and stops paying. In most states, what must the landlord do about the empty unit?',
          replies: ['Nothing; the tenant owes all the rent', 'Make reasonable efforts to re-rent it, which reduces what the tenant owes', 'Keep it empty so the tenant pays full rent', 'Sell it right away'],
          right: 1,
          why: 'Most states require a landlord to mitigate: try reasonably to re-rent. Rent from a new tenant lowers what the old tenant owes. A few states differ, so check yours.',
        },
      },
      { say: 'State statutes control security deposits: a size limit, and a deadline to return it with an itemized list. Normal wear and tear can’t be charged.' },
      { say: 'The tenant owes rent and reasonable care, with no waste. Landlords must also give notice before entering, in most states.' },
      {
        check: {
          ask: 'Two brothers own land as tenants in common, 60 and 40 percent. The 60 percent brother dies, leaving all to his wife. Who holds his share?',
          replies: ['The surviving brother', 'The state', 'His wife, under the will', 'It is split between them'],
          right: 2,
          why: 'Tenants in common have no survivorship, so a share passes under the owner’s will. His wife takes it and becomes a co-owner with the brother.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how does a joint tenancy differ from a tenancy in common when an owner dies?',
          look: ['survivorship', 'will', 'share', 'others'],
          model: 'In a joint tenancy the survivors take the dead owner’s share automatically, and it can’t be left by will. In a tenancy in common there’s no survivorship, so the share passes by will or by inheritance.',
        },
      },
    ],
    recap: [
      'Co-owners may each use the whole. Joint tenants take by survivorship; tenants in common may will their shares. Any co-owner may seek partition.',
      'A sale by one joint tenant breaks the survivorship link for that share: the buyer is a tenant in common.',
      'A lease is a contract and a transfer of possession. Landlords owe a livable home, can’t lock a tenant out, and in most states must try to re-rent.',
    ],
    words: [
      { term: 'tenancy in common', means: 'co-ownership in separate shares, with no survivorship; shares can be sold or willed' },
      { term: 'joint tenancy', means: 'co-ownership in equal shares with survivorship' },
      { term: 'survivorship', means: 'the surviving joint tenants take a dead owner’s share automatically' },
      { term: 'partition', means: 'a court order dividing co-owned land, or selling it and splitting the money' },
      { term: 'leasehold', means: 'a tenant’s right to possess land or a home for a limited time' },
      { term: 'warranty of habitability', means: 'a residential landlord’s implied promise that the home is livable' },
      { term: 'assignment', means: 'a tenant’s transfer of the whole remaining lease to someone else' },
      { term: 'sublease', means: 'a tenant’s transfer of part of the lease, keeping some right in it' },
    ],
    homework: {
      deed: 'Read a lease and find five things your state’s law decides',
      how: 'Take a real lease (yours, a friend’s, or a sample from your state attorney general). Find the term, the deposit, repairs, entry and ending clauses. Then look up your state’s security deposit return deadline and write it next to the lease. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law302-3',
    title: 'Selling land: contract, deed, title and recording',
    minutes: 14,
    goals: [
      'Follow a home sale from contract to closing to deed to recording',
      'Tell a warranty deed from a quitclaim deed',
      'Say how recording protects a buyer, and what title insurance is for',
    ],
    steps: [
      {
        say: 'You’ve been in a lease. Now the biggest deal many people ever sign: buying a home. It’s a short road with a few key stops.',
        board: {
          title: 'LAW 302 · Lesson 3: Selling Land',
          lines: [
            'The contract and its contingencies',
            'The deed, and three kinds of promise in it',
            'Title, title insurance and recording',
            'Closing: who pays what',
          ],
        },
      },
      { say: 'First, a contract. A land sale must be in a signed writing: the statute of frauds from Contracts. It names the parties, the land and the price.' },
      { say: 'The buyer usually pays earnest money, a good-faith deposit. At closing it counts toward the price.' },
      { say: 'Many contracts let the seller keep the earnest money if the buyer backs out for no reason. That’s liquidated damages, from Contracts.' },
      {
        say: 'Buyers protect themselves with contingencies: conditions that let them walk away, deposit back, if they aren’t met. These are the usual ones.',
        board: {
          title: 'Common contingencies',
          lines: [
            'Financing: the buyer gets a mortgage',
            'Inspection: the house passes, or repairs are agreed',
            'Appraisal: it’s valued at least at the price',
            'Title: the seller can deliver clear ownership',
          ],
        },
      },
      {
        check: {
          ask: 'A buyer’s contract is “contingent on financing.” The bank denies the loan on time, and she cancels. What happens to her earnest money?',
          replies: ['The seller keeps it', 'It’s split in half', 'It goes to the real estate agent', 'She generally gets it back — the condition failed'],
          right: 3,
          why: 'A contingency is a condition, as in Contracts. When it fails, her duty to close never arises. She isn’t in breach, and she can generally recover her deposit.',
        },
      },
      { say: 'Most buyers borrow. A mortgage is a loan secured by the land: if the borrower stops paying, the lender can foreclose, selling the land to collect.' },
      { say: 'The seller must deliver marketable title: one a reasonable buyer would accept, free of serious doubts and liens. If she can’t, the buyer may cancel.' },
      { say: 'Then the title search: someone checks the public records back through the chain of title, every owner and every lien, easement or claim.' },
      { say: 'Title insurance covers hidden defects a search missed: a forged deed, an unknown heir. Lenders require a policy; the buyer’s own is optional.' },
      {
        say: 'At closing, the seller delivers a deed, the buyer pays, and any loan funds. The deed is the document that actually transfers the land.',
        board: {
          title: 'A valid deed needs',
          lines: [
            'A writing, signed by the grantor (the seller)',
            'The parties named, and a legal description of the land',
            'Words of conveyance: “I hereby convey…”',
            'Delivery and acceptance',
            'To be recorded: usually a notary’s acknowledgment',
          ],
        },
      },
      { say: 'Three kinds of deed differ in the promises they carry. They all pass title, but they protect the buyer very differently.' },
      {
        say: 'Here is the ladder of promises, from most to least.',
        board: {
          title: 'Three deeds',
          lines: [
            'General warranty: promises about the whole history of title',
            'Special warranty: only for the seller’s own time as owner',
            'Quitclaim: no promises; passes whatever the seller has',
            'A quitclaim from someone with nothing gives nothing',
          ],
        },
      },
      {
        lab: {
          title: 'A deed at the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has a deed ready to be stamped. We’ll check it before she does.',
          steps: [
            {
              do: 'Read the deed’s opening',
              see: '“I, Walter Pryce, grantor, for $250,000 do hereby convey to Elena Ruiz, grantee, the land described below …” Parties, words of conveyance, and a legal description follow.',
            },
            {
              do: 'Check the signature line',
              ask: 'The signature line for the seller is blank. Is the deed good?',
              replies: ['Yes — it names him', 'No — a deed must be signed by the grantor', 'Yes, if the buyer signs'],
              right: 1,
              why: 'A deed must be in writing and signed by the grantor. Without the seller’s signature, no title passes, however clear the rest.',
            },
            {
              do: 'Ask Rosalind about her stamp',
              see: 'She stamps it. “That’s the acknowledgment. I verified his ID and that he signed willingly. Most county recorders won’t accept a deed without one. The stamp doesn’t make the title good.”',
            },
            {
              do: 'Read the deed’s type',
              ask: 'The deed says “quitclaim.” What does the buyer get?',
              replies: ['Whatever interest Walter has, with no promise that it’s good', 'A promise that the title is perfect', 'Nothing at all'],
              right: 0,
              why: 'A quitclaim passes the seller’s interest, whatever it is, with no warranties. It’s common between relatives, but risky for a stranger’s sale.',
            },
          ],
          record: 'In your own words: why does a buyer want a warranty deed, and what does a quitclaim not promise?',
          after: 'A deed is only as good as the seller’s title. That’s why buyers insist on a title search, title insurance, and a warranty deed.',
        },
      },
      { say: 'Last stop: recording. The deed is filed with the county recorder. A recording act protects buyers who record against earlier deeds that weren’t.' },
      {
        check: {
          ask: 'O sells to A, who doesn’t record. O then sells to B, who pays, has no notice of A’s deed, and records. Under a notice rule, who wins?',
          replies: ['A — first in time, always', 'B — he paid, lacked notice, and recorded', 'Neither — the court splits it', 'O keeps the land'],
          right: 1,
          why: 'Recording acts protect the later bona fide purchaser: one who pays and has no notice. B wins. A would have been safe by recording at once, which is why buyers record the day they close.',
        },
      },
      {
        solve: {
          title: 'Prorating the taxes',
          prompt: 'A home’s annual property tax is $3,650, and this year’s bill is not yet paid. The seller owned the home January 1 through March 31 (90 days). At closing, the seller owes her share of the tax. Use 365 days a year. What does she owe?',
          answer: 900,
          unit: 'dollars',
          accept: ['$900', '900.00'],
          hints: [
            'First find the tax per day: $3,650 ÷ 365.',
            'That is $10 a day. She owned it 90 days, so 90 × $10.',
          ],
          solution: '$3,650 ÷ 365 = $10 a day. The seller owned the home for 90 days, so she owes 90 × $10 = $900, usually as a credit to the buyer at closing.',
          after: 'Closings are full of small prorations like this: taxes, rent, utilities. A closing statement lists each one.',
        },
      },
      {
        solve: {
          title: 'Cash to close',
          prompt: 'A buyer purchases a $300,000 home with a 20 percent down payment. She already paid $6,000 in earnest money, which counts toward the down payment. Closing costs are $4,500. How much cash does she bring to closing?',
          answer: 58500,
          unit: 'dollars',
          accept: ['$58,500', '58500.00'],
          hints: [
            'The down payment is 20 percent of $300,000. Subtract the earnest money already paid.',
            '$60,000 − $6,000 = $54,000. Then add the closing costs.',
          ],
          solution: 'Down payment: 0.20 × $300,000 = $60,000. Less earnest money paid: $60,000 − $6,000 = $54,000. Add closing costs of $4,500: $58,500.',
          after: 'A lender’s Closing Disclosure shows the exact number days ahead. Read it carefully, line by line.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does a buyer record her deed, and what could happen if she doesn’t?',
          look: ['record', 'notice', 'later buyer', 'protect'],
          model: 'Recording puts the world on notice that she owns the land. If she doesn’t, the seller might sell again to a later buyer who pays and has no notice, and under a recording act that buyer could win.',
        },
      },
    ],
    recap: [
      'A sale starts as a signed contract with earnest money and contingencies. A failed contingency lets the buyer cancel and usually get the deposit back.',
      'A deed must be signed by the grantor, name the parties and land, and be delivered. A warranty deed makes promises; a quitclaim makes none.',
      'The deed is recorded at the county office. Recording acts protect a later buyer who pays without notice, and title insurance covers hidden defects.',
    ],
    words: [
      { term: 'earnest money', means: 'a deposit with the buyer’s offer, applied to the price at closing' },
      { term: 'contingency', means: 'a condition in the contract that lets the buyer cancel if it fails' },
      { term: 'chain of title', means: 'the line of owners and transfers of a piece of land through the records' },
      { term: 'warranty deed', means: 'a deed in which the seller promises the title is good' },
      { term: 'quitclaim deed', means: 'a deed that passes whatever interest the seller has, with no promises' },
      { term: 'recording', means: 'filing a deed in the county records so the world has notice of it' },
      { term: 'bona fide purchaser', means: 'a buyer who pays value and has no notice of an earlier claim' },
      { term: 'title insurance', means: 'insurance against hidden defects in the title that a search missed' },
    ],
    homework: {
      deed: 'Find a sample deed for your state and label its parts',
      how: 'Search “[your state] warranty deed form” on a county recorder or state bar site. Label the grantor, grantee, legal description, words of conveyance, signature and notary acknowledgment. Say which kind of deed it is. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law302-4',
    title: 'Limits on land: easements, covenants and zoning',
    minutes: 14,
    goals: [
      'Say what an easement is, how one is created, and how it ends',
      'Explain how a covenant can bind a later owner',
      'Say what zoning does, and when a regulation becomes a taking',
    ],
    steps: [
      {
        say: 'Even a fee simple isn’t unlimited. Neighbors, deeds and the government all take sticks out of the bundle. Today: three kinds of limits.',
        board: {
          title: 'LAW 302 · Lesson 4: Limits on Land',
          lines: [
            'Easements: a right to use someone else’s land',
            'Covenants: promises that run with the land',
            'Zoning: the government’s rules for use',
            'Takings: when regulation costs money',
          ],
        },
      },
      { say: 'An easement is a right to use another person’s land for a limited purpose. The owner keeps the land and the right to use it in other ways.' },
      {
        say: 'Easements arise in four main ways. Most are written, but some are not.',
        board: {
          title: 'How an easement arises',
          lines: [
            'Express: in a deed or written agreement',
            'Implied from prior use: a use that existed when land was split',
            'Necessity: a landlocked lot needs a way out',
            'Prescription: open, hostile use for the statutory period',
          ],
        },
      },
      { say: 'Two kinds, by who benefits. Appurtenant: serves a neighboring parcel and goes with it. In gross: serves a person or company, like a utility.' },
      { say: 'An easement is not a license. A license is just permission, and can be pulled back. An easement is a real interest in land and lasts.' },
      { say: 'Easements end by written release, by merger when one person owns both parcels, or by abandonment shown by clear intent. Not using it isn’t enough.' },
      {
        check: {
          ask: 'A lot has no access to any road. Its seller split it off from a larger parcel and said nothing about a way out. What may the buyer have?',
          replies: ['An easement by necessity across the seller’s remaining land', 'Nothing; no written easement exists', 'A license that can be revoked', 'Full ownership of the neighbor’s drive'],
          right: 0,
          why: 'When land is split and one part is landlocked, courts imply an easement by necessity across the other part. It ends when the necessity does.',
        },
      },
      { say: 'Next, covenants: promises about how land will be used. A rule in a subdivision, like “no fences over four feet,” is a typical one.' },
      {
        say: 'A covenant can bind a later owner who never signed it, if it runs with the land: a writing, intent to bind successors, and a tie to land use.',
        board: {
          title: 'A covenant that runs with the land',
          lines: [
            'In a writing, usually in the recorded deed or declaration',
            'The makers meant it to bind later owners',
            'It touches and concerns the land’s use',
            'The buyer has notice (it is recorded)',
            'Enforced by court order, or by damages',
          ],
        },
      },
      { say: 'The notice usually comes from the recorded documents. An owners association enforces a covenant, often by a court order, an injunction.' },
      {
        check: {
          ask: 'A recorded declaration says a subdivision’s homes must be earth-toned. You buy there and paint yours bright pink. Can the association enforce it?',
          replies: ['No — you never signed it', 'Probably yes — the covenant runs with the land and was recorded', 'No — only the government enforces such rules', 'Yes, but only against the first owner'],
          right: 1,
          why: 'A recorded covenant on land use binds later owners with notice, even if unsigned. A covenant that discriminates by race, religion or another protected trait is illegal and unenforceable.',
        },
      },
      {
        lab: {
          title: 'Sticks held by others',
          at: 0,
          intro: 'Come over to the demonstration table. The bundle is back. This time, look at the sticks that other people hold in your land.',
          steps: [
            {
              do: 'Find the neighbor’s stick',
              ask: 'Your neighbor’s deed gives him a right to use a strip of your land as a driveway to the road. What is that?',
              replies: ['An appurtenant easement', 'A covenant', 'A license'],
              right: 0,
              why: 'It benefits his parcel and goes with it: an appurtenant easement, created by an express grant. It binds you and later owners of your land.',
            },
            {
              do: 'Find the neighborhood’s stick',
              ask: 'You must keep fences under four feet by a rule in the recorded subdivision documents. What is that?',
              replies: ['An easement in gross', 'A restrictive covenant', 'Adverse possession'],
              right: 1,
              why: 'A recorded promise about land use that runs with the land is a covenant, here a restriction. An easement gives someone a right to use your land, not a rule for you.',
            },
            {
              do: 'Find the city’s stick',
              ask: 'Your house was built in 1950. The city later rezones your block commercial, and bans houses. May you keep living there?',
              replies: ['No — you must leave at once', 'Only if you pay a fee every year', 'Generally yes — a legal nonconforming use may continue'],
              right: 2,
              why: 'A use that was lawful before the zoning change is usually allowed to continue as a nonconforming use, “grandfathered.” It may be limited if you expand or abandon it.',
            },
            {
              do: 'Read the Fifth Amendment',
              see: '“… nor shall private property be taken for public use, without just compensation.” That is eminent domain: when the government takes land for public use, it must pay for it.',
            },
          ],
          record: 'In your own words: how is a covenant different from an easement?',
          after: 'Easements give others a right to use your land. Covenants and zoning set rules for how you use it. Together they trim the bundle.',
        },
      },
      {
        say: 'Zoning is the city’s rulebook for land use. It rests on the police power: protecting health, safety and welfare. The Supreme Court upheld it in 1926.',
        board: {
          title: 'Zoning in short',
          lines: [
            'Zones: residential, commercial, industrial, mixed',
            'Rules: use, height, lot size, setback (distance from the line)',
            'Variance: an exception for real hardship',
            'Special use permit: allowed with conditions',
            'Rezoning: a legislative change to the map',
          ],
        },
      },
      { say: 'A regulation can be a taking too. A rule that goes too far, wiping out nearly all a land’s value, may require just compensation.' },
      { say: 'Say an oddly shaped lot has no room to build under the setback rule. The owner asks the zoning board for a variance, given only for real hardship.' },
      {
        code: {
          title: 'Advise the buyer',
          kind: 'write',
          prompt: 'A buyer finds a recorded utility easement across the back of a lot she wants to buy, and she planned a shed there. In three to five sentences, say what the easement is, whether it binds her, and what it means for the shed.',
          starter: 'The easement is not my problem.',
          tests: [
            { name: 'Names the easement', uses: 'easement', flags: 'i' },
            { name: 'Says it is recorded or in the records', uses: 'record', flags: 'i' },
            { name: 'Says it binds her or runs with the land', uses: 'bind|bound|runs with the land|run with the land', flags: 'i' },
            { name: 'Mentions the shed or building', uses: 'shed|build|structure', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 120 words', words: [35, 120] },
          ],
          hints: [
            'Say what an easement is: a right for someone else, here the utility, to use part of the land.',
            'Because it’s recorded, it binds later owners. Then say what that means for a shed in the strip.',
          ],
          solution: 'The easement is a recorded right for the utility company to use a strip of the lot, here for its lines. Because it is recorded and runs with the land, it binds any later owner, including the buyer. She likely cannot build a shed in the strip, because the utility may need access, and could make her remove it. She should ask a title company for the easement’s exact location and terms before she buys.',
          review: 'A good answer says an easement is another party’s right to use part of her land, that recording and running with the land bind her, and that a shed in the strip could be removed. Credit for advising her to check the easement’s location first.',
          after: 'That’s real advice a title lawyer gives every day: read the recorded burdens before you buy.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: when does a government rule about land become a taking that requires payment?',
          look: ['compensation', 'public use', 'value', 'regulation'],
          model: 'The Fifth Amendment requires just compensation when government takes private property for public use. A regulation can be a taking if it goes too far, such as wiping out nearly all of a land’s value.',
        },
      },
    ],
    recap: [
      'An easement is a right to use another’s land: express, implied, by necessity or prescription. Unlike a license, it’s a real interest in land.',
      'A covenant runs with the land if it is written, meant to bind successors, tied to land use, and the buyer has notice.',
      'Zoning limits use under the police power, with variances. A taking, by eminent domain or a rule that goes too far, needs just compensation.',
    ],
    words: [
      { term: 'easement', means: 'a right to use another person’s land for a limited purpose' },
      { term: 'appurtenant easement', means: 'an easement that benefits a neighboring parcel and passes with it' },
      { term: 'easement in gross', means: 'an easement that benefits a person or company, like a utility' },
      { term: 'license', means: 'revocable permission to use land; not an interest in the land' },
      { term: 'covenant', means: 'a promise about land use that can bind later owners if it runs with the land' },
      { term: 'zoning', means: 'a government’s rules on how land in each area may be used and built on' },
      { term: 'variance', means: 'an exception to a zoning rule granted for real hardship' },
      { term: 'taking', means: 'government seizure of property, by eminent domain or a rule that goes too far, requiring payment' },
    ],
    homework: {
      deed: 'Find the zoning for an address and read its main rules',
      how: 'Search “[your city] zoning map” and look up your address or a family member’s. Write down its zone, two uses allowed, and one rule such as a setback or height limit. Say whether a shed or a fence would be allowed. 20 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law302-5',
    title: 'Practice: reading a grant like a title lawyer',
    minutes: 13,
    goals: [
      'Read any simple grant with three questions and name every interest in it',
      'Catch the common mistakes: reversion for remainder, waste, permission',
      'Sort the facts of an adverse possession claim into its elements',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the parts. Now you use them, the way a title lawyer reads a deed. Every grant gets the same three questions, in the same order.',
        board: {
          title: 'LAW 302 · Lesson 5: Reading a Grant',
          lines: [
            '1. Who has possession right now?',
            '2. What ends that estate?',
            '3. Who is next, and what can they do meanwhile?',
            'Read slowly: every word of a grant matters',
          ],
        },
      },
      { say: 'Worked case. The deed says, “To Ana for life, then to Ben and his heirs.” Question one: who may live there today? Ana. She holds a life estate.' },
      {
        say: 'Question two: what ends her estate? Her death. Question three: who is next? Ben. He holds a remainder, and it is a fee simple.',
        board: {
          title: 'Worked: To Ana for life, then to Ben and his heirs',
          lines: [
            'Ana: life estate. She has possession now.',
            'Ben: remainder in fee simple. He waits.',
            'Ana dies: Ben takes possession as full owner',
            'Nothing comes back to the grantor',
          ],
        },
      },
      { say: '“And his heirs” sounds like a gift to Ben’s children. It isn’t. Those old words mean a fee simple. Today “to Ben” alone does the same.' },
      { say: 'Ben’s remainder is a real interest today. He can sell it, mortgage it or leave it in a will. What he can’t do is move in before Ana dies.' },
      {
        say: 'Three mistakes I see every year. Keep them in front of you whenever you read a grant.',
        board: {
          title: 'Three common mistakes',
          lines: [
            'Calling the grantor’s own future right a remainder',
            '   (a remainder goes to someone else; a reversion comes back)',
            'Forgetting that a life tenant can commit waste',
            'Missing permission: use with permission is not hostile',
          ],
        },
      },
      { say: 'Mistake one in action. “To Dee for life,” and nothing more. Who holds the right to the land afterward? The grantor. That is a reversion.' },
      {
        check: {
          ask: 'A deed reads, “To Dee for life.” Nothing else is said. What does the grantor hold while Dee is alive?',
          replies: ['A remainder', 'A reversion', 'Nothing', 'A fee simple in possession'],
          right: 1,
          why: 'The grantor gave only a life estate, so the land comes back at Dee’s death. A right that returns to the grantor is a reversion. A remainder goes to someone else.',
        },
      },
      { say: 'A life tenant may live there or rent it out. She may not strip the timber or tear down the house. That’s waste, and the next holder can sue.' },
      {
        check: {
          ask: 'Ivy holds a life estate. She rents the house to a tenant for a year and keeps the rent. Has she committed waste?',
          replies: ['Yes, renting is always waste', 'Yes, only the remainder holder may collect rent', 'No, but she must share half the rent', 'No, a life tenant may use and rent the land if she doesn’t spoil its value'],
          right: 3,
          why: 'Using and renting is part of a life tenant’s rights. Waste means spoiling the land’s value. Her tenant’s lease ends when her life estate does.',
        },
      },
      { say: 'Fixtures need the same care. Ask three things: how firmly is it attached, was it made for this place, and what did the owner mean?' },
      {
        check: {
          ask: 'A seller wants to take a custom bookcase she bolted to the wall and built to fit the alcove. The contract is silent. Who keeps it?',
          replies: ['The buyer; it is probably a fixture and goes with the house', 'The seller, always', 'Whoever got there first', 'Neither; it is thrown out'],
          right: 0,
          why: 'It is bolted, made for the space, and she meant it to stay. That points to a fixture. A seller who wants to keep an item should say so in the contract.',
        },
      },
      {
        say: 'Adverse possession is a checklist too. List the five elements, then find the one that fails. If any one fails, the claim fails.',
        board: {
          title: 'Sorting facts into elements',
          lines: [
            'Actual · Open · Exclusive · Hostile · Continuous',
            'Fact: owner said, “Sure, use it for now.” Not hostile.',
            'Fact: fenced and mowed for 7 years of a 10-year period',
            '   Elements met so far; 3 more years needed',
          ],
        },
      },
      { say: 'Permission is the usual spoiler. A tenant, a guest or a neighbor who was told yes is not hostile. The clock does not run on permitted use.' },
      {
        solve: {
          title: 'Counting the years',
          prompt: 'In Ray’s state the period is 15 years. A neighbor has openly fenced and mowed a strip of Ray’s land, with no permission, for 9 years. If nothing changes, how many more years until the period is met?',
          answer: 6,
          unit: 'years',
          hints: [
            'The period is the total time needed. Some of it has already run.',
            'Subtract the years already passed from 15.',
          ],
          solution: '15 − 9 = 6 more years, if every element keeps being met. If Ray gave permission or sued in that time, the claim could fail.',
          after: 'Ray’s best move is not to wait. A written objection or a lawsuit before the period ends stops the claim.',
        },
      },
      { say: 'Now write like a title lawyer. Read the grant, answer the three questions, and keep it short enough for a busy supervising attorney.' },
      {
        code: {
          title: 'A title note',
          kind: 'write',
          prompt: 'A deed reads, “To Rosa for life, then to Sam and his heirs.” In two to five sentences, say what Rosa holds, what Sam holds, and who has possession now.',
          starter: 'Rosa owns it.',
          tests: [
            { name: 'Names the life estate', uses: 'life estate', flags: 'i' },
            { name: 'Names the remainder', uses: 'remainder', flags: 'i' },
            { name: 'Mentions Rosa and Sam', uses: 'Rosa[\\s\\S]*Sam|Sam[\\s\\S]*Rosa' },
            { name: 'Says who has possession now', uses: 'possess|until|now|lives', flags: 'i' },
            { name: 'Two to five sentences', sentences: [2, 5] },
            { name: '25 to 90 words', words: [25, 90] },
          ],
          hints: [
            'Start with Rosa: what estate does “for life” give her, and what does that let her do?',
            'Then Sam: his right waits until Rosa dies. Say what kind of interest that is.',
          ],
          solution: 'Rosa holds a life estate, so she has possession and use of the land for as long as she lives. Sam holds a remainder in fee simple, which becomes his possession when Rosa dies. Until then Rosa has possession and Sam waits, though he may sell or will his interest.',
          review: 'A good answer says Rosa holds a life estate with present possession, and Sam a remainder (in fee simple) that takes effect at her death. It should not call Sam’s interest a reversion.',
          after: 'That is a real title note. A supervising attorney can act on it in a minute.',
        },
      },
      {
        say: 'To check your own work, reread the grant and underline every limiting word. Each one draws a boundary around somebody’s rights.',
        board: {
          title: 'Checking a grant reading',
          lines: [
            'Underline: for life · then · and his heirs',
            'Name each person and the interest they hold',
            'Who has possession today? And after each death?',
            'Can’t say it in one sentence? Reread the grant',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three questions of a grant reading in your own words, then make up one grant of your own and answer them.',
          example: 'Who has it now? What ends it? Who is next? “To Mo for life, then to Nia”: Mo has a life estate, Nia a remainder.',
        },
      },
    ],
    recap: [
      'Read every grant with three questions: who has possession now, what ends that estate, and who is next.',
      'A remainder goes to someone else; a reversion comes back to the grantor. A life tenant may use and rent the land but may not commit waste.',
      'For adverse possession, list the five elements and find the one that fails. Permission defeats hostility, and the clock needs the full period.',
    ],
    words: [
      { term: 'grant', means: 'the words in a deed that give an interest in land to someone' },
      { term: 'life tenant', means: 'the person who holds a life estate' },
      { term: 'waste', means: 'damage by a life tenant that spoils the land’s value for those who come next' },
      { term: 'words of limitation', means: 'words in a grant, like “and his heirs,” that say how large an estate is' },
      { term: 'element', means: 'one part of a legal test that must be proved' },
    ],
    homework: {
      deed: 'Read five grants with the three questions, one of them a real deed',
      how: '1. Write five short grants of your own on paper, such as “To Lee for life, then to Max,” and answer the three questions for each. 2. Find a real recorded deed for any public address in your county’s online records, or a sample deed from a county or state bar site. 3. Copy its granting clause and say what interest it gives. 4. Keep the page. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law302-6',
    title: 'Practice: shares, sale money and security deposits',
    minutes: 13,
    goals: [
      'Divide sale money among co-owners, costs first',
      'Sort a landlord’s deposit deductions into allowed and not allowed',
      'Track joint tenants through sales and deaths without losing anyone',
    ],
    steps: [
      {
        say: 'Last lesson was a grant. Today is arithmetic: who gets what when co-owners sell, and what a landlord may keep from a deposit.',
        board: {
          title: 'LAW 302 · Lesson 6: Shares and Deposits',
          lines: [
            'Step 1: find what there is to divide',
            'Step 2: take out the costs of the sale first',
            'Step 3: apply each owner’s share to what is left',
            'Check: the shares add back up to the total',
          ],
        },
      },
      { say: 'Worked case. Tom, Uma and Val own a lot as tenants in common: 50, 30 and 20 percent. It sells for $200,000 and the sale costs $10,000.' },
      {
        say: 'Costs come off the top. Then each takes a percentage of what is left. $190,000 is divided, not $200,000.',
        board: {
          title: 'Worked: dividing sale money',
          lines: [
            '$200,000 price − $10,000 costs = $190,000',
            'Tom 50% = $95,000',
            'Uma 30% = $57,000',
            'Val 20% = $38,000    Check: 95 + 57 + 38 = 190',
          ],
        },
      },
      { say: 'The usual slip is forgetting the costs and handing out the whole price. The shares must add up to the money that is actually there.' },
      { say: 'Money can also move between co-owners before a sale. A co-owner who overpays the taxes or the mortgage can usually ask the others to chip in.' },
      { say: 'That right is called contribution. The law calls it fair: the others get the benefit of land that stays out of tax default.' },
      {
        check: {
          ask: 'Three equal tenants in common own a lot. Mia pays the whole $6,000 tax bill. What may she generally do?',
          replies: ['Nothing; each pays only for her own use', 'Take the other owners’ shares of the land', 'Seek $2,000 from each of the other two', 'End the co-ownership by herself'],
          right: 2,
          why: 'A co-owner who pays more than her share generally may seek contribution from the others for their shares: $6,000 ÷ 3 = $2,000 each. State rules differ in the details.',
        },
      },
      {
        solve: {
          title: 'Four owners, one sale',
          prompt: 'Four tenants in common hold 40, 30, 20 and 10 percent. The land sells for $250,000 and the sale costs are $15,000. How much does the 30 percent owner receive?',
          answer: 70500,
          unit: 'dollars',
          accept: ['$70,500', '70500.00'],
          hints: [
            'Take out the costs first: $250,000 − $15,000.',
            'Then 30 percent of what is left.',
          ],
          solution: '$250,000 − $15,000 = $235,000. 30% of $235,000 = 0.30 × 235,000 = $70,500.',
          after: 'Notice the order: take out the costs, divide, then check that the shares add back up.',
        },
      },
      { say: 'Deposits next. State law usually controls them. Some states cap the deposit at one or two months’ rent. Check yours.' },
      { say: 'Read the lease’s deposit clause, then the statute. Where they conflict, the statute usually wins. A lease can’t waive a tenant’s statutory rights.' },
      {
        say: 'A landlord may keep a deposit for unpaid rent and damage beyond normal wear and tear. Sort each item into one pile or the other before you add.',
        board: {
          title: 'Sorting a deposit',
          lines: [
            'May deduct: unpaid rent, a hole in a door, a large stain',
            'May not deduct: faded paint, worn carpet, small nail holes',
            'Wear and tear: what ordinary living does over time',
            'Many states: an itemized list and a return deadline',
          ],
        },
      },
      {
        solve: {
          title: 'The deposit refund',
          prompt: 'A tenant paid a $1,500 deposit. After three years the landlord lists: unpaid rent $400, a hole punched in a door $120, repainting faded walls $350, and carpet worn thin by walking $600. Normal wear is not chargeable. What refund is due?',
          answer: 980,
          unit: 'dollars',
          accept: ['$980', '980.00'],
          hints: [
            'Which items are wear and tear? Those can’t be charged.',
            'Only the rent and the door count: $400 + $120. Subtract from $1,500.',
          ],
          solution: 'Faded paint and worn carpet are normal wear, so they can’t be charged. The allowed items are $400 + $120 = $520. $1,500 − $520 = $980.',
          after: 'The landlord who sends an itemized list with receipts rarely ends up in court.',
        },
      },
      {
        check: {
          ask: 'After four years a landlord wants to charge for repainting faded walls and for a coin-sized burn in the counter. Which charge is generally allowed?',
          replies: ['Both; the tenant caused all of it', 'Neither; both are ordinary wear', 'The repainting only', 'The counter burn only'],
          right: 3,
          why: 'Faded paint after four years is normal wear. A burn is damage beyond ordinary use. The landlord may charge the actual repair cost, not necessarily a full replacement.',
        },
      },
      { say: 'One more drill, because the order of events matters. Every sale and every death changes who is still tied to whom.' },
      {
        say: 'The trick is to redraw the owners after every event. Never try to hold the whole story in your head.',
        board: {
          title: 'Track the owners after each event',
          lines: [
            'Start: A, B, C, D joint tenants, 25% each',
            'A sells to E: E has 25% in common; B, C, D joint for 75%',
            'B dies: C and D are joint for 75%',
            'C and D hold 37.5% each; E still holds 25%',
          ],
        },
      },
      {
        solve: {
          title: 'On your own: who is left?',
          prompt: 'W, X, Y and Z own as joint tenants, 25 percent each. W sells to V. Then X sells to U. Then Y dies. What percent does Z now own?',
          answer: 50,
          unit: 'percent',
          accept: ['50%', '1/2'],
          hints: [
            'After the two sales, who is still a joint tenant with whom?',
            'Y and Z hold 50 percent together. When Y dies, Z takes Y’s share.',
          ],
          solution: 'W’s buyer V and X’s buyer U are tenants in common with 25% each. Y and Z remain joint tenants of 50%. When Y dies, Z takes it all: 50%.',
          after: 'Survivorship works only inside the joint tenancy that is left. Buyers outside it never get it.',
        },
      },
      {
        say: 'To check co-owner math, add up the percentages after every step. If they don’t total 100, you dropped someone.',
        board: {
          title: 'Checking co-owner math',
          lines: [
            '1. Do the shares total 100% after every event?',
            '2. Did you take out costs before dividing?',
            '3. Did a buyer from a joint tenant come in “in common”?',
            '4. Did survivorship run only among joint tenants left?',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you tell wear and tear from damage when a landlord charges a deposit?',
          look: ['normal', 'ordinary', 'damage', 'deposit'],
          model: 'Normal wear and tear is what ordinary living does over time, like faded paint or worn carpet, and the landlord can’t charge for it. Damage goes beyond ordinary use, like a hole or a burn, and may come out of the deposit.',
        },
      },
    ],
    recap: [
      'To divide sale money, take out the costs first, then apply each share, then check that the shares add back to the total.',
      'A co-owner who pays more than her share of taxes or the mortgage can generally seek contribution from the others.',
      'A landlord may deduct unpaid rent and real damage but not normal wear and tear. After each sale or death, redraw who is still a joint tenant.',
    ],
    words: [
      { term: 'contribution', means: 'a co-owner’s right to be repaid by the others for paying more than her share' },
      { term: 'proceeds', means: 'the money left from a sale after costs' },
      { term: 'security deposit', means: 'money a tenant gives a landlord to cover rent owed or damage at the end' },
      { term: 'normal wear and tear', means: 'the decline in a home from ordinary living, which a landlord can’t charge for' },
      { term: 'itemized list', means: 'a written list of each deduction and its cost' },
    ],
    homework: {
      deed: 'Look up your state’s deposit rules and write two deposit problems',
      how: '1. Search “[your state] security deposit law” and use the attorney general’s or a legal aid page. 2. Write down any cap on the deposit, the deadline to return it, and what the landlord must send. 3. Write two original deposit problems like today’s, with numbers, and solve both. 4. Keep the page. About 25 minutes.',
      link: 'https://www.lawhelp.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law302-7',
    title: 'Practice: closing math and the recording race',
    minutes: 14,
    goals: [
      'Prorate a bill that straddles the closing day',
      'Work out a seller’s net proceeds and a buyer’s cash to close',
      'Tell the race, notice and race-notice rules apart on one set of facts',
    ],
    steps: [
      {
        say: 'In Lesson 3 you walked the road to closing. Today you do the numbers on the closing statement and settle who wins when two deeds collide.',
        board: {
          title: 'LAW 302 · Lesson 7: Closing Math and Recording',
          lines: [
            'Every line is a credit or a charge to buyer or seller',
            'Proration: split a bill by the days each side owned',
            'Seller’s net: price minus everything she owes',
            'Test: money in equals money out',
          ],
        },
      },
      { say: 'A proration splits a bill that runs across the closing day. Find the daily amount, then give each side the days it owned the house.' },
      { say: 'Worked case. A tenant paid $1,500 rent on June 1 for a 30-day June. The buyer takes over the rental on June 21 and owns that day.' },
      {
        say: 'The seller collected all the rent, but she owned the house only 20 of the 30 days. She credits the buyer for the other 10.',
        board: {
          title: 'Worked: prorating June rent',
          lines: [
            '$1,500 ÷ 30 days = $50 a day',
            'Seller owns June 1–20: 20 days = $1,000, hers',
            'Buyer owns June 21–30: 10 days = $500',
            'Seller credits the buyer $500 at closing',
          ],
        },
      },
      { say: 'The trap is the closing day. Contracts say which side owns it. Count it for one side only, and read the contract before you count.' },
      { say: 'Prorations use a daily rate. Some contracts count a 360-day year or 30-day months. Use whichever the contract names, for both sides.' },
      {
        solve: {
          title: 'Prorating rent',
          prompt: 'A buyer takes over a rental on the 11th of a 30-day month, and owns the 11th. The tenant paid $1,800 rent on the 1st. What credit does the seller owe the buyer?',
          answer: 1200,
          unit: 'dollars',
          accept: ['$1,200', '1200.00'],
          hints: [
            'Daily rent: $1,800 ÷ 30. The buyer owns the 11th through the 30th. How many days is that?',
            '20 days at $60 a day.',
          ],
          solution: '$1,800 ÷ 30 = $60 a day. The buyer owns the 11th through the 30th: 20 days. 20 × $60 = $1,200 credit to the buyer.',
          after: 'The seller already holds the whole month’s rent, so the credit moves the buyer’s share to the buyer.',
        },
      },
      {
        check: {
          ask: 'The seller has already collected rent for days after the closing date. What is the usual fix on the closing statement?',
          replies: ['The buyer owes the seller', 'Rent is never prorated', 'The tenant refunds the buyer', 'The seller credits the buyer for those days'],
          right: 3,
          why: 'Money for days the buyer will own belongs to the buyer. The seller credits it at closing, so the buyer doesn’t chase the tenant.',
        },
      },
      { say: 'Now the seller’s side. Her net proceeds are what is left after she pays off her loan, her costs and any credits she owes the buyer.' },
      {
        say: 'Work down the column, one subtraction at a time, and don’t skip a line.',
        board: {
          title: 'Seller’s net proceeds',
          lines: [
            'Sale price',
            '− mortgage payoff',
            '− agent commission and other seller costs',
            '− credits to the buyer (prorations, repairs)',
            '= net proceeds, paid to the seller',
          ],
        },
      },
      {
        solve: {
          title: 'The seller’s net',
          prompt: 'A home sells for $350,000. The seller’s mortgage payoff is $210,000, the commission is 5 percent of the price, other seller costs are $3,500, and the seller credits the buyer $900 in prorated tax. What are her net proceeds?',
          answer: 118100,
          unit: 'dollars',
          accept: ['$118,100', '118100.00'],
          hints: [
            'The commission is 5% of $350,000, which is $17,500.',
            '$350,000 − 210,000 − 17,500 − 3,500 − 900.',
          ],
          solution: 'Commission: 0.05 × 350,000 = 17,500. Net = 350,000 − 210,000 − 17,500 − 3,500 − 900 = $118,100.',
          after: 'On a real closing statement every one of these lines is printed, so the seller can follow the money.',
        },
      },
      { say: 'The buyer’s side again, with a seller credit. A seller may agree to pay part of the buyer’s closing costs. That lowers the buyer’s cash.' },
      {
        solve: {
          title: 'On your own: the buyer’s cash',
          prompt: 'A buyer purchases a $240,000 home with 10 percent down. She paid $4,000 earnest money, closing costs are $5,000, and the seller credits $3,000 toward them. How much cash does she bring to closing?',
          answer: 22000,
          unit: 'dollars',
          accept: ['$22,000', '22000.00'],
          hints: [
            'Down payment: 10% of $240,000, less the earnest money already paid.',
            '$24,000 − $4,000 = $20,000. Then add the costs and subtract the seller’s credit.',
          ],
          solution: 'Down payment $24,000 − $4,000 earnest = $20,000. Add closing costs $5,000: $25,000. Subtract the seller credit $3,000: $22,000.',
          after: 'The cash-to-close line on the buyer’s statement should match this arithmetic.',
        },
      },
      { say: 'Money is half of closing day. The other half is the race to the county office. Three rules give three answers to the same two-deed problem.' },
      {
        say: 'Same facts for all three. O sells to A in January, and A doesn’t record. O sells to B in February. B pays and has no idea about A.',
        board: {
          title: 'Three recording rules',
          lines: [
            'Race: the first deed recorded wins',
            'Notice: a later buyer who pays without notice wins',
            'Race-notice: pays, has no notice, AND records first',
            'Most states use notice or race-notice; check yours',
          ],
        },
      },
      {
        check: {
          ask: 'A records on March 1 and B records on March 5. Under a race-notice statute, who wins?',
          replies: ['B, because he paid without notice', 'A, because A recorded first and B did not win the race', 'Whoever signed the contract first', 'The court splits the land'],
          right: 1,
          why: 'Race-notice protects a later buyer only if he pays without notice and records before the earlier deed is recorded. A got there first. Under a plain notice rule, B would win.',
        },
      },
      {
        check: {
          ask: 'To protect herself in any state, what should a buyer do the day she closes?',
          replies: ['Wait a year to see if anyone objects', 'Keep the original deed in a drawer', 'Pay the seller in cash', 'Record the deed right away'],
          right: 3,
          why: 'Recording puts the world on notice and secures her place against later buyers and lenders. In a race or race-notice state, speed is the whole game.',
        },
      },
      {
        say: 'Check your closing numbers like a clerk: money in must equal money out. And check the law before you answer a recording question.',
        board: {
          title: 'Closing checks',
          lines: [
            'Buyer’s cash in = what the seller and the lender receive',
            'Every credit to one side is a charge to the other',
            'Did you count the closing day for the right side?',
            'Which recording rule does the state use?',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the race, notice and race-notice rules in one line each, then look up which one your state uses.',
          example: 'Race: first to record. Notice: later buyer without notice. Race-notice: no notice and first to record.',
        },
      },
    ],
    recap: [
      'Prorate by the day: find the daily amount, then give each side the days it owned the house. Read which side owns the closing day.',
      'Seller’s net: price less payoff, costs and credits. Buyer’s cash: down payment less earnest money, plus costs, less any seller credit.',
      'Race, notice and race-notice rules decide who wins between two deeds. Whatever the rule, a buyer records right away.',
    ],
    words: [
      { term: 'proration', means: 'splitting a bill between buyer and seller by the days each owned the house' },
      { term: 'credit', means: 'an amount on the closing statement in favor of one side' },
      { term: 'net proceeds', means: 'the money a seller receives after paying everything she owes at closing' },
      { term: 'seller credit', means: 'money the seller agrees to pay toward the buyer’s costs' },
      { term: 'race-notice statute', means: 'a recording rule protecting a later buyer who pays without notice and records first' },
    ],
    homework: {
      deed: 'Write a one-page closing worksheet and find your state’s recording rule',
      how: '1. Make up a sale: price, down payment, earnest money, mortgage payoff, a 5 percent commission and a prorated tax bill. 2. Compute the buyer’s cash and the seller’s net on one page, showing each line. 3. Search “[your state] recording act race notice” and note which rule your state follows. 4. Keep the page. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law302-8',
    title: 'Practice: easements, covenants and zoning on fresh facts',
    minutes: 14,
    goals: [
      'Analyze a limit on land in four steps: name, rule, facts, result',
      'Tell a prescriptive easement from a license, and test a covenant',
      'Work out a buildable area from lot size and setbacks',
    ],
    steps: [
      {
        say: 'Real problems arrive as stories, not labels. Your job is to name the limit, state its rule, apply the facts and say who wins.',
        board: {
          title: 'LAW 302 · Lesson 8: Limits on Fresh Facts',
          lines: [
            '1. Name the limit: easement, covenant or zoning',
            '2. State the rule in one sentence',
            '3. Apply the facts from the story',
            '4. Say who wins, and what could change it',
          ],
        },
      },
      { say: 'Worked case. For twelve years Hal has driven across his neighbor Jo’s back field to reach a lane. Jo never said a word. Hal now claims an easement.' },
      {
        say: 'Four steps. The limit is a prescriptive easement. The rule is open, hostile, continuous use for the state’s period. The facts fit.',
        board: {
          title: 'Worked: a prescriptive easement',
          lines: [
            'Limit: prescriptive easement (arises from long use)',
            'Rule: open, hostile, continuous for the state’s period',
            'Facts: 12 years, no permission, in plain sight',
            'Result: likely yes, if the period is 12 years or less',
          ],
        },
      },
      { say: 'Change one fact. Suppose Jo had told Hal, “Go ahead, use it.” Now Hal has a license, which is only permission. Jo can pull it back at any time.' },
      {
        check: {
          ask: 'Mara tells her neighbor he may cut across her lawn to the bus stop, and he does for 20 years. Does he gain a prescriptive easement?',
          replies: ['Yes; 20 years is long enough', 'No; use with permission is a license, not hostile use', 'Yes, if he pays taxes', 'No; easements never arise from use'],
          right: 1,
          why: 'Prescription needs hostile use, meaning without permission. Permitted use is a license, and a license can be revoked no matter how long it lasts.',
        },
      },
      { say: 'The same facts can sit between two limits. Read them for permission and for notice before you pick the label.' },
      {
        say: 'Covenants have their own test. Ask four questions, and one no ends the argument.',
        board: {
          title: 'Does the covenant bind the buyer?',
          lines: [
            'In writing, usually in a recorded document?',
            'Meant to bind later owners?',
            'Does it touch and concern the land?',
            'Did the buyer have notice, such as by recording?',
          ],
        },
      },
      {
        check: {
          ask: 'A recorded declaration bans fences over four feet. Ben buys a lot, never reads it, and builds a six-foot fence. What is the likely result?',
          replies: ['He is bound; the recording gave him notice', 'He is free; he never signed it', 'Only the city may enforce it', 'It is void because it is a private rule'],
          right: 0,
          why: 'A recorded covenant that runs with the land binds later owners, who are charged with notice of what is recorded. The association may seek an order to take the fence down.',
        },
      },
      {
        say: 'Zoning turns into numbers on a lot. Setbacks shrink the part you may build on. Subtract each side, then multiply.',
        board: {
          title: 'Worked: the buildable area',
          lines: [
            'Lot: 60 ft wide × 100 ft deep',
            'Setbacks: front 25, rear 20, each side 5',
            'Width: 60 − 5 − 5 = 50 ft',
            'Depth: 100 − 25 − 20 = 55 ft',
            'Buildable: 50 × 55 = 2,750 sq ft',
          ],
        },
      },
      {
        solve: {
          title: 'Your lot’s buildable area',
          prompt: 'A lot is 50 feet wide and 120 feet deep. The setbacks are front 30 feet, rear 25 feet, and 6 feet on each side. What is the largest area, in square feet, you may build on?',
          answer: 2470,
          unit: 'square feet',
          accept: ['2,470', '2470 sq ft'],
          hints: [
            'Width: take both side setbacks off 50. Depth: take the front and rear setbacks off 120.',
            '38 feet wide by 65 feet deep. Multiply.',
          ],
          solution: 'Width: 50 − 6 − 6 = 38 ft. Depth: 120 − 30 − 25 = 65 ft. Area: 38 × 65 = 2,470 sq ft.',
          after: 'Real codes add limits on height, coverage and parking. Read the local code, which controls.',
        },
      },
      { say: 'Two exceptions get mixed up. A nonconforming use was lawful before the rule changed and may continue. A variance is granted ahead for hardship.' },
      { say: 'A third path is rezoning: the council changes the map. That’s a political decision, not a hardship ruling, and neighbors can speak at the hearing.' },
      {
        check: {
          ask: 'What must an owner usually show to win a variance?',
          replies: ['That she wants more room', 'That a neighbor agrees', 'Real hardship from the lot itself, not just cost or convenience', 'That she can pay the application fee'],
          right: 2,
          why: 'Boards grant variances for hardship tied to the land, such as an odd shape or steep slope. Wanting a bigger house, or saving money, usually isn’t enough.',
        },
      },
      { say: 'Local code controls everything about zoning. A rule that applies in one city may not exist in the next town. Always find the actual text.' },
      { say: 'Now put the four steps into a short analysis. This is the skill an office memo and a bar exam both reward.' },
      {
        code: {
          title: 'A short analysis',
          kind: 'write',
          prompt: 'Pat buys a house. A deed recorded years ago lets the neighbor use a strip along one side as a driveway. Pat says it doesn’t bind her. In three to five sentences, name the limit and say whether it binds Pat.',
          starter: 'The neighbor should keep off Pat’s land.',
          tests: [
            { name: 'Names the easement', uses: 'easement', flags: 'i' },
            { name: 'Mentions the recording or notice', uses: 'record|notice', flags: 'i' },
            { name: 'Says it binds Pat or runs with the land', uses: 'bind|bound|runs with the land|run with the land', flags: 'i' },
            { name: 'Mentions the driveway', uses: 'driveway', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Name the limit first: a right to use part of Pat’s land as a driveway.',
            'It was recorded, so Pat is charged with notice. Say what that means for her.',
          ],
          solution: 'The deed created an easement, a right for the neighbor to use a strip of the lot as a driveway. Because it was recorded, Pat is charged with notice of it when she buys. The easement runs with the land, so it binds Pat and she must let the neighbor use the driveway. She could have caught it with a title search before closing.',
          review: 'A good answer names the easement, says it was recorded so Pat had notice, and concludes that it binds her. It may note a title search or title insurance.',
          after: 'Name, rule, facts, result. That is how a lawyer thinks, and now you can too.',
        },
      },
      {
        say: 'To check your own analysis, ask four things before you hand it in.',
        board: {
          title: 'Checking an analysis',
          lines: [
            'Did you name the limit before arguing?',
            'Did every fact come from the story, not a guess?',
            'Did you say who wins?',
            'Did you say what could change the answer?',
          ],
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four steps of a limit-on-land analysis in your own words, then try them on a neighbor story from your own life.',
          example: 'Name the limit, state the rule, apply the facts, say who wins. My neighbor’s shared driveway is an easement.',
        },
      },
    ],
    recap: [
      'Analyze a limit in four steps: name it, state its rule, apply the facts, and say who wins and what could change it.',
      'Permission turns long use into a license, not an easement. A recorded covenant that touches the land binds a buyer with notice.',
      'Setbacks shrink the buildable area: subtract each side and multiply. A variance needs hardship from the land itself.',
    ],
    words: [
      { term: 'prescriptive easement', means: 'an easement gained by long, open, hostile use of another’s land' },
      { term: 'touch and concern', means: 'a covenant must relate to the use or value of the land' },
      { term: 'setback', means: 'the required distance between a building and the lot line' },
      { term: 'nonconforming use', means: 'a use that was lawful before a zoning rule changed and may continue' },
      { term: 'declaration', means: 'a recorded document setting rules for a subdivision' },
    ],
    homework: {
      deed: 'Write a four-step analysis of one real neighbor-and-land situation',
      how: '1. Pick a real or imagined situation: a shared driveway, a fence rule, a shed too near the line, or an owners association rule. 2. Write a four-step analysis in a paragraph or two: the limit, the rule, the facts, the result. 3. Look up your city’s zoning page and find the front, rear and side setbacks for one zone, then compute a buildable area for a lot size you pick. 4. Keep the page. About 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law302-9',
    title: 'On the job: a tenant, no heat, and a repair letter',
    minutes: 14,
    goals: [
      'Build a repair log and follow the usual ladder of remedies',
      'Say the difference between legal information and legal advice',
      'Write a calm, dated repair request with a deadline',
    ],
    steps: [
      {
        say: 'Today you work the way a tenant clinic does. A tenant walks in. The job: get the facts straight, find the rule, and put the request in writing.',
        board: {
          title: 'LAW 302 · Lesson 9: The Repair Letter',
          lines: [
            'The case: no heat for six days in January',
            'Tools: lease, repair log, photos, code office',
            'The result: one clear letter and a paper trail',
          ],
        },
      },
      { say: 'The case. Dana Reyes rents a two-bedroom apartment. The heat has been out for six days in January. Her landlord, Mr. Pike, ignores her texts.' },
      { say: 'You volunteer at the clinic as an intake assistant. Your attorney will advise Dana. Your work comes first: the facts, in order, with proof.' },
      {
        say: 'Start a repair log. Memory fades and a log doesn’t. A judge, a code inspector and a landlord all take dated notes seriously.',
        board: {
          title: 'The repair log',
          lines: [
            'Date and time of each problem and each request',
            'Who she told, and how: text, call, email, letter',
            'What they said or did',
            'Photos, and a thermometer reading, each dated',
            'Copies of everything, kept in one place',
          ],
        },
      },
      { say: 'Next, the rule. Most states imply a warranty of habitability (Lesson 2). Heat in winter is a classic example. Details are state and local law.' },
      { say: 'Then the remedies. Written notice first, then the local code office. Some states add repair-and-deduct or rent escrow, with strict steps.' },
      {
        check: {
          ask: 'Dana’s landlord ignores her texts about the heat. What should her next step usually be?',
          replies: ['Stop paying rent at once', 'Change the furnace wiring herself', 'Send a dated written notice and keep a copy', 'Move out without telling anyone'],
          right: 2,
          why: 'A dated written notice proves the landlord knew. It also starts any clock that state law runs from notice. Stopping rent or moving out without steps can hurt her.',
        },
      },
      {
        say: 'A usual ladder runs from the mildest step to the strongest. Climb in order, and write down every rung.',
        board: {
          title: 'A ladder of remedies',
          lines: [
            '1. Written notice with a reasonable deadline',
            '2. Local housing or code office: ask for an inspection',
            '3. Legal aid or a tenant group',
            '4. State tools: repair-and-deduct, escrow, a suit',
            'Never skip the paper trail',
          ],
        },
      },
      { say: 'Why not just withhold rent? In some states you may, by following exact steps. Skip them and the landlord can file to evict for nonpayment.' },
      {
        check: {
          ask: 'Dana asks the clinic, “Should I stop paying rent?” What can a volunteer safely say?',
          replies: ['“Yes, he broke the lease.”', 'Check your state’s exact steps, and talk to the clinic’s attorney before withholding', '“No, never.”', '“Ask your landlord what you should do.”'],
          right: 1,
          why: 'State rules on withholding differ and mistakes can lead to eviction. A volunteer shares general information and sends the decision to the attorney.',
        },
      },
      { say: 'Ethics. You’re an assistant, not her lawyer. You may share legal information: what the law says in general. You may not tell her what to do.' },
      { say: 'Be honest in the letter. Facts, dates and what you want done. No threats you can’t carry out and no insults. A calm letter reads well to a judge.' },
      {
        say: 'A good repair letter has five parts. A stranger should understand the problem, the request and the date without calling anyone.',
        board: {
          title: 'Anatomy of the letter',
          lines: [
            'Date, address, unit, the tenant’s name',
            'What is wrong, and since when',
            'What she asks for, and by when',
            'How the landlord can reach her to arrange access',
            'Sent by email and by mail with a receipt; copy kept',
          ],
        },
      },
      {
        code: {
          title: 'The repair letter',
          kind: 'write',
          prompt: 'Write Dana’s letter to Mr. Pike. Say the heat in Unit 4B has been out since January 3, say what she asked, and ask for repair by a date. Keep it calm. 45 to 130 words.',
          starter: 'Fix the heat now or else.',
          tests: [
            { name: 'Names the heat problem', uses: 'heat', flags: 'i' },
            { name: 'Gives a date', uses: 'January|\\b\\d{1,2}/\\d{1,2}\\b', flags: 'i' },
            { name: 'Asks for repair by a deadline', uses: 'by [A-Z][a-z]+ \\d|within \\d+|no later than', flags: '' },
            { name: 'Says she keeps a copy or record', uses: 'copy|record|in writing', flags: 'i' },
            { name: 'Stays calm: no threats or insults', lacks: '\\bsue\\b|garbage|idiot|stupid|or else', flags: 'i' },
            { name: '45 to 130 words', words: [45, 130] },
          ],
          hints: [
            'Open with the facts: the unit, the problem and the date it began.',
            'Then the request with a deadline, and a line saying she is keeping a copy.',
          ],
          solution: 'Dear Mr. Pike, The heat in Unit 4B has been out since January 3, and the apartment is 52 degrees inside. I texted you on January 4 and January 6 and have had no answer. Please repair the heating by January 10. I can let a technician in any weekday after noon. I am keeping a copy of this letter and my messages for my records. Thank you, Dana Reyes',
          review: 'A good letter is dated, factual and specific: the problem, since when, what she asked before, a deadline, access and a kept copy. It should not threaten or insult.',
          after: 'That letter helps Dana in every direction: with the landlord, the code office and a court.',
        },
      },
      { say: 'To judge a letter, imagine a stranger reading it a month from now. Could they tell what broke, when, and what she asked for?' },
      {
        check: {
          ask: 'Which sentence is best for a repair letter?',
          replies: ['“You are a bad landlord.”', '“Fix this garbage now or else.”', '“I’ll sue you tomorrow.”', '“The heat has been out since January 3. Please repair it by January 10.”'],
          right: 3,
          why: 'It states a fact, a date and a request with a deadline, with no threats. That is what a code officer or a judge wants to read.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, write the five parts of a repair letter, and one thing you would never put in one.',
          example: 'Date and address, the problem, what I want by when, how to reach me, how it was sent. Never an insult.',
        },
      },
    ],
    recap: [
      'Start with a repair log: dates, who was told and how, what they said, photos. A paper trail is what makes the later steps work.',
      'Remedies run in a ladder: written notice, the code office, legal aid, then state tools. Don’t withhold rent without knowing your state’s exact steps.',
      'A clinic assistant gives legal information, not advice. The letter is calm, dated and specific, with a deadline and a kept copy.',
    ],
    words: [
      { term: 'repair log', means: 'a dated record of a problem, each request, and each reply' },
      { term: 'written notice', means: 'a dated letter or email telling a party of a problem, kept as proof' },
      { term: 'code enforcement', means: 'the local office that inspects homes for housing-code violations' },
      { term: 'repair and deduct', means: 'a state remedy letting a tenant fix a defect and take the cost from rent, by strict steps' },
      { term: 'legal information', means: 'general facts about the law, as opposed to advice for one person’s case' },
    ],
    homework: {
      deed: 'Draft a repair letter and find your state’s tenant rules',
      how: '1. Pick a real or practice problem: a leaking tap, a broken lock, no hot water. 2. Write the letter: date, address, the problem and when it began, what you ask, a deadline, a kept copy. 3. Search “[your state] tenant rights handbook” (attorney general or legal aid) and write down the repair-notice rule and one remedy your state allows. 4. Send it only if the problem is real. Keep the page. About 30 minutes.',
      link: 'https://www.lawhelp.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law302-10',
    title: 'On the job: the closing file and the title commitment',
    minutes: 14,
    goals: [
      'Say what goes into a closing file and how to read a title commitment',
      'Spot a Closing Disclosure that doesn’t match the contract',
      'Write a short handoff that gets an attorney’s decision fast',
    ],
    steps: [
      {
        say: 'Today you are an assistant at a small law office. A house is selling, closing is ten days off, and your attorney asks you to open the closing file.',
        board: {
          title: 'LAW 302 · Lesson 10: The Closing File',
          lines: [
            'The case: Priya buys from Gus; closing in ten days',
            'Documents: contract, commitment, disclosure, deed',
            'The result: a clear handoff to the attorney',
          ],
        },
      },
      { say: 'The case. Priya Nair is buying a $300,000 house from Gus Hale. Your attorney, Ms. Cole, wants the closing file ready and anything odd flagged.' },
      { say: 'A closing file is a folder, paper or digital, holding every document of the deal. The signed contract goes in first, with its dates and contingencies.' },
      {
        say: 'Every file has the same core. Make a checklist with a date beside each item, and update it daily.',
        board: {
          title: 'The closing file',
          lines: [
            'Purchase contract and addenda',
            'Title commitment and its exceptions',
            'Loan papers and the Closing Disclosure',
            'Deed, payoff letter, survey, insurance proof',
            'Checklist with every date',
          ],
        },
      },
      { say: 'The title commitment is the title insurer’s promise to issue a policy on conditions. It also lists what the policy will not cover. Read it first.' },
      {
        say: 'A commitment has a standard shape. Schedule A describes the deal. Schedule B says what must happen and what is left out.',
        board: {
          title: 'Reading a title commitment',
          lines: [
            'Schedule A: who owns it, what is insured, the amount',
            'Schedule B-I: requirements, like paying off a lien',
            'Schedule B-II: exceptions the policy will not cover',
            'Exceptions: easements, covenants, taxes, unpaid liens',
            'Anything strange goes to the attorney',
          ],
        },
      },
      {
        check: {
          ask: 'The commitment shows an unpaid $4,200 contractor’s lien on the seller’s title. What usually happens at closing?',
          replies: ['The buyer pays it', 'The deed is void', 'The lien is paid from the seller’s proceeds and released', 'It is ignored'],
          right: 2,
          why: 'A lien must be cleared for the buyer to get good title. The title company pays it from the seller’s money at closing and records a release.',
        },
      },
      { say: 'For most home loans, the lender must give the buyer a five-page Closing Disclosure at least three business days before closing.' },
      { say: 'It shows the loan terms, the payment, every fee and the cash to close. You don’t approve it. You compare it to the contract and flag what is off.' },
      {
        check: {
          ask: 'The contract price is $300,000, but the Closing Disclosure shows $305,000. What do you do?',
          replies: ['Assume the lender is right', 'Flag it to the attorney and the lender right away', 'Change the contract to match', 'Say nothing until closing'],
          right: 1,
          why: 'A mismatch might be a typo or a real change. Either way, the time to catch it is before closing, in writing, with the attorney informed.',
        },
      },
      { say: 'Money safety matters as much as paper. Fraudsters send fake wiring instructions that look real, sometimes copying a real email thread.' },
      {
        say: 'The rule is simple, and it never bends. Confirm every set of wiring instructions by phone, using a number you already had.',
        board: {
          title: 'Wire safety',
          lines: [
            'Never trust new instructions by email alone',
            'Call a number you already had, not one in the email',
            'Confirm the account with the escrow officer',
            'Escrow money belongs to others: never touch it',
            'Report anything odd to the attorney at once',
          ],
        },
      },
      { say: 'You are not the lawyer. You may collect, organize and explain what a form is. You may not tell Priya whether to sign. That is legal advice.' },
      {
        solve: {
          title: 'The seller’s net with a lien',
          prompt: 'Gus sells for $300,000. His mortgage payoff is $180,000, the title company must pay the $4,200 lien, and his other costs total $6,000. What are his net proceeds?',
          answer: 109800,
          unit: 'dollars',
          accept: ['$109,800', '109800.00'],
          hints: [
            'Start with the price and take off each item he owes.',
            '$300,000 − $180,000 − $4,200 − $6,000.',
          ],
          solution: '$300,000 − $180,000 = $120,000. Less the $4,200 lien = $115,800. Less $6,000 costs = $109,800.',
          after: 'A lien that nobody noticed would have come out of the buyer’s title. Catching it is the point of the file.',
        },
      },
      { say: 'Now the handoff. Ms. Cole has two minutes. Give her what matters, in order, and say what you need from her.' },
      {
        code: {
          title: 'The handoff email',
          kind: 'write',
          prompt: 'The commitment shows three items: a 1998 utility easement across the back ten feet, the $4,200 lien, and a recorded covenant limiting fences to four feet. Write a short note to Ms. Cole flagging them and asking what she wants done. 40 to 130 words.',
          starter: 'Title looks fine.',
          tests: [
            { name: 'Flags the easement', uses: 'easement', flags: 'i' },
            { name: 'Flags the lien', uses: 'lien', flags: 'i' },
            { name: 'Flags the covenant or restriction', uses: 'covenant|restriction', flags: 'i' },
            { name: 'Asks for her decision', uses: 'please|could you|need your|let me know|tell me', flags: 'i' },
            { name: '40 to 130 words', words: [40, 130] },
          ],
          hints: [
            'Say how many items there are, then name each one in a sentence.',
            'End by asking her which of them to raise with the buyer and by when.',
          ],
          solution: 'Ms. Cole, the title commitment for the Nair purchase has three items for your review. First, a 1998 utility easement runs across the back ten feet of the lot. Second, an unpaid contractor’s lien of $4,200 must be paid and released at closing. Third, a recorded covenant limits fences to four feet. Please tell me which you want raised with Ms. Nair before Friday, and I will update the closing checklist.',
          review: 'A good handoff names all three items plainly, says what each one means for closing, and asks for a decision with a date.',
          after: 'An attorney can act on that in thirty seconds. That is what makes an assistant valuable.',
        },
      },
      { say: 'Compare your note to a bad one: “See attached.” The attorney would have to open every page to learn what you already know.' },
      {
        check: {
          ask: 'Which opening line makes the best handoff email?',
          replies: ['“Hi, quick thing.”', '“See attached.”', '“Everything is fine, probably.”', '“Three title items need your decision before Friday: an easement, a lien and a covenant.”'],
          right: 3,
          why: 'It says how many items, what they are and when you need an answer. The reader knows at once how much attention it needs.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what do the exceptions in Schedule B of a title commitment tell a buyer?',
          look: ['exception', 'not covered', 'policy', 'easement'],
          model: 'The exceptions list what the title insurance will not cover, such as easements, covenants and some taxes. The buyer takes the land subject to them, so each one should be read and understood before closing.',
        },
      },
    ],
    recap: [
      'A closing file holds the contract, title commitment, loan papers, Closing Disclosure, deed and a dated checklist.',
      'Schedule B-I lists requirements, like paying a lien; B-II lists exceptions the policy won’t cover. Compare the Closing Disclosure to the contract.',
      'Confirm wire instructions by phone. An assistant collects and organizes, and flags clearly; the attorney decides and advises.',
    ],
    words: [
      { term: 'closing file', means: 'the folder holding every document of a real estate deal' },
      { term: 'title commitment', means: 'an insurer’s promise to issue a title policy, with its conditions and exceptions' },
      { term: 'Closing Disclosure', means: 'the federal form showing a home loan’s terms and every cost, given before closing' },
      { term: 'lien', means: 'a claim against property for a debt, which must be cleared to give good title' },
      { term: 'escrow', means: 'a neutral holding of money and papers until the conditions of a deal are met' },
      { term: 'wire fraud', means: 'a scam using fake wiring instructions to steal closing funds' },
    ],
    homework: {
      deed: 'Read a sample Closing Disclosure and list six numbers from it',
      how: '1. Search for the Consumer Financial Protection Bureau’s sample Closing Disclosure. 2. From page 1, write down the loan amount, interest rate, monthly payment, total closing costs, cash to close, and the closing date. 3. Write one question you would ask the lender or attorney about it. 4. Keep the page. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law302-11',
    title: 'On the job: running a title search at the county recorder',
    minutes: 14,
    goals: [
      'Follow a chain of title through the assessor and the recorder’s indexes',
      'Build a chain chart and spot a gap, an open lien or a name problem',
      'Report what you found without giving an opinion on title',
    ],
    steps: [
      {
        say: 'Today you run a title search. It is steady detective work, and many paralegals and title examiners do it daily. The result is a memo, not a verdict.',
        board: {
          title: 'LAW 302 · Lesson 11: The Title Search',
          lines: [
            'The case: a search of 14 Alder Lane',
            'Tools: assessor, recorder, court and tax records',
            'The result: a chain of title memo',
          ],
        },
      },
      { say: 'The case. Ms. Cole asks you to search 14 Alder Lane, going back forty years, before the closing. She wants every owner and every claim.' },
      { say: 'Start at the assessor. Get the parcel number, the owner of record and the legal description. Every other search keys off those three.' },
      { say: 'Then the recorder or county clerk. Deeds, mortgages and releases are indexed by name, one list for sellers and one for buyers.' },
      {
        say: 'Work backward from today’s owner to build the chain. Then work forward from each owner to see what they did with the land.',
        board: {
          title: 'Two indexes, two directions',
          lines: [
            'Backward: the grantee index shows how each owner got it',
            'Forward: the grantor index shows what each owner did',
            'Check every owner for mortgages, liens, easements',
            'Search every spelling of every name',
          ],
        },
      },
      { say: 'Make a chain chart: one line per transfer with the date, who gave, who got, the kind of deed and where it’s recorded, by book and page or number.' },
      {
        say: 'Here is a chart for Alder Lane. Read it as if the lines were dominoes: each deed should hand the land to the person who gave the next one.',
        board: {
          title: 'Worked: a chain of title chart',
          lines: [
            '1988  Adams → Baker     warranty deed',
            '2003  Baker → Chen      warranty deed',
            '2015  Chen → Diaz       warranty deed',
            '2015  Diaz → First Bank mortgage (release?)',
            'A missing link is a flag, never a guess',
          ],
        },
      },
      {
        check: {
          ask: 'The search shows a 2015 mortgage to First Bank and no release recorded. What should the memo say?',
          replies: ['Nothing; old mortgages disappear', 'It is an open lien until a release or payoff is shown', 'The buyer owns it free of the lien', 'The mortgage is void'],
          right: 1,
          why: 'A recorded mortgage stays on the title until a release is recorded or a payoff is proved. The memo flags it so it can be paid and released at closing.',
        },
      },
      { say: 'Names trip searchers up. Robert Baker, R. Baker and Bob Baker Jr. may be one person or three. Search every form and read the deeds’ own wording.' },
      { say: 'Other places hide claims too: court judgments against an owner, unpaid property taxes, probate files for an owner who died, and recorded plats.' },
      {
        check: {
          ask: 'An owner died in 2010. The next deed in the chain, in 2014, is signed by his adult son. What should you look for?',
          replies: ['A probate record showing the son had authority to sell', 'Nothing; a son can always sell', 'A new survey', 'A zoning variance'],
          right: 0,
          why: 'After an owner dies, land passes through probate or by a transfer on death. A deed from a son needs proof that the land reached him or that he was authorized.',
        },
      },
      { say: 'Standards. A search is only as good as its records. State your search period, name every source, and list what you couldn’t find.' },
      { say: 'You report; the attorney opines. Never write “title is clear.” Write what you found: owners, open liens, easements and gaps.' },
      {
        solve: {
          title: 'Who gets paid first',
          prompt: 'A home sells for $190,000. The title company finds unpaid property taxes of $3,000 (paid first), a mortgage of $150,000 recorded in 2018, and a judgment lien of $20,000 recorded in 2020. Liens are paid in the order recorded. How much is left for the seller?',
          answer: 17000,
          unit: 'dollars',
          accept: ['$17,000', '17000.00'],
          hints: [
            'Pay the taxes first, then the mortgage, then the judgment. Take each from the price.',
            '$190,000 − $3,000 − $150,000 − $20,000.',
          ],
          solution: 'Taxes first: $190,000 − $3,000 = $187,000. Mortgage next: $187,000 − $150,000 = $37,000. Judgment last: $37,000 − $20,000 = $17,000 for the seller.',
          after: 'Priority rules vary by state, but a search that finds every lien is how everyone gets paid right.',
        },
      },
      {
        say: 'The memo has five parts. Keep it to a page, with the chart attached.',
        board: {
          title: 'The title search memo',
          lines: [
            'Property, parcel number, search period',
            'Chain of title: the chart',
            'Open items: liens, easements, gaps',
            'What you could not check',
            'Prepared by you; reviewed by the attorney',
          ],
        },
      },
      {
        code: {
          title: 'The open-items paragraph',
          kind: 'write',
          prompt: 'You found a 2015 mortgage to First Bank with no release, a 1998 utility easement, and a seller named “R. Baker” in 1988 but “Robert Baker” in 2003. Write the open-items paragraph for the memo. 40 to 120 words.',
          starter: 'No problems found.',
          tests: [
            { name: 'Mentions the mortgage', uses: 'mortgage', flags: 'i' },
            { name: 'Says no release was found', uses: 'release', flags: 'i' },
            { name: 'Mentions the easement', uses: 'easement', flags: 'i' },
            { name: 'Flags the Baker name difference', uses: 'Baker', flags: '' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'List the three items, one sentence each. Use the words the records used.',
            'For the name, say you could not confirm they are one person, and ask what proof she wants.',
          ],
          solution: 'Open items for 14 Alder Lane: A 2015 mortgage to First Bank appears in the records, and I found no release, so it should be treated as open until a payoff or release is shown. A 1998 utility easement crosses the rear of the lot. The grantor is named R. Baker in 1988 and Robert Baker in 2003, and I could not confirm they are the same person. Please advise what further proof you want.',
          review: 'A good paragraph names all three open items with the records’ own wording, doesn’t conclude anything the records don’t prove, and asks the attorney what to do next.',
          after: 'Findings, not opinions. That is exactly the tone of a good title examiner.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a title search memo?',
          replies: ['Title is clear and the buyer is safe.', 'No liens exist anywhere.', 'The seller seems honest.', 'Mortgage to First Bank recorded 2015; no release found.'],
          right: 3,
          why: 'It states what the records show and what wasn’t found. The first two claim more than a search can prove, and the third is an opinion about a person.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, write the steps of a title search in order, from the first record you open to the memo you hand in.',
          example: 'Assessor for the parcel number and owner. Recorder’s indexes backward and forward. Court and tax records. Chart, then memo.',
        },
      },
    ],
    recap: [
      'Start at the assessor for parcel number, owner and legal description. Work backward through the grantee index, then forward through the grantor index.',
      'A chain chart lists each transfer. Flag gaps, open liens like an unreleased mortgage, and name differences. Check court, tax and probate records too.',
      'Report what you found and what you couldn’t check. Never write “title is clear”; that opinion belongs to a lawyer or the insurer.',
    ],
    words: [
      { term: 'parcel number', means: 'the assessor’s ID number for one piece of land' },
      { term: 'grantor index', means: 'the recorder’s list, by seller’s name, of what each person conveyed' },
      { term: 'grantee index', means: 'the recorder’s list, by buyer’s name, of what each person received' },
      { term: 'chain of title chart', means: 'a list of every transfer of a parcel, in order, with dates and references' },
      { term: 'release', means: 'a recorded document ending a mortgage or lien after it is paid' },
      { term: 'judgment lien', means: 'a claim on a debtor’s land created by a court judgment' },
    ],
    homework: {
      deed: 'Look up one public parcel record and write a three-line chain',
      how: '1. Pick your own home or a public building, such as a school or library. 2. On the county assessor’s site, write down the owner, parcel number, and last sale date and price. 3. If the recorder’s index is online and free, find the latest deed; write its date, grantor, grantee and kind. 4. Note anything you couldn’t find. Use public information only. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law302-12',
    title: 'On the job: a fence, a survey and a neighbor',
    minutes: 14,
    goals: [
      'Say how land is described and what a boundary survey settles',
      'List what to do and what never to do in a boundary dispute',
      'Write an intake summary a lawyer can use in two minutes',
    ],
    steps: [
      {
        say: 'Today a neighbor dispute comes through the clinic door. Fences cause more property fights than almost anything else, and most can be settled early.',
        board: {
          title: 'LAW 302 · Lesson 12: Fence and Survey',
          lines: [
            'The case: a fence maybe two feet over the line',
            'Tools: deed, plat, survey, local fence rules',
            'The result: an intake summary for the lawyer',
          ],
        },
      },
      { say: 'The case. Mr. Okoye calls the clinic. His new neighbor built a fence he thinks sits two feet onto his side. They’ve argued twice. He asks what to do.' },
      { say: 'Rule one: nobody knows where the line is until it’s measured. Feelings and fences don’t set a boundary. A deed’s description and a survey do.' },
      { say: 'Deeds describe land three common ways. Which one your county uses is on the deed itself.' },
      {
        say: 'Here they are side by side. The plat is the recorded map. The survey measures that map on the real ground.',
        board: {
          title: 'Describing land',
          lines: [
            'Lot and block: “Lot 12, Block 4, Maple Heights”',
            'Metes and bounds: distances and directions from a point',
            'Government survey: section, township, range',
            'The plat is the recorded map of a subdivision',
            'A survey measures it on the ground',
          ],
        },
      },
      { say: 'A licensed land surveyor measures the lot, finds or sets metal markers called monuments or pins at the corners, and draws a boundary survey.' },
      {
        check: {
          ask: 'Mr. Okoye thinks the fence is two feet over. What best settles where the line really is?',
          replies: ['A tape measure from the street', 'A licensed surveyor’s boundary survey, read against the deed and plat', 'The neighbor’s opinion', 'The fence itself'],
          right: 1,
          why: 'A boundary survey ties the deed’s description to the ground. A tape from the street, or where a fence happens to stand, proves nothing about the line.',
        },
      },
      {
        say: 'Keep two lists. What to do, and what never to do. The second list keeps a small fight from becoming a crime or a lawsuit.',
        board: {
          title: 'Do and do not',
          lines: [
            'Do: find your deed, plat and any old survey',
            'Do: talk to the neighbor first, calmly',
            'Do not: tear down the fence or dig up pins',
            'Do not: build or plant over the line meanwhile',
            'Moving survey markers is illegal in many states',
          ],
        },
      },
      { say: 'The options run mild to harsh. Talk. A friendly letter. Mediation, often free through a court or community program. A lawsuit is last.' },
      {
        check: {
          ask: 'The survey confirms the fence is two feet over the line. What is a sensible next step?',
          replies: ['Share the survey and ask in writing for the fence to be moved; consider mediation', 'Remove the fence at night', 'Ignore it for ten years', 'Build a wall over the line'],
          right: 0,
          why: 'Facts shared calmly and in writing usually resolve it, and mediation is cheap. Self-help like removing the fence can make the owner liable for damage.',
        },
      },
      { say: 'Time matters. If the fence stands long enough and meets every element from Lesson 1, the neighbor could gain the strip. Ask a lawyer about deadlines.' },
      { say: 'You may collect documents and explain a survey. You may not promise Mr. Okoye he’ll win. If deadlines or money are at stake, a lawyer decides.' },
      {
        solve: {
          title: 'How much land is over?',
          prompt: 'The fence runs 120 feet along the side of the lot and sits 2 feet over the line the whole way. How many square feet of Mr. Okoye’s land are on the neighbor’s side?',
          answer: 240,
          unit: 'square feet',
          accept: ['240 sq ft', '240 square feet'],
          hints: [
            'The strip is a long thin rectangle: its length times its width.',
            '120 feet long by 2 feet wide.',
          ],
          solution: 'The strip is 120 ft long and 2 ft wide, so its area is 120 × 2 = 240 square feet.',
          after: 'That’s about the size of a one-car garage, enough to matter, and small enough to be settled by talking.',
        },
      },
      {
        say: 'An intake summary has four parts. Keep each to a line or two, and put the question for the lawyer last.',
        board: {
          title: 'The intake summary',
          lines: [
            'Who: client, neighbor, and the address of each lot',
            'What: the facts, with dates, in order',
            'Documents: deed, plat, survey, photos, messages',
            'The question for the lawyer, and any deadline',
          ],
        },
      },
      { say: 'Write it for a lawyer with two minutes. Plain facts, no opinions, no name-calling. Then say what you want her to decide.' },
      {
        code: {
          title: 'The intake summary',
          kind: 'write',
          prompt: 'Mr. Okoye says his neighbor built a fence in May, and he believes it sits two feet over the line. He has his deed and a 2019 plat but no survey. Write the intake summary for the lawyer. 40 to 120 words.',
          starter: 'Neighbor problem.',
          tests: [
            { name: 'Mentions the fence', uses: 'fence', flags: 'i' },
            { name: 'Mentions the neighbor', uses: 'neighbor', flags: 'i' },
            { name: 'Gives the two-foot claim', uses: 'two feet|2 feet|2 ft|2’', flags: 'i' },
            { name: 'Lists the documents or notes there is no survey', uses: 'survey', flags: 'i' },
            { name: 'Asks a question or what to decide', uses: 'whether|question|advise|should|ask', flags: 'i' },
            { name: '40 to 120 words', words: [40, 120] },
          ],
          hints: [
            'Open with who and what: the client, the neighbor, the fence and when it went up.',
            'Then the documents he has and lacks, and end with your question for the lawyer.',
          ],
          solution: 'Client Mr. Okoye reports that his neighbor built a fence in May that he believes sits two feet over the line onto his lot. He has his deed and a 2019 plat but no survey. The two have spoken twice without result. Question for the lawyer: whether he should obtain a boundary survey first, and whether there is a deadline to watch for a claim by the neighbor.',
          review: 'A good summary says who, what and when, lists the documents held and missing, and ends with a clear question. It states facts, not judgments about the neighbor.',
          after: 'A lawyer reading that knows where to start. That is real help to a client and to the lawyer.',
        },
      },
      {
        check: {
          ask: 'Which fact belongs in the intake summary?',
          replies: ['The neighbor is rude', 'He will surely win', 'Everyone on the street dislikes the fence', 'The fence was built in May, and a June 2 survey shows it two feet over for 120 feet'],
          right: 3,
          why: 'It is specific, dated and checkable. The others are opinion or guesses that a lawyer can’t use.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why should a boundary dispute begin with a survey and a conversation, not a fence torn down?',
          look: ['survey', 'line', 'talk', 'damage'],
          model: 'Only a survey shows where the line really is. Talking first can settle it cheaply, while tearing down a fence can make the person who did it liable for damage, and moving survey markers can be illegal.',
        },
      },
    ],
    recap: [
      'Deeds describe land by lot and block, metes and bounds, or government survey. A licensed surveyor’s survey ties the description to the ground.',
      'Do gather documents and talk first. Don’t tear down a fence, dig up pins, or build over the line. Mediation is a cheap middle step.',
      'An intake summary gives who, what, documents and the question, with dates. A non-lawyer collects facts and never promises a result.',
    ],
    words: [
      { term: 'plat', means: 'a recorded map showing how a subdivision is divided into lots' },
      { term: 'metes and bounds', means: 'a land description by distances and directions from a starting point' },
      { term: 'boundary survey', means: 'a licensed surveyor’s drawing showing a lot’s lines and corner markers' },
      { term: 'monument', means: 'a marker, such as an iron pin, set at a corner of a lot' },
      { term: 'encroachment', means: 'a structure, like a fence, that extends onto a neighbor’s land' },
      { term: 'mediation', means: 'a meeting with a neutral person who helps two sides reach agreement' },
    ],
    homework: {
      deed: 'Find a plat or survey for one lot and sketch it with three questions',
      how: '1. Find a plat or survey for your own home (closing papers) or look up any lot on your county’s online parcel map. 2. Sketch the lot: its sides and dimensions and any fence or driveway you can see. 3. Write three questions you would ask a surveyor. 4. Don’t go onto anyone’s land, or touch markers, to do this. About 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law302-13',
    title: 'Your project: plan a Property Brief',
    minutes: 13,
    goals: [
      'Choose one real address and set a scope you can finish',
      'Turn five questions into a plan with a named source for each',
      'Write the plan, and the limits that keep the project honest',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing and keep it: a Property Brief on one real address. Paralegals do this work at the start of a real estate matter.',
        board: {
          title: 'LAW 302 · Lesson 13: Plan the Brief',
          lines: [
            'Your project: a Property Brief on one real address',
            'Five questions, each with a named source',
            'Four sittings: plan, gather, check, finish',
            'You keep it: it’s yours, and it’s portfolio material',
          ],
        },
      },
      { say: 'Choose with care: your own home, a family property, a rental, or a public building. Use public records and your own papers, never private ones.' },
      {
        say: 'The brief answers five questions. Each one comes straight from this class, so you already know what the records will mean.',
        board: {
          title: 'The five questions',
          lines: [
            '1. Who owns it, how did they get it, how is it held?',
            '2. What mortgages or liens show in the records?',
            '3. What easements or covenants limit it?',
            '4. What does zoning allow, and what are the setbacks?',
            '5. If rented: what does the lease say?',
          ],
        },
      },
      { say: 'Match them to what you learned. Question 1 is Lessons 1 and 2. Question 2 is Lesson 3. Questions 3 and 4 are Lesson 4: limits and zoning.' },
      { say: 'For each question, name the source before you start. A fact with no named source is a guess, and a brief full of guesses is worthless.' },
      {
        say: 'Here are the usual sources. You will use all of them over the next three sittings.',
        board: {
          title: 'Where the facts live',
          lines: [
            'Assessor: owner, parcel number, value, last sale',
            'Recorder or clerk: deeds, mortgages, releases, plats',
            'City planning or GIS map: zoning, setbacks',
            'Your own papers: deed copy, survey, lease, HOA rules',
            'Tax collector: is the tax paid?',
          ],
        },
      },
      {
        check: {
          ask: 'Which source is best for finding the recorded deed to a property?',
          replies: ['The assessor’s tax map', 'The county recorder or clerk’s index', 'A real estate website’s price estimate', 'A neighbor’s memory'],
          right: 1,
          why: 'Deeds are recorded in the county recorder’s or clerk’s office. The assessor lists the owner for taxes but doesn’t hold the deeds.',
        },
      },
      { say: 'Set a scope. One address. A chain back forty years, or to the first owner you can reach. Free sources only. The rest goes on a “needs a pro” list.' },
      { say: 'Keep a working folder with five labeled sections, one per question, and a page for notes. Name files by date so you can always tell what you saw when.' },
      {
        say: 'A plan fits on half a page. Write it now, while the project is small and you can still change your mind.',
        board: {
          title: 'The plan template',
          lines: [
            'Address, and why you chose it',
            'Question / source / done? (five rows)',
            'One folder, files named by date',
            'Limits: public records; information, not legal advice',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best scope for this project?',
          replies: ['Every property in the county', 'The whole street, plus private letters', 'No limit; keep going until done', 'One address, five questions, free public sources'],
          right: 3,
          why: 'A finishable project is one address with a short list of questions and sources you can really reach. The others never end or reach into private papers.',
        },
      },
      { say: 'The legal line: you are researching, not advising anyone. Say so on page one. If you find a real problem at your own home, take it to a lawyer.' },
      { say: 'Write down the date you look at each record. Records change: a new deed or lien can appear next month, and your brief should say when it was true.' },
      { say: 'Now write your plan. It becomes the first page of your project and the thing you check yourself against in the next three sittings.' },
      {
        code: {
          title: 'My project plan',
          kind: 'write',
          prompt: 'Write your plan in three to six sentences: the address (or a made-up one), the five questions in brief, your sources, and the limit that you use public records only and give information, not legal advice. 40 to 140 words.',
          starter: 'I will look at a house.',
          tests: [
            { name: 'Names a property or address', uses: 'address|house|property|lot|apartment|street|lane', flags: 'i' },
            { name: 'Names a records source', uses: 'assessor|recorder|clerk', flags: 'i' },
            { name: 'Mentions zoning', uses: 'zoning', flags: 'i' },
            { name: 'Says information, not legal advice', uses: 'not legal advice|information|not advice', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: '40 to 140 words', words: [40, 140] },
          ],
          hints: [
            'Start with the address and the five questions: owner, liens, easements and covenants, zoning, lease.',
            'Then name your sources, and close with the limit: public records only, information not legal advice.',
          ],
          solution: 'My project is a Property Brief on my family’s house at 22 Elm Street. I will answer five questions: who owns it, what liens show, what easements or covenants limit it, what zoning allows, and what the deed or lease says. My sources are the assessor, the recorder’s index, the city zoning map and our own papers. I will use public records only, and the brief is information, not legal advice.',
          review: 'A good plan names one address, the five questions, a source for each, and the limit of public records and no legal advice. It should be short enough to follow.',
          after: 'That is your charter. Pin it at the front of your folder.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the address you chose and the five sources you will use, one per question.',
          example: '22 Elm Street. Assessor, recorder’s index, recorder’s index again for easements, city zoning map, my own lease.',
        },
      },
    ],
    recap: [
      'The brief answers five questions: ownership, liens, easements and covenants, zoning and, if rented, the lease. Each has a named source.',
      'Choose one address you can really research, use public records and your own papers, and keep a dated folder.',
      'State the limit on page one: the brief is information, not legal advice. Take real problems at your own home to a lawyer.',
    ],
    words: [
      { term: 'owner of record', means: 'the owner shown in the public records, as opposed to who a person says it is' },
      { term: 'scope', means: 'the limits of a project: what it covers and what it leaves out' },
      { term: 'source', means: 'the record or document a fact came from' },
      { term: 'brief', means: 'a short written summary of what was found, with its sources' },
      { term: 'working folder', means: 'one place that holds every file and note of a project, dated' },
    ],
    homework: {
      deed: 'Choose your address, set up your folder and write your plan',
      how: '1. Choose an address: your home, a family property, your rental, or a public building. 2. Make a folder with five labeled sections and a notes page. 3. Find your county’s assessor and recorder websites and write down their addresses. 4. Write your plan paragraph from today’s exercise and save it first in the folder. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law302-14',
    title: 'Your project: gather the records',
    minutes: 14,
    goals: [
      'Fill a record table with a source and a date for every fact',
      'Read an assessor page, a recorder’s index and a tax bill',
      'Write down what you could not find as plainly as what you did',
    ],
    steps: [
      {
        say: 'Today is the gathering sitting. You work through your list, one question at a time, and fill a table with what the records say and where you saw it.',
        board: {
          title: 'LAW 302 · Lesson 14: Gather the Records',
          lines: [
            'Open your folder and your plan',
            'One question at a time, source first',
            'Save a copy or screenshot of each record',
            'Write what each says, in your own words',
          ],
        },
      },
      { say: 'Work in order. Start at the assessor and fill the first row: owner, parcel number, legal description, last sale date and price.' },
      { say: 'The parcel number is your key. Copy it exactly. One wrong digit sends you to somebody else’s land, and the whole brief is about the wrong place.' },
      {
        say: 'Your table has four columns. Every row gets all four, so a stranger could repeat your steps.',
        board: {
          title: 'The record table',
          lines: [
            'Fact · Source · Date I looked · What it says',
            'Owner of record · Assessor · date · the name',
            'Last deed · Recorder · date · who → who, kind',
            'Mortgage or liens · Recorder · date · yes or no',
            'Zoning · City map · date · zone code and rules',
          ],
        },
      },
      { say: 'Next the recorder. Find the latest deed, then work backward. Note its kind, its date, who signed, and its book and page or instrument number.' },
      { say: 'Many county sites show their index for free but charge for copies. The index alone is enough for a brief, so don’t pay unless you want the copy.' },
      {
        check: {
          ask: 'The recorder’s index lists a mortgage from 2019 on your address. What goes in your table?',
          replies: ['Nothing; it is old', 'That the owner is in default', 'The date, lender and amount if shown, and “release not found” if none shows', 'That the bank owns the house'],
          right: 2,
          why: 'Write what the record shows: date, lender and amount, and whether a release appears. A mortgage is a lien, not ownership, and the index can’t show whether the owner pays on time.',
        },
      },
      { say: 'Zoning is next. Find the zone code, such as R-1, and two or three of its rules: uses, setbacks, height. The city’s code or planning page states them.' },
      { say: 'Then the tax bill. It tells you whether the taxes are paid, since unpaid property taxes can become a lien on the land.' },
      {
        say: 'Tax bills use a mill rate. A mill is a tenth of a cent, which works out to one dollar of tax per thousand dollars of assessed value.',
        board: {
          title: 'Reading a tax bill',
          lines: [
            'Assessed value × mill rate ÷ 1,000 = tax',
            '1 mill = $1 of tax for each $1,000 assessed',
            '$200,000 at 20 mills = $4,000',
            'Is it paid? Delinquent tax can become a lien',
          ],
        },
      },
      {
        solve: {
          title: 'Check the tax bill',
          prompt: 'A parcel’s assessed value is $180,000 and the mill rate is 22 mills. One mill is $1 of tax for each $1,000 of assessed value. What is the yearly tax?',
          answer: 3960,
          unit: 'dollars',
          accept: ['$3,960', '3960.00'],
          hints: [
            'How many thousands of dollars is $180,000?',
            '180 thousands × $22 each.',
          ],
          solution: '$180,000 is 180 thousands. 180 × $22 = $3,960 a year.',
          after: 'If your bill doesn’t match this arithmetic, write down the mismatch. It might be an extra fee, a credit or an error.',
        },
      },
      { say: 'When a record won’t load, or you can’t find a thing, write that down as a fact. “Could not find a release” is a finding. A dressed-up guess is not.' },
      {
        check: {
          ask: 'You find no easement in the free index for your address. What do you write?',
          replies: ['There are no easements on the property', 'The index is wrong', 'No easement found in the free index searched on this date; a title search could find more', 'Easements don’t exist in my state'],
          right: 2,
          why: 'A free index search can’t prove that nothing exists. You report what you searched, when, and what you saw, and you note that a fuller search might find more.',
        },
      },
      { say: 'Stay safe and legal. Use public records only. Never log into someone else’s account or use data you weren’t given.' },
      {
        say: 'Keep your evidence tidy. A brief is only as good as the trail behind it.',
        board: {
          title: 'Keep your evidence',
          lines: [
            'Save the page or a screenshot; note its web address',
            'Name files with the date first: YYYY-MM-DD-assessor',
            'Never alter a record; copy it exactly',
            'Keep your notes apart from what the record says',
          ],
        },
      },
      { say: 'By the end of this sitting, all five rows should have a source and a date, even if some say “not found.” Mark each row done as you go.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why record the source and the date for every fact in your table?',
          look: ['source', 'date', 'check', 'change'],
          model: 'The source lets anyone repeat and check the fact, and the date shows when it was true, since records change. Without both, a fact is just a claim, and the brief can’t be trusted.',
        },
      },
    ],
    recap: [
      'Work in order through a four-column table: fact, source, date looked, and what it says. Start with the assessor’s parcel number and copy it exactly.',
      'The recorder’s index shows deeds, mortgages and releases. The city’s page gives zoning. The tax bill is assessed value times the mill rate over 1,000.',
      '“Not found” is a finding; write exactly what you searched and when. Use public records only, and save every page unaltered.',
    ],
    words: [
      { term: 'instrument number', means: 'the recorder’s number for one recorded document, like a deed' },
      { term: 'zone code', means: 'the short label, like R-1, for a zoning district' },
      { term: 'mill rate', means: 'a tax rate in dollars per $1,000 of assessed value' },
      { term: 'assessed value', means: 'the value the assessor sets on property for taxes' },
      { term: 'delinquent tax', means: 'a property tax that wasn’t paid by its due date' },
    ],
    homework: {
      deed: 'Fill in your record table: five rows, each with a source and a date',
      how: '1. Make your table with four columns: fact, source, date looked, what it says. 2. Fill five rows: owner and parcel number, last deed, mortgages or liens, zoning, taxes. 3. Where you can’t find something, write “not found” and what you searched. 4. Save a screenshot or copy of each record in your folder, unaltered. About 40 minutes, in one or two sittings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law302-15',
    title: 'Your project: check and improve the brief',
    minutes: 13,
    goals: [
      'Cross-check facts against a second source and label each one',
      'Treat a mismatch as a finding, and list what needs a professional',
      'Tighten a draft by cutting guesses and adding dates',
    ],
    steps: [
      {
        say: 'Today you check your own work. Act like Ms. Cole: read every line and ask, “How do I know this?” A brief nobody checked isn’t ready to show.',
        board: {
          title: 'LAW 302 · Lesson 15: Check the Brief',
          lines: [
            'Every fact gets two looks, if a second source exists',
            'A mismatch is a finding, not a failure',
            'List what you could not find',
            'Mark what needs a lawyer or surveyor',
          ],
        },
      },
      { say: 'The method is a cross-check. Where two sources overlap, compare them. If they agree, your fact is stronger. If not, you have something to report.' },
      {
        say: 'Here are the cross-checks that fit your table. Do as many as your records allow.',
        board: {
          title: 'Cross-checks for a property',
          lines: [
            'Owner name: assessor against the latest deed',
            'Lot size: assessor’s acres against the plat’s sides',
            'Legal description: deed, plat and tax record',
            'Tax: the bill against value × mill rate',
            'Dates: does each deed follow the one before it?',
          ],
        },
      },
      { say: 'A worked example. The assessor says 0.25 acre. The plat shows the lot is 75 feet by 150 feet. One acre is 43,560 square feet.' },
      { say: 'Multiply: 75 × 150 = 11,250 square feet. Divide by 43,560: about 0.26 acre. That is close to 0.25, so the two sources agree within rounding.' },
      {
        solve: {
          title: 'Square feet to acres',
          prompt: 'A plat shows a lot 100 feet by 100 feet. One acre is 43,560 square feet. How many acres is the lot? Round to two decimal places.',
          answer: 0.23,
          tolerance: 0.005,
          unit: 'acre',
          accept: ['.23', '0.23 acres'],
          hints: [
            'First find the area in square feet: 100 × 100.',
            '10,000 ÷ 43,560.',
          ],
          solution: '100 × 100 = 10,000 square feet. 10,000 ÷ 43,560 ≈ 0.2296, which rounds to 0.23 acre.',
          after: 'If the assessor says 0.30 acre for the same lot, the sources disagree. That is worth a line in your brief.',
        },
      },
      {
        check: {
          ask: 'The assessor lists 0.30 acre, but the plat’s dimensions give 0.23 acre. What is the best move?',
          replies: ['Use the larger number', 'Report both, note the mismatch, and say a survey would settle it', 'Average the two', 'Delete the assessor’s number'],
          right: 1,
          why: 'Both figures are real records. Assessors’ numbers are for taxes and are often rounded or old. A survey settles the actual boundary, so say that.',
        },
      },
      { say: 'A mismatch isn’t a mistake in your work. It’s a finding. The only mistake is hiding it or picking a number and not telling the reader.' },
      {
        say: 'Give every fact one of four labels. A reader can then see in one glance what is solid and what is not.',
        board: {
          title: 'Four labels for every fact',
          lines: [
            'Confirmed: two sources agree',
            'Single source: one record only',
            'Not found: searched, nothing shown',
            'Needs a professional: a lawyer, surveyor or title company',
          ],
        },
      },
      {
        check: {
          ask: 'The assessor’s record says the owner is “M. Alvarez.” The deed says “Maria Alvarez-Cruz.” How do you label the owner’s name?',
          replies: ['Confirmed; it’s the same name', 'Not found', 'Flag the difference: probably one person, but not confirmed', 'Wrong; delete the row'],
          right: 2,
          why: 'It is likely the same person, but the records differ, so don’t call it confirmed. Report both spellings and say what would settle it, such as a signed deed.',
        },
      },
      { say: 'Check dates, too. Say a 2003 deed comes from “Baker,” but the previous deed went to “Barker.” Is that a typo or a missing link? Don’t guess; flag it.' },
      { say: 'Then list what only a professional can answer: where exactly the line is, whether the title is insurable, and whether an easement affects your plans.' },
      {
        check: {
          ask: 'Which item belongs on a “needs a professional” list?',
          replies: ['The zone code', 'The date of the last sale', 'The spelling of the owner’s name', 'Exactly where the boundary lies on the ground'],
          right: 3,
          why: 'Only a licensed surveyor can say where the line lies on the ground. The zone code, a sale date and a name are things you can read in the records.',
        },
      },
      { say: 'Fix problems; don’t hide them. If a check turns up a doubt, the honest line in your brief is worth more than a smooth one that hides it.' },
      {
        say: 'Last, tighten the draft. A short, clear brief gets read, and a long, fuzzy one doesn’t.',
        board: {
          title: 'Improving the draft',
          lines: [
            'Cut guesses; keep facts that have sources',
            'Add the date to every row',
            'Say “I could not find,” not “none exists”',
            'Put the open questions together on one page',
          ],
        },
      },
      { say: 'If you can, ask someone to read it cold. A parent, a roommate or a friend. Wherever they get lost is where your brief is unclear.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three open questions your brief cannot answer, and who could answer each one.',
          example: 'Where the line runs exactly: a surveyor. Whether title is insurable: a title company. Whether the easement blocks a shed: a lawyer.',
        },
      },
    ],
    recap: [
      'Cross-check every fact against a second source where you can: names, acres, legal descriptions, taxes and dates.',
      'A mismatch is a finding. Report both figures and what would settle it. Label each fact confirmed, single source, not found or needs a professional.',
      'Tighten the draft: cut guesses, add dates, say “I could not find,” and put open questions on one page. Ask someone to read it cold.',
    ],
    words: [
      { term: 'cross-check', means: 'comparing two sources for the same fact to see whether they agree' },
      { term: 'mismatch', means: 'a place where two records disagree' },
      { term: 'acre', means: 'a unit of land: 43,560 square feet' },
      { term: 'confirmed', means: 'a fact backed by two agreeing sources' },
      { term: 'open question', means: 'something the brief can’t answer and who might' },
    ],
    homework: {
      deed: 'Cross-check five facts, label each, and list three open questions',
      how: '1. Open your record table. 2. For five facts, find a second source and compare: owner name, lot size, legal description, tax bill, and deed dates. 3. Label each fact: confirmed, single source, not found, or needs a professional. 4. Write three open questions and who could answer each. 5. Ask one person to read your draft and note where they got lost. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law302-16',
    title: 'Your project: finish, show and use the brief',
    minutes: 14,
    goals: [
      'Assemble a two-page brief a stranger can follow',
      'Describe the project truthfully on a résumé and in an interview',
      'Name where to go next, and when to call a real professional',
    ],
    steps: [
      {
        say: 'This is finish day. A brief is written for a reader. The best ones answer the main question on page one and put the proof behind it.',
        board: {
          title: 'LAW 302 · Lesson 16: Finish and Show',
          lines: [
            'Two pages a stranger can follow',
            'Page 1: summary and the five answers',
            'Page 2: the table, open questions, limits',
            'Then show it, and say it in a sentence',
          ],
        },
      },
      {
        say: 'Lay it out the same way every time. Readers who open a second brief from you should know right where to look.',
        board: {
          title: 'The Property Brief',
          lines: [
            'Header: address, parcel number, date, your name',
            'Summary: the five answers, one line each',
            'Table: fact, source, date, label',
            'Open questions, and what needs a professional',
            'Footer: information only, not legal advice',
          ],
        },
      },
      { say: 'Use the four labels from last time. A reader should see at once what is confirmed and what is a guess.' },
      { say: 'Put the answer first. A busy reader may read only the top lines, so the most important finding, good or bad, goes in the summary.' },
      { say: 'Keep your tone plain and exact. Say, “The 2015 mortgage shows no release in the free index I searched.” Don’t say, “The owner owes the bank.”' },
      {
        check: {
          ask: 'Which line is best for the summary of a brief?',
          replies: ['Title is perfect.', 'The recorder’s index shows a 2015 mortgage with no release found; confirm with the lender.', 'The owner is hiding a loan.', 'Nothing to report.'],
          right: 1,
          why: 'It says what the record shows and what to do about it, without claiming more than the records prove or guessing at motives.',
        },
      },
      { say: 'Before you show it, read it aloud once. Awkward sentences are usually unclear thinking, and your ear catches them faster than your eye.' },
      { say: 'Then show it to someone: a parent, a roommate, a teacher, or the landlord if it is your rental. Ask one question: what is unclear? Fix that.' },
      {
        say: 'Now put it to work. This project can go in three places, and each wants a different telling.',
        board: {
          title: 'Putting it to work',
          lines: [
            'Portfolio: the brief, with names and address removed',
            'Résumé: “Researched public records for one parcel;',
            '   wrote a two-page, sourced summary with open items”',
            'Interview: the question, what you did, what you found',
          ],
        },
      },
      { say: 'On a résumé, use plain verbs: researched, compared, summarized. Don’t say “gave legal advice” or “examined title.” Those are licensed jobs.' },
      {
        check: {
          ask: 'Which résumé line about this project is accurate and safe?',
          replies: ['Gave legal advice on property disputes', 'Certified the title to a house', 'Practiced real estate law', 'Researched public records for one parcel and wrote a sourced two-page summary'],
          right: 3,
          why: 'It says what you did. The others claim work that only licensed lawyers, or title insurers, may do.',
        },
      },
      { say: 'In an interview, tell it as a story: the question, what you did, what you found, what you’d do next. One mismatch you caught beats ten smooth lines.' },
      {
        code: {
          title: 'Say it in an interview',
          kind: 'write',
          prompt: 'An interviewer asks about your project. Answer in three to six sentences: what you did, what records you used, one thing you found, and what you would do next. Don’t claim to have given legal advice. 50 to 120 words.',
          starter: 'I looked up a house.',
          tests: [
            { name: 'Mentions records', uses: 'record', flags: 'i' },
            { name: 'Says something found', uses: 'found|noticed|discovered|showed', flags: 'i' },
            { name: 'Says what comes next', uses: 'next|would', flags: 'i' },
            { name: 'Makes no claim of legal advice', lacks: 'gave legal advice|practiced law|certified the title', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: '50 to 120 words', words: [50, 120] },
          ],
          hints: [
            'Start with what the project was and which records you used.',
            'Then one real finding, and end with what you would do next.',
          ],
          solution: 'For my project I researched public records for one house and wrote a two-page Property Brief. I checked the assessor, the recorder’s index and the zoning map, and I labeled every fact as confirmed, single source or not found. The most useful thing I found was a mortgage with no release in the free index, which I flagged for a title company. Next, I would pay for a survey and ask a lawyer about the open items.',
          review: 'A good answer is a short story: what he did, the records he used, one concrete finding, and the next step. It makes no claim to have practiced law.',
          after: 'Told like that, one small project shows care, honesty and follow-through.',
        },
      },
      {
        say: 'Where to go next depends on your road. Here are a few real ones that build on what you did.',
        board: {
          title: 'What to learn next',
          lines: [
            'Real estate classes on Keystone: closing, finance, brokerage',
            'LAW 401: when a company, not a person, owns the land',
            'LAW 403: how land passes at a death',
            'A paralegal certificate, or a notary commission where offered',
          ],
        },
      },
      { say: 'In real life, when a purchase, lease or dispute is real, hire a real professional: a lawyer, a title company, a surveyor. Now you know what to ask.' },
      {
        check: {
          ask: 'A reader asks what to do about the unreleased mortgage in your brief. What is the best reply?',
          replies: ['Confirm with the lender and a title company; I can’t say it’s cleared', 'Ignore it', 'Sue the bank', 'It’s void after five years'],
          right: 0,
          why: 'The brief is information. Only the lender’s payoff or a recorded release shows a mortgage is cleared, and a title company or lawyer can say what to do.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what did the brief teach you about how ownership is recorded and limited?',
          look: ['record', 'owner', 'limit', 'source'],
          model: 'Ownership lives in public records: deeds show who holds the land, and mortgages, easements, covenants and zoning limit it. A fact is only as good as its source, so every claim needs a record and a date.',
        },
      },
    ],
    recap: [
      'A good brief is two pages: the summary and five answers first, then the table, the open questions and the limit that it is information, not advice.',
      'Describe it truthfully: researched, compared, summarized. Never claim to have given legal advice or examined title. In an interview, tell the story.',
      'Keep going with real estate, business associations or wills, and hire a lawyer, title company or surveyor when a real deal or dispute is at stake.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé line', means: 'one short entry that tells an employer what you did' },
      { term: 'summary', means: 'the short answer at the top of a document, before the proof' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or doing a lawyer’s work without a license' },
      { term: 'paralegal', means: 'a person trained to do legal work under a lawyer’s supervision' },
    ],
    homework: {
      deed: 'Finish your two-page brief, show it to one person, and write your résumé line',
      how: '1. Put your brief on two pages: the header, five-line summary, your table with labels, the open questions, and the footer “Information only, not legal advice.” 2. Read it aloud once and fix anything awkward. 3. Show it to one person and ask what is unclear; fix that. 4. Write one truthful résumé line and a three-sentence interview answer. 5. Save the final copy, with names and address removed, for your portfolio. About 45 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Pria leases her house to a tenant for two years. Which statement best describes what she holds afterward?',
    replies: ['Nothing; she has transferred it', 'Ownership of the land, with possession and use given to the tenant for the term', 'Only the right to collect rent, not ownership', 'A license to enter at any time'],
    right: 1,
    why: 'A lease passes one stick, possession and use for a time. Pria still owns the land and can sell it, subject to the lease.',
  },
  {
    ask: 'A deed reads, “To Grace for life, then to Hal.” Grace is alive. What does Hal hold?',
    replies: ['A fee simple, right now', 'Nothing until Grace sells', 'A remainder, waiting for Grace’s death', 'A reversion'],
    right: 2,
    why: 'Grace holds a life estate. Hal’s future right to the land when it ends is a remainder. A reversion is held by the grantor, not by a named third person.',
  },
  {
    ask: 'Which of these is most likely a fixture that goes with a house at sale unless the contract says otherwise?',
    replies: ['A freestanding bookshelf', 'A potted tree on the porch', 'A rented water cooler', 'A built-in oven'],
    right: 3,
    why: 'A built-in oven is firmly attached, made for the place, and meant to stay. The others are movable personal property.',
  },
  {
    ask: 'Three friends own land as joint tenants. One dies and leaves her share by will to her cousin. Who takes her share?',
    replies: ['Her cousin', 'The state', 'The two surviving joint tenants', 'It’s sold at auction'],
    right: 2,
    why: 'Survivorship passes a joint tenant’s share to the survivors at death. It beats the will. A tenant in common could leave a share by will.',
  },
  {
    ask: 'A tenant owes two weeks’ rent. Her landlord removes her door, with no court order. Is that generally allowed?',
    replies: ['Yes — rent is owed', 'No — most states ban self-help evictions; he must go to court', 'Yes, if the lease says so', 'Yes, after three days'],
    right: 1,
    why: 'Self-help — lockouts, removing doors, shutting off utilities — is barred in most states. A landlord must win an eviction case in court, even if rent is owed.',
  },
  {
    ask: 'A home buyer’s contract is contingent on a satisfactory inspection. The inspection finds a failing foundation. What may the buyer do?',
    replies: ['Cancel under the contingency and generally recover the deposit', 'Keep going; contingencies are not binding', 'Keep the house and sue the inspector', 'Cancel and lose the deposit'],
    right: 0,
    why: 'A contingency is a condition. When it isn’t met, the buyer’s duty to close never arises, and the deposit is usually returned.',
  },
  {
    ask: 'Which deed makes no promise about the quality of the seller’s title?',
    replies: ['A general warranty deed', 'A special warranty deed', 'A deed with a legal description', 'A quitclaim deed'],
    right: 3,
    why: 'A quitclaim passes whatever interest the seller has, with no warranties. Warranty deeds promise good title, in different degrees.',
  },
  {
    ask: 'Under a notice recording act, B buys land for value, knowing nothing of A’s unrecorded earlier deed, and records. Who owns?',
    replies: ['A, who bought first', 'The seller', 'B, a bona fide purchaser', 'They co-own it'],
    right: 2,
    why: 'Recording acts protect later buyers who pay without notice. A could have protected herself by recording at once.',
  },
  {
    ask: 'A subdivision’s recorded rules limit homes to one story. You buy a lot there and plan two stories. Is the rule likely enforceable against you?',
    replies: ['No — you never signed it', 'No — only governments make building rules', 'Yes, but only if you built within a year', 'Probably yes — a recorded covenant can run with the land'],
    right: 3,
    why: 'A covenant that is written, meant to bind later owners, tied to land use and recorded gives you notice. It may be enforced by injunction.',
  },
  {
    ask: 'A city passes a rule that bans all building on a family’s only lot, wiping out nearly all its value, with no payment. What is the best legal argument for the owner?',
    replies: ['It is a taking that requires just compensation', 'It is an easement by necessity', 'It is adverse possession', 'Zoning is never reviewable'],
    right: 0,
    why: 'A regulation that goes too far, such as destroying nearly all of a land’s value, can be a taking under the Fifth Amendment, which requires just compensation.',
  },
  {
    ask: 'Tess holds a life estate, with a remainder to Uri. She cuts every tree on the land to sell the lumber. Can Uri object?',
    replies: ['No; a life tenant owns everything on the land', 'Only after Tess dies', 'Yes; stripping the land is waste, and Uri can ask a court to stop it', 'No; Uri holds nothing yet'],
    right: 2,
    why: 'A life tenant may not spoil the land’s value for the person who comes next. Uri’s remainder is a real interest today, so he may seek a court order against waste.',
  },
  {
    ask: 'Three equal tenants in common own land. Rafa pays the whole $6,000 property tax bill. What can he generally seek from the other two?',
    replies: ['$2,000 from each', 'Nothing; each pays only for himself', '$3,000 from each', 'The other owners’ shares of the land'],
    right: 0,
    why: 'A co-owner who pays more than his share can usually seek contribution. His own third is $2,000, so he can seek the other $4,000: $2,000 from each.',
  },
  {
    ask: 'A landlord keeps $500 of a deposit to repaint walls that faded over five years of ordinary living. Is that generally allowed?',
    replies: ['Yes; any repainting may be charged', 'Yes, if the lease is in writing', 'Yes, but only after two years', 'No; ordinary wear and tear is the landlord’s cost'],
    right: 3,
    why: 'Faded paint from ordinary living is normal wear and tear. A landlord may deduct for unpaid rent and for damage beyond normal use, not for aging.',
  },
  {
    ask: 'Under a notice statute, O sells to A, who doesn’t record. O then sells to B, who knows about A’s deed, and B records. Who wins?',
    replies: ['B, because he recorded', 'A, because B had notice and isn’t a protected buyer', 'Whoever paid more', 'O keeps the land'],
    right: 1,
    why: 'Recording acts protect later buyers who pay without notice. B knew of A’s deed, so he isn’t protected, and A’s earlier deed prevails.',
  },
  {
    ask: 'A lot is 50 feet wide and 110 feet deep. The setbacks are front 25 feet, rear 15 feet and 5 feet on each side. What is the largest buildable area?',
    replies: ['3,000 square feet', '2,800 square feet', '3,500 square feet', '2,400 square feet'],
    right: 1,
    why: 'Width: 50 − 5 − 5 = 40 feet. Depth: 110 − 25 − 15 = 70 feet. Area: 40 × 70 = 2,800 square feet.',
  },
  {
    ask: 'The day before closing, an email that seems to come from the title company gives new wiring instructions. What should you do?',
    replies: ['Wire the money right away', 'Reply to the email to confirm', 'Call a number you already had for the title company before sending anything', 'Wire half now and half later'],
    right: 2,
    why: 'Wire fraud often uses a look-alike email. Confirm any new instructions by phone at a number you already had, never one in the email.',
  },
  {
    ask: 'A title commitment shows an unreleased 2009 mortgage on the seller’s record, though she says it was paid. What should happen before closing?',
    replies: ['Get a payoff statement or a recorded release, and have the title company clear it', 'Nothing; her word is enough', 'The buyer should pay it off', 'The deal must be canceled in every case'],
    right: 0,
    why: 'A recorded mortgage remains a lien until a release is recorded. If it was paid, a release should exist; if not, it is paid off from the seller’s proceeds at closing.',
  },
  {
    ask: 'A clinic volunteer is asked, “Should I stop paying my rent?” Which answer fits a volunteer’s role?',
    replies: ['“Yes, stop now.”', '“No, never.”', '“Ask your landlord what you should do.”', '“I can share what the law says in general; our attorney must advise you on your case.”'],
    right: 3,
    why: 'Non-lawyers may give legal information but not advice. Rent withholding has strict, state-specific steps, and a wrong move can lead to eviction.',
  },
  {
    ask: 'You searched only a free online index and found no easement. Which wording is best in your property brief?',
    replies: ['There are no easements on the property.', 'No easement found in the free index searched on this date; a title search could find more.', 'The easement list is probably wrong.', 'Easements are not a concern here.'],
    right: 1,
    why: 'A free index search can’t prove that nothing exists. The honest line says what you searched, when, and that a fuller search might find more.',
  },
  {
    ask: 'Which résumé line is accurate for a student who researched public records on one house and wrote a sourced summary?',
    replies: ['Gave legal advice on property ownership', 'Certified the title of a house', 'Researched public records for one parcel and wrote a sourced summary of ownership and limits', 'Practiced real estate law'],
    right: 2,
    why: 'It states exactly what he did. Legal advice, practicing law and certifying title are things only licensed lawyers or title insurers do.',
  },
];

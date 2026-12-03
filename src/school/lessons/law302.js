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
            'Leave it in a will    ·   Borrow against it',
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
              see: 'Seven sticks, each marked: possess, use, exclude, sell, give, lease, will. Held together in one hand, they are a fee simple absolute: all the rights, for ever.',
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
          replies: ['Yes — three years is always enough', 'Yes, if he paid taxes on it', 'No — he has no deed', 'Probably not yet — the period is usually far longer, and he must meet every element'],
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
            'A lease over a year must be in writing',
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
              see: 'Assignment hands over the whole remaining lease; the new tenant deals with the landlord. A sublease passes only part of it. The first tenant stays on the hook. Many leases require consent for either.',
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
      { say: 'The buyer usually pays earnest money, a good-faith deposit. It’s applied to the price at closing, or lost if the buyer backs out without a reason.' },
      { say: 'Many contracts let the seller keep the earnest money if the buyer backs out for no reason. That’s liquidated damages, from Contracts.' },
      {
        say: 'Buyers protect themselves with contingencies: conditions that let them walk away and keep the deposit if they aren’t met. These are the usual ones.',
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
      'A sale starts as a signed contract with earnest money and contingencies. A contingency that fails lets the buyer cancel and usually keep the deposit.',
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
      { say: 'The buyer must also have notice, usually from the recorded covenants. An owners association enforces them, often by a court order, an injunction.' },
      {
        check: {
          ask: 'A recorded declaration says a subdivision’s homes must be earth-toned. You buy there and paint yours bright pink. Can the association enforce it?',
          replies: ['No — you never signed it', 'Probably yes — the covenant runs with the land and was recorded', 'No — only the government enforces such rules', 'Yes, but only against the first owner'],
          right: 1,
          why: 'A recorded covenant that touches the land’s use binds later owners with notice, even if they never signed. Covenants that discriminate are never enforced, under the Fair Housing Act.',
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
              replies: ['A covenant', 'An appurtenant easement', 'A license'],
              right: 1,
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
              replies: ['No — you must leave at once', 'Generally yes — a legal nonconforming use may continue', 'Only if you pay a fee every year'],
              right: 1,
              why: 'A use that was lawful before the zoning change is usually allowed to continue as a nonconforming use, “grandfathered.” It may be limited if you expand or abandon it.',
            },
            {
              do: 'Read the Fifth Amendment',
              see: '“… nor shall private property be taken for public use, without just compensation.” Eminent domain: the government may take land for public use if it pays. A rule that wipes out a land’s value may also be a taking.',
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
            'Rules: use, height, lot size, setbacks',
            'Variance: an exception for real hardship',
            'Special use permit: allowed with conditions',
            'Rezoning: a legislative change to the map',
          ],
        },
      },
      { say: 'The takings rule: the government may take private land for public use, by eminent domain, if it pays just compensation. That is the Fifth Amendment.' },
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
    replies: ['A freestanding bookshelf', 'A built-in oven', 'A potted tree on the porch', 'A rented water cooler'],
    right: 1,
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
    replies: ['A general warranty deed', 'A special warranty deed', 'A quitclaim deed', 'A deed with a legal description'],
    right: 2,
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
];

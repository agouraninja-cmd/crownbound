// RE 202 — Real Estate Law & Contracts. Professor Marisol Quintanilla, the
// Closing Room, in the Land Office. Four lessons and the final test; the
// shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 're202-1',
    title: 'Holding title: deeds and the ways to own',
    minutes: 13,
    goals: [
      'Tell a general warranty, special warranty and quitclaim deed apart',
      'Describe tenancy in common, joint tenancy and tenancy by the entirety',
      'Work out what each owner gets when one dies or the property sells',
    ],
    steps: [
      {
        say: 'Welcome to Real Estate Law. The law decides whose house it is, and the rules sit in the paper. Today: the deed, and the ways to co-own.',
        board: {
          title: 'Holding Title',
          lines: [
            'Title and deed: the right and the paper',
            'Three kinds of deed',
            'Ways to own: alone, or together',
            'What happens at death and at sale',
          ],
        },
      },
      { say: 'Title is the legal right of ownership. A deed is the signed paper that passes it. People say "title" for both, but keep them apart in your head.' },
      {
        say: 'Deeds differ in what the seller promises. Copy this down. It matters on the day something goes wrong.',
        board: {
          title: 'Three kinds of deed',
          lines: [
            'General warranty: promises about the whole history',
            'Special warranty: promises only about the seller\'s time',
            'Quitclaim: no promises at all',
            'Strongest → weakest, in that order',
          ],
        },
      },
      { say: 'A general warranty deed promises the seller owns the land, can sell it, and that nobody else has a claim. The promise reaches back before his time.' },
      { say: 'A special warranty deed promises only that he did nothing to harm the title while he owned it. It says nothing about what earlier owners did.' },
      { say: 'A quitclaim deed passes whatever the grantor has, even if that is nothing.' },
      { say: 'It is common between family members and to clear up a cloud. Never accept one blind.' },
      { say: 'In some western states a "grant deed" is common. It carries a few implied promises, roughly between special warranty and quitclaim. Check your state.' },
      {
        check: {
          ask: 'A seller offers a quitclaim deed to a buyer who is paying full market price. What should worry the buyer?',
          replies: [
            'A quitclaim deed cannot transfer title',
            'The deed makes no promises, so a title defect leaves her no claim on him',
            'Quitclaim deeds cannot be recorded',
            'The seller keeps the right to the land',
          ],
          right: 1,
          why: 'A quitclaim transfers what the seller has but promises nothing about it. For a full-price sale the buyer wants a warranty deed and title insurance.',
        },
      },
      { say: 'Whatever the type, a deed must be delivered: handed over with the intent to pass title now, and accepted.' },
      { say: 'A signed deed left in a drawer has not passed anything.' },
      {
        say: 'Now how people hold title. One owner holds in severalty. When two or more own together, the law offers different forms.',
        board: {
          title: 'Tenancy in common',
          lines: [
            'Any number of owners; shares may be unequal',
            'Each owns an undivided share (60/40, 1/3 each)',
            'Each can sell or leave his share by will',
            'No right of survivorship',
            'The default if the deed does not say otherwise (in most states)',
          ],
        },
      },
      {
        say: 'Joint tenancy is different. The owners hold equal shares, and when one dies, the others take the share automatically. That is survivorship.',
        board: {
          title: 'Joint tenancy: four unities',
          lines: [
            'Time: all acquire at the same moment',
            'Title: all on the same deed',
            'Interest: equal shares',
            'Possession: each may use the whole property',
            'Right of survivorship: the survivors take it',
          ],
        },
      },
      { say: 'Selling your share breaks a joint tenancy. The buyer becomes a tenant in common with the others, and survivorship no longer covers that share.' },
      {
        say: 'Tenancy by the entirety is for married couples in some states: neither can sell alone, and the survivor owns it all.',
        board: {
          title: 'Other forms',
          lines: [
            'Tenancy by the entirety: spouses; survivorship; both must sign',
            'Community property: some states, mostly the West',
            'Each spouse owns half of what is earned in the marriage',
            'Life estate: owned for one\'s life, then it passes on',
            'Rules vary by state: check yours',
          ],
        },
      },
      {
        lab: {
          title: 'How should they hold title?',
          at: 0,
          intro: 'Come to the demonstration table. I have five situations. Pick the deed or the form of ownership that fits each one.',
          steps: [
            {
              do: 'Read the first case',
              ask: 'Two sisters inherit a house. One wants her half to go to her own children when she dies. Which form fits?',
              replies: ['Tenancy by the entirety', 'Joint tenancy', 'Tenancy in common'],
              right: 2,
              why: 'In a tenancy in common each owner can leave her share by will. Joint tenancy would give her share to her sister instead.',
            },
            {
              do: 'Read the second case',
              ask: 'Three friends buy a rental on one deed, on one day, in equal shares. They want the survivors to take over. Which form?',
              replies: ['Joint tenancy', 'Tenancy in common', 'Life estate'],
              right: 0,
              why: 'Joint tenancy has the four unities (time, title, interest, possession) and survivorship. All three are present here.',
            },
            {
              do: 'Read the third case',
              ask: 'A married couple wants the survivor to own the house, and neither to be able to sell alone. Their state allows it. Which form?',
              replies: ['Tenancy by the entirety', 'Tenancy in common', 'Severalty'],
              right: 0,
              why: 'Tenancy by the entirety, in the states that allow it, gives married couples survivorship and bars either spouse from selling alone.',
            },
            {
              do: 'Read the fourth case',
              ask: 'Hal sells to Rosa and promises to defend her title against all claims, even from before he owned it. Which deed?',
              replies: ['Quitclaim deed', 'Special warranty deed', 'General warranty deed'],
              right: 2,
              why: 'A general warranty deed covers the whole history of the title, not only the seller\'s time. It is the strongest.',
            },
            {
              do: 'Read the fifth case',
              ask: 'A bank sells a foreclosed house and promises only that it did nothing wrong while it owned it. Which deed?',
              replies: ['General warranty deed', 'Special warranty deed', 'Quitclaim deed'],
              right: 1,
              why: 'A special warranty deed covers only the seller\'s own period of ownership. Banks and companies commonly use it.',
            },
          ],
          record: 'In your own words: what is the main difference between joint tenancy and tenancy in common?',
          after: 'Survivorship is the difference. It decides who gets a share when an owner dies.',
        },
      },
      {
        check: {
          ask: 'Three people hold as joint tenants. One sells her share to a stranger. What is the stranger\'s position?',
          replies: [
            'A tenant who must pay rent',
            'A joint tenant with all rights of survivorship',
            'The sole owner of the house',
            'A tenant in common with the other two, with no survivorship on that share',
          ],
          right: 3,
          why: 'Selling a share breaks the unities of time and title for that share. The buyer holds as a tenant in common, and the other two stay joint tenants of their shares.',
        },
      },
      {
        solve: {
          title: 'Splitting the proceeds',
          prompt: 'Two co-owners hold as tenants in common, 60% and 40%. The house sells and nets $250,000 after all costs and the mortgage. How much does the 40% owner receive?',
          answer: 100000,
          unit: 'dollars',
          hints: [
            'In a tenancy in common each owner gets proceeds in proportion to his share, not half and half.',
            '40% of $250,000 is 0.40 × 250,000.',
          ],
          solution: 'Shares are 60% and 40%, so proceeds are split the same way. 0.40 × $250,000 = $100,000 for the 40% owner; 0.60 × $250,000 = $150,000 for the other.',
          after: 'A hundred thousand. Unequal shares are fine in a tenancy in common.',
        },
      },
      {
        solve: {
          title: 'After a death',
          prompt: 'Three people own a cabin as joint tenants. One dies. What fraction of the cabin does each survivor now own? Type it as a fraction or a decimal.',
          answer: 0.5,
          accept: ['1/2', 'one half', 'half'],
          hints: [
            'Survivorship: the dead owner\'s share does not go to his heirs. It goes to the other owners.',
            'Two owners remain, and joint tenants hold equal shares.',
          ],
          solution: 'The dead owner\'s share passes automatically to the survivors, outside his will. Two joint tenants remain, each with an equal share: 1/2 each.',
          after: 'One half each, with no probate needed for that share. That is why people choose joint tenancy.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three kinds of deed, in order from the most to the least protection for the buyer.',
          example: 'General warranty covers the whole history of the title. Special warranty covers only the seller\'s time. Quitclaim promises nothing.',
        },
      },
      { pause: 'Any questions? Ask which form a particular family should choose and I will tell you what the law cares about, and what to send to a lawyer.' },
    ],
    recap: [
      'A general warranty deed promises the whole history of the title, a special warranty only the seller\'s time, a quitclaim nothing.',
      'A deed must be delivered with intent to pass title and accepted. Recording protects against later claims.',
      'Tenants in common hold separate shares that pass by will; joint tenants have equal shares and survivorship.',
      'Tenancy by the entirety is for spouses in some states. Rules, including community property, vary by state.',
    ],
    words: [
      { term: 'title', means: 'the legal right of ownership of property' },
      { term: 'general warranty deed', means: 'a deed that promises the title is good, against all earlier claims' },
      { term: 'special warranty deed', means: 'a deed that promises only that the seller did nothing wrong while owning' },
      { term: 'quitclaim deed', means: 'a deed that passes whatever interest the grantor has, with no promises' },
      { term: 'tenancy in common', means: 'co-ownership in separate shares, without survivorship' },
      { term: 'joint tenancy', means: 'equal co-ownership with the right of survivorship' },
      { term: 'survivorship', means: "the surviving owners' automatic right to a dead owner's share" },
      { term: 'tenancy by the entirety', means: 'married couple co-ownership with survivorship, where a state allows it' },
    ],
    homework: {
      deed: 'Look up your state\'s common deed types and forms of co-ownership',
      how: 'Search for your state\'s real estate commission or bar association guide to deeds. Find which deed is most common for home sales in your state, and whether it allows tenancy by the entirety or is a community property state. Write three sentences saying what you found and one question you would ask a real estate attorney.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 're202-2',
    title: 'Liens, easements and title insurance',
    minutes: 13,
    goals: [
      'Tell a lien from an easement and a voluntary lien from an involuntary one',
      'Read a title report and spot what must be cleared before closing',
      'Say what title insurance covers, and what it does not',
    ],
    steps: [
      {
        say: 'You can own land and still not own it free. Other people may hold claims on it. Today: the claims that attach to land, and the insurance against them.',
        board: {
          title: 'Liens, Easements, Title',
          lines: [
            'Liens: claims for money',
            'Easements: rights of use',
            'The title search and clouds on title',
            'Title insurance',
          ],
        },
      },
      { say: 'Lawyers call any claim, lien or limit on a property an encumbrance. Two kinds matter most here: liens and easements. Do not confuse them.' },
      {
        say: 'A lien is a claim on property that secures a debt; unpaid, it can force a sale. A voluntary lien is one the owner chose.',
        board: {
          title: 'Liens',
          lines: [
            'Voluntary: a mortgage or deed of trust',
            'Involuntary: property tax lien, judgment lien',
            'Involuntary: mechanic\'s lien (unpaid contractor)',
            'Involuntary: IRS lien for unpaid federal taxes',
            'A lien secures a debt; an easement is a right of use',
          ],
        },
      },
      { say: 'Priority is mostly first in time: the earlier recorded lien is paid first. But in most places unpaid property taxes jump the line, whatever the date.' },
      { say: 'Mechanic\'s lien priority differs by state. Some let the lien relate back to the day work began.' },
      { say: 'If you are buying, a recorded lien must be paid and released at or before closing.' },
      {
        check: {
          ask: 'A homeowner never paid a contractor for a kitchen remodel. The contractor records a mechanic\'s lien. What kind of lien is it?',
          replies: [
            'Involuntary, because the owner did not choose to give it',
            'Voluntary, because the owner hired the contractor',
            'A tax lien',
            'It is an easement',
          ],
          right: 0,
          why: 'The owner never agreed to a lien on the house. The law created it for the unpaid contractor. Voluntary liens, like a mortgage, are ones the owner grants.',
        },
      },
      {
        say: 'An easement is not a debt. It is a right to use part of someone else\'s land for one purpose. The land that carries the burden is the servient estate.',
        board: {
          title: 'Easements',
          lines: [
            'Appurtenant: benefits a neighboring parcel; runs with the land',
            'In gross: benefits a person or utility, not a parcel',
            'Created by grant, necessity, implication or prescription',
            'Ended by release, merger or abandonment',
            'A license is only revocable permission',
          ],
        },
      },
      { say: 'A driveway shared with the neighbor is an appurtenant easement.' },
      { say: 'A power line along the back ten feet is an easement in gross. Both bind whoever owns the land next.' },
      { say: 'An easement by prescription can arise from long, open use without permission, for the period your state sets.' },
      { say: 'An encroachment is different: a shed over the line, a trespass.' },
      {
        say: 'To find these claims, someone searches the record and builds the chain of title. A gap, a missing release or a forgery is a cloud on title.',
        board: {
          title: 'Clouds on title',
          lines: [
            'A mortgage paid off but never released of record',
            'A recorded lien or judgment against the owner',
            'A forged or defective deed in the chain',
            'An heir who never signed away an interest',
            'A recording or surveying error',
          ],
        },
      },
      { say: 'Even a careful search can miss things: forgery, a hidden heir, a clerk\'s mistake.' },
      { say: 'Title insurance covers the loss from defects that existed before you bought.' },
      {
        say: 'An owner\'s policy protects the buyer; a lender\'s protects the loan. The premium is paid once, and cover lasts while you or your heirs own it.',
        board: {
          title: 'Title insurance',
          lines: [
            'Owner\'s policy: protects the buyer, one premium, for good',
            'Lender\'s policy: protects the loan amount; lenders require it',
            'Covers defects from BEFORE the policy date',
            'Not covered: defects you knew of, zoning, later events',
          ],
        },
      },
      {
        check: {
          ask: 'Two years after closing, a long-lost heir of an earlier owner claims part of the house. Which insurance responds?',
          replies: [
            'Flood insurance',
            'Homeowners insurance',
            'The owner\'s title insurance',
            'Mortgage life insurance',
          ],
          right: 2,
          why: 'A claim based on a defect in the title before you bought is the job of the owner\'s title policy. Homeowners insurance covers damage to the house, not old claims.',
        },
      },
      { say: 'Gloria has the title report for a house on this street. Read it with her, the way she reads it before every closing.' },
      {
        lab: {
          title: 'Reading a title report',
          at: 1,
          intro: 'Gloria has a real-style title report on the table. Your job is to decide what must be cleared before the buyer can close.',
          steps: [
            {
              do: 'Read the chain of title',
              see: '1998: deed, Hale to Moreno. 2006: mortgage to First Bank. 2012: release of the First Bank mortgage. 2015: mortgage to Lakeside Credit Union. No release of it appears.',
            },
            {
              do: 'Check the 2015 mortgage',
              ask: 'The Lakeside mortgage was never released. What must happen at closing?',
              replies: [
                'Nothing, old mortgages expire on their own',
                'It must be paid off from the sale proceeds and a release recorded',
                'The buyer quietly takes it over',
              ],
              right: 1,
              why: 'A mortgage stays on the record until a release is recorded. The title company will require payoff and a release so the buyer gets clear title.',
            },
            {
              do: 'Read the 2021 entry',
              see: 'A contractor recorded a mechanic\'s lien for $9,800 for an unpaid kitchen remodel.',
            },
            {
              do: 'Decide what the seller must do',
              ask: 'What is the usual way to deal with the mechanic\'s lien before closing?',
              replies: [
                'Pay or settle it and record a release, often from the proceeds',
                'Ignore it, because liens vanish when a house sells',
                'Ask the buyer to pay it after closing',
              ],
              right: 0,
              why: 'A recorded lien follows the land. It is normally paid off at closing from the seller\'s proceeds, and a release is recorded.',
            },
            {
              do: 'Read the easement',
              see: 'A 1974 recorded utility easement runs along the back ten feet. Crews may enter to maintain the lines. The buyer owns the land but cannot build on the strip.',
            },
            {
              do: 'Think about what the search missed',
              ask: 'Later a forged 1990 deed is found in the chain. Who is protected?',
              replies: [
                'The buyer, if she bought an owner\'s title policy',
                'Nobody; the county pays',
                'Only the lender',
              ],
              right: 0,
              why: 'Forgery is a hidden defect that existed before she bought. An owner\'s title policy is built for exactly that. A lender\'s policy would protect only the lender.',
            },
          ],
          record: 'In your own words: which items on a title report must be cleared and which can stay?',
          after: 'Liens get paid and released. Easements usually stay, but the buyer must know about them.',
        },
      },
      {
        solve: {
          title: 'What the seller nets',
          prompt: 'A home sells for $380,000. At closing the title company pays off the first mortgage ($210,000), unpaid property taxes ($4,200) and a judgment lien ($12,500). How much of the price is left for the seller, before commission and other costs?',
          answer: 153300,
          unit: 'dollars',
          hints: [
            'Add up everything that has to be paid off: 210,000 + 4,200 + 12,500.',
            'Liens total $226,700. Subtract that from $380,000.',
          ],
          solution: 'Payoffs: 210,000 + 4,200 + 12,500 = $226,700. 380,000 − 226,700 = $153,300 left before commission and closing costs.',
          after: 'Over a hundred and fifty thousand, but only after every lien is paid. Title cannot be passed clean any other way.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between a lien and an easement, with an example of each.',
          example: 'A lien secures a debt, like a mortgage, and can lead to a forced sale. An easement is a right to use land, like a utility strip, and does not secure money.',
        },
      },
      { pause: 'Any questions? Title insurance is the topic buyers understand least. Ask me now.' },
    ],
    recap: [
      'A lien secures a debt and can force a sale; an easement is a right to use part of another\'s land.',
      'Liens are voluntary (a mortgage) or involuntary (taxes, judgments, contractors). Property taxes usually take priority over earlier liens.',
      'A title search builds the chain of title and finds clouds. Liens are paid and released before closing.',
      'Title insurance covers hidden defects from before the policy: owner\'s for the buyer, lender\'s for the loan.',
    ],
    words: [
      { term: 'encumbrance', means: 'any claim, lien or limit that burdens the title to property' },
      { term: 'lien', means: 'a claim on property that secures a debt' },
      { term: 'mechanic\'s lien', means: 'a lien filed by someone who built or repaired and was not paid' },
      { term: 'easement', means: 'a right to use part of another\'s land for a specific purpose' },
      { term: 'encroachment', means: 'a structure or use that extends over a property line without permission' },
      { term: 'cloud on title', means: 'a defect or claim that makes ownership uncertain' },
      { term: 'title insurance', means: 'a one-time policy covering loss from title defects that existed before purchase' },
    ],
    homework: {
      deed: 'Read a sample title commitment and mark every lien and easement',
      how: 'Search for a sample title commitment or preliminary title report (title companies post examples). Read the exceptions section. Mark each item as a lien or an easement, and note which one would have to be paid off before closing. Write what the owner\'s policy would and would not cover.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 're202-3',
    title: 'The purchase agreement: offer, acceptance, contingencies',
    minutes: 13,
    goals: [
      'List what makes a real estate contract valid and enforceable',
      'Follow offer, counteroffer and acceptance, and say when a contract exists',
      'Use contingencies and deadlines, and say what happens on default',
    ],
    steps: [
      {
        say: 'A handshake does not sell a house. By law a contract for real estate must be in writing. Today you learn what goes in it and where the traps are.',
        board: {
          title: 'The Purchase Agreement',
          lines: [
            'What makes a contract valid',
            'Offer, counteroffer, acceptance',
            'Contingencies and deadlines',
            'Default and remedies',
          ],
        },
      },
      {
        say: 'A valid contract needs these parts. Copy them. The one students forget is the last.',
        board: {
          title: 'A valid real estate contract',
          lines: [
            'Parties with legal capacity (adults, of sound mind)',
            'Offer and acceptance: a meeting of the minds',
            'Consideration: something of value from each side',
            'A lawful purpose; the property identified',
            'In writing and signed (the statute of frauds)',
          ],
        },
      },
      { say: 'The statute of frauds says a contract to sell land is not enforceable unless it is written and signed by the party you want to hold to it.' },
      { say: 'Verbal deals do not count.' },
      { say: 'The buyer\'s offer sets the terms: price, earnest money, financing, closing date, what stays with the house, and each contingency.' },
      { say: 'It also says how long the seller has to answer.' },
      { say: 'Until the seller accepts and the buyer hears about it, the buyer can withdraw the offer. After that there is a contract.' },
      {
        say: 'A counteroffer changes the terms. In law it rejects the original offer and creates a new one. The first offer is dead.',
        board: {
          title: 'Offer to contract',
          lines: [
            'Offer: $410,000, 10-day inspection, close in 45 days',
            'Counteroffer: $420,000, close in 30 days',
            'The original offer is now dead',
            'Acceptance must match the terms exactly',
            'Accepted and communicated → contract; note the effective date',
          ],
        },
      },
      {
        check: {
          ask: 'A buyer offers $300,000. The seller counters at $310,000. The buyer says no. Next day the seller says, "I accept your offer." Is there a contract?',
          replies: [
            'Yes, at $300,000, because the seller accepted',
            'No: her counter ended the first offer, so there was nothing left to accept',
            'Yes, at $310,000, the seller\'s last price',
            'Yes, but only if the buyer is told in writing',
          ],
          right: 1,
          why: 'A counteroffer rejects the original offer, so it is dead. The seller can only make a new offer, and the buyer is free to take it or not.',
        },
      },
      { say: 'Earnest money is the buyer\'s deposit. If the buyer defaults, the contract usually lets the seller keep it as agreed damages.' },
      { say: 'Specific performance is a court order to carry out the sale. Courts treat each parcel as unique, so a buyer may ask for it if the seller refuses.' },
      {
        say: 'Contingencies are conditions that let the buyer cancel and recover the deposit. They are the most important protection in the contract.',
        board: {
          title: 'Common contingencies',
          lines: [
            'Inspection: the home\'s condition is acceptable',
            'Financing: the buyer gets the loan',
            'Appraisal: it appraises for at least the price',
            'Title: the seller can deliver clear title',
            'Sale of the buyer\'s home (when included)',
          ],
        },
      },
      {
        say: 'Each contingency has a deadline, and time is usually of the essence: deadlines are strict. Miss one and the buyer may lose the right.',
        board: {
          title: 'Deadlines',
          lines: [
            'Counted from the effective date (the day of acceptance)',
            'Calendar days unless the contract says business days',
            'Act in writing before the deadline',
            'Silence usually waives the contingency',
            'Extensions must also be in writing',
          ],
        },
      },
      {
        check: {
          ask: 'A buyer has a 10-day inspection contingency. On day 11 she reports a bad roof and asks to cancel. What is the likely result?',
          replies: [
            'The seller must fix the roof',
            'She may cancel and keep the deposit',
            'She probably waived it by being silent, and may lose her deposit if she walks',
            'The contract is void automatically',
          ],
          right: 2,
          why: 'Deadlines are strict. Unless the seller agrees to extend in writing, silence past the deadline usually waives the contingency. Read the exact wording of your contract.',
        },
      },
      {
        solve: {
          title: 'Find the closing date',
          prompt: 'A contract is accepted on March 3 (the effective date). Closing is set for 45 calendar days after it. March has 31 days. On what date is the closing? Type the month and day.',
          answer: 'April 17',
          accept: ['Apr 17', 'April 17th', 'Apr. 17', '4/17'],
          hints: [
            'March 3 plus 28 days is March 31. That is 28 of the 45 days.',
            '45 − 28 = 17 more days, counted into April.',
          ],
          solution: 'March 3 + 28 days = March 31. The remaining 45 − 28 = 17 days run into April: April 17.',
          after: 'April 17. Count deadlines on a calendar. People miss them by a day more often than you would think.',
        },
      },
      { say: 'Between signing and closing, the buyer holds a right to the property, called equitable title.' },
      { say: 'Legal title passes at closing. Who bears a loss from a fire in between depends on your state.' },
      { say: 'Now try writing a clause yourself. Real contracts are clear and short. Get the who, the how long, and the consequence into one tight sentence or two.' },
      {
        code: {
          title: 'Write an inspection clause',
          kind: 'write',
          prompt: 'Write a short contract clause giving the buyer 10 days from the effective date to complete inspections, and the right to cancel and recover the earnest money if not satisfied.',
          starter: 'Buyer may inspect.',
          tests: [
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Mentions the inspection', uses: 'inspect', flags: 'i' },
            { name: 'Gives the 10 days', uses: '\\b(10|ten)\\b[\\s-]*(\\(10\\)\\s*)?(calendar\\s+)?days?', flags: 'i' },
            { name: 'Counts from the effective date', uses: 'effective\\s+date', flags: 'i' },
            { name: 'Lets the buyer cancel or terminate', uses: 'cancel|terminate', flags: 'i' },
            { name: 'Says the earnest money is returned', uses: '(earnest\\s+money[^.]*(return|refund|recover))|((return|refund|recover)[^.]*earnest\\s+money)', flags: 'i' },
          ],
          hints: [
            'Start with who has the right: "Buyer shall have ten (10) days from the effective date…"',
            'Then say what the buyer may do, and what happens to the earnest money.',
          ],
          solution: 'Buyer shall have ten (10) days from the effective date of this agreement to inspect the property at Buyer\'s expense. If Buyer is not satisfied with any inspection, Buyer may cancel this agreement by written notice before that period ends, and the earnest money shall be refunded to Buyer.',
          review: 'Look for a clear who, a stated period counted from the effective date, a right to cancel by written notice, and the return of the earnest money.',
          after: 'That is the shape of every contingency clause: who, how long, what they may do, what follows.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do buyers need contingencies and why are their deadlines so strict?',
          example: 'Contingencies let a buyer back out and keep the deposit if the home or loan fails. Deadlines are strict so that the seller is not left waiting, so I act in writing before they pass.',
        },
      },
      { pause: 'Any questions? Contracts are where real money is won and lost. Ask about any clause that looks odd.' },
    ],
    recap: [
      'A valid real estate contract has capable parties, offer and acceptance, consideration, a lawful purpose and a written, signed agreement.',
      'A counteroffer rejects the original offer. A contract exists once an offer is accepted and the acceptance is communicated.',
      'Contingencies let the buyer cancel and recover the deposit, but only if the buyer acts before each strict deadline.',
      'On a buyer\'s default, the contract often lets the seller keep the earnest money. A court may order specific performance.',
    ],
    words: [
      { term: 'statute of frauds', means: 'the law that real estate contracts must be written and signed' },
      { term: 'counteroffer', means: 'a response that changes the terms and rejects the original offer' },
      { term: 'effective date', means: 'the date a contract takes effect, from which deadlines are counted' },
      { term: 'contingency', means: 'a condition that must be met or the buyer may cancel' },
      { term: 'time is of the essence', means: 'a clause making every deadline strict' },
      { term: 'specific performance', means: 'a court order forcing a party to carry out the contract' },
      { term: 'equitable title', means: "the buyer's right to the property between contract and closing" },
    ],
    homework: {
      deed: 'Read a sample purchase agreement and list all its deadlines',
      how: 'Search the web for a state association\'s sample residential purchase agreement. Read it end to end. List every deadline and how it is counted, and every contingency. Circle two clauses you did not understand and write a question about each.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 're202-4',
    title: 'Agency, fiduciary duties and disclosures',
    minutes: 13,
    goals: [
      'Name an agent\'s fiduciary duties and when they apply',
      'Tell seller\'s agency, buyer\'s agency, dual agency and transaction brokerage apart',
      'Explain disclosures and the federal Fair Housing Act',
    ],
    steps: [
      {
        say: 'When you represent a client you carry their trust, and the law holds you to a high standard. Today: what an agent owes, and what must be disclosed.',
        board: {
          title: 'Agency and Disclosure',
          lines: [
            'What agency is, and fiduciary duties',
            'Types of agency relationships',
            'Disclosures: what you must tell',
            'Fair housing',
          ],
        },
      },
      { say: 'Agency means one person, the agent, acts for another, the principal.' },
      { say: 'In real estate it is usually created by a written agreement, such as a listing or buyer representation agreement.' },
      {
        say: 'An agent is a fiduciary: someone held to the highest duty of trust. A memory aid for the duties is OLD CAR.',
        board: {
          title: 'Fiduciary duties: OLD CAR',
          lines: [
            'Obedience: follow lawful instructions',
            'Loyalty: the client\'s interest comes first',
            'Disclosure: tell the client what matters',
            'Confidentiality: keep the client\'s secrets',
            'Accounting for money, and Reasonable care: competent work',
          ],
        },
      },
      { say: 'Obedience means lawful instructions only.' },
      { say: 'If a client tells you to refuse an offer from a family because of their race, you must decline. The law outranks the client.' },
      { say: 'Confidentiality is often tested. A seller\'s agent never reveals that the seller would take less, or is in a hurry, unless the seller allows it.' },
      {
        check: {
          ask: 'You are the seller\'s agent. The seller privately says she would accept $20,000 under list. The buyer\'s agent asks if she is flexible. What do you do?',
          replies: [
            'Keep the seller\'s secret and say you will pass the offer on',
            'Tell them the seller would take $20,000 less',
            'Say she is desperate to sell',
            'Hint that a lower offer would work',
          ],
          right: 0,
          why: 'Confidentiality and loyalty bar you from revealing your client\'s bargaining position. You must still be honest, and you may not lie about material facts.',
        },
      },
      {
        say: 'Who the agent works for can vary. Rules differ by state, so check yours.',
        board: {
          title: 'Kinds of relationship',
          lines: [
            'Seller\'s agent (listing agent): works for the seller',
            'Buyer\'s agent: works for the buyer',
            'Dual agency: one agent for both, with informed consent',
            'Designated agency: two agents, one firm, one for each side',
            'Transaction broker: neutral, with limited duties (some states)',
          ],
        },
      },
      { say: 'Dual agency is banned in some states and allowed in others only with informed consent, usually in writing.' },
      { say: 'The agent cannot push for either side, so many clients prefer separate agents.' },
      { say: 'Even an agent who does not represent you owes you honesty and fair dealing. No agent may lie or hide a material fact from anyone.' },
      {
        say: 'A material fact would affect a reasonable buyer\'s decision or the value. Know which flaws a buyer can see, and which she cannot.',
        board: {
          title: 'Disclosures',
          lines: [
            'Patent defect: obvious on a reasonable look',
            'Latent defect: hidden, such as a leaking roof, foundation cracks',
            'Seller\'s property disclosure: required in most states',
            'Lead-based paint: homes built before 1978 (federal)',
            'Agency disclosure: tell people who you work for',
          ],
        },
      },
      { say: 'A seller or agent who knows of a latent defect must disclose it. Silence can be fraud. "As is" does not excuse hiding a problem you know about.' },
      { say: 'For homes built before 1978, the seller must disclose known lead paint, give a pamphlet, and allow a ten-day test period unless both agree otherwise.' },
      {
        check: {
          ask: 'You list a home. The seller mentions the roof leaked last winter but was repaired. The buyer never asks. What is your duty?',
          replies: [
            'Wait to disclose until after closing',
            'Stay quiet, because the buyer did not ask',
            'Say nothing, because it is fixed',
            'Disclose the known leak and repair, because it is a material fact',
          ],
          right: 3,
          why: 'A known past leak is a material fact. The seller\'s disclosure form must include it, and an agent may not conceal it. The buyer does not have to ask.',
        },
      },
      {
        say: 'One more law you need to hold: the federal Fair Housing Act. It bans discrimination in selling, renting and financing.',
        board: {
          title: 'Fair Housing Act: protected classes',
          lines: [
            'Race',
            'Color',
            'Religion',
            'Sex, national origin',
            'Familial status (children), disability',
          ],
        },
      },
      { say: 'That is seven protected classes in federal law. Many states and cities add more, like age or source of income.' },
      { say: 'Steering guides buyers toward or away from an area by protected class. Blockbusting scares owners into selling with talk of who is moving in.' },
      { say: 'Both are illegal. Come see some cases.' },
      {
        lab: {
          title: 'Spot the violation',
          at: 2,
          intro: 'Dev and I have clipped four cases from real listing wording and agent conversations. Decide what is allowed and what is not.',
          steps: [
            {
              do: 'Read the first ad',
              ask: 'An ad says "Perfect for young professionals, no children." Is that allowed?',
              replies: [
                'Yes, if the owner prefers it',
                'Yes, it is only marketing',
                'No, it discriminates by familial status',
              ],
              right: 2,
              why: 'Familial status is a protected class. An ad cannot state a preference against families with children. Describe the home, not the people.',
            },
            {
              do: 'Read the second case',
              ask: 'An agent shows a family only homes in one area, "where they would feel comfortable." What is this?',
              replies: ['Good service', 'Steering, which is illegal', 'A permitted marketing choice'],
              right: 1,
              why: 'Steering is guiding buyers toward or away from areas based on a protected class. Show buyers what meets their stated needs and let them choose.',
            },
            {
              do: 'Read the third case',
              ask: 'A buyer asks "Is this a safe neighborhood?" What is the best answer?',
              replies: [
                'Point to official crime statistics and let her research it herself',
                'Describe who lives there',
                'Say it is safe for families like hers',
              ],
              right: 0,
              why: 'Opinions about who lives where can steer a buyer. Give the official sources and let the client decide.',
            },
            {
              do: 'Read the fourth case',
              ask: 'A house was built in 1965. Which special federal disclosure applies?',
              replies: ['Lead-based paint', 'Radon only', 'Flood only'],
              right: 0,
              why: 'Federal law requires lead-based paint disclosure for housing built before 1978. Radon and flood matters depend on location and state law.',
            },
          ],
          record: 'In your own words: how would you answer a client who asks about the people in a neighborhood?',
          after: 'Fair housing is not only the law. It is the heart of the job.',
        },
      },
      {
        solve: {
          title: 'Protected classes',
          prompt: 'How many classes does the federal Fair Housing Act protect: race, color, religion, sex, national origin, familial status and disability?',
          answer: 7,
          accept: ['seven'],
          hints: [
            'Count the classes in the list: race, color, religion, sex, national origin, familial status, disability.',
            'Each word or phrase between the commas is one class.',
          ],
          solution: 'Race (1), color (2), religion (3), sex (4), national origin (5), familial status (6), disability (7): seven protected classes under federal law. States and cities may add more.',
          after: 'Seven in federal law, and more in many places. Learn your local list.',
        },
      },
      {
        code: {
          title: 'Write to your buyer',
          kind: 'write',
          prompt: 'You represent a buyer. During a showing you notice water stains on the basement ceiling and a dehumidifier running. Write 3 to 5 sentences to your buyer: what you saw, what you recommend, and why.',
          starter: 'Don\'t worry about the basement stains.',
          tests: [
            { name: 'Between 30 and 120 words', words: [30, 120] },
            { name: 'Between 3 and 5 sentences', sentences: [3, 5] },
            { name: 'Says what you saw (water, stains or moisture)', uses: 'water|stain|moisture|damp', flags: 'i' },
            { name: 'Recommends an inspection or a professional', uses: 'inspect|engineer|plumber|contractor|professional', flags: 'i' },
            { name: 'Does not promise there is no problem', lacks: 'nothing to worry|no problem at all|guarantee|definitely fine|don.?t worry', flags: 'i' },
          ],
          hints: [
            'Say plainly what you saw. Do not guess at the cause, and do not wave it away.',
            'Recommend someone qualified to look, and say that the buyer can ask the seller about it. Your duty is to disclose and advise.',
          ],
          solution: 'During the showing I noticed water stains on the basement ceiling and a dehumidifier running. That may point to a past or current moisture problem, but I cannot tell the cause by looking. I recommend that you have a licensed home inspector, and possibly a plumber, check it before your inspection deadline. We can also ask the seller in writing about any leaks or repairs.',
          review: 'Look for plain facts, no guess at the cause, a recommendation to get a qualified inspection, and no reassurance that nothing is wrong.',
          after: 'That is a fiduciary at work: tell the client what matters, plainly, and point to who can find out more.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which duty does an agent owe most when a seller wants to hide a known problem, and what would you do?',
          example: 'Disclosure and honesty: I must not hide a known material defect. I would explain that the seller must disclose it and that hiding it risks fraud and my license.',
        },
      },
      { pause: 'Any questions? Agency and disclosure are where licenses are won and lost. Ask me about any case you have seen.' },
    ],
    recap: [
      'An agent is a fiduciary. OLD CAR: Obedience (to lawful orders), Loyalty, Disclosure, Confidentiality, Accounting, Reasonable care.',
      'Agency can be seller\'s, buyer\'s, dual (with informed consent, banned in some states), designated, or a limited transaction broker.',
      'Material facts and known latent defects must be disclosed; homes built before 1978 need lead paint disclosure.',
      'The Fair Housing Act protects seven classes. Steering, blockbusting and discriminatory ads are illegal.',
    ],
    words: [
      { term: 'fiduciary', means: 'a person held to the highest duty of trust and loyalty to another' },
      { term: 'principal', means: 'the client an agent represents' },
      { term: 'dual agency', means: 'one agent representing both buyer and seller, with consent' },
      { term: 'material fact', means: 'a fact that would affect a reasonable buyer\'s decision or the value' },
      { term: 'latent defect', means: 'a hidden flaw a buyer could not see on a reasonable inspection' },
      { term: 'Fair Housing Act', means: 'the federal law banning housing discrimination' },
      { term: 'steering', means: 'guiding buyers toward or away from areas because of a protected class' },
    ],
    homework: {
      deed: 'Find your state\'s seller disclosure form and read it',
      how: 'Search for your state\'s residential property disclosure form (often on the state real estate commission site). Read every question. Mark three that cover latent defects. Then look up the Fair Housing Act list of protected classes on HUD\'s site, and add any extra classes your state protects.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp',
    },
  },
];

export const EXAM = [
  {
    ask: 'A seller wants to give a buyer a deed that promises only that the seller did nothing to harm the title while he owned it. Which deed is that?',
    replies: ['Quitclaim deed', 'General warranty deed', 'Special warranty deed', 'Deed of trust'],
    right: 2,
    why: 'A special warranty deed covers only the seller\'s own period of ownership. A general warranty deed covers the whole history, and a quitclaim covers nothing.',
  },
  {
    ask: 'Four friends hold a vacation house as joint tenants. One dies, leaving her share to her daughter in her will. Who gets the share?',
    replies: [
      'It is divided among the daughter and the owners',
      'Her daughter, as the will says',
      'The state',
      'The three surviving owners, by survivorship',
    ],
    right: 3,
    why: 'Survivorship passes a joint tenant\'s share to the surviving owners automatically, ahead of any will. Tenants in common would be different.',
  },
  {
    ask: 'Which form of ownership allows unequal shares, separate sales of each share, and no survivorship?',
    replies: ['Tenancy in common', 'Joint tenancy', 'Tenancy by the entirety', 'A life estate'],
    right: 0,
    why: 'Tenants in common may hold different fractions and each can sell or will his share. Joint tenancy and the entirety have survivorship.',
  },
  {
    ask: 'A contractor was never paid for a roof. He records a claim against the house. What is it, and how must it be handled at a sale?',
    replies: [
      'An easement, which stays with the land',
      'A mechanic\'s lien, to be paid and released before or at closing',
      'A license, which can be revoked',
      'A quitclaim, to be ignored',
    ],
    right: 1,
    why: 'A recorded mechanic\'s lien secures the unpaid debt. A title company will require it to be paid and released so the buyer gets clean title.',
  },
  {
    ask: 'A neighbor has a recorded right to drive across the back of your lot to reach her barn, and it passes to whoever owns her land. What is it?',
    replies: ['An easement in gross', 'A license', 'An appurtenant easement', 'An encroachment'],
    right: 2,
    why: 'A right that benefits a neighboring parcel and runs with the land is an appurtenant easement. An easement in gross benefits a person or utility, not a parcel.',
  },
  {
    ask: 'A buyer\'s owner\'s title policy and a lender\'s title policy are both issued. A forged old deed surfaces. What does the lender\'s policy protect?',
    replies: [
      'The buyer\'s equity only',
      'The agent\'s commission',
      'The seller\'s proceeds',
      'The loan balance the lender is owed',
    ],
    right: 3,
    why: 'A lender\'s policy protects the lender\'s security for the loan. The owner\'s policy protects the buyer\'s ownership and equity.',
  },
  {
    ask: 'A buyer offers $400,000. The seller signs a counteroffer at $410,000 with a new closing date. The buyer says nothing yet. What is the status of the $400,000 offer?',
    replies: [
      'It stays open until its own deadline',
      'It is dead: the counteroffer rejected it',
      'It became a contract at $400,000',
      'It became a contract at $410,000',
    ],
    right: 1,
    why: 'A counteroffer rejects the original offer and creates a new one. The first offer is gone, and no contract exists unless the buyer accepts the new terms.',
  },
  {
    ask: 'A contract is accepted April 10. The financing contingency ends 20 calendar days later. April has 30 days. What is the deadline?',
    replies: ['April 30', 'May 1', 'April 29', 'May 10'],
    right: 0,
    why: 'April 10 plus 20 days is April 30. Count calendar days on an actual calendar, and note whether the contract counts the effective date.',
  },
  {
    ask: 'A listing agent learns the seller has a cracked foundation that has been patched. The buyer does not ask. What should the agent do?',
    replies: [
      'Let the buyer\'s inspector find it',
      'Say nothing unless asked',
      'Tell the buyer only after closing',
      'Make sure the known latent defect is disclosed in writing',
    ],
    right: 3,
    why: 'A known latent material defect must be disclosed. Silence can be fraud, and the agent may not conceal it, whatever the seller wishes.',
  },
  {
    ask: 'An agent steers a family toward one neighborhood "because they will be happier with people like them." Which law does this most directly violate?',
    replies: [
      'The statute of frauds',
      'The Fair Housing Act',
      'The Homeowners Protection Act',
      'The lead paint rule',
    ],
    right: 1,
    why: 'Steering buyers by a protected class such as race, religion or familial status violates the Fair Housing Act. The buyer chooses where to look.',
  },
];

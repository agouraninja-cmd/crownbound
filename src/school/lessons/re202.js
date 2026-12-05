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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 're202-5',
    title: 'Reading a deed line by line',
    minutes: 12,
    goals: [
      'Name the parts a valid deed needs and find each one on the page',
      'Catch a wrong name, a wrong description or a missing notary before closing',
      'Work out the acres in a described part of a section',
    ],
    steps: [
      {
        say: 'You know the kinds of deed. Now you read one the way a closing officer does: slowly, line by line, hunting for what is missing or wrong.',
        board: {
          title: 'What a deed needs',
          lines: [
            'Grantor and grantee, named correctly',
            'Words of conveyance ("grants and conveys")',
            'A legal description of the land',
            'Grantor\'s signature, usually notarized',
            'Delivery and acceptance',
          ],
        },
      },
      { say: 'Grantor gives up the land. Grantee receives it. Think "or" for the one who leaves, "ee" for the one who gets it.' },
      { say: 'Check names first. She signs as title is held. If she took title as "Ann Lee" and now signs "Ann Lee Park", the deed says "also known as".' },
      { say: 'Words of conveyance show intent. "Grants and conveys" does the job. A paper that only describes land, and never passes it, is no deed.' },
      {
        say: 'The legal description says which land. The street address does not. A wrong lot number can convey the wrong parcel entirely.',
        board: {
          title: 'Three ways to describe land',
          lines: [
            'Lot and block: a platted subdivision map',
            'Metes and bounds: a walked boundary, with distances',
            'Government survey: sections and townships',
            'Always compare it to the contract and the old deed',
          ],
        },
      },
      { say: 'A deed usually recites "ten dollars and other good consideration". The real price is not on it. Some states show it by transfer tax stamps.' },
      { say: 'An acknowledgment is the notary\'s statement that the signer proved who she is and signed freely. Most recorders will not record a deed without one.' },
      { say: 'Only the grantor must sign. But if the grantor is married, some states require the spouse too, for homestead or community property. Check your state.' },
      {
        check: {
          ask: 'A deed is signed by the seller, but there is no notary stamp. What is the practical problem?',
          replies: [
            'The deed is a forgery by law',
            'The recorder will usually refuse it, so the buyer is unprotected against later claims',
            'The deed passes no title to anyone',
            'The buyer must sign as well',
          ],
          right: 1,
          why: 'Without an acknowledgment most counties will not record the deed. The buyer then lacks the public notice that protects against later buyers and lenders.',
        },
      },
      {
        say: 'Here is a worked case. The contract says Lot 8, Block 3, Alder Park. The deed says Lot 7. Everything else is perfect. What do you do?',
        board: {
          title: 'Worked case: the wrong lot',
          lines: [
            'Contract: Lot 8, Block 3, Alder Park',
            'Deed:     Lot 7, Block 3, Alder Park',
            'Stop: do not sign, do not record',
            'Tell the escrow officer and the title company',
            'Get a corrected deed from the seller',
          ],
        },
      },
      { say: 'Nobody guesses which lot was meant. A corrected deed is signed and notarized again. Fixing it now costs a call. After closing it costs a lawyer.' },
      {
        lab: {
          title: 'Find the flaw in each deed',
          at: 1,
          intro: 'Come to the closing table. Gloria has four deeds waiting to be recorded. Each has one problem. Find it.',
          steps: [
            {
              do: 'Read the first deed',
              ask: 'Seller is "Thomas R. Wills". The deed is signed "Tom Wills" and was notarized. What should you flag?',
              replies: ['Nothing: nicknames are fine', 'The name must match how title is held, with "also known as" if it differs', 'The notary must be a lawyer'],
              right: 1,
              why: 'The signature should match the name on the title. When a person uses another form of the name, the deed says "also known as" so the chain stays clear.',
            },
            {
              do: 'Read the second deed',
              ask: 'A deed is signed and notarized but names no grantee. What is wrong?',
              replies: ['Nothing: the buyer can be filled in later', 'A deed needs an identified grantee to pass title', 'The recorder fills it in'],
              right: 1,
              why: 'A deed must name a grantee. A blank deed invites fraud, and the title company will not insure over one.',
            },
            {
              do: 'Read the third deed',
              ask: 'A deed describes the land only as "the house at 410 Mill Road". Is that enough?',
              replies: ['Yes: an address is plenty', 'No: it needs a legal description such as lot and block or metes and bounds', 'Yes, if the notary agrees'],
              right: 1,
              why: 'Addresses change and can be vague. The legal description pins down exactly which land passes.',
            },
            {
              do: 'Read the fourth deed',
              ask: 'The seller\'s deed to the buyer sits in the seller\'s desk and was never handed over. Has title passed?',
              replies: ['Yes, once it is signed', 'No: it must be delivered and accepted', 'Yes, once it is dated'],
              right: 1,
              why: 'Delivery with intent to pass title now, plus acceptance, makes a deed work. A deed left in a drawer has passed nothing.',
            },
          ],
          record: 'In your own words: which one flaw would you most worry about missing, and why?',
          after: 'Names, description, signature, notary, delivery. Run that list on every deed.',
        },
      },
      {
        say: 'Keep a checklist at your elbow and tick every item on every deed you read.',
        board: {
          title: 'Deed checklist',
          lines: [
            'Names match how title is held',
            'Words of conveyance present',
            'Legal description matches the contract',
            'Signed, notarized, delivered',
          ],
        },
      },
      { say: 'Agents do not draft or correct deeds. A lawyer or the title company does. Your job is to notice the problem and send it to them quickly.' },
      {
        check: {
          ask: 'A deed matches the contract in every way except the grantor\'s middle initial, which is wrong. What is the right move?',
          replies: [
            'Record it anyway: it is only an initial',
            'Fix it yourself with a pen',
            'Flag it so the name is corrected to match how title is held',
            'Ask the buyer to sign too',
          ],
          right: 2,
          why: 'Even a small name error can break the chain of title. Flag it, and have the title company or lawyer arrange a corrected deed.',
        },
      },
      { say: 'Now a little arithmetic that real land deals depend on. Remember the township grid on the wall: a section is one square mile, 640 acres.' },
      {
        solve: {
          title: 'Acres in a described part',
          prompt: 'A deed describes "the south half of the southwest quarter of Section 14". A section is 640 acres. How many acres is that parcel?',
          answer: 80,
          unit: 'acres',
          hints: [
            'A quarter of a section is 640 ÷ 4 acres.',
            'Then take half of that quarter.',
          ],
          solution: 'A quarter section is 640 ÷ 4 = 160 acres. Half of the quarter is 160 ÷ 2 = 80 acres.',
          after: 'Eighty acres. Read descriptions from the end backward: first the smallest piece, then the section.',
        },
      },
      {
        solve: {
          title: 'Price from acres',
          prompt: 'A deed conveys the north half of a section, 320 acres, at $2,400 an acre. What is the purchase price in dollars?',
          answer: 768000,
          unit: 'dollars',
          hints: [
            'First confirm the acres: half of 640.',
            '320 × 2,400.',
          ],
          solution: 'Half a section is 320 acres. 320 × $2,400 = $768,000.',
          after: 'That is how rural land is priced. The acreage in the deed is what the money is built on.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does the legal description matter more than the street address?',
          example: 'The address can change or be vague. The legal description names exactly which land passes, and a mistake can convey the wrong parcel.',
        },
      },
      { pause: 'Any questions? Bring me a flaw you worry about and we will work out who fixes it and when.' },
    ],
    recap: [
      'Read every deed for names, words of conveyance, legal description, signature, notary and delivery.',
      'The legal description, not the street address, decides which land passes. Compare it to the contract.',
      'Fix any error before closing and recording. A corrected deed is signed and notarized again.',
      'Sections are 640 acres. Read a description from the smallest piece back to the section.',
    ],
    words: [
      { term: 'grantor', means: 'the person who gives up the land by deed' },
      { term: 'grantee', means: 'the person who receives the land by deed' },
      { term: 'legal description', means: 'the exact written description of a parcel, used in deeds' },
      { term: 'acknowledgment', means: "a notary's statement that the signer is who she says and signed freely" },
      { term: 'metes and bounds', means: 'a description that walks the boundary with directions and distances' },
      { term: 'consideration', means: 'what is given in exchange, often recited as ten dollars and other good consideration' },
    ],
    homework: {
      deed: 'Label every part of a sample deed from your state',
      how: '1) Search for a blank sample warranty deed from your state bar, a county recorder or a state form page. 2) Print it or copy it into a document. 3) Label grantor, grantee, words of conveyance, legal description, signature and notary block. 4) Write two sentences on anything your state requires that this lesson did not mention.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 're202-6',
    title: 'Sorting liens and netting the seller\'s proceeds',
    minutes: 13,
    goals: [
      'Sort claims into what is paid at closing and what stays with the land',
      'Use a payoff figure and daily interest to find what a lien costs on closing day',
      'Work a seller\'s net from price to cash',
    ],
    steps: [
      {
        say: 'Unit one defined liens and easements. Today you sort them on a real file, then find out what is left for the seller once they are cleared.',
        board: {
          title: 'Sort every claim',
          lines: [
            'Liens: debts. Paid and released at closing',
            'Easements: rights of use. They stay with the land',
            'Taxes: paid, and in most places first in line',
            'A buyer should inherit only what she agreed to',
          ],
        },
      },
      { say: 'Test every item by one question: is it a debt, or a right to use the land? A debt is paid off. A right to use goes on, whoever owns the land.' },
      { say: 'Mortgages, judgments, mechanic\'s liens and unpaid taxes are debts. A utility line, a shared driveway and a drainage strip are rights.' },
      { say: 'When a claim is paid, the creditor must record a release, often called a satisfaction. Payment without a recorded release leaves the cloud on title.' },
      {
        say: 'Order matters when money is short. Generally the earlier recorded claim is paid first, with unpaid property taxes ahead of most. Check your state.',
        board: {
          title: 'Usual order of payment',
          lines: [
            'Property taxes and assessments first, in most states',
            'Then liens by date recorded, earliest first',
            'Mechanic\'s lien timing differs by state',
            'The title company sorts it. You must still understand it',
          ],
        },
      },
      { say: 'To pay off a mortgage you need the lender\'s payoff letter. It gives the balance to a date, plus a per diem: the interest for each extra day.' },
      {
        check: {
          ask: 'A payoff letter is good through the 10th. Closing moves to the 18th. What must the escrow officer do?',
          replies: [
            'Pay the figure on the letter as written',
            'Skip the interest, since the sale is paid',
            'Add eight days of per diem interest, or get an updated payoff letter',
            'Ask the buyer to cover the difference',
          ],
          right: 2,
          why: 'A payoff figure is only good to its date. For later days the lender adds per diem interest. Paying short leaves a lien unreleased.',
        },
      },
      {
        say: 'Here is a worked seller\'s net. Price $320,000. Commission 5%, mortgage payoff $212,400, a judgment lien $3,100, other seller costs $2,700.',
        board: {
          title: 'Worked seller\'s net',
          lines: [
            'Price                         $320,000',
            'Commission 5%                −$16,000',
            'Mortgage payoff              −$212,400',
            'Judgment lien, other costs     −$5,800',
            'Cash to seller                  $85,800',
          ],
        },
      },
      { say: 'Every line comes off the price. If the result is negative, it is a short sale, which needs the lender\'s agreement. Bring in experts.' },
      {
        solve: {
          title: 'Seller\'s net sheet',
          prompt: 'Price $275,000. Commission 6%. Mortgage payoff $160,250. A mechanic\'s lien of $4,200 must be paid. Other seller costs total $3,050. How much cash does the seller receive?',
          answer: 91000,
          unit: 'dollars',
          hints: [
            'Commission is 0.06 × 275,000.',
            'Subtract commission, payoff, lien and other costs from the price.',
          ],
          solution: 'Commission = $16,500. 275,000 − 16,500 − 160,250 − 4,200 − 3,050 = $91,000.',
          after: 'Ninety-one thousand. List every line, then subtract, and check your total twice.',
        },
      },
      {
        solve: {
          title: 'Interest to closing day',
          prompt: 'A payoff letter shows a $180,000 balance at 6% a year. Use a 365-day year. Closing is 12 days after the date the figure was calculated. What per diem interest is added, to the nearest dollar?',
          answer: 355,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Per diem = balance × rate ÷ 365, about $29.59 a day.',
            'Multiply the daily figure by 12.',
          ],
          solution: '180,000 × 0.06 = 10,800 a year. 10,800 ÷ 365 ≈ 29.59 a day. 29.59 × 12 ≈ $355.',
          after: 'About $355. Lenders may use a 360-day year, so the real letter always wins over your estimate.',
        },
      },
      { say: 'Three mistakes show up again and again. A stale payoff. A forgotten second loan or equity line. And treating an easement as something to be paid off.' },
      {
        say: 'Ask the seller early, in plain words, so nothing surprises you at the table. Here is the list I use.',
        board: {
          title: 'Ask every seller',
          lines: [
            'Any second mortgage or equity line?',
            'Any unpaid contractor or repair bill?',
            'Any unpaid taxes or HOA dues?',
            'Any court judgment, in your name?',
          ],
        },
      },
      { say: 'The escrow officer does the actual payoffs. You make sure the list is complete and you tell your client what to expect.' },
      { say: 'Whatever turns up, never promise the client it will vanish. Say what you found, who clears it and when, and what it costs.' },
      {
        check: {
          ask: 'Which of these is NOT cleared at closing and stays with the land?',
          replies: ['A judgment lien against the seller', 'A recorded drainage easement', 'An unpaid property tax bill', 'A mechanic\'s lien'],
          right: 1,
          why: 'An easement is a right to use land, not a debt. The other three are debts that are paid and released.',
        },
      },
      {
        lab: {
          title: 'What stays, what goes',
          at: 1,
          intro: 'Back to the closing table. Gloria has a stack of title items. For each, tell me what happens to it at closing.',
          steps: [
            {
              do: 'Read the first item',
              ask: 'A recorded utility easement runs along the back of the lot. What happens at closing?',
              replies: ['It is paid off', 'It stays with the land', 'The buyer must sign it away'],
              right: 1,
              why: 'An easement is a right to use land, not a debt. It stays with the land, and the buyer takes the land subject to it.',
            },
            {
              do: 'Read the second item',
              ask: 'A judgment against the seller is recorded against the property. What happens?',
              replies: ['The buyer inherits it', 'It is paid from proceeds and released', 'It disappears at closing'],
              right: 1,
              why: 'A recorded judgment lien must be paid, usually from the seller\'s proceeds, and then released so title is clear.',
            },
            {
              do: 'Read the third item',
              ask: 'Property taxes are unpaid for this year. What happens?',
              replies: ['They are prorated and paid at closing', 'The buyer pays all of them with no credit', 'They are ignored'],
              right: 0,
              why: 'Taxes are usually prorated, with the seller paying for the days he owned the home. Unpaid taxes outrank most other liens.',
            },
            {
              do: 'Read the fourth item',
              ask: 'A second mortgage was missed in the first review. When should it be found?',
              replies: ['After closing', 'Before closing, in the title search and seller\'s payoff list', 'Never, if the buyer pays cash'],
              right: 1,
              why: 'A missed lien will block a clean title. The title search and the seller\'s own list should catch every loan before the closing date.',
            },
          ],
          record: 'In your own words: how do you tell a lien from an easement in one question?',
          after: 'Debt or right to use? Debts are cleared. Rights go on with the land.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-question checklist for any lien or easement you find on a title report.',
          example: 'Is it a debt or a right? Who must clear it, and by when? Is the release recorded?',
        },
      },
      { pause: 'Any questions? Tell me a claim you have seen on a title report and we will place it.' },
    ],
    recap: [
      'Liens are debts and are paid and released at closing. Easements are rights and stay with the land.',
      'A payoff letter is good only to its date. Add per diem interest for each day after, or get a new one.',
      'A seller\'s net is the price less commission, payoffs, liens and other seller costs.',
      'Check the title search against the seller\'s list for forgotten second loans before closing.',
    ],
    words: [
      { term: 'payoff letter', means: "a lender's statement of the exact amount needed to clear a loan on a date" },
      { term: 'per diem', means: 'the interest for one extra day' },
      { term: 'release', means: 'a recorded paper showing a lien has been paid and ended' },
      { term: 'seller\'s net', means: 'the cash a seller receives after all costs and payoffs' },
      { term: 'proration', means: 'splitting a cost, such as taxes, by days of ownership' },
    ],
    homework: {
      deed: 'Build a seller\'s net sheet in a spreadsheet with made-up numbers',
      how: '1) Open Excel or Google Sheets. 2) List: price, commission rate, mortgage payoff, one lien, other costs. 3) Use formulas for commission and the final cash to seller. 4) Change the price and watch the result change. 5) Save the file as "Seller net practice".',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 're202-7',
    title: 'Deadlines, notices and who keeps the deposit',
    minutes: 13,
    goals: [
      'Count calendar deadlines from an effective date without slipping a day',
      'Tell a valid notice from one that fails on form or timing',
      'Say who gets the earnest money in common cases',
    ],
    steps: [
      {
        say: 'Contracts fail on dates more than on money. Today is practice: counting deadlines, giving notice properly, and following the earnest money.',
        board: {
          title: 'Dates win or lose deals',
          lines: [
            'Count from the effective date',
            'Calendar days or business days? Read the form',
            'Notice must be in the form the contract says',
            'Earnest money follows the contract',
          ],
        },
      },
      { say: 'Start with the clock. The effective date is the day the last party signs. Most forms count it as day zero. The next day is day one.' },
      { say: 'Calendar days include weekends and holidays. Business days do not. The form says which. If it says days and nothing else, read its definitions.' },
      { say: 'Many forms move a deadline that falls on a weekend or holiday to the next business day. Others do not. Your state\'s form decides, so read it.' },
      {
        check: {
          ask: 'The effective date is June 12. The inspection period is 7 calendar days. What is the last day?',
          replies: ['June 18', 'June 20', 'June 12', 'June 19'],
          right: 3,
          why: 'The effective date is day zero. Count seven days: June 19 is day seven. Counting June 12 as day one would give the wrong date.',
        },
      },
      {
        say: 'Now a full timeline, built from a single effective date of June 12. A good agent writes this out for the client on day one.',
        board: {
          title: 'Timeline from June 12',
          lines: [
            'Inspection, 7 days:   June 19',
            'Appraisal, 21 days:   July 3',
            'Financing, 30 days:   July 12',
            'Closing, 45 days:     July 27',
            'June has 30 days',
          ],
        },
      },
      {
        say: 'Notice is the next trap. The contract says how: in writing, to a named person, by a method such as email or hand delivery.',
        board: {
          title: 'Giving notice',
          lines: [
            'In writing, as the form says',
            'To the person or address named',
            'By a listed method',
            'Before the deadline, with proof',
          ],
        },
      },
      { say: 'A phone call or text may not count. Follow the form\'s notice section exactly and keep proof of when it was sent.' },
      { say: 'Keep a log: date, time and method of every notice, with a copy. If a dispute starts, the log is your proof.' },
      {
        check: {
          ask: 'On the last day of the inspection period the buyer\'s agent phones the seller\'s agent to cancel. The form requires written notice. What is the status?',
          replies: [
            'The phone call is enough',
            'The contract cancels itself',
            'Nothing changes: the seller must call back',
            'Notice is not valid until delivered in writing, and the deadline may pass',
          ],
          right: 3,
          why: 'The form says written notice. A phone call may not satisfy it, and the deadline can pass while the buyer thinks he cancelled. Send the written notice at once.',
        },
      },
      {
        say: 'Earnest money is a deposit held by escrow, a title company or a broker\'s trust account. It is not the agent\'s or seller\'s until the contract says so.',
        board: {
          title: 'Who gets the deposit',
          lines: [
            'Closing: credited to the buyer\'s cash',
            'Cancel in time: returned to the buyer',
            'Buyer defaults: often to the seller',
            'Dispute: held until both sign or a court rules',
          ],
        },
      },
      { say: 'Cancel in time under a contingency and the deposit usually comes back. Default with no right to cancel, and the seller often keeps it.' },
      { say: 'When the two sides disagree about who gets the money, the escrow holder normally will not choose. It waits for both signatures or a court order.' },
      {
        solve: {
          title: 'Financing deadline',
          prompt: 'The effective date is May 20. The financing contingency ends 30 calendar days later. May has 31 days. What is the last day? Type the month and day.',
          answer: 'June 19',
          accept: ['Jun 19', 'June 19th', 'Jun. 19', '6/19'],
          hints: [
            'May 20 plus 11 days is May 31.',
            '30 − 11 = 19 more days, counted into June.',
          ],
          solution: 'May 20 + 11 days = May 31. The remaining 30 − 11 = 19 days run into June: June 19.',
          after: 'June 19. Put every date on a real calendar. Do not count in your head.',
        },
      },
      {
        solve: {
          title: 'Closing date',
          prompt: 'The effective date is November 18. Closing is 40 calendar days later. November has 30 days. What is the closing date? Type the month and day.',
          answer: 'December 28',
          accept: ['Dec 28', 'December 28th', 'Dec. 28', '12/28'],
          hints: [
            'November 18 plus 12 days is November 30.',
            '40 − 12 = 28 more days, counted into December.',
          ],
          solution: 'Nov 18 + 12 days = Nov 30. The remaining 40 − 12 = 28 days run into December: December 28.',
          after: 'December 28. Two dates, two checks. This is the daily work of a transaction.',
        },
      },
      { say: 'To move a date, both sides sign a written amendment. A text saying "ok" is not an amendment.' },
      {
        code: {
          title: 'Extend a deadline in writing',
          kind: 'write',
          prompt: 'Write a short amendment that extends the financing contingency from June 19 to June 26. Say that all other terms stay the same and that both parties sign.',
          starter: 'Extend the deadline.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Names the financing contingency', uses: 'financing', flags: 'i' },
            { name: 'Gives the new date', uses: 'June\\s+26', flags: 'i' },
            { name: 'Names the old date', uses: 'June\\s+19', flags: 'i' },
            { name: 'Keeps all other terms', uses: 'all\\s+other\\s+terms', flags: 'i' },
            { name: 'Requires signatures', uses: 'sign', flags: 'i' },
          ],
          hints: [
            'Say what changes: the financing contingency date, from June 19 to June 26.',
            'Then say nothing else changes, and that both parties sign below.',
          ],
          solution: 'The parties agree to extend the financing contingency deadline in the purchase agreement from June 19 to June 26. All other terms and conditions of the agreement remain unchanged. This amendment takes effect when signed by both Buyer and Seller.',
          review: 'Look for the contingency named, old and new dates, a statement that everything else stands, and a signature requirement.',
          after: 'Short, exact and signed. Real offices use the state\'s amendment form, but they all say this.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three habits that keep a client from missing a contract deadline.',
          example: 'Write every date on a calendar with a reminder two days early. Send notice in writing the way the form says. Confirm receipt.',
        },
      },
      { pause: 'Any questions? Bring a date or a notice rule you are not sure how to count.' },
    ],
    recap: [
      'The effective date is day zero. Check the form for calendar or business days and for weekend rules.',
      'Put every deadline on a calendar on day one, with a reminder before it.',
      'A notice counts only in the form the contract requires. A phone call may not count.',
      'Earnest money follows the contract. The escrow holder will not decide a dispute alone.',
    ],
    words: [
      { term: 'effective date', means: 'the day a contract takes effect, from which deadlines are counted' },
      { term: 'calendar days', means: 'every day counted, weekends and holidays included' },
      { term: 'business days', means: 'days other than weekends and holidays' },
      { term: 'notice', means: 'a formal message given as the contract requires' },
      { term: 'amendment', means: 'a written change to a contract, signed by all parties' },
      { term: 'earnest money', means: "the buyer's deposit, held by escrow until closing or release" },
    ],
    homework: {
      deed: 'Build a deadline calendar for a practice purchase',
      how: '1) Make up an effective date. 2) Use a sample purchase agreement from your state, or this lesson\'s numbers. 3) List inspection, appraisal, financing and closing with the date each ends. 4) Put them in your phone or Google Calendar with a reminder two days before each. 5) Screenshot it.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 're202-8',
    title: 'Agency and disclosure: the hard cases',
    minutes: 13,
    goals: [
      'Decide who the client is in a messy situation',
      'Choose between disclosing, staying quiet and refusing',
      'Spot fair housing problems in listing wording',
    ],
    steps: [
      {
        say: 'Unit one gave you the rules. Real files give you messy cases. Today you practice deciding, and you will use the same four questions every time.',
        board: {
          title: 'Four questions for every case',
          lines: [
            '1. Who is my client?',
            '2. Is the fact material?',
            '3. Does a protected class enter in?',
            '4. Is the request lawful?',
          ],
        },
      },
      { say: 'Case one. A buyer with no agent calls you about your listing and asks, "Will the seller take less?" Who is your client?' },
      { say: 'The seller. You owe the buyer honesty and must say whom you work for. You give no bargaining help and reveal no seller secrets.' },
      {
        check: {
          ask: 'An unrepresented buyer calls your listing and asks if the seller is in a hurry. The seller is. What do you say?',
          replies: [
            'The seller is in a hurry, so offer low',
            'I work for the seller, so I can\'t discuss that. Send any offer and I will present it',
            'The seller is not in a hurry',
            'I will pretend the seller is flexible',
          ],
          right: 1,
          why: 'You say who you work for, keep confidences and do not lie. Saying "not in a hurry" would be a lie, and telling her the truth would break confidentiality.',
        },
      },
      { say: 'Case two. Your buyer says, "I would pay $20,000 more if I had to." Do you tell the listing agent? No. That is your client\'s confidence.' },
      { say: 'Case three. A seller asks you to leave a past flood off the disclosure form because the basement is dry now. That is a request you must decline.' },
      {
        say: 'Disclose any material fact you know, whether or not the buyer asks. Test it: would a reasonable buyer want to know?',
        board: {
          title: 'Disclose or not?',
          lines: [
            'Known latent defect: disclose',
            'Obvious defect: the buyer can see it, still be honest',
            'Client\'s bottom price: keep confidential',
            'Protected class of neighbors: never a factor',
          ],
        },
      },
      { say: 'Case four. You want to buy your own listing. Disclose in writing that you are a licensed agent, and never use inside knowledge unfairly.' },
      { say: 'Case five. Dual agency: you cannot push for either side, and both give informed consent, often in writing. Many agents refer one out.' },
      {
        check: {
          ask: 'Your seller asks you to take the "flood in 2019" line off the disclosure because the basement is dry now. What do you do?',
          replies: [
            'Remove it, since the problem is gone',
            'Tell the seller you cannot hide a known past flood and that it must stay on the form',
            'Whisper it to the buyer only if asked',
            'Add it after closing',
          ],
          right: 1,
          why: 'A known past flood is a material fact. Obeying your client\'s instruction does not extend to concealing it. The law outranks the client.',
        },
      },
      {
        say: 'Here is where each answer lands. Keep this beside you on the next hard case.',
        board: {
          title: 'Where the line sits',
          lines: [
            'Tell everyone whom you work for',
            'Be honest with everyone',
            'Keep your own client\'s secrets',
            'Never hide a known material defect',
          ],
        },
      },
      { say: 'Fair housing runs through every case. Listing words can break the law without anyone meaning harm.' },
      {
        say: 'To fix a biased ad, swap words about people for words about the home. Describe what is there, never who should live there.',
        board: {
          title: 'Rewrite the line',
          lines: [
            'Not: "perfect for young couples"',
            'Instead: "open plan, two bedrooms, fenced yard"',
            'Not: "walk to our church"',
            'Instead: "0.4 miles to the library and park"',
          ],
        },
      },
      { say: 'Let us review four ads from the wall.' },
      {
        lab: {
          title: 'Clean the listing wall',
          at: 2,
          intro: 'Come to the wall of listings. Four ad lines are pinned up. Decide which are fine and which are not.',
          steps: [
            {
              do: 'Read the first ad',
              ask: '"Quiet adults-only community" in a building that is not legally senior housing. Is it allowed?',
              replies: ['Yes, quiet is good marketing', 'No, it discriminates against families with children', 'Yes, if the owner prefers it'],
              right: 1,
              why: 'Familial status is protected. Only qualifying senior housing may limit by age. Describe the building, not who may live there.',
            },
            {
              do: 'Read the second ad',
              ask: '"Step-free entry, 36-inch doors, roll-in shower." Is it allowed?',
              replies: ['No, it mentions disability', 'Yes, it describes the home\'s features', 'Only if a disabled buyer is present'],
              right: 1,
              why: 'Describing features of the property is fine. The rule is against stating who is wanted or unwelcome, not against describing the home.',
            },
            {
              do: 'Read the third ad',
              ask: '"Christian family neighborhood." Is it allowed?',
              replies: ['Yes, it is a friendly phrase', 'No, it states a religious preference', 'Yes, because many families are Christian'],
              right: 1,
              why: 'Religion is protected. Ads may not state or suggest a preference. Talk about the home and its location facts.',
            },
            {
              do: 'Read the fourth ad',
              ask: '"Renovated kitchen, two blocks from the bus line." Is it allowed?',
              replies: ['Yes, it describes the home and location', 'No, buses suggest income', 'Only with a disclaimer'],
              right: 0,
              why: 'Facts about the home and its location are fine. Stay with objective facts a buyer can check.',
            },
          ],
          record: 'In your own words: how do you rewrite a biased ad line into one that is fair?',
          after: 'Describe the home. Never describe the person you want to buy it.',
        },
      },
      {
        code: {
          title: 'Say who you work for',
          kind: 'write',
          prompt: 'An unrepresented buyer calls about your listing. Write the two or three sentences you say to explain whom you represent and what that means for her.',
          starter: 'Hi, thanks for calling.',
          tests: [
            { name: 'Between 30 and 80 words', words: [30, 80] },
            { name: 'Says whom you represent', uses: 'represent', flags: 'i' },
            { name: 'Names the seller as client', uses: 'seller', flags: 'i' },
            { name: 'Promises honest treatment', uses: 'honest|fair|truthful', flags: 'i' },
            { name: 'Says some things stay confidential', uses: 'confiden|private', flags: 'i' },
            { name: 'Makes no promise about price', lacks: 'guarantee|will accept|will take', flags: 'i' },
          ],
          hints: [
            'Open with "I represent the seller." Then say what the buyer can count on from you.',
            'Then say that you cannot share the seller\'s private information, and that she may have her own agent.',
          ],
          solution: 'Thanks for calling. I represent the seller on this listing, so the seller is my client. I will be honest and fair with you about the property, but I cannot share the seller\'s private information. You are welcome to have your own agent help you with an offer.',
          review: 'Look for a clear statement of whom the writer represents, honesty toward the buyer, and a statement that the seller\'s information stays private.',
          after: 'Clear, kind and short. Say it early, before any real conversation.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which of the four questions do you think people forget most often, and why?',
          example: 'People forget the first, who the client is. In the middle of a friendly chat it is easy to help the wrong person.',
        },
      },
      { pause: 'Any questions? Bring me a messy case from your own life and we will run the four questions on it.' },
    ],
    recap: [
      'Run four questions on every case: who is my client, is it material, is a protected class involved, is it lawful.',
      'Tell everyone whom you work for. Be honest with all, and keep your own client\'s confidences.',
      'You may not conceal a known material defect, even if your client asks.',
      'Ads must describe the home, never the person you want to buy it. Fair housing applies to every word.',
    ],
    words: [
      { term: 'material fact', means: "a fact that would change a reasonable buyer's decision or the value" },
      { term: 'confidentiality', means: "the duty to keep a client's private information private" },
      { term: 'dual agency', means: 'one agent representing both buyer and seller, with consent' },
      { term: 'informed consent', means: 'agreement given after the risks are explained' },
      { term: 'steering', means: 'guiding buyers toward or away from areas by a protected class' },
    ],
    homework: {
      deed: 'Check five real listings against the fair housing rules',
      how: '1) Pull up five listing descriptions on a public real estate site. 2) Copy each into a document. 3) Mark any phrase that describes people instead of the home. 4) For each marked phrase, write a fair replacement. 5) Note any you found that were clean. 6) Save the page.',
      link: 'https://www.hud.gov/program_offices/fair_housing_equal_opp',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 're202-9',
    title: 'The title commitment lands on your desk',
    minutes: 13,
    goals: [
      'Read a title commitment\'s schedules and sort what must be cleared',
      'Explain a title problem to a client in plain words',
      'Know when to send a question to the title officer or a lawyer',
    ],
    steps: [
      {
        say: 'Your buyer, Maya, is under contract on a 1950s house. The title company sends a title commitment. Your job: read it and tell her what it means.',
        board: {
          title: 'The case: Maya\'s house',
          lines: [
            'Price $310,000, 1950s ranch house',
            'Title commitment arrives from the title company',
            'You are her agent, not her lawyer',
            'Goal: read it, flag it, explain it',
          ],
        },
      },
      { say: 'A title commitment is the title insurer\'s promise to issue a policy if certain conditions are met. It is not the policy, and it is not a guarantee.' },
      {
        say: 'Most commitments have the same layout. Learn it once and every one is readable.',
        board: {
          title: 'Inside a commitment',
          lines: [
            'Schedule A: who is insured, the amount, who owns it now',
            'Requirements: what must happen before the policy issues',
            'Exceptions: what the policy will not cover',
            'Attachments: copies of the recorded documents',
          ],
        },
      },
      { say: 'Start with Schedule A. Check the buyer\'s name, the price, the lender, and the current owner. A misspelled name now is a recorded problem later.' },
      { say: 'Requirements are the homework. Typical ones: pay off the old mortgage, record a release of a lien, supply a probate paper for an owner who died.' },
      { say: 'Exceptions are the things the policy will not cover. Some are routine, like taxes not yet due. Some matter, like an easement or a boundary issue.' },
      {
        check: {
          ask: 'Maya\'s commitment lists an unreleased 1998 mortgage as a requirement. Who normally clears it?',
          replies: [
            'Maya, from her own funds',
            'The seller, usually by paying it off and recording a release through the title company',
            'The lender, automatically',
            'No one: it is old',
          ],
          right: 1,
          why: 'A requirement is usually the seller\'s job. Escrow pays off any balance and the lender records a release. An old unreleased mortgage is a cloud until then.',
        },
      },
      { say: 'Many files include a survey. It shows lot lines, buildings, fences and easements, and can reveal what a record search cannot.' },
      { say: 'Ask the title officer which exceptions can be removed. Some can, with a survey or an affidavit. Do not guess: ask.' },
      {
        say: 'Keep a simple tracker for every item: what it is, who clears it, the date due and the status. Update it each time the title officer writes.',
        board: {
          title: 'Item tracker',
          lines: [
            'Item and where it appears',
            'Who clears it',
            'Date due, before closing',
            'Status: open, sent, cleared',
          ],
        },
      },
      {
        check: {
          ask: 'Maya asks, "Is that easement going to stop me building a shed?" What is your best answer?',
          replies: [
            'Yes, never build near it',
            'No, easements never matter',
            'Check the survey for where it runs, and ask the title officer or an attorney',
            'The utility will tell her later',
          ],
          right: 2,
          why: 'An easement can restrict building where it runs. Read the survey and send the legal question to the right professional rather than guessing.',
        },
      },
      { say: 'Date every item on your tracker back from closing. A requirement found three days before closing is a crisis. Found three weeks before, it is a task.' },
      {
        say: 'You are an agent, not an attorney. Explain what a document says, and say when something needs a lawyer. Do not tell Maya what her legal rights are.',
        board: {
          title: 'Your lane',
          lines: [
            'Do: read, flag, explain in plain words',
            'Do: ask the title officer questions',
            'Do: recommend a lawyer for legal advice',
            'Do not: give legal opinions or draft legal papers',
          ],
        },
      },
      {
        lab: {
          title: 'Triage the commitment',
          at: 1,
          intro: 'Come to the closing table. Gloria slid Maya\'s commitment across it. Three items need a decision. Triage each one.',
          steps: [
            {
              do: 'Read the first item',
              ask: 'The requirement says: "Release of recorded mechanic\'s lien, $6,400." What do you do?',
              replies: ['Tell Maya to ignore it', 'Tell the seller\'s side it must be paid and released before closing', 'Ask Maya to pay it'],
              right: 1,
              why: 'A lien is a debt the seller owes. It must be paid and released, usually from the seller\'s proceeds, so Maya gets clear title.',
            },
            {
              do: 'Read the second item',
              ask: 'An exception lists a 10-foot utility easement along the back. What is the best advice to Maya?',
              replies: ['It will be removed at closing', 'It stays: read where it runs on the survey before deciding about a back-yard shed or pool', 'It means the utility owns the house'],
              right: 1,
              why: 'An easement stays with the land. The survey shows where it runs, and that affects what Maya may build there.',
            },
            {
              do: 'Read the third item',
              ask: 'The commitment says the owner of record died, and requires "evidence of authority" for the person selling. What is needed?',
              replies: ['Nothing: any heir can sign', 'Court or estate papers showing who may sell, sent to the title officer', 'A quitclaim from Maya'],
              right: 1,
              why: 'Only someone with legal authority, such as an executor, can sell for the estate. The title company needs the papers to prove it.',
            },
          ],
          record: 'In your own words: which of the three would you raise with Maya first, and why?',
          after: 'Read, sort, and send each item to the right person. That is the work.',
        },
      },
      { say: 'Now tell Maya. Plain words, short, with a next step and an owner for each item. A client should never need a dictionary to read your email.' },
      {
        code: {
          title: 'Email Maya the three issues',
          kind: 'write',
          prompt: 'Write a short email to Maya naming three title items (a mechanic\'s lien, a utility easement, an estate-sale authority paper), what each means, and who clears it.',
          starter: 'Hi Maya, the title report came in.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Mentions the lien', uses: 'lien', flags: 'i' },
            { name: 'Mentions the easement', uses: 'easement', flags: 'i' },
            { name: 'Mentions the estate or authority paper', uses: 'estate|authority|executor|probate', flags: 'i' },
            { name: 'Says who clears an item', uses: 'seller|title (company|officer)|escrow', flags: 'i' },
            { name: 'Suggests a lawyer for legal questions', uses: 'attorney|lawyer', flags: 'i' },
            { name: 'Gives no legal opinion', lacks: 'you (will|must) win|guarantee', flags: 'i' },
          ],
          hints: [
            'Open with the good news: you have read the commitment and only three items need action.',
            'One short sentence per item: what it is, who clears it. End with the lawyer suggestion.',
          ],
          solution: 'Hi Maya, I read the title commitment and three items need attention. First, a $6,400 mechanic\'s lien from a past repair job. The seller must pay it and have it released before closing. Second, a utility easement along the back ten feet, which stays with the land, so check the survey before planning a shed. Third, the estate seller needs court papers proving who may sell, which the title officer will collect. For legal questions on any of this, a real estate attorney is the right person to ask. I will track each item for you.',
          review: 'Look for plain words, each of the three items named with who clears it, and a suggestion to ask an attorney for legal advice.',
          after: 'Three items, three owners, no jargon. Clients remember agents who write like that.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do you tell a title problem from a routine exception?',
          example: 'A routine exception, like taxes not yet due, needs no action. A problem is a debt, a gap in who owns it, or something that limits what I can build or use.',
        },
      },
      { pause: 'Any questions? If you have seen a title commitment, tell me what puzzled you and we will read it together.' },
    ],
    recap: [
      'A title commitment lists Schedule A, requirements, exceptions and attachments. Read all four parts.',
      'Requirements are usually cleared by the seller through escrow. Exceptions stay unless the title officer removes them.',
      'A survey shows what a record search cannot, such as fences, buildings and where an easement runs.',
      'Explain in plain words and send legal questions to an attorney. Agents do not give legal opinions.',
    ],
    words: [
      { term: 'title commitment', means: "the insurer's promise to issue a policy once its requirements are met" },
      { term: 'Schedule A', means: 'the commitment page naming the insured, the amount and the current owner' },
      { term: 'requirement', means: 'something that must happen before the title policy is issued' },
      { term: 'exception', means: 'a matter the title policy will not cover' },
      { term: 'survey', means: 'a map by a licensed surveyor showing boundaries, buildings and easements' },
      { term: 'affidavit', means: 'a sworn written statement' },
    ],
    homework: {
      deed: 'Read a sample title commitment and sort its items',
      how: '1) Search for "sample title commitment" from a title insurer; many post one. 2) Read Schedule A and write who is insured and for how much. 3) List three requirements and who would clear each. 4) List three exceptions and mark each routine or worth asking about. 5) Save your notes.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 're202-10',
    title: 'Writing the offer: from form to cover note',
    minutes: 13,
    goals: [
      'Assemble an offer package with the documents a seller expects',
      'Fill the blanks of a standard purchase form and know what you may not draft',
      'Write a cover note that presents an offer without giving away your client',
    ],
    steps: [
      {
        say: 'Dev, our first-time buyer, wants to offer $395,000 on a home listed at $410,000. Your job is the offer package, not just the price.',
        board: {
          title: 'The case: Dev\'s offer',
          lines: [
            'List price $410,000. Dev offers $395,000',
            'Pre-approved for a loan',
            'You are his agent',
            'Goal: a clean, complete, fast-to-read offer',
          ],
        },
      },
      { say: 'Sellers and their agents read dozens of offers. A complete, clear package looks reliable. A messy one looks like trouble.' },
      {
        say: 'Here is what a typical package holds. Your local practice may add pieces, so ask your broker.',
        board: {
          title: 'The offer package',
          lines: [
            'The state purchase agreement, filled in and signed',
            'Pre-approval letter, or proof of funds for cash',
            'Addenda the property needs (lead paint, HOA)',
            'Earnest money plan: amount and who holds it',
            'A short cover note',
          ],
        },
      },
      { say: 'Use the state form your broker uses. Lawyers drafted it and courts know its words. Agents fill blanks. They do not rewrite its terms.' },
      { say: 'Writing new legal clauses can count as practicing law. If Dev wants something the form lacks, ask your broker. He may need an attorney.' },
      { say: 'A pre-approval letter means a lender reviewed his finances and will lend up to a set amount. A pre-qualification is only a quick estimate.' },
      {
        check: {
          ask: 'Dev wants a special clause that is not on the form. What is the right move?',
          replies: [
            'Write the clause yourself and have him sign',
            'Skip it: forms cannot be changed',
            'Ask your broker, and have an attorney draft any custom legal term',
            'Put it in the cover note instead',
          ],
          right: 2,
          why: 'Custom legal language is the lawyer\'s work. Your broker supervises what you do, and a cover note is not a contract term.',
        },
      },
      { say: 'Earnest money shows he is serious. Local custom sets the amount. Escrow, a title company or a broker\'s trust account holds it, never the agent.' },
      {
        solve: {
          title: 'Earnest money',
          prompt: 'Dev offers $395,000 and plans earnest money of 2% of the price. How much is the deposit, in dollars?',
          answer: 7900,
          unit: 'dollars',
          hints: [
            '2% is 0.02.',
            '0.02 × 395,000.',
          ],
          solution: '0.02 × $395,000 = $7,900.',
          after: 'Seven thousand nine hundred. Make sure Dev can wire it by the deadline.',
        },
      },
      {
        solve: {
          title: 'The loan amount',
          prompt: 'Dev offers $395,000 with a 10% down payment. How much will his loan be, in dollars?',
          answer: 355500,
          unit: 'dollars',
          hints: [
            'Down payment is 10% of the price: $39,500.',
            'Loan = price − down payment.',
          ],
          solution: 'Down payment = 0.10 × 395,000 = $39,500. Loan = 395,000 − 39,500 = $355,500.',
          after: 'The loan is $355,500. These two numbers go on the form and must match the pre-approval.',
        },
      },
      {
        say: 'Before you send anything, read the form aloud, blank by blank. Most offer mistakes are wrong numbers or missing initials, not law.',
        board: {
          title: 'Proof the form',
          lines: [
            'Names and the property address exact',
            'Price, deposit and loan figures match',
            'Dates counted from the effective date',
            'Every signature and initial present',
          ],
        },
      },
      { say: 'Keep a copy of everything you send. If a dispute starts, the file shows what was offered and when.' },
      { say: 'Send the offer by the method the listing agent asks for, and note the time you sent it. Offers often have an expiration time.' },
      {
        check: {
          ask: 'Dev\'s form says earnest money $7,900, but his lender letter shows funds for only $5,000 before the loan. What do you do?',
          replies: [
            'Send it anyway',
            'Change the form to $5,000 without telling him',
            'Talk to Dev first, and fix the amount or the plan before submitting',
            'Tell the seller\'s agent he might be short',
          ],
          right: 2,
          why: 'An offer you cannot support can cost your client his deposit. Settle it with him first. Never share his financial weaknesses with the other side.',
        },
      },
      { say: 'The cover note introduces the offer in a few lines. It lists the headline terms and what makes the offer easy to accept.' },
      {
        say: 'It must never reveal what your client would pay at most, or how badly he wants the house. That is his confidence.',
        board: {
          title: 'The cover note',
          lines: [
            'Price, deposit, loan type',
            'Inspection days and closing date',
            'What makes the offer strong or easy',
            'Never: his top price or his deadline pressure',
          ],
        },
      },
      {
        lab: {
          title: 'Check the offer package',
          at: 1,
          intro: 'Come to the closing table. Gloria has Dev\'s package in front of her. Go through what is right and what is missing.',
          steps: [
            {
              do: 'Check the loan paper',
              ask: 'Dev has a pre-qualification from an online form, not a lender\'s letter. What should you do?',
              replies: ['Send it: they are the same', 'Ask him to get a lender\'s pre-approval letter first', 'Replace it with a guess'],
              right: 1,
              why: 'A pre-approval means a lender has looked at his documents. A pre-qualification is only an estimate and carries little weight with sellers.',
            },
            {
              do: 'Check the addenda',
              ask: 'The home was built in 1962. Which federal paper belongs in the package?',
              replies: ['A lead-based paint disclosure acknowledgment', 'A flood certificate only', 'A rent roll'],
              right: 0,
              why: 'Homes built before 1978 need the lead-based paint disclosure, and the buyer acknowledges it. Many forms include it as an addendum.',
            },
            {
              do: 'Check the deadlines',
              ask: 'The form shows a 10-day inspection and closing in 30 days. Dev has a vacation booked in week three. What do you do?',
              replies: ['Ignore it', 'Raise it now, so dates are set with his schedule in mind', 'Tell the seller\'s agent his schedule'],
              right: 1,
              why: 'Settle the client\'s dates before submitting. Dates are strict, and you tell the other side only what your client allows.',
            },
          ],
          record: 'In your own words: what one thing makes an offer package look professional?',
          after: 'Complete, accurate and clear. A tidy package gets read first.',
        },
      },
      {
        code: {
          title: 'Write the cover note',
          kind: 'write',
          prompt: 'Write a short cover note to the listing agent with Dev\'s offer: $395,000, $7,900 earnest money, a 10-day inspection, 30-day closing, pre-approved. Do not reveal his top price.',
          starter: 'Here is an offer.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'States the price', uses: '395,?000', flags: 'i' },
            { name: 'Mentions the earnest money', uses: 'earnest', flags: 'i' },
            { name: 'Mentions inspection', uses: 'inspect', flags: 'i' },
            { name: 'Mentions closing', uses: 'clos', flags: 'i' },
            { name: 'Mentions pre-approval', uses: 'pre-?approv', flags: 'i' },
            { name: 'Does not reveal a top price', lacks: 'highest|maximum|top dollar|walk away|can go up', flags: 'i' },
          ],
          hints: [
            'Open with the offer and the headline terms: price, deposit, inspection, closing.',
            'Add why it is easy to accept, such as pre-approval. Do not say what he would pay at most.',
          ],
          solution: 'Hello, attached is my client Dev\'s offer on the property: $395,000, with $7,900 earnest money to be held by the title company. He is pre-approved with a lender and plans a 10-day inspection period and a 30-day closing. The package includes the signed purchase agreement, the lead-based paint acknowledgment and his lender letter. Please call me with any questions. We look forward to your reply.',
          review: 'Look for the headline terms, a note on pre-approval and the package contents, and no hint of the buyer\'s limit or urgency.',
          after: 'Short, complete and calm. Notice it says nothing about how much more he could pay.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do agents fill in standard forms instead of writing their own contract?',
          example: 'The form was drafted by lawyers and tested in court. Writing new legal terms can be practicing law, so I fill blanks and send anything custom to an attorney.',
        },
      },
      { pause: 'Any questions? Tell me an offer detail you would want help with and I will walk through it.' },
    ],
    recap: [
      'An offer package has the state form, a lender\'s pre-approval or proof of funds, addenda, an earnest money plan and a cover note.',
      'Agents fill blanks on the standard form. Custom legal terms go to the broker and an attorney.',
      'Check that the price, deposit and loan numbers match across every paper.',
      'A cover note presents terms and strengths. It never reveals a client\'s top price or urgency.',
    ],
    words: [
      { term: 'pre-approval', means: "a lender's letter saying it will lend up to a set amount after reviewing documents" },
      { term: 'proof of funds', means: 'a statement showing a cash buyer has the money' },
      { term: 'addendum', means: 'an extra page added to a contract' },
      { term: 'cover note', means: 'a short message that presents an offer' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or drafting legal terms without a law license' },
    ],
    homework: {
      deed: 'Assemble a practice offer package with made-up numbers',
      how: '1) Find a blank purchase agreement from your state\'s association or a free sample form. 2) Fill it with invented buyers, price and dates. 3) Make a checklist of the other papers a seller would expect. 4) Write a 60-word cover note with no top price. 5) Put it all in one folder.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 're202-11',
    title: 'Listing compliance: forms, lead paint and ads',
    minutes: 13,
    goals: [
      'Build a compliance checklist for a new listing',
      'Explain the lead-based paint rules for older homes',
      'Write listing remarks that are accurate and fair',
    ],
    steps: [
      {
        say: 'You are listing a 1962 ranch for Ruth, who has lived there 30 years. Before a sign goes up, your job is to make the listing lawful and complete.',
        board: {
          title: 'The case: Ruth\'s listing',
          lines: [
            'Built 1962, three bedrooms',
            'Roof replaced six years ago, one past basement leak',
            'Seller: Ruth. You: her listing agent',
            'Goal: forms, facts and ads that hold up',
          ],
        },
      },
      { say: 'Compliance sounds dull. It is what keeps a sale from becoming a lawsuit and your license from becoming a problem. Build the file before the photos.' },
      {
        say: 'Begin with the listing agreement. It is the contract between Ruth and your brokerage: price, term, commission, duties.',
        board: {
          title: 'Listing file checklist',
          lines: [
            'Signed listing agreement and agency disclosure',
            'Seller\'s property disclosure, filled in by Ruth',
            'Lead-based paint disclosure (pre-1978 homes)',
            'HOA documents, if any, and any local forms',
          ],
        },
      },
      { say: 'Ruth, not you, fills out the seller\'s disclosure. It is her statement of what she knows. She answers honestly and asks a lawyer about doubts.' },
      { say: 'The basement leak she mentioned goes on the form. A seller who hides a known past defect can be sued, and an agent who helps can lose a license.' },
      { say: 'Federal law covers homes built before 1978 because lead paint was banned for homes in 1978.' },
      {
        say: 'The seller discloses any known lead paint, gives an EPA pamphlet, and the contract carries a warning. Buyers get a chance to test.',
        board: {
          title: 'Lead-based paint, pre-1978',
          lines: [
            'Seller discloses what she knows, and gives records',
            'Buyer gets the EPA pamphlet',
            'Contract carries the lead warning statement',
            'Buyer has ten days to test, unless agreed otherwise',
          ],
        },
      },
      {
        check: {
          ask: 'Ruth says she never tested for lead and knows of none. The home is from 1962. What does she do?',
          replies: [
            'Nothing: no test, no duty',
            'Disclose "no knowledge" of lead paint and complete the federal forms and pamphlet',
            'Repaint before listing',
            'Tell the buyer to skip the test',
          ],
          right: 1,
          why: 'The duty is to disclose what she knows, including "no knowledge", and to give the pamphlet and sign the forms. Skipping them breaks the law.',
        },
      },
      { say: 'Walk the property with Ruth before photos. Note anything a buyer will see, such as the stained basement wall, and discuss it with her.' },
      { say: 'Also read any local rules: your state, your MLS and your brokerage may each add forms. Your broker\'s checklist is the starting point.' },
      {
        check: {
          ask: 'Ruth\'s home was built in 1978. Is the federal lead-based paint disclosure required?',
          replies: [
            'Yes, it covers every home',
            'No, the federal rule covers homes built before 1978',
            'Only if she knows of lead',
            'Only for rentals',
          ],
          right: 1,
          why: 'The federal rule covers housing built before 1978. A 1978 home falls outside it. Always check the year and your state\'s own rules too.',
        },
      },
      { say: 'Now the advertising. Your photos and words must be true. A listing is a statement a buyer will rely on.' },
      { say: 'States often require the brokerage name in ads. Staged furniture in photos is fine. A photo that hides the basement flood is not.' },
      {
        say: 'And every ad word is covered by fair housing. Remarks describe the property. They never name or hint at the people who should buy it.',
        board: {
          title: 'Listing remarks',
          lines: [
            'True: facts you can prove',
            'Complete: no hiding a known defect',
            'Fair: describe the home, never the buyer',
            'Legal: carry your brokerage\'s required notice',
          ],
        },
      },
      {
        lab: {
          title: 'Is the file complete?',
          at: 2,
          intro: 'Come to the wall of listings. Ruth\'s file is pinned up. Check what is complete and what is missing before it goes live.',
          steps: [
            {
              do: 'Check the forms',
              ask: 'The file holds a signed listing agreement and an agency disclosure. What is missing for a 1962 home?',
              replies: ['A lead-based paint disclosure and the EPA pamphlet', 'A flood map only', 'A tenant list'],
              right: 0,
              why: 'Pre-1978 homes need the federal lead disclosure and pamphlet before the buyer is bound.',
            },
            {
              do: 'Check the disclosure form',
              ask: 'Ruth left the "past water in basement" question blank. What do you do?',
              replies: ['Leave it blank', 'Ask her to answer it truthfully before the listing goes live', 'Fill it in "no" for her'],
              right: 1,
              why: 'Only the seller answers the form, and it must be honest. A blank on a known issue invites trouble later.',
            },
            {
              do: 'Check the remarks',
              ask: 'Draft remarks say "Great for a quiet retired couple." What is wrong?',
              replies: ['Nothing', 'It suggests a preference by familial status or age', 'It is too long'],
              right: 1,
              why: 'Remarks must not suggest who should buy. Describe the home: single level, quiet street, new roof.',
            },
          ],
          record: 'In your own words: what would you say to a seller who wants to leave a past problem off the form?',
          after: 'Forms complete, facts honest, words fair. Then the sign can go up.',
        },
      },
      {
        code: {
          title: 'Write the listing remarks',
          kind: 'write',
          prompt: 'Write listing remarks for Ruth\'s 1962 three-bedroom ranch with a roof replaced six years ago, using only facts about the home. Do not describe who should buy it.',
          starter: 'Perfect for a young family.',
          tests: [
            { name: 'Between 40 and 90 words', words: [40, 90] },
            { name: 'Mentions the bedrooms', uses: 'three[- ]bedroom|3[- ]bed|three bedrooms', flags: 'i' },
            { name: 'Mentions the roof', uses: 'roof', flags: 'i' },
            { name: 'Mentions the single-level or 1962 build', uses: '1962|ranch|single[- ]level|one[- ]story', flags: 'i' },
            { name: 'Does not name a preferred buyer', lacks: 'famil|couple|singles\\b|retire|adults|christian|church|kids|children', flags: 'i' },
            { name: 'Makes no safety promise', lacks: 'safe neighborhood|safest|crime[- ]free', flags: 'i' },
          ],
          hints: [
            'Use facts: the style, the bedrooms, the roof and its age, the yard.',
            'Delete every word about people. Describe only the house and what buyers can check.',
          ],
          solution: 'Well-kept 1962 one-story ranch with three bedrooms, one and a half baths and hardwood floors under the carpet. The roof was replaced six years ago. Eat-in kitchen, fenced backyard with mature shade trees and a one-car garage. Lot is 0.25 acre. Close to the park and the bus line. Seller disclosure and lead paint paperwork available on request.',
          review: 'Look for facts about the home only (style, bedrooms, roof, lot), and no words about who should buy or the safety of the area.',
          after: 'All facts, nothing about people. A buyer can check every word, and no one is excluded.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why does the seller, not the agent, fill out the property disclosure?',
          example: 'The seller knows the house. The form is her statement, and an agent writing it could mix up what she knows with what the agent thinks.',
        },
      },
      { pause: 'Any questions? Tell me a listing detail you are unsure about and we will place it in the file.' },
    ],
    recap: [
      'Build the listing file first: listing agreement, agency disclosure, seller\'s disclosure, lead paint papers for pre-1978 homes and any HOA documents.',
      'The seller fills out the disclosure honestly. A known past defect is never left off.',
      'Pre-1978 homes need the federal lead disclosure, the EPA pamphlet and a lead warning in the contract.',
      'Ads must be true, complete and fair. Describe the home, never the buyer.',
    ],
    words: [
      { term: 'listing agreement', means: "the contract between a seller and a brokerage to sell the home" },
      { term: 'seller\'s disclosure', means: "the seller's written statement of known facts and defects" },
      { term: 'lead-based paint disclosure', means: 'federal notice for homes built before 1978' },
      { term: 'HOA', means: 'a homeowners association that sets rules and dues' },
      { term: 'remarks', means: "the written description in a listing" },
    ],
    homework: {
      deed: 'Make a listing-prep checklist and draft fair remarks',
      how: '1) Pick a home you know well, with the owner\'s permission, or invent one. 2) List the forms its listing would need. 3) Write 50 words of remarks using facts only. 4) Underline every word that describes people and remove it. 5) Save the checklist and remarks together.',
      link: 'https://www.epa.gov/lead',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 're202-12',
    title: 'Closing day: the disclosure, the wire and the handoff',
    minutes: 13,
    goals: [
      'Time the Closing Disclosure rule and prepare a buyer for closing day',
      'Protect a client from a wire fraud scam',
      'Hand a closed file off cleanly',
    ],
    steps: [
      {
        say: 'Dev\'s offer was accepted, and closing is next week. You are the person he calls with every nervous question. Let us make the day go smoothly.',
        board: {
          title: 'The case: Dev\'s closing',
          lines: [
            'Price $395,000, closing next week',
            'Lender, title company and escrow officer involved',
            'Dev needs cash for closing',
            'Goal: no surprises on the day',
          ],
        },
      },
      { say: 'On most home loans the buyer must get the Closing Disclosure at least three business days before closing. It lists the loan terms and every cost.' },
      { say: 'For this rule, Sundays and federal holidays do not count as days. Saturdays do. If the lender changes certain terms, the clock can restart.' },
      {
        solve: {
          title: 'When can closing happen?',
          prompt: 'Dev receives his Closing Disclosure on a Friday. There is no holiday that week. Saturday counts, Sunday does not. What is the earliest day he can close? Type the day.',
          answer: 'Tuesday',
          accept: ['Tues', 'tuesday', 'Tue'],
          hints: [
            'Count three business days after Friday. Saturday is day one.',
            'Sunday is skipped. Monday is day two. Then day three.',
          ],
          solution: 'Saturday is day 1, Sunday does not count, Monday is day 2, Tuesday is day 3. The earliest closing is Tuesday.',
          after: 'Tuesday. Plan any closing date backward from when the disclosure arrives.',
        },
      },
      {
        say: 'Read the Closing Disclosure with Dev, line by line, against the Loan Estimate he got earlier. Surprises should be explained before the table.',
        board: {
          title: 'Compare the disclosure',
          lines: [
            'Loan amount, rate and monthly payment',
            'Cash to close',
            'Fees: do they match the Loan Estimate?',
            'Taxes, insurance and prorations',
          ],
        },
      },
      {
        say: 'A week before closing, give Dev one page with the whole day laid out, so he knows what to bring and expect.',
        board: {
          title: 'Dev\'s closing-day page',
          lines: [
            'Time, place and the title officer\'s name',
            'Photo ID and any cash-to-close arrangements',
            'Walk-through time before signing',
            'Who to call, with numbers you verified',
          ],
        },
      },
      {
        check: {
          ask: 'The Closing Disclosure shows the interest rate is higher than on the Loan Estimate. What do you tell Dev?',
          replies: [
            'It is normal, so sign',
            'Ask the lender to explain: big changes, such as the APR, can restart the wait',
            'Cancel the loan at once',
            'Ignore it: only the price matters',
          ],
          right: 1,
          why: 'A rate increase is a change worth explaining, and a change in the loan\'s key terms can restart the waiting period. Ask the lender before the table.',
        },
      },
      { say: 'You do not interpret the loan for him. The lender and the escrow officer explain the numbers. You help him read, ask and write down questions.' },
      {
        solve: {
          title: 'Cash to close',
          prompt: 'Dev\'s down payment is $39,500 and his closing costs are $8,200. He already paid $7,900 in earnest money. The seller gives a $3,000 credit. How much more cash does he bring, in dollars?',
          answer: 36800,
          unit: 'dollars',
          hints: [
            'Total he owes: down payment plus closing costs.',
            'Subtract the earnest money already paid and the seller credit.',
          ],
          solution: '39,500 + 8,200 = 47,700. Subtract 7,900 and 3,000: 47,700 − 10,900 = $36,800.',
          after: 'Thirty-six thousand eight hundred. His number must match the disclosure to the dollar.',
        },
      },
      { say: 'Now the scam that costs buyers their savings. A criminal copies a real email thread, then sends "new wiring instructions" from a lookalike address.' },
      {
        say: 'The money goes to the criminal and is usually gone within hours. Your client loses his down payment. Treat every wire instruction as suspicious.',
        board: {
          title: 'Wire fraud defense',
          lines: [
            'Never wire from an emailed instruction alone',
            'Call the title company at a number you already trust',
            'Confirm the account and the routing numbers aloud',
            'Warn every client in writing, early',
          ],
        },
      },
      {
        check: {
          ask: 'The day before closing, Dev gets an email from "the title company" with new wiring instructions. What does he do?',
          replies: [
            'Wire at once to meet the deadline',
            'Reply to the email to ask if it is real',
            'Call the title company at the number from its own website or the contract, and confirm',
            'Ask you to wire it',
          ],
          right: 2,
          why: 'A reply goes to the scammer. Only a call to a number you already know can confirm it. If it was fake, tell the title company and the lender at once.',
        },
      },
      { say: 'Before closing comes a final walk-through, usually within a day of signing. The buyer checks the home\'s condition and that repairs are done.' },
      { say: 'At the table, the buyer signs the loan papers and the seller signs the deed. The lender funds. The deed is recorded. Then the keys change hands.' },
      {
        lab: {
          title: 'Closing day in order',
          at: 1,
          intro: 'Come to the closing table. We will put the day in the right order, then deal with two surprises.',
          steps: [
            {
              do: 'Place the walk-through',
              ask: 'When is the final walk-through?',
              replies: ['Before the buyer signs, usually within a day of closing', 'After the keys are handed over', 'A month before'],
              right: 0,
              why: 'The walk-through comes just before signing, so repairs and condition can be confirmed while the buyer still has leverage.',
            },
            {
              do: 'Place the recording',
              ask: 'When is the deed recorded?',
              replies: ['Before the buyer signs', 'After the lender funds, at the county', 'Never, if there is a title policy'],
              right: 1,
              why: 'Recording follows funding. It puts the transfer in the public record, which protects the buyer.',
            },
            {
              do: 'Handle a surprise',
              ask: 'At the table, the fees are $1,100 higher than the Loan Estimate allowed. What do you advise?',
              replies: ['Sign anyway', 'Pause and ask the lender and escrow officer to explain the difference', 'Walk out and cancel'],
              right: 1,
              why: 'Do not sign past a number you cannot explain. Ask the lender and escrow officer. Some fees can be corrected or credited.',
            },
          ],
          record: 'In your own words: what one thing do you want every buyer to do before closing day?',
          after: 'Know the numbers, verify the wire, walk the home, and sign nothing you do not understand.',
        },
      },
      {
        code: {
          title: 'Warn your client about wire fraud',
          kind: 'write',
          prompt: 'Write a short email warning Dev about wire fraud before closing. Tell him to verify wiring instructions by phone using a number he already trusts.',
          starter: 'Hi Dev, closing is near.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Mentions wire', uses: 'wire', flags: 'i' },
            { name: 'Tells him to call', uses: 'call|phone', flags: 'i' },
            { name: 'Says to use a known number', uses: 'number you (already )?(have|know|trust)|known number|number (on|from) (the|your)', flags: 'i' },
            { name: 'Warns about emailed changes', uses: 'email', flags: 'i' },
            { name: 'Tells him to confirm', uses: 'verify|confirm', flags: 'i' },
          ],
          hints: [
            'Say why: criminals send fake emails that look real, with new wiring instructions.',
            'Then give one rule: call a number you already trust before wiring a cent.',
          ],
          solution: 'Hi Dev, closing is almost here, and I want to warn you about wire fraud. Criminals copy real email threads and send fake wiring instructions from lookalike addresses. Never wire money based on an email alone. Before you send anything, call the title company at a number you already trust, such as the one on its website or in your contract, and verify the account and routing numbers out loud. If anything changes at the last minute, call me first. Money sent to a scammer is usually gone for good.',
          review: 'Look for the reason, the rule to call a trusted number, a warning about emailed changes, and a request to confirm.',
          after: 'One clear rule, sent early. That email might save a client his savings.',
        },
      },
      { say: 'If the lender needs one more paper at the last minute, answer within the hour. Slow replies are how closings slip.' },
      { say: 'After closing, finish the file. Send the client a thank-you with what to keep: the deed copy, title policy, loan papers and your contact.' },
      {
        note: {
          prompt: 'In your own words: write the three things you would tell a first-time buyer the week before closing.',
          example: 'Verify wiring by phone. Read the Closing Disclosure against the Loan Estimate. Do the walk-through before signing.',
        },
      },
      { pause: 'Any questions? Closing day is where nerves show. Tell me a worry and we will plan for it.' },
    ],
    recap: [
      'The Closing Disclosure must reach most buyers at least three business days before closing. Sundays and federal holidays do not count.',
      'Compare the Closing Disclosure to the Loan Estimate and ask about every difference before closing.',
      'Never wire money from an email alone. Call a number you already trust to verify instructions.',
      'Walk through the home before signing, and keep the deed copy, title policy and loan papers afterward.',
    ],
    words: [
      { term: 'Closing Disclosure', means: 'the lender\'s final list of loan terms and costs, given before closing' },
      { term: 'Loan Estimate', means: 'the early statement of expected loan terms and costs' },
      { term: 'cash to close', means: 'the money a buyer brings to the table' },
      { term: 'wire fraud', means: 'a scam that tricks someone into wiring money to a criminal' },
      { term: 'walk-through', means: "the buyer's final visit to check the home before closing" },
      { term: 'funding', means: 'the lender releasing the loan money at closing' },
    ],
    homework: {
      deed: 'Write a closing-day checklist and a wire fraud warning',
      how: '1) List ten steps from accepted offer to keys, with dates for a made-up deal. 2) Mark the three-business-day Closing Disclosure date. 3) Write a 60-word wire fraud warning to a client. 4) Look up the FBI\'s internet crime site and note one tip. 5) Save both pages.',
      link: 'https://www.ic3.gov',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 're202-13',
    title: 'Project: plan a buyer\'s contract guide',
    minutes: 12,
    goals: [
      'Choose a real standard purchase form and a reader for your guide',
      'Set the scope, the outline and the limits of a plain-language guide',
      'Plan four short sittings of work with a clear finished product',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one real thing: a Buyer\'s Contract Guide. It explains your state\'s standard purchase agreement in plain words.',
        board: {
          title: 'Your project',
          lines: [
            'A 2-page guide to your state\'s purchase agreement',
            'Plus a deadline calendar for a practice deal',
            'Plus a list of questions for a licensed pro',
            'Four sittings: plan, build, check, show',
          ],
        },
      },
      { say: 'Why this? Because you can finish it in four sittings, keep it forever, and show it to a broker or hiring manager as proof you can read a contract.' },
      { say: 'The first choice is the form. Search for a sample residential purchase agreement from your state\'s REALTORS association or real estate commission.' },
      { say: 'Many are free to view. If yours is not, a sample from a nearby state will teach the same skills. Write down which one you use and its version date.' },
      {
        say: 'The second choice is your reader. Pick one real person: a friend about to buy, a sibling, a parent. Write for him, not for a lawyer.',
        board: {
          title: 'Know your reader',
          lines: [
            'Who is he, and what does he already know?',
            'What is he afraid of getting wrong?',
            'How much time will he give a guide?',
            'What will he do with it?',
          ],
        },
      },
      { say: 'Now the scope. A guide that covers everything is a guide no one reads. Choose the six parts that matter most in the first days of a deal.' },
      {
        say: 'Here is a good six. Your form may name them differently, so match each to its section number.',
        board: {
          title: 'Six sections',
          lines: [
            '1. Price and earnest money',
            '2. Contingencies: inspection, financing, appraisal',
            '3. Deadlines and notices, 4. Seller disclosures',
            '5. Default: what if someone backs out',
            '6. Closing and possession',
          ],
        },
      },
      { say: 'Keep the form open in a second window or printed beside you. Every claim you write should come from a page you can point to.' },
      { say: 'The sixth part, closing and possession, covers when the keys change hands, who pays what, and what must be done before.' },
      {
        check: {
          ask: 'You are tempted to include thirty topics in your guide. What is the best fix?',
          replies: [
            'Include them all, in small print',
            'Pick the six that matter most and link out for the rest',
            'Write a longer guide',
            'Skip the reader and write for lawyers',
          ],
          right: 1,
          why: 'A short guide that gets read beats a long one that does not. Six well-chosen parts, with pointers to more, serve your reader best.',
        },
      },
      {
        check: {
          ask: 'Which reader is best for a first guide like this?',
          replies: [
            'Every buyer in the country',
            'A real person you know who is about to buy a home',
            'A real estate attorney',
            'Nobody: write it for yourself',
          ],
          right: 1,
          why: 'One real reader gives you real questions and honest feedback. A guide for everyone ends up useful to no one.',
        },
      },
      {
        say: 'Set the limits too, and say them on the page. Your guide explains a form. It is not legal advice, and it does not replace an attorney or a broker.',
        board: {
          title: 'The limits',
          lines: [
            'Explains the form, does not give legal advice',
            'Says "check your state" where laws differ',
            'Points to a licensed pro for decisions',
            'Uses only the form, not guesses',
          ],
        },
      },
      { say: 'Do not start by writing. Start by choosing, because a clear choice of form, reader and scope saves hours of rewriting later.' },
      { say: 'Plan your time. Four sittings, about forty-five minutes each. This one is for planning. The next builds, then checks, then finishes.' },
      {
        solve: {
          title: 'Plan the minutes',
          prompt: 'You will spend four sittings of 45 minutes. Planning takes 40, building takes 80, checking takes 35 and finishing takes 25. How many spare minutes are left in the total?',
          answer: 0,
          unit: 'minutes',
          accept: ['zero', 'none'],
          hints: [
            'Total available: 4 × 45 minutes.',
            'Total planned: 40 + 80 + 35 + 25. Subtract.',
          ],
          solution: 'Available: 4 × 45 = 180. Planned: 40 + 80 + 35 + 25 = 180. Spare: 0. A plan with no slack needs a cushion, so cut a task or add a sitting.',
          after: 'No slack. Plans with zero spare time slip. Trim something or add ten minutes somewhere.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write a project brief for your guide: who it is for, which form it explains, the six parts it covers, and one limit (it is not legal advice).',
          starter: 'My project is a guide.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the reader', uses: 'for (a|my|an)\\s+\\w+|reader|audience|buyer', flags: 'i' },
            { name: 'Names the form', uses: 'purchase (agreement|contract)|form', flags: 'i' },
            { name: 'Names at least three topics', count: 'inspection|financing|appraisal|earnest|deadline|disclosure|default|closing', min: 3, flags: 'i' },
            { name: 'States the not-legal-advice limit', uses: 'not (a substitute for )?legal advice|not legal advice|attorney|lawyer', flags: 'i' },
          ],
          hints: [
            'Start with who it is for and why: "A two-page guide for my friend, a first-time buyer."',
            'Then list the six parts in one sentence, and end with the limit.',
          ],
          solution: 'I am writing a two-page guide for my cousin, a first-time buyer, that explains my state\'s standard residential purchase agreement in plain words. It will cover price and earnest money, the inspection, financing and appraisal contingencies, deadlines and notices, the seller\'s disclosures, default and remedies, and closing. I will quote section numbers from the form. The guide explains the form and is not legal advice. For decisions, my cousin should ask a licensed agent or an attorney.',
          review: 'Look for a named reader, a named form, a list of the parts, and a clear statement that the guide is not legal advice.',
          after: 'That brief is your compass. When the guide drifts, read it again.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what makes a project small enough to finish, and what will you cut if it grows?',
          example: 'A single reader, six topics and two pages. If it grows I will cut topics, not quality, and link to the form for the rest.',
        },
      },
      { pause: 'Any questions? Tell me the form you found, or the reader you picked, and we can check them together.' },
    ],
    recap: [
      'Your project is a plain-language guide to your state\'s purchase agreement, with a deadline calendar and questions for a pro.',
      'Choose one real form, one real reader and six topics. A short guide that gets read beats a long one that does not.',
      'State the limits on the page: it explains the form, it is not legal advice.',
      'Plan four short sittings, with a little spare time for the surprises.',
    ],
    words: [
      { term: 'scope', means: 'what a project includes, and what it leaves out' },
      { term: 'audience', means: 'the real person or group a piece of writing is for' },
      { term: 'plain language', means: 'writing that an ordinary reader understands the first time' },
      { term: 'brief', means: 'a short statement of what a project is, who it is for and what it will contain' },
    ],
    homework: {
      deed: 'Project step 1: pick a form and reader, and write the brief',
      how: '1) Find a free sample residential purchase agreement for your state (or a nearby one). 2) Save it and note its version date. 3) Pick one real reader and write his name at the top of a page. 4) Match your six sections to the form\'s section numbers. 5) Write the 100-word brief and save it as "Contract Guide: plan".',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 're202-14',
    title: 'Project: build the guide and the calendar',
    minutes: 13,
    goals: [
      'Turn clauses into plain words with the section number beside each',
      'Build a practice deadline calendar from one effective date',
      'Draft all six sections of the guide',
    ],
    steps: [
      {
        say: 'Today you build. Open your form beside a blank page. For each clause, you write what it says in plain words, and where to find it.',
        board: {
          title: 'The build pattern',
          lines: [
            'Section number: where it is in the form',
            'What it says, in plain words',
            'What the reader must do, and by when',
            'A question to ask a licensed pro',
          ],
        },
      },
      { say: 'This pattern repeats for each of your six parts. Keep each part to a short paragraph and a few bullets. Your reader should finish a part in a minute.' },
      { say: 'Plain language means short sentences, everyday words and one idea at a time. Replace "herein" and "shall" with "this contract" and "must".' },
      { say: 'Always keep the form\'s number beside your words, like "(Section 7)". That lets your reader check you, and lets you check yourself.' },
      {
        check: {
          ask: 'The form says: "Buyer shall deliver written notice of termination on or before the Inspection Deadline." Which plain version is best?',
          replies: [
            'The buyer can leave any time',
            'To cancel, the buyer must send written notice before the inspection deadline',
            'The seller must tell the buyer when to inspect',
            'The inspection is optional',
          ],
          right: 1,
          why: 'Plain language keeps the meaning: who acts, what they do, and by when. The right answer keeps the writing, the deadline and the reason.',
        },
      },
      {
        code: {
          title: 'Translate a clause',
          kind: 'write',
          prompt: 'Rewrite in plain words: "Buyer shall deliver written notice of termination to Seller on or before the Inspection Deadline, failing which Buyer shall be deemed to have waived this contingency."',
          starter: 'The buyer shall give notice.',
          tests: [
            { name: 'Between 25 and 60 words', words: [25, 60] },
            { name: 'Says the notice is written', uses: 'written|in writing', flags: 'i' },
            { name: 'Mentions the deadline', uses: 'deadline|before', flags: 'i' },
            { name: 'Says what happens if the buyer is late', uses: 'lose|give up|waive|no longer|cannot cancel', flags: 'i' },
            { name: 'Uses no legalese', lacks: 'hereby|herein|shall|thereof|deemed', flags: 'i' },
          ],
          hints: [
            'Start with who does what: "To cancel because of the inspection, the buyer must send the seller written notice."',
            'Then add the deadline and what the buyer loses if it passes.',
          ],
          solution: 'To cancel the contract because of the inspection, the buyer must send the seller written notice before the inspection deadline. If the buyer misses the deadline, the buyer loses the right to cancel for that reason and the contract continues.',
          review: 'Look for written notice, the deadline, and the consequence of missing it, all in everyday words.',
          after: 'Same meaning, no legalese. Do this for every key clause.',
        },
      },
      { say: 'Now the calendar. A deal is a string of dates, and a guide that shows them in order is worth more than any paragraph. Pick a made-up effective date.' },
      {
        say: 'Build it from your form\'s own periods. Here is the shape, with an effective date of August 14 and made-up periods.',
        board: {
          title: 'A practice calendar',
          lines: [
            'Effective date: Aug 14',
            'Inspection, 10 days:   Aug 24',
            'Financing, 30 days:    Sept 13',
            'Closing, 50 days:      Oct 3',
            'Use your own form\'s periods',
          ],
        },
      },
      {
        solve: {
          title: 'Closing date on the calendar',
          prompt: 'An effective date is August 14. Closing is 50 calendar days later. August has 31 days and September has 30. What is the closing date? Type the month and day.',
          answer: 'October 3',
          accept: ['Oct 3', 'October 3rd', 'Oct. 3', '10/3'],
          hints: [
            'August 14 plus 17 days is August 31.',
            '50 − 17 = 33 left. September uses 30 of them, leaving 3.',
          ],
          solution: 'Aug 14 + 17 = Aug 31. 50 − 17 = 33 days left. September has 30, leaving 3, which runs into October: October 3.',
          after: 'October 3. Always check each date against a real calendar before it goes in your guide.',
        },
      },
      {
        say: 'Mind the numbers while you build. Add every date twice, once forward from the effective date and once backward from closing, and see that they agree.',
        board: {
          title: 'Check each date twice',
          lines: [
            'Count forward from the effective date',
            'Count back from the closing date',
            'Same answer? Write it down',
            'Different? Recount on a real calendar',
          ],
        },
      },
      {
        check: {
          ask: 'You count 30 days from July 5 and get August 4. A friend counts August 5. Who is right, counting July 5 as day zero?',
          replies: [
            'Your friend: August 5',
            'You: August 4',
            'Neither: it is August 3',
            'Both: it depends on the weather',
          ],
          right: 1,
          why: 'July 5 plus 26 days is July 31. The remaining 4 days give August 4. Counting the first day as day one gives August 5, which is the usual slip.',
        },
      },
      { say: 'Quote the form sparingly. A short phrase in quotation marks, then your plain version, is enough. Copying whole pages is not a guide.' },
      { say: 'Next, the pro questions. For each section, write one question for a licensed agent or attorney. A good guide knows what it cannot answer.' },
      { say: 'Examples: "What is usual earnest money in my county?" "Who pays for the title policy here?" "Who bears a fire loss before closing?"' },
      {
        say: 'Last, a short glossary. Five or six words from your sections, each in one plain line. Your reader can flip to it whenever he is stuck.',
        board: {
          title: 'Glossary to include',
          lines: [
            'Earnest money, contingency, effective date',
            'Closing, escrow, title',
            'One plain line each, no more',
          ],
        },
      },
      { say: 'Do not polish yet. Get the six parts down, then the calendar, the questions and the glossary. Next lesson you check it all against the form.' },
      {
        note: {
          prompt: 'In your own words: which of your six parts is hardest to put in plain words, and why?',
          example: 'Default and remedies, because the form is full of legal words and the real effect depends on the state.',
        },
      },
      { pause: 'Any questions? Show me one clause that fights back and we will untangle it together.' },
    ],
    recap: [
      'For each part, write the form\'s section number, what it says in plain words, what the reader must do and a pro question.',
      'Plain language means short sentences and everyday words, with the meaning intact.',
      'A practice calendar built from one effective date and your form\'s own periods makes the guide useful.',
      'Draft first, polish later. Checking comes next.',
    ],
    words: [
      { term: 'clause', means: 'a single paragraph or provision in a contract' },
      { term: 'legalese', means: 'the stiff, old-fashioned wording of legal documents' },
      { term: 'glossary', means: 'a short list of key words with plain meanings' },
      { term: 'draft', means: 'a first version, written to be improved' },
    ],
    homework: {
      deed: 'Project step 2: draft the six sections, the calendar and the glossary',
      how: '1) Open your form and your brief. 2) For each of six sections write a short paragraph with the form\'s section number. 3) Build a practice calendar from an invented effective date, counting each period carefully. 4) Add one question for a pro per section. 5) Add a glossary of six terms. 6) Save the draft.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 're202-15',
    title: 'Project: check, test and improve the guide',
    minutes: 13,
    goals: [
      'Check every claim in the guide against the form and the state',
      'Find the usual errors in a draft contract guide',
      'Test the guide on a real reader and improve it',
    ],
    steps: [
      {
        say: 'A guide that is wrong is worse than no guide. Today you check yours the way an editor and a compliance officer would: claim by claim.',
        board: {
          title: 'Three checks',
          lines: [
            'Against the form: does each claim match its section?',
            'Against the state: is this law or only this form?',
            'Against a reader: can he follow it?',
          ],
        },
      },
      { say: 'Start with the form. For every sentence that says what happens, find the section and read it again. If you cannot find it, cut the sentence.' },
      { say: 'Watch the little words: always, never, must, any. Contracts are full of exceptions, and one "always" can make a sentence false.' },
      {
        say: 'Here are the errors that show up in nearly every first draft. Read down the list and see which ones you recognize in your own.',
        board: {
          title: 'Common errors',
          lines: [
            '"Always" or "never" where the form has exceptions',
            'A deadline counted wrong by a day',
            'Treating one state\'s rule as a national one',
            'Calling a form term "the law"',
            'A promise the form does not make',
          ],
        },
      },
      {
        check: {
          ask: 'Your draft says "The buyer always gets the earnest money back if the deal fails." What is wrong?',
          replies: [
            'Nothing: that is how deposits work',
            'The form may let the seller keep it if the buyer defaults, so "always" is false',
            'Deposits never come back',
            'Earnest money is a tax',
          ],
          right: 1,
          why: 'Whether the deposit returns depends on why the deal failed and what the form says. A buyer who defaults without a right to cancel may lose it.',
        },
      },
      { say: 'Next, the state. A fact true in another state may be false here. Check any claim about law on your state\'s real estate commission page.' },
      { say: 'If a claim is about the form, say "this form says". If it is about law and you are unsure, say "ask an attorney." Honest hedges are strengths.' },
      {
        lab: {
          title: 'Mark up the draft',
          at: 0,
          intro: 'Come to the demonstration table. A student left a draft guide here. Mark up its flaws the way an editor would.',
          steps: [
            {
              do: 'Read the first line',
              ask: '"Closing is always 30 days after signing." What should the editor do?',
              replies: ['Keep it', 'Check the form: the closing date is set in the contract and varies', 'Make it 60'],
              right: 1,
              why: 'The closing date is a term the parties choose. A guide should point to where the form states it, not invent one.',
            },
            {
              do: 'Read the second line',
              ask: '"The seller must fix everything the inspector finds." Is that right?',
              replies: ['Yes', 'No: repairs depend on what the contract says and what is negotiated', 'Yes, by federal law'],
              right: 1,
              why: 'Inspections give a buyer the right to cancel or negotiate. They do not force a seller to repair everything unless the contract says so.',
            },
            {
              do: 'Read the third line',
              ask: '"Sign here and you are safe." What is the problem?',
              replies: ['Nothing', 'It promises something no guide can keep; safety needs the whole deal and a pro', 'It is too short'],
              right: 1,
              why: 'A guide must not promise outcomes. It explains the form and sends hard questions to licensed professionals.',
            },
            {
              do: 'Read the fourth line',
              ask: '"This guide is legal advice for buyers." What must change?',
              replies: ['Nothing', 'It must say the guide explains the form and is not legal advice', 'Add a lawyer\'s name'],
              right: 1,
              why: 'Only a licensed attorney gives legal advice. Your guide is education, and it must say so clearly.',
            },
          ],
          record: 'In your own words: which error do you think is hiding in your own draft?',
          after: 'Mark every claim with its source. Cut or soften the ones you cannot support.',
        },
      },
      {
        say: 'Fix problems in order of risk. A false claim comes first, a confusing sentence second, and a clumsy phrase last.',
        board: {
          title: 'Fix in this order',
          lines: [
            '1. Anything false or unsupported',
            '2. Anything missing a source or a hedge',
            '3. Anything confusing',
            '4. Anything clumsy',
          ],
        },
      },
      { say: 'Keep a change list as you go: the old sentence, the new one, and the reason. It trains your eye, and it is good practice for any professional file.' },
      {
        check: {
          ask: 'You cannot find a claim\'s source anywhere in the form. What is the best move?',
          replies: [
            'Keep it: it sounds right',
            'Cut it, or soften it and send it to a pro as a question',
            'Move it to the glossary',
            'Make it bold',
          ],
          right: 1,
          why: 'A claim you cannot support is a risk to your reader. Cut it, or turn it into a question for a licensed agent or attorney.',
        },
      },
      { say: 'Read the guide as if you had never seen the form. Anywhere you need the form to understand a sentence, add the missing words.' },
      { say: 'Now the reader test. Give him the guide and watch. Do not explain. Ask what confuses him, and say it is a study guide, not deal advice.' },
      { say: 'Ask three questions afterward. "What was the most useful part?" "What was confusing?" "What would you do next?" Write down his words exactly.' },
      {
        say: 'Then fix what he stumbled on. If one sentence confused him, others will confuse other readers. Rewrite it, and test it again if you can.',
        board: {
          title: 'The improvement loop',
          lines: [
            'Reader stumbles: mark the spot',
            'Rewrite it shorter and plainer',
            'Recheck it against the form',
            'Ask again if time allows',
          ],
        },
      },
      {
        code: {
          title: 'Write the limits note',
          kind: 'write',
          prompt: 'Write the short note that goes at the top of your guide: it explains the form, is not legal advice, may differ by state, and tells the reader to ask a licensed agent or attorney.',
          starter: 'This guide helps buyers.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Says it explains a form', uses: 'form|agreement', flags: 'i' },
            { name: 'Says it is not legal advice', uses: 'not legal advice|not a substitute for legal advice|does not give legal advice', flags: 'i' },
            { name: 'Says state law may differ', uses: 'state', flags: 'i' },
            { name: 'Tells the reader to ask a professional', uses: 'attorney|lawyer|licensed', flags: 'i' },
            { name: 'Makes no guarantee', lacks: 'guarantee|you will be safe|always protects', flags: 'i' },
          ],
          hints: [
            'First say what the guide is: a plain-language explanation of one form.',
            'Then say what it is not: legal advice. End with who to ask.',
          ],
          solution: 'This guide explains the standard purchase agreement form in plain words. It is not legal advice, and laws and forms differ by state, so some points here may not fit your situation. Before you sign, ask a licensed real estate agent or an attorney about any question or decision. Use the form itself as the final word on what you agree to.',
          review: 'Look for what the guide is, a clear statement that it is not legal advice, a note that state rules differ, and the reader sent to a licensed professional.',
          after: 'Honest and clear. A limits note makes the whole guide more trustworthy.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what did your reader find hard, or what do you expect he will find hard?',
          example: 'He stalled on "contingency". I should put the plain meaning in the first sentence and keep the word.',
        },
      },
      { pause: 'Any questions? Show me a claim you cannot verify and we will decide to cut it, soften it, or ask a pro.' },
    ],
    recap: [
      'Check every claim against the form\'s section, and against your state when it is about law.',
      'Watch for "always" and "never", counting errors, one state\'s rule treated as national, and promises the form does not make.',
      'Test with the real reader, ask what confused him, then rewrite and recheck.',
      'Put a clear limits note at the top: it explains the form and is not legal advice.',
    ],
    words: [
      { term: 'verify', means: 'to check that something is true against a reliable source' },
      { term: 'hedge', means: 'a careful word that shows you are not certain' },
      { term: 'compliance', means: 'following the laws and rules that apply to your work' },
      { term: 'disclaimer', means: 'a statement that limits what a document claims to do' },
    ],
    homework: {
      deed: 'Project step 3: check the draft and test it on a reader',
      how: '1) Mark each claim in your draft with its form section, or cut it. 2) Replace any "always" or "never" that the form does not support. 3) Look up your state real estate commission for any claim about law. 4) Give the draft to your reader and write down his three answers. 5) Rewrite the two places he stumbled. 6) Add the limits note at the top.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 're202-16',
    title: 'Project: finish it, show it and what comes next',
    minutes: 13,
    goals: [
      'Polish the guide into a clean, shareable two-page file',
      'Describe the project truthfully on a résumé and in an interview',
      'Choose the next steps toward working in real estate',
    ],
    steps: [
      {
        say: 'Today you finish. A good finish is small: a clean layout, a clear title, a version date and a file anyone can open.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'Title, your name and the date',
            'The form named, with its version date',
            'Limits note at the top',
            'Two pages, saved as a PDF',
          ],
        },
      },
      { say: 'Give it a clear structure: the six parts in order, the practice calendar as a table, the pro questions in a short list and the glossary last.' },
      { say: 'Use plain headings, short paragraphs and plenty of space. Read it aloud once. Where you stumble, a reader will stumble too.' },
      { say: 'Save two copies: an editable one, and a PDF to share. Name the file so a stranger would understand it: "Buyers Contract Guide - State Form - 2026".' },
      {
        check: {
          ask: 'Where should the limits note go in the finished guide?',
          replies: [
            'Hidden at the bottom of page two',
            'Near the top, where every reader sees it first',
            'Nowhere: it weakens the guide',
            'Only in the email that sends it',
          ],
          right: 1,
          why: 'The note protects the reader and you. Put it where it cannot be missed, at the top, so no one mistakes the guide for legal advice.',
        },
      },
      { say: 'Next, how to say what you made. Employers like evidence. A project of your own shows initiative, and that you can follow a form and write clearly.' },
      {
        say: 'On a résumé, a good line says what you made, for whom, and one concrete fact. Avoid "responsible for". Start with a strong verb.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb: Wrote, built, created',
            'What: a 2-page plain-language guide',
            'Detail: six sections of a state purchase form',
            'Result: tested with a real first-time buyer',
          ],
        },
      },
      {
        say: 'Put the finished guide where people can find it: a folder, an email to your reader, a link on a simple portfolio page.',
        board: {
          title: 'Where it lives',
          lines: [
            'A named folder on your computer',
            'A copy in cloud storage',
            'Sent to your reader',
            'Listed on your résumé or portfolio',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: [
            'Advised first-time buyers on contracts',
            'Wrote a plain-language guide to a state purchase form and tested it on a real buyer',
            'Responsible for real estate contracts',
            'Sold homes at the university',
          ],
          right: 1,
          why: 'It says exactly what was made, how big it was and how it was tested. The others claim work you did not do or say nothing specific.',
        },
      },
      { say: 'Be exact. Do not say you "advised buyers". You did not practice real estate. You wrote a guide and tested it with one reader. That is a good line.' },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one or two résumé bullet points describing your Buyer\'s Contract Guide. Start with a strong verb and include one concrete number or fact.',
          starter: 'Responsible for a contract project.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Names the guide', uses: 'guide', flags: 'i' },
            { name: 'Includes a number', uses: '\\d|two|six|three|four|five', flags: 'i' },
            { name: 'Mentions purchase agreement or contract', uses: 'purchase|contract|agreement', flags: 'i' },
            { name: 'Avoids weak openers', lacks: 'responsible for|helped with|worked on', flags: 'i' },
            { name: 'Does not claim real advice', lacks: 'advised|represented clients|sold', flags: 'i' },
          ],
          hints: [
            'Open with a verb: "Wrote" or "Built".',
            'Then say what, how big and who tested it, using real numbers from your own project.',
          ],
          solution: 'Wrote a two-page plain-language guide to my state\'s residential purchase agreement, covering six sections with a practice deadline calendar. Tested the guide with a first-time buyer and revised the two clauses he found confusing, citing form section numbers throughout.',
          review: 'Look for a strong verb, the guide named, a real number, and no claim of professional services.',
          after: 'Clear, honest and specific. That line will open a conversation.',
        },
      },
      { say: 'In an interview you will be asked about it. Use a simple shape: what I did, what went wrong, what I learned, what I would do next.' },
      {
        say: 'Practice a thirty-second answer out loud. Real stories beat polished ones: tell the wrong "always" you caught, and how you fixed it.',
        board: {
          title: 'Thirty-second answer',
          lines: [
            'What: the guide and the reason',
            'The hardest part, and a real example',
            'What I learned about contracts and clear writing',
            'What I would add next',
          ],
        },
      },
      { say: 'What comes next? To sell real estate you need a state license: an approved pre-licensing course, a state exam and a sponsoring broker.' },
      { say: 'Hours differ by state, so read your commission\'s site. Here at Highstrand, finance, appraisal and brokerage come next: RE 201, 203 and 204.' },
      {
        note: {
          prompt: 'In your own words: write the one or two next steps you will actually take toward real estate, with a date for each.',
          example: 'By the 15th I will read my state\'s licensing page. By the end of the month I will ask an agent I know for a coffee chat.',
        },
      },
      { pause: 'Any questions? Tell me about your finished guide, or the next step you are weighing, and we will talk it through.' },
    ],
    recap: [
      'A good finish is small and clean: title, name, date, the form named, a limits note and a shareable PDF.',
      'On a résumé, start with a strong verb, say exactly what you made and add one fact. Never claim real advice you did not give.',
      'In an interview, tell what you did, a real mistake you caught, what you learned and what is next.',
      'Selling real estate needs a state license. Check your state\'s commission for the exact steps.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work that you can show to others' },
      { term: 'pre-licensing course', means: 'state-approved study required before the real estate license exam' },
      { term: 'sponsoring broker', means: 'the licensed broker an agent works under' },
      { term: 'version date', means: 'the date a form or document was last updated' },
    ],
    homework: {
      deed: 'Project step 4: finish the guide, write your résumé line and share it',
      how: '1) Polish the guide to two pages, with the limits note at the top. 2) Save it as a PDF with a clear file name. 3) Write one résumé bullet and a 30-second spoken answer. 4) Send the PDF to your reader or a friend with a one-line note. 5) Look up your state\'s real estate licensing steps and write down the first one.',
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
  {
    ask: 'A deed describes "the east half of the northeast quarter of a section" of 640 acres. How many acres does it convey?',
    replies: ['40 acres', '80 acres', '160 acres', '320 acres'],
    right: 1,
    why: 'A quarter section is 160 acres, and half of that is 80. Read the description from the smallest piece out to the section.',
  },
  {
    ask: 'A deed matches the contract in every way, except that it names Lot 12 and the contract says Lot 14. What is the right move?',
    replies: [
      'Record it and fix it later',
      'Change the lot number with a pen',
      'Ask the buyer to sign it too',
      'Stop, tell the title company, and get a corrected deed before closing',
    ],
    right: 3,
    why: 'A wrong legal description can convey the wrong land. It must be corrected with a new signed and notarized deed before closing and recording.',
  },
  {
    ask: 'A payoff letter shows $150,000 good through the 10th, with a per diem of $24.66. Closing is the 16th. About how much is needed to pay off the loan?',
    replies: ['$150,148', '$150,000', '$150,025', '$149,852'],
    right: 0,
    why: 'Six extra days at $24.66 is about $148. A payoff figure is only good to its date, so the per diem is added for each later day.',
  },
  {
    ask: 'The sale proceeds will not cover all claims on the title. In most states, which is usually paid first?',
    replies: [
      'A mechanic\'s lien recorded last',
      'The first mortgage in every case',
      'Unpaid property taxes',
      'A utility easement',
    ],
    right: 2,
    why: 'Unpaid property taxes generally take priority over earlier liens. An easement is not paid at all, because it is a right and not a debt.',
  },
  {
    ask: 'An effective date is October 20. The inspection period is 15 calendar days. October has 31 days. What is the last day?',
    replies: ['November 3', 'November 4', 'November 5', 'October 35'],
    right: 1,
    why: 'October 20 plus 11 days is October 31. The remaining four days run into November: November 4.',
  },
  {
    ask: 'On the last day of the inspection period, a buyer\'s agent phones the seller\'s agent to cancel. The form requires written notice. What is true?',
    replies: [
      'The cancellation is complete',
      'The seller must confirm it by phone',
      'The deadline is extended a day',
      'The cancellation is not valid until written notice is given, and the deadline may pass',
    ],
    right: 3,
    why: 'Notice must follow the form. A phone call may not count, so written notice should go out before the deadline and be kept as proof.',
  },
  {
    ask: 'A buyer with no agent phones you, the listing agent, and asks whether your seller will take less. What do you do?',
    replies: [
      'Say whom you work for, keep the seller\'s confidence, and offer to present any offer',
      'Tell her the seller will take less',
      'Say the seller will not come down at all',
      'Refuse to speak to her',
    ],
    right: 0,
    why: 'You owe honesty to everyone and confidentiality to your client. Say you represent the seller, never lie, and never share the seller\'s bargaining position.',
  },
  {
    ask: 'The day before closing, a buyer gets an email from "the title company" with new wiring instructions. What should he do?',
    replies: [
      'Wire the money at once to meet the deadline',
      'Reply to the email to ask if it is real',
      'Call the title company at a number he already trusts and verify the instructions',
      'Ask the seller to wire it',
    ],
    right: 2,
    why: 'A reply goes to the scammer. Only a call to a trusted number confirms real instructions. Money sent to a scammer is usually gone for good.',
  },
  {
    ask: 'A buyer receives the Closing Disclosure on Monday. No holiday falls that week. Sundays do not count. What is the earliest day for closing?',
    replies: ['Tuesday', 'Wednesday', 'Friday', 'Thursday'],
    right: 3,
    why: 'Three business days after Monday are Tuesday, Wednesday and Thursday. The buyer must have the disclosure at least three business days before closing.',
  },
  {
    ask: 'You are checking your contract guide, and it says "The seller must fix everything the inspector finds." What is the best fix?',
    replies: [
      'Make it bold, so the reader notices',
      'Say "usually", then keep it',
      'Delete the guide',
      'Check the form, and say that repairs depend on the contract and what the parties negotiate',
    ],
    right: 3,
    why: 'Claims must match the form. Inspection gives the buyer rights to cancel or negotiate, but does not force repairs unless the contract says so.',
  },
];

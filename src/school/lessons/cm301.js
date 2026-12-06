// CM 301 — Construction Contracts & Law. Professor Remy Thibodeaux, the Site, in
// the Builders' Yard at Keystone. Sixteen lessons in four units, and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'cm301-1',
    title: 'Delivery methods: who hires whom',
    minutes: 12,
    goals: [
      'Draw who has a contract with whom in three delivery methods',
      'Compare design-bid-build, design-build and CM at risk',
      'Explain a guaranteed maximum price and who pays an overrun',
    ],
    steps: [
      {
        say: `Welcome to Contracts and Law. One warning first: I am a builder, not a lawyer. For a real dispute, hire a construction attorney.`,
        board: {
          title: 'Delivery Methods',
          lines: [
            'Who hires whom',
            'Design-bid-build',
            'Design-build',
            'CM at risk, and the guaranteed maximum price',
          ],
        },
      },
      { say: `A contract is a promise the law will enforce. On a job it decides who pays for surprises, so you read it before you sign.` },
      { say: `The cast: owner, designer, general contractor, subcontractors and suppliers. A delivery method is how contracts tie them together.` },
      {
        say: `The oldest method is design-bid-build. The owner hires a designer. The design is finished. Then builders bid, and the owner hires the winner.`,
        board: {
          title: 'Design-bid-build',
          lines: [
            'Owner → Architect (a design contract)',
            'Owner → General contractor (a construction contract)',
            'General contractor → Subs → Suppliers',
            'Design is finished first, then bid',
            'Low responsible bidder usually wins',
          ],
        },
      },
      { say: `Its strength is a known price before building starts. Its weakness is time, and that the builder is not in the room while the design is made.` },
      { say: `In the U.S., courts have long held that an owner who hands over plans impliedly promises they work. How far that goes depends on the state.` },
      {
        say: `Design-build puts the designer and the builder under one roof. The owner signs one contract, and one party answers for both.`,
        board: {
          title: 'Design-build',
          lines: [
            'Owner → one design-builder',
            'Design-builder → architect, subs and suppliers',
            'One party answers for design and construction',
            'Design and building can overlap: faster',
          ],
        },
      },
      { say: `The owner gains speed and one phone number. It gives up some control of design details, and must state its needs clearly at the start.` },
      {
        check: {
          ask: `An owner needs a school open by a fixed date and wants one company to answer for both design and construction. Which method fits best?`,
          replies: [
            `Design-build`,
            `Design-bid-build`,
            `Cost-plus with no cap`,
            `Owner builds with its own crews`,
          ],
          right: 0,
          why: `Design-build gives one point of responsibility and lets design and construction overlap, which saves time. Design-bid-build is slower, with the designer and builder separate.`,
        },
      },
      {
        say: `The third is construction manager at risk, CMAR. The owner hires the architect and also a CM, early, while the design is still being drawn.`,
        board: {
          title: 'CM at risk',
          lines: [
            'Owner → Architect, and Owner → CM',
            'CM joins early: advises on cost and schedule',
            'CM sets a guaranteed maximum price (GMP)',
            'CM holds the trade subcontracts',
            'CM pays any cost over the GMP',
          ],
        },
      },
      { say: `A GMP is a ceiling: cost of the work, fee and contingency. If the job costs less, the contract says how savings are shared. If more, the CM pays.` },
      { say: `A GMP is only as good as its definition. If the scope is vague, a ceiling still leaves room for arguments over what is inside it.` },
      { say: `A fourth kind is agency CM: the manager advises, the owner signs the trade contracts, and the manager takes no cost risk.` },
      { say: `Public work often must be competitively bid, and states differ on whether public owners may use design-build or CM at risk. Check your state.` },
      {
        solve: {
          title: 'Does the ceiling hold?',
          prompt: 'A CM at risk signs a cost-plus contract with a fixed fee of $120,000 and a GMP of $2,000,000 that includes the fee. The actual cost of the work comes to $1,950,000. What is the most the owner pays in total, in dollars?',
          answer: 2000000,
          unit: 'dollars',
          accept: ['$2,000,000', '2 million'],
          hints: [
            'Cost plus fee is $1,950,000 + $120,000.',
            'That is over the ceiling. The GMP caps what the owner pays.',
          ],
          solution: 'Cost + fee = 1,950,000 + 120,000 = $2,070,000. That passes the GMP of $2,000,000, which includes the fee, so the owner pays no more than $2,000,000. The CM absorbs the $70,000 difference.',
          after: 'Two million. The ceiling means the owner’s worst case is known. The CM wears the rest.',
        },
      },
      {
        check: {
          ask: `A framing sub is unpaid by the general contractor and demands the owner pay it directly. Why is that usually not available?`,
          replies: [
            `The architect must approve it first.`,
            `The sub has no contract with the owner. Its contract is with the general contractor.`,
            `Subs are not allowed to be paid.`,
            `Only suppliers may be paid directly.`,
          ],
          right: 1,
          why: `Contracts bind only their parties. The sub’s promise runs to the general contractor, and so does the right to be paid. Liens and bonds, which we cover later, are the sub’s other routes.`,
        },
      },
      {
        lab: {
          title: 'Lay the contract lines on the table',
          at: 0,
          intro: `Come to the demonstration table. Renata has cards for the owner, architect, builder, framer and supplier, and string for the contracts.`,
          steps: [
            {
              do: 'Lay out design-bid-build',
              ask: 'In design-bid-build, who has a contract with the framing sub?',
              replies: ['The owner', 'The general contractor', 'The architect'],
              right: 1,
              why: `The general contractor hires the subs. The framer’s string runs to the builder, not the owner.`,
            },
            {
              do: 'Lay out design-build',
              ask: 'Now design-build. Whose string runs to the architect?',
              replies: ['The owner', 'The design-builder', 'The framer'],
              right: 1,
              why: `The design-builder hires the architect. The owner has only one string, to the design-builder.`,
            },
            {
              do: 'Lay out CM at risk',
              ask: 'A CM at risk holds a $5,000,000 GMP. The job costs $5,200,000 in all. Who absorbs the $200,000?',
              replies: ['The owner', 'The architect', 'The CM'],
              right: 2,
              why: `The GMP is the CM’s promise. The CM pays what goes over it, unless the owner caused the cost with changes.`,
            },
          ],
          record: `In your own words: which delivery method would you pick for a small house, and why?`,
          after: `Three layouts, three sets of strings. The strings tell you who can sue whom, and who picks up the phone.`,
        },
      },
      {
        note: {
          prompt: `Pick a building you know, such as a school, store or home. Which delivery method would you use, and why?`,
          example: `A hospital wing on a tight date: design-build, for one point of responsibility and speed. Or CM at risk if I want an early price check while the design is drawn.`,
        },
      },
      { pause: `Any questions? Delivery method is the first choice an owner makes, and it shapes all the rest.` },
    ],
    recap: [
      'In design-bid-build the owner has separate contracts with the designer and the general contractor, and the design is finished before bidding.',
      'In design-build one party answers for design and construction. It is faster, and the owner gives up some control of the details.',
      'In CM at risk the CM advises early, sets a guaranteed maximum price and pays any cost above it.',
      'Contracts bind only their parties. A sub’s contract is with the general contractor, not the owner.',
    ],
    words: [
      { term: 'design-bid-build', means: 'the owner hires a designer, then hires a builder by bid once the design is done' },
      { term: 'design-build', means: 'one party is hired to both design and build' },
      { term: 'CM at risk (CMAR)', means: 'a construction manager joins early and guarantees a maximum price' },
      { term: 'guaranteed maximum price (GMP)', means: 'a ceiling on the owner’s cost; the CM pays any overrun' },
      { term: 'general contractor', means: 'the prime contractor who hires the subcontractors' },
      { term: 'subcontractor', means: 'a trade company hired by the general contractor, with no contract with the owner' },
    ],
    homework: {
      deed: 'Draw the contract lines of a building you know',
      how: 'Pick a real building that went up near you: a school, store, or the campus. Search for who designed and who built it. On paper, draw the owner, designer and builder and a line for each contract. Decide which delivery method it looks like, and write one reason.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'cm301-2',
    title: 'Contract types and the general conditions',
    minutes: 13,
    goals: [
      'Tell lump-sum, cost-plus, unit-price and time-and-materials contracts apart',
      'Say who carries which risk under each',
      'Find what the general conditions control and why notice deadlines matter',
    ],
    steps: [
      {
        say: `Delivery method is who hires whom. Contract type is how the builder gets paid. The question underneath both: when costs surprise us, who pays?`,
        board: {
          title: 'Contract Types and General Conditions',
          lines: [
            'Lump sum',
            'Cost-plus',
            'Unit price, and time and materials',
            'The contract documents and the general conditions',
          ],
        },
      },
      {
        say: `A lump-sum contract, also called stipulated sum, is one fixed price for a defined scope. It is the most common kind on bid work.`,
        board: {
          title: 'Lump sum (stipulated sum)',
          lines: [
            'One fixed price for a defined scope',
            'Contractor carries the cost risk',
            'Owner carries the scope risk: changes cost extra',
            'Needs complete drawings to be fair',
          ],
        },
      },
      {
        say: `Cost-plus flips the risk. The owner pays the actual cost of the work, plus a fee for the builder’s overhead and profit.`,
        board: {
          title: 'Cost-plus',
          lines: [
            'Owner pays actual cost plus a fee',
            'Fixed fee: the same however costs run',
            'Percentage fee: the fee grows with cost',
            'Owner carries the cost risk, unless there is a GMP',
            'Owner usually has the right to audit the books',
          ],
        },
      },
      { say: `Notice the trap in a percentage fee: the more the job costs, the more the builder earns. Owners often choose a fixed fee, or a GMP.` },
      {
        check: {
          ask: `A contractor signs a lump-sum contract. Midway, the owner asks for an extra room. Who carries the cost of that added scope?`,
          replies: [
            `The contractor, because the price is fixed`,
            `The owner, through a change order`,
            `The architect`,
            `Nobody; the contract price absorbs it`,
          ],
          right: 1,
          why: `A lump sum fixes the price for the scope as defined. Added scope is a change, and the owner pays for it by change order. The contractor carries cost risk only on the original scope.`,
        },
      },
      {
        say: `Unit price fits work where nobody knows the quantity yet. The contract sets a price for each unit, and the owner pays for what is measured.`,
        board: {
          title: 'Unit price',
          lines: [
            'A price per unit × the quantity actually built',
            'Example: excavation at $14 a cubic yard',
            'Fits earthwork, piles, pipe: unknown quantities',
            'Owner carries the quantity risk',
            'Contractor carries the unit-cost risk',
          ],
        },
      },
      { say: `Time and materials pays hourly rates plus materials, often with a not-to-exceed cap. It suits small repairs and uncertain work, not whole buildings.` },
      {
        check: {
          ask: `A site must be excavated, but no one knows how much rock lies below. Which contract type suits that work best?`,
          replies: [
            `Lump sum, with the quantity guessed`,
            `Unit price, paid per cubic yard actually dug`,
            `Percentage fee with no cap`,
            `Time and materials with no limit`,
          ],
          right: 1,
          why: `Unit price lets both sides agree on a rate now and pay for the quantity found. A lump sum would force one side to gamble on the rock.`,
        },
      },
      {
        solve: {
          title: 'Paying by the yard',
          prompt: 'A contractor bids 1,800 cubic yards of excavation at $14 per cubic yard, a unit-price item. The measured quantity turns out to be 2,300 cubic yards. How much is the contractor owed for the item, in dollars?',
          answer: 32200,
          unit: 'dollars',
          accept: ['$32,200'],
          hints: [
            'Unit price is paid on measured quantity, not on the estimate.',
            '2,300 × 14.',
          ],
          solution: 'Payment = measured quantity × unit price = 2,300 cy × $14 = $32,200. The estimate of 1,800 cy would have been $25,200, so the owner pays $7,000 more because the dirt was there. Some contracts reprice a unit when the quantity strays far from the estimate; read yours.',
          after: '$32,200. The owner carries the quantity risk, so a good owner keeps a contingency for it.',
        },
      },
      {
        say: `A contract is more than one page: the agreement, general and supplementary conditions, drawings, specifications, addenda and later modifications.`,
        board: {
          title: 'The contract documents',
          lines: [
            'The agreement: parties, price, time',
            'General and supplementary conditions',
            'Drawings and specifications',
            'Addenda and later modifications',
            'Read for the order of precedence if they conflict',
          ],
        },
      },
      { say: `Forms come ready-made. In the U.S., the AIA’s A201 is the best-known general conditions. ConsensusDocs and owners’ own forms are others.` },
      { say: `Two things share a name. The general conditions are the legal terms. General conditions costs are field overhead: trailer, supervision, dumpsters.` },
      {
        say: `The general conditions are the rules of the game. Skim them like a rulebook and you will lose to someone who read it.`,
        board: {
          title: 'The general conditions cover',
          lines: [
            'Roles: owner, architect, contractor',
            'Changes: how to ask, price and approve',
            'Time: notice, delay, completion',
            'Payment, insurance, indemnity',
            'Disputes: who decides, and how',
          ],
        },
      },
      { say: `The key phrase in them is “written notice within X days.” AIA’s A201 gives 21 days for most claims, 14 for concealed conditions. Yours may differ.` },
      {
        lab: {
          title: 'Reading a contract at the bench',
          at: 2,
          intro: `Come to the materials bench. Amos has a contract binder open beside the rebar. Let’s read what it says, and what it demands of you.`,
          steps: [
            {
              do: 'Find the contract sum article',
              see: 'It reads: “The Contract Sum is a stipulated sum of $412,000, subject to additions and deductions by Change Order.”',
            },
            {
              do: 'Name the contract type',
              ask: 'What type of contract is it?',
              replies: ['Cost-plus', 'Lump sum', 'Unit price'],
              right: 1,
              why: `“Stipulated sum” means a fixed lump sum, changed only by change order.`,
            },
            {
              do: 'Read the concealed conditions clause',
              see: 'It says to notify the owner and architect before disturbing a concealed condition, and in any case within 14 days of first seeing it.',
            },
            {
              do: 'Apply it',
              ask: 'A crew finds buried rock, digs it out the same day, and gives notice a week later. What went wrong?',
              replies: [
                'Nothing; a week is within 14 days',
                'They disturbed it before notifying, so the owner never saw the condition',
                'Rock is not a concealed condition',
              ],
              right: 1,
              why: `The clause asks for notice before the condition is disturbed. The owner lost the chance to see it, and that weakens the claim even though 14 days had not passed.`,
            },
            {
              do: 'Find the disputes article',
              ask: 'It says mediation first, then arbitration. You are angry about an unpaid change. What is the first step?',
              replies: ['File a lawsuit', 'Mediation', 'Stop work'],
              right: 1,
              why: `Contracts that set a ladder expect you to climb it in order. Skipping mediation can get a suit thrown out, and stopping work can be a breach.`,
            },
          ],
          record: `In your own words: why do notice clauses matter more than who is right on the facts?`,
          after: `Every one of those clauses was a deadline or a step. The contract is mostly a list of what to do, and when.`,
        },
      },
      { say: `Most contracts set a dispute ladder: talk, then mediation, then arbitration or court. A mediator helps you agree. An arbitrator or judge decides.` },
      {
        explain: {
          ask: `Explain why a contractor on a lump-sum job worries when the drawings are incomplete, and how a cost-plus contract changes that worry.`,
          look: ['lump', 'cost', 'risk', 'scope', 'owner'],
          model: 'On a lump sum the contractor carries the cost risk for the scope, so missing information in the drawings can become cost it never priced. On cost-plus the owner pays the actual cost, so the cost risk moves to the owner.',
        },
      },
      { pause: `Any questions? The types and the general conditions are most of what you will see on a real contract.` },
    ],
    recap: [
      'Lump sum is a fixed price for a defined scope, so the contractor carries cost risk. Cost-plus puts that risk on the owner unless there is a GMP.',
      'Unit price pays a rate per unit of measured quantity, so the owner carries quantity risk.',
      'A percentage fee rewards higher cost, so owners prefer a fixed fee or a GMP.',
      'The general conditions set roles, changes, time, payment and disputes. Their notice deadlines can decide a claim.',
    ],
    words: [
      { term: 'lump sum', means: 'one fixed price for a defined scope of work' },
      { term: 'cost-plus', means: 'the owner pays actual cost plus a fee for overhead and profit' },
      { term: 'unit price', means: 'a price per unit, paid on the quantity actually measured' },
      { term: 'general conditions', means: 'the contract’s standard terms on roles, changes, time, payment and disputes' },
      { term: 'notice', means: 'written warning to the other party, often within a set number of days' },
      { term: 'mediation', means: 'a neutral helps the parties reach their own settlement' },
      { term: 'arbitration', means: 'a neutral hears both sides and decides, instead of a court' },
    ],
    homework: {
      deed: 'Read a real agreement and find four clauses',
      how: 'Find a real contract you can read: a lease, a gym membership, a freelance agreement or a sample AIA or ConsensusDocs form online. Find and write the price, the term, the way to give notice, and how disputes are settled. Note any deadline in it.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'cm301-3',
    title: 'Changes, delays and claims',
    minutes: 14,
    goals: [
      'Price and document a change order with markup and time',
      'Tell the kinds of delay apart and say who bears each',
      'Give written notice and keep the record a claim needs',
    ],
    steps: [
      {
        say: `No drawing set is perfect. Owners change their minds, soil surprises, weather happens. Changes are part of the job. Handling them well is the skill.`,
        board: {
          title: 'Changes, Delays and Claims',
          lines: [
            'The change order and its cousins',
            'Pricing a change',
            'Kinds of delay and liquidated damages',
            'Notice, records and claims',
          ],
        },
      },
      { say: `A change order is a written agreement on price, time or scope. Owner and contractor sign it, usually the architect too. Until then, the risk is yours.` },
      {
        say: `Not every change gets a price first. The contract may allow an owner to direct work now and settle the price later.`,
        board: {
          title: 'Three change tools',
          lines: [
            'Change order: signed price, time and scope',
            'Change directive: do it now, price it later',
            'Supplemental instruction: a minor clarification',
            'If it adds cost or time, say so in writing',
          ],
        },
      },
      { say: `Sometimes the owner’s side gets extra work with no order, such as an unusual reading of a drawing. That is a constructive change. Notify in writing.` },
      {
        say: `To price a change, count what the change adds or removes. Then add the markup the contract allows.`,
        board: {
          title: 'Pricing a change',
          lines: [
            'Labor, with its burden (taxes, insurance)',
            'Materials, equipment',
            'Subcontractor quotes',
            'Markup for overhead and profit: as the contract allows',
            'Time: extra days, if any',
          ],
        },
      },
      {
        solve: {
          title: 'Price the change order',
          prompt: 'An owner adds work. The contractor’s own labor with burden is $4,000, materials $2,500 and equipment $500. A subcontractor quotes $6,000. The contract allows 10% markup on self-performed work and 5% on subcontracted work. What is the total price of the change order, in dollars?',
          answer: 14000,
          unit: 'dollars',
          accept: ['$14,000'],
          hints: [
            'Own work is 4,000 + 2,500 + 500 = $7,000. Add 10%.',
            'Sub work is $6,000. Add 5%. Then add the two results.',
          ],
          solution: 'Own work: $7,000 × 1.10 = $7,700. Sub work: $6,000 × 1.05 = $6,300. Total = 7,700 + 6,300 = $14,000. Always show the build-up, not just the total.',
          after: '$14,000. Notice the owner can see where each dollar comes from. That is what makes a change order easy to sign.',
        },
      },
      { say: `A change can add days too. Put the days in the change order. A signed price with no word about time can later be read as “no extra time.”` },
      {
        check: {
          ask: `An owner signs a $14,000 change order that says nothing about time. The change adds three weeks of lead time on the critical path. What is the risk?`,
          replies: [
            `None. Time is always added automatically.`,
            `The owner may say the signed order gave no extra time, so the delay is yours.`,
            `The architect must pay for the delay.`,
            `The price is void without time.`,
          ],
          right: 1,
          why: `A change order settles what it states. If time is left out, the owner can argue none was agreed, and you may owe liquidated damages for the extra weeks.`,
        },
      },
      { say: `Read the words around the price. “Full and final settlement” can mean you give up claims for ripple costs, like lost productivity.` },
      {
        say: `Delays come in three kinds. Who caused it decides whether you get time, and whether you get money.`,
        board: {
          title: 'Kinds of delay',
          lines: [
            'Excusable and compensable: owner caused. Time + money',
            'Excusable, not compensable: unusual weather. Time only',
            'Non-excusable: contractor caused. Neither',
            'Only delay to the critical path moves completion',
          ],
        },
      },
      { say: `Ordinary rain was expected and priced. Contracts excuse unusually severe weather, beyond the records for that month. Check the wording.` },
      { say: `Liquidated damages are a daily amount, agreed up front, owed for finishing late. Courts want it a fair estimate of the owner’s loss, not a penalty.` },
      {
        check: {
          ask: `The owner’s late approval holds up the site for 10 working days, on the critical path. What does the contractor deserve?`,
          replies: [
            `Nothing; delays are the contractor’s risk.`,
            `Time only.`,
            `Money only.`,
            `Time and money, since the owner caused it.`,
          ],
          right: 3,
          why: `An owner-caused delay is excusable and compensable: extra days and the added cost, usually field overhead. The contractor still has to give timely written notice.`,
        },
      },
      { say: `Everything depends on the record: daily reports, dated photos, written notices, T&M tags signed daily. A memory is not evidence. A dated paper is.` },
      { say: `If you cannot agree, it becomes a claim. Give written notice by the contract’s deadline, state facts, cost and time, then climb the dispute ladder.` },
      {
        lab: {
          title: 'Pricing a new window at the frame',
          at: 1,
          intro: `Come to the house frame. The owner’s rep wants a window cut into a wall that is already framed and sheathed. Renata asks for your call.`,
          steps: [
            {
              do: 'Hear the request',
              see: 'The rep says, “Just put it in, we will sort out the price later.” Renata looks at you. A header, trim, a window unit and a siding patch are all involved.',
            },
            {
              do: 'Decide the first move',
              ask: 'What should you do first?',
              replies: [
                'Build it now so the owner is happy',
                'Get a written direction or change order, and price it',
                'Ignore it until the end of the job',
              ],
              right: 1,
              why: `Get it in writing, with a price or at least a change directive. Building first on “we will sort it out” is how contractors end up unpaid.`,
            },
            {
              do: 'Build the price',
              ask: 'Which of these belongs in the change price?',
              replies: [
                'The header, labor with burden, the window and the siding patch',
                'The cost of last month’s rework from your own error',
                'Nothing, because it is a small change',
              ],
              right: 0,
              why: `Count only what this change adds. Your own rework is not the owner’s cost, and a small change still has real labor and material.`,
            },
            {
              do: 'Check the lead time',
              ask: 'The window takes six weeks to arrive and holds up the roof. What belongs in the change order besides cost?',
              replies: ['Extra time', 'Nothing more', 'A new architect'],
              right: 0,
              why: `A change on the critical path can delay completion, so state the days. Otherwise the signed price may be read as no extra time.`,
            },
          ],
          record: `In your own words: what did you do first, and why did it protect you?`,
          after: `Written direction, a priced build-up, and the days. That is a clean change order, and a clean change order gets signed.`,
        },
      },
      {
        note: {
          prompt: `Write the four things a good change order states: scope, price, time, and who signs.`,
          example: `What changed, exactly. The price, with a build-up. The extra calendar days or none. Signatures of the owner, the architect and the contractor.`,
        },
      },
      { pause: `Any questions? Changes and delays are where most disputes begin, so ask now.` },
    ],
    recap: [
      'A change order is a signed agreement on scope, price and time. A change directive orders work now and settles price later.',
      'Price a change from its own costs, labor with burden, materials, equipment and subs, plus the markup the contract allows. Say the extra days.',
      'Owner-caused delay earns time and money, unusual weather earns time, and contractor-caused delay earns neither.',
      'Give written notice by the deadline and keep dated records. Memory does not win a claim.',
    ],
    words: [
      { term: 'change order', means: 'a signed agreement that changes the contract’s price, time or scope' },
      { term: 'change directive', means: 'a written order to do extra work now while the price is settled later' },
      { term: 'constructive change', means: 'extra work caused by the owner’s side without a formal order' },
      { term: 'excusable delay', means: 'delay that is not the contractor’s fault and earns extra time' },
      { term: 'liquidated damages', means: 'a daily amount, set in advance, owed for finishing late' },
      { term: 'claim', means: 'a written demand for more time or money when parties cannot agree' },
    ],
    homework: {
      deed: 'Price a small change with a build-up and send it as a request',
      how: 'Pick a real small change, such as adding a shelf to a room plan or an extra outlet to a repair. Write labor hours at a rate, materials and a markup of 10 percent. State any extra days. Write it as a one-page change request to a friend and ask them to sign.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'cm301-4',
    title: 'Getting paid: pay apps, retainage, liens and bonds',
    minutes: 14,
    goals: [
      'Work out a pay application with retainage',
      'Explain liens and lien waivers, and the sub’s safeguards on public jobs',
      'Say what performance bonds, payment bonds and insurance protect',
    ],
    steps: [
      {
        say: `Cash is the oxygen of a construction company. A builder pays labor and suppliers long before the owner pays him. So getting paid is a skill.`,
        board: {
          title: 'Getting Paid',
          lines: [
            'The pay application and retainage',
            'Liens and lien waivers',
            'Bonds',
            'Insurance',
          ],
        },
      },
      { say: `At the start, the contractor splits the contract sum into lines, like site work, foundation and framing. That is the schedule of values.` },
      {
        say: `Each month the contractor bills for the share of each line that is done. That bill is the pay application. Here is how the math goes.`,
        board: {
          title: 'The pay application',
          lines: [
            'Work completed to date, plus stored materials',
            'Less retainage (for example 10%)',
            'Equals total earned, less retainage',
            'Less payments already received',
            'Equals payment due this month',
          ],
        },
      },
      {
        solve: {
          title: 'Fill in the pay application',
          prompt: 'On the third pay application, total work completed and stored to date is $250,000. Retainage is 10%. Payments received on the first two applications total $140,000. What is the payment due this month, in dollars?',
          answer: 85000,
          unit: 'dollars',
          accept: ['$85,000'],
          hints: [
            'Retainage is 10% of $250,000, so you hold back $25,000.',
            'Earned less retainage is $225,000. Subtract the $140,000 already paid.',
          ],
          solution: 'Retainage = 0.10 × 250,000 = $25,000. Earned less retainage = 250,000 − 25,000 = $225,000. Less $140,000 already paid = $85,000 due. Always subtract what has been paid before.',
          after: '$85,000. Miss the “less previous payments” line and you bill the owner twice.',
        },
      },
      { say: `Retainage is a slice of each payment, often 5 to 10 percent, held until the work is finished. It keeps the last punch items on everyone’s mind.` },
      { say: `Subs usually have retainage held on them too. Some states cap it, especially on public work, and some set when it is released. Check yours.` },
      {
        check: {
          ask: `A $40,000 order of windows arrives on site and sits in storage. Can the contractor bill for it on this month’s pay application?`,
          replies: [
            `Never. Only installed work is billable.`,
            `Yes, always, with no paperwork.`,
            `Only if the owner has paid for the whole building.`,
            `Often yes, if the contract allows stored materials and proof is given`,
          ],
          right: 3,
          why: `Many contracts let you bill materials that are delivered and protected, with an invoice and proof of insurance. Read your contract’s stored-materials clause.`,
        },
      },
      { say: `Timing has its own traps. Pay-when-paid sets timing. Pay-if-paid makes the owner’s payment a condition. States differ on enforcing it.` },
      {
        say: `If a sub or supplier is not paid, a mechanics lien lets it claim an interest in the building itself.`,
        board: {
          title: 'Mechanics lien',
          lines: [
            'A legal claim against the property for unpaid work',
            'Mainly private projects, not public buildings',
            'Deadlines and notices set by each state',
            'The owner’s title is clouded until paid or released',
          ],
        },
      },
      { say: `A lien works because an owner cannot easily sell or refinance a clouded property. Miss a state deadline and the right can be lost.` },
      {
        say: `Each time you are paid, you may be asked to sign a lien waiver, giving up lien rights for that amount. The words matter.`,
        board: {
          title: 'Lien waivers',
          lines: [
            'Conditional: takes effect only when payment is received',
            'Unconditional: takes effect when you sign',
            'Partial: for this payment only',
            'Final: for the whole contract',
          ],
        },
      },
      {
        check: {
          ask: `The owner’s rep hands you an unconditional waiver for $50,000 and says, “The check is coming Friday.” What should you do?`,
          replies: [
            `Offer a conditional waiver that takes effect when the check clears.`,
            `Sign the unconditional one. The owner is trustworthy.`,
            `Sign it and mail it back unsigned.`,
            `Refuse to sign any waiver ever.`,
          ],
          right: 0,
          why: `An unconditional waiver ends your rights the moment you sign, paid or not. A conditional one only works once the money arrives.`,
        },
      },
      {
        say: `Bonds are a three-party promise: the contractor, the owner and a surety company that stands behind the contractor’s word. Three are common.`,
        board: {
          title: 'Surety bonds',
          lines: [
            'Bid bond: the bidder will sign the contract',
            'Performance bond: the contractor will finish the job',
            'Payment bond: subs and suppliers will be paid',
            'Contractor is the principal; owner is the obligee',
            'The surety pays if the principal fails',
          ],
        },
      },
      { say: `On federal construction the Miller Act requires performance and payment bonds above $150,000. States have little Miller Acts with their own limits.` },
      { say: `You cannot lien public property. So the payment bond is a sub’s safety net on a public job, as the lien is on a private one.` },
      { say: `Insurance is the other net: liability for harm to others, builder’s risk for the building, workers’ comp for the injured, professional for design.` },
      {
        lab: {
          title: 'Reading a pay application at the table',
          at: 0,
          intro: `Come to the demonstration table. Renata has a pay application spread out, with a schedule of values, a waiver form and a bond certificate.`,
          steps: [
            {
              do: 'Read the framing line',
              ask: 'The framing line is $120,000 and 60% complete. How much work has been billed to date on that line?',
              replies: ['$60,000', '$72,000', '$48,000'],
              right: 1,
              why: `0.60 × 120,000 = $72,000. That is the framing’s share of work completed to date.`,
            },
            {
              do: 'Hold the retainage',
              ask: 'At 10% retainage, how much is held on that line?',
              replies: ['$7,200', '$12,000', '$720'],
              right: 0,
              why: `10% of $72,000 is $7,200. The owner holds it until the work is done.`,
            },
            {
              do: 'Read the waiver form',
              ask: 'Renata slides a waiver across. The check has not cleared. Which waiver should the sub sign?',
              replies: ['Unconditional', 'Conditional on payment', 'Neither; the form is optional'],
              right: 1,
              why: `Conditional on payment protects you until the money arrives. An unconditional waiver gives up rights whether or not you are paid.`,
            },
            {
              do: 'Check the bond certificate',
              ask: 'On a federal building, a sub has not been paid. What protects it, since it cannot lien the property?',
              replies: ['The payment bond, under the Miller Act', 'A performance bond held by the sub', 'Nothing'],
              right: 0,
              why: `Public property cannot be liened. The Miller Act’s payment bond gives unpaid subs and suppliers a claim against the surety.`,
            },
          ],
          record: `In your own words: how do a lien and a payment bond do the same job?`,
          after: `Billing, holding, waiving and bonding. That is the whole chain from work in place to money in the bank.`,
        },
      },
      {
        explain: {
          ask: `Explain why a subcontractor needs both lien rights and, on public jobs, a payment bond.`,
          look: ['lien', 'public', 'property', 'payment bond', 'paid'],
          model: 'A lien lets an unpaid sub claim an interest in a private building. Public property cannot be liened, so on public jobs the payment bond gives subs and suppliers a claim against a surety instead. Both exist so the people who built it are paid.',
        },
      },
      { pause: `Any questions? Getting paid is what keeps a company alive, so ask about anything still unclear.` },
    ],
    recap: [
      'A pay application bills the schedule of values: work completed and stored, less retainage, less payments already received.',
      'Retainage is a slice, often 5 to 10 percent, held until completion. States may cap it or set its release.',
      'A mechanics lien helps unpaid subs on private jobs. Sign a conditional waiver until the money has arrived.',
      'Performance and payment bonds, backed by a surety, protect owners and subs. The Miller Act requires them on federal jobs above $150,000.',
    ],
    words: [
      { term: 'schedule of values', means: 'the contract sum split into lines, the basis for every pay application' },
      { term: 'retainage', means: 'a percentage of each payment held back until the work is complete' },
      { term: 'mechanics lien', means: 'a claim against a property by those owed for labor or materials' },
      { term: 'lien waiver', means: 'a signed release of lien rights for a stated payment' },
      { term: 'performance bond', means: 'a surety’s promise that the contractor will finish the job' },
      { term: 'payment bond', means: 'a surety’s promise that subs and suppliers will be paid' },
      { term: 'surety', means: 'the company that backs a bond if the contractor fails' },
    ],
    homework: {
      deed: 'Fill in a pay application for a pretend job',
      how: 'Invent a $200,000 job with five schedule-of-values lines. Mark each one at a percent complete, total the work to date, hold 10 percent retainage, subtract $20,000 paid before and find the payment due. Then look up your state’s mechanics lien deadlines and write down the main notice dates.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'cm301-5',
    title: 'Red flags in a subcontract',
    minutes: 13,
    goals: [
      'Spot the clauses that shift the most risk onto a subcontractor',
      'Tell pay-when-paid from pay-if-paid',
      'Decide which clauses to accept, ask about, or push back on',
    ],
    steps: [
      {
        say: `Unit 1 gave you the map. Unit 2 is practice. Today you read a subcontract the way a careful sub does, hunting for the clauses that bite.`,
        board: {
          title: 'Red Flags in a Subcontract',
          lines: [
            'Flow-down: the prime contract rides along',
            'Pay-when-paid and pay-if-paid',
            'Indemnity and no-damage-for-delay',
            'Termination for convenience',
          ],
        },
      },
      { say: `A subcontract is written by the general contractor, so it usually favors the general contractor. That is normal. Your job is to know what you sign.` },
      {
        say: `Start with flow-down. It binds the sub to the prime contract as the GC is bound to the owner. Ask for a copy of the prime contract, always.`,
        board: {
          title: 'Flow-down',
          lines: [
            'Sub takes on the GC’s duties to the owner',
            'Notice deadlines flow down too, often shorter',
            'You are bound by a document you may not have',
            'Fix: ask for the prime contract before signing',
          ],
        },
      },
      { say: `Watch the notice days. If the owner gives the GC 21 days to claim, the GC may give you 7, so it has time to pass your claim up the line.` },
      {
        say: `Next, payment. Pay-when-paid sets timing: the GC pays you within so many days of being paid. Most courts say you still get paid in a reasonable time.`,
        board: {
          title: 'When are you paid?',
          lines: [
            'Pay-when-paid: a matter of timing',
            'Pay-if-paid: owner payment is a condition',
            'If the owner never pays, pay-if-paid means you may not',
            'Some states ban or limit pay-if-paid: check yours',
          ],
        },
      },
      { say: `Pay-if-paid is harsher. It makes the owner’s payment a condition of yours. If the owner goes broke, you may get nothing from the GC.` },
      {
        check: {
          ask: `A subcontract says the GC “shall pay the sub within 10 days after receipt of payment from the owner.” What is this, most likely?`,
          replies: [
            `Pay-if-paid: no owner payment, no sub payment`,
            `Pay-when-paid: it sets the timing of payment`,
            `A retainage clause`,
            `A lien waiver`,
          ],
          right: 1,
          why: `It speaks of timing. A pay-if-paid clause must say plainly that the owner’s payment is a condition precedent, and courts read the words closely. Your state’s law also matters.`,
        },
      },
      {
        say: `Indemnity is a promise to cover another party’s losses. Watch for “to the fullest extent” covering the GC’s own negligence.`,
        board: {
          title: 'Three more to read slowly',
          lines: [
            'Indemnity: whose negligence do you cover?',
            'No-damage-for-delay: time, but no money',
            'Termination for convenience: they can end it',
            'Consequential damages: waived, or not?',
          ],
        },
      },
      { say: `Most states have anti-indemnity laws that void clauses making you cover the other party’s sole negligence. Know your state’s, and tell your insurer.` },
      { say: `No-damage-for-delay means a delay gets you more days but no money. Where your state enforces it, a long owner delay comes out of your pocket.` },
      { say: `Some states limit no-damage-for-delay clauses, for example when the owner acted in bad faith or the delay was never contemplated. Check yours.` },
      { say: `Termination for convenience lets the GC end your contract without fault. Fair versions pay for work done plus reasonable costs to wrap up.` },
      {
        lab: {
          title: 'Sort the clauses: sign, ask or push back',
          at: 0,
          intro: `Come to the demonstration table. Renata has five clause cards from a real-style subcontract. Sort each into a pile.`,
          steps: [
            {
              do: 'Read card one',
              see: '“Sub shall carry general liability insurance of $1,000,000 per occurrence and name the GC as additional insured.”',
            },
            {
              do: 'Sort card one',
              ask: 'Sign, ask, or push back?',
              replies: ['Sign: it is standard', 'Push back: refuse insurance', 'Ask: insurance is illegal'],
              right: 0,
              why: `Liability insurance with the GC as additional insured is standard. Send it to your insurance agent to confirm your policy matches.`,
            },
            {
              do: 'Read card two',
              see: '“Sub shall give written notice of any claim within 48 hours of the event.”',
            },
            {
              do: 'Sort card two',
              ask: 'Sign, ask, or push back?',
              replies: ['Sign it as written', 'Push back: ask for a workable number of days', 'Ignore it; notice never matters'],
              right: 1,
              why: `48 hours is very short, and missing it can waive the claim. Ask for something closer to 7 days, then build the habit of writing notice the same day anyway.`,
            },
            {
              do: 'Read card three and sort it',
              ask: '“Sub indemnifies GC for all claims, including those caused by GC’s sole negligence.” Your call?',
              replies: ['Sign: it is standard', 'Push back: limit it to your own negligence', 'Ask the architect to sign it'],
              right: 1,
              why: `Covering the GC’s sole negligence is the classic overreach, and many states void it. Ask to limit indemnity to losses caused by your own work.`,
            },
          ],
          record: `In your own words: which of these three clauses would worry you most, and what would you ask for?`,
          after: `Three cards, three calls. A sub who reads like this before signing avoids most of the fights I saw in thirty years.`,
        },
      },
      {
        check: {
          ask: `The owner delays the site 40 days. The subcontract has a no-damage-for-delay clause your state enforces. What do you most likely get?`,
          replies: [
            `More time, but no extra money for the delay`,
            `More time and your extended costs`,
            `Nothing: no time and no money`,
            `The right to leave the job at once`,
          ],
          right: 0,
          why: `That is what the clause does: time but not money. It is why you push back on it before signing, or price the risk into your bid.`,
        },
      },
      {
        solve: {
          title: 'Cash held back until the end',
          prompt: 'A drywall sub signs a $240,000 subcontract. The GC holds 10% retainage on every payment and releases it only at final completion of the whole project. When the sub has finished all its work and been paid everything else, how many dollars are still held?',
          answer: 24000,
          unit: 'dollars',
          accept: ['$24,000'],
          hints: [
            'Retainage is a percent of the work earned.',
            '10% of $240,000.',
          ],
          solution: 'Retainage = 10% × $240,000 = $24,000. A sub that finishes early may wait months for the whole project to finish before seeing it. Ask for release when your own work is accepted.',
          after: 'Twenty-four thousand dollars can be the whole profit on a job. That is why the release terms matter.',
        },
      },
      {
        note: {
          prompt: `List the five clauses you would read first in any subcontract, and one question you would ask about each.`,
          example: `Flow-down: may I see the prime contract? Payment: is it pay-when-paid or pay-if-paid? Indemnity: only my negligence? Delay: time and money? Notice: how many days?`,
        },
      },
      { say: `None of this means you refuse to sign. It means you sign knowing the risk, ask for fair changes, and price what you cannot change.` },
      { pause: `Questions on the clauses? Remember: for a real contract with real money at stake, a construction attorney reads it too.` },
    ],
    recap: [
      'Flow-down binds the sub to the prime contract. Ask for a copy, and note the notice deadlines, which are often shorter.',
      'Pay-when-paid sets timing. Pay-if-paid makes owner payment a condition of yours. States differ on enforcing it.',
      'Read indemnity, no-damage-for-delay, termination for convenience and the damages waiver slowly.',
      'Sign, ask, or push back: and price what you cannot change into the bid.',
    ],
    words: [
      { term: 'flow-down clause', means: 'a clause binding the sub to the prime contract’s terms' },
      { term: 'pay-when-paid', means: 'a clause setting when the sub is paid after the GC is paid' },
      { term: 'pay-if-paid', means: 'a clause making the owner’s payment a condition of the sub’s payment' },
      { term: 'indemnity', means: 'a promise to cover another party’s losses' },
      { term: 'no-damage-for-delay', means: 'a clause giving extra time but no money for delay' },
      { term: 'termination for convenience', means: 'ending a contract without fault, usually paying for work done' },
    ],
    homework: {
      deed: 'Mark up a free sample subcontract with sign, ask or push back',
      how: 'Find a free sample construction subcontract online (search "sample subcontract agreement construction"). Find the flow-down, payment, indemnity, delay and termination clauses. Beside each, write sign, ask or push back, and one sentence why. Keep the page. This is practice reading, not legal advice to anyone.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'cm301-6',
    title: 'Pricing changes that stack up',
    minutes: 13,
    goals: [
      'Price a change that passes through a sub and the GC',
      'Price a deleted scope as a credit',
      'Catch the common mistakes in a change order request',
    ],
    steps: [
      {
        say: `In lesson 3 you priced a simple change. Real changes pass through two or three companies, and each one adds its markup. Today we stack them.`,
        board: {
          title: 'Pricing Changes That Stack Up',
          lines: [
            'Sub cost, then sub markup',
            'GC markup on the sub’s price',
            'Bond and insurance on top',
            'Credits for deleted work',
          ],
        },
      },
      {
        say: `Order matters. The sub prices its cost and adds its markup. The GC adds its own, smaller markup on the sub’s price. Then bond and insurance.`,
        board: {
          title: 'The stack',
          lines: [
            '1. Sub’s direct cost: labor, material, equipment',
            '2. + sub’s markup (say 15%)',
            '3. + GC’s markup on sub work (say 5%)',
            '4. + bond and insurance (say 1%)',
            'The contract sets each percent: read it',
          ],
        },
      },
      {
        solve: {
          title: 'A change through two companies',
          prompt: 'An owner adds a soffit. The drywall sub’s direct cost is $8,000. The contract allows the sub 15% markup, the GC 5% on sub work, then 1% for bond and insurance on the total. What is the change order price, in dollars?',
          answer: 9756.6,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$9,756.60', '9756.60'],
          hints: [
            'Sub: 8,000 × 1.15 = 9,200. Then the GC’s 5% on that.',
            '9,200 × 1.05 = 9,660. Then 1% more.',
          ],
          solution: 'Sub price = 8,000 × 1.15 = $9,200. GC adds 5%: 9,200 × 1.05 = $9,660. Bond and insurance 1%: 9,660 × 1.01 = $9,756.60.',
          after: 'Right. Each step is small, but $8,000 of cost became nearly $9,800. Owners see that, so show every line.',
        },
      },
      { say: `Show the stack line by line on the request. An owner’s rep who sees one lump number will ask for the backup anyway, and trust you less.` },
      { say: `Attach the backup: the sub’s quote, the labor hours, the material prices. A rep can check each line against the contract’s rates.` },
      {
        check: {
          ask: `A GC adds its 5% markup to the sub’s direct cost, before the sub’s own markup. What is wrong?`,
          replies: [
            `Nothing; the order does not matter`,
            `The GC’s markup belongs on the sub’s full price, after the sub’s markup`,
            `The GC may not mark up sub work at all`,
            `Bond must come first`,
          ],
          right: 1,
          why: `The GC marks up what it pays the sub: the sub’s price, markup included. Done the other way, the number comes out a little low. Always follow the order the contract sets.`,
        },
      },
      {
        say: `Now the other direction. When the owner deletes work, you owe a credit. The question is how much of the markup comes back with it.`,
        board: {
          title: 'Credits for deleted work',
          lines: [
            'Deleted scope = money back to the owner',
            'Often: direct cost saved, little or no markup',
            'Sometimes: cost plus overhead, profit kept',
            'Read the contract’s rule before you price it',
          ],
        },
      },
      { say: `Many contracts say a credit is the cost saved, with no markup returned, or only overhead. Read the clause. It changes the number.` },
      {
        solve: {
          title: 'The credit for deleted work',
          prompt: 'The owner deletes a fence. Its direct cost in the bid was $5,000. The contract says a credit is the direct cost saved plus 5% overhead, with no profit returned. What credit does the owner receive, in dollars?',
          answer: 5250,
          unit: 'dollars',
          accept: ['$5,250'],
          hints: [
            'Start with the $5,000 saved.',
            'Add 5% of it: 5,000 × 1.05.',
          ],
          solution: 'Credit = 5,000 × 1.05 = $5,250. The profit stays with the contractor, as the contract allows.',
          after: 'Credits follow their own rule. A contractor who returns full markup on every credit gives away profit.',
        },
      },
      {
        say: `Now the mistakes. These are the ones that sink a change order request, and every one of them is cheap to avoid.`,
        board: {
          title: 'Common mistakes',
          lines: [
            'No time asked for: days are lost for good',
            'Labor without burden: taxes, insurance missed',
            'Work started before written approval',
            'T&M tickets not signed the same day',
            'Markups that break the contract’s limits',
          ],
        },
      },
      { say: `The worst is asking for money but no time. If the change adds days and you do not ask, most contracts treat it as settled with zero days.` },
      { say: `If you cannot price the time yet, write “time to be determined” or reserve your rights in writing. Do not leave it blank.` },
      { say: `And never start changed work on a handshake. A signed change order, or at least a written directive from the owner, comes first.` },
      {
        check: {
          ask: `A change adds three days to the critical path. The sub’s request shows the price but says nothing about time. What is the risk?`,
          replies: [
            `None; time is added later automatically`,
            `The owner may treat the change as settled with no extra days`,
            `The architect must add time anyway`,
            `The price is void without time`,
          ],
          right: 1,
          why: `A signed change order usually settles both money and time. Ask for the days, or reserve the right to ask, in writing, before you sign.`,
        },
      },
      { say: `Time-and-materials work needs a ticket each day: crew names, hours, materials, signed by the owner’s or GC’s rep before the crew leaves.` },
      { say: `A ticket signed a week later is a ticket argued over. Same day, same rep, with the work described plainly. Keep a photo of each one.` },
      {
        lab: {
          title: 'Price moving a wall at the frame',
          at: 1,
          intro: `Come to the house frame. The owner wants this interior wall moved two feet. Renata will feed you the numbers.`,
          steps: [
            {
              do: 'Count the work',
              see: 'Pull and reset 12 studs and plates: 6 labor hours at $70 an hour with burden. New lumber and fasteners: $180.',
            },
            {
              do: 'Total the direct cost',
              ask: 'What is the direct cost?',
              replies: ['$420', '$600', '$780'],
              right: 1,
              why: `Labor is 6 × $70 = $420. Add $180 of material: $600.`,
            },
            {
              do: 'Add the 15% markup',
              ask: 'With 15% markup, what is the price?',
              replies: ['$615', '$690', '$750'],
              right: 1,
              why: `600 × 1.15 = $690.`,
            },
            {
              do: 'Check the schedule',
              ask: 'The framing is on the critical path and this adds one day. What goes on the request?',
              replies: ['$690 and one day', '$690 only', 'One day only'],
              right: 0,
              why: `Money and time together, in writing, before the work.`,
            },
          ],
          after: `Six hundred ninety dollars and a day. Small changes like this are where most profit leaks out, one unsigned ticket at a time.`,
        },
      },
      {
        explain: {
          ask: `Explain in your own words why a change order request should always state time as well as money.`,
          look: ['time', 'days', 'signed', 'settled', 'critical path'],
          model: `A signed change order usually settles the whole change. If it adds days on the critical path and I ask only for money, I may lose those days and face late charges. So I ask for both, or reserve my right to ask.`,
        },
      },
      { pause: `Questions on the stack or the credits? Write the order on a card: cost, sub markup, GC markup, bond. You will use it every week.` },
    ],
    recap: [
      'Markups stack: sub cost, plus sub markup, plus GC markup on the sub price, plus bond and insurance. The contract sets each percent.',
      'Credits follow their own rule, often cost saved with little or no markup returned.',
      'Always state time with money, or reserve your rights in writing.',
      'Sign T&M tickets daily, include labor burden, and do not start before written approval.',
    ],
    words: [
      { term: 'markup', means: 'a percentage added to cost for overhead and profit' },
      { term: 'credit', means: 'money returned to the owner for work deleted from the contract' },
      { term: 'T&M ticket', means: 'a daily record of crew hours and materials on time-and-materials work, signed by the owner’s rep' },
      { term: 'reservation of rights', means: 'a written statement that you keep the right to claim more later' },
      { term: 'change order request', means: 'the contractor’s priced proposal for a change, before it is approved' },
    ],
    homework: {
      deed: 'Price a stacked change on paper with every line shown',
      how: 'Invent a change on a home job: a homeowner adds a closet. Make up a sub’s labor hours, a burdened rate and materials. Stack sub markup 15%, GC markup 5% and bond 1%. Then price a deleted item as a credit at cost plus 5%. Write it on one page with time requested. Keep it.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'cm301-7',
    title: 'Delays by the numbers',
    minutes: 13,
    goals: [
      'Work out liquidated damages owed for a late finish',
      'Price extended field overhead for a compensable delay',
      'Recognize concurrent delay and why records decide it',
    ],
    steps: [
      {
        say: `Lesson 3 named the kinds of delay. Today you put dollars on them, the way an owner’s rep and a contractor each would.`,
        board: {
          title: 'Delays by the Numbers',
          lines: [
            'Liquidated damages: the owner’s side',
            'Extended general conditions: the builder’s side',
            'Concurrent delay',
            'The records that decide it',
          ],
        },
      },
      {
        say: `Liquidated damages, LDs, are a daily amount agreed in the contract for each day late. They stand in for the owner’s real losses.`,
        board: {
          title: 'Liquidated damages',
          lines: [
            'A fixed $ per day late: calendar or working, read it',
            'Must be a fair guess of real loss, not a penalty',
            'Excused days are subtracted first',
            'Often the owner’s only remedy for delay',
          ],
        },
      },
      { say: `Courts enforce LDs when the amount was a reasonable estimate when the contract was signed. A number meant only to punish may be struck down.` },
      { say: `Owners like LDs because real losses, like lost rent or a late school opening, are hard to prove. Both sides know the price of a late day up front.` },
      { say: `Before you count, find three things in the contract: the completion date, whether days are calendar or working days, and the daily rate.` },
      {
        solve: {
          title: 'What do the late days cost?',
          prompt: 'A job finishes 12 calendar days after the contract completion date. The owner granted 5 days of extension for owner changes. Liquidated damages are $1,500 per calendar day. How many dollars of LDs are owed?',
          answer: 10500,
          unit: 'dollars',
          accept: ['$10,500'],
          hints: [
            'Subtract the excused days first: 12 − 5.',
            '7 days × $1,500.',
          ],
          solution: 'Days late after the extension = 12 − 5 = 7. LDs = 7 × $1,500 = $10,500.',
          after: 'Ten thousand five hundred. Those 5 days of extension were worth $7,500 to the contractor, which is why you ask for time.',
        },
      },
      {
        check: {
          ask: `A contract sets LDs at $50,000 a day on a small house worth $300,000. Why might a court refuse to enforce it?`,
          replies: [
            `LDs are never allowed on houses`,
            `It looks like a penalty, far beyond any fair estimate of real loss`,
            `LDs must be paid weekly`,
            `The architect did not sign it`,
          ],
          right: 1,
          why: `LDs must be a reasonable estimate of loss made when the contract was signed. A rate far out of line with any real loss looks like a penalty, and courts generally refuse penalties.`,
        },
      },
      { say: `Now the builder’s side. When the owner causes a delay, the contractor stays on site longer. Its daily field overhead keeps running.` },
      {
        say: `Extended general conditions are the daily cost of keeping the job open: super, trailer, temp power, toilets, dumpster, insurance.`,
        board: {
          title: 'Extended general conditions',
          lines: [
            'Daily cost of being on site',
            'Superintendent, trailer, utilities, toilets',
            'Equipment on standby',
            'Proved from job cost records, not guessed',
          ],
        },
      },
      {
        solve: {
          title: 'Pricing a compensable delay',
          prompt: 'The owner’s late design change delays the critical path 8 working days. The contractor’s job cost records show field overhead of $1,350 per working day. The contract allows 10% markup on the delay cost. What should the contractor claim, in dollars?',
          answer: 11880,
          unit: 'dollars',
          accept: ['$11,880'],
          hints: [
            '8 days × $1,350 first.',
            '10,800 × 1.10.',
          ],
          solution: 'Field overhead = 8 × $1,350 = $10,800. Plus 10% markup = 10,800 × 1.10 = $11,880, along with 8 working days of time.',
          after: 'Eleven thousand eight hundred eighty, and the days. The records make the number believable.',
        },
      },
      {
        check: {
          ask: `A delay is caused by the owner, but it is not on the critical path, and the job still finishes on time. What is it usually worth?`,
          replies: [
            `Full extended overhead for every day`,
            `Little or nothing, since completion was not delayed`,
            `Liquidated damages paid to the contractor`,
            `Double time for the crew`,
          ],
          right: 1,
          why: `Time extensions and extended overhead follow the critical path. A delay that uses up float but does not push completion seldom earns days or overhead.`,
        },
      },
      {
        say: `Concurrent delay is when the owner and the contractor each delay the job over the same days. Often the result is time, but no money either way.`,
        board: {
          title: 'Concurrent delay',
          lines: [
            'Owner delay and contractor delay, same days',
            'Often: time extension, no money either way',
            'Contract wording and the state’s law decide',
            'Daily logs and schedule updates prove who did what',
          ],
        },
      },
      { say: `Disputes like this are won with records: daily logs, dated photos, schedule updates, meeting minutes and letters sent on time.` },
      { say: `On big claims, both sides hire a scheduling expert to run a delay analysis on the updates. They can only analyze what someone wrote down.` },
      {
        lab: {
          title: 'Plan against actual at the table',
          at: 0,
          intro: `Come to the demonstration table. Renata has two bar charts: the plan and what really happened. Let’s find the delay.`,
          steps: [
            {
              do: 'Lay the charts side by side',
              see: 'Framing finished 6 days late. The daily log says rain kept the crew off for 2 of those days and missing owner door hardware details stopped them for 4.',
            },
            {
              do: 'Sort the days',
              ask: 'The rain was far heavier than normal for the season, so it is excusable but not compensable. How many days are owner-caused?',
              replies: ['2', '4', '6'],
              right: 1,
              why: `The 4 days waiting on owner details are compensable. Abnormal rain earns time only. Ordinary rain for the season is usually the contractor’s risk.`,
            },
            {
              do: 'Count the time extension',
              ask: 'How many days of time extension should be asked for?',
              replies: ['4', '6', '2'],
              right: 1,
              why: `All 6 days are excusable, so all earn time. Only 4 also earn money.`,
            },
          ],
          record: `Write the one sentence you would put in a notice letter about the 4 owner-caused days.`,
          after: `Six days of time, four days of money. Without that daily log, it would be one person’s word against another’s.`,
        },
      },
      {
        note: {
          prompt: `Write the list of records you would keep every day on a job to protect a delay claim.`,
          example: `Daily log with weather and crew counts, dated photos, schedule updates, meeting minutes, every RFI and its answer date, and copies of every notice letter.`,
        },
      },
      { say: `Rule of thumb: the side with the better records usually wins the delay argument. Write it down today, while you still remember it.` },
      { say: `And send the notice on time. A perfect log does little for a claim the contract says was waived on day 22.` },
      { pause: `Questions on LDs or extended overhead? Ask now. These numbers show up in almost every dispute I ever sat through.` },
    ],
    recap: [
      'Liquidated damages = days late after excused days × the daily rate. They must be a fair estimate, not a penalty.',
      'A compensable delay earns time and extended general conditions, proved from job cost records.',
      'Only delays to the critical path usually earn time or money.',
      'Concurrent delay often means time but no money. Daily logs and photos decide who caused what.',
    ],
    words: [
      { term: 'liquidated damages', means: 'a daily amount set in the contract that the contractor owes for each day late' },
      { term: 'extended general conditions', means: 'the daily site overhead that keeps running when a job is delayed' },
      { term: 'concurrent delay', means: 'owner and contractor delays happening over the same period' },
      { term: 'time extension', means: 'added days to the contract completion date, granted by change order' },
      { term: 'daily log', means: 'the superintendent’s daily record of weather, crews, work and problems on site' },
    ],
    homework: {
      deed: 'Keep a daily log for three days and price one delay',
      how: 'For three days keep a job-style daily log of your own life or project: date, weather, what you planned, what got done, and what held you up and who caused it. Then invent a contract with $800 a day LDs, a 10-day late finish and 3 excused days, and work out the LDs on the same page.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'cm301-8',
    title: 'Pay applications checked line by line',
    minutes: 13,
    goals: [
      'Spot a front-loaded schedule of values',
      'Include stored materials and reduced retainage in a payment',
      'Check a pay application the way an owner’s rep does',
    ],
    steps: [
      {
        say: `In lesson 4 you filled in a pay application. Today you check one, the way an owner’s rep or a lender’s inspector does before money moves.`,
        board: {
          title: 'Pay Applications, Line by Line',
          lines: [
            'The schedule of values, and front-loading',
            'Stored materials',
            'Retainage reduced at half done',
            'The rep’s checklist',
          ],
        },
      },
      { say: `The schedule of values splits the contract sum into lines. The AIA forms are G702, the summary, and G703, the line-by-line sheet.` },
      { say: `The schedule of values is agreed at the start, before the first bill. That is the moment to check it. Later, every bill builds on it.` },
      {
        say: `Front-loading means putting too much value on early work, so the contractor is paid ahead of the real progress. It shifts risk to the owner.`,
        board: {
          title: 'Front-loading',
          lines: [
            'Early lines priced high, late lines low',
            'Example: mobilization at 15% of the job',
            'Contractor paid ahead of real progress',
            'If the contractor fails, the owner overpaid',
            'Compare each line to the bid estimate',
          ],
        },
      },
      {
        check: {
          ask: `On a $1,000,000 job, the schedule of values shows mobilization at $150,000 and final cleanup at $2,000. What does this suggest?`,
          replies: [
            `Front-loading: early work priced too high`,
            `A fair split; mobilization is costly`,
            `An error in retainage`,
            `A unit-price contract`,
          ],
          right: 0,
          why: `Mobilization is usually a few percent of the job. Fifteen percent up front looks like a way to be paid early. The rep should ask for the estimate behind it.`,
        },
      },
      { say: `A fair line follows the estimate: the cost of that work plus its share of overhead and profit. Ask for the estimate if a line looks odd.` },
      { say: `Stored materials are bought and delivered but not yet built in. Many contracts pay for them, with conditions.` },
      {
        say: `Before paying for stored materials, a rep wants proof they exist, are paid for or invoiced, insured, and protected.`,
        board: {
          title: 'Stored materials: pay only if',
          lines: [
            'The contract allows payment for them',
            'Invoice or bill of sale attached',
            'Stored safely on site, or in a bonded warehouse',
            'Insured, and marked for this job',
          ],
        },
      },
      {
        lab: {
          title: 'Inspect stored materials at the bench',
          at: 2,
          intro: `Come to the materials bench. The pay app claims $18,000 of stored windows and rebar. Let’s see if we pay it.`,
          steps: [
            {
              do: 'Count the window crates',
              see: 'Six window crates, tagged with this job’s name, on dunnage under a tarp. An invoice for $12,000 is attached.',
            },
            {
              do: 'Look for the rebar',
              see: 'The pay app lists $6,000 of rebar stored on site. The bench holds only a short bundle of #4 bars. No invoice is attached.',
            },
            {
              do: 'Decide what to pay',
              ask: 'How much of the $18,000 stored materials should the rep approve this month?',
              replies: ['$18,000', '$12,000', '$6,000'],
              right: 1,
              why: `The windows are here, tagged, protected and invoiced. The rebar is missing and has no invoice, so it waits until it is proven.`,
            },
            {
              do: 'Note the protection',
              ask: 'The tarp on the windows is torn at one end. What do you do?',
              replies: ['Pay, and ask that it be fixed and photographed', 'Refuse all payment forever', 'Ignore it'],
              right: 0,
              why: `Note it on the inspection and ask for repair. Rain-damaged windows are the contractor’s problem, but catching it early protects everyone.`,
            },
          ],
          after: `Twelve thousand approved, six thousand held. That is not distrust. It is paying for what you can see.`,
        },
      },
      { say: `Some contracts cut retainage once the job is half done and going well, say from 10% to 5% on later work. Read your clause exactly.` },
      { say: `Many states also cap retainage on public jobs, often at 5%, and set deadlines to release it. Check your state’s prompt payment law.` },
      {
        solve: {
          title: 'A payment with stored materials',
          prompt: 'Work completed to date is $500,000 and approved stored materials are $20,000. Retainage is 5% of both. Previous payments total $400,000. What is the payment due this month, in dollars?',
          answer: 94000,
          unit: 'dollars',
          accept: ['$94,000'],
          hints: [
            'Total earned = 500,000 + 20,000. Then take 5% retainage off it.',
            '520,000 × 0.95 = 494,000. Subtract what was already paid.',
          ],
          solution: 'Completed and stored = $520,000. Retainage 5% = $26,000. Earned less retainage = $494,000. Less previous payments $400,000 = $94,000 due.',
          after: 'Ninety-four thousand. Same steps as lesson 4, with the stored line added in.',
        },
      },
      {
        say: `Here is the rep’s checklist. Run it every month, the same way, and keep it with the approved pay app.`,
        board: {
          title: 'The rep’s checklist',
          lines: [
            'Percent complete matches the site walk',
            'Math: totals, retainage, previous payments',
            'Only approved change orders included',
            'Lien waivers in for last month’s payment',
            'Stored materials proven and protected',
          ],
        },
      },
      { say: `Watch that last month’s waivers are in. A conditional waiver for this payment, unconditional ones for the money already received.` },
      { say: `Walk the site before you sign. If the pay app says drywall is 80% hung and you see bare studs on two floors, the number comes down.` },
      {
        check: {
          ask: `A pay app includes $30,000 for a change the owner has discussed but not signed. What should the rep do?`,
          replies: [
            `Approve it, since it will be signed soon`,
            `Remove that line until the change order is signed`,
            `Pay double to make up later`,
            `Reject the whole pay app`,
          ],
          right: 1,
          why: `Only approved changes are billed. The rep takes that line out and pays the rest, so the contractor is not starved while the change is settled.`,
        },
      },
      {
        explain: {
          ask: `Explain why an owner should worry about a front-loaded schedule of values.`,
          look: ['paid ahead', 'progress', 'risk', 'fails', 'overpaid'],
          model: `If early lines are priced too high, the contractor is paid ahead of real progress. If it then walks away or goes broke, the owner has paid more than the work is worth and must pay again to finish.`,
        },
      },
      { pause: `Questions on checking a pay app? Treat the monthly pay app as an audit, every time, and it will not surprise you.` },
    ],
    recap: [
      'The schedule of values splits the contract sum. Front-loading pays ahead of progress and shifts risk to the owner.',
      'Pay for stored materials only when they are allowed, invoiced, stored safely, insured and tagged for the job.',
      'Payment due = (work done + stored) − retainage − previous payments.',
      'Check percent complete, math, approved changes only, and lien waivers every month.',
    ],
    words: [
      { term: 'schedule of values', means: 'the contract sum split into lines, used to bill progress' },
      { term: 'front-loading', means: 'pricing early work too high so payment runs ahead of progress' },
      { term: 'stored materials', means: 'materials delivered and paid for but not yet built in' },
      { term: 'G702 and G703', means: 'the AIA’s pay application summary and its line-by-line continuation sheet' },
      { term: 'retainage reduction', means: 'a cut in the percent held back once the job reaches a set point' },
    ],
    homework: {
      deed: 'Check an invented pay app with the rep’s five-point checklist',
      how: 'Make up a pay app for a $300,000 job with six lines, one front-loaded line, $10,000 of stored materials and one unsigned change. Swap roles: as the owner’s rep, run the five-point checklist, mark what you would cut and why, and work out the corrected payment due. One page.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'cm301-9',
    title: 'On the job: a subcontract lands on your desk',
    minutes: 14,
    goals: [
      'Review a general contractor’s subcontract the way a sub’s project manager does',
      'Log issues in a clause review sheet and rank them',
      'Write a clear, polite email asking for changes before signing',
    ],
    steps: [
      {
        say: `Unit 3 is the job itself. Today you are the project manager for a drywall sub. A GC has sent its subcontract for a new middle school. Sign by Friday.`,
        board: {
          title: 'A Subcontract Lands on Your Desk',
          lines: [
            'The case: drywall, a $480,000 school job',
            'The tools: the form, a review sheet, the insurance',
            'Rank the issues',
            'The email that asks for changes',
          ],
        },
      },
      { say: `First, know what form it is. Many GCs use a standard one, like AIA A401 or ConsensusDocs 750. Others write their own, which needs closer reading.` },
      { say: `A standard form has been argued over by both sides for years, so it starts closer to fair. A GC’s own form is written for the GC.` },
      {
        say: `Do the review in a spreadsheet, a clause review sheet. One row per clause: where it is, what it says, the risk, and what you will ask.`,
        board: {
          title: 'Clause review sheet',
          lines: [
            'Article · what it says, in plain words',
            'Risk: high, medium or low',
            'Ask: accept, clarify, or change',
            'Who decides: you, the owner of your company, a lawyer',
          ],
        },
      },
      { say: `Read with the bid open beside you. The scope in the subcontract must match what you priced: same drawings, same addenda, same exclusions.` },
      { say: `Scope gaps cost more than any clause. If you bid without the ceiling soffits and the subcontract says “all drywall,” you just bought them.` },
      {
        check: {
          ask: `Your bid excluded fire-rated shaft walls. The subcontract scope says “all gypsum board work per the drawings.” What do you do?`,
          replies: [
            `Sign; it will be fine`,
            `Ask that the scope list your exclusions, or attach your bid`,
            `Refuse the job outright`,
            `Add the shaft walls and keep quiet`,
          ],
          right: 1,
          why: `“Per the drawings” includes everything drawn. Ask that your bid’s exclusions be written into the scope or your proposal be attached as an exhibit.`,
        },
      },
      {
        say: `This subcontract has five issues. Rank them by money and by how likely they are to bite. Not every issue is worth a fight.`,
        board: {
          title: 'The five issues found',
          lines: [
            'Scope says “all drywall”: exclusions missing',
            'Pay-if-paid, in a state that allows it',
            'Indemnity covers the GC’s own negligence',
            'Claims notice: 3 days',
            'Retainage 10%, released at project end',
          ],
        },
      },
      { say: `Scope comes first: it is certain money. Then payment and indemnity. Notice days are easy to fix, and GCs often agree.` },
      { say: `Retainage is worth asking about too. Many GCs will cut it partway through, or release it once your own work is accepted, if you ask.` },
      {
        solve: {
          title: 'What a retainage cut is worth',
          prompt: 'Your $480,000 subcontract holds 10% of every payment until the whole school is finished. You ask for 10% on the first half of your work and only 5% on the second half. Under your version, how many dollars are held once all your work is billed?',
          answer: 36000,
          unit: 'dollars',
          accept: ['$36,000'],
          hints: [
            'First half: $240,000 at 10%. Second half: $240,000 at 5%.',
            '24,000 + 12,000.',
          ],
          solution: 'First half: 10% × $240,000 = $24,000. Second half: 5% × $240,000 = $12,000. Total held = $36,000, against $48,000 at a flat 10%. Your version keeps $12,000 more of your own cash moving.',
          after: 'Thirty-six thousand, not forty-eight. Twelve thousand dollars back in your pocket months sooner.',
        },
      },
      {
        say: `Then the email. One page, numbered issues, each with the clause, the problem, and the exact change you ask for. Polite and specific.`,
        board: {
          title: 'The email',
          lines: [
            'Thank them, and say you want to sign',
            'Number each issue: clause, concern, proposed fix',
            'Attach your bid as the scope exhibit',
            'Ask for a call to settle the rest',
          ],
        },
      },
      { say: `Send your insurance agent the insurance and indemnity articles. Your agent confirms your policy matches what the GC demands.` },
      { say: `Your company’s owner signs off on the big risks. If the money is large or a clause is unclear, a construction lawyer reads it too.` },
      {
        code: {
          title: 'Email the GC before you sign',
          kind: 'write',
          prompt: 'Write the email to the GC’s project manager, Dana Ruiz, about the school subcontract. Raise at least three numbered issues from the board, each with a proposed change, and ask for a call.',
          starter: 'Hi Dana,\n\n',
          tests: [
            { name: 'Between 90 and 250 words', words: [90, 250] },
            { name: 'Greets Dana', uses: '\\bDana\\b' },
            { name: 'Raises the scope', uses: 'scope|exclusion', flags: 'i' },
            { name: 'Raises payment or retainage', uses: 'pay|retainage', flags: 'i' },
            { name: 'Raises indemnity or notice', uses: 'indemn|notice', flags: 'i' },
            { name: 'Numbers the issues', count: '^\\s*\\d[.)]', min: 3, flags: 'm' },
            { name: 'Asks for a call or meeting', uses: '\\bcall\\b|meet', flags: 'i' },
          ],
          hints: [
            'Open with thanks and that you want to sign. Then number the issues 1., 2., 3.',
            'Each issue: the article, the concern in one line, the change you ask for. Close by asking for a short call this week.',
          ],
          solution: 'Hi Dana,\n\nThank you for sending the subcontract for the middle school. We are glad to be on the team and want to sign by Friday. A few items first:\n\n1. Scope (Article 2): it says all gypsum board work. Please attach our bid of May 3 as the scope exhibit so our exclusions, including the shaft walls, are part of the agreement.\n2. Payment (Article 5): we ask that pay-if-paid be changed to pay-when-paid, with payment within 10 days of your receipt.\n3. Indemnity (Article 9): please limit it to claims caused by our own work or negligence.\n4. Notice (Article 12): 3 days is very short. Could we agree on 7 days?\n\nCould we have a short call on Wednesday to settle these?\n\nThanks,\nSam',
          review: 'Polite and specific: each issue names the article, the concern and the exact change asked for. Look for the scope exhibit, a fair payment clause, and a request for a call.',
          after: 'That is the email I wish every sub sent. Clear asks get clear answers.',
        },
      },
      {
        check: {
          ask: `The GC agrees to everything but the pay-if-paid clause. What is a reasonable next step?`,
          replies: [
            `Walk away from the job at once`,
            `Weigh the owner’s credit, ask about a payment bond, and decide or price the risk`,
            `Sign and ignore the clause`,
            `Cross the clause out yourself without telling anyone`,
          ],
          right: 1,
          why: `Check who the owner is and whether a payment bond protects you. A public school with a bond is a different risk from a shaky private owner. Then decide, or price it.`,
        },
      },
      {
        note: {
          prompt: `Write the five column headings of your own clause review sheet, and one row filled in from today’s case.`,
          example: `Article | Says | Risk | Ask | Decided by. Art. 9 | I cover the GC’s own negligence | High | Limit to my work | Owner and lawyer.`,
        },
      },
      { say: `Never mark up a contract by hand and sign it without the other side initialing the changes. Agree in writing, then sign the clean copy.` },
      { pause: `Questions about the review or the email? This is a real week in a sub’s office, and you just did it in fifteen minutes.` },
    ],
    recap: [
      'Know the form: AIA A401 and ConsensusDocs 750 start near fair; a GC’s own form needs closer reading.',
      'Check the scope against your bid first. Attach the bid as an exhibit so exclusions hold.',
      'Log every clause in a review sheet and rank issues by money and likelihood.',
      'Ask for changes in one polite email with numbered issues, then sign a clean, agreed copy.',
    ],
    words: [
      { term: 'AIA A401', means: 'the American Institute of Architects’ standard form between a contractor and a subcontractor' },
      { term: 'ConsensusDocs', means: 'standard construction contracts written by a coalition of industry groups' },
      { term: 'clause review sheet', means: 'a spreadsheet listing each contract clause, its risk and what to ask' },
      { term: 'exhibit', means: 'a document attached to a contract and made part of it, such as the bid' },
      { term: 'exclusion', means: 'work a bid says plainly it does not include' },
    ],
    homework: {
      deed: 'Build a clause review sheet for a sample subcontract',
      how: 'Open a spreadsheet with five columns: Article, Says, Risk, Ask, Decided by. Using a free sample subcontract (search "sample construction subcontract"), fill in at least eight rows. Then write a short email draft to an imagined GC asking for your top three changes. Save both.',
      link: 'https://www.consensusdocs.org/',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'cm301-10',
    title: 'On the job: from RFI to signed change order',
    minutes: 14,
    goals: [
      'Follow a change from the field question to the signed change order',
      'Keep a change log and work out the contract sum to date',
      'Handle a change honestly when the price is not agreed',
    ],
    steps: [
      {
        say: `New case. You are the GC’s project engineer on a clinic. The framer finds the window opening on the drawings will not fit the window that was bought.`,
        board: {
          title: 'From RFI to Signed Change Order',
          lines: [
            'The case: a window that will not fit',
            'RFI, proposal request, change order request',
            'The change order, or a change directive',
            'The change log',
          ],
        },
      },
      { say: `It starts with an RFI, a request for information, to the architect. A clear RFI has the question, a sketch or photo, and a suggested answer.` },
      {
        say: `Here is the usual path. Not every change takes every step, but every one ends with something in writing and signed.`,
        board: {
          title: 'The paper path',
          lines: [
            '1. RFI from the field: a question',
            '2. Architect answers; if it changes scope, a proposal request',
            '3. Contractor prices it: change order request',
            '4. Owner, architect and contractor sign the change order',
          ],
        },
      },
      { say: `The AIA forms have names: G709 for a proposal request, G701 for the change order, G714 for a construction change directive.` },
      { say: `Most firms track this in software, like Procore or Autodesk Construction Cloud. A spreadsheet works too. What matters is that nothing gets lost.` },
      {
        lab: {
          title: 'Write the RFI at the frame',
          at: 1,
          intro: `Come to the house frame. Amos framed this opening to the drawings. The window on the bench is bigger. Let’s write it up.`,
          steps: [
            {
              do: 'Measure the rough opening',
              see: 'The framed rough opening is 36 by 48 inches, as drawn. The window’s own label asks for a 36½ by 60 inch rough opening.',
            },
            {
              do: 'Find the cause',
              see: 'The window schedule on the drawings lists a 3-0 by 5-0 unit. The exterior elevation shows it 4 feet tall. The drawings disagree with each other.',
            },
            {
              do: 'Choose the RFI question',
              ask: 'Which RFI is clearest?',
              replies: ['Window wrong. Fix it.', 'Schedule says 3-0 x 5-0; elevation says 4 ft tall. Which governs? We suggest the schedule.', 'Please advise on windows.'],
              right: 1,
              why: `It names the conflict, where it is, and a suggested answer. The architect can answer in one line.`,
            },
            {
              do: 'Decide what to do meanwhile',
              ask: 'Until the answer comes, should Amos re-frame the opening?',
              replies: ['Yes, to save time', 'No: wait for the answer in writing, and note any delay'],
              right: 1,
              why: `Rework done on a guess may not be paid. Note the wait in the daily log in case it delays the work.`,
            },
          ],
          after: `A good RFI is a question the architect can answer in a sentence. And now it has a date on it, which matters if the answer is slow.`,
        },
      },
      { say: `The architect answers: use the schedule, 5 feet tall. That makes the header and the sill change, so it is extra work. Now it is a change.` },
      { say: `If owner and contractor agree on price and time, all three sign a change order. It changes the contract sum, the time, or both.` },
      { say: `If they do not agree, and the work cannot wait, the owner can issue a construction change directive instead.` },
      {
        say: `A change directive orders the work now and settles the price later. The contractor proceeds, keeps careful cost records, and is paid fairly.`,
        board: {
          title: 'Construction change directive',
          lines: [
            'Used when price or time is not agreed',
            'Owner and architect sign; work goes ahead',
            'Contractor tracks cost: T&M tickets, invoices',
            'Price settled later, often cost plus markup',
          ],
        },
      },
      {
        check: {
          ask: `The owner wants a change done now, but you and the owner disagree on its price. Which document lets the work go ahead?`,
          replies: [
            `A construction change directive`,
            `A lien waiver`,
            `A bid bond`,
            `A certificate of substantial completion`,
          ],
          right: 0,
          why: `A change directive orders the work before the price is agreed. Keep records of every hour and invoice so the price can be settled fairly.`,
        },
      },
      {
        say: `The change log is the list of every change: number, what, status, price asked, price approved, days. Update it weekly and send it to the owner.`,
        board: {
          title: 'The change log',
          lines: [
            'No. · description · status',
            'Status: pending, approved, rejected, directive',
            'Asked · approved · days',
            'Contract sum to date = original + approved only',
          ],
        },
      },
      {
        solve: {
          title: 'The contract sum to date',
          prompt: 'The clinic’s original contract sum is $2,400,000. The change log shows approved change orders of +$36,500 and +$12,200, an approved credit of −$4,800, and a pending request of +$9,000. What is the contract sum to date, in dollars?',
          answer: 2443900,
          unit: 'dollars',
          accept: ['$2,443,900'],
          hints: [
            'Only approved changes count. Leave the pending one out.',
            '2,400,000 + 36,500 + 12,200 − 4,800.',
          ],
          solution: '2,400,000 + 36,500 + 12,200 − 4,800 = $2,443,900. The $9,000 pending request is not in the contract sum until it is signed.',
          after: 'Two million four hundred forty-three thousand nine hundred. Pending is a hope, not a number.',
        },
      },
      { say: `The answer comes back from the architect in writing. Log the date the RFI went out and the date it came back. Slow answers can be delays.` },
      { say: `Ethics, briefly. Price changes honestly, show your backup, and never split one change into small ones to slip under someone’s approval limit.` },
      {
        check: {
          ask: `An owner’s rep may approve changes up to $10,000 alone. A $16,000 change comes up. A coworker says bill it as two $8,000 changes. What is right?`,
          replies: [
            `Split it; it is faster`,
            `Send it as one change to the person with authority to approve it`,
            `Do the work and bill it later as cleanup`,
          ],
          right: 1,
          why: `Splitting a change to dodge approval limits deceives the owner and can cost you the client, your job, and in some cases bring legal trouble. Send it whole.`,
        },
      },
      {
        explain: {
          ask: `Explain the difference between a change order and a construction change directive, and when you would use each.`,
          look: ['agreed', 'price', 'signed', 'directive', 'records'],
          model: `A change order is signed when owner and contractor agree on price and time. A change directive orders the work when they do not agree yet; the contractor keeps cost records and the price is settled later.`,
        },
      },
      { say: `Send the owner the change log each week. Owners hate surprises more than they hate costs. A log that matches their own list builds trust.` },
      { pause: `Questions on the paper path? RFI, proposal, request, change order. Learn the order and you can run any project’s changes.` },
    ],
    recap: [
      'A change starts with an RFI, may become a proposal request and a change order request, and ends with a signed change order.',
      'When price or time is not agreed, a construction change directive orders the work and the price is settled later.',
      'The change log tracks every change. Contract sum to date counts approved changes only.',
      'Price honestly with backup, and never split a change to dodge an approval limit.',
    ],
    words: [
      { term: 'RFI', means: 'a request for information: a written question to the designer' },
      { term: 'proposal request', means: 'the architect’s request for a price on a possible change (AIA G709)' },
      { term: 'construction change directive', means: 'a signed order to do changed work before its price is agreed (AIA G714)' },
      { term: 'change log', means: 'the running list of every change, its status, price and days' },
      { term: 'contract sum to date', means: 'the original contract sum plus all approved changes' },
    ],
    homework: {
      deed: 'Build a change log spreadsheet with five sample changes',
      how: 'Make a spreadsheet with columns: No., Description, Status, Asked, Approved, Days. Enter five invented changes on a $500,000 job, at least one pending and one credit. Add a cell that totals the contract sum to date from approved changes only. Then write one clear RFI for a drawing conflict you invent.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'cm301-11',
    title: 'On the job: the notice letter that saves a claim',
    minutes: 14,
    goals: [
      'Recognize a differing site condition and what to do in the first hour',
      'Price standby time while the work waits',
      'Write a notice letter that meets the contract',
    ],
    steps: [
      {
        say: `New case. Your excavator, digging a footing for a store, hits an old concrete foundation nobody showed on the drawings. It is 9 a.m. What now?`,
        board: {
          title: 'The Notice Letter That Saves a Claim',
          lines: [
            'The case: an old foundation under the footing',
            'The first hour',
            'Standby cost',
            'The notice letter',
          ],
        },
      },
      {
        say: `First hour: stop that work, keep the crew safe, take dated photos and measurements, and call your PM. Do not dig it out yet.`,
        board: {
          title: 'The first hour',
          lines: [
            'Stop work in that area; keep people clear',
            'Photos, video and measurements, dated',
            'Call your PM and the owner’s rep by phone',
            'Do not disturb it before the owner can see it',
          ],
        },
      },
      { say: `Why not dig it out? Most general conditions say to notify before the condition is disturbed. Destroy the evidence and you may lose the claim.` },
      { say: `If it might be hazardous, like a buried tank, a strange smell, stained soil or pipe wrap that may be asbestos, stop. Do not touch it.` },
      { say: `Hazards like those are for trained, licensed people. Keep everyone back, tell your safety lead and the owner, and wait for them.` },
      {
        say: `This is a differing site condition, also called a concealed condition. There are two kinds, and contracts usually cover both.`,
        board: {
          title: 'Differing site conditions',
          lines: [
            'Type 1: differs from what the contract documents show',
            'Type 2: unusual, unlike what is normally found there',
            'Notice: promptly, before it is disturbed',
            'AIA A201: no later than 14 days after first seen',
          ],
        },
      },
      {
        check: {
          ask: `The crew hits an old foundation the drawings do not show. The foreman wants to break it out right away to stay on schedule. What first?`,
          replies: [
            `Break it out, then tell the owner`,
            `Photograph it, keep it undisturbed, and notify the owner and architect`,
            `Bury it again and move the footing`,
            `Wait two weeks, then decide`,
          ],
          right: 1,
          why: `The owner has the right to see the condition before it is disturbed. Record it and notify at once; the owner and architect then decide how to proceed.`,
        },
      },
      { say: `While you wait, the excavator and crew stand by. That standby time is part of the cost, so log it hour by hour.` },
      {
        solve: {
          title: 'The cost of standing by',
          prompt: 'The excavator stands idle 2 days at an agreed standby rate of $600 a day. On the first day only, a crew of 3 waits 8 hours at $65 an hour each, with burden, before being sent to other work. What is the total standby cost, in dollars?',
          answer: 2760,
          unit: 'dollars',
          accept: ['$2,760'],
          hints: [
            'Excavator: 2 × $600. Crew: 3 × 8 × $65.',
            '1,200 + 1,560.',
          ],
          solution: 'Excavator: 2 × $600 = $1,200. Crew: 3 workers × 8 hours × $65 = $1,560. Total = $2,760, before any markup the contract allows.',
          after: 'Two thousand seven hundred sixty. Note you sent the crew to other work after a day. Owners expect you to keep losses small.',
        },
      },
      { say: `That is the duty to mitigate: keep your losses down where you reasonably can. Moving the crew to other work helps you, and helps the claim.` },
      { say: `Your daily log that day should show the find, the time, who was told, and where each worker and machine went. It is the claim’s backbone.` },
      { say: `Then the owner and architect inspect. If they agree the condition differs, the contract sum and time are adjusted by change order.` },
      {
        say: `Now the letter. Send it the same day by email, and by the method the contract names. It states facts, not anger.`,
        board: {
          title: 'The notice letter',
          lines: [
            'The contract clause you give notice under',
            'What was found, where, when: attach photos',
            'Work stopped in that area; crew reassigned',
            'You expect added cost and time: amounts to follow',
            'Ask for direction by a date',
          ],
        },
      },
      { say: `You do not need the final price in the notice. You need the facts and a clear statement that you expect added cost and time.` },
      { say: `Keep the tone flat and factual. The letter may be read by an arbitrator one day. Write it so a stranger understands exactly what happened.` },
      {
        code: {
          title: 'Write the notice letter',
          kind: 'write',
          prompt: 'Write the notice letter to the owner’s representative, Alex Chen, about the buried foundation found today at footing F-4. Cite the concealed conditions clause, state the facts, say you expect added cost and time, and ask for direction.',
          starter: 'Dear Alex Chen,\n\nRe: Notice of concealed condition\n\n',
          tests: [
            { name: 'Between 80 and 220 words', words: [80, 220] },
            { name: 'Says this is notice', uses: '\\bnotice\\b', flags: 'i' },
            { name: 'Names the clause or article', uses: 'clause|article|section|§', flags: 'i' },
            { name: 'Says where it was found', uses: 'F-4' },
            { name: 'Mentions photos', uses: 'photo', flags: 'i' },
            { name: 'Expects added cost and time', uses: '(cost[\\s\\S]*time|time[\\s\\S]*cost)', flags: 'i' },
            { name: 'Asks for direction', uses: 'direction|instruct', flags: 'i' },
            { name: 'Stays calm: no shouting', lacks: '!' },
          ],
          hints: [
            'Open with the clause, then the facts: what, where, when. Attach photos.',
            'Then: work stopped there, crew moved; you expect added cost and time, details to follow; please give direction by a date.',
          ],
          solution: 'Dear Alex Chen,\n\nRe: Notice of concealed condition\n\nUnder Article 3.7.4 of the General Conditions, this is written notice of a concealed condition. At 9 a.m. today, while excavating footing F-4, our crew struck an old concrete foundation not shown on the drawings. It measures about 12 feet long and 2 feet thick. Dated photos and a sketch are attached.\n\nWe have stopped work at F-4 and left the foundation undisturbed so you and the architect may inspect it. Our crew has been moved to other work to limit delay.\n\nWe expect this condition to add cost and time to the work. We will send a priced request once the remedy is known. Please give us direction by Thursday.\n\nSincerely,\nJordan Lee, Project Manager',
          review: 'A notice is facts, the clause, and a clear reservation of cost and time, sent the same day, with a request for direction. Calm and specific beats long and angry.',
          after: 'Short, factual and on time. That letter is worth more than any argument you could make a month later.',
        },
      },
      {
        check: {
          ask: `The contract wants written notice of claims within 21 days. You phoned the owner that day, but wrote nothing until day 30. What is the risk?`,
          replies: [
            `None, since the phone call counts`,
            `The claim may be waived for missing written notice`,
            `The owner must pay double`,
            `The architect must write it for you`,
          ],
          right: 1,
          why: `Courts often enforce written-notice deadlines strictly, though some states forgive late notice when the owner knew and was not harmed. Do not bet on it: write it the same day.`,
        },
      },
      {
        note: {
          prompt: `Write the five-step first hour you would follow if your crew hit something unexpected underground.`,
          example: `Stop work there and keep people back. Photos and measurements, dated. Call my PM and the owner’s rep. Leave it undisturbed. Send the written notice today.`,
        },
      },
      { pause: `Questions on notice? Of everything in this class, this is the habit that saves the most money. Write it down, the same day, every time.` },
    ],
    recap: [
      'At a differing site condition: stop, keep people safe, photograph, notify, and leave it undisturbed.',
      'Anything that may be hazardous, like a tank or possible asbestos, calls for trained people. Do not touch it.',
      'Log standby cost and keep losses small by moving crews to other work.',
      'Send written notice the same day: the clause, the facts, photos, cost and time reserved, and a request for direction.',
    ],
    words: [
      { term: 'differing site condition', means: 'a hidden physical condition unlike what the contract showed or what is normal there' },
      { term: 'standby time', means: 'paid time when crews or equipment wait on site and cannot work' },
      { term: 'duty to mitigate', means: 'the duty to keep your own losses reasonably small' },
      { term: 'written notice', means: 'notice sent in writing by the method and within the time the contract sets' },
      { term: 'waiver', means: 'giving up a right, sometimes by missing a deadline' },
    ],
    homework: {
      deed: 'Write a notice letter template you can reuse',
      how: 'Write a one-page notice letter template with blanks for the clause, what was found, where, when, the photos, cost and time reserved, and the direction asked for. Then fill it in once for an invented event, like water found in a basement dig. Save both as files.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'cm301-12',
    title: 'On the job: when the money stops',
    minutes: 14,
    goals: [
      'Take the steps a supplier or sub takes when payment stops',
      'Choose a lien on private work or a bond claim on public work',
      'Name the dispute ladder from talking to arbitration or court',
    ],
    steps: [
      {
        say: `Last case. You run accounts for a lumber supplier. A framing sub on a public school owes you $42,000 and has stopped answering calls.`,
        board: {
          title: 'When the Money Stops',
          lines: [
            'The case: an unpaid supplier on a public school',
            'Step one: the paper and the calendar',
            'Liens on private work, bonds on public work',
            'The dispute ladder',
          ],
        },
      },
      { say: `Step one is the paper. Find your credit agreement, the delivery tickets, the invoices, and the date you last delivered material to that job.` },
      { say: `The last date you furnished material starts most deadlines. Write it down. Then calendar every deadline that runs from it.` },
      {
        say: `On private work, an unpaid supplier usually has lien rights, after any preliminary notice the state requires. On public work, a lien is not allowed.`,
        board: {
          title: 'Private or public?',
          lines: [
            'Private job: mechanics lien on the property',
            'Public job: no lien on public land',
            'Public job: a claim on the payment bond instead',
            'Federal jobs: the Miller Act. States: “Little Miller Acts”',
          ],
        },
      },
      {
        say: `On federal jobs over $150,000, the Miller Act requires a payment bond. A second-tier claimant, like you, gives notice to the GC within 90 days.`,
        board: {
          title: 'Miller Act, in brief',
          lines: [
            'Payment bond required on federal jobs over $150,000',
            'Second tier: written notice to the prime within 90 days',
            '90 days from the last labor or material furnished',
            'Suit within one year of that last day',
            'State public jobs: check your state’s own act',
          ],
        },
      },
      { say: `This school is a state job, so your state’s Little Miller Act applies. Its notice deadlines may differ. Look them up the day the money stops.` },
      {
        solve: {
          title: 'How many days are left?',
          prompt: 'On a federal job, your last delivery was 61 days ago. As a supplier to a subcontractor, you must give written notice to the prime contractor within 90 days of that last delivery. How many days are left to send it?',
          answer: 29,
          unit: 'days',
          hints: [
            'Days left = the limit minus the days gone.',
            '90 − 61.',
          ],
          solution: '90 − 61 = 29 days left. Send it well before then, by a method that proves delivery, as the Act requires.',
          after: 'Twenty-nine days. Send it this week, not on day 89.',
        },
      },
      {
        check: {
          ask: `A supplier is unpaid on a city fire station. Why can it not file a mechanics lien there?`,
          replies: [
            `Liens are only for subcontractors`,
            `Public property generally cannot be liened; the payment bond protects you instead`,
            `The city already paid the GC`,
            `Liens need the architect’s signature`,
          ],
          right: 1,
          why: `Public property generally cannot be liened, which is why public jobs require payment bonds. Your claim goes to the surety under the bond’s notice rules.`,
        },
      },
      {
        say: `Before any of that, talk. Most unpaid bills are settled by a call and a firm, polite letter. Here is the ladder, from cheapest to dearest.`,
        board: {
          title: 'The dispute ladder',
          lines: [
            '1. Talk: call, then a written demand',
            '2. Mediation: a neutral helps you settle',
            '3. Arbitration or court, as the contract says',
            'Keep notice and bond deadlines running meanwhile',
          ],
        },
      },
      { say: `Mediation is a neutral person helping both sides agree. Nothing is forced. AIA’s A201 requires mediation before arbitration or a lawsuit.` },
      { say: `Arbitration is a private trial before an arbitrator, usually final and hard to appeal. The contract says whether disputes go there or to court.` },
      { say: `Talking does not stop the clock. Send the bond notice on time even while you negotiate. A deal that falls apart on day 95 leaves you nothing.` },
      {
        check: {
          ask: `You and the sub are negotiating in good faith, and the 90-day bond notice deadline is in a week. What do you do?`,
          replies: [
            `Wait; sending notice would insult them`,
            `Send the notice on time and keep negotiating`,
            `Sue right away`,
            `File a lien on the public school`,
          ],
          right: 1,
          why: `Notice protects your rights; it does not end the talks. Tell the sub it is routine. Miss the deadline and you lose your strongest tool.`,
        },
      },
      { say: `Many states also have prompt payment laws that set payment deadlines down the chain and charge interest on late money. Look up yours.` },
      { say: `When the sums are large, call a construction attorney early. Lawyers can help most before the deadlines pass, not after.` },
      {
        explain: {
          ask: `Explain to a new coworker what an unpaid supplier should do in its first week, on a private job and on a public one.`,
          look: ['last delivery', 'deadline', 'lien', 'payment bond', 'notice'],
          model: `Find the date of last delivery and calendar every deadline. Call and send a written demand. On a private job, keep the lien rights alive with any required notices. On a public job, send notice under the payment bond. Keep negotiating meanwhile.`,
        },
      },
      { pause: `Questions? I am not your lawyer, and deadlines differ by state. But knowing that the clock is running puts you ahead of most.` },
    ],
    recap: [
      'When payment stops, find the last date you furnished work and calendar every deadline from it.',
      'Private jobs: liens, after any required preliminary notice. Public jobs: claims on the payment bond.',
      'Miller Act: federal jobs over $150,000; second-tier notice within 90 days; suit within one year.',
      'Climb the ladder, talk, mediation, then arbitration or court, and keep the deadlines running meanwhile.',
    ],
    words: [
      { term: 'Miller Act', means: 'the federal law requiring payment and performance bonds on federal construction' },
      { term: 'Little Miller Act', means: 'a state law requiring payment bonds on that state’s public jobs' },
      { term: 'mediation', means: 'a neutral person helps both sides reach their own settlement' },
      { term: 'arbitration', means: 'a private trial before an arbitrator, usually final' },
      { term: 'prompt payment law', means: 'a law setting payment deadlines and interest on late construction payments' },
      { term: 'last furnishing date', means: 'the last day labor or material was supplied to a job, which starts many deadlines' },
    ],
    homework: {
      deed: 'Make a payment-deadline cheat sheet for your state',
      how: 'Using your state’s official statutes or a state agency page, look up: preliminary notice for private jobs, the lien filing deadline, the public payment bond notice deadline and its prompt payment rule. Write them on one page with the source for each. Add the Miller Act’s 90 days and one year.',
      link: 'https://www.acquisition.gov/far/part-28',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'cm301-13',
    title: 'Your project: plan a contract kit for a real job',
    minutes: 13,
    goals: [
      'Choose one real small job and define what your contract kit will cover',
      'Find your state’s rules for home improvement contracts and contractor licenses',
      'Set a payment schedule that keeps your money ahead of the risk',
    ],
    steps: [
      {
        say: `Unit 4 is your project, four lessons, all real. You will build a contract kit for one small construction job, from the owner’s side.`,
        board: {
          title: 'Your Project: Plan It',
          lines: [
            'One real small job: yours, or your family’s',
            'The kit: scope, bids, checklist, payments, changes',
            'Your state’s rules',
            'A plan you can finish in three more lessons',
          ],
        },
      },
      { say: `Pick a job someone in your life is really planning: a fence, a roof repair, a bathroom, a deck. If there is none, pick a realistic one and say so.` },
      { say: `You are the owner hiring a contractor. You do not do the work, and you do not give anyone legal advice. You learn to read and ask well.` },
      {
        say: `Here is what the finished kit holds. Five pieces, each one a page or a sheet. Plan them today, build them next lesson.`,
        board: {
          title: 'The contract kit',
          lines: [
            '1. A scope of work: what is in, what is out',
            '2. A bid comparison sheet',
            '3. A contract checklist',
            '4. A payment schedule tied to progress',
            '5. A one-page change order form',
          ],
        },
      },
      { say: `Next, the rules. Home improvement work is regulated by each state. Find your state’s contractor licensing board online. It is usually free to search.` },
      {
        say: `Many states require a written contract for home improvement jobs over a set amount, with certain terms in it. Write down what yours requires.`,
        board: {
          title: 'Look up for your state',
          lines: [
            'Does the contractor need a license? Search the board',
            'What must a home improvement contract say?',
            'Is the down payment capped?',
            'What notice must the contractor give about liens?',
          ],
        },
      },
      { say: `Some states cap the deposit. California, for example, caps a home improvement down payment at 10% of the price or $1,000, whichever is less.` },
      { say: `And under the FTC’s Cooling-Off Rule, many sales made at your home for $25 or more give you three business days to cancel. Some states add more.` },
      {
        solve: {
          title: 'The largest deposit allowed',
          prompt: 'In a state that caps a home improvement down payment at 10% of the contract price or $1,000, whichever is less, a contractor quotes $18,000 for a new fence. What is the largest down payment the contractor may ask for, in dollars?',
          answer: 1000,
          unit: 'dollars',
          accept: ['$1,000'],
          hints: [
            '10% of $18,000 is $1,800. Compare it with $1,000.',
            'Whichever is less.',
          ],
          solution: '10% × 18,000 = $1,800. The cap is the lesser of $1,800 and $1,000, so $1,000 is the most.',
          after: 'One thousand. A contractor asking for half up front in that state is a warning sign, not a bargain.',
        },
      },
      {
        say: `Now the payment schedule. Pay for work done, not promises. Each payment follows a milestone you can see; the last waits for the punch list.`,
        board: {
          title: 'A sound payment schedule',
          lines: [
            'Small deposit, within your state’s cap',
            'Payments tied to visible milestones',
            'Hold back about 10% until the punch list is done',
            'Lien waivers with each payment',
          ],
        },
      },
      {
        check: {
          ask: `A roofer asks for 60% up front “to buy materials” on a $10,000 job. What is the safest response?`,
          replies: [
            `Pay it; materials are expensive`,
            `Ask to pay the supplier directly or pay on delivery, within your state’s deposit rules`,
            `Pay it all in cash for a discount`,
            `Sign without reading the rest`,
          ],
          right: 1,
          why: `Pay as value arrives on site. Paying a supplier directly, or on delivery, keeps your money matched to what you have, and keeps you inside any deposit cap.`,
        },
      },
      { say: `Ask for lien waivers. In many states an unpaid sub or supplier can lien your home even when you paid the contractor in full.` },
      { say: `So with each payment, collect a waiver from the contractor, and from any big supplier or sub whose name you have been given.` },
      {
        check: {
          ask: `You paid your contractor in full, but the contractor never paid the lumber yard. What may the lumber yard be able to do in many states?`,
          replies: [
            `Nothing; you paid`,
            `File a mechanics lien on your home, if it followed the state’s notice rules`,
            `Take the contractor’s license itself`,
          ],
          right: 1,
          why: `Lien laws protect those who improved the property. Lien waivers from the contractor and major suppliers with each payment are how owners guard against paying twice.`,
        },
      },
      {
        note: {
          prompt: `Write your project in three lines: the job, who it is for, and the five pieces of your kit with a date to finish each.`,
          example: `Job: replace my parents’ back fence, about $6,000. For: my parents, who will hire a contractor. Kit: scope Mon, bid sheet Tue, checklist Wed, payments Thu, change form Fri.`,
        },
      },
      { say: `Keep every page in one folder, on paper or on your computer. By lesson 16 it becomes something you can show an employer.` },
      { pause: `Questions about choosing your job? Pick a small, real one. Small and finished beats large and imagined.` },
    ],
    recap: [
      'Your project: a contract kit for one real small job, from the owner’s side, with five pieces.',
      'Look up your state’s license board, contract requirements, deposit cap and lien notice rules.',
      'Pay small up front, pay for visible milestones, hold back about 10% for the punch list.',
      'Collect lien waivers with each payment so you never pay twice.',
    ],
    words: [
      { term: 'contract kit', means: 'your set of pages for hiring a contractor: scope, bids, checklist, payments, changes' },
      { term: 'home improvement contract', means: 'a contract to repair or remodel a home, regulated by state law' },
      { term: 'down payment cap', means: 'a state limit on the deposit a contractor may take up front' },
      { term: 'Cooling-Off Rule', means: 'the FTC rule giving three business days to cancel many sales made at your home' },
      { term: 'milestone', means: 'a point of finished work you can see, used to trigger a payment' },
    ],
    homework: {
      deed: 'Pick your job and look up your state’s contractor rules',
      how: 'Choose one real small job, or a realistic one if none. Search your state’s contractor licensing board and consumer protection pages. Write down: is a license needed, what a written contract must contain, any deposit cap, and lien notice rules, with the link for each. Then list your five kit pieces with dates.',
      link: 'https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'cm301-14',
    title: 'Your project: write the scope and level the bids',
    minutes: 14,
    goals: [
      'Write a scope of work with clear inclusions and exclusions',
      'Level two or three bids so they are compared fairly',
      'Draft a payment schedule and a change order form for your job',
    ],
    steps: [
      {
        say: `Today you build the kit. The scope first, because every other page leans on it. A vague scope is where most home jobs go wrong.`,
        board: {
          title: 'Your Project: Do It',
          lines: [
            'The scope of work',
            'Leveling the bids',
            'The payment schedule',
            'The change order form',
          ],
        },
      },
      {
        say: `A good scope says what, where, how much, what quality, and who does the extras like permits, cleanup and haul-away.`,
        board: {
          title: 'A good scope says',
          lines: [
            'What and where: “Remove and replace 120 ft of fence”',
            'Materials and quality: “6 ft cedar, galvanized posts”',
            'Included: permit, haul-away, cleanup',
            'Excluded: say it plainly',
            'Start and finish dates',
          ],
        },
      },
      { say: `Write it so two contractors bidding from it would price the same job. If they could read it two ways, they will.` },
      {
        code: {
          title: 'Write the scope of work',
          kind: 'write',
          prompt: 'Write the scope of work for your job, or for a backyard fence replacement if you have no job yet. Say what and where, the materials, what is included, what is excluded, and the dates.',
          starter: 'Scope of work:\n',
          tests: [
            { name: 'Between 70 and 220 words', words: [70, 220] },
            { name: 'Names materials or quality', uses: 'material|cedar|wood|vinyl|grade|brand|galvaniz|steel', flags: 'i' },
            { name: 'Says what is included', uses: 'includ', flags: 'i' },
            { name: 'Says what is excluded', uses: 'exclud|not included', flags: 'i' },
            { name: 'Covers permit or cleanup', uses: 'permit|clean|haul', flags: 'i' },
            { name: 'Gives a date or a duration', uses: '\\b(start|finish|complete|days?|weeks?)\\b', flags: 'i' },
            { name: 'Gives a number for size or quantity', uses: '\\d' },
          ],
          hints: [
            'Start with one line of what and where, with a number: feet, square feet, or count.',
            'Then a materials line, an included line, an excluded line, and start and finish dates.',
          ],
          solution: 'Scope of work:\nRemove and dispose of the existing 120 linear feet of wood fence along the back and side lot lines, and install 120 linear feet of new 6 ft tall cedar privacy fence with one 4 ft gate.\n\nMaterials: cedar pickets and rails, pressure-treated posts set in concrete every 8 feet, galvanized or stainless fasteners, gate hardware with a self-closing latch.\n\nIncluded: the building permit, a utility locate call before digging, haul-away of the old fence, and final cleanup of the yard.\n\nExcluded: staining or sealing, and moving sprinkler lines.\n\nStart within 14 days of signing; finish within 5 working days of starting, weather allowing.',
          review: 'Can two contractors price it the same way? Look for a measured quantity, named materials, plain inclusions and exclusions, and dates.',
          after: 'That page will save more arguments than any clause in the contract.',
        },
      },
      { say: `Notice the utility locate. In the U.S., calling 811 before digging is free, and state law requires it of whoever digs.` },
      { say: `Read your scope aloud to yourself. Every “etc.” or “as needed” is a hole. Replace it with the actual items, or move it to excluded.` },
      { say: `Now the bids. Get two or three, all priced from your scope. Then level them: put each on the same footing before you compare prices.` },
      {
        say: `Leveling means adding what a bid left out, at a fair price, so every bid covers the same scope. The lowest number is not always the lowest bid.`,
        board: {
          title: 'Leveling the bids',
          lines: [
            'Same scope for all: list what each one left out',
            'Add a fair price for each gap',
            'Check license, insurance, warranty, schedule',
            'Then compare the leveled totals',
          ],
        },
      },
      {
        solve: {
          title: 'Which bid is really lower?',
          prompt: 'Bid A is $9,800 but excludes the permit ($350) and haul-away ($400). Bid B is $10,300 and includes everything in your scope. What is Bid A’s leveled total, in dollars?',
          answer: 10550,
          unit: 'dollars',
          accept: ['$10,550'],
          hints: [
            'Add the missing items to Bid A.',
            '9,800 + 350 + 400.',
          ],
          solution: 'Bid A leveled = 9,800 + 350 + 400 = $10,550. Bid B at $10,300 is actually $250 lower once both cover the same scope.',
          after: 'Ten thousand five hundred fifty. The “cheap” bid was the dearer one. That is why we level.',
        },
      },
      {
        check: {
          ask: `Two leveled bids are within $100. One contractor shows an active license and insurance; the other’s license has expired. What next?`,
          replies: [
            `Pick the cheaper one regardless`,
            `Choose the licensed, insured contractor, or ask the other to show a current license`,
            `Split the job between them`,
            `Hire the expired one; licenses do not matter for small jobs`,
          ],
          right: 1,
          why: `Price is one line on the sheet. An unlicensed contractor may leave you without the protections your state gives, and hiring one may break local rules. Verify, every time.`,
        },
      },
      { say: `Ask each contractor for a certificate of insurance. Then check it with the insurer, or ask the agent to send it to you directly.` },
      { say: `Look at the warranty and the schedule too. A bid $200 dearer with a one-year written warranty and an earlier start may be the better buy.` },
      {
        say: `Now draft the payment schedule. Tie each payment to something you can walk out and see, and keep the last payment for the punch list.`,
        board: {
          title: 'Example: a $10,300 fence',
          lines: [
            'Deposit: within your state’s cap',
            'Posts set and inspected: 40%',
            'Fence and gate installed: up to 90% paid',
            'Punch list done, waivers in: the final 10%',
          ],
        },
      },
      { say: `Last, the change order form: one page with the change, the price, the days added, and both signatures before the work. Use it even with a friend.` },
      {
        check: {
          ask: `Midway, you ask the fence crew to add a second gate. The foreman says “sure, we’ll figure it out later.” What should you do?`,
          replies: [
            `Agree, and settle the price at the end`,
            `Fill in your change order form with price and days, and both sign before the work`,
            `Pay cash now with no paper`,
          ],
          right: 1,
          why: `“Later” is how small changes become big arguments. Price, days and two signatures first, exactly as on a big job.`,
        },
      },
      {
        note: {
          prompt: `Write the leveled totals of your bids, or two sample bids, and one sentence on which you would pick and why.`,
          example: `A leveled $10,550, B $10,300. I would pick B: lower, all-in, licensed and insured, with a one-year written warranty.`,
        },
      },
      { say: `A sample bid will do if you have no real ones yet. Many contractors post sample estimates, and your family may have old quotes in a drawer.` },
      { pause: `Questions on the scope or the leveling? Bring your pages next time. We check them as an owner’s rep would.` },
    ],
    recap: [
      'A scope of work says what, where, how much, what quality, what is included and excluded, and when.',
      'Level bids by adding a fair price for each gap, then compare. The lowest number is not always the lowest bid.',
      'Verify every license and insurance certificate before you choose.',
      'Tie payments to visible milestones, hold back 10%, and sign changes before the work.',
    ],
    words: [
      { term: 'scope of work', means: 'the written description of exactly what the contractor will do' },
      { term: 'bid leveling', means: 'adjusting bids to cover the same scope so they can be compared fairly' },
      { term: 'certificate of insurance', means: 'a document from the insurer showing a contractor’s coverage' },
      { term: '811', means: 'the free U.S. call-before-you-dig number to mark buried utilities' },
      { term: 'punch list', means: 'the list of small items to fix or finish before final payment' },
    ],
    homework: {
      deed: 'Write your job’s scope, level two bids, draft payments and a change form',
      how: 'In your project folder write: the scope of work; a bid sheet leveling two or three real or sample bids; a payment schedule of 3 to 4 milestones with a 10% holdback; and a one-page change order form with lines for the change, price, days and two signatures. 30–45 minutes.',
      link: 'https://call811.com/',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'cm301-15',
    title: 'Your project: check the kit as an owner’s rep would',
    minutes: 13,
    goals: [
      'Test your kit against a contract checklist and fix the gaps',
      'Check your payment schedule’s math and holdback',
      'Walk a finished job against its scope and write a punch list',
    ],
    steps: [
      {
        say: `Today you check your own kit, as an owner’s rep checks a contractor’s paper. The goal is to find the gaps now, before anyone signs.`,
        board: {
          title: 'Your Project: Check and Improve',
          lines: [
            'The contract checklist',
            'The payment schedule’s math',
            'A punch list walk',
            'Fix what you find',
          ],
        },
      },
      {
        say: `Read a contractor’s proposal or contract with this checklist. Every item missing is a question to ask before you sign.`,
        board: {
          title: 'The contract checklist',
          lines: [
            'Names, address, license number, dates',
            'The scope attached, with exclusions',
            'Price, payment schedule, holdback, lien waivers',
            'Changes in writing; warranty; cleanup; permits',
            'Whatever your state requires, like a cancel notice',
          ],
        },
      },
      { say: `Run it on a real proposal if you have one, or a free sample online. Mark each line: present, missing, or unclear.` },
      { say: `Missing is easy to fix: ask for it to be added. Unclear is harder. Write down how you read it, and ask the contractor to confirm in writing.` },
      { say: `Then trade. Give your scope to a friend or relative and ask them to tell you what the job is, in their own words. Gaps show up fast.` },
      { say: `If they describe a different job than you meant, the scope is not done. Rewrite until a stranger and a contractor would read it the same way.` },
      {
        check: {
          ask: `A contract says “warranty per industry standard.” What should you ask for instead?`,
          replies: [
            `Nothing; it is clear`,
            `A written warranty with its length and what it covers`,
            `A larger deposit`,
            `A verbal promise`,
          ],
          right: 1,
          why: `“Industry standard” means whatever someone later says it means. Ask for the length, say one year on workmanship, and what is covered, in writing.`,
        },
      },
      {
        say: `Now the math. Add up your payment schedule. It must reach exactly 100%, and the holdback must still be unpaid until the punch list is done.`,
        board: {
          title: 'Check the payment math',
          lines: [
            'Payments add to the contract price, exactly',
            'Deposit within your state’s cap',
            'No payment ahead of the work it pays for',
            'Final 10% after punch list and waivers',
          ],
        },
      },
      {
        solve: {
          title: 'The final payment',
          prompt: 'Your contract is $12,000. You paid a $1,000 deposit, then 40% of the price when the posts were set, then enough to bring the total paid to 90% of the price when the fence was up. How many dollars remain for the final payment?',
          answer: 1200,
          unit: 'dollars',
          accept: ['$1,200'],
          hints: [
            'Total paid so far is 90% of $12,000, however it was split.',
            '12,000 − 10,800.',
          ],
          solution: 'Paid so far = 90% × 12,000 = $10,800. Remaining = 12,000 − 10,800 = $1,200, held until the punch list is done and lien waivers are in.',
          after: 'Twelve hundred. Enough that the crew comes back for the last small items.',
        },
      },
      {
        lab: {
          title: 'Walk the job against the scope',
          at: 1,
          intro: `Come to the house frame. Pretend it is finished work. Scope in hand, walk it the way you will walk your own job before the last check.`,
          steps: [
            {
              do: 'Read the scope line for the door',
              see: 'The scope says: “one 36-inch exterior door, prehung, with weatherstripping and a deadbolt.” The door is hung; the deadbolt hole is drilled but empty.',
            },
            {
              do: 'Add to the punch list',
              ask: 'What goes on the punch list?',
              replies: ['Nothing; the door is hung', 'Install the deadbolt as the scope says', 'Replace the door'],
              right: 1,
              why: `The scope names a deadbolt. It is missing, so it is a punch item, small and specific.`,
            },
            {
              do: 'Check the cleanup',
              see: 'Offcuts and a pile of nails lie by the frame. The scope says “daily cleanup and final haul-away.”',
            },
            {
              do: 'Decide on the final payment',
              ask: 'Two punch items remain. What do you do with the final 10%?',
              replies: ['Pay it now to be kind', 'Hold it until the items are done and lien waivers are in', 'Keep it forever'],
              right: 1,
              why: `The holdback exists for exactly this. Pay promptly once the items are done and the waivers are in. Holding it longer is not fair either.`,
            },
          ],
          record: `Write your own job’s punch list format: item, location, who fixes it, and the date it was done.`,
          after: `Two items, written plainly. A punch list is not a complaint. It is the last page of the job.`,
        },
      },
      { say: `Fairness cuts both ways. When the punch list is done, pay on time. A good owner gets good contractors next time.` },
      {
        check: {
          ask: `Your scope said “paint touch-up after install.” At the walk, three posts have scuffed paint. Is that a fair punch item?`,
          replies: [
            `Yes: it is in the scope, specific and small`,
            `No: punch lists are only for safety items`,
            `No: you must hire another painter`,
          ],
          right: 0,
          why: `A punch item is work the scope calls for that is missing or not right. Name it plainly: touch up paint on posts 3, 7 and 12.`,
        },
      },
      { say: `Now fix your kit. Every “missing” on the checklist becomes a line in your scope or payment schedule, or a question for the contractor.` },
      {
        say: `Keep a version note at the top of each page: version 2, the date, and what changed. It is how real firms track documents.`,
        board: {
          title: 'Fix and version',
          lines: [
            'Every “missing” becomes a line or a question',
            'Version 2 · the date · what changed',
            'Keep the old version, too',
            'Legal questions: the state’s page, or a lawyer',
          ],
        },
      },
      { say: `Keep the old version, too. If someone asks why a line changed, the two pages side by side answer it.` },
      { say: `If anything on your list turns on a legal question, like a lien deadline or a cancel right, check the state’s own page or ask a lawyer.` },
      {
        explain: {
          ask: `Explain why an owner holds back the last payment until the punch list is done, and why it must then be paid promptly.`,
          look: ['punch list', 'leverage', 'lien waivers', 'fair', 'promptly'],
          model: `Holding back the last payment keeps the contractor coming back for the small items and makes sure lien waivers arrive. Once the items are done and the waivers are in, paying promptly is fair and is often required by law.`,
        },
      },
      { pause: `Questions on the checklist or the walk? Bring your revised kit to the last lesson. We finish it and show it.` },
    ],
    recap: [
      'Read every contract against a checklist: parties, license, scope, price, payments, changes, warranty and state requirements.',
      'Payments must add to exactly the price, with the deposit within the cap and 10% held for the punch list.',
      'Walk the finished work against the scope and write a short, specific punch list.',
      'Fix the gaps, version your pages, and pay promptly once the work is done.',
    ],
    words: [
      { term: 'holdback', means: 'the last part of the price kept until the punch list is done' },
      { term: 'warranty', means: 'a written promise to fix defects for a stated time' },
      { term: 'version note', means: 'a line on a document giving its version, date and what changed' },
      { term: 'punch walk', means: 'walking finished work against the scope to list what is left' },
    ],
    homework: {
      deed: 'Run the checklist on your kit and fix every gap',
      how: 'Run the five-line checklist on a real or sample contract, marking present, missing or unclear. Have one person read your scope back to you in their own words. Check your payment math adds to 100%. Fix the gaps and put version 2 and the date on each page.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'cm301-16',
    title: 'Your project: finish it, show it, and what comes next',
    minutes: 13,
    goals: [
      'Assemble your contract kit into one finished packet',
      'Describe the project on a résumé and in an interview',
      'Name the next steps in construction contracts and management',
    ],
    steps: [
      {
        say: `Last lesson. You finish the kit, show it to someone who will use it, and learn to talk about it the way employers want to hear it.`,
        board: {
          title: 'Your Project: Finish and Show',
          lines: [
            'Assemble the packet',
            'Hand it to the person it is for',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: `Assemble it in order: a cover page, the scope, the bid sheet, the checklist, the payment schedule, the change order form, the punch list form.`,
        board: {
          title: 'The packet',
          lines: [
            'Cover: the job, the owner, the date, your name',
            'Scope · bid sheet · checklist',
            'Payment schedule · change order form · punch list',
            'Sources: your state’s pages, with links',
            'A line: “Not legal advice”',
          ],
        },
      },
      { say: `That last line is honest. You built a tool for asking good questions. For legal answers about a real contract, a lawyer is still the person.` },
      { say: `Now hand it over. Walk the person the job is for through it in ten minutes. Watch which page they use first. That tells you what mattered.` },
      {
        check: {
          ask: `Your aunt reads your kit and asks whether a clause in her contractor’s contract is legal. What is the right answer?`,
          replies: [
            `Tell her it is legal; you took the class`,
            `Show her the question it raises, and suggest she ask a lawyer or the state board`,
            `Rewrite her contract for her`,
          ],
          right: 1,
          why: `You can help her spot the issue and ask the right question. Saying what is legal in her case is legal advice, and that is for a licensed attorney.`,
        },
      },
      {
        say: `On a résumé, write what you made and what it did, with numbers where honest. One or two lines, under a projects heading.`,
        board: {
          title: 'On a résumé',
          lines: [
            'Built an owner’s contract kit for a $10,300 fence:',
            'scope, bid leveling, payment schedule, change form',
            'Leveled 3 bids; found a $250 gap in the “low” bid',
            'Set 10% holdback tied to punch list and lien waivers',
          ],
        },
      },
      { say: `In an interview, tell it as a story: the situation, the task, what you did, and the result. Interviewers often call this STAR.` },
      { say: `Keep it to about a minute. End on the result, and be ready for the follow-up: what would you do differently next time?` },
      {
        check: {
          ask: `An interviewer asks what you did on the project. Which answer is strongest?`,
          replies: [
            `We kind of worked on a fence thing.`,
            `I leveled three bids and found the low one was $250 higher once all costs were in.`,
            `It was a group effort and everyone helped.`,
          ],
          right: 1,
          why: `It says what you did, in the first person, with a specific, true number. That is what an interviewer can remember and check.`,
        },
      },
      {
        code: {
          title: 'Your résumé line and interview story',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project, then a short interview answer in a second paragraph telling it as situation, task, action and result.',
          starter: '',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Two paragraphs or more', paragraphs: [2, null] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names a piece of the kit', uses: 'scope|bid|payment|change order|punch|lien', flags: 'i' },
            { name: 'Tells what you did', uses: '\\bI\\b' },
            { name: 'Gives a result', uses: 'result|saved|found|so that|which', flags: 'i' },
          ],
          hints: [
            'Bullet: built what, for what job, with one number. Then a blank line.',
            'Story: my family needed…; my task was…; I wrote, leveled, set…; the result was…',
          ],
          solution: 'Built an owner’s contract kit for a $10,300 fence replacement: scope of work, bid leveling, payment schedule with 10% holdback, and a change order form.\n\nMy parents needed to replace their back fence and had three quotes that were hard to compare. My task was to help them hire well. I wrote a scope with clear inclusions and exclusions, leveled the three bids, and checked each license and insurance certificate. The result was that we found the low bid was really $250 higher once the permit and haul-away were added, and they hired a licensed contractor with payments tied to finished work.',
          review: 'A strong bullet names what was built with a number. A strong story moves from situation to task to action to result, in the first person, with one concrete outcome.',
          after: 'That is a real project with a real result. Few graduates walk in with one.',
        },
      },
      {
        solve: {
          title: 'One last number for the story',
          prompt: 'In your story, the three leveled bids were $10,300, $10,550 and $11,200. How many dollars apart were the highest and lowest leveled bids?',
          answer: 900,
          unit: 'dollars',
          accept: ['$900'],
          hints: [
            'Highest minus lowest.',
            '11,200 − 10,300.',
          ],
          solution: '11,200 − 10,300 = $900. A spread like that, found by leveling, is a fair number to put in an interview answer.',
          after: 'Nine hundred dollars. Numbers make a story believable. Use only true ones.',
        },
      },
      {
        say: `What next? Here are the common roads from this class into the trade. Pick one and take the first step this month.`,
        board: {
          title: 'What to learn next',
          lines: [
            'CM 302: running a whole project',
            'OSHA 30-hour construction card',
            'Read AIA A201 or a ConsensusDocs form cover to cover',
            'Certifications later: CMAA’s CCM, AIC’s AC and CPC',
            'A business law course for contract basics',
          ],
        },
      },
      { say: `Join a local chapter of a trade group, like the AGC or the CMAA. Student memberships are cheap, and the people there hire.` },
      { say: `Many contractors hire students as summer interns or project engineers. That is where you will see real RFIs, change logs and pay apps.` },
      { say: `Ask a project manager for twenty minutes. Bring your packet. Ask how their company handles changes and pay apps. Listen more than you talk.` },
      { say: `And keep reading contracts before you sign them: your lease, your phone plan, your car loan. The habit you built here pays for life.` },
      {
        note: {
          prompt: `Write your next step: which road above you will take, the first action, and the date you will do it.`,
          example: `Road: CM 302 and the OSHA 30. First action: sign up for the OSHA 30 course online. Date: by the 15th.`,
        },
      },
      { pause: `Any last questions? You came in knowing who hires whom. You leave with a kit someone can use. Well done.` },
    ],
    recap: [
      'Assemble the kit as one packet with a cover, sources and a plain “not legal advice” line, and hand it to the person it is for.',
      'Help people spot issues and ask good questions; legal answers about a real case come from a lawyer.',
      'Show the project as a résumé bullet with a number and a STAR story with a real result.',
      'Next: CM 302, the OSHA 30, the standard forms, a trade group, and later a certification like the CCM.',
    ],
    words: [
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'CCM', means: 'Certified Construction Manager, a certification from the Construction Management Association of America' },
      { term: 'AGC', means: 'the Associated General Contractors of America, a contractors’ trade group' },
      { term: 'packet', means: 'your finished kit, assembled in order with a cover page' },
    ],
    homework: {
      deed: 'Finish your contract kit, hand it over, and write your résumé line',
      how: 'Assemble your kit as one PDF or folder with a cover, sources and a "not legal advice" line. Walk the person it is for through it in ten minutes and note what they used. Add the résumé bullet to your résumé, practice the STAR story aloud once, and set the date for your next step.',
      link: 'https://www.cmaanet.org/',
    },
  },
];

export const EXAM = [
  {
    ask: `On a design-bid-build job, who has a contract with the framing subcontractor?`,
    replies: [
      `The owner`,
      `The architect`,
      `The general contractor`,
      `The material supplier`,
    ],
    right: 2,
    why: `The general contractor hires the subs, so the framer’s contract runs to the general contractor. The owner has no contract with the framer.`,
  },
  {
    ask: `Which delivery method gives the owner a single party responsible for both design and construction?`,
    replies: [
      `Design-build`,
      `Design-bid-build`,
      `Agency CM`,
      `Unit price`,
    ],
    right: 0,
    why: `In design-build the owner signs one contract with the design-builder, who answers for design and construction alike.`,
  },
  {
    ask: `A CM at risk has a $3,000,000 GMP. The job’s cost plus fee comes to $3,200,000, and nothing was added by the owner. Who pays the extra $200,000?`,
    replies: [
      `The owner`,
      `The architect`,
      `The subcontractors`,
      `The CM`,
    ],
    right: 3,
    why: `The GMP is a ceiling the CM guaranteed. Overruns above it, without owner changes, fall on the CM.`,
  },
  {
    ask: `A unit-price item bids 1,000 cubic yards at $12 each. The measured quantity is 1,400 cubic yards. What is owed for the item?`,
    replies: [
      `$12,000`,
      `$16,800`,
      `$4,800`,
      `$14,000`,
    ],
    right: 1,
    why: `Unit price is paid on measured quantity: 1,400 × $12 = $16,800. The 1,000 is only the estimate.`,
  },
  {
    ask: `Why do owners often avoid a cost-plus contract with a percentage fee and no cap?`,
    replies: [
      `The contractor cannot be audited`,
      `It is illegal on private work`,
      `The fee grows as the cost grows, so the builder gains from spending more`,
      `It makes the contractor carry all the risk`,
    ],
    right: 2,
    why: `A percentage of cost rises with cost, which rewards expensive choices. A fixed fee or a GMP removes that pull.`,
  },
  {
    ask: `In a construction contract, the general conditions are mainly:`,
    replies: [
      `The standard terms on roles, changes, time, payment and disputes`,
      `The cost of the trailer and supervision`,
      `The drawings and specifications`,
      `The surety’s promise`,
    ],
    right: 0,
    why: `The general conditions are the legal terms. The field overhead called “general conditions costs” shares the name but is a different thing.`,
  },
  {
    ask: `A change needs $2,000 of labor with burden and $1,000 of materials. The contract allows 10% markup on self-performed work. What is the change order price?`,
    replies: [
      `$3,000`,
      `$3,300`,
      `$3,100`,
      `$2,200`,
    ],
    right: 1,
    why: `Cost is $3,000. Ten percent markup is $300, so the price is $3,300.`,
  },
  {
    ask: `The owner releases the site 10 working days late, and the work is on the critical path. What kind of delay is this?`,
    replies: [
      `Non-excusable`,
      `Excusable, not compensable`,
      `Concurrent only`,
      `Excusable and compensable`,
    ],
    right: 3,
    why: `The owner caused it, so the contractor deserves added time and the added cost, provided notice was given on time.`,
  },
  {
    ask: `Work completed and stored to date is $400,000. Retainage is 5%. Payments received before total $300,000. What is the payment due this month?`,
    replies: [
      `$100,000`,
      `$20,000`,
      `$80,000`,
      `$95,000`,
    ],
    right: 2,
    why: `Retainage is $20,000, so earned is $380,000. Less the $300,000 already paid gives $80,000.`,
  },
  {
    ask: `You are paid by check on Friday but are handed a waiver on Wednesday. Which one protects you?`,
    replies: [
      `A conditional waiver, effective when payment is received`,
      `An unconditional waiver, effective when signed`,
      `No waiver at all, because liens end by themselves`,
      `A bid bond`,
    ],
    right: 0,
    why: `A conditional waiver gives up your rights only once the money arrives. An unconditional one gives them up at signing, even if the check bounces.`,
  },
  {
    ask: `A subcontract says the GC pays the sub “only if and when the owner pays the GC, which is a condition precedent to payment.” What kind of clause is this?`,
    replies: [
      `A retainage clause`,
      `A no-damage-for-delay clause`,
      `Pay-when-paid: it only sets timing`,
      `Pay-if-paid: owner payment is a condition of the sub’s payment`,
    ],
    right: 3,
    why: `The words “condition precedent” make the owner’s payment a condition of the sub’s. That is pay-if-paid, which some states limit or forbid.`,
  },
  {
    ask: `A sub’s direct cost for a change is $10,000. The contract allows the sub 10% markup and the GC 5% on sub work. What is the price before bond?`,
    replies: [
      `$11,550`,
      `$11,500`,
      `$11,000`,
      `$10,500`,
    ],
    right: 0,
    why: `Sub price = 10,000 × 1.10 = $11,000. GC adds 5% on that: 11,000 × 1.05 = $11,550.`,
  },
  {
    ask: `A job finishes 15 days late. The owner granted 6 days of extension. LDs are $1,000 per day. How much in liquidated damages is owed?`,
    replies: [
      `$15,000`,
      `$6,000`,
      `$9,000`,
      `$21,000`,
    ],
    right: 2,
    why: `Excused days come off first: 15 − 6 = 9 days. 9 × $1,000 = $9,000.`,
  },
  {
    ask: `A pay app claims $20,000 of stored materials. Only $14,000 of them are on site, tagged, protected and invoiced. What should the owner’s rep approve for stored materials?`,
    replies: [
      `$20,000`,
      `$14,000`,
      `$6,000`,
      `Nothing until the job is done`,
    ],
    right: 1,
    why: `Pay for what is proven: present, invoiced, protected and insured. The rest waits until it is shown.`,
  },
  {
    ask: `A sub’s bid excluded shaft walls, but the GC’s subcontract scope says “all gypsum board work per the drawings.” What is the best fix before signing?`,
    replies: [
      `Sign and argue later`,
      `Cross the words out by hand without telling the GC`,
      `Add the shaft walls at no cost`,
      `Attach the bid as a scope exhibit so its exclusions are part of the contract`,
    ],
    right: 3,
    why: `“Per the drawings” sweeps in everything drawn. Making the bid an exhibit, with its exclusions, keeps the scope to what was priced.`,
  },
  {
    ask: `The owner and contractor cannot agree on the price of a change, but the work cannot wait. Which document lets it go ahead now?`,
    replies: [
      `A request for information`,
      `A construction change directive`,
      `A certificate of insurance`,
      `A conditional lien waiver`,
    ],
    right: 1,
    why: `A change directive orders the work before its price is agreed. The contractor keeps cost records, and the price is settled later.`,
  },
  {
    ask: `An excavator hits an old foundation the drawings do not show. What should happen before it is broken out?`,
    replies: [
      `Photograph it, leave it undisturbed, and give the owner prompt written notice`,
      `Break it out quickly and bill for it later`,
      `Bury it and move the footing without telling anyone`,
      `Wait until the end of the job to mention it`,
    ],
    right: 0,
    why: `Most general conditions require notice before a concealed condition is disturbed, so the owner can see it. Records and prompt notice protect the claim.`,
  },
  {
    ask: `A supplier is unpaid on a state-funded public school. What is its usual remedy?`,
    replies: [
      `A mechanics lien on the school building`,
      `A suit against the architect`,
      `A claim on the payment bond under the state’s Little Miller Act`,
      `Taking back the materials from the walls`,
    ],
    right: 2,
    why: `Public property generally cannot be liened, so public jobs require payment bonds. The supplier claims on the bond, within the state act’s notice deadlines.`,
  },
  {
    ask: `A homeowner’s contract is $12,000 with a 10% holdback for the punch list. After paying 90%, how much remains, and when is it paid?`,
    replies: [
      `$1,000, at the start`,
      `$12,000, after the warranty ends`,
      `$1,800, on delivery of materials`,
      `$1,200, once the punch list is done and lien waivers are in`,
    ],
    right: 3,
    why: `10% of $12,000 is $1,200. It is held as leverage for the last small items and the waivers, then paid promptly.`,
  },
  {
    ask: `Bid A is $9,800 but leaves out a $350 permit and $400 haul-away. Bid B is $10,300 and includes both. Which is lower once leveled?`,
    replies: [
      `Bid A, at $9,800`,
      `Bid B, at $10,300 against A’s $10,550`,
      `They are equal`,
      `It cannot be known without a lawyer`,
    ],
    right: 1,
    why: `Leveling adds what a bid left out: 9,800 + 350 + 400 = $10,550. Bid B is $250 lower for the same scope.`,
  },
];

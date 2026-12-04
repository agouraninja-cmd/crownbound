// CM 301 — Construction Contracts & Law. Professor Remy Thibodeaux, the Site, in
// the Builders' Yard at Keystone. Four lessons and the final test; the shape is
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
];

// LAW 401 — Business Associations. Professor Gideon Vanterpool, the Deed Room
// in the Chancery at Gavelrock (stations: the demonstration table, the signing
// table; Rosalind the notary; the peppercorn under glass). Agency; partnerships
// and LLCs; corporations; fiduciary duties and piercing the veil. American
// law, as it is today: the common law of agency, the Revised Uniform
// Partnership Act, LLC statutes and the corporation statutes of the states
// (Delaware and the Model Act lead). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law401-1',
    title: 'Agency: when one person’s act binds another',
    minutes: 13,
    goals: [
      'Say when an agent’s act binds the business',
      'Tell actual authority from apparent authority, and ratification',
      'Tell an employee from an independent contractor, and say who pays for a wrong',
    ],
    steps: [
      {
        say: 'Welcome to LAW 401. I’m Professor Vanterpool. A business exists on paper, so it acts through people. Today: whose acts count as the business’s?',
        board: {
          title: 'LAW 401 · Lesson 1: Agency',
          lines: [
            'Agency: one person (the agent) acts for another (the principal)',
            'Three questions:',
            '1. Did the agent have authority?',
            '2. Did the principal later approve it?',
            '3. Who pays if the agent does harm?',
          ],
        },
      },
      { say: 'Picture a bakery. The owner, Lena, sends her assistant Omar to buy flour. He signs for 500 pounds. Does Lena owe the flour company? Almost surely yes.' },
      { say: 'That’s agency. A principal asks another person, the agent, to act for her, and the agent agrees. The law treats his act as hers.' },
      { say: 'No pay or paperwork is needed. Agency is formed by agreement and control: the agent acts for the principal, who can direct the work.' },
      {
        say: 'Whether a deal binds the principal depends on authority. There are two kinds, and the difference matters in almost every agency case.',
        board: {
          title: 'Authority',
          lines: [
            'Actual authority: what the principal really allowed',
            '  express (said) or implied (needed to do the job)',
            'Apparent authority: what the principal made a third party',
            '  reasonably believe, by words or conduct',
            'Either one binds the principal',
          ],
        },
      },
      { say: 'Implied actual authority fills the gaps. Lena told Omar “run the front counter.” She never said “make change,” but he plainly may.' },
      { say: 'Apparent authority looks at the outsider’s side. It comes from what the principal did, never from what the agent says.' },
      { say: 'Now say Lena fires Omar but tells no one outside, and a flour company that knows nothing keeps taking his orders. Hold that thought.' },
      {
        check: {
          ask: 'Lena fires Omar Monday but tells no suppliers. Tuesday he orders flour from a supplier who has dealt with him for years. Is Lena bound?',
          replies: ['No — he was fired, so he had no authority at all', 'Yes — apparent authority lingers until the supplier is told', 'No — only a signed writing can bind her', 'Yes, but only for under $500'],
          right: 1,
          why: 'His actual authority ended, but Lena let the supplier go on believing it. That is apparent authority, and it lasts until the outsider learns otherwise. Lena should have told them.',
        },
      },
      {
        say: 'A third route: ratification. The agent had no authority, but the principal later approves, in words or by keeping the benefit.',
        board: {
          title: 'Ratification',
          lines: [
            'Act done without authority (or beyond it)',
            'Principal later approves it, knowing the key facts',
            'By words, or by keeping the benefit',
            'Then it binds her as if authorized from the start',
            'She must ratify all of the deal, not just the good part',
          ],
        },
      },
      { say: 'If Omar buys a new oven Lena never approved, she can refuse it quickly. If she uses the oven for months, a court will likely say she ratified.' },
      { say: 'If an agent has no authority at all, the agent himself can be liable to the outsider. He promised, in effect, that he had it.' },
      { say: 'Next, wrongs. If Omar hits a pedestrian while delivering bread, may the pedestrian sue Lena? That depends on one question: employee or not?' },
      {
        say: 'An employer is liable for an employee’s torts committed within the scope of employment. That is respondeat superior: “let the master answer.”',
        board: {
          title: 'Who pays for the wrong?',
          lines: [
            'Employee, within the scope of employment → employer is liable',
            'Independent contractor → usually the hirer is not',
            'The test: the right to control how the work is done',
            'A detour is in scope; a personal trip (a “frolic”) is not',
          ],
        },
      },
      { say: 'Courts weigh who controls the details, who supplies tools, who sets hours, whether pay is by the job, and whether it’s a separate business.' },
      {
        check: {
          ask: 'Omar, on shift, drives a bread van and rear-ends a car while he takes a short detour to buy lunch. Is Lena likely liable?',
          replies: ['No — lunch was personal, so he was off duty entirely', 'Yes — a minor detour on the job is usually still within the scope', 'No — an owner is never liable for an employee', 'Yes — but only if Lena was in the van'],
          right: 1,
          why: 'Small detours during work are within the scope of employment. A real frolic, like driving across the state on his day off with the van, would not be. Lena’s presence does not matter.',
        },
      },
      {
        lab: {
          title: 'Whose deal is it?',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has stacked three purchase orders, each signed by an agent. You decide who is bound.',
          steps: [
            {
              do: 'Read the first order',
              ask: 'Lena told Omar, “Buy whatever the bakery needs.” He signs for a $4,000 mixer. Is Lena bound?',
              replies: ['Yes — express and implied actual authority covers it', 'No — he must be a partner to sign', 'No — only Lena may buy anything'],
              right: 0,
              why: 'She gave broad authority to buy what the bakery needs, and a mixer fits. An outsider could rely on it, too. Lena can’t call it unauthorized after the fact.',
            },
            {
              do: 'Read the second order',
              ask: 'A stranger in a baker’s hat walks into a showroom, says he is Lena’s manager, and orders a mixer. Lena never knew him. Bound?',
              replies: ['Yes — he wore the hat', 'No — Lena did nothing to make the seller think he was her agent', 'Yes — sellers may trust anyone'],
              right: 1,
              why: 'Apparent authority must come from the principal’s own conduct, not the agent’s claims. Lena did nothing, so she is not bound. The seller may sue the stranger.',
            },
            {
              do: 'Ask Rosalind what her stamp does here',
              see: 'Rosalind shakes her head. “It proves who signed. It says nothing about whether he could sign for someone else. That is what you are working out.”',
            },
            {
              do: 'Read the third order',
              ask: 'Omar, with no authority, buys a $2,000 oven. Lena, seeing it, says “Fine, keep it,” and bakes with it for months. What is this?',
              replies: ['Ratification — she accepted the benefit', 'Nothing — an unauthorized deal never binds', 'Revocation of agency'],
              right: 0,
              why: 'By keeping and using the oven she ratified the purchase. It now binds her as if she had approved it in advance. She can’t keep the oven and walk away from the price.',
            },
          ],
          record: 'In your own words: why does apparent authority look at the principal’s conduct, not the agent’s words?',
          after: 'Authority, ratification, scope. Run those three questions on every case and you will rarely go far wrong.',
        },
      },
      {
        solve: {
          title: 'Count the bound principals',
          prompt: 'Four deals by agents: (a) an employee buys supplies within his stated duties; (b) a stranger claims to be the owner’s agent and the owner did nothing to suggest it; (c) a fired agent, whom suppliers were never told about, orders on credit; (d) an agent exceeds his limit, and the owner keeps the goods. In how many is the principal bound?',
          answer: 3,
          hints: [
            'Test each deal for actual authority, apparent authority or ratification. Ask what the principal herself said or did.',
            '(a) has actual authority, (c) apparent authority, (d) ratification. (b) has none of the three.',
          ],
          solution: '(a) binds by actual authority; (c) by apparent authority, since the suppliers were never told; (d) by ratification, since she kept the goods. (b) fails: the owner did nothing to make anyone believe it. Three.',
          after: 'Each yes had a different source. Naming the source is how you write the answer on an exam, or a client letter.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “My boss can’t be sued for my accident, since I was the one driving.” What do you tell her?',
          look: ['employee', 'scope', 'employment', 'liable', 'control'],
          model: 'If she was an employee acting within the scope of her job, her employer is generally liable for her torts too (respondeat superior). She is also personally liable. An independent contractor is a different story.',
        },
      },
    ],
    recap: [
      'A principal is bound by an agent’s actual authority, apparent authority built by her own conduct, or ratification.',
      'An agent without authority is usually personally liable to the third party. An agent’s own claim cannot create apparent authority.',
      'An employer is liable for an employee’s torts within the scope of employment. The key test is the right to control the work.',
    ],
    words: [
      { term: 'agency', means: 'a relationship where one person acts for another, who can direct the work' },
      { term: 'principal', means: 'the person on whose behalf an agent acts' },
      { term: 'actual authority', means: 'what the principal truly allowed, said outright or implied by the job' },
      { term: 'apparent authority', means: 'what the principal’s conduct led an outsider to reasonably believe the agent could do' },
      { term: 'ratification', means: 'approving an unauthorized act later, in words or by keeping its benefit' },
      { term: 'respondeat superior', means: 'the rule that an employer answers for an employee’s torts within the scope of employment' },
      { term: 'independent contractor', means: 'someone hired for a result who controls how the work is done' },
    ],
    homework: {
      deed: 'Find who can bind the business at a place you work or shop',
      how: 'At a job, club or shop you know, ask or look up who may sign deals or spend money for it. Write down the person, what limit exists, and what an outsider would reasonably assume. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law401-2',
    title: 'Partnerships and LLCs: sharing control, profit and risk',
    minutes: 14,
    goals: [
      'Say how a general partnership forms, often by accident, and what its partners risk',
      'Explain what an LLC is and what its operating agreement does',
      'Compare partnerships and LLCs on liability, control and taxes',
    ],
    steps: [
      {
        say: 'Last time, one person acted for another. Today people go into business together. How they share control, profit and risk is the heart of business law.',
        board: {
          title: 'LAW 401 · Lesson 2: Sharing a Business',
          lines: [
            'General partnership: co-owners for profit, formed by conduct',
            'LLC: formed by filing, limited liability',
            'Control · profit · risk',
            'The agreement decides first; the statute fills the gaps',
          ],
        },
      },
      { say: 'Two friends, Ana and Ben, start selling candles at a market. They shake hands, share the profits, and never see a lawyer. They have formed a business.' },
      {
        say: 'A general partnership is two or more persons carrying on a business for profit as co-owners. Notice what is missing: no filing, no paper.',
        board: {
          title: 'General partnership',
          lines: [
            'Two or more people, a business, for profit, as co-owners',
            'Formed by conduct: no state filing required',
            'Sharing profits is strong evidence of a partnership',
            'Governed by the partnership agreement, then the RUPA',
          ],
        },
      },
      { say: 'Most states follow the Revised Uniform Partnership Act, RUPA. Its rules are defaults: partners write their own deal, and RUPA fills the gaps.' },
      { say: 'Without an agreement, RUPA gives each partner equal management rights and an equal share of profits, whatever each put in. Losses follow profits.' },
      {
        say: 'Two more facts matter most. Each partner is an agent of the partnership, and each partner is personally liable for all its debts.',
        board: {
          title: 'Partners’ risk',
          lines: [
            'Each partner is an agent: her deals bind the firm',
            'Liability is joint and several, and personal',
            'When the firm falls short, one partner can be made to pay it all',
            'That partner can then seek contribution from the others',
          ],
        },
      },
      { say: 'If Ben orders $10,000 of wax in the firm’s name and the firm can’t pay, the supplier can go after Ana’s house, though she never met the supplier.' },
      { say: 'Usually a creditor tries the firm’s own assets first. When they run out, it may collect the rest from any one partner.' },
      {
        check: {
          ask: 'Dee and Eli run a food truck, splitting profit, nothing in writing. Eli signs a $9,000 grill loan for the truck. It fails. Who can the bank pursue?',
          replies: ['Only Eli, who signed', 'Only the truck, as a separate person', 'The firm, and either partner’s personal assets', 'No one — unwritten partnerships cannot borrow'],
          right: 2,
          why: 'Eli bound the partnership as its agent, and each partner is jointly and severally liable. The bank may reach Dee’s own assets, though she may seek contribution from Eli afterward.',
        },
      },
      { say: 'Two relatives exist. In a limited partnership, a limited partner’s risk is capped at what he invested, but a general partner still carries it all.' },
      { say: 'In a limited liability partnership, the partners are generally shielded from the firm’s debts too, though states differ on how far.' },
      {
        say: 'Most new small businesses choose a newer form: the limited liability company, or LLC. It shields owners and keeps a partnership’s flexibility.',
        board: {
          title: 'The LLC',
          lines: [
            'Formed by filing articles of organization with a state',
            'Owners are members; limited liability for the firm’s debts',
            'Run by the operating agreement, then the state’s LLC act',
            'Member-managed, or manager-managed',
            'Taxed by default as a pass-through, not at the firm level',
          ],
        },
      },
      { say: 'The operating agreement is the LLC’s rulebook: who votes, who gets paid, how someone exits. LLC law gives wide freedom, so the paper matters.' },
      { say: 'Member-managed means the owners run it. Manager-managed means they choose managers, who may even be outsiders.' },
      { say: 'Taxes: a partnership pays no income tax itself. Profit passes through to the partners’ returns. A multi-owner LLC is taxed the same way by default.' },
      { say: 'A one-owner LLC is simply ignored for income tax: the owner reports the profit directly.' },
      {
        check: {
          ask: 'Two classmates form an LLC, filing articles in their state. A supplier is unpaid. Are the members personally liable for the debt?',
          replies: ['Yes — all owners always are', 'Generally no — only the LLC’s assets are at risk, unless they guaranteed it', 'Yes, but only the one who signed', 'No — LLCs cannot be sued'],
          right: 1,
          why: 'Limited liability shields the members’ personal assets from the LLC’s debts. A personal guarantee, or their own wrongdoing, is a separate matter. The LLC itself can be sued.',
        },
      },
      {
        lab: {
          title: 'Four cards, four forms',
          at: 0,
          intro: 'Come to the demonstration table. I’ve set out four cards. You decide which form fits each founder and what the law will say.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'Ana and Ben sell candles, split profits and keep no papers. What did they form?',
              replies: ['A general partnership, by their conduct', 'Nothing — they never filed', 'An LLC, automatically'],
              right: 0,
              why: 'Co-owners carrying on a business for profit form a general partnership with no filing. That is the surprise. They also carry unlimited personal liability.',
            },
            {
              do: 'Read the second card',
              ask: 'Ana put in $60,000, Ben $40,000, no agreement. The firm earns $50,000. What is Ben’s share by default?',
              replies: ['$20,000, matching his contribution', '$25,000, an equal share', '$40,000, all the profits left'],
              right: 1,
              why: 'RUPA’s default is an equal share of profits whatever each put in. The partners can agree differently, and should. A written deal says it before there is a fight.',
            },
            {
              do: 'Turn over the third card',
              see: 'A note: “Cara wants to protect her house from the shop’s debts and wants the founders taxed on profit directly.” The LLC, filed with the state, with a pass-through default, fits both aims.',
            },
            {
              do: 'Read the fourth card',
              ask: 'Cara’s LLC owes a bank $50,000. Cara personally guaranteed the loan in writing. Is her house at risk?',
              replies: ['No — an LLC always protects the owners', 'Yes — she promised to pay it herself, so the guarantee binds her', 'Only if the LLC was never filed'],
              right: 1,
              why: 'Limited liability protects against the LLC’s debts, not against promises the owner made herself. Small-business loans often come with personal guarantees for this reason.',
            },
          ],
          record: 'In your own words: why is a handshake business risky for the owners, and what does filing an LLC change?',
          after: 'Partnership by accident, LLC by choice. Many founders get the paperwork wrong before they get the product right.',
        },
      },
      {
        solve: {
          title: 'Who bears the loss?',
          prompt: 'Two partners, Jo and Kim, share profits and losses equally by default. Their firm loses $30,000 and owes $30,000 to a supplier, with no assets left. The supplier collects all of it from Jo. How much can Jo then recover from Kim?',
          answer: 15000,
          unit: 'dollars',
          hints: [
            'Losses follow profit shares, and by default each partner has an equal share, one half.',
            'Jo paid all $30,000, but her fair share of the loss is half. The rest she can recover from Kim.',
          ],
          solution: 'The loss is $30,000, shared equally: $15,000 each. Jo paid $30,000, so she can seek $30,000 − $15,000 = $15,000 in contribution from Kim.',
          after: 'The creditor may pick the partner it can reach. The partners sort it out between themselves afterward.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend wants to start a business with another friend with no paperwork. What risks do you point out?',
          look: ['partnership', 'personal', 'liable', 'agreement', 'LLC'],
          model: 'With no paperwork it is probably a general partnership. Each partner is an agent and is personally liable for all the debts, and the default rules on profit and control may not be what they wanted. A written agreement, or an LLC, is better.',
        },
      },
    ],
    recap: [
      'A general partnership forms by conduct, when co-owners run a business for profit. Each partner is an agent and personally liable.',
      'RUPA’s defaults give equal management and equal profit shares, and losses follow profits. The agreement comes first.',
      'An LLC forms by filing, shields members from the firm’s debts, runs by an operating agreement, and is by default taxed as a pass-through.',
    ],
    words: [
      { term: 'general partnership', means: 'two or more co-owners carrying on a business for profit; formed by conduct, not by filing' },
      { term: 'RUPA', means: 'the Revised Uniform Partnership Act, most states’ default rules for partnerships' },
      { term: 'joint and several liability', means: 'each partner can be made to pay the whole debt, then seek contribution from the others' },
      { term: 'contribution', means: 'the right to be repaid by a co-obligor for more than your fair share' },
      { term: 'LLC', means: 'limited liability company: a firm formed by filing, with limited liability and flexible rules' },
      { term: 'operating agreement', means: 'the written rules of an LLC: voting, profit, management and exit' },
      { term: 'pass-through taxation', means: 'profit taxed on the owners’ returns, not at the firm level' },
    ],
    homework: {
      deed: 'Sketch a one-page agreement for two people starting a business',
      how: 'Imagine two friends starting a small business. On one page, write who puts in what, how profit is split, who decides what, and what happens if one wants out. Then circle where it differs from the default rules. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law401-3',
    title: 'Corporations: shareholders, directors and officers',
    minutes: 14,
    goals: [
      'Say who owns, who oversees and who runs a corporation',
      'Explain what shareholders can vote on and what rights they have',
      'Compare a C corporation and an S corporation, and use cumulative voting',
    ],
    steps: [
      {
        say: 'Today the corporation: the form behind most big companies. Its key feature is that three groups of people play three different roles.',
        board: {
          title: 'LAW 401 · Lesson 3: The Corporation',
          lines: [
            'A separate legal person, formed by filing with a state',
            'Shareholders own it',
            'Directors oversee it',
            'Officers run it day to day',
            'Rules: the statute, the articles, the bylaws',
          ],
        },
      },
      { say: 'A corporation is a legal person of its own. It owns property, signs contracts, sues and gets sued, and it goes on if its owners die or sell.' },
      { say: 'It begins by filing articles of incorporation, also called a certificate, with a state.' },
      { say: 'Many companies choose Delaware, whose courts are expert in corporate law.' },
      {
        say: 'Think of a pyramid. Shareholders sit at the base and elect the directors. The directors hire the officers, who run the business.',
        board: {
          title: 'Who does what',
          lines: [
            'Shareholders: own shares, elect directors, vote on big changes',
            'Board of directors: sets direction, hires and watches officers',
            'Officers: CEO, president, treasurer; run daily affairs',
            'Bylaws: the internal rules for meetings and offices',
          ],
        },
      },
      { say: 'Shareholders don’t run the business. They vote on a short list: directors, and big changes like a merger or selling most of the assets.' },
      { say: 'They also have rights: to inspect the books for a proper purpose, to sue for the company, and to share in dividends if the board declares any.' },
      { say: 'That last one is a derivative suit. The company was harmed, say by a director’s theft, and the company won’t sue, so a shareholder sues on its behalf.' },
      {
        check: {
          ask: 'A shareholder who owns 40% of a company demands to pick the new product line. Can she?',
          replies: ['Yes — owners decide everything', 'Yes, if she holds over 25%', 'No — the board and officers run the business; she votes for directors', 'No — shareholders may not vote at all'],
          right: 2,
          why: 'Control sits with the board and officers. A large shareholder has real influence through her vote for directors, but she cannot personally choose the product line.',
        },
      },
      {
        say: 'Directors act as a group, at a meeting with a quorum, not as individuals. A director alone can’t bind the corporation; officers do the acting.',
      },
      {
        say: 'Shareholders elect the directors, and there are two ways to count the votes.',
        board: {
          title: 'Electing directors',
          lines: [
            'Straight voting: each share gets one vote per seat',
            '  the majority holder wins every seat',
            'Cumulative voting: all votes may go to one candidate',
            '  helps minority holders win a seat (if the state allows)',
            'Shares to guarantee a seat = shares ÷ (seats + 1), +1',
          ],
        },
      },
      { say: 'Say 1,000 shares elect three directors. With straight voting, a holder of 501 shares wins all three seats.' },
      { say: 'With cumulative voting, a holder gets votes equal to shares times seats and may pile them on one candidate. It gives a minority a voice.' },
      { say: 'In the formula, drop any fraction first, then add one. The “+1” is what makes the seat certain, not just possible.' },
      {
        say: 'Taxes shape the choice too. A regular C corporation pays tax on its profits, and shareholders pay again on dividends. That is double taxation.',
        board: {
          title: 'C corporation vs S corporation',
          lines: [
            'C corp: taxed at the firm level, then dividends taxed again',
            'S corp: a tax election; profit passes through to owners',
            'S limits: 100 shareholders or fewer, one class of stock,',
            '  eligible owners (U.S. individuals, certain trusts)',
            'It is a tax status, not a different kind of company',
          ],
        },
      },
      {
        check: {
          ask: 'A small company’s lawyer says, “Elect S status.” What does that change?',
          replies: ['It makes the owners personally liable', 'It turns the company into a partnership', 'It makes profit pass through to the owners’ own tax returns', 'It removes the board'],
          right: 2,
          why: 'S status is a tax election. The company is still a corporation with limited liability, a board and officers. Profit and loss pass through and are taxed on the owners’ returns.',
        },
      },
      {
        lab: {
          title: 'Who may decide?',
          at: 0,
          intro: 'Come to the demonstration table. Three decisions are written on tags. Say who makes each one: the shareholders, the board or the officers.',
          steps: [
            {
              do: 'Pick up the first tag',
              ask: '“Rent a bigger stockroom for the shop.” Who decides, ordinarily?',
              replies: ['The shareholders, by vote', 'The officers, as part of daily business', 'A court'],
              right: 1,
              why: 'Ordinary daily decisions belong to the officers, within what the board has set. Shareholders aren’t asked about stockrooms.',
            },
            {
              do: 'Pick up the second tag',
              ask: '“Sell nearly all the company’s assets to a rival.” Who must approve?',
              replies: ['Just the CEO', 'The board, and usually the shareholders too', 'No one — assets are the company’s'],
              right: 1,
              why: 'Selling substantially all assets is a fundamental change. Statutes generally require board approval and a shareholder vote. Owners get a say when the whole business is on the line.',
            },
            {
              do: 'Ask Rosalind what she can certify',
              see: 'Rosalind smiles. “I can notarize the secretary’s signature on a stock certificate or a bylaws page, so people know who signed. Whether the board had the power is a different question.”',
            },
            {
              do: 'Pick up the third tag',
              ask: 'A shareholder with 30% of the shares wants to pay herself a dividend. Can she?',
              replies: ['Yes — she owns the shares', 'No — dividends are declared by the board', 'Yes, if the officers agree'],
              right: 1,
              why: 'Shareholders have no right to a dividend until the board declares one. Boards are given wide discretion, subject to legal limits on paying out when a company is insolvent.',
            },
          ],
          record: 'In your own words: why does a corporation have owners, a board and officers instead of just owners running things?',
          after: 'Three roles, three powers. Keep them apart in your head and corporate cases get much easier.',
        },
      },
      {
        solve: {
          title: 'Winning one seat',
          prompt: 'A corporation has 1,000 shares outstanding and elects 3 directors by cumulative voting. Using the formula shares ÷ (seats + 1) + 1, what is the fewest shares a holder needs to be sure of electing one director?',
          answer: 251,
          unit: 'shares',
          hints: [
            'For one seat the formula is total shares ÷ (directors + 1), then add one. Directors: 3, so divide by 4.',
            '1,000 ÷ 4 = 250. Add one: with 251 shares she cannot be shut out.',
          ],
          solution: 'With 3 seats open, divide 1,000 by (3 + 1) = 250, then add one: 251 shares. She has 753 of 3,000 votes. The others hold 2,247 votes, but pushing her out would take three rivals with 754 or more each, which is 2,262. Her candidate wins a seat.',
          after: 'The same shares can win nothing under straight voting, which is why minority holders ask for cumulative voting.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: who owns a corporation, who oversees it and who runs it?',
          example: 'Shareholders own it and elect the board. The board oversees and hires the officers. The officers run the business each day.',
        },
      },
    ],
    recap: [
      'A corporation is a separate legal person formed by filing. Shareholders own it, the board oversees it and officers run it.',
      'Shareholders vote on directors and big changes, and may inspect books and sue derivatively. Dividends are declared by the board.',
      'A C corporation is taxed twice. An S election passes profit through to owners. Cumulative voting helps minority holders win a seat.',
    ],
    words: [
      { term: 'corporation', means: 'a legal person formed by filing with a state, owned by shareholders and run through a board' },
      { term: 'articles of incorporation', means: 'the document filed to create a corporation' },
      { term: 'bylaws', means: 'a corporation’s internal rules for meetings, offices and voting' },
      { term: 'derivative suit', means: 'a shareholder’s lawsuit on behalf of the company for harm done to it' },
      { term: 'cumulative voting', means: 'a way to elect directors that lets a holder put all her votes on one candidate' },
      { term: 'C corporation', means: 'a corporation taxed on its own profit, with dividends taxed again' },
      { term: 'S corporation', means: 'a corporation that elects pass-through taxation, with limits on owners and stock' },
    ],
    homework: {
      deed: 'Look up one public company’s board and officers',
      how: 'Pick a public company you know. On its website’s investor page or its annual proxy statement, find who the directors are, who the CEO is, and one thing shareholders voted on. Write three lines. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law401-4',
    title: 'Fiduciary duties and piercing the corporate veil',
    minutes: 14,
    goals: [
      'Apply the duties of care and loyalty to a director’s conduct',
      'Explain the business judgment rule and when it does not protect',
      'Say when a court pierces the corporate veil, and when it does not',
    ],
    steps: [
      {
        say: 'Last lesson gave the roles. Today the checks on them: what leaders owe the company, and when owners lose the corporate shield.',
        board: {
          title: 'LAW 401 · Lesson 4: Duties and the Veil',
          lines: [
            'Fiduciary: trusted with another’s interests',
            'Duty of care: be informed, be careful',
            'Duty of loyalty: no self-dealing',
            'Business judgment rule: courts don’t second-guess honest choices',
            'Piercing the veil: owners lose their shield',
          ],
        },
      },
      { say: 'A fiduciary is trusted to act for another’s benefit. Agents, partners, directors and officers all are, and the law holds them to a high standard.' },
      {
        say: 'Two duties do most of the work. The duty of care asks how carefully you decide. The duty of loyalty asks whose interest you serve.',
        board: {
          title: 'The two duties',
          lines: [
            'Care: act as a reasonably prudent person would,',
            '  in good faith, informed about the decision',
            'Loyalty: put the company first, not yourself',
            '  no self-dealing, no stealing its opportunities',
          ],
        },
      },
      { say: 'Care is about process. A director should read the materials, ask questions and rely on reports in good faith.' },
      { say: 'In Smith v. Van Gorkom (Delaware, 1985), directors approved a company’s sale after a short meeting. The court held they had breached the duty of care.' },
      { say: 'Loyalty is about conflict. A director who sells the company a building is on both sides. It can stand if disclosed and approved by others, or fair.' },
      { say: 'The corporate opportunity doctrine is a loyalty rule: a director who learns of a chance that belongs to the firm must offer it first.' },
      {
        check: {
          ask: 'At a board meeting, a director learns a building by the plant is for sale, just the space the company wants. She quietly buys it. What is this?',
          replies: ['A care problem — she bought too fast', 'No problem — she used her own money', 'A loyalty problem — she took a corporate opportunity', 'A tax problem only'],
          right: 2,
          why: 'The chance came to her as a director and was one the company wanted. She had to disclose it and give the company a chance first. Using her own money doesn’t cure it.',
        },
      },
      {
        say: 'Boards need freedom to take risks. So courts presume directors acted informed, in good faith and for the company: the business judgment rule.',
        board: {
          title: 'Business judgment rule',
          lines: [
            'Presumption: informed, good faith, honest belief',
            'A bad result alone is not a breach',
            'Lost if: conflict of interest, bad faith, fraud,',
            '  or a decision made with no real information',
            'Then courts look harder; for a conflict, the deal must be fair',
          ],
        },
      },
      { say: 'A product flops, a factory goes in the wrong city: directors aren’t liable for being wrong, only for being careless or disloyal.' },
      { say: 'Many states, Delaware among them, let a company’s articles shield directors from money damages for care breaches, never for disloyalty or bad faith.' },
      {
        say: 'Now the veil. Normally a corporation’s debts are its own. If it fails, creditors take its assets and stop. Sometimes a court sets that aside.',
        board: {
          title: 'Piercing the corporate veil',
          lines: [
            'Normally: owners are not liable for the firm’s debts',
            'A court may pierce the veil if the firm is the owner’s alter ego',
            'Signs: no capital, mixed funds, no formalities, fraud',
            'Rare, and fact-heavy; the owner must have abused the form',
          ],
        },
      },
      { say: 'Courts pierce when the form is used to cheat or to dodge a debt unfairly. The same idea reaches LLCs. Plain bad luck in business is not a reason.' },
      {
        check: {
          ask: 'A corporation fails, owing a supplier $20,000. The owner kept it properly funded and separate. Can the supplier reach the owner’s house?',
          replies: ['Yes — the owner of a failed firm always pays', 'No — the veil stays; the owner treated the firm as a real separate business', 'Yes — any unpaid debt pierces the veil', 'Only if the owner is a doctor'],
          right: 1,
          why: 'Limited liability is the rule, and failure alone doesn’t break it. Piercing needs an abuse: thin capital, mixed funds, sham formalities or fraud. This owner did things right.',
        },
      },
      {
        code: {
          title: 'Advise the supplier',
          kind: 'write',
          prompt: 'Rina’s one-person company, Rina’s Roofing Inc., owes you $15,000 and has no money. Rina pays her rent from the company account, never held a meeting, and put in no capital. In three to five sentences, say whether a court might pierce the veil and why.',
          starter: 'Rina’s company owes me, so Rina must pay.',
          tests: [
            { name: 'Mentions piercing the veil or alter ego', uses: 'pierc|alter ego|veil', flags: 'i' },
            { name: 'Mentions mixed funds or personal spending', uses: 'commingl|mixed|personal|own rent|her rent', flags: 'i' },
            { name: 'Mentions little or no capital', uses: 'capital|underfund|no money|funded', flags: 'i' },
            { name: 'Says a court is not sure to pierce', uses: 'might|may|could|not certain|rare|depends|unlikely to|hard', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '30 to 120 words', words: [30, 120] },
          ],
          hints: [
            'Name the idea: piercing the veil, or treating the company as Rina’s alter ego. Then list the facts that support it.',
            'The facts: no capital, her rent paid from the company account, no meetings. Add that a court decides, and that piercing is rare.',
          ],
          solution: 'I could ask a court to pierce the veil and treat the company as Rina’s alter ego. She put in no capital and mixed company money with her own by paying her rent from its account. She also ignored corporate formalities. Courts pierce only rarely, so I could not be sure of winning.',
          review: 'A good answer names piercing/alter ego, uses at least two of the facts (no capital, commingling, no formalities), and says a court decides and piercing is rare. Bonus for noting fraud or injustice.',
          after: 'That is an issue spot in miniature: the rule, the facts, the honest caveat.',
        },
      },
      {
        lab: {
          title: 'Two directors on the table',
          at: 0,
          intro: 'Come to the demonstration table. Two board minutes are laid out. Read each, then say which rule decides it.',
          steps: [
            {
              do: 'Read the first minutes',
              ask: 'The board, after reading reports and hearing advice, approved a plant in a new state. It lost money. Are the directors liable?',
              replies: ['Yes — any loss is a breach', 'No — the business judgment rule protects an informed, honest choice', 'Yes — the plant was a risk'],
              right: 1,
              why: 'They were informed, acted in good faith, and had no conflict. A bad result alone is not a breach, and courts won’t second-guess it.',
            },
            {
              do: 'Read the second minutes',
              ask: 'The board bought a warehouse owned by the chair for far above its value, after he led the vote. What is the issue?',
              replies: ['Care — they didn’t read enough', 'Loyalty — a self-interested deal that is subject to a fairness test', 'Nothing — boards may buy anything'],
              right: 1,
              why: 'The chair stood on both sides. The business judgment rule is lost for a conflicted deal, and the directors must show it was fair or properly approved by disinterested people.',
            },
            {
              do: 'Check what a notary adds here',
              see: 'Rosalind lifts her stamp. “Nothing about fairness. I can certify who signed the minutes, not whether the deal was honest. For that you need a court, and good records.”',
            },
          ],
          record: 'In your own words: what is the difference between a bad decision and a breach of duty?',
          after: 'Wrong is allowed. Careless, conflicted and dishonest are not. That is the line the business judgment rule draws.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “I formed an LLC, so I can never be personally liable.” What do you tell him?',
          look: ['personal', 'guarantee', 'veil', 'liable', 'commingle', 'wrong'],
          model: 'An LLC usually protects him from the business’s debts, but not from a debt he personally guaranteed or a wrong he committed himself. A court may also pierce the veil if he mixes funds, starves it of capital or ignores formalities.',
        },
      },
    ],
    recap: [
      'Directors and officers owe duties of care (be informed and careful) and loyalty (no self-dealing, no taking the company’s opportunities).',
      'The business judgment rule presumes honest, informed choices. It is lost for conflicts, bad faith, fraud or decisions made without information.',
      'Courts pierce the veil rarely, when the owner abuses the form: thin capital, mixed funds, ignored formalities, fraud. It applies to LLCs too.',
    ],
    words: [
      { term: 'fiduciary', means: 'a person trusted to act in another’s interest, who owes duties of care and loyalty' },
      { term: 'duty of care', means: 'the duty to be informed and act as a reasonably prudent person would' },
      { term: 'duty of loyalty', means: 'the duty to put the company’s interest above your own' },
      { term: 'business judgment rule', means: 'the presumption that directors acted informed, in good faith and honestly' },
      { term: 'self-dealing', means: 'a fiduciary dealing with the company on his own side of the deal' },
      { term: 'corporate opportunity', means: 'a business chance belonging to the company, which a director may not take for himself' },
      { term: 'piercing the veil', means: 'a court holding owners personally liable because they abused the corporate form' },
      { term: 'alter ego', means: 'a company so mixed with its owner that the law treats them as one' },
    ],
    homework: {
      deed: 'Read one real veil-piercing or fiduciary case summary',
      how: 'Search a free legal site for a plain summary of a veil-piercing or director-duty case, such as Smith v. Van Gorkom. Write what happened, the rule, and the result, three lines each. 25 minutes.',
      link: 'https://www.law.cornell.edu/wex/piercing_the_corporate_veil',
    },
  },
];

export const EXAM = [
  {
    ask: 'A manager tells a vendor, “I’m authorized to sign for the company,” but the owner never said so and did nothing to suggest it. Is the owner bound by his signature?',
    replies: ['Yes — he said he was authorized', 'No — an agent’s own claim cannot create apparent authority', 'Yes — vendors may rely on any title', 'Only if the vendor paid first'],
    right: 1,
    why: 'Apparent authority comes from the principal’s conduct. A claim by the agent alone creates none. The vendor’s remedy is against the person who made the false claim.',
  },
  {
    ask: 'A company’s driver, on the clock and making a delivery, runs a red light and injures a cyclist. Who may the cyclist sue?',
    replies: ['Only the driver', 'Only the company', 'No one — it was an accident', 'The driver and, as employer, the company'],
    right: 3,
    why: 'The driver is liable for his own negligence, and the employer is vicariously liable under respondeat superior for torts within the scope of employment. The cyclist may sue both.',
  },
  {
    ask: 'Two friends sell furniture together and split profits, with no filing and no written deal. One orders a $12,000 shipment the business cannot pay for. What is the supplier’s best position?',
    replies: ['It can reach either friend’s personal assets', 'It can only reach the one who ordered', 'It has no claim because nothing was filed', 'It can claim only the business’s goods'],
    right: 0,
    why: 'They formed a general partnership by conduct. Each partner is an agent, and liability is joint, several and personal, so the supplier may collect from either one.',
  },
  {
    ask: 'Three people form an LLC by filing articles. A member’s own reckless driving injures someone while on LLC business. What does limited liability do for her?',
    replies: ['It protects her from the LLC’s debts, not from liability for her own wrong', 'It protects her from every claim', 'It protects the injured person', 'It makes the LLC a partnership'],
    right: 0,
    why: 'Limited liability shields members from the company’s debts. It does not excuse a member’s own tort. She is personally responsible for her own negligence.',
  },
  {
    ask: 'In a corporation with no special rules, who elects the directors?',
    replies: ['The officers', 'The shareholders', 'The state', 'The directors elect themselves forever'],
    right: 1,
    why: 'Shareholders elect the board. The board then picks the officers. Shareholders own the company but do not run it day to day.',
  },
  {
    ask: 'A company has 800 shares and elects four directors by cumulative voting. By the formula shares ÷ (seats + 1) + 1, how many shares guarantee a holder one seat?',
    replies: ['161', '201', '401', '801'],
    right: 0,
    why: '800 ÷ (4 + 1) = 160, plus one is 161. With 161 shares she has 644 of 3,200 votes. The others hold 2,556 votes, and pushing her out would take four rivals with 645 or more each, which is 2,580.',
  },
  {
    ask: 'A board, after reading reports and getting advice, rejects a merger offer. The stock later rises, and a shareholder sues. What likely happens?',
    replies: ['The directors lose, since the price went up', 'The case goes to trial automatically', 'The business judgment rule protects the informed, honest decision', 'The directors must buy the shares'],
    right: 2,
    why: 'The directors were informed, in good faith and had no conflict. A decision that looks wrong later is not a breach, and courts do not second-guess it.',
  },
  {
    ask: 'A CEO has her company rent a building she secretly owns at twice the market rent, and she hides it from the board. Which duty is mainly at stake?',
    replies: ['Care', 'Candor to the court', 'Loyalty', 'The statute of frauds'],
    right: 2,
    why: 'Self-dealing with hidden interest is the core of the duty of loyalty. The deal could stand if disclosed and approved or entirely fair, but hiding it breaks the duty.',
  },
  {
    ask: 'A corporation owned by one person has no assets, no records, and its bank account pays her mortgage. It cannot pay a $10,000 debt. Which doctrine may a creditor use?',
    replies: ['Respondeat superior', 'Promissory estoppel', 'Piercing the corporate veil', 'Cumulative voting'],
    right: 2,
    why: 'Thin capital, mixed funds and ignored formalities are classic signs the company is its owner’s alter ego, and a court may then hold her personally liable.',
  },
  {
    ask: 'Which statement about S corporations is right?',
    replies: ['An S election removes limited liability', 'It makes the company a partnership under state law', 'It requires a public stock offering', 'It is a tax election that passes profit through to the owners'],
    right: 3,
    why: 'S status is a tax election. The company remains a corporation with limited liability. Profit and loss are reported on the owners’ own returns, subject to limits on number and type of owners.',
  },
];

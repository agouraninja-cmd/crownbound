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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law401-5',
    title: 'Practice: agency on harder facts',
    minutes: 13,
    goals: [
      'Run four agency questions on a messy set of facts',
      'Say how a business ends a fired agent’s apparent authority',
      'Say when an agent who signs for a hidden principal is personally bound',
    ],
    steps: [
      {
        say: 'Unit one taught you the rules. Unit two is practice. Real facts come out of order, so I run every agency problem through four questions.',
        board: {
          title: 'LAW 401 · Lesson 5: Four agency questions',
          lines: [
            '1. Who is the principal, and who is the agent?',
            '2. What authority: actual, apparent, or none?',
            '3. If none, did the principal ratify it?',
            '4. Who else is liable: the agent himself?',
          ],
        },
      },
      { say: 'Today the facts get harder: a fired buyer still placing orders, a principal kept secret, and an agent who signed his own name.' },
      { say: 'Here is our case. Marisol owns Greenway Landscaping. For three years her buyer, Theo, ordered plants and stone from nurseries on credit.' },
      { say: 'On June 1 she fires him for padding orders. Over the next week he places four more orders in Greenway’s name. Which bind her?' },
      {
        say: 'Firing ends actual authority at once. Apparent authority lasts as long as an outsider may still reasonably believe he has it.',
        board: {
          title: 'Ending apparent authority',
          lines: [
            'Actual authority ends when the principal says so',
            'Apparent authority lasts while belief stays reasonable',
            'Tell every supplier who dealt with him, directly',
            'Close his accounts, logins, cards and the company email',
            'Keep a copy of every notice you sent',
          ],
        },
      },
      { say: 'A supplier who never dealt with Theo and knew nothing of Greenway has no belief to protect. Marisol did nothing to make it trust him.' },
      {
        check: {
          ask: 'Marisol emailed nursery A on June 2 that Theo was gone. On June 5 Theo orders from A in Greenway’s name. Is she bound?',
          replies: ['Yes — A has dealt with Theo for years', 'No — A was told, so its belief is no longer reasonable', 'Yes — firing never ends authority', 'Only if Theo signs in ink'],
          right: 1,
          why: 'Notice kills apparent authority. Once A knew Theo was gone, it could not reasonably rely on him. A’s claim is against Theo.',
        },
      },
      {
        solve: {
          title: 'What does Greenway owe?',
          prompt: 'After firing Theo, Marisol told nursery A. Theo then ordered: $1,200 from A; $900 from B, a supplier of years who was never told; $2,400 from C, a new seller who had never heard of Greenway and took Theo’s word; $600 from D, another old supplier who was never told. How many dollars of these orders bind Greenway?',
          answer: 1500,
          unit: 'dollars',
          accept: ['$1,500', '1500.00'],
          hints: [
            'Only suppliers who dealt with Theo before, and were never told, still have a reasonable belief.',
            'That is B and D. Add their two orders.',
          ],
          solution: 'A was told, so no apparent authority: $0. C never dealt with Greenway, so Marisol created no belief: $0. B and D were long-time suppliers who were never told: $900 + $600 = $1,500.',
          after: 'Two emails would have saved Marisol $1,500. That is why a termination checklist exists.',
        },
      },
      {
        say: 'Next, the hidden principal. How much the outsider knows about the principal decides whether the agent is a party to the deal.',
        board: {
          title: 'How much did the outsider know?',
          lines: [
            'Disclosed: knows the principal by name → agent not a party',
            'Unidentified: knows there is one, not who → agent is a party too',
            'Undisclosed: thinks the agent acts alone → agent is a party',
            'In all three, an authorized deal binds the principal',
          ],
        },
      },
      { say: 'A developer may send a buyer to purchase lots quietly, so prices don’t jump. That is an undisclosed principal, and it is legal.' },
      { say: 'The seller can hold the buyer to the contract. Once the developer is revealed, the seller can hold the developer too.' },
      { say: 'The lesson for every agent is the same: sign in the company’s name, and show your role. Otherwise you may be signing for yourself.' },
      {
        check: {
          ask: 'Theo, still employed, signs an order “Theo Park” with no company named. The seller knows he buys for some firm, not which. Who is bound?',
          replies: ['Only Greenway', 'Only Theo', 'Greenway, and Theo personally as well', 'Neither — the signature is defective'],
          right: 2,
          why: 'Greenway is an unidentified principal, bound because Theo had authority. Because the seller did not know whom he served, Theo is a party to the contract too.',
        },
      },
      {
        say: 'Last, the worker question again. The mistake people make most is trusting the label on the contract instead of the facts.',
        board: {
          title: 'Employee or contractor: common slips',
          lines: [
            'A contract that says “contractor” does not decide it',
            'Look at control of how, when and where the work is done',
            'Who supplies tools? Paid by the hour or by the job?',
            'Wrong label: back taxes, wages, penalties, tort liability',
          ],
        },
      },
      { say: 'In the U.S. the IRS, the Department of Labor and each state use their own tests, so a worker can be an employee under one and not another.' },
      {
        code: {
          title: 'Close the door: a notice to suppliers',
          kind: 'write',
          prompt: 'Write Marisol’s short email to Greenway’s suppliers: Theo no longer works there, from what date he may not order or sign, and whom to contact instead.',
          starter: 'Hi, just letting you know about a change here.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Names Theo', uses: 'Theo' },
            { name: 'Says he is no longer authorized', uses: '(no longer|not) (authorized|permitted|allowed|able)' },
            { name: 'Gives a date', uses: '(June|effective|as of)' },
            { name: 'Says whom to contact', uses: '(contact|call|email|reach)' },
          ],
          hints: [
            'Lead with the fact: Theo Park no longer works for Greenway, as of June 1.',
            'Say he is no longer authorized to order or sign for Greenway, then give a name and a way to reach her.',
          ],
          solution: 'Dear suppliers,\n\nAs of June 1, Theo Park no longer works for Greenway Landscaping. He is no longer authorized to place orders, sign for deliveries or make any agreement for Greenway. Please do not accept orders from him. From now on, please contact me, Marisol Reyes, at 555-0142 or orders@greenway.example for all orders. Thank you for your years of good service.\n\nMarisol Reyes, Owner',
          review: 'Does it name the agent, end his authority plainly, give the date, and name a new contact?',
          after: 'Short and plain. Sent to every supplier on the list, that letter ends Theo’s apparent authority.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four agency questions in your own words, and add the one step a business should always take when an agent leaves.',
          example: 'Who is who? What authority? Ratified? Who else is liable? Step: tell every supplier he dealt with.',
        },
      },
      { say: 'Next time, the same drill for partnerships: dividing profit, paying a debt, and what happens when a partner leaves.' },
    ],
    recap: [
      'Run four questions: who is principal and agent, what authority, was it ratified, and who else is liable.',
      'Firing ends actual authority at once; apparent authority lasts until the outsiders who relied on the agent are told.',
      'An agent for an unidentified or undisclosed principal is a party to the deal himself. Sign in the company’s name and show your role.',
      'The label “contractor” does not decide the worker’s status. Control of the work does.',
    ],
    words: [
      { term: 'notice of termination', means: 'telling outsiders that an agent no longer acts for the principal, which ends apparent authority' },
      { term: 'disclosed principal', means: 'a principal the outsider knows of, by name' },
      { term: 'unidentified principal', means: 'a principal the outsider knows exists but cannot name; the agent is a party too' },
      { term: 'undisclosed principal', means: 'a principal the outsider does not know exists; the agent is a party to the deal' },
      { term: 'misclassification', means: 'treating an employee as an independent contractor, or the reverse' },
    ],
    homework: {
      deed: 'Write a one-page checklist for when an employee who buys for a business leaves',
      how: '1. Invent a small shop with one buyer who is leaving. 2. List every outsider and system that knew him: suppliers, bank, cards, logins, website. 3. Write one line each on how to tell or close it. 4. Save the page.',
      link: 'https://www.law.cornell.edu/wex/apparent_authority',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law401-6',
    title: 'Practice: partnership math and a partner who leaves',
    minutes: 14,
    goals: [
      'Apply the default rules for profit, losses, votes and pay',
      'Work out what one partner can claim from the others after paying a debt',
      'Say what happens when a partner leaves, and how an agreement changes it',
    ],
    steps: [
      {
        say: 'Last time, agency on hard facts. Today, partnerships, where the hard part is usually money and leaving. First, the default rules.',
        board: {
          title: 'LAW 401 · Lesson 6: Partnership defaults',
          lines: [
            'Profits shared equally, whatever each put in',
            'Losses shared the way profits are',
            'No salary for running the business',
            'Ordinary matters: majority · big changes: everyone',
            'A new partner comes in only if all agree',
          ],
        },
      },
      { say: 'These are RUPA’s defaults. They apply only when the partners never agreed otherwise, which is exactly the handshake business.' },
      { say: 'Case: Ana, Ben and Cal sell candles. Ana put in $60,000, Ben $30,000, and Cal puts in only his labor. No written deal.' },
      { say: 'The business earns $90,000 this year. Many people guess Ana gets the most, since she paid the most. The default says otherwise.' },
      {
        check: {
          ask: 'With no agreement, how is the $90,000 profit split among Ana, Ben and Cal?',
          replies: ['$60,000, $30,000 and nothing', '$30,000 each', 'Ana decides, as the largest investor', 'It stays in the business by law'],
          right: 1,
          why: 'Profits are shared equally by default. Each partner’s capital is tracked in a capital account and repaid on winding up, but it does not change the profit share.',
        },
      },
      {
        say: 'Now a loss. Remember: each partner is personally liable for all the firm’s debts. But between themselves, they share the loss.',
        board: {
          title: 'Paying a debt the firm cannot',
          lines: [
            'Creditor may collect the whole debt from any one partner',
            'Between partners, the loss is shared like profits',
            'The partner who paid seeks contribution from the rest',
            'If a partner cannot pay, the others cover her share',
          ],
        },
      },
      {
        solve: {
          title: 'Contribution after a debt',
          prompt: 'The candle business fails owing a supplier $45,000 and has nothing left. The supplier collects all $45,000 from Ana. With no agreement on sharing losses, how many dollars in total can Ana claim from Ben and Cal together?',
          answer: 30000,
          unit: 'dollars',
          accept: ['$30,000', '30000.00'],
          hints: [
            'Losses are shared like profits: equally among three partners.',
            'Each partner’s share is $45,000 ÷ 3 = $15,000. Ana paid all of it, so she is owed the other two shares.',
          ],
          solution: 'Equal shares: $45,000 ÷ 3 = $15,000 each. Ana paid $45,000, her own share is $15,000, so she can claim $15,000 from Ben and $15,000 from Cal: $30,000 in all.',
          after: 'The creditor’s rights and the partners’ rights are two separate questions. Keep them apart and the math is easy.',
        },
      },
      { say: 'A common mistake is to think a partner who pays can just walk away from the creditor. No: the creditor chooses whom to collect from.' },
      {
        say: 'Now leaving. A partner who leaves is dissociated. What follows depends on the kind of partnership and on the agreement.',
        board: {
          title: 'When a partner leaves',
          lines: [
            'Leaving = dissociation; rightful or wrongful',
            'At will, no agreement: notice to leave can end the business',
            'With an agreement: usually a buyout, the business goes on',
            'She stays liable for debts from before she left',
            'Tell outsiders: her apparent authority can linger',
          ],
        },
      },
      { say: 'A partnership with no fixed term is “at will.” A partner may leave any time. Leaving early from a fixed term breaks the agreement, and is wrongful.' },
      { say: 'Under RUPA a former partner’s apparent authority can last up to two years. Filing a statement of dissociation cuts it off after 90 days.' },
      { say: 'And the other side: a new partner joining an old firm risks only her investment for debts that came before her.' },
      {
        check: {
          ask: 'Cal leaves the business in March. In May a supplier sues over a debt from January. Is Cal liable?',
          replies: ['No — he had left', 'Yes — he stays liable for debts incurred while he was a partner', 'Only if he signed it', 'Only for half'],
          right: 1,
          why: 'Leaving does not erase old obligations. A January debt was a partnership debt while Cal was a partner, so he remains liable for it. Only later debts may be avoided by giving notice.',
        },
      },
      {
        lab: {
          title: 'Three votes at the candle stall',
          intro: 'Come to the demonstration table. Here are the minutes of three votes. Ana voted no each time. Tell me which votes carry.',
          steps: [
            {
              do: 'Read the first vote',
              ask: 'Ben and Cal vote to buy a new $800 tent for the market stall. Does it carry over Ana’s no?',
              replies: ['Yes — an ordinary matter needs a majority', 'No — every purchase needs all three'],
              right: 0,
              why: 'Buying a tent is in the ordinary course of selling at markets, so a majority decides.',
            },
            {
              do: 'Read the second vote',
              ask: 'Ben and Cal vote to turn the candle business into a restaurant. Does it carry?',
              replies: ['Yes — two of three is a majority', 'No — a change outside the ordinary course needs every partner'],
              right: 1,
              why: 'A new line of business is outside the ordinary course. By default it needs everyone’s consent.',
            },
            {
              do: 'Read the third vote',
              ask: 'Ben and Cal vote to admit Ben’s cousin as a fourth partner. Does it carry?',
              replies: ['Yes — a majority can admit anyone', 'No — a new partner needs all to agree'],
              right: 1,
              why: 'You choose your partners. By default no one is admitted without every partner’s consent.',
            },
            {
              do: 'Ask Rosalind whether she could fix this',
              see: 'Rosalind smiles. “I can stamp a signed partnership agreement. Write down your voting rules and sign it, and the defaults step aside.”',
            },
          ],
          record: 'In your own words: which decisions need a majority, and which need every partner?',
          after: 'Every one of those fights could be settled in advance by a page in a partnership agreement. That is your next skill.',
        },
      },
      {
        say: 'Notice the pattern: every default works for a business with no plan. A written agreement replaces them with the partners’ own rules.',
        board: {
          title: 'What a partnership agreement settles',
          lines: [
            'Profit and loss shares, and any salaries',
            'Which votes need a majority, and which need all',
            'How a partner leaves, and the buyout price',
            'How a new partner is admitted',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Your cousin says, “I put in most of the money, so I get most of the profit.” With no written agreement, what do you tell him?',
          look: ['equally', 'default', 'agreement', 'capital', 'profit'],
          model: 'With no agreement, partners share profits equally, whatever each invested. His money is tracked as capital and returned on winding up. If he wants a bigger share, the partners must agree to it, ideally in writing.',
        },
      },
      { say: 'Next time: choosing the entity. You will advise three founders on which form fits them, and run the tax numbers.' },
    ],
    recap: [
      'By default, partners share profits equally and losses the same way, get no salary, and decide ordinary matters by majority.',
      'A creditor may collect a whole firm debt from one partner, who then seeks contribution from the others for their shares.',
      'A departing partner stays liable for old debts; notice and a filed statement of dissociation end her lingering authority.',
      'A written agreement replaces the defaults: profit shares, votes, pay and a buyout when someone leaves.',
    ],
    words: [
      { term: 'default rule', means: 'a rule the law applies only when the parties have not agreed otherwise' },
      { term: 'capital account', means: 'a record of what each partner put in and is owed back' },
      { term: 'contribution', means: 'a paying partner’s right to recover the other partners’ shares of a loss' },
      { term: 'dissociation', means: 'a partner leaving the partnership' },
      { term: 'partnership at will', means: 'a partnership with no fixed term, which a partner may leave at any time' },
      { term: 'statement of dissociation', means: 'a public filing that a partner has left, which ends her apparent authority after 90 days' },
    ],
    homework: {
      deed: 'Write five default-rule answers for an imagined three-person partnership',
      how: '1. Invent three friends in business with unequal investments. 2. Write how profit, a loss, pay, a big change and a new partner are handled by default. 3. For each, write the rule you would rather agree in writing. 4. Save the page.',
      link: 'https://www.law.cornell.edu/wex/partnership',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law401-7',
    title: 'Practice: choosing the entity, and running the tax numbers',
    minutes: 14,
    goals: [
      'Match a business to a form by liability, control, tax and money-raising',
      'Work out the double tax on a C corporation’s profit',
      'Say what limited liability does not cover',
    ],
    steps: [
      {
        say: 'Today you choose. I will give you three real-looking businesses, and you match each to a form. Five questions decide it.',
        board: {
          title: 'LAW 401 · Lesson 7: Choosing the form',
          lines: [
            '1. How much can the business hurt someone, or owe?',
            '2. How many owners, and who runs it?',
            '3. How should profit be taxed?',
            '4. Will it raise money from investors?',
            '5. How much paperwork will the owners keep up?',
          ],
        },
      },
      {
        say: 'Here are the four forms side by side. You know each already; this is the comparison you will use with real founders.',
        board: {
          title: 'The forms at a glance',
          lines: [
            'Sole proprietorship: no filing · owner fully liable',
            'General partnership: no filing · each partner fully liable',
            'LLC: filing · limited liability · pass-through by default',
            'Corporation: filing · limited liability · C or S for tax',
          ],
        },
      },
      { say: 'Business one: Dana grooms dogs alone from a van. Business two: two friends start a moving company with two trucks and four workers.' },
      { say: 'Business three: three founders build a scheduling app. They plan to raise money from venture capital investors next year.' },
      { say: 'Dana could run as a sole proprietor. But a dog bite or a crash could reach her savings. Many in her place choose a one-member LLC.' },
      { say: 'The movers have trucks on highways and workers lifting pianos. Real risk, two owners, no investors yet: an LLC fits well.' },
      { say: 'The app founders are different. Venture investors almost always want a corporation, usually formed in Delaware, with shares they can buy.' },
      {
        check: {
          ask: 'The app founders want venture capital next year. Which form do investors most often expect?',
          replies: ['A general partnership', 'A sole proprietorship', 'A C corporation, often formed in Delaware', 'An S corporation with preferred stock'],
          right: 2,
          why: 'Venture funds buy preferred stock in C corporations. An S corporation allows only one class of stock and limits who may own it, so it does not fit a venture round.',
        },
      },
      {
        say: 'Now taxes. A C corporation pays tax on its profit. When it pays dividends, the shareholders pay tax again. That is double taxation.',
        board: {
          title: 'Two layers of tax',
          lines: [
            'C corporation: federal tax of 21% on its profit',
            'Dividends paid out: taxed again to shareholders',
            'Qualified dividends: often 15% federal (0, 15 or 20%)',
            'Pass-through (LLC, partnership, S corp): taxed once, to owners',
          ],
        },
      },
      {
        solve: {
          title: 'The double tax',
          prompt: 'A C corporation earns $100,000 profit. It pays the 21% federal corporate tax, then pays all that is left to its one shareholder as a dividend, taxed to her at 15%. Leaving out state taxes, how many dollars of federal tax are paid in all?',
          answer: 32850,
          unit: 'dollars',
          accept: ['$32,850', '32850.00'],
          hints: [
            'First the corporate tax: 21% of $100,000. Then the dividend is what is left.',
            'Corporate tax $21,000; dividend $79,000; 15% of $79,000 is $11,850. Add the two.',
          ],
          solution: 'Corporate tax: 0.21 × $100,000 = $21,000. Dividend: $100,000 − $21,000 = $79,000. Shareholder tax: 0.15 × $79,000 = $11,850. Total: $21,000 + $11,850 = $32,850, about 33% of the profit.',
          after: 'That second layer is why small, owner-run businesses often choose a pass-through. A growing startup often accepts it to raise money.',
        },
      },
      { say: 'A common slip is to think an S corporation is a different kind of company. It is a corporation, or an LLC, that made a tax election.' },
      { say: 'S status has limits: no more than 100 shareholders, one class of stock, and owners who are generally U.S. citizens or residents.' },
      {
        say: 'The biggest mistake founders make is thinking an LLC protects them from everything. It does not. Know its three gaps.',
        board: {
          title: 'What limited liability does not cover',
          lines: [
            'Your own wrongs: if you crash the truck, you are liable',
            'Debts you personally guarantee, like many first leases',
            'Abuse of the form: mixed money, no capital → veil pierced',
            'So: insurance, and a separate bank account',
          ],
        },
      },
      {
        check: {
          ask: 'One mover, a member of the LLC, drops a piano on a customer’s foot through his own carelessness. Who can the customer sue?',
          replies: ['Only the LLC', 'The LLC, and the member himself for his own negligence', 'No one — LLC members are immune', 'Only the other member'],
          right: 1,
          why: 'The LLC is liable for its worker’s tort, and every person is liable for his own negligence. Limited liability protects members from the company’s debts, not from what they themselves do.',
        },
      },
      { say: 'Insurance is the real shield for that risk. A form limits whose savings are reachable; insurance pays the claim.' },
      {
        code: {
          title: 'A note to the movers',
          kind: 'write',
          prompt: 'Write a short note to the two movers comparing a general partnership with an LLC for their business, and say which form fits and why. Mention what an LLC does not protect.',
          starter: 'You should form an LLC.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the LLC', uses: 'LLC' },
            { name: 'Mentions the partnership', uses: 'partnership' },
            { name: 'Speaks of liability', uses: 'liab' },
            { name: 'Names a gap: insurance, a guarantee or your own acts', uses: '(insurance|guarant|your own)', flags: 'i' },
          ],
          hints: [
            'Start with the risk: trucks and heavy lifting. A general partnership would put each owner’s savings behind every debt.',
            'Then the LLC: limited liability, taxed once by default. Close with the gaps: their own acts, guarantees, and why they need insurance.',
          ],
          solution: 'Your business moves heavy things on public roads, so it carries real risk. If you stay a general partnership, each of you is personally liable for every business debt and claim. An LLC fits better: once filed, it protects your personal savings from the company’s debts, and by default its profit is taxed once, on your own returns. It does not protect you from your own careless acts or from a lease you guarantee personally. So also buy good liability and vehicle insurance, and keep a separate business bank account.',
          review: 'Does it compare the two forms on liability and tax, choose one with a reason, and name at least one gap in limited liability?',
          after: 'A clear comparison and an honest limit. A lawyer in a small practice writes notes like that every week.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five questions for choosing a form, and answer them for a business you would like to start.',
          example: 'Risk: low. Owners: me. Tax: once. Investors: none. Paperwork: little. → a one-member LLC.',
        },
      },
      { say: 'Next time: duties and the veil, on harder facts, the way a court actually weighs them.' },
    ],
    recap: [
      'Choose a form by five questions: risk, owners and control, tax, raising money, and paperwork.',
      'A C corporation’s profit is taxed twice: 21% federal at the company, then again on dividends. Pass-throughs are taxed once.',
      'An S corporation is a tax election, with limits: at most 100 shareholders, one class of stock.',
      'Limited liability does not cover your own wrongs, personal guarantees or abuse of the form. Insurance covers the claims.',
    ],
    words: [
      { term: 'double taxation', means: 'a C corporation’s profit taxed once at the company and again when paid out as dividends' },
      { term: 'pass-through', means: 'a business whose profit is taxed only on its owners’ own returns' },
      { term: 'dividend', means: 'a share of a corporation’s profit paid to its shareholders' },
      { term: 'personal guarantee', means: 'an owner’s own promise to pay a business debt if the business does not' },
      { term: 'venture capital', means: 'money invested in young, fast-growing companies in exchange for shares' },
      { term: 'preferred stock', means: 'shares with extra rights, such as being paid back first, often sold to investors' },
    ],
    homework: {
      deed: 'Fill a five-question entity table for three local businesses you know',
      how: '1. Pick three businesses near you: one solo, one small team, one growing fast. 2. Answer the five questions for each from what you can see or look up. 3. Write the form you think fits. 4. Check the SBA’s business-structure page and save your table.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law401-8',
    title: 'Practice: duties and the veil, weighed as a court would',
    minutes: 14,
    goals: [
      'Sort a director’s conduct into care, oversight or loyalty, and spot what the business judgment rule protects',
      'Say how a conflicted deal can be cleaned, and work out the harm when it is not',
      'Weigh the veil-piercing factors together instead of one at a time',
    ],
    steps: [
      {
        say: 'Last unit you learned care, loyalty, the business judgment rule and the veil. Today the facts are harder, and you weigh them as a judge would.',
        board: {
          title: 'LAW 401 · Lesson 8: Weighing duties',
          lines: [
            'Care: informed, careful process',
            'Oversight: a system to hear about trouble',
            'Loyalty: no hidden conflicts, no taken opportunities',
            'Business judgment rule protects process, not outcomes',
          ],
        },
      },
      { say: 'Start with care. The famous case is Smith v. Van Gorkom, Delaware, 1985. A board approved the sale of the whole company in about two hours.' },
      { say: 'There was no written valuation and no real study of the price. The court found the directors grossly negligent, though the price was a premium.' },
      { say: 'Delaware answered with a statute. A charter may now remove directors’ money liability for breaching care. It can never cover loyalty or bad faith.' },
      {
        say: 'A newer branch is oversight. Directors must make a good-faith effort to have a system that reports serious risks to them.',
        board: {
          title: 'Oversight (Caremark)',
          lines: [
            'Directors must try in good faith to set up reporting',
            'Ignoring red flags, or no system at all, can breach it',
            'Marchand v. Barnhill (2019): ice cream maker, listeria',
            'No board system for food safety → the claim went ahead',
          ],
        },
      },
      { say: 'The test is hard to meet. A board that built a reasonable system and got bad news late is protected. A board with no system at all is not.' },
      {
        check: {
          ask: 'A board approves a costly expansion after two months of study, outside experts and full debate. It flops. Shareholders sue. Likely result?',
          replies: ['The directors pay, since it lost money', 'The business judgment rule protects them', 'The veil is pierced', 'The officers pay instead'],
          right: 1,
          why: 'An informed, honest, unconflicted decision is protected however it turns out. Courts do not second-guess business risk taken with a good process.',
        },
      },
      {
        say: 'Now loyalty. A conflicted deal is not void just because a director is on both sides. It can be cleaned in one of three ways.',
        board: {
          title: 'Cleaning a conflicted deal',
          lines: [
            'Full disclosure, then approval by disinterested directors',
            'Or full disclosure, then approval by disinterested shareholders',
            'Or proof the deal was entirely fair: price and process',
            'Hidden deals fail all three',
          ],
        },
      },
      { say: 'Corporate opportunities work the same way. If a chance belongs to the company, offer it to the board first. If it declines, you may take it.' },
      { say: 'Delaware asks whether the company could afford it, whether it is in its line of business, and whether it had an interest or expectancy in it.' },
      {
        solve: {
          title: 'The cost of a hidden deal',
          prompt: 'A director secretly owns a lot and has the company buy it for $500,000. An appraisal says it was worth $350,000. The board never learned of her interest. If a court orders her to repay the company’s loss, how many dollars must she repay?',
          answer: 150000,
          unit: 'dollars',
          accept: ['$150,000', '150000.00'],
          hints: [
            'The company’s loss is what it paid above what the lot was worth.',
            '$500,000 − $350,000.',
          ],
          solution: 'The company paid $500,000 for a lot worth $350,000. Its loss: $500,000 − $350,000 = $150,000. A court may also undo the sale or order her to give up her profit.',
          after: 'Had she disclosed it and let the other directors decide, there would be no case at all. Disclosure is cheap.',
        },
      },
      {
        say: 'Finally, the veil. No single factor pierces it. Courts look at the whole picture, and most also want some fraud or injustice.',
        board: {
          title: 'Weighing the veil',
          lines: [
            'Thin capital for the risks of the business',
            'Mixed money: personal bills from the company account',
            'No records, no meetings, no separate identity',
            'Plus: using the shell to dodge a debt or deceive',
          ],
        },
      },
      { say: 'A small company that simply lost money is not enough. A creditor who just was not paid has no veil claim on that alone.' },
      {
        lab: {
          title: 'Four directors on the table',
          at: 1,
          intro: 'Come to the signing table. Rosalind has four board files. For each, name the duty, or say the conduct is protected.',
          steps: [
            {
              do: 'Open the first file',
              ask: 'A director approves a big contract without reading it, at a ten-minute call, against her own advisers’ warning.',
              replies: ['Care — an uninformed process', 'Loyalty', 'Protected by the rule'],
              right: 0,
              why: 'No reading, no time, warnings ignored: that is a failure of process, the duty of care.',
            },
            {
              do: 'Open the second file',
              ask: 'A director learns the company wants a rival bakery, and buys it himself first without telling the board.',
              replies: ['Care', 'Loyalty — a corporate opportunity taken', 'Protected by the rule'],
              right: 1,
              why: 'It was in the company’s line of business and it had an expectancy. Taking it without offering it first breaches loyalty.',
            },
            {
              do: 'Open the third file',
              ask: 'A food company’s board has no committee, no reports and no agenda item on food safety, ever.',
              replies: ['Oversight — no reporting system at all', 'Protected by the rule', 'Loyalty — self-dealing'],
              right: 0,
              why: 'For a food maker, safety is mission-critical. Having no system at all is the classic oversight failure.',
            },
            {
              do: 'Open the fourth file',
              ask: 'A board studies a merger for weeks with bankers and lawyers, rejects it, and the stock later falls.',
              replies: ['Care', 'Protected by the rule', 'Oversight'],
              right: 1,
              why: 'An informed, honest choice is protected even when it looks wrong later.',
            },
          ],
          record: 'In your own words: why does the law judge a director’s process rather than her results?',
          after: 'Care, oversight, loyalty, or protected. Sorting the facts first is half of every corporate case.',
        },
      },
      {
        check: {
          ask: 'A one-owner company kept records, kept its money apart and was well funded, but it failed owing $40,000. Will a court likely pierce?',
          replies: ['Yes — creditors must always be paid', 'Yes — one-owner companies are always pierced', 'No — losing money is not abuse of the form', 'Only if the owner is rich'],
          right: 2,
          why: 'Limited liability exists for exactly this: an honest business that fails. Without thin capital, mixed money, ignored formalities or fraud, the veil holds.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A director tells you, “If I disclose my stake in the deal, I’m safe no matter what.” Is that right? Explain.',
          look: ['disclose', 'disinterested', 'approval', 'fair', 'loyalty'],
          model: 'Not quite. Disclosure is the start. The deal must then be approved by informed directors or shareholders without a stake, or be proved entirely fair. Disclosure without a real, independent approval leaves her exposed under the duty of loyalty.',
        },
      },
      { say: 'That ends practice. In unit three you go to work: forming a company for a client, keeping its records, signing its deals.' },
    ],
    recap: [
      'Care judges the process; Van Gorkom shows a rushed, uninformed sale can breach it. Charters may remove money liability for care, never loyalty.',
      'Oversight requires a good-faith reporting system for serious risks; having none at all can breach it.',
      'A conflicted deal is cleaned by full disclosure and disinterested approval, or by proving it entirely fair.',
      'The veil is pierced on the whole picture: thin capital, mixed money, no formalities, plus fraud or injustice.',
    ],
    words: [
      { term: 'exculpation clause', means: 'a charter provision removing directors’ money liability for breaching the duty of care' },
      { term: 'oversight duty', means: 'the duty to make a good-faith effort to have a system that reports serious risks' },
      { term: 'disinterested director', means: 'a director with no personal stake in the deal being voted on' },
      { term: 'entire fairness', means: 'a strict test asking whether a conflicted deal was fair in both price and process' },
      { term: 'gross negligence', means: 'an extreme lack of care, the standard for breaching the duty of care in Delaware' },
    ],
    homework: {
      deed: 'Summarize Smith v. Van Gorkom or Marchand v. Barnhill on one page',
      how: '1. Find a free summary of one of the two cases. 2. Write the facts, the duty, the court’s holding and the lesson for a board, two lines each. 3. Add one habit a small company’s board could copy. 4. Save the page.',
      link: 'https://www.law.cornell.edu/wex/business_judgment_rule',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law401-9',
    title: 'On the job: forming an LLC for a client',
    minutes: 14,
    goals: [
      'Follow a formation checklist from name search to bank account',
      'Say who the client is when a lawyer forms a company for two founders',
      'Write the client email asking for what the filing needs',
    ],
    steps: [
      {
        say: 'Unit three is the work as it is done today. Here is a request a paralegal at a small business firm might get on a Monday morning.',
        board: {
          title: 'LAW 401 · Lesson 9: The request',
          lines: [
            'From: the supervising lawyer',
            '“Jess Okoro and her brother Sam are opening a café.',
            'They want an LLC. Please start the formation file,',
            'and email them for what we need. Draft only.”',
          ],
        },
      },
      {
        say: '“Draft only” matters. A paralegal prepares and gathers; the lawyer reviews and advises. Advice from you would be practicing law without a license.',
        board: {
          title: 'Who does what',
          lines: [
            'Paralegal: gathers facts, searches, drafts, files',
            'Lawyer: advises, chooses among options, signs off',
            'Both: keep the client’s information confidential',
            'Unsure? Pass the question to the lawyer',
          ],
        },
      },
      { say: 'Before any work, the firm settles who its client is. With two founders, the lawyer may represent the new company, or both founders jointly.' },
      { say: 'Under the ABA rule, a lawyer for an organization represents the organization itself. If the founders split, one lawyer cannot serve both.' },
      {
        check: {
          ask: 'The firm forms the café LLC for Jess and Sam together. A year later Sam wants to sue Jess over the café. May the same firm take Sam’s side?',
          replies: ['Yes — Sam called first', 'Generally no — it represented them together, and that is a conflict', 'Yes, if Sam pays more', 'Yes — LLC work never creates conflicts'],
          right: 1,
          why: 'Having represented them jointly in the same matter, the firm owes duties to both. Taking one side against the other is a former-client conflict, so the engagement letter should say so up front.',
        },
      },
      {
        say: 'Now the checklist. Every state differs in names and fees, but the steps are nearly the same everywhere.',
        board: {
          title: 'LLC formation checklist',
          lines: [
            '1. Search the name on the Secretary of State’s site',
            '2. Choose a registered agent with a street address',
            '3. File articles of organization, pay the state fee',
            '4. Draft and sign the operating agreement',
            '5. Get an EIN from the IRS; open a business bank account',
          ],
        },
      },
      { say: 'The name must be distinguishable from others on the state’s records and usually must include “LLC” or “Limited Liability Company.”' },
      { say: 'The registered agent receives lawsuits and state mail. It needs a physical address in the state and someone there during business hours.' },
      { say: 'The EIN is free from the IRS, online, in minutes. Warn clients: some websites charge for what the IRS gives away.' },
      { say: 'Then the operating agreement: the lawyer drafts it from the firm’s form, and the founders read and sign it before the bank account opens.' },
      {
        say: 'After filing come the things founders forget. They cause most of the trouble later, so they go on the checklist too.',
        board: {
          title: 'After the filing',
          lines: [
            'Calendar the state’s annual report and fee',
            'City or county business license; health permit for food',
            'Sales tax registration, if selling goods',
            'Insurance; payroll accounts before hiring',
            'Check FinCEN’s current rule on ownership reports',
          ],
        },
      },
      { say: 'On that last line: in 2025 FinCEN exempted U.S.-formed companies from the Corporate Transparency Act’s ownership reports. Rules change; check.' },
      {
        solve: {
          title: 'The first-year cost',
          prompt: 'In a made-up state, filing the articles costs $100, a registered agent service costs $125 a year, and the annual report is $50, first due next year. The city license is $75. The EIN is free from the IRS. How many dollars will Jess and Sam pay in fees this first year?',
          answer: 300,
          unit: 'dollars',
          accept: ['$300', '300.00'],
          hints: [
            'Count only what is paid this year. The annual report is not due until next year, and the EIN is free.',
            '$100 + $125 + $75.',
          ],
          solution: 'This year: filing $100 + agent $125 + city license $75 = $300. The annual report ($50) is next year’s cost, and the EIN costs nothing from the IRS.',
          after: 'Clients like a cost list with dates. It is also how a firm keeps a client from missing a fee and losing good standing.',
        },
      },
      {
        check: {
          ask: 'Jess asks you, the paralegal, “Should we be member-managed or manager-managed?” What do you do?',
          replies: ['Tell her member-managed is always better', 'Say you will pass the question to the lawyer, who will advise', 'Look it up and answer her yourself', 'Tell her it does not matter'],
          right: 1,
          why: 'Choosing between legal options for a client is legal advice. A paralegal may explain the process and gather facts, but the advice must come from the lawyer.',
        },
      },
      {
        code: {
          title: 'The intake email',
          kind: 'write',
          prompt: 'Write the paralegal’s email to Jess and Sam, for the lawyer to review. Ask for what the filing needs: the name and a backup, an address, who will manage, each member’s share and contribution.',
          starter: 'Please send us your information.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Asks for a name, with a backup', uses: '(backup|second choice|alternate)' },
            { name: 'Asks for an address', uses: 'address' },
            { name: 'Asks who will manage', uses: 'manag' },
            { name: 'Asks about ownership or contributions', uses: '(contribut|percent|share|ownership)' },
          ],
          hints: [
            'Open warmly, say the firm is starting the LLC, then list what you need as short numbered items.',
            'Ask for the name and a backup, the street address, member- or manager-managed, and each member’s share and what each puts in. Say the lawyer will explain any choice.',
          ],
          solution: 'Hi Jess and Sam,\n\nWe are starting the formation file for your café LLC. Please send us:\n1. Your first choice of name, and a backup in case it is taken.\n2. The café’s street address, and a mailing address if different.\n3. Whether you both will manage the business, or name a manager.\n4. Each member’s ownership percent, and what each of you will contribute.\n\nIf any of these is a choice you are unsure about, our lawyer will walk you through it on a call. Thank you!',
          review: 'Does it ask for each item clearly, and leave the advice to the lawyer?',
          after: 'Clear, numbered, and no advice given. That email will be in your files at every business firm you work for.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the formation checklist in your own words, and mark the two steps you think clients most often forget.',
          example: '1. Name search. 2. Agent. 3. File. 4. Operating agreement. 5. EIN and bank. Forgotten: annual report, license.',
        },
      },
      { say: 'Next time: keeping a corporation’s records, from minutes to the cap table, the way a startup lawyer does every month.' },
    ],
    recap: [
      'Formation: name search, registered agent, articles of organization, operating agreement, EIN and a separate bank account.',
      'After filing, calendar annual reports and get licenses, tax registrations and insurance. Check current federal ownership-report rules.',
      'A lawyer for a company represents the company. Joint work for founders limits later taking one side against another.',
      'A paralegal gathers and drafts; the lawyer advises. Choosing among legal options for a client is legal advice.',
    ],
    words: [
      { term: 'Secretary of State', means: 'the state office where most business entities are filed and searched' },
      { term: 'registered agent', means: 'the person or service with an in-state address who receives lawsuits and state mail for a company' },
      { term: 'articles of organization', means: 'the short public filing that creates an LLC (in some states, a certificate of formation)' },
      { term: 'EIN', means: 'an Employer Identification Number, the IRS’s free tax ID for a business' },
      { term: 'good standing', means: 'a company’s status with the state when its reports and fees are up to date' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or legal services without a law license' },
    ],
    homework: {
      deed: 'Find your state’s LLC filing page and list its form, fee and annual report',
      how: '1. Open your Secretary of State’s business page. 2. Write the name of the LLC filing, its fee, and whether an annual report and fee are due. 3. Note how to search a name. 4. Save the list with the page addresses. Do not file anything.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law401-10',
    title: 'On the job: minutes, written consents and the cap table',
    minutes: 14,
    goals: [
      'Say how a board acts: at a meeting with a quorum, or by unanimous written consent',
      'Keep a minute book and a cap table up to date',
      'Work out ownership after new shares are issued',
    ],
    steps: [
      {
        say: 'A corporation lives on paper, so its paper must be kept. Today you are a paralegal at a firm that keeps records for startups.',
        board: {
          title: 'LAW 401 · Lesson 10: The request',
          lines: [
            'Client: Brightpath, Inc., a Delaware corporation',
            'Three founders, all three on the board',
            'It wants to sell shares to its first investor',
            '“Prepare the board consent and update the cap table.”',
          ],
        },
      },
      { say: 'A board acts as a group, never as single directors. It can act in two ways, and you must know which one a client used.' },
      {
        say: 'At a meeting, with notice and a quorum. Or without a meeting, by written consent, which for a board in Delaware must be unanimous.',
        board: {
          title: 'How a board acts',
          lines: [
            'Meeting: proper notice, a quorum (by default a majority)',
            'Vote: a majority of those present, unless bylaws say more',
            'Or: unanimous written consent, no meeting needed',
            'Either way, the record goes in the minute book',
          ],
        },
      },
      { say: 'Shareholders act the same two ways. In Delaware a majority may often consent in writing, unless the charter says otherwise.' },
      { say: 'Written consent is what most small companies use. Every director signs, often electronically, and the paper is the decision.' },
      {
        check: {
          ask: 'Brightpath has three directors. Two sign a written consent to issue shares; the third is traveling and does not sign. Has the board acted?',
          replies: ['Yes — two of three is a majority', 'No — a board’s written consent must be unanimous', 'Yes, if the CEO approves', 'No — boards can only act in person'],
          right: 1,
          why: 'Without a meeting, every director must consent. With two of three, they should hold a meeting with notice, or wait for the third signature.',
        },
      },
      {
        say: 'The minute book is the company’s memory. When a buyer or investor checks the company, it is the first thing their lawyers read.',
        board: {
          title: 'The minute book',
          lines: [
            'Certificate of incorporation and bylaws',
            'Board and shareholder minutes and consents, by date',
            'The stock ledger: who got which shares, when, for what',
            'Officers’ appointments; key contracts approved',
          ],
        },
      },
      { say: 'The cap table is the spreadsheet version of the stock ledger: each holder, their shares, and their percent. It must match the board’s approvals.' },
      { say: 'Founders’ shares often vest over four years, so they are earned by staying. A founder with vesting shares usually files an 83(b) election.' },
      { say: 'That election goes to the IRS within 30 days of getting the shares. Miss it and it cannot be fixed. Firms calendar it on day one.' },
      {
        solve: {
          title: 'The investor’s percent',
          prompt: 'Brightpath’s three founders hold 8,000,000 shares in all, and no other shares are out. The board approves issuing 2,000,000 new shares to an investor. After the sale, what percent of the company does the investor own?',
          answer: 20,
          unit: 'percent',
          accept: ['20%', '20.0'],
          hints: [
            'Total shares after the sale are the old shares plus the new ones.',
            '2,000,000 ÷ (8,000,000 + 2,000,000) = ?',
          ],
          solution: 'Total after the sale: 8,000,000 + 2,000,000 = 10,000,000. Investor: 2,000,000 ÷ 10,000,000 = 0.20, or 20%. The founders together fall from 100% to 80%: that is dilution.',
          after: 'Every new share dilutes the old ones. A cap table shows it at a glance, which is why investors ask for it first.',
        },
      },
      {
        say: 'Investors also count the option pool, shares set aside for future employees. Counting it gives the “fully diluted” percent.',
        board: {
          title: 'Reading a cap table',
          lines: [
            'Outstanding: shares actually issued',
            'Fully diluted: plus options, warrants and the pool',
            'Each row must trace to a board approval',
            'One sheet, one version, dated',
          ],
        },
      },
      {
        check: {
          ask: 'The cap table shows 500,000 shares for an early adviser, but no board minutes or consent ever approved them. What is the right step?',
          replies: ['Leave it; the spreadsheet decides', 'Delete the row quietly', 'Flag it for the lawyer so the board can ratify or fix it', 'Ask the adviser to sign the minutes himself'],
          right: 2,
          why: 'Shares issued without proper approval may be invalid. The fix is a decision for the lawyer and the board, often a ratifying consent. Never edit records quietly.',
        },
      },
      { say: 'That is the habit: the cap table, the stock ledger and the board record must agree. Where they don’t, you flag it; you don’t smooth it over.' },
      {
        code: {
          title: 'Draft the board consent',
          kind: 'write',
          prompt: 'Draft a short unanimous written consent of Brightpath’s board approving the sale of 2,000,000 shares of common stock to the investor at $0.50 a share.',
          starter: 'The board agrees to sell shares.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Says it is unanimous written consent', uses: 'unanimous', flags: 'i' },
            { name: 'Uses a RESOLVED clause', uses: 'RESOLVED' },
            { name: 'States the number of shares', uses: '2,000,000' },
            { name: 'States the price', uses: '\\$0\\.50' },
            { name: 'Leaves space for every director to sign', uses: '(Director|signature)', flags: 'i' },
          ],
          hints: [
            'Head it: “Unanimous Written Consent of the Board of Directors of Brightpath, Inc.” Then say the directors act without a meeting.',
            'Write “RESOLVED, that…” with the shares, the buyer and the price, then a second RESOLVED letting the officers sign the papers, then signature lines.',
          ],
          solution: 'Unanimous Written Consent of the Board of Directors of Brightpath, Inc.\n\nThe undersigned, being all the directors, act without a meeting and adopt these resolutions:\n\nRESOLVED, that the corporation sell 2,000,000 shares of its common stock to the investor at $0.50 per share, for $1,000,000 in total; and\n\nRESOLVED FURTHER, that the officers may sign all documents needed to complete the sale.\n\nDate: ______\nDirector: ______\nDirector: ______\nDirector: ______',
          review: 'Is it headed as a unanimous written consent, with clear RESOLVED clauses giving the number, the buyer and the price, and a signature line for every director?',
          after: 'That is the real shape of the document. Your firm’s template will look nearly the same.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A founder says, “We’re tiny. Why bother with minutes and consents?” Answer him plainly.',
          look: ['approve', 'record', 'investor', 'veil', 'shares'],
          model: 'Because the records prove the company’s decisions were made properly. Investors and buyers check them before paying, missing approvals can make shares invalid, and kept formalities help keep the veil intact.',
        },
      },
      { say: 'Next time: signing contracts for a company, and the personal guarantee a landlord will ask for.' },
    ],
    recap: [
      'A board acts at a meeting with notice and a quorum, or without one by unanimous written consent. Record either in the minute book.',
      'The cap table lists each holder’s shares and percent, and must match the stock ledger and the board’s approvals.',
      'New shares dilute old ones: new shares ÷ total shares after the sale gives the buyer’s percent.',
      'A founder with vesting shares files any 83(b) election within 30 days. Records that don’t agree are flagged, never quietly changed.',
    ],
    words: [
      { term: 'quorum', means: 'the number of members who must be present for a meeting to act' },
      { term: 'unanimous written consent', means: 'a decision signed by every director, taken without a meeting' },
      { term: 'minute book', means: 'the company’s file of its founding papers, minutes, consents and stock records' },
      { term: 'cap table', means: 'a table of who owns a company’s shares and what percent each holds' },
      { term: 'dilution', means: 'the drop in existing owners’ percent when new shares are issued' },
      { term: 'vesting', means: 'earning shares over time, usually by staying with the company' },
      { term: '83(b) election', means: 'a filing to the IRS within 30 days of receiving vesting shares, to be taxed on them now' },
    ],
    homework: {
      deed: 'Build a small cap table in a spreadsheet and check it against two consents',
      how: '1. In a spreadsheet, list three made-up founders and their shares. 2. Write two one-line board consents: one adding an investor, one an option pool. 3. Add rows for each, with formulas for percent. 4. Check every row matches a consent and save it.',
      link: 'https://www.law.cornell.edu/wex/board_of_directors',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law401-11',
    title: 'On the job: signing for the company, and the guarantee',
    minutes: 13,
    goals: [
      'Write a signature block that binds the company and not the signer',
      'Show a bank or landlord that a signer has authority',
      'Read a personal guarantee and say how to limit it',
    ],
    steps: [
      {
        say: 'Today’s client is back: Greenway Landscaping, now an LLC. Marisol is signing a shop lease and opening a bank account. Two documents cross your desk.',
        board: {
          title: 'LAW 401 · Lesson 11: The request',
          lines: [
            'A five-year lease for a shop, from a landlord',
            'A bank’s account-opening forms',
            'The landlord also wants Marisol’s personal guarantee',
            '“Check the signature blocks and summarize the guarantee.”',
          ],
        },
      },
      { say: 'Remember lesson five: an agent who signs without naming the company may be bound himself. The signature block prevents that.' },
      {
        say: 'A proper block names the company first, then shows the person signing “by” it, with her title. That says: the company is the party.',
        board: {
          title: 'A company signature block',
          lines: [
            'GREENWAY LANDSCAPING LLC',
            'By: ______________________',
            'Name: Marisol Reyes',
            'Title: Manager',
          ],
        },
      },
      { say: 'Check the exact legal name against the state’s records. Leave off “LLC” and the other side may argue it dealt with Marisol herself.' },
      { say: 'Check the title too. In a manager-managed LLC a manager signs; for a corporation, usually the president or another officer the bylaws name.' },
      {
        check: {
          ask: 'Which signature most clearly binds the company and not Marisol personally?',
          replies: ['Marisol Reyes', 'Greenway, by Marisol', 'GREENWAY LANDSCAPING LLC, By: Marisol Reyes, Manager', 'Marisol Reyes, owner of a landscaping business'],
          right: 2,
          why: 'The exact company name, then “By” with her name and title, shows she signs as its agent. The others leave room to argue she signed for herself.',
        },
      },
      {
        say: 'Banks and big landlords want proof that the signer has authority. They ask for documents, and you prepare them.',
        board: {
          title: 'Proof of authority',
          lines: [
            'A resolution or consent approving the deal',
            'An incumbency certificate: who holds which office',
            'A certificate of good standing from the state',
            'The bank’s own resolution form, signed by the company',
          ],
        },
      },
      { say: 'Most business contracts need no notary. Deeds and some filings do. A notary confirms who signed; she does not check authority.' },
      { say: 'Now the guarantee. A landlord leasing to a new LLC with no history wants a person to stand behind the rent. That is a personal guarantee.' },
      { say: 'Signing it means the protection we studied is gone for that debt. If the LLC stops paying, the landlord collects from Marisol herself.' },
      {
        say: 'Guarantees can be negotiated. Here is what to look for when you summarize one for the lawyer.',
        board: {
          title: 'Reading a guarantee',
          lines: [
            'Amount: unlimited, or a cap (say, six months’ rent)',
            'Time: for the whole lease, or burns off after years',
            'Scope: rent only, or every cost, fee and repair',
            'Joint and several: with whom, if more than one signs',
          ],
        },
      },
      {
        solve: {
          title: 'The capped guarantee',
          prompt: 'The shop rents for $4,500 a month. The lawyer negotiates a guarantee capped at six months’ rent. The LLC later defaults owing $63,000 in rent and fees. What is the most, in dollars, the landlord can collect from Marisol under the guarantee?',
          answer: 27000,
          unit: 'dollars',
          accept: ['$27,000', '27000.00'],
          hints: [
            'The cap, not the debt, sets her limit, as long as the debt is bigger than the cap.',
            '6 × $4,500.',
          ],
          solution: 'Cap: 6 × $4,500 = $27,000. The LLC owes $63,000, more than the cap, so the most the landlord can collect from Marisol personally is $27,000. The rest is a claim against the LLC.',
          after: 'Without the cap she would face all $63,000. That one clause is worth more than a month of careful reading.',
        },
      },
      { say: 'A burn-off works the same way: after, say, two years of rent paid on time, the guarantee ends or shrinks. Landlords often agree to one.' },
      {
        lab: {
          title: 'Four signatures at the signing table',
          at: 1,
          intro: 'Come to the signing table. Rosalind has laid out four signed pages. For each, say whose promise it is.',
          steps: [
            {
              do: 'Read the lease signature',
              ask: '“GREENWAY LANDSCAPING LLC, By: Marisol Reyes, Manager.” Whose promise to pay rent?',
              replies: ['The LLC’s', 'Marisol’s personally', 'Both, equally'],
              right: 0,
              why: 'She signed as the LLC’s agent, in a proper block. The lease binds the company.',
            },
            {
              do: 'Read the guarantee signature',
              ask: '“Marisol Reyes, individually,” on a guarantee of the same lease. Whose promise?',
              replies: ['The LLC’s', 'Marisol’s personally', 'No one’s — it repeats the lease'],
              right: 1,
              why: '“Individually” on a guarantee is the point: she promises with her own assets.',
            },
            {
              do: 'Read the supply order',
              ask: 'A supply order signed only “Marisol,” with no company named and a seller who never heard of Greenway.',
              replies: ['The LLC’s only', 'Very likely Marisol’s personally', 'Void'],
              right: 1,
              why: 'To the seller, she acted for no one but herself. She may be personally bound, even if the LLC also is.',
            },
            {
              do: 'Ask Rosalind to notarize the lease',
              see: 'Rosalind checks Marisol’s license and stamps the acknowledgment. “I confirm she signed. Whether she could sign for the LLC is in your resolution, not my seal.”',
            },
          ],
          record: 'In your own words: what makes a signature the company’s promise rather than the signer’s?',
          after: 'Name the company, sign “by,” give the title, and keep proof of authority. That habit saves owners from debts that were never theirs.',
        },
      },
      {
        check: {
          ask: 'Summarizing the guarantee, you see it covers “all obligations” with no cap and no end date. What goes in your note to the lawyer?',
          replies: ['Nothing; guarantees are standard', 'That it is unlimited in amount and time, and could be negotiated', 'Advice to Marisol to refuse it', 'That it is illegal'],
          right: 1,
          why: 'Your job is to flag the terms plainly for the lawyer. The advice to sign, negotiate or refuse is the lawyer’s to give Marisol.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Copy the four-line signature block and the four things to check in a guarantee into your notebook.',
          example: 'COMPANY NAME LLC / By: / Name: / Title: — Guarantee: amount, time, scope, joint and several.',
        },
      },
      { say: 'Next time the owners fall out. You will sort a 50–50 deadlock and write the memo the lawyer needs before the first call.' },
    ],
    recap: [
      'Sign as the company: its exact legal name, then “By,” the signer’s name and title.',
      'Show authority with a resolution, an incumbency certificate and a good-standing certificate. A notary confirms identity, not authority.',
      'A personal guarantee puts the owner’s own assets behind a company debt.',
      'Summarize a guarantee by amount, time, scope and who else is liable. Caps and burn-offs can be negotiated.',
    ],
    words: [
      { term: 'signature block', means: 'the lines at the end of a contract showing who signs and in what capacity' },
      { term: 'incumbency certificate', means: 'a company document stating who holds its offices and showing their signatures' },
      { term: 'certificate of good standing', means: 'a state’s statement that a company exists and is current on its filings' },
      { term: 'guarantor', means: 'a person who promises to pay another’s debt if that party does not' },
      { term: 'burn-off', means: 'a guarantee term that ends or shrinks the guarantee after a set time of good payment' },
    ],
    homework: {
      deed: 'Find and rate three signature blocks in real public business documents',
      how: '1. Find three signed contracts or forms online, such as agreements filed on the SEC’s EDGAR site. 2. Copy each signature block. 3. Mark whether it names the company, says “By,” and gives a title. 4. Save your three ratings on one page.',
      link: 'https://www.sec.gov/search-filings',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law401-12',
    title: 'On the job: when the owners fall out',
    minutes: 14,
    goals: [
      'Tell a direct claim from a derivative one, and say what demand is',
      'Name the ways out of a 50–50 deadlock, from mediation to dissolution',
      'Write a short memo that hands the facts and issues to the lawyer',
    ],
    steps: [
      {
        say: 'Business divorces are steady work for business lawyers. Here is a new client who walks in on a Thursday.',
        board: {
          title: 'LAW 401 · Lesson 12: The new client',
          lines: [
            'Nadia owns 50% of Rook & Vale Coffee LLC; Victor owns 50%',
            'Both are managers; they disagree on a $60,000 roaster',
            'Nadia thinks Victor sells beans to their café customers',
            '   through a company of his own',
            '“Run conflicts, read the agreement, write me a memo.”',
          ],
        },
      },
      { say: 'Step one is always the conflict check. If this firm formed the LLC for both of them, it likely cannot now act for Nadia against Victor.' },
      { say: 'Here the check is clear: the firm never acted for Victor or the company. The lawyer sends Nadia an engagement letter naming her as the client.' },
      {
        say: 'Step two: read the operating agreement before anything else. It may already answer the dispute: votes, deadlock, competition, buyouts.',
        board: {
          title: 'Read the agreement for',
          lines: [
            'Who decides what, and what counts as a tie',
            'Any duty not to compete, or a waiver of it',
            'Access to the books and records',
            'A buy-sell, a deadlock clause, mediation first?',
          ],
        },
      },
      {
        say: 'Next, sort the claims. Whose harm is it? That decides who may sue, and how.',
        board: {
          title: 'Direct or derivative?',
          lines: [
            'Direct: the harm is to the owner herself → she sues',
            'Derivative: the harm is to the company → she sues for it',
            'Derivative first needs a demand on those who run it,',
            '   or a reason why demand would be futile',
            'Money won in a derivative suit goes to the company',
          ],
        },
      },
      { say: 'Victor diverting the café customers hurts the LLC’s sales first. That is a derivative claim for breach of loyalty, brought for the company.' },
      { say: 'Demand would ask the managers to sue. With two managers, one of them Victor, demand is likely futile, and the memo should say why.' },
      {
        check: {
          ask: 'Victor refuses to let Nadia see the LLC’s books, which the agreement and state law give her a right to inspect. What kind of claim is that?',
          replies: ['Derivative — it hurts the company', 'Direct — the right to inspect is her own', 'Neither — managers may refuse', 'A tort against the bank'],
          right: 1,
          why: 'An owner’s inspection right belongs to her personally, so denying it harms her directly. She can enforce it herself, often in a quick court proceeding.',
        },
      },
      {
        say: 'Now the deadlock. Two equal owners who cannot agree can freeze a company. The ways out run from soft to hard.',
        board: {
          title: 'Ways out of a deadlock',
          lines: [
            '1. Talk, then mediation with a neutral',
            '2. The agreement’s tie-breaker or deadlock clause',
            '3. A buy-sell: one buys the other out',
            '4. A court-ordered dissolution, as a last resort',
          ],
        },
      },
      { say: 'One buy-sell is called a shotgun clause. One owner names a price for the whole company; the other must either sell at it, or buy at it.' },
      { say: 'It keeps the offer honest: name too low a price and you may be the one sold out at it.' },
      {
        solve: {
          title: 'The shotgun price',
          prompt: 'Rook & Vale’s agreement has a shotgun clause. Nadia values the whole company at $240,000 and triggers it. Victor owns 50%. If Victor chooses to buy instead of sell, how many dollars does he pay Nadia for her half?',
          answer: 120000,
          unit: 'dollars',
          accept: ['$120,000', '120000.00'],
          hints: [
            'The price is set for the whole company. Each half is worth half of it, whichever way the sale goes.',
            '50% of $240,000.',
          ],
          solution: 'Half of $240,000 is $120,000. Victor either sells his half to Nadia for $120,000 or buys hers at the same price. She cannot know which, so she has every reason to name a fair value.',
          after: 'That is why founders who split 50–50 should put a buy-sell in on day one, while they are still friends.',
        },
      },
      { say: 'Without such a clause, a member can ask a court to dissolve the LLC when it is no longer reasonably practicable to carry on. Courts do it rarely.' },
      {
        check: {
          ask: 'Nadia asks you, the paralegal, “Can I just change the locks and lock Victor out?” What do you say?',
          replies: ['Yes — she owns half', 'Say the lawyer will advise her, and note it as urgent', 'No, and tell her she will lose the case', 'Help her find a locksmith'],
          right: 1,
          why: 'Self-help like that could break the agreement or the law, so it needs the lawyer’s advice now. You note it, flag it urgent, and do not advise her yourself.',
        },
      },
      {
        code: {
          title: 'The memo to the lawyer',
          kind: 'write',
          prompt: 'Write a short memo to the supervising lawyer: the facts in brief, the issues (loyalty claim, demand, deadlock), what the agreement says or what you still need, and the next steps.',
          starter: 'Victor is doing bad things.',
          tests: [
            { name: 'Between 90 and 200 words', words: [90, 200] },
            { name: 'Has short headings or labels', uses: '(Facts|Issues|Next steps)', flags: 'i' },
            { name: 'Names the duty of loyalty', uses: 'loyalty', flags: 'i' },
            { name: 'Mentions derivative claim or demand', uses: '(derivative|demand)', flags: 'i' },
            { name: 'Mentions the deadlock or buy-sell', uses: '(deadlock|buy-sell|buyout|shotgun)', flags: 'i' },
          ],
          hints: [
            'Use four labels: Facts, Issues, The agreement, Next steps. Keep each to two or three lines.',
            'Issues: Victor’s side company as a loyalty breach (derivative, demand likely futile), the deadlock over the roaster, her inspection right. Next: get the agreement, the books, a list of his sales.',
          ],
          solution: 'To: Supervising lawyer\nRe: Nadia, Rook & Vale Coffee LLC\n\nFacts: Nadia and Victor each own 50% and both manage. They are deadlocked on a $60,000 roaster. Nadia believes Victor sells beans to the LLC’s cafés through his own company.\n\nIssues: (1) Breach of the duty of loyalty, likely a derivative claim; demand on the managers seems futile, since Victor is one of two. (2) Deadlock: options are mediation, any buy-sell, or dissolution. (3) Her right to inspect the books.\n\nThe agreement: I have not seen it yet. Need its voting, competition and buy-sell terms.\n\nNext steps: get the agreement, the LLC’s books and a list of the cafés Victor sold to.',
          review: 'Does it state the facts briefly, name the loyalty, derivative and deadlock issues, say what is still needed, and list next steps without advising the client?',
          after: 'A lawyer can read that in a minute and know exactly where to start. That is what a good memo is for.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend owns half a business with a partner who won’t talk to her. In plain words, what ways out exist?',
          look: ['mediation', 'agreement', 'buy', 'dissolution', 'lawyer'],
          model: 'First, talk or try mediation. Then check their agreement for a tie-breaker or a buy-sell, where one buys the other out. As a last resort a court may dissolve the business. A business lawyer should advise on her real agreement and state law.',
        },
      },
      { say: 'That closes the work-day lessons. In unit four you build something of your own from all of this: a founder’s packet for a business.' },
    ],
    recap: [
      'Run a conflict check first, then read the operating agreement: it often answers the dispute.',
      'A harm to the company is a derivative claim, brought for it after a demand or a showing of futility. A harm to the owner herself is direct.',
      'Deadlock exits run from mediation and tie-breakers to a buy-sell and, last, court-ordered dissolution.',
      'A shotgun clause makes one owner name a price; the other chooses to buy or sell at it.',
    ],
    words: [
      { term: 'direct claim', means: 'a lawsuit by an owner for a harm done to her personally' },
      { term: 'derivative suit', means: 'a lawsuit an owner brings on the company’s behalf, for a harm done to the company' },
      { term: 'demand futility', means: 'the showing that asking the company’s managers to sue would be pointless, excusing the demand' },
      { term: 'deadlock', means: 'owners or directors split evenly so the company cannot decide' },
      { term: 'shotgun clause', means: 'a buy-sell term where one owner names a price and the other must buy or sell at it' },
      { term: 'judicial dissolution', means: 'a court ordering a company wound up, usually when it can no longer be run' },
    ],
    homework: {
      deed: 'Write a deadlock and buy-sell clause for an imagined 50–50 business',
      how: '1. Invent two equal owners of a small business. 2. Write a clause on how a tie is broken. 3. Write a buy-sell clause that sets how a price is named and paid. 4. Test it on one quarrel you invent, and save the page.',
      link: 'https://www.law.cornell.edu/wex/derivative_suit',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law401-13',
    title: 'Your project, part 1: plan a founder’s packet',
    minutes: 13,
    goals: [
      'Choose a business and its owners for your founder’s packet',
      'Answer the five entity questions for it and list its four documents',
      'Write a one-paragraph brief with a clear test of “done”',
    ],
    steps: [
      {
        say: 'Now you build something of your own and keep it: a founder’s packet, the papers a small business needs in its first month.',
        board: {
          title: 'LAW 401 · Lesson 13: The project',
          lines: [
            'A founder’s packet for one small business',
            '13 plan it · 14 draft it · 15 test it · 16 show it',
            'Done at home, in four sittings',
            'A training piece: not legal or tax advice, nothing filed',
          ],
        },
      },
      { say: 'Why this? Most small-business legal trouble starts in month one: no agreement, the wrong form, a lease signed personally, no records.' },
      { say: 'It is useful whoever you are: a future founder, a paralegal, a small-business banker, or a friend who will one day be asked to go into business.' },
      {
        say: 'First choose the business. A real idea of your own is best. If you have none, invent one with two owners, so the agreement has work to do.',
        board: {
          title: 'Choose your business',
          lines: [
            'What it sells, and to whom',
            'Two owners: who puts in money, who puts in work',
            'Its main risks: people hurt, debts, leases, workers',
            'Its money plans: savings, a loan, or investors',
          ],
        },
      },
      { say: 'Example: Priya and Leo plan a bike repair shop. Priya puts in $24,000; Leo, a mechanic, puts in $8,000 and runs the shop day to day.' },
      {
        say: 'The packet has four documents. Each one uses a unit of this class.',
        board: {
          title: 'The four documents',
          lines: [
            '1. A one-page entity memo: the five questions answered',
            '2. An operating agreement term sheet',
            '3. A formation and first-year checklist for your state',
            '4. A records page: signature block, first consent, owners',
          ],
        },
      },
      { say: 'A term sheet is not a full agreement. It is a list of the deal’s key terms in plain words, which a lawyer would turn into the real document.' },
      {
        check: {
          ask: 'Priya and Leo’s bike shop has customers riding test bikes, a lease and two owners. Which form would your memo most likely weigh first?',
          replies: ['A general partnership, since it needs no filing', 'A two-member LLC', 'A Delaware C corporation for venture capital', 'A sole proprietorship in Priya’s name'],
          right: 1,
          why: 'Real injury risk, two owners, no investors and little paperwork point to an LLC. A partnership would leave both personally liable; a C corporation’s double tax and formalities buy them nothing here.',
        },
      },
      {
        say: 'Before you draft, decide what “done” looks like. A packet is done when it passes tests you set now, not when you are tired of it.',
        board: {
          title: 'Your packet is done when',
          lines: [
            'Each document fits on one page',
            'Every number traces to a source or a stated assumption',
            'Three “what if” scenarios run through it with no gap',
            'It says plainly what it is, and is not',
          ],
        },
      },
      { say: 'Be honest about the limits. You give no one legal advice, and nothing is filed.' },
      { say: 'A real business would take a packet like this to a licensed lawyer and an accountant in its state before it filed or signed anything.' },
      { say: 'If the business is a real friend’s, keep it to your own learning. Showing a friend your packet is fine; telling them what they must do is advice.' },
      {
        check: {
          ask: 'Which project brief keeps the right limits?',
          replies: ['I will form Leo’s LLC for him this week.', 'A training packet for an imagined bike shop; nothing filed, not legal advice.', 'Legal advice for any small business.', 'A packet approved by the state.'],
          right: 1,
          why: 'An honest brief says what the work is and is not. Forming a company for someone else, or calling the packet advice or approved, overstates your role.',
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'Write a one-paragraph brief for your founder’s packet: the business, its owners and their stakes, its main risks, the four documents, and an honest line on its limits.',
          starter: 'I will make some papers for a business.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Names the owners or their stakes', uses: '(owner|member|partner|puts in|invest)', flags: 'i' },
            { name: 'Names a risk', uses: '(risk|injur|lease|debt|hurt)', flags: 'i' },
            { name: 'Names the term sheet or operating agreement', uses: '(term sheet|operating agreement)', flags: 'i' },
            { name: 'States its limits', uses: '(not legal advice|training|nothing (will be )?filed)', flags: 'i' },
          ],
          hints: [
            'Start with one sentence on the business and the two owners, with what each puts in.',
            'Then the risks, the four documents by name, and a closing line: a training packet, not legal or tax advice, nothing filed.',
          ],
          solution: 'This packet is for Spoke & Chain, an imagined bike repair shop owned by Priya, who puts in $24,000, and Leo, a mechanic who puts in $8,000 and runs the shop. Its main risks are customers hurt on test rides, a five-year lease, and a split between the owners. The packet will hold four one-page documents: an entity memo, an operating agreement term sheet, a formation and first-year checklist for my state, and a records page. It is a training project, not legal or tax advice, and nothing will be filed.',
          review: 'Does it name the business, the owners and their stakes, the main risks, the four documents, and state honestly that it is a training piece?',
          after: 'That brief is your contract with yourself. Every later sitting checks against it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Answer the five entity questions for your business in one line each, and note what you still need to look up.',
          example: 'Risk: test rides, lease. Owners: two. Tax: once. Investors: none. Paperwork: light. Look up: my state’s LLC fee.',
        },
      },
      { say: 'Next time you draft all four documents. Bring your brief and your state’s Secretary of State page.' },
    ],
    recap: [
      'The project: a founder’s packet of four one-page documents for one small business, kept as your own work.',
      'Choose a business with two owners and real risks, and answer the five entity questions for it.',
      'Set the test for “done” before drafting: one page each, sourced numbers, three scenarios, an honest label.',
      'It is a training piece: no legal or tax advice to anyone, nothing filed.',
    ],
    words: [
      { term: 'founder’s packet', means: 'your project: the first papers a small business needs, gathered in one file' },
      { term: 'term sheet', means: 'a short list of a deal’s key terms in plain words, before the full agreement is drafted' },
      { term: 'project brief', means: 'a paragraph stating what a project is, what it will produce and its limits' },
      { term: 'assumption', means: 'a fact you take as given for planning, written down so others can check it' },
    ],
    homework: {
      deed: 'Plan your founder’s packet: the business, owners and a one-paragraph brief',
      how: '1. Choose or invent a small business with two owners and what each puts in. 2. Answer the five entity questions. 3. List the four documents. 4. Write the brief with its honest limits and save the page. File nothing.',
      link: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law401-14',
    title: 'Your project, part 2: draft the four documents',
    minutes: 14,
    goals: [
      'Draft a one-page entity memo and a formation checklist from real state pages',
      'Write the key terms of an operating agreement in plain words',
      'Work out ownership percents from what each owner puts in',
    ],
    steps: [
      {
        say: 'Today you draft all four documents. Draft fast and plainly; next time you test them. Start with the memo, since it decides the rest.',
        board: {
          title: 'LAW 401 · Lesson 14: Draft it',
          lines: [
            'Memo: the five questions, the choice, the gaps',
            'Term sheet: the deal between the owners',
            'Checklist: your state’s real forms, fees and dates',
            'Records page: a signature block, a first consent, owners',
          ],
        },
      },
      { say: 'The memo is one page: the business in a line, the five questions answered, the form chosen and why, and what the form does not protect.' },
      { say: 'For Priya and Leo: an LLC, member-managed, taxed as a partnership by default, with liability insurance and no personal guarantee unless pressed.' },
      {
        say: 'Next, the term sheet. These are the terms every two-owner operating agreement must settle. Leave one out and the default rules decide.',
        board: {
          title: 'The term sheet',
          lines: [
            'Contributions and ownership percents',
            'Profit, losses and when cash is paid out',
            'Who decides what; which votes need both',
            'Pay for work; transfers; competition',
            'Leaving: buy-sell, price formula, payment terms',
          ],
        },
      },
      { say: 'Start with ownership. A simple rule is to set percents by the money each puts in. Owners may agree to count work too, but must write it down.' },
      {
        solve: {
          title: 'Ownership from contributions',
          prompt: 'Priya contributes $24,000 and Leo contributes $8,000 in cash. They agree ownership will follow cash contributed. What percent of the LLC does Priya own?',
          answer: 75,
          unit: 'percent',
          accept: ['75%', '75.0'],
          hints: [
            'Add the two contributions to get the total.',
            '$24,000 ÷ $32,000 = ?',
          ],
          solution: 'Total: $24,000 + $8,000 = $32,000. Priya: $24,000 ÷ $32,000 = 0.75, or 75%. Leo owns 25%.',
          after: 'Now write down the rule you used. A number without its reason starts arguments later.',
        },
      },
      { say: 'Leo runs the shop full time; Priya does not. Under most LLC laws, as for partners, there is no default pay for work. So agree a salary.' },
      {
        check: {
          ask: 'Priya owns 75%. Leo worries she could sign a five-year lease or a big loan without him. What should the term sheet do?',
          replies: ['Nothing; 75% always decides everything', 'Name big decisions, like leases and loans, that need both owners', 'Give Leo no vote at all', 'Let the landlord decide'],
          right: 1,
          why: 'A minority owner who runs the business needs a say on the big, risky choices. Listing decisions that need both owners protects him and keeps the peace.',
        },
      },
      {
        say: 'Two terms people forget: transfers and leaving. Who can buy a share, and what happens when an owner quits, dies or is divorced?',
        board: {
          title: 'Transfers and leaving',
          lines: [
            'No sale of a share without the other owner’s consent',
            'Or a right of first refusal: the other may buy first',
            'Leaving: the company or the other owner buys the share',
            'Price: a formula, like a multiple of profit or an appraisal',
            'Paid over time, with a set schedule',
          ],
        },
      },
      {
        check: {
          ask: 'Two years in, Leo wants to sell his 25% to a stranger. Priya objects. What term would settle it best?',
          replies: ['None; owners may always sell to anyone', 'A right of first refusal or a consent requirement', 'A higher salary for Leo', 'A personal guarantee'],
          right: 1,
          why: 'Owners of a small firm choose their co-owners. A consent rule or a right of first refusal lets Priya buy first or block a stranger.',
        },
      },
      {
        say: 'The checklist comes from your own state’s pages, not from memory. Record each item with its source and a date.',
        board: {
          title: 'Checklist columns',
          lines: [
            'Step · form or office · fee · when due · source page',
            'Name search, articles, agent, EIN, bank',
            'Annual report, licenses, sales tax, insurance',
            'Mark anything you could not confirm',
          ],
        },
      },
      { say: 'The records page has three parts: a signature block for the LLC, a first written consent of the members, and an ownership table.' },
      { say: 'The first consent adopts the operating agreement, approves the bank account and names who may sign checks. Keep it to half a page.' },
      { say: 'Write the signature block from lesson eleven: SPOKE & CHAIN LLC, then By, a name and a title. Since both are members who manage, the title is Member.' },
      {
        code: {
          title: 'Three terms of your term sheet',
          kind: 'write',
          prompt: 'Write three terms of your term sheet in plain words: ownership (with the numbers), decisions that need both owners, and what happens when an owner leaves.',
          starter: 'Ownership: Priya owns most of it.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Gives ownership as percents', count: '\\d+\\s?%', min: 2 },
            { name: 'Names decisions that need both', uses: '(both|unanimous|all members)', flags: 'i' },
            { name: 'Covers an owner leaving', uses: '(leav|exit|withdraw|dies|death)', flags: 'i' },
            { name: 'Says how the price is set', uses: '(price|apprais|formula|value)', flags: 'i' },
          ],
          hints: [
            'Ownership: state each owner’s contribution and percent, and the rule (by cash put in).',
            'Decisions: list leases, loans over an amount, new owners, selling the business — both must agree. Leaving: who buys, the price formula, and payment over time.',
          ],
          solution: 'Ownership: Priya contributes $24,000 and owns 75%. Leo contributes $8,000 and owns 25%. Profit and losses follow ownership.\n\nDecisions that need both owners: signing or ending a lease, any loan over $5,000, admitting a new owner, and selling the business. Leo manages the shop day to day for a salary of $2,500 a month.\n\nLeaving: if an owner leaves, dies or wants to sell, the other owner may buy the share first. The price is the share’s part of an appraisal by an agreed appraiser, paid over four years in equal yearly payments.',
          review: 'Are the ownership numbers stated with their rule, the shared decisions listed, and leaving covered with a price method and payment terms?',
          after: 'Plain words a lawyer can turn into clauses. That is exactly what a term sheet is for.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the terms your term sheet still lacks, and one question each you would bring to a licensed lawyer.',
          example: 'Competition: may Leo do repairs on the side? Ask: how does my state treat a noncompete between owners?',
        },
      },
      { say: 'Next time you test the packet: three hard scenarios, a plain reader and a list of fixes.' },
    ],
    recap: [
      'Draft the memo first: the five questions, the form chosen and why, and the gaps insurance must fill.',
      'A term sheet settles ownership, profit and payouts, shared decisions, pay for work, transfers and leaving.',
      'Ownership by cash is a contribution ÷ all contributions. Write the rule beside the number.',
      'Build the checklist from your own state’s pages, with fees, dates and sources; the records page holds a block, a first consent and owners.',
    ],
    words: [
      { term: 'contribution', means: 'what an owner puts into the company: cash, property or agreed work' },
      { term: 'distribution', means: 'cash or property the company pays out to its owners' },
      { term: 'right of first refusal', means: 'a right to buy a share on the same terms before it is sold to an outsider' },
      { term: 'appraisal', means: 'an expert’s estimate of what a business or share is worth' },
      { term: 'organizational consent', means: 'the owners’ first written decision adopting the agreement and opening accounts' },
    ],
    homework: {
      deed: 'Draft all four one-page documents of your founder’s packet',
      how: '1. Write the entity memo. 2. Write the term sheet with every term from the board. 3. Build the checklist from your state’s real pages, with fees and sources. 4. Make the records page. Save all four; file nothing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law401-15',
    title: 'Your project, part 3: test the packet and fix it',
    minutes: 14,
    goals: [
      'Run three hard “what if” scenarios through your founder’s packet',
      'Catch the mistakes drafters really make: gaps, clashing numbers, the wrong signature',
      'Turn what you find into a short, dated fix list, and make the fixes',
    ],
    steps: [
      {
        say: 'You drafted four documents. Today you try to break them. A packet that survives three bad days is one a lawyer could start from.',
        board: {
          title: 'LAW 401 · Lesson 15: Test it',
          lines: [
            '1. Run three “what if” scenarios through the packet',
            '2. Check the numbers agree across all four pages',
            '3. Have a plain reader explain it back to you',
            '4. Write a dated fix list, then make the fixes',
          ],
        },
      },
      { say: 'A scenario test is simple. Tell a short bad-day story, then find the line in your packet that answers it. No line means a gap.' },
      {
        say: 'Here are the three I use for every small business. Run each one through Priya and Leo’s packet with me.',
        board: {
          title: 'Three bad days',
          lines: [
            'A customer is hurt and sues: who pays?',
            'An owner wants out: who buys, at what price, how paid?',
            'A landlord or bank wants a personal guarantee',
          ],
        },
      },
      { say: 'Day one: a customer’s test bike loses a wheel and she breaks her wrist. She sues the shop, and Leo, who fixed the bike.' },
      { say: 'The memo should say the LLC is liable, that Leo is liable for his own negligence, and that liability insurance pays the claim. Does yours?' },
      {
        check: {
          ask: 'The memo says, “As an LLC, the owners can never be sued.” What does your test find?',
          replies: ['Nothing; that is right', 'A gap: a member is still liable for his own wrongs, so insurance is needed', 'That the shop must be a corporation', 'That the customer has no claim'],
          right: 1,
          why: 'Limited liability protects members from the company’s debts, not from their own negligence. The memo must say so and name insurance as the real shield.',
        },
      },
      { say: 'Day two: after two years, Leo wants to leave. Your term sheet says the share is priced by appraisal and paid over four years. Test the math.' },
      {
        solve: {
          title: 'Testing the buyout term',
          prompt: 'An agreed appraiser values Spoke & Chain LLC at $90,000. Leo owns 25%. The term sheet says his share is paid in four equal yearly payments, with no interest. How many dollars is each yearly payment?',
          answer: 5625,
          unit: 'dollars',
          accept: ['$5,625', '5625.00'],
          hints: [
            'First find Leo’s share of the appraised value: 25% of $90,000.',
            '$22,500 ÷ 4 = ?',
          ],
          solution: 'Leo’s share: 0.25 × $90,000 = $22,500. Four equal yearly payments: $22,500 ÷ 4 = $5,625 a year.',
          after: 'The term works, and you found a question: should unpaid amounts carry interest? Put it on your list for the lawyer.',
        },
      },
      { say: 'Day three: the landlord asks Priya for a personal guarantee. Your memo should name it as a gap, and the checklist should say “cap it, burn it off.”' },
      {
        say: 'Next, the mistakes drafters really make. These hide between the pages, so check one page against another, line by line.',
        board: {
          title: 'Mistakes to hunt for',
          lines: [
            'Percents that do not add to 100, or differ page to page',
            'A company name spelled two ways, or without “LLC”',
            'A signature block with no “By” and no title',
            'A fee or date with no source, or an old one',
            'Words like “always” and “never” that the law does not say',
          ],
        },
      },
      {
        check: {
          ask: 'The term sheet gives Priya 75%, but the records page’s ownership table says 70% and 30%. What do you do?',
          replies: ['Keep both; close enough', 'Find which number is right, fix the wrong page, and note the change', 'Average them to 72.5%', 'Delete the ownership table'],
          right: 1,
          why: 'Records that disagree are how ownership fights start. Trace the number to its source, here the cash each put in, fix the page that is wrong, and note it.',
        },
      },
      {
        say: 'Then the plain reader. Give the term sheet to a friend or family member. Ask them to tell you back, in their words, what happens if Leo leaves.',
        board: {
          title: 'The plain-reader test',
          lines: [
            'Hand one page to someone who is not a lawyer',
            'Ask: “What happens if Leo leaves?”',
            'Where they stumble, rewrite the line',
            'You test your words; you give no advice',
          ],
        },
      },
      { say: 'Where they stumble, your words are unclear. You are not asking them for legal advice, and you give none; you are testing your writing.' },
      {
        code: {
          title: 'Your fix list',
          kind: 'write',
          prompt: 'Write a short, dated fix list for your packet: at least three problems your tests found, the page each is on, and the fix you will make.',
          starter: 'Fix list: some things are wrong.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Has a date', uses: '(\\d{1,2}/\\d{1,2}|January|February|March|April|May|June|July|August|September|October|November|December)' },
            { name: 'Lists at least three items', count: '(^|\\n)\\s*(\\d+[.)]|-)', min: 3 },
            { name: 'Names which page or document', uses: '(memo|term sheet|checklist|records page)', flags: 'i' },
            { name: 'Says what the fix is', uses: '(fix|change|add|correct|replace)', flags: 'i' },
          ],
          hints: [
            'Head it with the date. Then one numbered line per problem: the page, what is wrong, what you will do.',
            'For example: “1. Memo: says owners can never be sued. Fix: say members are liable for their own acts; add insurance.” Then two more like it.',
          ],
          solution: 'Fix list, December 6\n\n1. Memo: says owners “can never be sued.” Fix: say members stay liable for their own negligence, and add liability insurance as the shield.\n2. Records page: ownership table shows 70/30. Fix: correct it to 75/25, as in the term sheet, from the cash each put in.\n3. Term sheet: buyout paid over four years says nothing about interest. Fix: add a question for the lawyer.\n4. Checklist: the annual report fee has no source. Fix: add the state page and the date I checked it.',
          review: 'Is it dated, with at least three problems, each tied to a page and a concrete fix?',
          after: 'A dated fix list is how real drafters work. It also shows your packet got better, not just longer.',
        },
      },
      { say: 'Make the fixes the same day. Then rerun the three scenarios. If one still finds a gap, it goes back on the list.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Why test a legal document with “what if” stories, instead of just reading it over once more?',
          look: ['scenario', 'gap', 'answer', 'default', 'fix'],
          model: 'Reading it over, you see what you meant. A bad-day story forces you to find the exact line that answers it. If there is none, the default rules or a court will decide, so it is a gap to fix now.',
        },
      },
      { say: 'Next time you finish the packet, show it, and say what comes next. Bring your fixed pages.' },
    ],
    recap: [
      'Test a packet with three bad days: an injury suit, an owner leaving, and a demand for a personal guarantee.',
      'Hunt the common mistakes: clashing percents, a wrong company name, a block with no “By,” unsourced fees, and “always” or “never.”',
      'A plain reader who explains it back shows where your writing is unclear. You test the words; you give no advice.',
      'Write a dated fix list, make the fixes the same day, and rerun the scenarios.',
    ],
    words: [
      { term: 'scenario test', means: 'running a short “what if” story through a document to find the line that answers it' },
      { term: 'gap', means: 'a question a document does not answer, left to the default rules or a court' },
      { term: 'fix list', means: 'a dated list of problems found in a draft, where each is, and the change to make' },
      { term: 'consistency check', means: 'comparing names, numbers and dates across every page so they agree' },
    ],
    homework: {
      deed: 'Run three scenarios through your founder’s packet and fix what they find',
      how: '1. Run the injury, owner-leaves and guarantee scenarios through all four pages. 2. Check names and percents agree on every page. 3. Ask one person to explain your term sheet back to you. 4. Write a dated fix list, make the fixes, and save both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law401-16',
    title: 'Your project, part 4: finish the packet and show it',
    minutes: 13,
    goals: [
      'Put the founder’s packet into a finished file with an honest cover page',
      'Describe the project truthfully on a résumé and in an interview',
      'Choose what to learn next in business law',
    ],
    steps: [
      {
        say: 'Last lesson of LAW 401. Today you finish the packet, put it in a form you can show, and decide what comes next.',
        board: {
          title: 'LAW 401 · Lesson 16: Finish and show',
          lines: [
            'One file: a cover page and the four documents',
            'An honest label: a training piece, not legal advice',
            'A résumé line and a two-minute story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Start with the cover page. It tells a reader in ten seconds what this is, what is inside, and what it is not.',
        board: {
          title: 'The cover page',
          lines: [
            'Title: Founder’s Packet, Spoke & Chain LLC (imagined)',
            'Contents: memo · term sheet · checklist · records page',
            'Sources checked: your state’s pages, with dates',
            '“A training project. Not legal or tax advice. Not filed.”',
          ],
        },
      },
      { say: 'Save it as one PDF, five pages at most. Name the file plainly, with the date, so you can find it in a year.' },
      { say: 'Leave out anything private. If you used a real friend’s business idea, change the names and numbers, or ask their permission first.' },
      {
        check: {
          ask: 'Which line belongs on the cover page of your packet?',
          replies: ['“Approved by the Secretary of State.”', '“A training project. Not legal or tax advice. Not filed.”', '“Legal advice for any small business.”', '“Guaranteed to protect your savings.”'],
          right: 1,
          why: 'An honest label says what the work is. Claiming state approval, legal advice or a guarantee would mislead a reader, and giving advice needs a license.',
        },
      },
      {
        say: 'Now the résumé line. Name what you made, the skills it shows, and one true detail. No title you do not hold.',
        board: {
          title: 'A résumé line',
          lines: [
            'Drafted a founder’s packet for a two-owner LLC:',
            'entity memo, operating agreement term sheet,',
            'state formation checklist and records page;',
            'tested it against three scenarios and revised it',
          ],
        },
      },
      { say: 'Never write “legal advisor” or “formed an LLC for a client.” You drafted a training packet. Said plainly, that is impressive enough.' },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Interviewers call it STAR.' },
      { say: 'Keep it under two minutes. The part they listen for is the testing: you found a gap, like the missing insurance line, and fixed it.' },
      {
        check: {
          ask: 'An interviewer asks, “Have you formed companies?” What is the honest answer?',
          replies: ['“Yes, many,” since the packet looks real', '“I drafted a training packet for an imagined LLC, and here is how I tested it”', '“No,” and change the subject', '“Yes, but I can’t discuss clients”'],
          right: 1,
          why: 'Say exactly what you did. A true, specific answer about real work beats a claim you cannot back up, and it leads to the question you want: how did you test it?',
        },
      },
      {
        code: {
          title: 'Your STAR story',
          kind: 'write',
          prompt: 'Write your two-minute interview story about the founder’s packet: the situation, the task, what you did, and the result, with one gap you found and fixed.',
          starter: 'I made a packet. It was good.',
          tests: [
            { name: 'Between 90 and 220 words', words: [90, 220] },
            { name: 'Names the packet or its documents', uses: '(packet|term sheet|operating agreement|memo)', flags: 'i' },
            { name: 'Mentions testing or scenarios', uses: '(test|scenario|what if)', flags: 'i' },
            { name: 'Names something found and fixed', uses: '(gap|fix|found|corrected|revised)', flags: 'i' },
            { name: 'Is honest about what it was', uses: '(training|imagined|practice|not legal advice)', flags: 'i' },
          ],
          hints: [
            'Situation and task first: in a business law class you built a training packet for an imagined two-owner bike shop.',
            'Then action and result: you drafted four pages, tested them with three scenarios, found a gap (no insurance line, a 70/30 table), fixed it, and what you learned.',
          ],
          solution: 'In my business associations class, I built a training packet for an imagined bike repair shop with two owners, one putting in most of the money and one doing the work. My task was to give them the papers a new LLC needs in its first month. I wrote an entity memo, an operating agreement term sheet, a formation checklist from my state’s real pages, and a records page. Then I tested it with three bad-day scenarios: an injured customer, an owner leaving, and a landlord asking for a guarantee. The tests found real gaps. My memo said owners could never be sued, which is wrong, so I added a line on insurance. The ownership table did not match the term sheet, so I corrected it. The result was a five-page packet a lawyer could start from. It is not legal advice, but it taught me to check every page against the others.',
          review: 'Does it follow situation, task, action and result, name a real gap that was fixed, and stay honest that it was a training project?',
          after: 'That is a story with a turn in it: you found your own mistake and fixed it. Say it out loud twice before an interview.',
        },
      },
      {
        say: 'And what next. This class is the start of corporate law. Here are the roads that run from it.',
        board: {
          title: 'What to learn next',
          lines: [
            'Contract drafting: turning term sheets into clauses',
            'Securities regulation: how companies raise money legally',
            'Mergers and acquisitions; business and partnership tax',
            'Paralegal: a corporate or business paralegal certificate',
            'Founders: free SBA and SCORE mentoring',
          ],
        },
      },
      { say: 'Whatever road you take, keep the habits: write the deal down, sign as the company, keep records that agree, and test before you trust.' },
      { say: 'If you start a real business one day, take this packet to a licensed lawyer and an accountant in your state. It will save them time and you money.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three ideas from LAW 401 you will carry into any business you join or start.',
          example: 'Sign as the company, with “By” and a title. Write the deal down before the defaults decide. Keep the money separate.',
        },
      },
      { say: 'That is LAW 401. Agency, partnerships, LLCs, corporations and duties: you can now read the papers that run a business. It has been a pleasure.' },
    ],
    recap: [
      'Finish the packet as one dated PDF with a cover page that says plainly what it is and is not.',
      'Leave out private details; change a real friend’s names and numbers, or ask first.',
      'Describe it truthfully: “drafted a training packet,” never “legal advisor.” Tell it as a STAR story under two minutes.',
      'Next roads: contract drafting, securities, M&A and tax, a paralegal certificate, or SBA and SCORE help for founders.',
    ],
    words: [
      { term: 'cover page', means: 'the first page of a packet, saying what it is, what is inside and what it is not' },
      { term: 'portfolio', means: 'a collection of your finished work that you can show an employer' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'securities regulation', means: 'the law governing how companies sell shares and other investments' },
    ],
    homework: {
      deed: 'Finish your founder’s packet as one PDF; write your résumé line and STAR story',
      how: '1. Add a cover page with the honest label and your sources. 2. Save the cover and four pages as one dated PDF. 3. Write a true résumé line. 4. Write your STAR story and say it aloud, under two minutes. 5. Show the packet to one person and note their question.',
      link: 'https://www.score.org/',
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
  {
    ask: 'A business fires its buyer and tells no one. A week later he orders goods in its name from a supplier he has dealt with for years. Is the business likely bound?',
    replies: ['Yes — the supplier may still reasonably believe he has authority', 'No — firing ends all authority at once', 'No — only a written order binds', 'Only if the buyer later pays'],
    right: 0,
    why: 'Firing ends actual authority, but apparent authority lasts while an outsider who dealt with him may still reasonably believe in it. Notice to the supplier would have ended it.',
  },
  {
    ask: 'An agent signs a contract in his own name. The seller knows he buys for some company but not which one. The agent had authority. Who is bound?',
    replies: ['Only the company', 'Only the agent', 'Neither, since no company was named', 'The company, and the agent personally too'],
    right: 3,
    why: 'This is an unidentified principal. The company is bound because the agent had authority, and the agent is a party too, because the seller could not know whom he served.',
  },
  {
    ask: 'Three partners with no agreement put in $50,000, $10,000 and only labor. The firm earns $120,000. Under the default rules, how is the profit split?',
    replies: ['$100,000, $20,000 and $0', '$60,000, $60,000 and $0', '$40,000 to each partner', 'In proportion to hours worked'],
    right: 2,
    why: 'By default partners share profits equally, whatever each invested: $120,000 ÷ 3. Capital is tracked in capital accounts and repaid on winding up, but it does not set the profit share.',
  },
  {
    ask: 'A C corporation earns $200,000, pays 21% federal tax, and pays the rest as a dividend taxed at 15%. What is the total federal tax?',
    replies: ['$42,000', '$65,700', '$72,000', '$30,000'],
    right: 1,
    why: 'Corporate tax is $42,000. The $158,000 dividend is taxed at 15%, $23,700. Together $65,700: the double tax that pass-through forms avoid.',
  },
  {
    ask: 'A Delaware corporation has three directors. Two sign a written consent to issue shares, without a meeting; the third does not sign. What is the result?',
    replies: ['The board has acted, by majority', 'The CEO may approve it instead', 'The board has not acted: action without a meeting needs every director’s consent', 'The shares are issued but must be ratified by the state'],
    right: 2,
    why: 'A board acts at a meeting with a quorum, or without one by unanimous written consent. Two of three signatures is not enough; they must meet or get the third signature.',
  },
  {
    ask: 'Founders hold 9,000,000 shares, and no others are out. The board issues 3,000,000 new shares to an investor. What percent does the investor own?',
    replies: ['25%', '33%', '3%', '75%'],
    right: 0,
    why: 'The investor holds 3,000,000 of 12,000,000 shares after the sale, which is 25%. Dividing by the old 9,000,000 gives the wrong 33%. The founders fall to 75%.',
  },
  {
    ask: 'Which signature on a lease most clearly makes the LLC, and not the person signing, the tenant?',
    replies: ['“Marisol Reyes”', '“Marisol Reyes, owner”', '“Greenway, by Marisol”', '“GREENWAY LANDSCAPING LLC, By: Marisol Reyes, Manager”'],
    right: 3,
    why: 'The exact legal name, then “By” with the signer’s name and title, shows she signs as the company’s agent. The others leave room to argue she signed for herself.',
  },
  {
    ask: 'An owner of a new LLC signs a personal guarantee of its lease, capped at three months’ rent of $5,000. The LLC defaults owing $48,000. The most the landlord can collect from her?',
    replies: ['$15,000', '$48,000', '$5,000', 'Nothing — the LLC shields her'],
    right: 0,
    why: 'The guarantee is her own promise, so limited liability does not shield her, but the cap limits it: 3 × $5,000 = $15,000. The rest is a claim against the LLC.',
  },
  {
    ask: 'One of two LLC managers secretly sells to the company’s customers through his own business, cutting the LLC’s sales. The other owner’s claim is mainly what kind?',
    replies: ['A direct claim for her own lost salary', 'A derivative claim for the company, for breach of loyalty', 'A claim against the customers', 'No claim; managers may compete freely'],
    right: 1,
    why: 'The harm is to the company’s sales, so the claim belongs to the LLC and is brought derivatively, after a demand or a showing that demand would be futile.',
  },
  {
    ask: 'A client asks a paralegal at a business firm, “Should our LLC be member-managed or manager-managed?” What should the paralegal do?',
    replies: ['Recommend member-managed, as most small LLCs are', 'Look it up and answer from the state statute', 'Refuse to discuss the LLC at all', 'Pass the question to the supervising lawyer to advise'],
    right: 3,
    why: 'Choosing among legal options for a client is legal advice, which only a lawyer may give. The paralegal gathers facts and drafts; the lawyer advises.',
  },
];

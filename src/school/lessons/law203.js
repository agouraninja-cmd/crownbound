// LAW 203 — Contracts. Professor Gideon Vanterpool, the Deed Room in the
// Chancery at Gavelrock (stations: the demonstration table, the signing table;
// Rosalind the notary; the peppercorn under glass). Offer, acceptance and
// consideration; defenses and the statute of frauds; what a contract says —
// terms, conditions, the parol evidence rule and the UCC; breach and the
// damages you can prove. American law, as it is today; the common law of
// contracts with Article 2 of the UCC beside it. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law203-1',
    title: 'Offer, acceptance and consideration',
    minutes: 13,
    goals: [
      'Say what makes a promise one the law will enforce',
      'Tell an offer from an invitation, and say how an offer ends',
      'Spot consideration, and spot a promise that lacks it',
    ],
    steps: [
      {
        say: 'Welcome to the Deed Room, and to LAW 203. I’m Professor Vanterpool. We start with a question you will ask all your life: is this a deal?',
        board: {
          title: 'LAW 203 · Lesson 1: Is It a Deal?',
          lines: [
            'A contract: a promise the law will enforce',
            'Offer — acceptance — consideration',
            'How an offer dies',
            'A promise with nothing in return',
          ],
        },
      },
      { say: 'Say Maya texts Dev, “I’ll sell you my bike for $80.” Dev texts back, “Deal.” Most people feel that is a contract. They’re right. Let’s see why.' },
      { say: 'A contract is a promise, or set of promises, the law will enforce. Not every promise: no court cares about “I’ll bring dessert Friday.”' },
      {
        say: 'Courts look for three things before they step in.',
        board: {
          title: 'Forming a contract',
          lines: [
            '1. Offer — one side proposes terms',
            '2. Acceptance — the other agrees to them',
            '   (together: mutual assent, “a meeting of the minds”)',
            '3. Consideration — each side gives something',
            'Also: capacity and a legal purpose (next lesson)',
          ],
        },
      },
      { say: 'An offer lets the other person close the deal just by saying yes. It shows willingness to be bound, on terms definite enough to enforce.' },
      { say: 'Definite means the basics are there: who, what, how much, and usually when. “Would you sell your bike?” is only an inquiry.' },
      {
        check: {
          ask: 'A seller says, “I might sell my car for around $5,000, but I haven’t decided.” Is that an offer?',
          replies: ['Yes — it names a price', 'No — she shows no willingness to be bound yet', 'Yes, if the buyer replies in writing', 'No — offers must be in writing'],
          right: 1,
          why: 'An offer lets the other side close by saying yes. “Might,” “around” and “haven’t decided” leave the seller free. It is an invitation to negotiate, not an offer.',
        },
      },
      {
        say: 'Acceptance is agreement to the offer’s terms, in the way the offer allows. The one who makes the offer is the master of it — they set the terms.',
        board: {
          title: 'How an offer ends',
          lines: [
            'Rejection — “No thanks.”',
            'Counteroffer — “How about $60?” (it rejects, and offers)',
            'Revocation — the offeror takes it back, before acceptance',
            'Lapse — the stated time, or a reasonable time, runs out',
            'Once it ends, “Yes” can no longer accept it',
          ],
        },
      },
      { say: 'The counteroffer trips people up. If Dev answers “How about $60?”, Maya’s $80 offer is dead. His $60 is a new offer, hers to take or refuse.' },
      { say: 'An offeror can usually revoke before acceptance — even after saying she’d hold it open — if the revocation reaches the other side first.' },
      { say: 'One timing rule: an acceptance by a reasonable means, like mail or email, takes effect when sent. A revocation takes effect when received.' },
      {
        check: {
          ask: 'Maya offers the bike at $80. Dev says, “How about $60?” Maya says no. Dev then says, “OK, $80.” Is there a contract?',
          replies: ['Yes — $80 is what Maya first asked', 'Yes, at $70, the middle', 'Not yet — his $60 ended her offer, so “OK, $80” is a new offer for her to accept', 'No — a contract needs a signature'],
          right: 2,
          why: 'The counteroffer rejected the $80 offer, so it was gone. Dev’s “OK, $80” is a fresh offer. If Maya says yes now, there is a contract; until then there isn’t.',
        },
      },
      {
        say: 'Now the third thing, the one that surprises people: consideration. Each side must give something, in exchange for what the other gives.',
        board: {
          title: 'Consideration',
          lines: [
            'A bargained-for exchange of legal value',
            'Each side gives a promise, an act, or something forborne',
            'Courts ask: was there a bargain? Not: was it a good one?',
            'No exchange → no contract (a gift promise)',
          ],
        },
      },
      { say: 'Look at the peppercorn under the glass. Courts don’t weigh whether a trade was fair. A peppercorn can be consideration, if the bargain was real.' },
      { say: 'What fails is the one-sided promise. “I’ll give you $100 next week” asks nothing back. It’s a gift promise, and in general a court won’t enforce it.' },
      { say: 'Past consideration fails too: “Since you helped me move last month, I’ll pay you $50.” The help wasn’t given for the promise, so it wasn’t a trade.' },
      { say: 'And a duty you already owe: a contractor who must finish a $600 repair cannot demand an extra $200 for finishing it. He gave nothing new.' },
      {
        check: {
          ask: 'Which of these is a promise a court would enforce as a contract?',
          replies: ['An aunt promises her nephew $500 as a graduation gift', 'A neighbor says, “Since you fed my cat, I’ll pay you $40”', 'A gym promises access; the member promises $30 a month', 'Someone says, “I’ll buy your guitar for $200 if I feel like it Friday”'],
          right: 2,
          why: 'The gym and the member each give something for the other’s promise. The gift has no exchange, the cat feeding is past, and “if I feel like it” promises nothing — an illusory promise.',
        },
      },
      {
        lab: {
          title: 'Three deals on the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has three deals laid out. Her stamp proves who signed — you decide whether anything was formed.',
          steps: [
            {
              do: 'Read the first text thread',
              ask: 'Tanya: “I’ll pay you $120 to design my flyer by Friday.” Ben: “Sure, will do.” Is there a contract?',
              replies: ['Yes — offer, acceptance, and money for design work', 'No — nothing was signed', 'Not yet — consideration is missing'],
              right: 0,
              why: 'A definite offer, a plain acceptance, and an exchange: his work for her $120. Signing and notaries are not needed. Words and a trade are enough.',
            },
            {
              do: 'Read the second thread',
              ask: 'Sunday: “I’ll hold my truck for you until Friday. $9,000.” Wednesday, a text: “I’m withdrawing that.” Thursday: “I accept!” Contract?',
              replies: ['Yes — she promised to hold it until Friday', 'Yes — he accepted before the deadline', 'No — she revoked before he accepted, and nobody paid to keep it open'],
              right: 2,
              why: 'A bare promise to hold an offer open isn’t consideration, so she could revoke. Her Wednesday revocation reached him before his Thursday yes.',
            },
            {
              do: 'Ask Rosalind about her stamp',
              see: 'Rosalind taps the stamp. “I check your ID and watch you sign. I vouch that you are you. I don’t say the deal is good or even that it is a contract.”',
            },
            {
              do: 'Read the third page',
              ask: 'Mr. Park owes his mechanic $600 for a repair, and adds, “I’ll pay $200 more if you finish on time.” The date was already agreed. Enforceable?',
              replies: ['Yes — a promise is a promise', 'Generally no — the mechanic gave nothing new for the extra $200', 'Yes — the mechanic can always demand more'],
              right: 1,
              why: 'The pre-existing duty rule: promising to do what you already must do isn’t new consideration. Real changes to a deal need something fresh on each side, or a good reason.',
            },
          ],
          record: 'In your own words: why is “I’ll give you my old laptop” different from “I’ll give you my old laptop for $100”?',
          after: 'That is the first test of every contract case: offer, acceptance, consideration. Go through them in order and you will rarely miss.',
        },
      },
      {
        say: 'One safety net: if someone reasonably relied on a promise and was hurt, a court may enforce it anyway. That is promissory estoppel. It is limited.',
        board: {
          title: 'The three questions',
          lines: [
            '1. Was there an offer? (definite, meant to bind)',
            '2. Was it accepted before it ended?',
            '3. Did each side give something in exchange?',
            'No on any → ask about reliance (promissory estoppel)',
          ],
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “I promised my cousin $300 for his birthday, so now I’m legally on the hook.” What do you tell him?',
          look: ['consideration', 'gift', 'exchange', 'enforce'],
          model: 'A promise of a gift has no consideration, because he asked for nothing in return. Courts generally don’t enforce it. He might owe it if the cousin relied on it and was harmed, but not just because he promised.',
        },
      },
    ],
    recap: [
      'A contract is a promise the law will enforce. It needs an offer, an acceptance and consideration.',
      'An offer is a definite proposal the other side can close by saying yes. Rejection, a counteroffer, revocation or lapse ends it.',
      'Consideration is a bargained-for exchange. Courts don’t weigh fairness, but a gift promise, a past favor or a duty already owed won’t do.',
    ],
    words: [
      { term: 'offer', means: 'a proposal on definite terms that the other side can accept to form a contract' },
      { term: 'acceptance', means: 'agreement to the terms of the offer, in the way the offer allows' },
      { term: 'counteroffer', means: 'a reply that changes the terms; it rejects the old offer and makes a new one' },
      { term: 'revocation', means: 'the offeror withdrawing an offer before it is accepted' },
      { term: 'consideration', means: 'what each side gives in a bargained-for exchange; it is what makes a promise a contract' },
      { term: 'illusory promise', means: 'a promise that really commits the speaker to nothing, so it is not consideration' },
      { term: 'promissory estoppel', means: 'enforcing a promise without consideration because someone reasonably relied on it and was harmed' },
    ],
    homework: {
      deed: 'Find the offer, acceptance and consideration in a deal you made',
      how: 'Pick a real deal: a phone plan, a lease, an app’s terms, a job offer. Write three lines: what was the offer, how did you accept (a signature, a click, a payment), and what did each side give. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law203-2',
    title: 'Defenses, and when a contract must be in writing',
    minutes: 14,
    goals: [
      'Name the main defenses to a contract and what each one does',
      'Tell a void contract from a voidable one',
      'Say which contracts must be in writing, and what counts as a writing',
    ],
    steps: [
      {
        say: 'Last time we asked how a contract is formed. Today we ask how a real contract can still be undone, and when a handshake is not enough.',
        board: {
          title: 'LAW 203 · Lesson 2: Defenses',
          lines: [
            'Capacity: minors and others',
            'Fraud, mistake, duress, unfairness, illegality',
            'Void or voidable?',
            'The statute of frauds: when it must be in writing',
          ],
        },
      },
      { say: 'A defense says, “Yes, there was an offer, acceptance and consideration. But I shouldn’t be held to it.” Each is a reason the deal was unfair.' },
      { say: 'First, capacity: the ability to understand what you sign. In most states a person under 18 can cancel a contract. The law protects the young.' },
      { say: 'The minor, not the other side, holds the choice. That’s a voidable contract: valid unless she cancels it. Cancelling is called disaffirming.' },
      {
        say: 'Minors have one limit. For necessities — food, clothing, shelter, medical care — they still owe the reasonable value, not the contract price.',
        board: {
          title: 'Void or voidable?',
          lines: [
            'Voidable: valid until the protected side cancels it',
            '   minor · fraud · mistake · duress · undue influence',
            'Void: never a contract at all',
            '   a deal for something illegal',
            'Unenforceable: real, but a court won’t enforce it',
          ],
        },
      },
      {
        say: 'Fraud is next. Here are its parts, and each one must be there.',
        board: {
          title: 'Fraud: five parts',
          lines: [
            '1. A false statement of a material fact',
            '2. Made knowingly, or recklessly',
            '3. To get you to sign',
            '4. You reasonably relied on it',
            '5. It cost you — remedy: cancel, and damages',
          ],
        },
      },
      { say: 'Fact, not opinion. “Best little car in the county” is puffery, just sales talk. “Never in an accident,” when it was in two, is a false fact.' },
      {
        check: {
          ask: 'A seller says all of these about a used car. Which one could be fraud if false?',
          replies: ['“It’s the best deal you’ll find anywhere.”', '“It runs like a dream.”', '“The odometer reads 41,000, and I’ve never touched it.”', '“You’re going to love it.”'],
          right: 2,
          why: 'A specific, checkable fact about mileage can be a fraud if false. The others are opinion and sales talk: puffery. Courts expect buyers to discount those.',
        },
      },
      { say: 'Mistake is about the world. If both sides are wrong about a basic fact — a “copy” is really the original painting — the deal can be undone.' },
      { say: 'But if only one side is mistaken, usually she’s stuck. A buyer who misjudges a stock’s value can’t cancel. Bad judgment is everyone’s own risk.' },
      {
        say: 'Duress is a wrongful threat that leaves no reasonable choice: “Sign or I’ll hurt you.” Hard bargaining isn’t duress, nor is a real “Pay or I’ll sue.”',
        board: {
          title: 'The rest of the defenses',
          lines: [
            'Duress: a wrongful threat, no reasonable choice',
            'Undue influence: abusing a relationship of trust',
            'Unconscionable: shockingly one-sided, unfairly made',
            'Illegality: a deal to do something unlawful (void)',
          ],
        },
      },
      { say: 'Two more. Unconscionability: a deal so one-sided and unfairly made that a court won’t enforce it. Illegality: a deal to do something unlawful is void.' },
      {
        code: {
          title: 'Cleo and the gaming PC',
          kind: 'write',
          prompt: 'Cleo, 16, spent her babysitting savings on a $900 gaming PC and signed the store’s contract. Two days later she wants her money back. In three to five sentences, say what defense she has and what she must do.',
          starter: 'Cleo signed the contract, so she is stuck with it.',
          tests: [
            { name: 'Names the defense: her age, a minor', uses: 'minor|under 18|16', flags: 'i' },
            { name: 'Says the contract is voidable', uses: 'voidable|disaffirm', flags: 'i' },
            { name: 'Says she must return the computer', uses: 'return', flags: 'i' },
            { name: 'Says she gets her money back or a refund', uses: 'refund|money back|her money|repay|\\$900', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '30 to 120 words', words: [30, 120] },
          ],
          hints: [
            'Start with the defense: because Cleo is a minor, the contract is voidable. Who holds the choice?',
            'Then say what she does: disaffirm the contract, return the computer, and ask for her $900 back.',
          ],
          solution: 'Cleo is a minor, so the contract is voidable at her choice. She can disaffirm it, which cancels the deal. She should return the computer, in the condition it is in. Then the store generally must refund the $900 she paid.',
          review: 'A good answer names the defense (she is a minor), says the contract is voidable and she holds the choice, and says what she does: disaffirm, return the computer, get the refund. Bonus for noting that a necessity would be different.',
          after: 'That’s a short defense memo. The store took a risk selling to a minor, and the law puts the choice with her.',
        },
      },
      {
        say: 'Now the other question: does it have to be in writing? Mostly, no. An oral contract is a real contract. The trouble is only proving what was said.',
        board: {
          title: 'The statute of frauds · MY LEGS',
          lines: [
            'Marriage: a promise made in consideration of marriage',
            'Year: cannot be done within one year of signing',
            'Land: a sale of land or an interest in it',
            'Executor: promising to pay an estate’s debt from your own pocket',
            'Goods of $500 or more (UCC) · Surety: paying another’s debt',
          ],
        },
      },
      { say: 'These need a writing signed by the person being sued. It can be informal: a few emails or texts with the key terms. A typed name can be a signature.' },
      { say: 'The one-year rule asks whether it’s possible to finish within a year. A two-year job can’t be. A deal “for life” can: a person might die next month.' },
      {
        check: {
          ask: 'Kim orally agrees to sell her friend a used couch for $300. The friend backs out. Does Kim need a signed writing to enforce it?',
          replies: ['Yes — all sales need a writing', 'No — a goods sale under $500 doesn’t need one', 'Yes — any deal between friends does', 'Only if a notary was present'],
          right: 1,
          why: 'The goods rule starts at $500. A $300 couch is outside the statute of frauds, so the oral deal is enforceable if Kim can prove it. Proof is the hard part, not the law.',
        },
      },
      {
        solve: {
          title: 'Which oral deals need a writing?',
          prompt: 'Six oral deals: (a) sell a guitar for $300; (b) promise to pay a friend’s $2,000 loan if he doesn’t; (c) a two-year consulting job starting next month; (d) buy a $750 couch; (e) a six-month job at $20 an hour starting Monday; (f) sell a vacant lot. Assume nobody has started and no exception applies. How many need a writing to be enforced?',
          answer: 4,
          hints: [
            'Check each against MY LEGS. A $300 sale of goods is under $500, so (a) is out.',
            '(b) is surety, (c) can’t be done in a year, (d) is goods over $500, (e) can be done in a year, (f) is land.',
          ],
          solution: '(b) surety, (c) can’t be performed within a year, (d) goods of $500 or more, and (f) land need a writing. (a) is goods under $500 and (e) can be finished in six months. That is four.',
          after: 'And if someone has already performed, courts often make exceptions. Never rely on an oral deal for anything big.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what is the difference between a contract that is void and one that is voidable?',
          look: ['voidable', 'cancel', 'protected', 'never'],
          model: 'A void contract is never valid at all, like a deal for something illegal. A voidable one is valid until the protected side, such as a minor or a defrauded buyer, chooses to cancel it.',
        },
      },
    ],
    recap: [
      'Defenses undo a contract that was formed: age, fraud, mistake, duress, unfairness. Most make it voidable, at the protected side’s choice.',
      'Fraud needs a false fact, not puffery. A shared mistake about a basic fact can be a defense. One side’s bad judgment can’t.',
      'Under the statute of frauds, MY LEGS contracts need a writing signed by the person being sued. An oral contract outside it is still enforceable.',
    ],
    words: [
      { term: 'capacity', means: 'the legal ability to make a contract; a minor’s is limited' },
      { term: 'voidable', means: 'valid until the protected side cancels it' },
      { term: 'void', means: 'never a contract at all, such as a deal for an illegal act' },
      { term: 'disaffirm', means: 'for a minor, to cancel a voidable contract' },
      { term: 'puffery', means: 'sales talk and opinion that no one should rely on as fact' },
      { term: 'duress', means: 'a wrongful threat that leaves no reasonable choice but to sign' },
      { term: 'unconscionable', means: 'so one-sided and unfairly made that a court won’t enforce it' },
      { term: 'statute of frauds', means: 'the rule that some contracts must be in a signed writing to be enforced' },
    ],
    homework: {
      deed: 'Look up your state’s statute of frauds and list its categories',
      how: 'Search “[your state] statute of frauds”, then find the statute itself on your state legislature’s website. Copy the list of contracts it covers. Mark which ones match MY LEGS and one that doesn’t. 20 minutes.',
      link: 'https://www.law.cornell.edu/wex/statute_of_frauds',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law203-3',
    title: 'What the contract says: terms, conditions and the UCC',
    minutes: 14,
    goals: [
      'Tell a promise from a condition, and read what a clause does',
      'Say what the parol evidence rule keeps out of a written contract',
      'Say when the UCC governs, and how it differs from the common law',
    ],
    steps: [
      {
        say: 'You have a contract. Now what does it say, and who decides when the words are unclear? Today we read.',
        board: {
          title: 'LAW 203 · Lesson 3: Reading a Contract',
          lines: [
            'Promises and conditions',
            'Key clauses and what each does',
            'The parol evidence rule',
            'Goods and the UCC',
          ],
        },
      },
      { say: 'Most of a contract is promises: “Tenant will pay $1,200 on the first of each month.” Break one and you’ve breached. A condition is different.' },
      {
        say: 'A condition is an event that must happen before a duty begins. Look for the words if, provided that, on condition that, subject to.',
        board: {
          title: 'Promise or condition?',
          lines: [
            'Promise: “Seller will deliver the car by May 1.”',
            'Condition: “Buyer must close only if she gets a loan.”',
            'Broken promise → breach, and damages',
            'Condition not met → no duty arises. No breach.',
          ],
        },
      },
      { say: 'Say a buyer’s duty to buy is “subject to financing.” The bank says no. The buyer walks away. Nobody breached. The condition never happened.' },
      {
        check: {
          ask: 'A job offer says, “Your employment begins June 1, provided you pass a background check.” The check fails. What happened?',
          replies: ['The company breached the contract', 'The employee breached the contract', 'Both sides breached', 'The condition failed, so the company’s duty to employ never started'],
          right: 3,
          why: 'Passing the check is a condition. When it fails, the duty to hire never arises. It isn’t a broken promise by either side.',
        },
      },
      { say: 'When words are unclear, courts begin with plain meaning, read the whole document, and treat a specific clause as stronger than a general one.' },
      { say: 'If a clause is truly ambiguous, courts often read it against the side who wrote it. Writers of contracts should take care.' },
      { say: 'Every contract also carries a promise nobody wrote: to act in good faith and deal fairly. You can’t sabotage the deal and then hide behind its words.' },
      { say: 'Now the parol evidence rule. A final written contract can’t be contradicted by earlier oral promises or drafts. The writing wins.' },
      { say: 'So many contracts say “This is the entire agreement.” That’s an integration, or merger, clause. The salesperson’s talk before signing is out.' },
      {
        lab: {
          title: 'A gym contract at the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has a gym membership she’s about to notarize. Let’s read the clauses that matter before she stamps it.',
          steps: [
            {
              do: 'Read the term clause',
              see: '“This agreement renews each month until you cancel in writing at least 30 days before the next billing date.” It’s an auto-renew with a notice period — read for the notice, not just the price.',
            },
            {
              do: 'Read the entire-agreement clause',
              ask: 'Last week a salesperson promised free towels. They aren’t in the paper, which says “This is the entire agreement.” Can you count on them?',
              replies: ['Probably not — the merger clause and parol evidence rule keep it out', 'Yes — a promise is a promise', 'Yes, because the salesperson works for the gym'],
              right: 0,
              why: 'The writing says it is the whole deal, so earlier oral promises are generally out. If towels matter, get them written into the contract before you sign.',
            },
            {
              do: 'Read the limitation clause',
              see: '“The gym is not liable for lost or stolen items.” A limitation of liability caps or removes what you could recover. Courts read these narrowly, and often won’t apply them to gross negligence.',
            },
            {
              do: 'Read the dispute clause',
              ask: 'It says, “Any dispute will be decided by binding arbitration.” What does that mean?',
              replies: ['The gym chooses the judge', 'A private arbitrator decides the dispute instead of a court', 'You can still sue freely in any court'],
              right: 1,
              why: 'Arbitration moves a dispute out of court to a neutral private decider, whose decision usually binds both sides. Courts generally enforce these clauses.',
            },
            {
              do: 'Read the last clause',
              see: '“If any part of this agreement is unenforceable, the rest stays in effect.” That is a severability clause. A bad term gets cut out; the rest survives.',
            },
          ],
          record: 'In your own words: which one clause would you most want to read before signing a gym contract, and why?',
          after: 'Rosalind stamps it. She doesn’t care what it says; you should. Read the term, the cancel rule, the fees and the dispute clause every time.',
        },
      },
      {
        say: 'Last piece: contracts follow different rulebooks. Sales of goods follow Article 2 of the Uniform Commercial Code, the UCC, in nearly every state.',
        board: {
          title: 'Common law or UCC?',
          lines: [
            'UCC Article 2: sale of goods (things you can move)',
            '   a car, 200 chairs, a laptop',
            'Common law: services, land, employment',
            '   a haircut, a house, a job',
            'Mixed deal: ask which is the main purpose',
          ],
        },
      },
      {
        say: 'The UCC is more flexible, built for business. These are the differences that matter most.',
        board: {
          title: 'What the UCC changes',
          lines: [
            'Firm offer: a merchant’s signed promise holds, up to 3 months',
            'Reply with small new terms can still be an acceptance',
            'Open price is fine: a reasonable price fills the gap',
            'A good-faith change needs no new consideration',
            'Implied warranty: goods fit for ordinary use',
          ],
        },
      },
      { say: 'That last one is the warranty of merchantability: a merchant’s goods work for their normal purpose, unless the contract clearly disclaims it.' },
      {
        check: {
          ask: 'You hire a contractor to build you a deck: lumber and labor. Which rulebook governs?',
          replies: ['The UCC, because lumber is a good', 'Federal law only', 'The common law — the deal is mostly services', 'The UCC, because it was in writing'],
          right: 2,
          why: 'The main purpose is the work of building, not the sale of lumber. Services and construction fall under the common law. Buying the lumber alone would be a sale of goods.',
        },
      },
      {
        code: {
          title: 'Draft a condition',
          kind: 'write',
          prompt: 'Write one sentence for a home-sale contract that makes the buyer’s duty to close depend on her getting a mortgage loan approved by June 1. Use the language of a condition.',
          starter: 'The buyer will buy the house.',
          tests: [
            { name: 'Uses condition language: if, provided, subject to', uses: 'if |provided|subject to|conditioned|contingent|only if', flags: 'i' },
            { name: 'Mentions a mortgage or loan', uses: 'mortgage|loan|financing', flags: 'i' },
            { name: 'Names the date, June 1', uses: 'June 1', flags: 'i' },
            { name: 'Names the buyer’s duty to close or buy', uses: 'close|buy|purchase', flags: 'i' },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: '15 to 60 words', words: [15, 60] },
          ],
          hints: [
            'A condition clause often starts with “The buyer’s obligation to close is conditioned on…” or “subject to…”.',
            'Say what must happen (loan approval) and by when (June 1). Use the word “if” or “provided.”',
          ],
          solution: 'The buyer’s obligation to close on the purchase is subject to the buyer receiving written approval of a mortgage loan on or before June 1; if the loan is not approved by then, the buyer may cancel and recover her deposit.',
          review: 'A good clause names the event (loan approval), the deadline (June 1) and the duty it controls (closing). Credit for saying what happens if the condition fails.',
          after: 'Now your buyer isn’t locked in if the bank says no. That one sentence can save a family their deposit.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does the parol evidence rule do, and what clause makes it stronger?',
          look: ['written', 'earlier', 'oral', 'integration'],
          model: 'When a contract is a complete final writing, earlier oral promises or drafts can’t be used to contradict it. A merger or integration clause, which says the writing is the entire agreement, makes that stronger.',
        },
      },
    ],
    recap: [
      'A broken promise is a breach. A condition not met means a duty never arises. Look for “if,” “provided that” and “subject to.”',
      'Courts read plain meaning and the whole document. An integration clause and the parol evidence rule keep earlier talk out of a final writing.',
      'Sales of goods follow the UCC: firm offers, flexible replies, open prices, an implied warranty. Services and land follow the common law.',
    ],
    words: [
      { term: 'condition', means: 'an event that must happen before a party’s duty begins' },
      { term: 'parol evidence rule', means: 'a complete written contract can’t be contradicted by earlier oral or written deals' },
      { term: 'integration clause', means: 'a clause saying the writing is the entire agreement; also called a merger clause' },
      { term: 'severability', means: 'a clause that keeps the rest of a contract alive if one term is struck down' },
      { term: 'arbitration', means: 'having a private neutral decide a dispute instead of a court' },
      { term: 'UCC', means: 'the Uniform Commercial Code; Article 2 governs sales of goods' },
      { term: 'merchantability', means: 'the implied warranty that a merchant’s goods are fit for their ordinary use' },
    ],
    homework: {
      deed: 'Read a real contract and mark five clauses',
      how: 'Take a lease, a gym or phone contract, or an app’s terms. Find and mark: the term and renewal, how to cancel, fees, any arbitration or limit-of-liability clause, and the governing law. Write one line on what each does. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law203-4',
    title: 'Breach and remedies: the damages you can prove',
    minutes: 14,
    goals: [
      'Tell a material breach from a minor one',
      'Work out expectation damages in a simple case',
      'Say when a court orders performance, and why mitigation matters',
    ],
    steps: [
      {
        say: 'Someone didn’t do what they promised. The question is no longer is it a contract, but what is it worth. Let’s count.',
        board: {
          title: 'LAW 203 · Lesson 4: Breach and Remedies',
          lines: [
            'Material or minor breach',
            'Expectation damages: put you where you would have been',
            'Mitigation, and what you can’t recover',
            'When money won’t do',
          ],
        },
      },
      { say: 'A breach is a failure, without a legal excuse, to perform a duty in the contract. The first question is how bad it was.' },
      { say: 'A material breach takes away the benefit you bargained for: you may stop and sue for all of it. A minor breach: sue for damages, but keep performing.' },
      { say: 'A contractor who builds a $20,000 kitchen but picks the wrong knob finish has substantially performed. The owner pays, less the cost to fix the knobs.' },
      {
        check: {
          ask: 'A caterer is hired for a wedding and doesn’t show up at all. Is that a material breach?',
          replies: ['No — it’s minor, so the couple must still pay', 'Yes — they got none of what they bargained for', 'Only if it was in writing', 'No — the couple can only sue after a year'],
          right: 1,
          why: 'Total failure to perform is the clearest material breach. The couple is excused from paying, may hire someone else, and can sue for the extra cost.',
        },
      },
      { say: 'Ahead of time works too. Anticipatory repudiation is a clear “I won’t perform.” The other side may wait a reasonable time or sue right away.' },
      {
        say: 'The main remedy is money damages, and the goal is expectation: put the wronged side where they would be if the contract had been performed.',
        board: {
          title: 'Expectation damages',
          lines: [
            'What you expected − what you actually got',
            '+ extra costs caused by the breach',
            '− costs you saved by not performing',
            'Cover: you buy a substitute; damages = cover − contract',
            'Resale: seller’s damages = contract price − resale price',
          ],
        },
      },
      {
        say: 'Worked by me: a baker’s $1,200 party-cake order is canceled after baking. She resells the cakes for $900. Damages: $1,200 − $900 = $300.',
        board: {
          title: 'Worked: the baker',
          lines: [
            'Contract price:  $1,200',
            'Resale price:      $900',
            'Damages: 1,200 − 900 = $300',
            'Plus any reasonable extra costs of the resale',
          ],
        },
      },
      {
        solve: {
          title: 'The missing chairs: cover',
          prompt: 'A restaurant contracts to buy 200 chairs at $45 each. The seller never delivers. The restaurant buys 200 equal chairs elsewhere at $52 each, paying $120 extra for rush shipping. What are its damages?',
          answer: 1520,
          unit: 'dollars',
          accept: ['$1,520', '1520.00'],
          hints: [
            'Cover price is 200 × $52. The contract price is 200 × $45.',
            'Cover − contract = $10,400 − $9,000. Then add the $120 for rush shipping.',
          ],
          solution: 'Cover: 200 × $52 = $10,400. Contract: 200 × $45 = $9,000. Difference: $1,400. Add the $120 rush shipping, an incidental cost caused by the breach: $1,520.',
          after: 'Cover is the buyer’s remedy: buy the substitute fast, keep the receipts, and the seller pays the gap.',
        },
      },
      { say: 'Now a limit. Mitigation: the wronged side must take reasonable steps to keep losses down. You can’t let damages pile up and then bill for them.' },
      {
        solve: {
          title: 'The fired employee: mitigation',
          prompt: 'Lin is hired for six months at $4,000 a month and fired without cause after two months. She takes a new job at $2,500 a month that lasts the four remaining months. What are her contract damages?',
          answer: 6000,
          unit: 'dollars',
          accept: ['$6,000', '6000.00'],
          hints: [
            'What would she have earned in the four remaining months? 4 × $4,000.',
            'Subtract what she actually earned: 4 × $2,500. That’s $16,000 minus $10,000.',
          ],
          solution: 'Remaining pay: 4 × $4,000 = $16,000. She earned 4 × $2,500 = $10,000 in the new job, which she was required to seek. Damages: $16,000 − $10,000 = $6,000.',
          after: 'Had she refused a comparable job, a court could have cut her damages by what she could have earned.',
        },
      },
      { say: 'Other losses, called consequential damages, count only if foreseeable at signing. In Hadley v. Baxendale (England, 1854), a mill’s profits did not.' },
      {
        check: {
          ask: 'A seller delivers an oven late. The baker claims lost wedding-cake profits, but the seller was never told about wedding orders. Likely result?',
          replies: ['Recover all lost profits, however large', 'Recover nothing at all', 'Recover only what was foreseeable then, which may not include those profits', 'Recover triple damages'],
          right: 2,
          why: 'Consequential damages must have been foreseeable to the seller when the contract was made. Tell the other side what rides on the deal, and it may become foreseeable.',
        },
      },
      {
        say: 'Money isn’t always enough. For land, or a one-of-a-kind thing, a court may order specific performance: do what you promised.',
        board: {
          title: 'Other remedies',
          lines: [
            'Specific performance: land, unique goods; never personal work',
            'Reliance: pay back what you spent counting on the deal',
            'Restitution: give back a benefit that was received',
            'Liquidated damages: an agreed sum, if a fair forecast',
            'A penalty clause is not enforced; punitive damages rarely',
          ],
        },
      },
      { say: 'And a courtroom reminder: in the U.S., each side usually pays its own lawyer, unless the contract or a statute says the loser pays.' },
      { say: 'Last, proof. Damages must be shown with reasonable certainty: invoices, pay stubs, receipts. “I think I lost a lot” is not evidence.' },
      {
        check: {
          ask: 'A one-of-a-kind antique clock is sold, then the seller refuses to hand it over. What can a court order?',
          replies: ['Only the market price in damages', 'Specific performance: delivering the clock', 'Nothing; contracts for antiques are void', 'Punitive damages equal to double the price'],
          right: 1,
          why: 'Unique goods are why specific performance exists: money can’t buy another one. For ordinary goods, a buyer covers and sues for the difference instead.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why do courts make a wronged party mitigate, and what does mitigation do to damages?',
          look: ['reasonable', 'reduce', 'avoid', 'losses'],
          model: 'The law wants losses kept small, so a wronged party must take reasonable steps to avoid them. What could have been avoided is subtracted from the damages, as with a fired worker’s new job.',
        },
      },
    ],
    recap: [
      'A material breach excuses the other side and lets them sue for all damages. A minor breach allows damages but the contract continues.',
      'Expectation damages put the wronged side where performance would have: contract versus cover or resale, plus extra costs, minus costs saved.',
      'Losses must be reasonably certain, foreseeable and mitigated. Specific performance is for land and unique things. Penalty clauses fail.',
    ],
    words: [
      { term: 'breach', means: 'failing, without legal excuse, to do what a contract requires' },
      { term: 'material breach', means: 'a failure that takes away the main benefit of the deal' },
      { term: 'expectation damages', means: 'money that puts you where you would be if the contract had been performed' },
      { term: 'cover', means: 'a buyer’s purchase of a substitute after a seller’s breach' },
      { term: 'mitigation', means: 'the duty to take reasonable steps to keep your losses down' },
      { term: 'specific performance', means: 'a court order to do what the contract promised' },
      { term: 'liquidated damages', means: 'a sum agreed in advance for a breach; enforceable only if a reasonable forecast' },
    ],
    homework: {
      deed: 'Find a cancellation or late-fee clause and test it',
      how: 'Take a lease, gym or phone contract. Find a late fee, cancellation fee or deposit clause. Ask: is it a fair forecast of the other side’s loss (liquidated damages) or an overreach (a penalty)? Write three lines. 15 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law203-5',
    title: 'Formation on harder facts: rewards, options and forms',
    minutes: 13,
    goals: [
      'Decide whether a reward-style offer was accepted, and when it can be revoked',
      'Say what an option and a merchant’s firm offer do to an offer’s life',
      'Work the battle of the forms when two businesses send different paperwork',
    ],
    steps: [
      {
        say: 'Welcome back to the Deed Room. In unit one you learned the tests. Now we use them on messier facts, the kind that really land on a desk.',
        board: {
          title: 'LAW 203 · Lesson 5: Formation, Harder Cases',
          lines: [
            'Method: set each fact beside the element it proves',
            'Offer → acceptance → consideration',
            'Then ask: did the offer end before the yes?',
            'Today: rewards, options, and the battle of the forms',
          ],
        },
      },
      { say: 'My habit, from twenty-five years of practice: never argue the whole case at once. Write each fact down, then ask which element it proves or breaks.' },
      {
        say: 'First case. Mia posts, “$200 reward for my lost dog, to whoever returns her.” Tom knows about the sign, finds the dog and brings her home.',
        board: {
          title: 'A reward is a one-sided offer',
          lines: [
            'Unilateral contract: the offer asks for an ACT, not a promise',
            'Accepted by doing the act — Tom returns the dog',
            'Mia now owes the $200',
            'Once someone starts performing, most courts bar revocation',
          ],
        },
      },
      { say: 'Tom never said “I accept.” He didn’t need to. The offer invited an act, and the act was the acceptance. The dog back home is his consideration.' },
      { say: 'And if Mia pulls the sign down after Tom is already carrying the dog up her street? Most courts won’t let her. He had begun the very thing she asked.' },
      {
        check: {
          ask: 'A store posts, “$50 to anyone who finds our lost cat.” Jo knows about it and returns the cat. Is the store bound to pay?',
          replies: ['No — Jo never promised anything first', 'Yes — returning the cat accepted the offer', 'No — rewards need a signed writing', 'Only if Jo says “I accept” aloud'],
          right: 1,
          why: 'The offer asked for an act. Doing it is the acceptance and the consideration, and no writing is needed for a deal of this size.',
        },
      },
      {
        say: 'Second case: holding an offer open. Remember, a bare promise to hold an offer open can usually be taken back. Two things change that.',
        board: {
          title: 'Holding an offer open',
          lines: [
            'Option contract: someone PAYS to keep it open',
            '  “$100 now, and the house is yours to buy till June 1”',
            'Firm offer (UCC 2-205): a merchant’s SIGNED writing',
            '  says it will stay open — no payment needed',
            '  holds as stated, but for three months at most',
          ],
        },
      },
      { say: 'The firm offer is a business rule for goods. A hardware wholesaler writes, “This price is good for 30 days,” and signs. That promise holds.' },
      {
        check: {
          ask: 'A merchant signs a quote for 20 chairs: “Price good for 30 days.” On day 10 she withdraws it. On day 15 the buyer accepts. Contract?',
          replies: ['No — every offer can be revoked at will', 'No — the buyer waited too long', 'Yes — a merchant’s signed firm offer stays open as promised', 'Only if the buyer paid a deposit'],
          right: 2,
          why: 'Under UCC 2-205 a merchant’s signed assurance to hold an offer open is binding without payment, up to three months. Her day-10 revocation did not work.',
        },
      },
      {
        say: 'Third case, the one businesses fight over: the battle of the forms. A buyer sends a purchase order, and the seller replies on its own form.',
        board: {
          title: 'The battle of the forms (UCC 2-207)',
          lines: [
            'Common law: a reply that changes terms is a counteroffer',
            'Sale of goods: a reply can still ACCEPT, even with new terms',
            '  unless it is expressly conditional on the new terms',
            'Between merchants, extra terms join the deal unless they',
            '  materially alter it, the offer forbade them, or one objects',
          ],
        },
      },
      { say: 'Why the change? Businesses ship goods on forms nobody reads. The UCC would rather save the deal than throw it out over fine print.' },
      { say: 'Worked case: a bakery orders 500 boxes at $0.40 each. The box maker’s acknowledgment says yes, same price, and adds, “All disputes go to arbitration.”' },
      { say: 'The reply accepts. The arbitration line is only a proposal. Many courts call arbitration a material change, so it likely stays out of the contract.' },
      {
        check: {
          ask: 'In the box case, the maker’s reply instead said, “We accept ONLY IF the buyer agrees to our terms.” What changes?',
          replies: ['Nothing; it is still an acceptance', 'It becomes a counteroffer, since it is expressly conditional', 'The contract is void', 'The bakery must pay double'],
          right: 1,
          why: 'A reply made expressly conditional on the new terms is not an acceptance. It rejects and offers, so the bakery would have to agree before a contract forms.',
        },
      },
      {
        solve: {
          title: 'How long can a firm offer last?',
          prompt: 'A merchant signs a firm offer: “This price stays open for 6 months.” Under UCC 2-205, with no payment for the promise, how many months at most does it bind her?',
          answer: 3,
          unit: 'months',
          accept: ['three', '3 months'],
          hints: [
            'The statute puts a ceiling on how long the promise holds without payment.',
            'It is a quarter of a year.',
          ],
          solution: 'A firm offer holds as the merchant stated, but never more than three months under UCC 2-205. For longer, the other side would pay for an option.',
          after: 'Good. If a buyer truly needs six months, buy an option; don’t count on a firm offer.',
        },
      },
      { say: 'Your turn. This one is a cleaning service, so the common law applies here, not the UCC. Watch what the reply does to the offer.' },
      {
        code: {
          title: 'Is there a contract after Delta’s reply?',
          kind: 'write',
          prompt: 'Rao Café emails Delta Cleaning: “We offer you $600 a month to clean our café, starting June 1.” Delta replies: “Accepted, but we charge $700.” In 3 to 5 sentences, say whether there is a contract.',
          starter: 'There is a contract because Delta said accepted.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names the counteroffer', uses: 'counteroffer', flags: 'i' },
            { name: 'Says Rao’s offer was rejected', uses: 'reject', flags: 'i' },
            { name: 'Says what Rao must do', uses: 'accept', flags: 'i' },
            { name: 'Under 110 words', words: [null, 110] },
          ],
          hints: [
            'Under the common law, does a reply that changes the price accept the offer?',
            'Delta’s $700 is a new offer. What happened to Rao’s $600 offer, and what would Rao have to do for a contract to exist?',
          ],
          solution: 'There is no contract yet. Delta’s reply changed the price, so it was a counteroffer, not an acceptance. A counteroffer rejects the original $600 offer. Delta’s $700 is now a new offer, and a contract forms only if Rao accepts it.',
          review: 'Look for: the changed price makes a counteroffer; the first offer is rejected; no contract until Rao accepts $700.',
          after: 'Right: a house cleaning is a service, so the common law applies, and under it a changed term is a counteroffer.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “A business sent me a form with extra terms, but I never signed, so they don’t count.” What would you tell him?',
          look: ['acceptance', 'terms', 'material', 'conditional'],
          model: 'Signing isn’t the only way to agree. Between merchants, a reply can still accept an offer and its extra terms can become part of the deal unless they materially change it. If the reply was expressly conditional, though, it was a counteroffer.',
        },
      },
    ],
    recap: [
      'A reward-style offer is accepted by doing the act. Once someone has begun, most courts won’t let it be revoked.',
      'An offer stays open if someone pays for an option, or if a merchant signs a firm offer, which holds up to three months.',
      'In a battle of the forms, a reply with new terms can still accept. Between merchants, material changes and conditional replies stay out.',
    ],
    words: [
      { term: 'unilateral contract', means: 'a deal where the offer asks for an act, and doing the act is the acceptance' },
      { term: 'option contract', means: 'a paid promise to keep an offer open for a set time' },
      { term: 'firm offer', means: 'a merchant’s signed promise to hold an offer open for goods, up to three months' },
      { term: 'battle of the forms', means: 'the clash of two businesses’ preprinted forms with different terms' },
      { term: 'material alteration', means: 'a change that would surprise or burden the other side, like an arbitration clause' },
      { term: 'mutual assent', means: 'both sides agreeing to the same deal' },
    ],
    homework: {
      deed: 'Mark up one real quote or offer: how long does it stay open?',
      how: '1. Find a real offer: a store quote, a rental price quote, a job offer email, or a coupon. 2. Write down who made it, what it asks for, and how it can be accepted. 3. Find out whether it says how long it stays open. If it does not, write what a reasonable time might be. 4. Save the page with your three notes. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law203-6',
    title: 'Working a defense: fraud, mistake and the writing rule',
    minutes: 14,
    goals: [
      'Walk a messy set of facts through the defenses in a fixed order',
      'Say what a successful defense gets the wronged side',
      'Use the main exceptions to the statute of frauds',
    ],
    steps: [
      {
        say: 'A defense is a claim that a real contract should still be undone. Today you will work them on a fact pattern, in order, and say what each one wins.',
        board: {
          title: 'LAW 203 · Lesson 6: Working a Defense',
          lines: [
            '1. Was a contract formed? (offer, acceptance, consideration)',
            '2. Is there a defense? (capacity, fraud, mistake, duress…)',
            '3. Must it be in writing? Is there an exception?',
            '4. What does the winner get?',
          ],
        },
      },
      { say: 'Order matters. A student who jumps to fraud before asking whether a deal existed will argue the wrong case. Move through the four steps every time.' },
      { say: 'Step four first, because people forget it. When a voidable contract is canceled, the usual remedy is rescission: each side gives back what it got.' },
      {
        say: 'Case one. A seller tells Ana a used car has “no accidents.” The history report later shows two. Ana had read the report only after signing.',
        board: {
          title: 'Fraud: does it fit?',
          lines: [
            'A false statement of FACT (“no accidents”) — not opinion',
            'The seller knew it was false, or did not care',
            'Meant to make Ana sign — and she reasonably relied on it',
            'She lost money because of it',
            'Result: Ana may rescind, or keep the car and sue for damages',
          ],
        },
      },
      { say: 'Reasonable reliance matters. Had Ana read the report first and signed anyway, her reliance would not be reasonable, and her case would be weak.' },
      { say: 'Notice she gets a choice. She can undo the deal and get her money back, or keep the car and recover the difference. She picks, not the seller.' },
      {
        check: {
          ask: 'A used-laptop seller says, “Great machine!” and “The battery was replaced last month” (false). Which statement can support fraud?',
          replies: ['“It’s a great machine” — it was promised', 'Both are equally fraud', 'Neither; sellers may say anything', '“The battery was replaced last month” — a false statement of fact'],
          right: 3,
          why: 'Fraud needs a false statement of fact. “Great machine, my favorite” is puffery and opinion. The battery claim can be checked and proved false.',
        },
      },
      {
        say: 'Case two, mistake. A contractor bids $38,000 for a job and meant $83,000. He swapped two digits. The owner accepts the bid.',
        board: {
          title: 'One-sided mistake: the usual rule',
          lines: [
            'Normally you are stuck with your own mistake',
            'Relief is possible if the other side KNEW or SHOULD HAVE',
            '  KNOWN of the error (a bid far below all the others)',
            'Or if enforcing it would be unfair, and you acted fast',
            'Both sides wrong about a basic fact → mutual mistake',
          ],
        },
      },
      { say: 'With five other bids near $80,000, a $38,000 bid should raise eyebrows; he can’t snap it up. If it was only a bit low, the contractor is stuck.' },
      { say: 'Mutual mistake needs a basic fact, not a guess at value. Two people guessing a painting’s worth wrong is not it. Both wrong about what it is, is.' },
      {
        say: 'Now the writing rule. Last unit you learned the statute of frauds. In practice the exceptions matter just as much.',
        board: {
          title: 'Statute of frauds: the exceptions',
          lines: [
            'Land: part performance (he took possession AND paid or built)',
            'Goods: made specially for you, or already paid or accepted',
            'Goods: the other side admits the deal in court',
            'Merchants: written confirmation, no written objection in 10 days',
            'Any: promissory estoppel (reasonable reliance)',
          ],
        },
      },
      { say: 'Be careful with the last of those. An exception lets the deal be enforced without a writing. You must still prove that the oral agreement was made.' },
      {
        check: {
          ask: 'Two firms agree orally on $8,000 of supplies. The seller mails a signed confirmation. The buyer is silent a month, then backs out. Writing rule?',
          replies: ['Yes — he never signed anything', 'Yes — oral deals over $500 never count', 'No, only because the price was under $10,000', 'Probably not — he did not object in writing within 10 days'],
          right: 3,
          why: 'The merchant’s confirmation rule: a recipient who does not object in writing within 10 days loses the defense. The seller must still prove the oral deal happened.',
        },
      },
      {
        check: {
          ask: 'A print shop starts 300 banners with a customer’s name on them. The order was only oral. He cancels. What does the writing rule say?',
          replies: ['It protects the customer; goods over $500 need a writing', 'It likely does not protect him; goods made specially for him are an exception', 'It voids the order', 'It decides who pays the lawyers'],
          right: 1,
          why: 'Goods made specially for a buyer, which the seller cannot easily resell, and where the seller has begun work, fall under an exception to the writing rule.',
        },
      },
      { say: 'The exceptions excuse the missing writing. They do not prove the deal. Keep emails, texts and receipts, because they are your proof.' },
      { say: 'A quick drill on the writing rule: five oral deals. Remember the one-year rule asks what is possible, not what is likely.' },
      {
        solve: {
          title: 'Which oral deals need a signed writing?',
          prompt: 'Five oral deals: (1) an 18-month job; (2) a sale of a $300 bike; (3) a sale of a $4,000 used car; (4) a promise to pay a friend’s loan if the friend doesn’t; (5) mowing a neighbor’s lawn weekly this summer. How many need a signed writing to be enforced?',
          answer: 3,
          hints: [
            'Use MY LEGS: a job that cannot be finished in a year, goods of $500 or more, and a promise to pay another’s debt all qualify.',
            'Deals 1, 3 and 4 qualify. The $300 bike is under the line, and a summer’s lawn mowing can be done within a year.',
          ],
          solution: 'Deal 1 cannot be performed within a year. Deal 3 is goods of $500 or more. Deal 4 is a promise to pay another’s debt. The $300 bike is under $500, and a summer’s mowing can finish within a year. That is 3.',
          after: 'Good. One-year rules look at what is possible, not at what is likely.',
        },
      },
      {
        code: {
          title: 'Name the defense and the remedy',
          kind: 'write',
          prompt: 'Ana bought a car for $6,000 after the seller said, “No accidents.” A report shows two. In 3 to 5 sentences, name the defense, say why it fits, and say what Ana can ask a court for.',
          starter: 'Ana can get her money back.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names fraud or misrepresentation', uses: 'fraud|misrepresent', flags: 'i' },
            { name: 'Mentions a false fact', uses: 'fact|false', flags: 'i' },
            { name: 'Names a remedy', uses: 'rescind|rescission|cancel|damages', flags: 'i' },
            { name: 'Under 120 words', words: [null, 120] },
          ],
          hints: [
            'Which defense turns on a false statement of fact that the other side meant her to rely on?',
            'Name the remedy: she can undo the deal, or keep the car and ask for damages.',
          ],
          solution: 'The defense is fraud, also called misrepresentation. The seller stated a false fact, “no accidents,” knowing or not caring that it was untrue, and Ana relied on it when she signed. She can ask a court to rescind the sale and return her $6,000, or to keep the car and award damages.',
          review: 'Look for: fraud named; a false fact reasonably relied on; rescission or damages offered as her choice.',
          after: 'Clean. You named the defense, gave the reason, and said what it wins.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own four-step checklist for working a contract dispute: the four questions in order, in your words.',
          example: '1. Was there a deal? 2. Is there a defense? 3. Does it need a writing, and is there an exception? 4. What does the winner get?',
        },
      },
    ],
    recap: [
      'Work a case in order: was a contract formed, is there a defense, must it be written, and what does the winner get.',
      'Fraud needs a false statement of fact, meant to be relied on. A one-sided mistake usually binds, unless the other side knew or should have known.',
      'The writing rule has exceptions: part performance, special goods, admissions, merchant confirmations and reliance. The deal must still be proved.',
    ],
    words: [
      { term: 'rescission', means: 'undoing a contract so each side gives back what it received' },
      { term: 'misrepresentation', means: 'a false statement of fact that induces someone to agree' },
      { term: 'reasonable reliance', means: 'acting on a statement in a way a sensible person would' },
      { term: 'mutual mistake', means: 'both sides wrong about a basic fact of the deal' },
      { term: 'part performance', means: 'acts under an oral land deal, like moving in and paying, that can replace a writing' },
      { term: 'merchant’s confirmation', means: 'a written confirmation of an oral deal that becomes binding if not objected to in 10 days' },
    ],
    homework: {
      deed: 'Spot a defense in a real sales claim or ad and write two lines',
      how: '1. Find a real ad or product claim: a used-car listing, a phone ad, a store sign, or an online listing. 2. Mark which statements are facts you could check and which are puffery. 3. For one factual claim, write two lines: how you would check it, and what a false answer would give a buyer. Save the page. About 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law203-7',
    title: 'Reading clauses closely: ambiguity, conditions, integration',
    minutes: 13,
    goals: [
      'Sort a clause into a promise or a condition, and say what its failure means',
      'Settle an unclear clause with the rules courts really use',
      'Say what the parol evidence rule keeps out and what it lets in',
    ],
    steps: [
      {
        say: 'Today is close reading. Most contract fights are not about whether there was a deal. They are about what one sentence of it means.',
        board: {
          title: 'LAW 203 · Lesson 7: Close Reading',
          lines: [
            'Promise or condition?',
            'When the words are unclear: the courts’ ladder',
            'What the parol evidence rule shuts out — and lets in',
            'Rewriting a clause so it can’t be argued',
          ],
        },
      },
      { say: 'Begin with the sorting question. A promise is a duty. A condition is an event that has to happen first, or a duty never starts.' },
      { say: 'Read: “Buyer will pay $250,000 on closing, provided the home passes inspection.” “Will pay” is a promise. “Provided” makes inspection a condition.' },
      { say: 'If a promise fails, you have a breach and can sue. If a condition fails, there is no duty to perform. The buyer can walk, and nobody has breached.' },
      {
        say: 'So learn the signal words. They are your first clue, though the whole sentence decides.',
        board: {
          title: 'Signal words',
          lines: [
            'Promise: will, shall, agrees to, must',
            'Condition: if, provided that, subject to, on condition that',
            'Condition: unless, until, only if',
            'Failed promise → breach; failed condition → no duty',
          ],
        },
      },
      {
        check: {
          ask: '“The contractor’s duty to start work is subject to the owner delivering permits by May 1.” The owner delivers none. What is true?',
          replies: ['The owner has breached, and the contractor must still start', 'The condition failed, so the contractor’s duty to start has not begun', 'The contract was never formed', 'The contractor owes the owner damages'],
          right: 1,
          why: 'Words like “subject to” make the permits a condition. Until the owner satisfies it, the contractor’s duty to start never arises.',
        },
      },
      {
        say: 'Now unclear words. A 1960 case asked if “chicken” in a sales contract meant only young broilers. The buyer lost: he couldn’t prove it.',
        board: {
          title: 'How courts settle unclear words',
          lines: [
            'Plain meaning of the words, read in the whole document',
            'A specific clause beats a general one',
            'Handwritten beats typed, and typed beats printed form',
            'Trade usage and the parties’ past dealings can explain terms',
            'Still unclear? Often read against the side that drafted it',
          ],
        },
      },
      { say: 'The lesson of “chicken”: if your reading matters, write it in. A word clear to you can mean something else in the trade.' },
      {
        check: {
          ask: 'A form lease says “no pets.” The landlord has typed in the margin, “One cat allowed.” Which wins?',
          replies: ['The printed “no pets” — the form came first', 'Neither; the lease is void', 'The typed margin note, which is specific and more individual', 'Whichever the tenant prefers'],
          right: 2,
          why: 'Specific terms beat general ones, and individually added words beat preprinted form text. The parties chose the typed note for this deal.',
        },
      },
      { say: 'The parties’ own history counts too. If the buyer took late deliveries for months without a word, that helps show what “on time” really meant.' },
      {
        say: 'Now the parol evidence rule, with its limits. A complete final writing can’t be contradicted by earlier talk. That rule has doors.',
        board: {
          title: 'What the parol evidence rule lets in',
          lines: [
            'Fraud, mistake or duress (to attack the contract itself)',
            'Evidence explaining an ambiguous term',
            'A condition that had to happen before the contract took effect',
            'A LATER change (it is after the writing)',
            'Extra terms, if the writing was not meant as the whole deal',
          ],
        },
      },
      { say: 'A salesperson promised free repairs; the writing is silent. With an entire-agreement clause, the promise is out, unless fraud opens the door.' },
      {
        check: {
          ask: 'A contract has an “entire agreement” clause. Two weeks later both sides sign a note changing the delivery date. Does the parol evidence rule block it?',
          replies: ['Yes — nothing can change a signed contract', 'No — the rule only shuts out talk before the writing, not a later change', 'Yes, because notes are informal', 'Only if a notary stamped it'],
          right: 1,
          why: 'The rule protects the final writing from earlier statements. A modification made afterward is a new agreement and is not barred.',
        },
      },
      { say: 'One more door: if a writing is only partly complete, consistent extra terms can come in. Courts ask whether the paper looks like the whole deal.' },
      { say: 'Now a number. Reading a clause means finding its parts: who pays, how much, when, and how often. This one is a real-style late fee.' },
      {
        solve: {
          title: 'Reading a late-fee clause',
          prompt: 'A lease says: “Late fee: 5% of the monthly rent, charged once per month if rent is not received by the 5th.” Rent is $1,350. The tenant pays on the 9th. What is the late fee, in dollars?',
          answer: 67.5,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$67.50', '67.50'],
          hints: [
            'The fee is a percentage of the monthly rent, not of anything else.',
            '5% of $1,350 is 0.05 × 1,350. “Once per month” means it is not repeated daily.',
          ],
          solution: '0.05 × $1,350 = $67.50. The clause says it is charged once a month, so paying on the 9th adds no further fee that month.',
          after: 'Good. Notice how the clause settled itself: one rate, one base, once a month. Those are the parts to look for.',
        },
      },
      {
        code: {
          title: 'Rewrite a clause so it can’t be argued',
          kind: 'write',
          prompt: 'This clause is unclear: “Seller will deliver the chairs soon after payment, and Buyer pays a deposit up front.” Rewrite it in 2 to 4 sentences with an exact deposit in dollars and an exact number of days.',
          starter: 'Seller will deliver the chairs soon after payment, and Buyer pays a deposit up front.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Names Buyer and Seller', uses: 'Buyer.*Seller|Seller.*Buyer' },
            { name: 'An exact deposit in dollars', uses: '\\$\\s?\\d' },
            { name: 'An exact deadline in days', uses: 'within \\d+ (business )?days|\\d+ (business )?days' },
            { name: 'Under 80 words', words: [null, 80] },
          ],
          hints: [
            'Replace “soon” and “up front” with numbers: how many dollars, and by what date.',
            'Try: “Buyer will pay Seller a deposit of $200 by March 1. Seller will deliver within 10 days after the deposit.”',
          ],
          solution: 'Buyer will pay Seller a deposit of $200 by March 1. Seller will deliver all 40 chairs within 10 days after receiving the deposit.',
          review: 'Look for: a dollar deposit, a date for it, a count of days for delivery, and both parties named.',
          after: 'That clause can’t be argued about: nobody can say “soon” meant something else.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you tell a promise from a condition in a clause, and why does the difference matter?',
          look: ['condition', 'promise', 'breach', 'duty'],
          model: 'A promise is a duty, and breaking it is a breach. A condition is an event that must happen first; if it doesn’t, the duty never begins and nobody has breached. Words like “if,” “provided that” and “subject to” signal a condition.',
        },
      },
    ],
    recap: [
      'A promise creates a duty and breaking it is a breach. A condition is an event that must happen first, and if it fails the duty never begins.',
      'Unclear words: plain meaning, the whole document, specific over general, handwritten over printed, usage, then against the drafter.',
      'Parol evidence is shut out, but fraud, ambiguity, conditions and later changes get in. The best fix is a clause with numbers and dates.',
    ],
    words: [
      { term: 'ambiguity', means: 'words that can reasonably be read two ways' },
      { term: 'plain meaning', means: 'the ordinary meaning of the words, which courts start from' },
      { term: 'trade usage', means: 'the meaning a word has in a particular line of business' },
      { term: 'contra proferentem', means: 'the rule of reading unclear words against the side that wrote them' },
      { term: 'modification', means: 'a later change to a contract’s terms' },
      { term: 'express condition', means: 'a condition the contract states in words, such as “subject to”' },
    ],
    homework: {
      deed: 'Underline the promises and conditions in a real contract page',
      how: '1. Take one real page of a contract of yours: a lease, phone plan, gym or school form. 2. Use one color for promises (“will,” “shall”) and another for conditions (“if,” “provided that,” “subject to”). 3. Pick the vaguest sentence and rewrite it with a number or a date. Keep the marked page. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law203-8',
    title: 'Damages by the numbers: lost profit, repair and fees',
    minutes: 14,
    goals: [
      'Work expectation damages with costs saved and costs already spent',
      'Choose between cost of completion and loss in value',
      'Test whether a fee clause is liquidated damages or a penalty',
    ],
    steps: [
      {
        say: 'You know the rule: put the wronged side where performance would have. Today we do the arithmetic and learn where a court says stop.',
        board: {
          title: 'LAW 203 · Lesson 8: Damages by the Numbers',
          lines: [
            'Lost profit = price − the costs you now avoid',
            'Cost to finish, or the loss in value?',
            'Is the agreed fee a forecast, or a penalty?',
            'Show every number, with its proof',
          ],
        },
      },
      { say: 'A habit to build: write damages as a short column of numbers, each line labeled. A judge or an adjuster can follow a column.' },
      {
        say: 'Worked case. A client cancels a $10,000 website job. The designer has already spent $1,500 on it, and would have spent $2,500 more to finish.',
        board: {
          title: 'Worked: the canceled website',
          lines: [
            'Contract price:                   $10,000',
            'Costs she now avoids (not spent): −$2,500',
            'Already spent ($1,500): already inside the $7,500',
            'Damages = 10,000 − 2,500 = $7,500',
            'That’s her profit of $6,000 plus the $1,500 spent',
          ],
        },
      },
      { say: 'Costs have a label too. Reasonable extra costs the breach caused, like rush shipping, are incidental damages and can be added.' },
      { say: 'Why subtract the $2,500? She saved that money by not finishing. Courts won’t give her the price and let her keep the savings too.' },
      { say: 'The $1,500 already spent stays in because she would have earned it back out of the price. It is not extra. It is part of the $7,500.' },
      {
        solve: {
          title: 'The builder who walked off',
          prompt: 'An owner contracts for a $60,000 build and pays $42,000 so far. The builder quits. The owner pays another builder $26,500 to finish. What are the owner’s damages?',
          answer: 8500,
          unit: 'dollars',
          accept: ['$8,500', '8500.00'],
          hints: [
            'How much of the contract price was still unpaid? $60,000 − $42,000.',
            'Cost to finish minus the unpaid balance: $26,500 − $18,000.',
          ],
          solution: 'Unpaid balance: $60,000 − $42,000 = $18,000. Cost to finish: $26,500. Damages: $26,500 − $18,000 = $8,500, the extra the owner had to pay.',
          after: 'Right. The owner gets the extra cost above what the deal would have cost, not the whole $26,500.',
        },
      },
      { say: 'Check your number with one question: would the owner end up better off than if the deal had been kept? If so, the number is too big.' },
      {
        say: 'A limit. Sometimes fixing a defect costs far more than it is worth. A builder uses an equal fixture of another brand; only the label is wrong.',
        board: {
          title: 'Cost of completion or loss in value?',
          lines: [
            'Usual rule: cost to fix or finish the work',
            'But when the cost is wildly out of proportion to the harm,',
            '  and the breach was minor, a court uses the loss in value',
            'Example: repair $9,000; the house is worth the same',
            '  → damages may be near $0, not $9,000',
          ],
        },
      },
      {
        check: {
          ask: 'A $30,000 patio is built with equal stone from another quarry, not the one named. Replacing it costs $12,000; it is worth the same. Likely damages?',
          replies: ['$12,000, always', 'Small or nothing: the repair is out of proportion to the harm', '$30,000, the whole price', 'Triple, since it was a breach'],
          right: 1,
          why: 'Where the breach is minor and the cost to fix is out of proportion to the loss in value, courts choose the loss in value. The owner got an equal patio.',
        },
      },
      { say: 'Courts also rarely pay for hurt feelings in a contract case. Money losses you can prove count; disappointment and stress usually do not.' },
      {
        say: 'Now the fee clause. Parties can agree in advance on a sum if a breach happens. That is liquidated damages, and it only works if it is honest.',
        board: {
          title: 'Liquidated damages or penalty?',
          lines: [
            '1. Hard to estimate the real loss when they signed',
            '2. The sum is a reasonable forecast of that loss',
            'Both true → enforced as liquidated damages',
            'Far above any likely loss → a penalty: not enforced',
            'The court then awards actual damages, if proved',
          ],
        },
      },
      { say: 'Take a $30 late fee on $1,200 rent: late payments cost paperwork and delay, so fine. A $600 late fee is half a month’s rent. That is punishment.' },
      {
        check: {
          ask: 'A $4,000 catering contract says, “If the caterer cancels, she pays $50,000.” The client’s real loss would be small. The clause is likely called…',
          replies: ['Liquidated damages, always enforced', 'An option contract', 'A penalty, which a court will not enforce', 'A condition precedent'],
          right: 2,
          why: 'The sum is wildly beyond any reasonable forecast of loss on a $4,000 job. A court will refuse to enforce it and award only the actual damages proved.',
        },
      },
      { say: 'And if a clause is a penalty, you can still sue. The court ignores the sum and asks what you actually lost, so keep your receipts.' },
      {
        solve: {
          title: 'First-year cost of a membership',
          prompt: 'A gym charges $39.99 a month for a 12-month term plus a $49 annual fee. If a member stays the full 12 months, what is the total first-year cost, in dollars?',
          answer: 528.88,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$528.88'],
          hints: [
            'Twelve months at $39.99 each. Do the multiplication first.',
            '12 × 39.99 = $479.88. Then add the $49 fee.',
          ],
          solution: '12 × $39.99 = $479.88. Add the $49 annual fee: $479.88 + $49 = $528.88.',
          after: 'That is how you read the real price of a deal: add up every charge the paper names.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the damages column for a case from your life or the news: price, costs saved, money spent and the total, each labeled.',
          example: 'Price $900. Costs saved −$200. Already spent $100. Damages: $700.',
        },
      },
    ],
    recap: [
      'Lost profit is the price minus the costs the wronged side now avoids, with money already spent kept in.',
      'Cost to finish or fix is the usual measure. If it is far out of proportion to the harm, courts use the loss in value instead.',
      'A fee clause stands only if the loss was hard to forecast and the sum is a fair forecast. Otherwise it is a penalty.',
    ],
    words: [
      { term: 'lost profit', means: 'the price you would have been paid, minus the costs you save by not performing' },
      { term: 'cost of completion', means: 'what it costs to finish or repair the work as promised' },
      { term: 'diminution in value', means: 'how much less the property is worth because of the defect' },
      { term: 'economic waste', means: 'spending far more to fix something than the fix is worth' },
      { term: 'penalty clause', means: 'an agreed sum far above any fair forecast of loss; not enforced' },
      { term: 'incidental damages', means: 'reasonable extra costs caused by the breach, like rush shipping' },
    ],
    homework: {
      deed: 'Build a damages column for a real breach scenario',
      how: '1. Pick a simple breach: a canceled booking, a late delivery, a contractor who walked off. Use a real one from your life or the news, or invent a realistic one. 2. Write a column: price, costs saved, costs already spent, extra costs, total. 3. Under it, write one line on how you would prove each number. Keep the page. About 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law203-9',
    title: 'On the job: reading a lease before you sign',
    minutes: 14,
    goals: [
      'Walk a residential lease and flag the clauses that cost money or freedom',
      'Work out what a lease commits you to in dollars',
      'Write a short email asking for a change, before you sign',
    ],
    steps: [
      {
        say: 'Unit three is how people do this work for pay. First case: a student, a lease, and a landlord who wants a signature.',
        board: {
          title: 'LAW 203 · Lesson 9: The Lease',
          lines: [
            'The client: Priya, 22, 12-month lease, $1,450 a month',
            'The papers: application, lease, addenda, move-in checklist',
            'The job: read it, flag it, ask, then decide',
            'I’m not giving legal advice here; I’m showing a method',
          ],
        },
      },
      { say: 'A word on roles. Rosalind’s stamp proves who signed. Reading for risk is the job of the person signing, or a lawyer if the stakes are high.' },
      { say: 'Priya has four papers: a rental application, the lease, an addendum on pets and parking, and a move-in checklist. All of it is the deal.' },
      {
        say: 'Read the lease in a fixed order, the same way every time. A checklist beats memory when you are tired and a landlord is waiting.',
        board: {
          title: 'A lease, clause by clause',
          lines: [
            'Parties, unit, start and end dates; does it auto-renew?',
            'Rent, due date, late fee, returned-payment fee',
            'Deposit: amount, what it covers, when it comes back',
            'Leaving early, subletting, repairs, the landlord’s entry',
            'Roommates: who is liable for what?',
          ],
        },
      },
      { say: 'Two details in most states. Many cap the deposit, often at one or two months’ rent, and set a deadline to return it. Check your state’s tenant rules.' },
      { say: 'Most states also read in a warranty of habitability: heat, water and safe conditions. A lease can’t waive it. Repairs are the landlord’s, in law.' },
      {
        check: {
          ask: 'A lease says, “Tenant waives any claim about heat or hot water.” What is the likely effect in most states?',
          replies: ['The waiver probably fails: the landlord’s duty to keep the home livable can’t be waived', 'The waiver is binding because she signed', 'The whole lease is void', 'It only matters in winter'],
          right: 0,
          why: 'Most states treat habitability as a right that a lease cannot waive. A clause like that is worth a question, and in a dispute worth a call to tenant help.',
        },
      },
      { say: 'Keep the move-in checklist, with dated photos of every scratch. They protect your deposit later, when memory is all the landlord has to argue with.' },
      {
        say: 'Now the clause students miss: roommates. Most leases make every tenant “jointly and severally” liable.',
        board: {
          title: 'Joint and several liability',
          lines: [
            'Each tenant can be held for the WHOLE rent, not just a share',
            'A roommate who leaves still owes, unless the landlord agrees',
            'Your split with roommates is a separate private deal',
            'Fix: ask for a written release if one leaves',
          ],
        },
      },
      {
        check: {
          ask: 'Three roommates sign one lease at $2,100 a month. One stops paying. Can the landlord ask the other two for the full $2,100?',
          replies: ['No — each owes only a third', 'Only if the lease says so in capital letters', 'Yes — joint and several liability usually lets the landlord ask any of them', 'Only after a court splits it'],
          right: 2,
          why: 'Under joint and several liability each tenant can be held for the whole rent. How the roommates split it is their own side deal, not the landlord’s concern.',
        },
      },
      { say: 'Save every version: the signed lease, emails and texts. They are writings, and electronic signatures are valid under a federal law, the E-SIGN Act.' },
      {
        lab: {
          title: 'Three lease clauses at the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has marked three clauses from Priya’s lease. Read each one, and tell me what it does.',
          steps: [
            {
              do: 'Read the early-exit clause',
              ask: '“If Tenant leaves before the term ends, Tenant pays two months’ rent as a fee, and remains liable for unpaid rent.” What is the main risk?',
              replies: ['It is just a formality', 'She may owe the fee and still more rent after leaving', 'It voids the lease', 'It applies only to the landlord'],
              right: 1,
              why: 'The fee is on top of rent still owed. Ask whether the landlord must try to re-rent the unit, which in many places reduces what she owes.',
            },
            {
              do: 'Read the entry clause',
              ask: '“Landlord may enter at any time without notice.” What would you ask for?',
              replies: ['Nothing; it is standard', 'To strike “at any time”: ask for reasonable advance notice, except in emergencies', 'To move out at once', 'A notary’s stamp'],
              right: 1,
              why: 'Many states require advance notice, often 24 hours. A clause that ignores that is worth questioning; ask for notice except in emergencies.',
            },
            {
              do: 'Read the renewal clause',
              ask: '“This lease renews for a further year unless Tenant gives written notice 60 days before it ends.” What must Priya do?',
              replies: ['Nothing; it just ends', 'Calendar the 60-day date and send notice in writing', 'Pay a fee', 'Ask a notary'],
              right: 1,
              why: 'An auto-renewal binds you again unless you act before a deadline. Put the date on your calendar the day you sign.',
            },
          ],
          record: 'In your own words: which clause would you ask to change first, and what would you ask for?',
          after: 'That is the job: find the clause, say what it does in dollars or freedom, then decide what to ask for.',
        },
      },
      {
        say: 'Now the dollars. A lease is not “$1,450.” It is a long commitment, plus a deposit, plus fees. Do the total before you say yes.',
        board: {
          title: 'The real cost of a lease',
          lines: [
            'Rent × the months in the term',
            '+ the deposit held, and what it can be used for',
            '+ fees: late, returned payment, pet, parking',
            '+ the cost of leaving early',
          ],
        },
      },
      {
        solve: {
          title: 'What the roommates can be asked for',
          prompt: 'Two roommates sign a 12-month lease at $1,800 a month. After 4 months one leaves and stops paying. For the remaining 8 months, what is the most the landlord could ask the other roommate for?',
          answer: 14400,
          unit: 'dollars',
          accept: ['$14,400', '14400.00'],
          hints: [
            'How many months remain after the first 4?',
            'With joint and several liability, the landlord may ask for the whole rent: 8 × $1,800.',
          ],
          solution: '12 − 4 = 8 months remain. Joint and several liability allows the landlord to ask either tenant for the whole rent: 8 × $1,800 = $14,400, less anything it recovers by re-renting.',
          after: 'Right. That is why you ask for a written release before a roommate leaves.',
        },
      },
      { say: 'Last step of the job: the result, told to someone. Not a lecture, but a short, polite email to the landlord that asks for one or two changes.' },
      {
        code: {
          title: 'Email the landlord',
          kind: 'write',
          prompt: 'Write a short email from Priya to her landlord, in 60 to 150 words. Greet him, thank him, ask at least two questions, and ask about the deposit and the entry-notice clause.',
          starter: 'Hi, I want to sign. Is it fine?',
          tests: [
            { name: 'A greeting', uses: '^(Hello|Hi|Dear)', flags: 'i' },
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Asks about the deposit', uses: 'deposit', flags: 'i' },
            { name: 'Asks about entry or notice', uses: 'notice|entry|enter', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
          ],
          hints: [
            'Open with “Hello Mr. Reyes,” and thank him for the apartment tour.',
            'Ask: “When is the deposit returned after I move out?” and “Could the lease say you’ll give 24 hours’ notice before entering?”',
          ],
          solution: 'Hello Mr. Reyes,\n\nThank you for showing me the apartment. I would like to sign the lease for Unit 4B, and I have two quick questions first. When is the security deposit returned after I move out, and what can it be used for? Could we add that you will give 24 hours’ notice before entering, except in an emergency? If you can confirm both in writing, I am ready to sign this week.\n\nThanks again,\nPriya',
          review: 'Look for: polite, specific, two questions, deposit and entry notice named, a clear next step.',
          after: 'That email is something a landlord can answer in a minute. It is also a record of what you asked.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own lease-reading order: the five things you will always look at first, in your words.',
          example: 'Term and renewal. Rent and fees. Deposit. Leaving early. Roommate liability.',
        },
      },
      { say: 'If a landlord threatens eviction or you are in a real dispute, stop reading and find help: a tenants’ union, a legal aid office, or a lawyer.' },
    ],
    recap: [
      'Read a lease in a fixed order: term and renewal, money, deposit, leaving early, entry and repairs, roommates.',
      'Roommates on one lease are usually jointly and severally liable: the landlord can ask any one of them for the whole rent.',
      'Ask politely and in writing. Real disputes call for a tenants’ union, legal aid or a lawyer.',
    ],
    words: [
      { term: 'lease', means: 'a contract giving someone the right to use property for a set time in return for rent' },
      { term: 'security deposit', means: 'money held by the landlord against damage or unpaid rent, to be returned under state rules' },
      { term: 'joint and several liability', means: 'each person can be held responsible for the whole debt' },
      { term: 'auto-renewal', means: 'a clause that extends the contract unless you give notice before a deadline' },
      { term: 'warranty of habitability', means: 'the landlord’s duty to keep the home safe and livable' },
      { term: 'addendum', means: 'a page added to a contract that is part of the deal' },
    ],
    homework: {
      deed: 'Read a real lease or housing agreement with the five-point order',
      how: '1. Get a real lease or housing agreement: your own, a family member’s with permission, or a sample from your state’s housing agency website. 2. Find: term and renewal, rent and fees, deposit, leaving early, roommate liability. 3. Write one line on each in plain words, with the dollar amount if there is one. 4. Draft one polite question to the landlord; do not send anything you do not mean. Keep the page. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law203-10',
    title: 'On the job: the job offer, at-will work and the non-compete',
    minutes: 14,
    goals: [
      'Say what at-will employment means, and what it does not',
      'Read an offer letter and its side agreements for what you give up',
      'Ask for a change in writing, so a promise is not just spoken',
    ],
    steps: [
      {
        say: 'Case two: Marcus has an offer for his first full-time job. It arrives as a letter plus two attachments. What is he agreeing to?',
        board: {
          title: 'LAW 203 · Lesson 10: The Job Offer',
          lines: [
            'The client: Marcus, offer of $62,000 a year',
            'The papers: offer letter, confidentiality and invention',
            '  agreement, a one-year non-compete',
            'The job: read, list what he gives up, ask in writing',
          ],
        },
      },
      { say: 'Again, a method, not advice. When real money or a career is on the line, ask a lawyer who works in employment law.' },
      { say: 'An offer letter is usually not a long contract. It says the title, pay, start date and benefits, and often says one thing that matters more: at-will.' },
      {
        say: 'At-will is the default in most states. Here is what it does and does not mean.',
        board: {
          title: 'At-will employment',
          lines: [
            'Either side can end the job at any time, for almost any reason',
            'No promised length of the job',
            'But never for an illegal reason: discrimination, retaliation',
            '  for a protected complaint, or against public policy',
            'A real contract for a set term can change this',
          ],
        },
      },
      { say: 'Say the offer says “discretionary bonus up to 10%.” Discretionary means the company decides. Marcus should not count it as pay he is owed.' },
      {
        check: {
          ask: 'Marcus’s letter says “employment is at-will.” After six months he is let go with no reason given. What is the usual rule?',
          replies: ['He must be paid for the full year', 'A court will find the firing void', 'It is usually lawful, unless the reason was illegal, like discrimination', 'The company needs a judge’s approval first'],
          right: 2,
          why: 'At-will means either side can end the job without a reason. The limit is illegal reasons: discrimination, retaliation and violations of public policy.',
        },
      },
      {
        say: 'Now the side agreements, where the real surprises hide. Take the invention agreement first.',
        board: {
          title: 'Confidentiality and invention agreement',
          lines: [
            'Employer’s secrets stay secret, usually also after you leave',
            'Work you make for the job belongs to the employer',
            'Read how far “related to the business” reaches',
            'Ask to list your own earlier projects on the schedule',
          ],
        },
      },
      { say: 'If Marcus builds apps on weekends, he should list those on the prior-inventions schedule before he signs. Otherwise a broad clause could claim them.' },
      {
        say: 'The non-compete says he won’t work for a competitor for a year within 50 miles. How firm that is depends on where he lives.',
        board: {
          title: 'The non-compete',
          lines: [
            'Courts enforce them only if reasonable in time, place and scope',
            'Some states, like California, void most of them',
            'Others allow them if narrow; many look at your pay and role',
            'Check your state before you sign — and ask to narrow it',
          ],
        },
      },
      {
        check: {
          ask: 'Which request best narrows a non-compete?',
          replies: ['“Make it longer so I can think it over”', '“Limit it to 6 months, my own city, and direct competitors only”', '“Remove all pay from the offer”', '“Let me skip signing and start anyway”'],
          right: 1,
          why: 'Courts and employees both look at time, place and scope. Shorter time, a smaller area and a narrower definition of “competitor” all make it fairer and likelier to hold.',
        },
      },
      { say: 'Remember parol evidence from unit one. A recruiter’s promised raise in six months isn’t in the letter, and the letter may say it is the whole deal.' },
      { say: 'Benefits belong in writing too: the health plan’s start date, vacation days and the date of the first pay review. Ask for them in the letter.' },
      { say: 'And never sign under pressure. A real offer survives “May I have until Friday to read it?” If it does not, that tells you something.' },
      {
        solve: {
          title: 'Counting a notice period',
          prompt: 'Marcus’s letter says either side may end the job with 14 days’ written notice. He gives notice on Monday, March 3. What date in March is his last day, counting 14 days from the notice?',
          answer: 17,
          unit: 'March',
          hints: [
            'Count forward from March 3, with the 3rd as day zero.',
            'March 3 plus 14 days.',
          ],
          solution: 'March 3 + 14 days = March 17. Write the date in the notice itself so no one has to guess.',
          after: 'Yes. A date in the written notice beats an argument later.',
        },
      },
      { say: 'The result of the job is words someone else can answer. Marcus does not refuse. He asks.' },
      {
        code: {
          title: 'Explain at-will to a friend',
          kind: 'write',
          prompt: 'A friend says, “At-will means they can fire me for any reason at all.” In 3 to 5 sentences, explain what at-will means and what its limits are.',
          starter: 'At-will means they can fire you.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Uses the term at-will', uses: 'at-will|at will', flags: 'i' },
            { name: 'Names an illegal reason', uses: 'illegal|discriminat|retaliat', flags: 'i' },
            { name: 'Under 110 words', words: [null, 110] },
          ],
          hints: [
            'At-will means no reason is needed. Which reasons are never allowed?',
            'Mention discrimination or retaliation, and that a contract for a set term can change the default.',
          ],
          solution: 'At-will means either side can end the job at any time without giving a reason. That is not the same as any reason at all. An employer cannot fire someone for an illegal reason such as discrimination or retaliation for a protected complaint. A written contract for a set term can also change the default.',
          review: 'Look for: no reason needed, but not illegal reasons, plus a mention that a contract can change it.',
          after: 'Exactly: no reason is needed, but not every reason is lawful.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why should Marcus get a spoken promise of a raise written into the offer, and what rule makes that matter?',
          look: ['written', 'entire agreement', 'parol', 'promise'],
          model: 'A spoken promise made before he signs is likely kept out by the parol evidence rule if the offer says it is the entire agreement. If it matters, he should ask for it in the letter or in a signed note.',
        },
      },
    ],
    recap: [
      'At-will means either side can end the job without a reason, but never for an illegal reason, and a contract for a set term can change it.',
      'Read the side agreements: invention assignment, confidentiality and any non-compete, which courts enforce only when reasonable. Check your state.',
      'Ask politely and in writing. A promise that is only spoken may not survive an entire-agreement clause.',
    ],
    words: [
      { term: 'at-will employment', means: 'work that either side may end at any time without giving a reason, within the law' },
      { term: 'offer letter', means: 'a short document stating the job, pay and start date, often with key terms' },
      { term: 'non-compete', means: 'a promise not to work for a competitor for a time and place; rules vary by state' },
      { term: 'invention assignment', means: 'a clause giving the employer rights to work you create for the job' },
      { term: 'confidentiality agreement', means: 'a promise to keep the employer’s private information secret' },
      { term: 'retaliation', means: 'punishing someone for using a legal right, such as making a protected complaint' },
    ],
    homework: {
      deed: 'Mark up a real or sample job offer for what it asks of you',
      how: '1. Use a real offer you have, or find a sample offer letter from a career-services page. 2. Underline: pay, at-will wording, bonus words like “discretionary,” any non-compete and any invention clause. 3. Write three questions you would ask HR, in polite words. 4. Look up your state’s rule on non-competes and write one line. Keep the page. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law203-11',
    title: 'On the job: a paralegal abstracts a vendor contract',
    minutes: 14,
    goals: [
      'Build a one-page abstract of a business contract’s key terms and dates',
      'Read a limitation of liability and work out what it caps',
      'Flag issues for a lawyer without giving legal advice',
    ],
    steps: [
      {
        say: 'Case three is an office. Ms. Ortiz, a small-firm lawyer, hands her paralegal a vendor contract and says, “By Friday, an abstract and an issues list.”',
        board: {
          title: 'LAW 203 · Lesson 11: The Abstract',
          lines: [
            'The client: Brightside Bakery; a 24-month software contract',
            'The job: a one-page abstract and a short issues list',
            'The tools: Word or Docs, comments, a spreadsheet, a calendar',
            'The limit: flag it, don’t decide it',
          ],
        },
      },
      { say: 'A paralegal works under a lawyer’s supervision. She can summarize, organize and flag. She can’t give legal advice or promise what a court would say.' },
      { say: 'That limit protects everyone. “Section 9 caps liability at 12 months of fees” is a fact. “This clause is unfair” is the lawyer’s opinion.' },
      {
        say: 'An abstract is a table of the deal. It lets a busy lawyer see everything in one page.',
        board: {
          title: 'What goes in an abstract',
          lines: [
            'Parties, date, term; renewal and notice deadlines',
            'Price, payment terms, late fees, price changes',
            'Termination: for cause, for convenience, cure period',
            'Limit on liability; indemnity; insurance',
            'Governing law, disputes, notices, assignment',
          ],
        },
      },
      { say: 'Where does the data come from? The PDF, searched for key words: terminate, renew, fee, indemnify, governing law. Each is a row to fill.' },
      { say: 'Each row quotes the section number. That way the lawyer can check you in ten seconds, and you can never be accused of inventing a term.' },
      { say: 'Two terms people mix up. Termination for cause follows the other side’s breach. For convenience is any reason, usually on notice.' },
      { say: 'Indemnity: one side agrees to cover the other’s losses from certain claims, such as a third party’s suit. It can move big risk, so flag it.' },
      {
        check: {
          ask: 'Which sentence is a fact an abstract can state?',
          replies: ['“Section 4 renews the contract for 12 months unless notice comes 60 days before the end.”', '“This renewal clause is unfair to the bakery.”', '“The bakery should refuse to sign.”', '“A court would strike this clause.”'],
          right: 0,
          why: 'A paralegal states what the contract says and where. Whether a clause is fair, or what a court would do, is legal judgment for the lawyer.',
        },
      },
      {
        say: 'Dates are the most useful part. Auto-renewal clauses hide a deadline that you can only meet if somebody put it on a calendar.',
        board: {
          title: 'Deadlines to calendar the day you read it',
          lines: [
            'Last day to give notice of non-renewal',
            'Cure periods after a breach notice',
            'Price-change notice dates',
            'Insurance or report dates the contract requires',
          ],
        },
      },
      {
        solve: {
          title: 'The last day for notice',
          prompt: 'The contract’s term ends December 31. Section 4 says it renews unless notice is received at least 60 days before the end. The last day for notice to arrive is November …? Give the day of the month.',
          answer: 1,
          unit: 'November',
          hints: [
            'Count back 60 days from December 31. December gives 31 days.',
            'Dec 31 back 31 days is Nov 30. 29 more days back from Nov 30 lands on the 1st.',
          ],
          solution: 'December 31 minus 31 days is November 30. Minus 29 more days is November 1. So notice must be received by November 1, and a careful paralegal puts a reminder earlier still.',
          after: 'Yes. Count the days yourself, then ask the lawyer to confirm how the clause counts them.',
        },
      },
      {
        say: 'Now the clause that matters when things go wrong. A limitation of liability caps what one side can owe the other, often at the fees paid.',
        board: {
          title: 'Reading a liability cap',
          lines: [
            'Who is capped: one side, or both?',
            'The cap: a dollar figure, or fees paid in a period',
            'Carve-outs: what the cap does NOT cover',
            'Compare the cap with a realistic loss',
          ],
        },
      },
      { say: 'Keep an abstract plain: no adjectives. Numbers, dates and section cites are what make it trustworthy to a busy lawyer.' },
      {
        solve: {
          title: 'What does the cap cover?',
          prompt: 'The software costs $300 a month. Section 9 caps the vendor’s total liability at “the fees paid in the 12 months before the claim.” The bakery has paid for well over a year. An outage costs it $9,000 in lost sales. What is the most the bakery could recover under the cap?',
          answer: 3600,
          unit: 'dollars',
          accept: ['$3,600', '3600.00'],
          hints: [
            'The cap is the fees paid in 12 months. How much is 12 months of fees?',
            '12 × $300. Then compare it with the $9,000 loss.',
          ],
          solution: '12 × $300 = $3,600. The cap is lower than the $9,000 loss, so under this clause the most the bakery could recover is $3,600.',
          after: 'And that is a point for the issues list. The lawyer decides what to do about it.',
        },
      },
      {
        check: {
          ask: 'The bakery’s loss would be $9,000, but the contract caps liability at $3,600. What does the abstract say?',
          replies: ['It flags Section 9’s cap and the gap, and leaves the advice to the lawyer', 'It tells the client to sue anyway', 'It strikes Section 9 from the contract', 'It says nothing, because the cap is standard'],
          right: 0,
          why: 'The paralegal states the clause, the number and the gap. What to do about it, such as asking for a higher cap, is the lawyer’s call.',
        },
      },
      {
        code: {
          title: 'Write one issues-list line',
          kind: 'write',
          prompt: 'Write the issues-list entry for Section 9 in 25 to 90 words: cite the section, state the cap and the $9,000 gap, and suggest only that the attorney consider it.',
          starter: 'The contract seems bad. You should reject it.',
          tests: [
            { name: 'Cites the section', uses: 'Section 9|§ ?9', flags: 'i' },
            { name: 'States the $3,600 cap', uses: '\\$3,600' },
            { name: 'States the $9,000 gap', uses: '\\$9,000' },
            { name: 'Between 25 and 90 words', words: [25, 90] },
            { name: 'Gives no direct advice', lacks: '\\b(I advise|you should|I recommend)\\b', flags: 'i' },
          ],
          hints: [
            'Start with “Section 9 caps the vendor’s liability at …” and give the dollar figure.',
            'End with “The attorney may want to consider whether to ask for a higher cap.”',
          ],
          solution: 'Section 9 caps the vendor’s total liability at the fees paid in the prior 12 months, about $3,600. The bakery’s estimated loss from a one-day outage is $9,000, so the cap would leave a $5,400 gap. The attorney may want to consider whether to ask for a higher cap.',
          review: 'Look for: the section cited, both numbers, and wording that flags rather than advises.',
          after: 'That is the shape of every line on an issues list: where, what, so what, and a question for the lawyer.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what is the difference between a fact a paralegal can state and an opinion she must leave to the lawyer? Give one example of each.',
          example: 'Fact: Section 4 renews unless notice is given by Nov 1. Opinion: the renewal clause is unfair.',
        },
      },
      { say: 'Confidentiality is part of the job too. A client’s contract stays inside the office. A real paralegal never posts or shares one.' },
    ],
    recap: [
      'An abstract is a one-page table of a contract’s terms, dates, cap and law, with section numbers.',
      'Put every deadline on a calendar the day you read it, and count the days yourself.',
      'A paralegal states facts and flags issues. Legal opinions and advice are for the supervising lawyer.',
    ],
    words: [
      { term: 'abstract', means: 'a short table summarizing a contract’s key terms, with section numbers' },
      { term: 'limitation of liability', means: 'a clause capping how much one side can owe the other' },
      { term: 'indemnity', means: 'a promise to cover the other side’s losses from certain claims' },
      { term: 'termination for convenience', means: 'the right to end a contract for any reason, on notice' },
      { term: 'cure period', means: 'time given to fix a breach before the other side can end the contract' },
      { term: 'governing law', means: 'the state whose law decides what the contract means' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or acting as a lawyer without a license' },
    ],
    homework: {
      deed: 'Write a one-page abstract of a real contract of yours',
      how: '1. Choose a real contract you may share only with yourself: a phone plan, gym membership, or app terms. 2. Make a table with the rows from today’s board and quote the section number for each. 3. Put any renewal or notice date on your calendar. 4. Mark rows that say nothing as “not stated.” Keep the page. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law203-12',
    title: 'On the job: when the client won’t pay, and small claims',
    minutes: 14,
    goals: [
      'Gather the proof and read the contract before sending a demand',
      'Write a calm demand letter with an amount and a deadline',
      'Say how small claims court works and what it cannot do',
    ],
    steps: [
      {
        say: 'Case four is a freelancer’s problem. Dana designed a brand package for a client who keeps the work and has not paid.',
        board: {
          title: 'LAW 203 · Lesson 12: The Unpaid Invoice',
          lines: [
            'The client: Dana, freelance designer, $1,800 invoice',
            'The papers: contract, invoice, emails, delivered files',
            'The job: prove it, ask, demand, then decide on court',
            'The tone: calm, factual, dated',
          ],
        },
      },
      { say: 'Everything in this lesson is Dana doing it for herself. If a business or a large sum is at stake, a lawyer is worth the fee.' },
      {
        say: 'First step is not a letter. It is a folder. Gather the proof before you write a word to anyone.',
        board: {
          title: 'The evidence folder',
          lines: [
            'The contract, or the emails that make the deal',
            'The invoice, with its due date and how it was sent',
            'Proof the work was delivered and accepted',
            'Every reminder you sent, and every reply',
          ],
        },
      },
      { say: 'Then read the contract for four things: the payment terms, any late fee or interest, any notice-and-cure step, and where disputes must go.' },
      { say: 'If the contract has a notice-and-cure clause, follow it exactly. Skipping a required step can hand the other side an easy defense.' },
      { say: 'Next, a reminder, polite and in writing. Many unpaid invoices are forgotten, not refused. A short message with the invoice attached often ends it.' },
      {
        check: {
          ask: 'Dana’s invoice is 20 days overdue. What should her first message be?',
          replies: ['A threat to sue by tomorrow', 'A public post about the client', 'A polite written reminder with the invoice attached', 'Nothing; wait a year'],
          right: 2,
          why: 'Many late payments are oversights. A polite, dated reminder with the invoice costs nothing, gives a record, and often gets paid.',
        },
      },
      { say: 'Keep it in writing. After a phone call, email: “Thanks for the call; as we discussed, payment comes by the 15th.” A call is hard to prove.' },
      {
        say: 'If that fails, send a demand letter. It is plain and short. It says what, how much, by when, and what comes next.',
        board: {
          title: 'A demand letter',
          lines: [
            'Facts: the deal, the work delivered, the invoice and date',
            'The exact amount owed, and any fee the contract allows',
            'A firm deadline: “within 10 days of this letter”',
            'What you will do if unpaid: file in small claims court',
            'Send it by a way you can prove; keep a copy',
          ],
        },
      },
      { say: 'Tone matters. Never insult or exaggerate. Any letter you send could be an exhibit, read aloud by a judge. Write it so you’d be glad to hear that.' },
      {
        solve: {
          title: 'What does the late fee add?',
          prompt: 'Dana’s contract adds a late fee of 1.5% per month, simple, on the unpaid balance. Her invoice is $1,800 and is 2 months overdue. How much is the late fee, in dollars?',
          answer: 54,
          unit: 'dollars',
          accept: ['$54', '54.00'],
          hints: [
            'Simple means the same fee each month on $1,800: 1.5% of $1,800.',
            '0.015 × 1,800 = $27 a month. Then count 2 months.',
          ],
          solution: '1.5% of $1,800 = $27 a month. Two months: 2 × $27 = $54. The amount demanded is $1,800 + $54 = $1,854, if the contract allows the fee.',
          after: 'Only demand a fee the contract names. Inventing one weakens everything else you say.',
        },
      },
      {
        say: 'If the deadline passes, small claims court is the next step. Know what it is.',
        board: {
          title: 'Small claims court',
          lines: [
            'For smaller sums; the limit varies by state, up to ~$25,000',
            'You file a short form and pay a modest fee',
            'Rules are simple; many courts expect no lawyers',
            'You bring your evidence folder, organized by date',
            'A win is a judgment — not money in your hand',
          ],
        },
      },
      { say: 'That last line is the surprise. A judgment says the other side owes you. Collecting it can take more steps, like a wage or bank-account order.' },
      { say: 'Also watch the clock. Each state sets a statute of limitations for contract claims, often several years. Check your state, and don’t wait.' },
      {
        check: {
          ask: 'Dana wins in small claims court. The client still does not pay. What is true?',
          replies: ['The case is over; the court pays her', 'She holds a judgment, and may need extra steps to collect', 'The judgment is void', 'She must start again'],
          right: 1,
          why: 'A court judgment declares that money is owed. Collecting can need further steps, such as a wage garnishment or bank levy, which vary by state.',
        },
      },
      {
        code: {
          title: 'Write the demand letter',
          kind: 'write',
          prompt: 'Write Dana’s demand letter in 60 to 170 words: name the invoice and the $1,800 owed, set a deadline in days, say you will file in small claims court if unpaid, and keep it calm.',
          starter: 'Pay me now or else.',
          tests: [
            { name: 'Between 60 and 170 words', words: [60, 170] },
            { name: 'Names the invoice', uses: 'invoice', flags: 'i' },
            { name: 'States $1,800', uses: '\\$1,800' },
            { name: 'Sets a deadline in days', uses: 'within \\d+ days|by [A-Z][a-z]+ \\d{1,2}' },
            { name: 'Mentions small claims court', uses: 'small claims', flags: 'i' },
            { name: 'Stays calm', lacks: 'idiot|liar|crook|scam|fraud|stupid', flags: 'i' },
          ],
          hints: [
            'Open with the facts: the date of the work and of invoice no. 114.',
            'Then: “Please pay $1,800 within 10 days of this letter. If I do not receive payment, I will file in small claims court.”',
          ],
          solution: 'Dear Mr. Lee,\n\nOn March 4 I delivered the brand package we agreed on, and on March 5 I sent invoice no. 114 for $1,800, due April 4. I have sent two reminders and have not received payment. Please pay $1,800 within 10 days of the date of this letter. If I do not receive payment by then, I will file a claim in small claims court. I would much prefer to settle this directly.\n\nSincerely,\nDana Hart',
          review: 'Look for: dated facts, the exact amount, a firm deadline, the court named, and a calm tone.',
          after: 'Notice how a calm letter reads stronger than an angry one. It also reads better to a judge.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why gather the evidence and read the contract before sending a demand letter?',
          look: ['proof', 'contract', 'notice', 'deadline'],
          model: 'The letter should state facts you can prove and follow the contract’s own steps, like notice and cure. With the evidence in a folder, a refusal to pay is easy to answer and, if needed, easy to show a judge.',
        },
      },
    ],
    recap: [
      'Before any letter, build the evidence folder and read the contract for payment terms, late fees, notice steps and where disputes go.',
      'A demand letter states the facts, the exact amount, a deadline and the next step, in a calm tone, sent by a way you can prove.',
      'Small claims court is simple and cheap, but a judgment is not payment. Watch the time limit, which varies by state.',
    ],
    words: [
      { term: 'demand letter', means: 'a written request to pay or perform by a deadline, stating what will follow if not met' },
      { term: 'small claims court', means: 'a simple court for smaller disputes, with a limit set by each state' },
      { term: 'judgment', means: 'a court’s decision that one side owes the other' },
      { term: 'garnishment', means: 'a court order taking money from a wage or bank account to pay a judgment' },
      { term: 'statute of limitations', means: 'the deadline for filing a claim, set by state law' },
      { term: 'notice and cure', means: 'a contract step requiring written notice and time to fix a breach before further action' },
    ],
    homework: {
      deed: 'Draft a calm demand letter for a made-up unpaid invoice',
      how: '1. Invent a small freelance job: what was done, the date, the amount, the due date. 2. Write a demand letter under 170 words with the facts, the exact amount, a deadline in days and the next step. 3. List the five documents the evidence folder would need. 4. Do not send it to anyone real. Keep the page. About 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law203-13',
    title: 'Your project, step 1: plan your contract kit',
    minutes: 13,
    goals: [
      'Choose three real agreements for a contract kit you will keep',
      'Turn what you learned into a checklist of questions the text can answer',
      'Plan four sittings and protect private details',
    ],
    steps: [
      {
        say: 'For four lessons you build one real thing and keep it. Today is the plan. Sit down: this is the part most people skip, and it is why projects stall.',
        board: {
          title: 'LAW 203 · Lesson 13: Plan Your Kit',
          lines: [
            'The project: a contract kit of your own',
            'A one-page “read before you sign” checklist',
            'Three one-page abstracts of real agreements you hold',
            'Four sittings: plan, build, test, finish',
          ],
        },
      },
      { say: 'Why a kit? You will sign contracts all your life. A checklist turns what you learned from a pile of rules into a habit you can do in ten minutes.' },
      {
        say: 'Pick three agreements that are really yours. Choose different kinds, so your checklist has to work on more than one.',
        board: {
          title: 'Good agreements to use',
          lines: [
            'A phone or internet plan',
            'A gym, streaming or other subscription',
            'A lease or housing agreement (yours)',
            'A job offer, school form or club agreement',
            'An app’s or website’s terms of service',
          ],
        },
      },
      { say: 'Save a copy of each contract today, as it is. Terms change, and the version you agreed to is the one that matters.' },
      { say: 'Make a folder called Contract Kit. Everything in this project goes there, with dates in the file names, so nothing gets lost between sittings.' },
      { say: 'Privacy first. Black out account numbers, ID numbers, birth dates and addresses. Use only your own papers, or another person’s with their say-so.' },
      { say: 'Never use a client’s or an employer’s confidential contract. A real paralegal’s rule is yours too: other people’s agreements stay private.' },
      {
        check: {
          ask: 'Which choice is best for your kit?',
          replies: ['Your own streaming subscription terms and your phone plan', 'A roommate’s lease you found in their room', 'A stranger’s contract found online with names on it', 'A confidential contract from a job'],
          right: 0,
          why: 'Your own documents are yours to read and use. Other people’s private contracts need their permission, and confidential ones from a job should never leave the office.',
        },
      },
      {
        say: 'Now the checklist. Start from what this class taught you. Here are the first questions, each one answerable by finding words in the text.',
        board: {
          title: 'Checklist draft: the first five',
          lines: [
            '1. Who are the parties? What does each side give?',
            '2. When does it start, end and renew? Notice date?',
            '3. What does it cost in all? Fees, deposits, penalties?',
            '4. How do I leave, and what does leaving cost?',
            '5. What can they change without asking me?',
          ],
        },
      },
      { say: 'Add from unit one: Are there conditions? Is anything required in writing? Is there an entire-agreement clause? Which law decides disputes?' },
      { say: 'Add three from our later lessons: Is liability capped? Who pays for the other side’s losses (indemnity)? Who pays lawyers if there’s a fight?' },
      { say: 'Write each question so the text can answer it: yes or no, a number, a date, a quote. “Is it fair?” is a feeling. “What is the exit fee?” is a fact.' },
      {
        check: {
          ask: 'Which is the best checklist question?',
          replies: ['Is this contract a good deal overall?', 'Does it auto-renew, and what is the last day to give notice?', 'Would a court like this contract?', 'Is the company honest?'],
          right: 1,
          why: 'A good question has an answer you can point to in the text: yes or no, then a date. The others ask for an opinion that the page alone can’t settle.',
        },
      },
      {
        say: 'Plan the time. Four sittings of 30 to 45 minutes; the build may need two. Put them on your calendar now.',
        board: {
          title: 'Four sittings',
          lines: [
            '1. Plan: pick contracts, draft the questions',
            '2. Build: three abstracts and a dates sheet',
            '3. Test: try the kit on someone else, then fix it',
            '4. Finish: one clean file, and show it',
          ],
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 4 to 6 sentences: name your three contracts, say what the kit will hold, and say when you will do each step.',
          starter: 'I will read some contracts.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Mentions a checklist', uses: 'checklist', flags: 'i' },
            { name: 'Mentions abstracts', uses: 'abstract', flags: 'i' },
            { name: 'Names at least three kinds of contract', count: 'phone|lease|gym|subscription|app|job|insurance|school|membership|internet|streaming', min: 3, flags: 'i' },
            { name: 'Says when', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|weekend|tonight|tomorrow', flags: 'i' },
          ],
          hints: [
            'Name the three: for example your phone plan, your gym membership, and an app’s terms.',
            'Then say what the kit holds (a checklist and three abstracts) and when: “I will do the abstracts on Saturday.”',
          ],
          solution: 'My kit will hold a one-page checklist and three abstracts. I will use my phone plan, my gym membership and the terms of a music app. Tonight I will pick the contracts and save a copy of each. On Saturday I will write the abstracts. On Sunday I will test the checklist on a fourth contract, and next weekend I will finish the kit.',
          review: 'Look for: three real kinds of agreement, the two parts of the kit, and a day for each step.',
          after: 'A plan with days on it is a promise to yourself. That is the whole trick of finishing.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your three contracts and one reason you picked each one. Then write the one question you most want your checklist to answer.',
          example: 'Phone plan: costs me most. Gym: hard to cancel. App terms: never read them. Question: what does it cost to leave?',
        },
      },
    ],
    recap: [
      'The project is a kit: a one-page checklist and three one-page abstracts of real agreements you hold, built over four sittings.',
      'Good checklist questions come from this class and can be answered with words found in the text: yes or no, a number, a date or a quote.',
      'Protect privacy: black out personal numbers and use only your own papers, or another person’s with their permission.',
    ],
    words: [
      { term: 'checklist', means: 'a short list of questions you ask of every contract, in the same order' },
      { term: 'abstract', means: 'a one-page summary of a contract’s key terms, with section numbers' },
      { term: 'redact', means: 'to black out private details before sharing a document' },
      { term: 'dates sheet', means: 'a list of renewal, notice and payment dates taken from your contracts' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
    ],
    homework: {
      deed: 'Plan step: pick three contracts, save copies and draft the first questions',
      how: '1. Choose three of your own agreements of different kinds. 2. Save a copy of each (a PDF or screenshots) in a folder called Contract Kit. 3. Black out private numbers on any copy you might share. 4. Write at least ten checklist questions, each answerable from the text. 5. Put your next three sittings on your calendar. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law203-14',
    title: 'Your project, step 2: abstract three real contracts',
    minutes: 14,
    goals: [
      'Find a contract’s key clauses quickly by searching for the right words',
      'Quote the section and restate it in plain words, with the dollars',
      'Mark what the contract does not say, rather than guessing',
    ],
    steps: [
      {
        say: 'Today is the main work: three abstracts. Have your contracts open if you can. I teach each move once, then you do it.',
        board: {
          title: 'LAW 203 · Lesson 14: Build the Abstracts',
          lines: [
            'Step 2 of 4: do the work',
            'Search for the clause; don’t scroll and hope',
            'Quote the section, then say it in plain words',
            'If it is silent, write “not stated”',
          ],
        },
      },
      { say: 'Before searching, read the headings. A contract’s headings are a free table of contents, and they show you where the money and the exit are.' },
      {
        say: 'First move: search. Press Ctrl+F or Cmd+F and type a word. Your list of words is your map of the contract.',
        board: {
          title: 'Words to search for',
          lines: [
            'terminate, cancel, renew, expire',
            'fee, charge, penalty, deposit, interest',
            'change, modify, amend (can they alter it?)',
            'arbitration, governing law, venue, class action',
            'liable, limitation, indemnify, warranty',
          ],
        },
      },
      { say: 'Second move: follow the pointers. “See our Fee Schedule” points to a page that is part of the deal. Save a copy; web pages change.' },
      { say: 'Third move: quote, then paraphrase. Key words go in quotes with the section number, then plain words. Never change a number.' },
      {
        say: 'Here is one row, done well. Look at how it carries a quote, a plain reading, the dollars and the question left over.',
        board: {
          title: 'A sample row: leaving early',
          lines: [
            'Section 7.2: “a fee of $100 plus the remaining balance”',
            'Plain: leaving early costs $100 + what is left on the phone',
            'Dollars: $100 + balance',
            'Date: none stated',
            'Question: how is the balance counted?',
          ],
        },
      },
      {
        check: {
          ask: 'Why does each abstract row carry a section number?',
          replies: ['It makes the page look official', 'It lets you skip reading the contract', 'So you, or a lawyer, can check the row against the text in seconds', 'Because courts require it'],
          right: 2,
          why: 'A section number makes every row checkable. Anyone can verify your reading in seconds, and you can never be accused of inventing a term.',
        },
      },
      { say: 'Work in this order: money first, then how to leave, then what they can change, then disputes. The costly surprises live in those four.' },
      { say: 'Fourth move: say “not stated.” No clause on renewal? Write that. A guess looks like a fact on the page, and later it fools you.' },
      { say: 'If a clause is confusing, don’t force it. Copy the confusing words into the row and write your question beside it. A good question is a result too.' },
      {
        solve: {
          title: 'What leaving a phone plan costs',
          prompt: 'Section 6 of a phone plan says the phone’s $27 monthly installments run 24 months, and if you cancel, the remaining installments are due at once. You cancel after 10 payments. How much is due, in dollars?',
          answer: 378,
          unit: 'dollars',
          accept: ['$378', '378.00'],
          hints: [
            'How many installments remain after 10 of 24?',
            '14 remain. Multiply 14 × $27.',
          ],
          solution: '24 − 10 = 14 installments remain. 14 × $27 = $378 is due at once if you cancel, in addition to any other fee the contract names.',
          after: 'That one number is why an abstract is worth the trouble: it turns a vague clause into a price.',
        },
      },
      {
        say: 'Fifth move: dates. A date nobody sees is no use. Build a small dates sheet and put every date on your calendar.',
        board: {
          title: 'The dates sheet',
          lines: [
            'What: renewal, notice, payment or end',
            'The date, and which contract',
            'A reminder two weeks before',
            'The section where you found it',
          ],
        },
      },
      { say: 'Budget your time: an abstract takes 25 to 30 minutes once you have the hang of it. Do one, take a break, then the next.' },
      { say: 'Keep the original files untouched, and do your work on copies. If you ever need to check the exact words, you will be glad of it.' },
      {
        check: {
          ask: 'A cancellation clause says, “Fees are listed in the Fee Schedule at the company’s website.” What do you do?',
          replies: ['Ignore it; it is not in the contract', 'Assume the fees are small', 'Ask a stranger what it says', 'Read and save the Fee Schedule: it is part of the deal'],
          right: 3,
          why: 'A document a contract points to is generally part of the agreement. Save a dated copy, because the website can change later.',
        },
      },
      {
        code: {
          title: 'Write one abstract row',
          kind: 'write',
          prompt: 'Section 12 of an app’s terms says: “We may change these terms at any time by posting them on our site. Continued use means you accept the changes.” Write the abstract row in 25 to 70 words, citing the section, in plain words.',
          starter: 'They can change things.',
          tests: [
            { name: 'Cites Section 12', uses: 'Section 12|§ ?12', flags: 'i' },
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Says they may change the terms', uses: 'change', flags: 'i' },
            { name: 'Says continued use counts as accepting', uses: 'continued use|keep using|by using|continue using', flags: 'i' },
            { name: 'Gives no legal verdict', lacks: 'illegal|void|unenforceable', flags: 'i' },
          ],
          hints: [
            'Start: “Section 12: the company may change the terms at any time by posting them.”',
            'Add what it means for you: if you keep using the app, you accept the new terms, so check the page now and then.',
          ],
          solution: 'Section 12: the company may change the terms at any time just by posting them on its site. Plain words: if I keep using the app after a change, I am treated as accepting it. Action: check the terms page now and then, and save a dated copy of the version I agreed to.',
          review: 'Look for: the section, a plain-words reading, what continued use means, and a next step. No legal verdict.',
          after: 'Plain, sourced, and no verdict. That is a row a busy person can trust.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why write “not stated” when you cannot find a clause, instead of making your best guess?',
          look: ['guess', 'fact', 'silent', 'check'],
          model: 'A guess looks the same as a fact on the page, so it can fool you later. “Not stated” is true, and it shows where to ask a question or where state law may fill the gap.',
        },
      },
    ],
    recap: [
      'Find clauses by searching for key words, and follow every pointer to a fee schedule or terms page, which is part of the deal.',
      'Each row quotes the section, restates it in plain words, gives the dollars and dates, and lists the open question.',
      'Write “not stated” when a contract is silent. Put every date on your calendar two weeks early.',
    ],
    words: [
      { term: 'paraphrase', means: 'to say the same thing in your own plain words' },
      { term: 'incorporated by reference', means: 'made part of the contract by pointing to another document' },
      { term: 'fee schedule', means: 'a list of the charges that may apply under a contract' },
      { term: 'not stated', means: 'the label for a point the contract does not address' },
      { term: 'installment', means: 'one of a series of payments over time' },
    ],
    homework: {
      deed: 'Write abstracts for your three contracts, with section numbers',
      how: '1. Open your first contract and use Ctrl+F or Cmd+F with the search words from the board. 2. Make a one-page table with these rows: parties, term and renewal, cost and fees, leaving, changes, disputes, liability. 3. Fill in each row with a quote, a section number, a plain reading and any dollars. 4. Write “not stated” where the contract is silent. 5. Repeat for the other two. Put every date on your calendar. About 90 minutes in all, over two or three sittings.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law203-15',
    title: 'Your project, step 3: check and improve your kit',
    minutes: 13,
    goals: [
      'Check each abstract against the text for wrong facts, numbers and dates',
      'Test the checklist on someone else and fix what confuses them',
      'Name the situations that call for a lawyer or legal aid',
    ],
    steps: [
      {
        say: 'Your abstracts are built. Today you try to break them. A kit you cannot trust is worse than none, because wrong answers feel certain.',
        board: {
          title: 'LAW 203 · Lesson 15: Check Your Work',
          lines: [
            'Step 3 of 4: test and improve',
            'Accuracy: every fact traces to a section',
            'Usefulness: can someone else use it?',
            'Limits: when does a lawyer come in?',
          ],
        },
      },
      {
        say: 'Start with accuracy. Go through each row against the text, like an editor who is paid to find mistakes.',
        board: {
          title: 'The accuracy check',
          lines: [
            'Re-read every row against the contract itself',
            'Recompute every number yourself',
            'Count dates on a calendar, not in your head',
            'Look again for pages the contract points to',
            'Swap every guess for “not stated”',
          ],
        },
      },
      { say: 'The usual errors: copying the headline price and missing the fee schedule, reading a condition as a promise, and turning “may” into “will.”' },
      { say: '“May” gives a side a right. “Shall” or “will” makes a duty. “Provider may raise fees” is not “fees will rise,” and it is not “fees are fixed” either.' },
      {
        check: {
          ask: 'A clause says, “Provider may change fees on 30 days’ notice.” Your abstract says, “Fees fixed.” What is wrong?',
          replies: ['Nothing; fees are usually fixed', 'The row misses that the provider may change fees on notice', 'The clause is illegal', 'The clause makes fees go up every month'],
          right: 1,
          why: '“May change on notice” gives the provider the right to raise fees. The row should say so, with the notice period, and flag it.',
        },
      },
      {
        say: 'Now test the checklist on someone else. This is where a kit becomes useful and not only neat.',
        board: {
          title: 'The usability test',
          lines: [
            'Give: your checklist and a fourth contract',
            'Say only: “Fill it in. I can’t help.”',
            'Watch where they pause, skip or guess',
            'Write down every question they misread',
          ],
        },
      },
      { say: 'Check your tone too. Write “the contract says” and give the section, never “they are cheating me.” Facts travel; accusations don’t.' },
      { say: 'Do not explain. Every time you want to explain, you have found a question that needs rewording. Their confusion is your edit list.' },
      { say: 'Then fix it: reword unclear questions, cut any the text can’t answer, and add what the fourth contract raised that your checklist missed.' },
      {
        check: {
          ask: 'Your friend skips the question “Is it fair?” What does that tell you?',
          replies: ['Your friend is lazy', 'The question asks for an opinion; reword it into something the text can answer', 'Fairness should be removed from contracts', 'The contract is unfair'],
          right: 1,
          why: 'A skipped question is a clue. “Is it fair?” asks for a feeling, so replace it with questions such as “What can they change?” and “What does leaving cost?”',
        },
      },
      {
        say: 'Last check: your limits. Part of reading well is knowing when to stop reading and ask a professional.',
        board: {
          title: 'When to ask a lawyer or legal aid',
          lines: [
            'Big money, or a long commitment',
            'You are sued, threatened or served with papers',
            'A waiver of rights: arbitration, a personal guarantee',
            'Family, immigration, criminal or business-ownership matters',
            'You are signing for a business or for someone else',
          ],
        },
      },
      { say: 'Help is often free or cheap: legal aid, law school clinics, the state bar’s referral line, a tenants’ union, the attorney general’s consumer office.' },
      {
        solve: {
          title: 'Catch the arithmetic error',
          prompt: 'Your abstract says a phone plan costs $27 a month for 24 months plus a $35 activation fee, “total $648.” Recompute the true two-year total, in dollars.',
          answer: 683,
          unit: 'dollars',
          accept: ['$683', '683.00'],
          hints: [
            '24 × $27 = $648. What did the abstract leave out?',
            'Add the $35 activation fee to $648.',
          ],
          solution: '24 × $27 = $648. The abstract forgot the $35 activation fee. The true total is $648 + $35 = $683.',
          after: 'Easy to miss and easy to fix. That is why you recompute every number.',
        },
      },
      {
        code: {
          title: 'Turn a verdict into a flag',
          kind: 'write',
          prompt: 'A row in your first draft reads: “This clause is illegal, so you can ignore it.” Section 8 lets the company change fees without notice. Rewrite it in 25 to 70 words as a flag, not a verdict.',
          starter: 'This clause is illegal, so you can ignore it.',
          tests: [
            { name: 'Cites Section 8', uses: 'Section 8|§ ?8', flags: 'i' },
            { name: 'Between 25 and 70 words', words: [25, 70] },
            { name: 'Says what the clause allows', uses: 'change', flags: 'i' },
            { name: 'Points to a lawyer, legal aid or state rules', uses: 'lawyer|legal aid|state law|attorney', flags: 'i' },
            { name: 'Gives no verdict', lacks: 'illegal|ignore it|void|unenforceable', flags: 'i' },
          ],
          hints: [
            'State what Section 8 says: the company may change fees without notice.',
            'Then say it may be limited by state law, and that a lawyer or legal aid office can say how.',
          ],
          solution: 'Section 8 says the company may change fees without notice. Flag: state law may limit this, but I cannot tell from the contract alone. Before relying on it either way, ask a lawyer or a legal aid office, and meanwhile save a dated copy of the current fees.',
          review: 'Look for: the section, what it allows, a flag, and a pointer to real help. No verdict.',
          after: 'That is the line between reading a contract and practicing law, and your kit now stays on the right side of it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write two changes you will make to your kit after today’s checks, and why you are making each one.',
          example: 'I will add the activation fee to row 3 because I missed it. I will reword question 6 because my brother skipped it.',
        },
      },
      { say: 'Version your files. Kit v1 stays as it was, and the new one is Kit v2. If a change makes things worse, you can go back.' },
      { say: 'Keep a short change log: what you changed and why. It shows you check your work, and it will make a good story in an interview next lesson.' },
    ],
    recap: [
      'Check accuracy by re-reading each row against the text, recomputing every number and counting dates on a calendar.',
      'Test the checklist on someone else with no coaching. Their confusion is your edit list.',
      'Big money, being sued, waivers of rights, family or immigration matters, or signing for a business all call for a lawyer or legal aid.',
    ],
    words: [
      { term: 'usability test', means: 'watching someone try your tool without help to find where it confuses them' },
      { term: 'verdict', means: 'a conclusion about who is right, as opposed to a flag that raises a question' },
      { term: 'legal aid', means: 'free or low-cost legal help for people with limited means' },
      { term: 'personal guarantee', means: 'a promise to pay another person’s or a business’s debt yourself' },
      { term: 'change log', means: 'a short record of what you changed and why' },
    ],
    homework: {
      deed: 'Check your abstracts and test your checklist on someone else',
      how: '1. Re-read each abstract row against the contract and fix any wrong fact, number or date. 2. Ask a friend or relative to fill in your checklist for a fourth contract, with no help from you. 3. Write down every question they stumbled on and reword it. 4. Write a three-line change log. 5. Save the new version as Kit v2. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law203-16',
    title: 'Your project, step 4: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the kit as one clean file with private details removed',
      'Describe the project truthfully on a résumé and in a portfolio',
      'Tell its story in an interview, and say what to study next',
    ],
    steps: [
      {
        say: 'Last step. You have a checklist, three abstracts and a change log. Today you polish it, name what it shows, and decide where it goes next.',
        board: {
          title: 'LAW 203 · Lesson 16: Finish and Show',
          lines: [
            'Step 4 of 4: finish and show',
            'Polish: one clean file, privacy checked',
            'Name it: résumé, portfolio, interview',
            'Next: what to study and try',
          ],
        },
      },
      { say: 'Before you share anything, open the PDF on another device and try to select the blacked-out text. If you can read it, it isn’t hidden.' },
      { say: 'A black box drawn on top does not remove the text underneath. Use a real redact tool, or print the page to an image and make the PDF from that.' },
      {
        say: 'Finishing means one clean file, not three drafts. Use this list the way a pilot uses a pre-flight card.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'One PDF: checklist, three abstracts, dates sheet',
            'Account numbers, addresses and IDs blacked out',
            'A line: “A student’s study tool, not legal advice”',
            'A file name with a date: Contract-Kit-v3',
            'A second copy saved somewhere safe',
          ],
        },
      },
      { say: 'That line is honest and protects you. You are a student, not a lawyer, and your kit helps people read, not decide a legal question.' },
      {
        say: 'Now the résumé. A strong bullet starts with a verb, says what you did, adds a number, and shows the result. Claim only what is true.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: “Studied contracts.”',
            'Better: “Built a 12-question contract checklist and',
            '  abstracted three real agreements.”',
            'Best: add a true result, like “flagging four renewal dates.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is strongest and honest?',
          replies: ['Expert in contract law', 'Studied contracts and learned a lot', 'Built a 12-question contract checklist; abstracted three agreements, finding four dates', 'Reviewed legal documents for clients'],
          right: 2,
          why: 'It starts with a verb, names what you made, and gives true numbers. “Expert” and “for clients” claim things you haven’t done.',
        },
      },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet, 12 to 40 words, that starts with a verb and uses at least one real number from your kit. Do not claim legal advice.',
          starter: 'Responsible for reading contracts.',
          tests: [
            { name: 'Starts with an action verb', uses: '^(Built|Created|Reviewed|Wrote|Drafted|Abstracted|Designed|Developed|Analyzed|Compiled|Organized)' },
            { name: 'Between 12 and 40 words', words: [12, 40] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Avoids “responsible for”', lacks: 'responsible for', flags: 'i' },
          ],
          hints: [
            'Start with “Built,” “Created” or “Abstracted.”',
            'Add what and how many: a checklist of 12 questions, three contracts, four renewal dates.',
          ],
          solution: 'Built a 12-question contract checklist and abstracted three real agreements, flagging four renewal dates and six fees in plain English.',
          review: 'Look for: a verb first, the thing made, true numbers and no claim of giving legal advice.',
          after: 'Read it again tomorrow and cut one word. Résumé lines get better by getting shorter.',
        },
      },
      {
        say: 'A portfolio shows the thing itself: a sample with names and numbers changed, one abstract and the blank checklist, on a page or in a folder.',
        board: {
          title: 'What goes in a portfolio sample',
          lines: [
            'The blank checklist, as a template anyone can use',
            'One abstract with names and numbers changed',
            'Your change log: two lines on what you fixed',
            'Never a real contract with real details',
          ],
        },
      },
      { say: 'Say your story out loud once, and time it on your phone. Writing it is not the same as saying it, and the first spoken version is always too long.' },
      { say: 'The interview story has four parts: situation, task, what you did, the result. Sixty seconds. Include a mistake you caught: it shows judgment.' },
      {
        check: {
          ask: 'An interviewer asks, “Could you tell a friend whether their lease is legal?” Which answer is best?',
          replies: ['“Yes, I’ve studied contracts.”', '“I’d show them how to read it, then send them to a lawyer or legal aid for an opinion.”', '“No, I wouldn’t help at all.”', '“I’d tell them to ignore any clause I dislike.”'],
          right: 1,
          why: 'It shows skill and good judgment: you can read and flag, and you know where a legal opinion has to come from.',
        },
      },
      {
        code: {
          title: 'Tell it in sixty seconds',
          kind: 'write',
          prompt: 'Write what you would say in an interview, 60 to 130 words: the problem, what you built, one mistake you caught and what you learned. Use “I.”',
          starter: 'I made a project about contracts.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Mentions the checklist', uses: 'checklist', flags: 'i' },
            { name: 'Speaks in first person', count: '\\bI\\b', min: 3 },
            { name: 'Names a mistake or a fix', uses: 'mistake|missed|wrong|error|fixed', flags: 'i' },
            { name: 'Says what was learned', uses: 'learned|result|now', flags: 'i' },
          ],
          hints: [
            'Open with the problem: people sign contracts without reading them.',
            'Then: what you built, one thing you got wrong and fixed, and what you do differently now.',
          ],
          solution: 'I noticed that people, including me, sign contracts without really reading them. I built a checklist of twelve questions and used it to abstract three of my own agreements. I missed a $35 activation fee in my first draft, caught it when I recomputed the numbers, and fixed it. I also tested the checklist on my brother, which showed me that one question was unclear. Now I read any contract with the checklist before I sign.',
          review: 'Look for: a problem, the build, a real mistake, and what changed in how the student works.',
          after: 'That is a story with a mistake in it, and the mistake is what makes it believable.',
        },
      },
      {
        say: 'Where next? Torts is LAW 204, Property is LAW 302 and goes deeper into leases, and Business Associations is LAW 401.',
        board: {
          title: 'What to try next',
          lines: [
            'Re-run your checklist before every new contract you sign',
            'Volunteer or intern with a legal aid office or court clerk',
            'Look at paralegal programs; check their approvals',
            'If law school is your plan, talk to a pre-law advisor',
          ],
        },
      },
      { say: 'Be exact about what you claim. You built a study tool and read real contracts; you did not review contracts for clients. Say what is true.' },
      { say: 'Keep the habit. Put dates on the calendar the day you sign, and share your blank checklist with someone who is about to sign a lease or a job offer.' },
      { say: 'And take a moment. You finished a real project from a plan to a file you can show. Most people never get that far with anything.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what did building the kit teach you about reading a contract, and what will you do differently the next time you are asked to sign?',
          example: 'I used to skim. Now I search for fees and the exit first, and I recompute every number.',
        },
      },
    ],
    recap: [
      'Finish as one clean file: checklist, three abstracts and dates sheet, with private details removed and an honest “not legal advice” line.',
      'A résumé bullet starts with a verb, names what you built, and uses true numbers. A portfolio sample changes names and numbers.',
      'In an interview, tell the story with a mistake you caught, and say where a legal opinion has to come from.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of work samples that shows what you can do' },
      { term: 'résumé bullet', means: 'a short line that names what you did, with a number and a result' },
      { term: 'disclaimer', means: 'a statement saying what something is not, such as legal advice' },
      { term: 'pre-law advisor', means: 'a college advisor who helps students who plan to go to law school' },
      { term: 'paralegal', means: 'a trained assistant who does legal work under a lawyer’s supervision' },
    ],
    homework: {
      deed: 'Finish your contract kit and write your résumé line and interview story',
      how: '1. Combine the checklist, the three abstracts and the dates sheet into one PDF. 2. Black out private numbers and add the line “A student’s study tool, not legal advice.” 3. Save it as Contract-Kit-v3 with the date, and keep a second copy. 4. Write one résumé bullet and a 60-second interview story. 5. Send the blank checklist to one person who will sign something soon. About 45 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A seller tells a buyer, “I’d consider $9,000 for my truck — let me think.” The buyer replies, “I accept.” Is there a contract?',
    replies: ['Yes — he named a price', 'Yes, but only if it is written', 'No — the seller never made an offer; he invited negotiation', 'No — the buyer didn’t pay first'],
    right: 2,
    why: '“I’d consider” and “let me think” show no willingness to be bound. With no offer, nothing was left to accept.',
  },
  {
    ask: 'Priya emails an offer to design a logo for $400. Monday she emails, “I withdraw that.” Tuesday, Sam emails, “I accept.” Is there a contract?',
    replies: ['No — she revoked before he accepted', 'Yes — she offered it first', 'Yes — an offer can’t be withdrawn', 'Yes, because he used email'],
    right: 0,
    why: 'An offeror may revoke any time before acceptance if the revocation reaches the other side first. Her Monday withdrawal came first, so his yes accepts nothing.',
  },
  {
    ask: 'A builder is already bound to finish a house for $200,000. Halfway through he demands $20,000 extra, and the owner promises it. What of the extra?',
    replies: ['Always enforceable once promised', 'Enforceable if signed by a notary', 'Enforceable if the builder works faster', 'Generally not: he gave no new consideration for the extra money'],
    right: 3,
    why: 'The pre-existing duty rule: a promise to do what you already owe isn’t consideration. The builder gave nothing new for the added $20,000.',
  },
  {
    ask: 'At 17, Alex buys a $600 phone on a contract he signs. A day later he changes his mind. What is his best position?',
    replies: ['He is bound, because he signed', 'He can likely disaffirm: a minor’s contract is voidable', 'He is bound, because phones are necessities', 'He can cancel only if the store agrees'],
    right: 1,
    why: 'In most states a person under 18 may cancel a contract. A phone is rarely a necessity, and the choice is his, not the store’s.',
  },
  {
    ask: 'A buyer and seller both believe a painting is a worthless copy and sell it cheap. It is later found to be the original. What may happen?',
    replies: ['The seller keeps the buyer’s money and nothing changes', 'The buyer’s mistake is her own risk', 'The contract is void because all paintings are goods', 'The deal may be canceled for mutual mistake about a basic fact'],
    right: 3,
    why: 'Both sides were wrong about a fact basic to the deal. That can make the contract voidable. A one-sided mistake about value usually can’t.',
  },
  {
    ask: 'Two friends orally agree that one will sell the other his house for $300,000. The seller backs out. What is the usual result?',
    replies: ['The deal is unenforceable: land sales must be in a signed writing', 'The deal is enforceable because it was serious', 'The deal is void because friends can’t contract', 'The buyer wins automatically'],
    right: 0,
    why: 'A land sale falls within the statute of frauds. Without a signed writing, courts usually won’t enforce it, though exceptions like part performance exist.',
  },
  {
    ask: 'A company sells you a laptop with a salesperson’s promise of free repairs for five years. The signed contract says, “This is the entire agreement” and says nothing of repairs. Likely result?',
    replies: ['The repair promise binds, because it came first', 'The repair promise binds if you remember it clearly', 'Probably not: the integration clause and parol evidence rule keep it out', 'The whole contract is void'],
    right: 2,
    why: 'A final writing that says it is the entire agreement generally can’t be contradicted by earlier oral promises. If it matters, get it written in.',
  },
  {
    ask: 'Which sale is governed by Article 2 of the UCC?',
    replies: ['A sale of a house', 'A haircut', 'A job as a barista', 'A sale of 200 office chairs'],
    right: 3,
    why: 'Article 2 covers sales of goods, which are movable things. Land, services and employment follow the common law.',
  },
  {
    ask: 'You agree to buy 50 jackets at $40 each. The seller fails to deliver, and you buy 50 similar jackets at $46 each. No other costs. What are your damages?',
    replies: ['$300', '$2,000', '$2,300', '$0 — you got your jackets'],
    right: 0,
    why: 'Cover price minus contract price: 50 × $46 = $2,300, minus 50 × $40 = $2,000. That’s $300.',
  },
  {
    ask: 'A worker is wrongly fired from a one-year job. A comparable job is offered at once, but she refuses it and sues for all her lost pay. What does mitigation do?',
    replies: ['Nothing; damages are fixed by the contract', 'It doubles her damages', 'It reduces her damages by what she could reasonably have earned', 'It cancels her case entirely'],
    right: 2,
    why: 'A wronged party must take reasonable steps to limit loss. Her award is cut by what the comparable job would have paid.',
  },
  {
    ask: 'A shop posts, “$100 to anyone who finds our lost parrot.” Sam knows about it and returns the parrot. The shop refuses to pay, saying Sam never promised anything. What is the likely result?',
    replies: ['The shop wins: Sam gave no promise', 'The shop is bound: returning the parrot accepted the offer', 'The shop wins unless the sign was signed', 'Sam wins only if he said “I accept”'],
    right: 1,
    why: 'A reward asks for an act. Doing the act is both the acceptance and the consideration, so the shop owes the $100.',
  },
  {
    ask: 'A merchant signs a quote: “This price stays open for 60 days.” On day 20 she withdraws it. On day 30 the buyer accepts. Is there a contract?',
    replies: ['No — all offers can be revoked at will', 'No — a buyer must accept within a week', 'Only if the buyer paid for the promise', 'Yes — a merchant’s signed firm offer holds, up to three months'],
    right: 3,
    why: 'Under UCC 2-205 a merchant’s signed assurance to hold an offer open binds without payment, up to three months. Her withdrawal on day 20 failed.',
  },
  {
    ask: 'A bakery orders 500 boxes. The seller’s reply agrees to the price and adds, “Disputes go to arbitration,” without saying its acceptance depends on it. Between merchants, what is likely?',
    replies: ['There is a contract, and the arbitration term likely stays out as a material change', 'There is no contract at all', 'The arbitration term automatically binds the bakery', 'The bakery must pay double'],
    right: 0,
    why: 'Under UCC 2-207 a reply can accept despite new terms. Many courts call an arbitration clause a material change, so it stays out unless the bakery agrees.',
  },
  {
    ask: 'Two people agree orally that she will buy his land. She moves in, pays $20,000 and builds a fence. He backs out. What is the usual result?',
    replies: ['The deal is void: land needs a writing, always', 'He wins because he never signed', 'A court may enforce it: part performance can replace the writing', 'She wins automatically'],
    right: 2,
    why: 'Possession plus payment or improvements is part performance, one exception to the writing rule for land. She must still prove the oral deal.',
  },
  {
    ask: 'A contract says, “The buyer’s duty to pay is subject to the inspector approving the roof.” The inspector refuses to approve. What is true?',
    replies: ['The buyer has breached', 'The condition failed, so the buyer’s duty to pay has not begun', 'The contract was never formed', 'The seller owes the buyer damages'],
    right: 1,
    why: '“Subject to” signals a condition. If it fails, the duty never begins and nobody has breached.',
  },
  {
    ask: 'An owner contracts for a $100,000 build and pays $40,000. The builder quits. Another builder charges $70,000 to finish. What are the owner’s damages?',
    replies: ['$10,000', '$30,000', '$70,000', '$100,000'],
    right: 0,
    why: 'The unpaid balance was $100,000 − $40,000 = $60,000. Cost to finish is $70,000, so the extra the owner must pay is $10,000.',
  },
  {
    ask: 'Two roommates sign one 12-month lease at $1,500 a month. After 3 months one leaves and stops paying. For the other 9 months, what is the most the landlord could ask the other roommate for?',
    replies: ['$6,750, half of the rent', '$9,000', '$13,500, the whole rent for 9 months', '$0, because the roommate left'],
    right: 2,
    why: 'Joint and several liability lets the landlord ask either tenant for the whole rent: 9 × $1,500 = $13,500, less anything recovered by re-renting.',
  },
  {
    ask: 'A worker with an at-will job is fired and told no reason. When is the firing most clearly unlawful?',
    replies: ['When it happens in the first year', 'When no reason is given', 'When the company is large', 'When the reason is illegal, such as discrimination or retaliation'],
    right: 3,
    why: 'At-will means no reason is needed, but the law forbids illegal reasons. A lack of a stated reason is not itself unlawful.',
  },
  {
    ask: 'A freelancer’s $1,800 invoice is two months overdue and reminders went unanswered. Which is the best next step?',
    replies: ['Post about the client online', 'Send a calm demand letter with the amount, a deadline and the next step', 'Wait three years', 'Sue for ten times the invoice'],
    right: 1,
    why: 'A calm, dated demand letter with an exact amount and a deadline sets up a small claims case and often settles the matter. Anger and exaggeration weaken a claim.',
  },
  {
    ask: 'Which row can a student’s contract abstract fairly contain?',
    replies: ['“Section 4: the contract auto-renews unless notice is given by Nov 1.”', '“Section 4 is illegal, so ignore it.”', '“The company is cheating you.”', '“A court will throw this clause out.”'],
    right: 0,
    why: 'An abstract states what the contract says, with the section. Verdicts about legality or what a court would do belong to a lawyer; the abstract can only flag them.',
  },
];

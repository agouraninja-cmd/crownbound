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
        say: 'First example, worked by me. A baker’s $1,200 party-cake order is cancelled after baking. She resells the cakes for $900. Damages: $1,200 − $900 = $300.',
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
      { say: 'Other losses, called consequential damages, count only if foreseeable when the contract was made. In Hadley v. Baxendale (England, 1854), a mill’s lost profits were not.' },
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
    replies: ['The seller keeps the buyer’s money and nothing changes', 'The buyer’s mistake is her own risk', 'The contract is void because all paintings are goods', 'The deal may be cancelled for mutual mistake about a basic fact'],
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
];

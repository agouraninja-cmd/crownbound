// LAW 204 — Torts. Professor Gideon Vanterpool, the Deed Room in the Chancery
// at Gavelrock (stations: the demonstration table, the signing table; Rosalind
// the notary; the platform scale from Palsgraf under glass). Negligence — duty,
// breach, causation, damages; the intentional torts — battery, assault, false
// imprisonment, trespass and defamation; strict liability and defective
// products; defenses, shared fault and counting damages. American law as it is
// today; rules that differ by state are said to. The shape of a lesson is in
// ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'law204-1',
    title: 'Negligence: duty, breach, causation, damages',
    minutes: 14,
    goals: [
      'Name the four elements of negligence, and what each one asks',
      'Use the reasonable person and the Hand formula to judge a breach',
      'Tell actual cause from proximate cause',
    ],
    steps: [
      {
        say: 'Welcome back to the Deed Room. LAW 204 is Torts: who pays when someone is hurt. I’m Professor Vanterpool. We start with the biggest tort.',
        board: {
          title: 'LAW 204 · Lesson 1: Negligence',
          lines: [
            'Torts: civil wrongs, and the money that makes them right',
            'Four elements: duty, breach, causation, damages',
            'The reasonable person',
            'Cause in fact, and cause in law',
          ],
        },
      },
      { say: 'A tort is a civil wrong that isn’t just a broken contract. The victim sues, and the usual remedy is money: damages. No prison; that’s criminal law.' },
      { say: 'There are three families of torts. Intentional wrongs, negligence — carelessness — and strict liability. Negligence is by far the most common.' },
      {
        say: 'Picture a store clerk who mops a floor and leaves no sign. A customer slips and breaks his wrist. To win, the customer must prove four things.',
        board: {
          title: 'Negligence: four elements',
          lines: [
            '1. Duty — the defendant owed him care',
            '2. Breach — and failed to give it',
            '3. Causation — that failure caused the harm',
            '4. Damages — real harm resulted',
            'He must prove all four. Miss one and he loses.',
          ],
        },
      },
      { say: 'Duty: was he owed care at all? If so, the measure is the reasonable person: how a careful, ordinary person would act in the same spot.' },
      { say: 'A child is judged against a child of the same age. A doctor is judged against a careful doctor. The standard moves with the person and the setting.' },
      { say: 'Usually there’s no duty to rescue a stranger. But you owe care if you created the danger, or have a special relationship: parent, employer, innkeeper.' },
      {
        check: {
          ask: 'Jo walks past a stranger who slips on ice across the street. Jo did nothing to cause it. Does Jo owe the stranger a duty to rescue?',
          replies: ['Yes — everyone must rescue', 'Yes, if Jo is stronger', 'No — generally there’s no duty to rescue a stranger', 'No, but only for adults'],
          right: 2,
          why: 'The common law imposes no general duty to rescue a stranger. Special relationships, or having created the danger, change that. Some states have narrow duty-to-report laws.',
        },
      },
      { say: 'Duty also has limits. A famous case is on the demonstration table: Palsgraf. Come see the scale that gave the case its name.' },
      {
        lab: {
          title: 'The scale from Palsgraf',
          at: 0,
          intro: 'Come over to the demonstration table. The platform scale is here, under glass, and today we put the old case and a new one through the four elements.',
          steps: [
            {
              do: 'Read the Palsgraf story',
              see: '1924, a New York platform. A guard helps a man leap aboard a moving train; his package of fireworks falls and explodes. The blast, far down the platform, topples a scale onto Helen Palsgraf.',
            },
            {
              do: 'Judge her as a plaintiff',
              ask: 'Judge Cardozo’s court ruled for the railroad, 1928. Why?',
              replies: ['Fireworks are legal', 'The railroad owed no duty to someone so far away and unforeseeable', 'She had waited too long to sue'],
              right: 1,
              why: 'Cardozo held duty runs only to foreseeable plaintiffs, those in the zone of danger. No one could see that a package would hurt her. Not every harm is every careless person’s fault.',
            },
            {
              do: 'Go back to the wet floor',
              ask: 'The clerk mopped and left no sign. Before asking about the mop: what does a store owe a customer who walks in?',
              replies: ['A duty of reasonable care', 'Nothing until he is hurt', 'A guarantee that no one ever slips'],
              right: 0,
              why: 'A store owes customers a duty of reasonable care to keep the floor reasonably safe. It is not a guarantee. Breach is the next question: did the clerk act reasonably?',
            },
            {
              do: 'Run the but-for test: would it happen anyway?',
              ask: 'A driver runs a red light. Across town, a different driver hits a pedestrian. Was the first driver a but-for cause of that injury?',
              replies: ['Yes — he was careless', 'No — the pedestrian would have been hit anyway', 'Yes — he drove the same day'],
              right: 1,
              why: 'But-for causation asks: without the defendant’s act, would the harm still have happened? Here it would have. Carelessness alone is not causing this injury.',
            },
          ],
          record: 'In your own words: why did Palsgraf lose, even though the guard’s push was careless?',
          after: 'Duty, then breach, then cause, then harm. Put every accident through those four boxes and you will think like a torts lawyer.',
        },
      },
      {
        say: 'Breach: did the defendant fall short of the reasonable person? Judge Learned Hand gave courts a way to weigh cost against risk.',
        board: {
          title: 'The Hand formula',
          lines: [
            'B = the burden of the precaution',
            'P = the probability of harm',
            'L = the size of the loss if it happens',
            'Breach if B < P × L',
            'Safer to pay B than to risk P × L',
          ],
        },
      },
      {
        solve: {
          title: 'Is the stair rail worth fixing?',
          prompt: 'A shop owner can fix a loose stair rail for $400. Without the fix, the chance this year that someone falls is 5 percent (0.05), and a fall would cost about $20,000 in harm. What is P × L, the expected loss, in dollars?',
          answer: 1000,
          unit: 'dollars',
          accept: ['$1,000', '1000.00'],
          hints: [
            'P is 0.05 and L is $20,000. Multiply them.',
            '0.05 × $20,000 = $1,000. Compare that with the $400 burden B.',
          ],
          solution: 'P × L = 0.05 × $20,000 = $1,000. The burden B is $400. Since $400 is less than $1,000, a reasonable owner would fix the rail, and leaving it broken is likely a breach.',
          after: 'It’s not a law, just a way to think. A cheap fix against a big risk should be made.',
        },
      },
      { say: 'Two shortcuts. Negligence per se: breaking a safety law can show breach. Res ipsa loquitur: a sponge left in a patient “speaks for itself.”' },
      { say: 'Causation has two parts. Actual cause is the but-for test. Proximate cause asks whether the harm was a foreseeable kind of result of the carelessness.' },
      {
        say: 'Proximate cause is the legal leash on cause. It cuts off freak, far-fetched consequences, even when but-for is satisfied.',
        board: {
          title: 'Two kinds of cause',
          lines: [
            'Actual cause: but for the act, no harm',
            'Proximate cause: a foreseeable kind of harm',
            'A superseding cause can break the chain',
            '   an unforeseeable event that takes over',
          ],
        },
      },
      {
        check: {
          ask: 'A customer slips on a wet floor and is hospitalized. There, a freak power failure stops his ventilator and he dies. Is the clerk liable for the death?',
          replies: ['Likely not — an unforeseeable event may be a superseding cause', 'Yes — the floor started it all', 'Yes — every later event counts as his', 'No — a store is never liable for slips'],
          right: 0,
          why: 'The slip is an actual cause, but a freak intervening event can cut off proximate cause. The clerk is still answerable for the injuries from the fall, just not for the death.',
        },
      },
      { say: 'Last: damages. Negligence needs real harm. A close call that hurts no one isn’t a lawsuit, however careless. We’ll count damages in Lesson 4.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are the four elements of negligence, and which would you have to prove for a customer who slipped on a wet floor?',
          look: ['duty', 'breach', 'cause', 'damages'],
          model: 'Duty: the store owes customers reasonable care. Breach: it left a wet floor without a sign. Causation: the wet floor caused the fall. Damages: he was really hurt. The customer must prove all four.',
        },
      },
    ],
    recap: [
      'Negligence has four elements: duty, breach, causation and damages. The plaintiff must prove every one.',
      'Duty asks whether care was owed. Breach is falling short of the reasonable person; by the Hand formula, when the burden B is less than P × L.',
      'Causation needs actual cause (but for) and proximate cause (a foreseeable kind of harm). A freak event can break the chain.',
    ],
    words: [
      { term: 'tort', means: 'a civil wrong, other than breaking a contract, that the law makes the wrongdoer pay for' },
      { term: 'negligence', means: 'harm caused by failing to take the care a reasonable person would' },
      { term: 'duty', means: 'the legal obligation to take reasonable care toward someone' },
      { term: 'reasonable person', means: 'the law’s measure: how a careful, ordinary person would act in the same situation' },
      { term: 'but-for cause', means: 'an act without which the harm would not have happened; the actual cause' },
      { term: 'proximate cause', means: 'the cause the law counts: a foreseeable kind of result of the carelessness' },
      { term: 'res ipsa loquitur', means: 'Latin, “the thing speaks for itself”: some accidents imply carelessness' },
    ],
    homework: {
      deed: 'Put one real accident through the four elements of negligence',
      how: 'Pick an accident you saw, read about, or imagine: a slip, a bike crash, a spill. Write four lines, one for each element: who owed whom a duty, how it was breached, how it caused the harm, what the damages were. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'law204-2',
    title: 'Intentional torts: battery, trespass and defamation',
    minutes: 14,
    goals: [
      'Say what intent means in torts, and tell battery from assault',
      'Tell false imprisonment, trespass and conversion apart',
      'List what a plaintiff must show to win a defamation case',
    ],
    steps: [
      {
        say: 'Negligence is carelessness. Today is the opposite: wrongs done on purpose. They have different elements, and different remedies.',
        board: {
          title: 'LAW 204 · Lesson 2: Intentional Torts',
          lines: [
            'What “intent” means in torts',
            'To the person: battery, assault, false imprisonment',
            'To property: trespass and conversion',
            'To reputation: defamation',
          ],
        },
      },
      {
        say: 'Intent in torts is not evil. It means the defendant acted on purpose to cause the result, or knew it was substantially certain to follow.',
        board: {
          title: 'Intent: two ways to have it',
          lines: [
            'Purpose: he meant the result to happen',
            'Knowledge: he knew it was substantially certain',
            'Not required: malice, or wanting to hurt anyone',
          ],
        },
      },
      { say: 'And it isn’t malice. A boy who shoves a classmate as a joke has the intent for battery, even if he never wanted to hurt anyone.' },
      {
        say: 'Battery and assault are sisters. Here is the line between them.',
        board: {
          title: 'Battery and assault',
          lines: [
            'Battery: intentional harmful or offensive contact',
            '   it happens; injury isn’t required',
            'Assault: intentional act causing fear of imminent contact',
            '   no touching needed, but the fear must be reasonable',
            'Words alone usually aren’t enough for assault',
          ],
        },
      },
      { say: 'Offensive means offensive to a reasonable person. A tap on the shoulder to get your attention isn’t battery. Spitting on someone is.' },
      {
        check: {
          ask: 'During an argument, Rae raises a fist and swings. Tom flinches and she stops an inch from his face. What tort, if any, is clear?',
          replies: ['Battery — she meant to hit him', 'Assault — he reasonably feared an imminent blow', 'Neither — she didn’t touch him', 'False imprisonment'],
          right: 1,
          why: 'Assault needs no contact: an intentional act creating a reasonable fear of imminent harmful contact. Battery needs actual contact, and there was none.',
        },
      },
      { say: 'False imprisonment is confining someone in a bounded area, without consent and with no safe way out. A locked room counts. An open door doesn’t.' },
      {
        say: 'Two torts guard property. Trespass is for land. Conversion is for belongings: interference so serious the defendant must pay full value.',
        board: {
          title: 'Torts to property',
          lines: [
            'Trespass to land: intentional entry, or putting a thing there',
            '   intent to be there is enough; a mistake isn’t a defense',
            'Conversion: serious interference with someone’s goods',
            '   the defendant pays full value, as if he bought it',
          ],
        },
      },
      {
        lab: {
          title: 'Four incidents on the demonstration table',
          at: 0,
          intro: 'Come over to the demonstration table. I’ve set out four incident cards. Name each tort, or decide there isn’t one.',
          steps: [
            {
              do: 'Read card one',
              ask: 'A man locks his roommate in the bathroom for an hour “as a joke.” The roommate can’t open it. Which tort?',
              replies: ['Battery', 'Trespass to land', 'False imprisonment'],
              right: 2,
              why: 'He intentionally confined the roommate to a bounded space, with no consent and no way out. The joke is no defense, and intent only means he meant to lock him in.',
            },
            {
              do: 'Read card two',
              ask: 'A hiker, lost, walks across a farmer’s field thinking it is public land. Any tort?',
              replies: ['Trespass — he meant to be there, so his mistake is no defense', 'No — he didn’t mean to trespass', 'Conversion — he took the farmer’s grass'],
              right: 0,
              why: 'The intent for trespass is only intent to be on the land. A reasonable mistake about who owns it doesn’t excuse the entry, though damages may be nominal.',
            },
            {
              do: 'Read card three',
              ask: 'A friend taps your shoulder to ask the time. Battery?',
              replies: ['Yes — any contact is battery', 'No — ordinary contact of daily life isn’t offensive', 'Yes, but only if you were hurt'],
              right: 1,
              why: 'Contact is offensive only if it would offend a reasonable person’s sense of dignity. The ordinary touch of daily life, like a tap for attention, is not.',
            },
            {
              do: 'Read card four',
              see: 'A neighbor “borrows” your bike, rides it for a year, and wrecks it. He has seriously interfered with your property: conversion. He pays the bike’s full value, not just rent.',
            },
          ],
          record: 'In your own words: what is the difference between assault and battery?',
          after: 'Four cards and two ideas: intent to do the act, and a reasonable person’s view of what is offensive. That is most of the intentional torts.',
        },
      },
      { say: 'One rare tort deserves a mention: emotional distress inflicted on purpose. It needs extreme, outrageous conduct. Insults alone don’t meet it.' },
      {
        say: 'Now words, and reputation. Defamation is a false statement that harms someone’s reputation. Spoken is slander; written or posted is libel.',
        board: {
          title: 'Defamation: what the plaintiff shows',
          lines: [
            '1. A false statement of fact about the plaintiff',
            '2. Published — told to at least one other person',
            '3. The speaker was at fault (at least negligent)',
            '4. Harm to reputation (some statements: presumed)',
            'Truth is a complete defense',
          ],
        },
      },
      { say: 'Opinion is safe. “That restaurant is the worst” is opinion. “The owner stole my deposit” is a fact claim — it can be proved true or false.' },
      { say: 'Public officials and public figures face a higher bar: actual malice, meaning the speaker knew it was false or didn’t care (Sullivan, 1964).' },
      { say: 'Online, the person who posts is liable like anyone. A federal law, Section 230, generally shields the website from liability for what its users post.' },
      {
        check: {
          ask: 'A reviewer posts, “This plumber is a thief.” The plumber has never stolen anything. Which fact matters most to a defamation claim?',
          replies: ['He wrote it in anger', 'The post got many likes', 'Whether it is a false statement of fact, not opinion', 'He posted from a phone'],
          right: 2,
          why: '“Thief” can be proved false, so it is a fact claim. Anger, likes and phones don’t decide the claim. If the plumber can show falsity, publication, fault and harm, he may win.',
        },
      },
      {
        code: {
          title: 'The review that named a thief',
          kind: 'write',
          prompt: 'A customer posts online: “The owner stole my deposit and then lied about it.” It is false. In three to five sentences, say whether the owner may have a defamation claim and why.',
          starter: 'It’s just a review, so it’s fine.',
          tests: [
            { name: 'Names defamation or libel', uses: 'defam|libel', flags: 'i' },
            { name: 'Says the statement is false', uses: 'false|untrue', flags: 'i' },
            { name: 'Says it is a statement of fact, not opinion', uses: 'fact', flags: 'i' },
            { name: 'Mentions reputation, harm or damage', uses: 'reputation|harm|damage', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 120 words', words: [35, 120] },
          ],
          hints: [
            'Say which tort this might be. A written, posted statement is libel, a kind of defamation.',
            'Then check the elements: false, a statement of fact (not opinion), told to others online, and harm to the owner’s reputation.',
          ],
          solution: 'The owner may have a defamation claim, specifically libel, since the statement was posted online. “Stole my deposit” is a statement of fact, not opinion, because it can be proved true or false. If it is false, was published to others, and hurt the owner’s reputation, the elements may be met. Truth would be a complete defense.',
          review: 'A good answer names libel or defamation, says the statement is a false fact (not opinion), notes it was published, and ties it to harm to reputation. Credit for noting truth is a defense.',
          after: 'That’s the heart of a defamation memo. Fact or opinion, false or true, published, and harm.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does “intent” mean for an intentional tort, and does it mean the defendant wanted to hurt someone?',
          look: ['purpose', 'substantially certain', 'not malice', 'act'],
          model: 'Intent means the defendant acted on purpose to cause the result, or knew it was substantially certain to happen. It doesn’t mean malice. A joker who shoves someone has the intent for battery even if he meant no harm.',
        },
      },
    ],
    recap: [
      'Intent means acting on purpose, or knowing a result is substantially certain. It isn’t malice.',
      'Battery is harmful or offensive contact; assault, the fear of it. Locking someone in is false imprisonment. Land: trespass. Goods: conversion.',
      'Defamation needs a false statement of fact, published, with fault and harm. Truth is a defense. Public figures must prove actual malice.',
    ],
    words: [
      { term: 'intent', means: 'acting on purpose to cause a result, or knowing it is substantially certain to follow' },
      { term: 'battery', means: 'intentional harmful or offensive contact with another person' },
      { term: 'assault', means: 'an intentional act that causes reasonable fear of imminent harmful or offensive contact' },
      { term: 'false imprisonment', means: 'intentionally confining someone in a bounded area, without consent or lawful authority' },
      { term: 'trespass', means: 'intentionally entering another’s land, or putting something on it, without permission' },
      { term: 'conversion', means: 'a serious interference with another’s belongings, for which the full value is owed' },
      { term: 'defamation', means: 'a false statement of fact, published to others, that harms a reputation; libel in writing, slander spoken' },
      { term: 'actual malice', means: 'knowing a statement was false, or reckless disregard for whether it was; public figures must show it' },
    ],
    homework: {
      deed: 'Sort five statements into fact and opinion, as a defamation lawyer would',
      how: 'Find five statements about a business or a person, from online reviews or news. For each, decide: could it be proved true or false (fact), or is it opinion? Write a line why for each. Say which, if any, could be defamation if false. 20 minutes.',
      link: 'https://www.law.cornell.edu/wex/defamation',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'law204-3',
    title: 'Strict liability and defective products',
    minutes: 13,
    goals: [
      'Say what strict liability is, and where it applies',
      'Tell a manufacturing defect from a design defect and a warning defect',
      'Say who in the chain of sale can be held liable for a defective product',
    ],
    steps: [
      {
        say: 'So far we’ve asked whether someone was careless or did something on purpose. Today, fault doesn’t matter at all. That’s strict liability.',
        board: {
          title: 'LAW 204 · Lesson 3: Strict Liability',
          lines: [
            'Liability without proof of fault',
            'Abnormally dangerous activities and animals',
            'Defective products: three kinds of defect',
            'Who in the chain of sale pays',
          ],
        },
      },
      { say: 'Under strict liability, the plaintiff needn’t show carelessness. Take on the activity, take on the harm it causes, however careful you were.' },
      { say: 'The idea began with abnormally dangerous activities: blasting, storing explosives, certain toxic chemicals. Care can’t make them safe.' },
      {
        say: 'Animals next. Someone who keeps a wild animal, like a tiger, is strictly liable if it hurts someone. Dogs vary by state. Check your state.',
        board: {
          title: 'Where strict liability applies',
          lines: [
            'Abnormally dangerous activities: blasting, explosives',
            'Wild animals kept by a person: the keeper pays',
            'Defective products sold in business (most cases today)',
            'Not: ordinary driving or ordinary accidents',
          ],
        },
      },
      {
        check: {
          ask: 'A construction company blasts rock for a road, using every safety precaution. A flying fragment breaks a neighbor’s window. What is the likely rule?',
          replies: ['No liability — they took every precaution', 'Liability only if they were careless', 'Strict liability — blasting is abnormally dangerous', 'Liability only if they intended it'],
          right: 2,
          why: 'Blasting is the classic abnormally dangerous activity. The company is liable for the harm it causes even with perfect care, because it chose to carry out the risky activity.',
        },
      },
      {
        say: 'The biggest use today is products. If a product is defective and unreasonably dangerous, the seller is liable without any proof of carelessness.',
        board: {
          title: 'Products liability: strict liability',
          lines: [
            'The seller is in the business of selling this product',
            'The product was defective when it left the seller',
            'The defect made it unreasonably dangerous',
            'The defect caused the plaintiff’s injury',
            'Roots: Greenman v. Yuba Power Products, Cal. 1963',
          ],
        },
      },
      { say: 'The idea is that makers are best placed to prevent defects and spread the cost through price and insurance. A bystander can often recover too.' },
      { say: 'The plaintiff must show the defect was there when it left the seller. A heater that wore out after ten years isn’t defective by that alone.' },
      {
        say: 'There are three kinds of defect. Learn them and you can sort almost any case.',
        board: {
          title: 'Three kinds of defect',
          lines: [
            'Manufacturing: this one unit was made wrong',
            '   it departs from the maker’s own design',
            'Design: the whole line is unsafe by design',
            '   a reasonable safer design was available',
            'Warning: instructions or warnings missing or inadequate',
          ],
        },
      },
      {
        lab: {
          title: 'Three products on the demonstration table',
          at: 0,
          intro: 'Come over to the demonstration table. Three products from a recall file are set out. For each, name the kind of defect.',
          steps: [
            {
              do: 'Pick up the ladder',
              ask: 'One ladder in a batch has a weld that never fully joined. Every other ladder is fine. What kind of defect?',
              replies: ['Design defect', 'Manufacturing defect', 'Warning defect'],
              right: 1,
              why: 'One unit departs from the maker’s own design: that is a manufacturing defect. The design is sound; this ladder was made wrong.',
            },
            {
              do: 'Pick up the blender',
              ask: 'Every unit of a blender model has a blade that stays exposed when the jar is lifted. A safer lid design was cheap. What kind of defect?',
              replies: ['Manufacturing defect', 'Warning defect', 'Design defect'],
              right: 2,
              why: 'Every unit is built as designed, and the design itself is unreasonably dangerous when a reasonable safer alternative existed. That is a design defect.',
            },
            {
              do: 'Pick up the bottle of cleaner',
              ask: 'The cleaner is made well and designed fine, but gives off toxic fumes if mixed with bleach, and the label says nothing. What kind of defect?',
              replies: ['A warning defect — no warning of a hidden danger', 'A manufacturing defect', 'No defect — it works as intended'],
              right: 0,
              why: 'A product can be safe in design and manufacture and still be defective if it lacks adequate warnings or instructions about a danger the user wouldn’t know.',
            },
          ],
          record: 'In your own words: how do you tell a manufacturing defect from a design defect?',
          after: 'One bad unit is manufacturing. A whole line that’s unsafe is design. Missing instructions is warning. Those three sort most of the files.',
        },
      },
      { say: 'Who pays? Anyone in the business of selling it in the chain: maker, distributor, retailer. A casual seller, like a garage sale, is not.' },
      {
        solve: {
          title: 'Who is in the chain?',
          prompt: 'A space heater with a defective switch causes a fire. It was made by Aster Co., shipped by Bright Distribution, and sold in a store by Cedar Retail. All three are in the business. How many of them may be held strictly liable?',
          answer: 3,
          hints: [
            'Strict liability reaches every commercial seller in the chain of distribution.',
            'Maker, distributor, retailer: count the ones in the business of selling the heater.',
          ],
          solution: 'Strict liability reaches everyone in the commercial chain of sale: the maker, the distributor and the retailer. All three may be held liable. The retailer can then seek payment back from the maker.',
          after: 'It’s why stores carry liability insurance, and why makers ask retailers to share the risk in contracts.',
        },
      },
      {
        check: {
          ask: 'Sam sells his used ladder at a garage sale. A rung breaks and the buyer is hurt. Is Sam strictly liable as a product seller?',
          replies: ['Yes — anyone who sells a product', 'Yes, if the ladder was old', 'No — he isn’t in the business of selling ladders', 'No — used goods can never cause injury'],
          right: 2,
          why: 'Strict products liability applies to those in the business of selling the product. A one-time private seller isn’t. He could still be sued for something else, like fraud, if he lied.',
        },
      },
      { say: 'Defenses: the plaintiff misused it in an unforeseeable way, altered it after sale, or was partly at fault. Next time: how shared fault works.' },
      { say: 'A plaintiff can plead negligence and warranty in the same suit. Strict liability just removes the need to prove carelessness.' },
      { say: 'One limit: if only the product itself is damaged, the economic loss rule sends the claim to contract and warranty law, not tort.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does the law make a maker pay for a defective product even if the maker was careful?',
          look: ['strict', 'fault', 'prevent', 'cost'],
          model: 'Under strict liability the plaintiff needn’t prove carelessness. Makers can best prevent defects and spread the cost through price and insurance, so the law puts the loss on the seller rather than the injured buyer.',
        },
      },
    ],
    recap: [
      'Strict liability needs no proof of fault. It covers abnormally dangerous activities, wild animals and defective products.',
      'A product is defective if it was made wrong (manufacturing), is unsafe by design, or lacks needed warnings.',
      'Everyone in the business of selling it can be liable: maker, distributor, retailer. A casual seller is not.',
    ],
    words: [
      { term: 'strict liability', means: 'liability for harm without any proof that the defendant was at fault' },
      { term: 'abnormally dangerous activity', means: 'an activity, like blasting, that stays risky however careful you are' },
      { term: 'manufacturing defect', means: 'a flaw in one unit that departs from the maker’s own design' },
      { term: 'design defect', means: 'a danger built into every unit when a reasonable safer design was possible' },
      { term: 'warning defect', means: 'missing or inadequate instructions or warnings about a hidden danger' },
      { term: 'chain of distribution', means: 'the maker, the distributor and the retailer who bring a product to the buyer' },
      { term: 'economic loss rule', means: 'damage only to the product itself is handled under contract and warranty, not tort' },
    ],
    homework: {
      deed: 'Find a real product recall and sort its defect',
      how: 'Go to the Consumer Product Safety Commission’s recall list. Pick one recall. Write down: the product, the hazard, and whether it is a manufacturing, design or warning defect, with one line explaining why. 15 minutes.',
      link: 'https://www.cpsc.gov/Recalls',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'law204-4',
    title: 'Defenses, shared fault and counting damages',
    minutes: 14,
    goals: [
      'Name the main defenses to a tort claim',
      'Tell contributory, pure comparative and modified comparative fault apart',
      'Count a plaintiff’s damages and reduce them for his share of fault',
    ],
    steps: [
      {
        say: 'Last lesson of Torts. The plaintiff proved a wrong. Now the defendant answers: any defense? And then the question everyone wants: how much?',
        board: {
          title: 'LAW 204 · Lesson 4: Defenses and Damages',
          lines: [
            'Defenses: consent, self-defense, the plaintiff’s own fault',
            'Three rules for shared fault',
            'Kinds of damages',
            'Counting the check',
          ],
        },
      },
      { say: 'Consent is a defense to intentional torts. A boxer in the ring consents to punches within the rules. Go past the rules and it isn’t consent.' },
      { say: 'Self-defense allows reasonable force against an imminent attack. Deadly force is only for a threat of death or serious harm, never for property alone.' },
      {
        check: {
          ask: 'A teenager sees a stranger slowly take a bike from his open yard. He grabs a baseball bat and swings at the thief. Is self-defense a good answer?',
          replies: ['Yes — he was protecting his property', 'Probably not — force that could hurt badly is out of proportion to a bike theft', 'Yes — thieves have no rights', 'Only if it was his father’s bike'],
          right: 1,
          why: 'You may use reasonable force to defend property, but not force that could seriously hurt or kill. Proportion matters. The teen could be liable for battery.',
        },
      },
      { say: 'Assumption of risk: someone who knowingly accepts a danger, or signs a clear waiver, may be barred. Courts read waivers narrowly.' },
      { say: 'For negligence, the big defense is the plaintiff’s own fault. Say a driver speeds, but the other driver also ran a stop sign. Who bears the loss?' },
      {
        say: 'States answer in three ways. This is the single most state-specific part of torts.',
        board: {
          title: 'Shared fault: three rules',
          lines: [
            'Contributory negligence: any fault of yours bars recovery',
            '   only a few states and D.C. still use it',
            'Pure comparative: damages cut by your share of fault',
            'Modified comparative: same, but barred past a cutoff',
            '   50% or 51%, depending on the state. Check yours.',
          ],
        },
      },
      {
        say: 'Worked once by me. Total damages $120,000. The jury says the plaintiff was 30 percent at fault. Under comparative fault: $120,000 × 0.70 = $84,000.',
        board: {
          title: 'Worked: comparative fault',
          lines: [
            'Total damages:       $120,000',
            'Plaintiff’s fault:   30%',
            'She recovers 70%:  $120,000 × 0.70 = $84,000',
            'Modified, 51% bar: she still recovers (30% < 51%)',
          ],
        },
      },
      {
        solve: {
          title: 'The cyclist and the car: pure comparative',
          prompt: 'A jury finds a plaintiff’s total damages are $80,000. It finds the plaintiff 25 percent at fault and the defendant 75 percent. In a pure comparative fault state, how much can she recover?',
          answer: 60000,
          unit: 'dollars',
          accept: ['$60,000', '60000.00'],
          hints: [
            'Her damages are cut by her own share of fault: 25 percent.',
            'She recovers the defendant’s share: 75% × $80,000.',
          ],
          solution: 'Her share of fault is 25%, so she recovers the other 75% of her damages. $80,000 × 0.75 = $60,000. Equivalently, $80,000 − (0.25 × $80,000) = $60,000.',
          after: 'Under contributory negligence she would get nothing. That’s why the state you are in matters so much.',
        },
      },
      {
        check: {
          ask: 'A plaintiff is 60 percent at fault. A modified comparative state bars anyone more than 50 percent at fault. What happens to her claim?',
          replies: ['She recovers 40 percent of her damages', 'She recovers all her damages', 'She recovers nothing', 'She recovers 60 percent'],
          right: 2,
          why: 'Her share is past the cutoff, so she is barred completely. In a pure comparative state she would recover 40 percent. The same facts can turn on which state’s rule applies.',
        },
      },
      {
        say: 'Now the check itself. Compensatory damages repay real loss. Economic: medical bills, lost pay. Non-economic: pain, suffering, lost enjoyment.',
        board: {
          title: 'Kinds of damages',
          lines: [
            'Economic: bills, lost wages, repairs',
            'Non-economic: pain, suffering, loss of enjoyment',
            'Punitive: punish and deter; for malice or recklessness',
            'Some states cap some kinds. Courts limit punitive awards.',
          ],
        },
      },
      { say: 'Punitive damages are rare. They need malice or recklessness, and the Supreme Court says a huge ratio to the real damages can violate due process.' },
      { say: 'The thin-skull rule: a defendant takes the plaintiff as found. If a mild bump badly hurts someone fragile, the defendant pays for the real injury.' },
      {
        solve: {
          title: 'Add it up, then reduce it',
          prompt: 'A plaintiff proves $18,000 in medical bills, $7,000 in lost wages and $25,000 for pain and suffering. A jury finds her 20 percent at fault. In a pure comparative state, what does she recover?',
          answer: 40000,
          unit: 'dollars',
          accept: ['$40,000', '40000.00'],
          hints: [
            'First total her damages: 18,000 + 7,000 + 25,000.',
            'The total is $50,000. She recovers 80 percent of that.',
          ],
          solution: 'Total damages: $18,000 + $7,000 + $25,000 = $50,000. She was 20% at fault, so she recovers 80%: $50,000 × 0.80 = $40,000.',
          after: 'Lawyers always do it in that order: add up everything, then apply the fault percentage.',
        },
      },
      { say: 'The statute of limitations: injury suits usually must be filed within two or three years. Miss it and you lose, however strong. Check your state.' },
      { say: 'And this is why liability insurance exists. A driver’s or a shop’s insurer usually pays a judgment up to the policy’s limit, and defends the lawsuit.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how does comparative fault differ from contributory negligence, and why does it matter which state you are in?',
          look: ['reduce', 'bar', 'share', 'state'],
          model: 'Contributory negligence bars recovery if the plaintiff was at all at fault. Comparative fault only reduces it by her share of blame, and modified versions bar her past 50 or 51 percent. States differ, so the same crash can pay very different amounts.',
        },
      },
    ],
    recap: [
      'Consent and self-defense answer intentional torts. Reasonable force only; property alone never justifies serious force.',
      'Shared fault: contributory negligence bars recovery; pure comparative reduces it by her share; modified also bars past a cutoff. Check your state.',
      'Add economic and non-economic damages first, then reduce by the plaintiff’s share of fault. Punitive damages are for malice or recklessness.',
    ],
    words: [
      { term: 'consent', means: 'agreement to contact or conduct that would otherwise be a tort' },
      { term: 'contributory negligence', means: 'a rule that bars the plaintiff entirely if he was at all at fault' },
      { term: 'comparative fault', means: 'a rule that reduces damages by the plaintiff’s own share of fault' },
      { term: 'compensatory damages', means: 'money to make up for real loss: economic and non-economic' },
      { term: 'non-economic damages', means: 'damages for pain, suffering and loss of enjoyment of life' },
      { term: 'punitive damages', means: 'extra damages to punish and deter, for malice or recklessness' },
      { term: 'statute of limitations', means: 'the deadline for filing a lawsuit; miss it and the claim is barred' },
    ],
    homework: {
      deed: 'Look up your state’s fault rule and its deadline to sue',
      how: 'Search “[your state] comparative negligence” and “[your state] statute of limitations personal injury.” On a state or law-school site, find: which of the three rules your state uses, any cutoff, and how many years you have to sue. 20 minutes.',
      link: 'https://www.law.cornell.edu/wex/comparative_negligence',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'law204-5',
    title: 'Working a negligence problem from start to finish',
    minutes: 14,
    goals: [
      'Work a negligence problem in order: facts, four boxes, conclusion',
      'Decide whether a store had notice, and whether a safety law shows breach',
      'Check a four-box memo for the usual mistakes',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. Unit 1 gave you the pieces. Now we practice on messier facts, until working a negligence problem feels routine.',
        board: {
          title: 'LAW 204 · Practice: One Case, Start to Finish',
          lines: [
            'A hardware store, a pallet and a broken ankle',
            'The method: facts first, then four boxes in order',
            'Notice, safety statutes and res ipsa loquitur',
            'How to check your own memo',
          ],
        },
      },
      {
        say: 'Most students lose points in one place: they jump to the answer. Slow down. List the facts, take the four boxes one at a time, then conclude.',
        board: {
          title: 'The method',
          lines: [
            '1. Facts: who, what, when, where, in order',
            '2. Duty, breach, causation, damages: one box at a time',
            '3. For each box, what will the other side say?',
            '4. Conclude: which box is the fight',
          ],
        },
      },
      {
        say: 'Our case. At nine, a hardware store clerk leaves a pallet of soil half in aisle 7. At 11:40, Mr. Ortiz, carrying a lamp, trips and breaks an ankle.',
        board: {
          title: 'The facts: aisle 7',
          lines: [
            '9:00  clerk leaves a pallet half in the aisle',
            '9:00–11:40  staff walk past it several times',
            '11:40  Ortiz, carrying a lamp, trips; broken ankle',
            'Store rule: clear pallets within 30 minutes',
          ],
        },
      },
      { say: 'Box one, duty. Ortiz is a customer, so the store owes him reasonable care to keep aisles safe. Many states use one rule for all lawful visitors.' },
      { say: 'Older law sorted visitors: invitees, licensees, trespassers. A customer was an invitee, owed the most care. Check which rule your state follows.' },
      { say: 'Box two, breach. Who made the hazard? The store’s own clerk did. When staff create a hazard, the plaintiff need not prove the store knew about it.' },
      {
        say: 'It is different when someone else makes the hazard, like a customer who spills juice. Then the plaintiff must show the store had notice.',
        board: {
          title: 'Notice: when it matters',
          lines: [
            'Staff created the hazard: no notice needed',
            'Someone else did: show notice of it',
            '   Actual notice: staff knew about it',
            '   Constructive notice: there long enough that a',
            '   careful store would have found it',
          ],
        },
      },
      {
        check: {
          ask: 'A customer drops a pickle jar in aisle 3. A manager walks by two minutes later, before anyone could have seen it. Does the store likely have notice?',
          replies: ['Yes — the store owns the floor', 'Probably not — too little time for actual or constructive notice', 'Yes — the manager is an employee', 'Yes — jars are always a hazard'],
          right: 1,
          why: 'With a hazard someone else created, the plaintiff must show the store knew or should have known in time to fix it. Two minutes is rarely long enough. How long it sat is the key fact.',
        },
      },
      { say: 'Beware hindsight. An accident alone does not prove carelessness. Ask what a reasonable store knew and could do before the fall, not after.' },
      { say: 'Here the pallet sat nearly three hours and staff walked past it. That is strong evidence of breach, and it did not take hindsight to see it.' },
      { say: 'The store’s own thirty-minute rule is not the law. But a jury may see it as evidence of what the store itself called careful, and the store broke it.' },
      {
        check: {
          ask: 'The store broke its own thirty-minute pallet rule. Is that automatically a breach of the legal standard?',
          replies: ['Yes — rules are the law', 'No — it is evidence a jury may weigh, not the legal standard itself', 'No — internal rules are never shown in court', 'Yes, but only if someone is hurt'],
          right: 1,
          why: 'The legal standard is the reasonable person. A company’s own rule is often admitted as evidence of what care was practical, but it neither sets nor replaces that standard.',
        },
      },
      {
        say: 'Another way to show breach: a safety statute. Courts ask two questions. The result is called negligence per se.',
        board: {
          title: 'Negligence per se: two tests',
          lines: [
            'The defendant broke a safety law or code',
            '1. Was the law meant to prevent this kind of harm?',
            '2. Was the plaintiff in the group it was meant to protect?',
            'Yes to both: breach is likely shown',
          ],
        },
      },
      {
        check: {
          ask: 'A café blocks a fire exit with boxes, against the fire code. On a calm night a diner trips on a box, breaking a wrist. Is negligence per se likely?',
          replies: ['Yes — any code violation is per se', 'Probably not — the code guards against fire deaths, not trips', 'Yes — he was a customer', 'No — codes are not evidence of anything'],
          right: 1,
          why: 'The code aims to let people escape fires. A trip on a calm evening is not the harm it was meant to prevent. The diner may still argue ordinary negligence under the reasonable-person test.',
        },
      },
      {
        say: 'One more shortcut, res ipsa loquitur: “the thing speaks for itself.” Use it only when all three of its parts are there.',
        board: {
          title: 'Res ipsa loquitur: three parts',
          lines: [
            '1. Normally doesn’t happen without carelessness',
            '2. The defendant controlled the cause',
            '3. The plaintiff did not help cause it',
            'It lets a jury infer breach; it doesn’t force it',
          ],
        },
      },
      {
        solve: {
          title: 'Was clearing the pallets worth the cost?',
          prompt: 'Clearing pallets promptly costs the store $60 a day in staff time (B). Without it, the daily chance that a customer trips and is hurt is 0.0025, and an average injury costs $40,000 (L). By how many dollars does P × L exceed B?',
          answer: 40,
          unit: 'dollars',
          accept: ['$40', '40.00'],
          hints: [
            'P × L = 0.0025 × $40,000.',
            'P × L is $100. Subtract the $60 burden.',
          ],
          solution: 'P × L = 0.0025 × $40,000 = $100. B = $60. P × L exceeds B by $40, so a reasonable store would pay the $60, and not doing so points to breach.',
          after: 'The numbers are rough, but the habit is the point: compare the cheap fix with the expected harm.',
        },
      },
      { say: 'Boxes three and four. Cause: but for the pallet he would not have fallen, and a trip is foreseeable. Damages: the fracture and its costs.' },
      { say: 'Last, check yourself before you hand in. All four boxes, in order? Each tied to a fact? No leap from hurt to liable? The other side’s best point?' },
      {
        code: {
          title: 'The aisle 7 memo, in four boxes',
          kind: 'write',
          prompt: 'Write a short memo for the case of Mr. Ortiz and the pallet. Cover duty, breach, causation and damages, each tied to a fact from the case.',
          starter: 'The store is responsible because he got hurt.',
          tests: [
            { name: 'Covers duty', uses: 'duty', flags: 'i' },
            { name: 'Covers breach', uses: 'breach', flags: 'i' },
            { name: 'Covers causation', uses: 'caus', flags: 'i' },
            { name: 'Covers damages or the injury', uses: 'damage|injur|ankle|bills', flags: 'i' },
            { name: 'Uses a fact: the pallet or the clerk', uses: 'pallet|clerk', flags: 'i' },
            { name: '70 to 200 words', words: [70, 200] },
          ],
          hints: [
            'Give each box its own sentence or two: duty, breach, causation, damages.',
            'Tie breach to the facts: the clerk made the hazard, and it sat almost three hours.',
          ],
          solution: 'Duty: as a customer, Ortiz was owed reasonable care to keep the aisle safe. Breach: the store’s own clerk left the pallet in the aisle, it sat almost three hours while staff walked by, and the store broke its own thirty-minute rule. Causation: but for the pallet he would not have tripped, and a fall over a blocked aisle is foreseeable. Damages: a broken ankle and its medical costs. The store’s best argument is that Ortiz should have watched where he walked.',
          review: 'A good memo names each box in order, ties breach to the facts (staff created the hazard, the time, the store’s rule), notes a foreseeable result, names the injury, and states the store’s best argument.',
          after: 'That is a complete negligence analysis. Every one you write will have the same four rooms.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how does the notice rule change if a customer, not an employee, left the pallet in the aisle?',
          example: 'Then Ortiz would have to show the store knew, or should have known, in time to move it. How long it sat would be the key fact.',
        },
      },
    ],
    recap: [
      'Work in order: facts, then duty, breach, causation and damages, then the other side’s best argument.',
      'If staff made the hazard, notice isn’t needed. Otherwise show actual or constructive notice. A company’s own rule is evidence, not the law.',
      'Negligence per se needs the right kind of harm and the right plaintiff. Res ipsa loquitur needs all three of its parts.',
    ],
    words: [
      { term: 'invitee', means: 'a customer or other visitor invited onto land for the owner’s business; owed the highest care in many states' },
      { term: 'actual notice', means: 'the owner or staff really knew about the hazard' },
      { term: 'constructive notice', means: 'the hazard was there long enough that a careful owner would have found it' },
      { term: 'negligence per se', means: 'breach shown by breaking a safety law meant to prevent that harm' },
      { term: 'standard of care', means: 'the level of care the law expects: that of a reasonable person in the same situation' },
      { term: 'hindsight bias', means: 'judging carelessness by what is obvious after the accident, not before it' },
    ],
    homework: {
      deed: 'Read about premises liability, then rework the aisle 7 memo',
      how: '1. Read the Legal Information Institute page on premises liability. 2. Write the four-box memo for the pallet case in your own words. 3. Add one fact of your own (a sign was up, or the pallet was only there ten minutes) and write two sentences on how it changes the breach box. Keep the page. 25 minutes.',
      link: 'https://www.law.cornell.edu/wex/premises_liability',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'law204-6',
    title: 'Cause on tangled facts: chains, twists and rescuers',
    minutes: 13,
    goals: [
      'Handle two causes at once with the substantial factor test',
      'Say who answers for the next event in a chain, including medical care and rescuers',
      'Apply the thin-skull rule to a damages figure',
    ],
    steps: [
      {
        say: 'Causation is where real cases get tangled. Today: two causes at once, later events in a chain, rescuers, and fragile plaintiffs.',
        board: {
          title: 'LAW 204 · Practice: Tangled Causes',
          lines: [
            'When but-for gives a silly answer',
            'Later events in the chain: who answers for them',
            'The rescuer, and the thin-skull plaintiff',
            'A method for any chain of events',
          ],
        },
      },
      { say: 'A reminder from Unit 1. Actual cause is the but-for test. Proximate cause asks whether this kind of harm was foreseeable. Both are required.' },
      {
        say: 'Now a problem for but-for. Two careless campers each leave a fire burning. The fires merge and burn a cabin. Either fire alone would have done it.',
        board: {
          title: 'Two sufficient causes',
          lines: [
            'Fire A alone would have burned the cabin',
            'Fire B alone would have burned the cabin',
            'But for A? It burns anyway. But for B? Same.',
            'But-for blames neither. That cannot be right.',
          ],
        },
      },
      { say: 'Courts fix it with the substantial factor test. When two causes each could have done it, each is a cause if it was a substantial factor in the harm.' },
      {
        check: {
          ask: 'Two careless drivers speed through a crosswalk, each alone fast enough to kill a pedestrian. Both cars strike him at once. Is either one a cause?',
          replies: ['Neither — he would have died anyway', 'Only the first car to arrive', 'Both — each was a substantial factor', 'Only the faster car'],
          right: 2,
          why: 'Where either cause alone would have been enough, strict but-for would excuse both. The substantial factor test counts each as a cause, so each may be liable.',
        },
      },
      {
        say: 'Next, the chain. Carelessness hurts someone; later, something else happens. Does it cut the defendant off? It depends on foreseeability.',
        board: {
          title: 'Later events in the chain',
          lines: [
            'Foreseeable later event: defendant still liable',
            '   negligent medical treatment of the injury',
            '   a rescuer hurt in a rescue attempt',
            'Freak or far-fetched event: may be superseding',
          ],
        },
      },
      { say: 'Medical care first. A careless driver breaks your leg and the surgeon errs: the driver is still liable for the added harm.' },
      { say: 'The rescue doctrine: someone hurt in a reasonable rescue can sue whoever created the danger. “Danger invites rescue,” said Judge Cardozo.' },
      {
        check: {
          ask: 'Careless Dev leaves a campfire raging and a shed catches fire. Lena runs in to save a child and is burned. May Lena recover from Dev?',
          replies: ['No — she chose the risk', 'No — she should have called 911', 'Yes — a reasonable rescue is a foreseeable result of the danger Dev created', 'Only if the child was hers'],
          right: 2,
          why: 'Rescue is foreseeable when someone creates peril. A reasonable rescuer isn’t blamed for the risk taken, and may recover from whoever made the danger.',
        },
      },
      { say: 'Keep one question in your head for each card: should the defendant have seen this coming? That single question settles most chains.' },
      {
        lab: {
          title: 'Three chains on the demonstration table',
          at: 0,
          intro: 'Come over to the demonstration table. Three chains of events are on cards. For each, decide whether the careless first act is still a legal cause.',
          steps: [
            {
              do: 'Read chain one',
              ask: 'A careless driver injures a rider. On the way to the hospital, lightning strikes the ambulance. Is the driver liable for the lightning harm?',
              replies: ['Yes — the crash sent her there', 'No — the lightning is a freak superseding event', 'Yes — ambulances are always at risk'],
              right: 1,
              why: 'The lightning strike is unforeseeable, not a risk the driver’s carelessness made worse. It likely cuts the chain. The driver still answers for the crash injuries.',
            },
            {
              do: 'Read chain two',
              ask: 'A shop leaves a ladder unsecured and it falls on Ava. A nurse gives her the wrong dose and the harm grows. Does the shop answer for the added harm?',
              replies: ['Yes — treatment errors are a foreseeable result of an injury', 'No — only the nurse is liable', 'No — hospitals are never negligent'],
              right: 0,
              why: 'Negligent treatment of an injury is a foreseeable consequence, so it does not cut the chain. The nurse may share liability, but the shop is not off the hook.',
            },
            {
              do: 'Read chain three',
              ask: 'A chemist in a lab stores acid carelessly. A thief breaks in, steals it and attacks a stranger. Is the lab clearly liable to the stranger?',
              replies: ['Yes — every later harm traces to the acid', 'No — a third party’s crime often breaks the chain, unless foreseeable', 'Yes — thieves are always foreseeable'],
              right: 1,
              why: 'A criminal act of a third party is often a superseding cause. It can leave the defendant liable only when the crime was a foreseeable risk of the carelessness. This turns on facts.',
            },
          ],
          record: 'In your own words: what makes a later event cut off a defendant, and what keeps it from cutting him off?',
          after: 'Foreseeable events stay in the chain, freak events leave it. If you remember one question, ask: should the defendant have seen this coming?',
        },
      },
      {
        say: 'One more twist: the fragile plaintiff. The law says a defendant takes the plaintiff as he finds him. This is the thin-skull or eggshell rule.',
        board: {
          title: 'The thin-skull rule',
          lines: [
            'A defendant takes the plaintiff as he finds him',
            'The kind of harm must be foreseeable',
            'The extent of the harm need not be',
            'A mild bump + brittle bones = full real injury',
          ],
        },
      },
      {
        solve: {
          title: 'The thin-skull number',
          prompt: 'A careless driver bumps a cyclist at low speed. A typical rider would have had about $5,000 in harm. This cyclist has a rare bone condition and suffers $60,000 in harm. Assuming no other defense, how much harm is the driver liable for?',
          answer: 60000,
          unit: 'dollars',
          accept: ['$60,000', '60000.00'],
          hints: [
            'Does the rule ask what a typical person would have suffered?',
            'No: the defendant takes the plaintiff as found, so the real harm counts.',
          ],
          solution: 'Under the thin-skull rule, the extent of the harm need not be foreseeable. The kind of harm (a bone injury from being hit) was. So the driver answers for the real injury: $60,000, not $5,000.',
          after: 'The rule does not make the defendant liable for harm of a wholly different kind, only for more of the kind he caused.',
        },
      },
      { say: 'Practice this on news stories. Real accidents are chains, and testing each link is a habit that serves you in any claims or safety job.' },
      { say: 'A common mistake is to stop at but-for. Always go on and ask the second question: was this kind of harm a foreseeable result of the carelessness?' },
      {
        say: 'Here is the method for any chain. Write each event on its own line, then test the links one by one.',
        board: {
          title: 'Testing a chain',
          lines: [
            'List events in order, one per line',
            'For each: but for the earlier act, would it happen?',
            'Then: was it a foreseeable kind of result?',
            'A freak or deliberate event may break the chain',
          ],
        },
      },
      {
        check: {
          ask: 'A careless crash blocks a road. Hours later a drunk driver hits the pile-up. What best describes the first motorist’s liability for that second crash?',
          replies: ['Always liable, since the road was blocked', 'Never liable, ever', 'Liable only if the second crash was a foreseeable kind of harm from the first', 'Liable only if he was injured too'],
          right: 2,
          why: 'Whether a later accident cuts the chain depends on foreseeability: collisions with a blocked road may be foreseeable, depending on the facts. The test is not automatic either way.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: when does a later event in a chain of harm cut the first wrongdoer off, and when does it not?',
          look: ['foreseeable', 'superseding', 'chain', 'freak'],
          model: 'A later event keeps the first wrongdoer liable if it was foreseeable, like negligent medical care or a rescue. A freak or far-fetched event, or sometimes a deliberate crime, can be a superseding cause that cuts the chain.',
        },
      },
    ],
    recap: [
      'When two causes could each do the harm alone, the substantial factor test makes each a cause.',
      'Foreseeable later events, like medical errors and rescues, stay in the chain. Freak events can be superseding causes.',
      'Under the thin-skull rule the defendant takes the plaintiff as found and pays for the real extent of the harm.',
    ],
    words: [
      { term: 'substantial factor', means: 'a test for cause when two causes each could have done the harm alone' },
      { term: 'superseding cause', means: 'an unforeseeable event that breaks the chain between carelessness and harm' },
      { term: 'rescue doctrine', means: 'a rescuer hurt in a reasonable rescue may recover from whoever created the danger' },
      { term: 'thin-skull rule', means: 'the defendant takes the plaintiff as found, and pays for the real extent of the harm' },
      { term: 'foreseeable', means: 'something a reasonable person could see coming as a likely result' },
    ],
    homework: {
      deed: 'Draw one real news accident as a chain and test each link',
      how: '1. Find a news story about an accident with several things going wrong. 2. On paper, list the events in order, one per line. 3. For each link, write whether it was a but-for cause and whether the result was foreseeable. 4. Mark any link you think breaks the chain and say why. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'law204-7',
    title: 'Intentional torts and false words on harder facts',
    minutes: 14,
    goals: [
      'Spot when consent, or a privilege, defeats an intentional tort claim',
      'Sort statements into fact, opinion and privileged speech',
      'Write a calm, safe reply to a false review',
    ],
    steps: [
      {
        say: 'Back to the intentional torts, on harder facts. The rules still hold. Now we add the limits: consent that stops, and speech the law protects.',
        board: {
          title: 'LAW 204 · Practice: Intentional Torts',
          lines: [
            'When consent runs out, or was never real',
            'The shopkeeper’s privilege',
            'Fact, opinion, and speech the law protects',
            'A false review: what an owner can do',
          ],
        },
      },
      { say: 'Consent has edges. A patient who agrees to one operation hasn’t agreed to a different one. Go beyond what was agreed and the contact is a battery.' },
      { say: 'Consent also fails when it was gotten by fraud or about something important, or when it was never real, like consent from a child too young to judge.' },
      {
        check: {
          ask: 'Ina agrees to a haircut. The stylist, without asking, also cuts off a long braid Ina was growing for donation. Is there likely a battery?',
          replies: ['No — she agreed to a haircut', 'Yes — the braid went beyond what she consented to', 'No — hair grows back', 'Only if she was injured'],
          right: 1,
          why: 'Consent covers what was agreed. Cutting the braid went beyond it, and the contact was intentional. Hair growing back goes to damages, not to whether there was a tort.',
        },
      },
      {
        say: 'Now privileges. Some intentional acts are allowed. A shopkeeper may briefly detain someone he reasonably suspects of theft, if he does it reasonably.',
        board: {
          title: 'Shopkeeper’s privilege (most states)',
          lines: [
            'Reasonable grounds to suspect shoplifting',
            'Detain only for a reasonable time',
            'Use only reasonable means; no force beyond need',
            'Miss one and it may be false imprisonment',
            'Many states have a statute: check yours',
          ],
        },
      },
      { say: 'A clerk who locks a customer in a back room for two hours over a $4 item has lost the privilege. The grounds may be fine. The time and means are not.' },
      { say: 'The lesson: a privilege has conditions, and each condition is a place to lose it. When you analyze, check every condition, not just the first.' },
      {
        say: 'Now words. Practice sorting. Three categories: a statement of fact, an opinion, and speech that is privileged even if it turns out false.',
        board: {
          title: 'Sorting a statement',
          lines: [
            'Fact: can be proved true or false',
            'Opinion: judgment with no provable core',
            '   but “in my opinion, he’s a thief” implies a fact',
            'Privileged: protected in certain settings',
          ],
        },
      },
      { say: 'Calling it opinion doesn’t make it one. “In my opinion, the owner steals deposits” still implies a fact you could check. Ask what is provable.' },
      { say: 'Some speech has a qualified privilege. A former boss who answers a reference request honestly, in good faith, is protected even if he is wrong.' },
      {
        check: {
          ask: 'A manager honestly tells a new employer a former employee was fired for missing a deadline. It proves a mix-up. Is the statement likely protected?',
          replies: ['No — any false statement is defamation', 'Yes — a good-faith reference may have qualified privilege', 'No — references are always banned', 'Yes — but only in writing'],
          right: 1,
          why: 'Many states give a qualified privilege to honest, good-faith references. It can be lost by malice or recklessness. Check your state’s rule on employer references.',
        },
      },
      {
        lab: {
          title: 'Three statements at the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has set out three printed statements. For each, decide how a lawyer would sort it.',
          steps: [
            {
              do: 'Read statement one',
              ask: '“That cleaner’s work was sloppy and I won’t hire her again.” Fact or opinion?',
              replies: ['A provable fact', 'Opinion — a judgment about quality', 'A privileged reference'],
              right: 1,
              why: '“Sloppy” is a judgment, and the speaker is stating his own experience and choice. It is the kind of review the law protects as opinion.',
            },
            {
              do: 'Read statement two',
              ask: '“The contractor took my $2,000 and never did the work.” True. Can it be defamation?',
              replies: ['Yes — it hurt his business', 'No — truth is a complete defense', 'Yes — it is a statement of fact'],
              right: 1,
              why: 'It is a statement of fact, but if it is true, there is no defamation. Truth is a complete defense, however damaging.',
            },
            {
              do: 'Read statement three',
              ask: '“Everyone knows the baker has been in jail.” It is false. What matters most?',
              replies: ['That “everyone knows” sounds like opinion', 'It accuses him of a crime, a provable false fact, and may harm his reputation', 'That it was said casually'],
              right: 1,
              why: 'A false claim that someone committed a crime is a fact claim, and traditionally one of the kinds of statements courts treat as obviously harmful. “Everyone knows” is no cover.',
            },
          ],
          record: 'In your own words: why is “in my opinion” no shield?',
          after: 'Fact or opinion, true or false, privileged or not. Three quick questions that sort nearly any statement.',
        },
      },
      { say: 'Now the practical side. You own a shop, and a review says you stole a deposit. It is false. What can you really do, short of suing?' },
      {
        say: 'Calm steps first. Most owners should take them whatever they decide later. A lawsuit is slow, costly and can spread the review more widely.',
        board: {
          title: 'A false review: first steps',
          lines: [
            'Save it: screenshot with the date and the web address',
            'Check your records: does the claim match anything?',
            'Reply once, calmly, with facts; no insults',
            'Flag it to the site if it breaks the site’s rules',
            'Talk to a lawyer before threatening a suit',
          ],
        },
      },
      { say: 'A reply that attacks the reviewer is risky; you can be accused of defaming back. Keep it short, factual and polite, for everyone who reads it.' },
      {
        code: {
          title: 'Reply to the false review',
          kind: 'write',
          prompt: 'A review says: “The owner stole my $50 deposit and lied about it.” You checked, and you returned it by card on March 3. Write a calm public reply of two to four sentences.',
          starter: 'This reviewer is a liar and a thief and I will sue.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '25 to 80 words', words: [25, 80] },
            { name: 'States the fact from the records', uses: 'refund|return|record|card', flags: 'i' },
            { name: 'Offers to talk it through', uses: 'contact|reach|email|call|discuss|talk|happy to|glad to', flags: 'i' },
            { name: 'No name-calling or threats', lacks: '\\b(liar|thief|idiot|sue|lawyer|stupid|scam)\\b', flags: 'i' },
          ],
          hints: [
            'State the one fact you can prove: the deposit was returned by card on March 3.',
            'Offer to sort it out in person or by email, and leave out any insult or threat.',
          ],
          solution: 'We’re sorry about the confusion. Our records show your $50 deposit was returned to your card on March 3. We’d be glad to look into it with you, so please contact us at the shop and we’ll go over it together.',
          review: 'A good reply is calm and short, states the provable fact from the records (the deposit was returned), invites the reviewer to talk, and contains no insult or threat, remembering that other readers see it.',
          after: 'That reply helps your reputation, creates no new problem, and keeps every option open.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are two ways a statement that harms someone’s reputation can still be legal?',
          look: ['true', 'opinion', 'privilege', 'defense'],
          model: 'It can be legal if it is true, since truth is a complete defense. It can also be legal if it is opinion, with no provable core, or if it is privileged, like an honest good-faith reference.',
        },
      },
    ],
    recap: [
      'Consent covers only what was agreed, and fails if gotten by fraud. A shopkeeper may detain a suspect only reasonably and briefly.',
      'Sort a statement: provable fact, opinion, or privileged. Saying “in my opinion” does not turn a fact claim into opinion.',
      'Answer a false review by saving it, checking records, replying once with facts and no insults, and seeing a lawyer before threatening a suit.',
    ],
    words: [
      { term: 'privilege', means: 'a legal permission that makes an otherwise wrongful act or statement lawful in certain settings' },
      { term: 'shopkeeper’s privilege', means: 'the right to detain a suspected shoplifter reasonably, briefly and with reasonable means' },
      { term: 'qualified privilege', means: 'protection for honest, good-faith statements in some settings, lost by malice' },
      { term: 'statement of fact', means: 'a claim that can be proved true or false' },
      { term: 'truth defense', means: 'a true statement is not defamation, however damaging' },
    ],
    homework: {
      deed: 'Sort ten real statements, then draft one calm reply to a bad review',
      how: '1. Find ten statements from reviews or news. For each, mark fact, opinion or possibly privileged, with one reason. 2. Pick one harsh review of any business and write a calm, factual reply of two to four sentences. Do not post it. 3. Keep both pages. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'law204-8',
    title: 'Damages and shared fault: checking the math',
    minutes: 14,
    goals: [
      'Total a plaintiff’s damages and apply shared fault in the right order',
      'Compare the results under pure and modified comparative fault',
      'Estimate a case’s settlement value and catch common arithmetic mistakes',
    ],
    steps: [
      {
        say: 'Torts ends in a number, so this lesson is about getting it right. A lawyer who botches the math has botched the case, however good the argument.',
        board: {
          title: 'LAW 204 · Practice: Getting the Number Right',
          lines: [
            'Add first, then reduce: the order matters',
            'Pure versus modified comparative fault',
            'What goes into the total, and what does not',
            'A rough settlement estimate',
          ],
        },
      },
      {
        say: 'One order, always: total every damage, then apply the plaintiff’s share of fault. Reducing line by line gives the same answer but invites slips.',
        board: {
          title: 'The order of the math',
          lines: [
            '1. Total economic damages: bills, wages, repairs',
            '2. Add non-economic: pain, suffering',
            '3. Check the fault rule: barred, or reduced?',
            '4. Reduce by the plaintiff’s percent of fault',
          ],
        },
      },
      { say: 'Watch step three. In a modified comparative state, her fault is compared with a cutoff first. Past it, the answer is zero, not a smaller number.' },
      {
        solve: {
          title: 'Total, then reduce',
          prompt: 'A plaintiff proves $12,000 in medical bills, $3,500 in lost pay and $20,000 for pain and suffering. She was 10 percent at fault. In a pure comparative state, what does she recover?',
          answer: 31950,
          unit: 'dollars',
          accept: ['$31,950', '31950.00'],
          hints: [
            'Total first: 12,000 + 3,500 + 20,000.',
            'The total is $35,500. She recovers 90 percent of it.',
          ],
          solution: 'Total: $12,000 + $3,500 + $20,000 = $35,500. At 10% fault she recovers 90%: $35,500 × 0.90 = $31,950.',
          after: 'Add everything first, then reduce. Always in that order.',
        },
      },
      {
        check: {
          ask: 'A plaintiff has $100,000 in damages and is 51 percent at fault. A state bars anyone 51 percent or more at fault. What does she recover?',
          replies: ['$49,000', '$51,000', '$100,000', '$0'],
          right: 3,
          why: 'At 51 percent she meets the bar, so she recovers nothing. In a pure comparative state she would recover $49,000. Always read the exact cutoff: some states bar only above 50 percent.',
        },
      },
      {
        say: 'Now the same facts under three rules. This is the comparison to run when you are asked, “What if this happened in another state?”',
        board: {
          title: 'One crash, three rules: damages $80,000, plaintiff 60% at fault',
          lines: [
            'Contributory negligence: $0 (any fault bars)',
            'Pure comparative: 40% × $80,000 = $32,000',
            'Modified, 50% bar: $0 (60% is past the bar)',
            'Same crash, three answers. Name the state first.',
          ],
        },
      },
      { say: 'What goes in the total? Economic damages are proved with bills, pay stubs and receipts. Non-economic damages, like pain, are set by the jury or judge.' },
      { say: 'Adjusters often price pain and suffering as a multiple of medical bills. That is a negotiating habit, not a legal rule, and it can mislead.' },
      { say: 'Future losses count too, like years of lost earnings. Experts often reduce them to present value, because money paid today can earn interest.' },
      { say: 'The collateral source rule: in many states, the defendant gets no credit because the plaintiff’s insurance paid her bills. Some states change this.' },
      {
        check: {
          ask: 'A health insurer paid $9,000 of a plaintiff’s $15,000 hospital bill. Under the traditional collateral source rule, what can the jury consider?',
          replies: ['Only the $9,000 paid', 'The $15,000 bill without crediting the insurance', 'Nothing about the bill', 'Only the $6,000 unpaid'],
          right: 1,
          why: 'The traditional rule bars crediting the defendant with the plaintiff’s insurance. Many states have modified it, and some limit evidence to amounts actually paid, so check the state.',
        },
      },
      {
        say: 'Now a rough estimate lawyers and adjusters make constantly: what is a case worth on settlement day? It is a weighted guess, not a promise.',
        board: {
          title: 'A rough settlement value',
          lines: [
            'Value if she wins, after fault reduction',
            '× the chance she wins (your honest estimate)',
            '− the cost of going to trial, on each side',
            'Both sides do this math. Settlements land between.',
          ],
        },
      },
      {
        solve: {
          title: 'What is the case worth?',
          prompt: 'If the plaintiff wins at trial she will recover $60,000 after fault is applied. Her lawyer thinks she has a 70 percent chance of winning. Ignoring costs, what is the expected value of the case?',
          answer: 42000,
          unit: 'dollars',
          accept: ['$42,000', '42000.00'],
          hints: [
            'Multiply the win amount by the chance of winning.',
            '$60,000 × 0.70.',
          ],
          solution: 'Expected value = $60,000 × 0.70 = $42,000. Trial costs and time would lower what a sensible plaintiff accepts, and the defendant’s estimate may differ.',
          after: 'That one number is why most cases settle. Each side thinks it through.',
        },
      },
      { say: 'The weighting cuts both ways. A defendant who thinks the plaintiff has a 40 percent chance values the same case far lower. Both numbers are guesses.' },
      { say: 'Common mistakes: reducing only some lines, forgetting a category, using the wrong party’s percent, and mixing up which state’s rule applies.' },
      {
        say: 'Another check: reasonableness. If your answer is bigger than the total damages, stop. Something is wrong. Then rework it a second way.',
        board: {
          title: 'Check the answer',
          lines: [
            'Never more than the total damages',
            'Check that you used the plaintiff’s percent',
            'Did you name the state’s rule first?',
            'Can you rework it a second way and match?',
          ],
        },
      },
      {
        solve: {
          title: 'Catch the number',
          prompt: 'Total damages are $90,000. A plaintiff is 20 percent at fault, and the defendant is 80 percent at fault. A classmate says the plaintiff recovers $18,000. In a pure comparative state, what should she actually recover?',
          answer: 72000,
          unit: 'dollars',
          accept: ['$72,000', '72000.00'],
          hints: [
            'The classmate used the plaintiff’s percent, 20%, instead of the defendant’s.',
            '80% × $90,000.',
          ],
          solution: 'She recovers the defendant’s share, 80% of $90,000 = $72,000. The classmate’s $18,000 is her own 20% share, the amount that comes off.',
          after: 'The plaintiff’s percent is what comes off, not what she gets.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: list the four steps of the damages math in order, and say what you would check before trusting the answer.',
          example: 'Total economic damages, add non-economic, check the state’s fault rule, then reduce by her percent. Check that the answer is not above the total.',
        },
      },
    ],
    recap: [
      'Total all damages first, check the state’s fault rule, then reduce by the plaintiff’s percent of fault.',
      'The same crash can pay in full, in part or nothing under contributory, pure and modified comparative fault. Name the state first.',
      'A case’s rough value is the win amount times its chance of winning, less costs. Check your answer is never above the total.',
    ],
    words: [
      { term: 'economic damages', means: 'provable money losses such as medical bills, lost pay and repairs' },
      { term: 'present value', means: 'what a future payment is worth in today’s money' },
      { term: 'collateral source rule', means: 'the traditional rule that the defendant gets no credit for the plaintiff’s insurance payments' },
      { term: 'expected value', means: 'an amount multiplied by its chance, the weighted guess behind settlements' },
      { term: 'settlement', means: 'an agreed payment that ends a claim without a trial' },
    ],
    homework: {
      deed: 'Make a damages worksheet in a spreadsheet and test it three ways',
      how: '1. Open Google Sheets or Excel. Make rows for medical bills, lost pay, repairs and pain and suffering, with made-up numbers. 2. Add a total, a plaintiff-fault percent cell, and formulas for pure comparative and for a 51 percent bar. 3. Try fault of 0, 30, 50 and 60 percent, and screenshot the results. 25 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'law204-9',
    title: 'Intake: taking a call and building the timeline',
    minutes: 14,
    goals: [
      'Gather an injured person’s facts neutrally on an intake sheet',
      'Build a dated timeline and flag deadlines for the attorney',
      'Say what a legal assistant must not do, and hand the file off in an email',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3: the work as people are paid to do it. First case. A call comes into a small injury law office, and you are the legal assistant.',
        board: {
          title: 'LAW 204 · On the Job: Intake',
          lines: [
            'The caller is Priya; she fell on a cracked sidewalk',
            'Your tools: an intake sheet and a timeline',
            'Your limits: no legal advice, full confidentiality',
            'Your result: a handoff email to the attorney',
          ],
        },
      },
      {
        say: 'Priya fell last week outside a coffee shop and hurt her wrist. She is on the phone. Your job is intake: gather the facts for the attorney.',
        board: {
          title: 'The call',
          lines: [
            'Priya, 29, fell on a cracked sidewalk, last Tuesday',
            'Outside a coffee shop on Mill Street, about 8 a.m.',
            'Wrist hurts; an urgent care clinic wrapped it',
            'She took photos, and a barista saw the fall',
          ],
        },
      },
      { say: 'Intake means gathering facts quickly and neutrally. You are not judging the case. The attorney decides whether the firm takes it, and what to do.' },
      { say: 'First, run a conflict check. Does the firm already represent the coffee shop, the owner or the city? A lawyer can’t act against a client.' },
      {
        say: 'Then use the firm’s intake sheet, so no one forgets a question. A good sheet is plain, and every firm has one.',
        board: {
          title: 'The intake sheet',
          lines: [
            'Who: name, phone, email, best time to call',
            'When and where: date, time, exact spot',
            'What happened: her own words, in order',
            'Injuries and treatment: who, when, what so far',
            'Witnesses, photos, who owns the property',
          ],
        },
      },
      {
        check: {
          ask: 'Priya asks, “Do I have a case? Should I sue the coffee shop?” What should the legal assistant say?',
          replies: ['“Yes, it sounds strong.”', '“The attorney will review this and call you. I can’t give legal advice.”', '“No, falls rarely win.”', '“Sue the city instead.”'],
          right: 1,
          why: 'Only a lawyer may give legal advice. A legal assistant who predicts or advises risks unauthorized practice of law. Gather facts, promise nothing, and say the attorney will review.',
        },
      },
      { say: 'Legal advice without a license is unauthorized practice of law. You can take facts, explain how the office works and schedule. Not her rights.' },
      { say: 'Confidentiality too. Everything Priya says stays inside the firm, even if she never hires it. Keep notes where only the team can see them.' },
      { say: 'Next, evidence. Many firms send a standard note, approved by the attorney: keep photos, receipts, clothing and medical papers, and delete nothing.' },
      {
        say: 'Now the timeline. A spreadsheet works fine. One row per event, in date order, with where each fact came from.',
        board: {
          title: 'The timeline (a spreadsheet)',
          lines: [
            'Columns: date, time, event, source, notes',
            'Tue 8:00  fell on Mill Street · Priya',
            'Tue 9:30  urgent care, wrist wrapped · Priya, clinic',
            'Fri  photos taken · her phone',
            'Source is how you know; mark what is only her word',
          ],
        },
      },
      { say: 'Who owns the sidewalk matters. If a city or county owns it, there is often a notice-of-claim deadline, in many places measured in months, not years.' },
      {
        check: {
          ask: 'Priya’s fall happened on a public sidewalk owned by the city. What should you do about deadlines?',
          replies: ['Wait for her to ask', 'Flag the possible short notice deadline for the attorney right away', 'Tell her she has two years', 'Ignore it until a lawsuit is filed'],
          right: 1,
          why: 'Claims against governments often need written notice within a short window, sometimes months. You don’t compute or advise on it. You flag it so the attorney can confirm the exact rule.',
        },
      },
      { say: 'Also note the statute of limitations, counted from the fall. You don’t tell her the deadline; you calendar it for the attorney to confirm.' },
      {
        lab: {
          title: 'Taking Priya’s call, at the signing table',
          at: 1,
          intro: 'Come over to the signing table. I’ll play Priya on the phone. You record what she says, one question at a time.',
          steps: [
            {
              do: 'Write down her account',
              ask: 'Priya: “The shop never fixes anything. It’s all their fault.” What goes on the sheet?',
              replies: ['“The shop is at fault.”', '“Priya says the shop never fixes anything,” in quotes, as her statement', 'A note that the case looks strong'],
              right: 1,
              why: 'Record what she said, attributed to her, not a conclusion. Your sheet should hold facts and quotes. Fault is for the attorney, and perhaps a court, to decide.',
            },
            {
              do: 'Ask about the wrist',
              ask: 'She says, “It hurts a lot.” What else do you ask for the sheet?',
              replies: ['Nothing; pain can’t be recorded', 'Where it hurts, when she was seen, and which clinic or doctor', 'Her guess at how much money she should get'],
              right: 1,
              why: 'Get the what, when and who: the injury’s location, the dates of treatment and the providers. Those are the records the attorney will need. Leave out guesses about money.',
            },
            {
              do: 'Ask who else saw it',
              ask: 'A barista saw her fall. What do you record?',
              replies: ['The barista’s name or description, where to find them, and what they saw, as Priya says', 'Nothing: witnesses are the lawyer’s job', 'That the shop will blame her'],
              right: 0,
              why: 'Witnesses fade fast. Write down who, where they can be found, and what Priya says they saw. Don’t contact the witness unless the attorney asks you to.',
            },
            {
              do: 'Save her photos',
              see: 'Three photos arrive: the cracked slab, a wide view of the sidewalk, and her wrapped wrist. You save each with the date, label it, and note who took it and when.',
            },
          ],
          record: 'In your own words: why does the intake sheet record her words and sources instead of conclusions?',
          after: 'Neutral facts with sources. If the case ever reaches a courtroom, a file like that is worth more than a page of opinions.',
        },
      },
      {
        say: 'The last step is the handoff. The attorney is busy, so a good email can be read in thirty seconds and tells exactly what to do next.',
        board: {
          title: 'The handoff email',
          lines: [
            'Subject: Priya Rao — sidewalk fall, Mill St., Tue',
            'Three lines: who, what happened, what injury',
            'Deadlines to check: city notice, statute',
            'Evidence kept; witnesses; conflict check done',
            'Open questions, and what you need from the attorney',
          ],
        },
      },
      {
        code: {
          title: 'The handoff email',
          kind: 'write',
          prompt: 'Write the handoff email to the attorney for Priya’s call. Cover who she is, what happened, her injury, the deadlines to check and the evidence on hand. Promise nothing about the case.',
          starter: 'Priya has a great case. Call her.',
          tests: [
            { name: 'Names Priya', uses: 'Priya' },
            { name: 'Mentions the sidewalk', uses: 'sidewalk', flags: 'i' },
            { name: 'Flags a deadline', uses: 'deadline|statute|notice', flags: 'i' },
            { name: 'Mentions evidence or photos', uses: 'photo|evidence|witness', flags: 'i' },
            { name: 'Makes no promise about the outcome', lacks: 'guarantee|will win|strong case|sure to|easy case', flags: 'i' },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Open with who she is and what happened: Priya, the cracked sidewalk, her wrist.',
            'Then list what the attorney must check, a possible city notice deadline and the statute, and what evidence you have.',
          ],
          solution: 'Subject: Priya Rao, sidewalk fall on Mill Street. Priya Rao called today. She says she fell last Tuesday at about 8 a.m. on a cracked sidewalk outside a coffee shop and hurt her wrist; an urgent care clinic wrapped it. Please check whether the city owns the sidewalk, since there may be a short notice-of-claim deadline, and confirm the statute of limitations. I have three photos and a barista she says saw the fall. The conflict check came back clear. She asks whether to sue, and I told her you would review and call. Is tomorrow morning good?',
          review: 'A good handoff opens with who and what, names the injury, flags a possible government notice deadline and the statute for the attorney to confirm, lists the evidence, and says nothing about whether the case is strong.',
          after: 'That email respects the attorney’s time, flags the real traps and says nothing it shouldn’t. That is the job.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what does a legal assistant do and not do when an injured caller asks, “Do I have a case?”',
          look: ['attorney', 'advice', 'facts', 'confidential'],
          model: 'The assistant gathers facts neutrally, flags deadlines and passes the file to the attorney. They don’t give legal advice or predict the outcome, because that is unauthorized practice of law. They keep what the caller says confidential.',
        },
      },
    ],
    recap: [
      'Intake gathers neutral facts on a sheet: who, when, where, her own words, injuries, witnesses and property owner. Run a conflict check first.',
      'A legal assistant gives no legal advice and keeps everything confidential. The attorney decides whether to take the case.',
      'Build a dated timeline with sources, flag any city notice deadline and the statute, and send the attorney a short handoff email.',
    ],
    words: [
      { term: 'intake', means: 'the first gathering of a client’s facts when a case comes into a law office' },
      { term: 'conflict check', means: 'a search to make sure the firm does not already represent someone on the other side' },
      { term: 'unauthorized practice of law', means: 'giving legal advice or acting as a lawyer without a license' },
      { term: 'notice of claim', means: 'a written notice, often due within months, before suing a government' },
      { term: 'statute of limitations', means: 'the deadline for filing a lawsuit' },
      { term: 'timeline', means: 'a dated list of events with the source of each fact' },
    ],
    homework: {
      deed: 'Make an intake sheet and timeline for a practice accident',
      how: '1. Pick a made-up or news accident (a fall, a bike crash). 2. In a spreadsheet or on paper, make an intake sheet with the five parts and a timeline with date, time, event, source and notes. 3. Add a row flagging any deadline an attorney should check. 4. Write the three-line summary an attorney would read first. Use no real person’s private details. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'law204-10',
    title: 'The adjuster’s desk: policy limits and a demand letter',
    minutes: 14,
    goals: [
      'Say how liability insurance responds to an injury claim',
      'Build a damages worksheet and net it for the claimant’s fault',
      'Write a settlement-authority note, and handle the claim in good faith',
    ],
    steps: [
      {
        say: 'Now the other side of the desk. You are a claims adjuster for the coffee shop’s insurance company, and Priya’s lawyer has just sent a demand letter.',
        board: {
          title: 'LAW 204 · On the Job: The Adjuster',
          lines: [
            'How liability insurance pays an injury claim',
            'Reading a demand letter and its proof',
            'A damages worksheet, netted for fault',
            'Good faith, and a note asking for authority',
          ],
        },
      },
      {
        say: 'Most businesses carry commercial general liability insurance. It pays injury claims against the business, up to a limit, and defends the suit.',
        board: {
          title: 'A liability policy',
          lines: [
            'Limit: the most it pays, e.g. $1 million per occurrence',
            'Deductible: the shop pays the first slice',
            'Duty to defend: the insurer provides the lawyer',
            'Exclusions: what it does not cover',
          ],
        },
      },
      { say: 'Your first job is neither to pay nor to deny. It is to investigate: statements, photos, the shop’s inspection logs, and who owns the sidewalk.' },
      { say: 'Next the demand letter. It states the facts, argues why the shop is liable, lists the damages with proof and names a number. It is an opening move.' },
      {
        check: {
          ask: 'The demand letter asks for $48,000. What does that number tell the adjuster?',
          replies: ['The exact value of the claim', 'The claimant’s opening position in a negotiation', 'The policy limit', 'A court’s final order'],
          right: 1,
          why: 'A demand is an opening position, usually set high. The adjuster works out the claim’s value from the proof, then negotiates. It is neither a bill nor a ruling.',
        },
      },
      { say: 'Medical bills come with records. Bills show what was charged; records show the treatment. Check that each treatment fits the injury reported.' },
      { say: 'Compare billed with paid amounts. In some states a claimant can show only what was actually paid, in others the full bill. Know your state’s rule.' },
      {
        say: 'Put it all in a damages worksheet. A spreadsheet is the tool of the trade. Every number needs a document behind it.',
        board: {
          title: 'The damages worksheet',
          lines: [
            'Item · amount · proof · note',
            'Medical: itemized bills and treatment records',
            'Lost pay: employer letter and pay stubs',
            'Pain and suffering: judgment, no receipt',
            'Then: total → fault % → net',
          ],
        },
      },
      {
        solve: {
          title: 'Priya’s worksheet',
          prompt: 'Priya’s proven medical bills are $9,800 and lost pay is $2,400. You value her pain and suffering at $14,700. The photos suggest she was 25 percent at fault, looking at her phone. In a pure comparative state, what is the net claim?',
          answer: 20175,
          unit: 'dollars',
          accept: ['$20,175', '20175.00'],
          hints: [
            'Total first: 9,800 + 2,400 + 14,700.',
            'The total is $26,900. She recovers 75 percent.',
          ],
          solution: 'Total: $9,800 + $2,400 + $14,700 = $26,900. At 25% fault, she nets 75%: $26,900 × 0.75 = $20,175.',
          after: 'The same order as Unit 2: total, then fault. The worksheet shows your reasoning to your supervisor.',
        },
      },
      { say: 'Fault questions next. Did the shop know of the crack? Does the city own the sidewalk? Was she on her phone? Each answer moves the percentages.' },
      {
        check: {
          ask: 'The adjuster finds the claim is clearly valid and far under the policy limit. May she delay for months to wear the claimant down?',
          replies: ['Yes — delay saves money', 'Yes — insurers set their own pace', 'No — insurers owe a duty of good faith and must handle claims promptly and fairly', 'Only if the claimant has a lawyer'],
          right: 2,
          why: 'Insurers owe duties of good faith and fair dealing, and many states set deadlines for acknowledging and answering claims. Stalling a clear claim can be bad faith, with real penalties.',
        },
      },
      { say: 'Many states publish rules on how fast insurers must reply. Your state’s insurance department posts them. Know them and calendar each deadline.' },
      { say: 'When you agree on a number, the claimant signs a release. It ends the claim for good, even for problems that appear later. Read it carefully.' },
      { say: 'And because Priya has a lawyer, you deal with her lawyer, not with Priya. Be honest and courteous. Never misstate the policy or the law to a claimant.' },
      {
        say: 'Last, you can’t settle past your own authority. Adjusters write a short note to a supervisor: the claim, the numbers, the risks, the amount asked.',
        board: {
          title: 'The authority note',
          lines: [
            'The claim in two lines',
            'Damages total, fault %, net figure',
            'Risks: liability, proof, how a jury may see it',
            'Your recommended range, and the authority you ask for',
          ],
        },
      },
      {
        code: {
          title: 'The note to your supervisor',
          kind: 'write',
          prompt: 'Using Priya’s worksheet ($26,900 total, 25 percent her fault, $20,175 net), write a short note asking your supervisor for settlement authority. Name your range and one risk.',
          starter: 'Priya wants too much. Let me know.',
          tests: [
            { name: 'Asks for authority', uses: 'authority', flags: 'i' },
            { name: 'Gives the net figure', uses: '20,?175', flags: 'i' },
            { name: 'Mentions fault', uses: 'fault|percent|%', flags: 'i' },
            { name: 'Names a risk', uses: 'risk|concern|sidewalk|city|jury|photos', flags: 'i' },
            { name: 'Gives a range with dollar amounts', uses: '\\$\\s?\\d', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Start with the claim and the numbers: $26,900 total, 25 percent her fault, $20,175 net.',
            'Then state a range, one risk (the city may share fault), and ask for authority up to a figure.',
          ],
          solution: 'Priya Rao’s sidewalk-fall claim has damages of $26,900: bills of $9,800, lost pay of $2,400 and $14,700 for pain. Photos suggest she was 25 percent at fault, so the net is $20,175. The main risk is that a jury could see the shop as knowing about the crack, though the city may own the sidewalk. I recommend a range of $16,000 to $20,000 and request authority up to $20,000. I will respond to her lawyer within our deadline.',
          review: 'A good note states the claim, the arithmetic, the fault issue, one real risk, a recommended range and an exact authority request, in a professional tone.',
          after: 'Short, numbers shown, a clear ask. Your supervisor can say yes in a minute.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why must an adjuster show the proof behind every number, and what does good faith require?',
          example: 'Every figure needs a document so the supervisor and any court can check it. Good faith means prompt, fair handling, not stalling a clear claim.',
        },
      },
    ],
    recap: [
      'A liability policy pays injury claims up to a limit, after any deductible, and the insurer defends the suit. The adjuster investigates first.',
      'A demand letter is an opening position. Build a worksheet with proof for each number, total it, then net it for the claimant’s fault.',
      'Insurers owe good faith: prompt, fair handling, honest dealing. Ask your supervisor for authority in a short note with the numbers shown.',
    ],
    words: [
      { term: 'liability insurance', means: 'insurance that pays claims that the insured’s carelessness hurt someone else' },
      { term: 'policy limit', means: 'the most an insurance policy will pay for a claim' },
      { term: 'deductible', means: 'the amount the insured pays before the insurer pays' },
      { term: 'demand letter', means: 'a letter stating the claim and asking for a sum of money' },
      { term: 'release', means: 'a signed paper that ends a claim for good in exchange for payment' },
      { term: 'bad faith', means: 'an insurer’s unreasonable refusal, delay or lowballing of a valid claim' },
    ],
    homework: {
      deed: 'Read a real liability policy summary and list five facts from it',
      how: '1. Find a declarations page for any insurance you or a family member hold (renters, auto, or a sample online). 2. Write down: the liability limit, the deductible, who is covered, and one exclusion. 3. Write two sentences on how a claim would be paid under it. Cover up private numbers if you share it. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'law204-11',
    title: 'Safety on the floor: inspection logs and what to fix first',
    minutes: 14,
    goals: [
      'Keep an inspection log and an incident report with facts only',
      'Explain what a waiver and workers’ compensation can and cannot do',
      'Rank fixes with the Hand formula and write a one-page recommendation',
    ],
    steps: [
      {
        say: 'Third case. You run operations at a small gym. The owner asks one question: what could get us sued, and what should we fix first?',
        board: {
          title: 'LAW 204 · On the Job: Safety Management',
          lines: [
            'Who can sue: members and visitors',
            'Tools: a walk-through log and an incident form',
            'Waivers, workers’ compensation and insurance',
            'A ranked fix list and a one-page recommendation',
          ],
        },
      },
      { say: 'Notice who can sue in tort. Members and visitors can. Your employees mostly can’t: workers’ compensation pays their injuries in nearly every state.' },
      { say: 'The split matters. Staff safety rules come from OSHA, a federal agency, and your state. Safety for customers is the tort question we are working on.' },
      {
        say: 'Your core tool is the walk-through inspection. Same route, same checklist, every week, with a record of each pass.',
        board: {
          title: 'The weekly walk-through',
          lines: [
            'Floors and mats: tears, gaps, wet spots',
            'Equipment: loose bolts, frayed cables, wear',
            'Stairs, rails, lighting, exits clear',
            'Date, time, who inspected, what was found',
          ],
        },
      },
      { say: 'The log is proof. A dated log shows the gym looked for hazards. A gap, or a hazard noted and never fixed, can look like carelessness in court.' },
      { say: 'Write facts, not guesses. “Mat seam open four inches near wall two” helps. “Mats look bad” helps no one fix it, and no one defend it.' },
      {
        check: {
          ask: 'Which inspection entry is best?',
          replies: ['“Treadmill 3 is probably dangerous.”', '“Floor seems OK.”', '“Treadmill 3: belt frays at left edge, 6 in.; tagged out of service, repair ordered.”', '“Ask Dave about the treadmill.”'],
          right: 2,
          why: 'It states what, where and how big, and what was done. It is specific, dated by the log and shows action. Guesses and vague notes can’t be fixed or defended.',
        },
      },
      { say: 'Incidents get their own form: who, when, where, what happened in their words, witnesses, photos, first aid given. Fill it out the same day.' },
      { say: 'Keep blame and opinion off it. Don’t tell the member it was their fault or yours. Facts only; the owner tells the insurer of serious incidents.' },
      {
        say: 'What about waivers? Members sign a release. It helps, but it isn’t a magic shield. Know its limits.',
        board: {
          title: 'Waivers: what to know',
          lines: [
            'Courts read them narrowly, against the gym',
            'They usually don’t cover gross negligence',
            'A parent’s waiver for a child often fails: check your state',
            'A waiver is a second layer, not a substitute for repair',
          ],
        },
      },
      { say: 'Fix hazards first. But money is short and the owner wants an order. The Hand formula from Unit 1 gives one: each fix’s cost against expected harm.' },
      {
        say: 'Here is the ranking method. It is rough, but written down it shows the owner a reasoned choice.',
        board: {
          title: 'Ranking the fixes',
          lines: [
            'B: cost of the fix',
            'P: chance someone is hurt this year',
            'L: harm if it happens',
            'Fix first where P × L is far above B',
          ],
        },
      },
      {
        solve: {
          title: 'Which fixes pass the test?',
          prompt: 'Three fixes. Rail: B $200, P 0.04, L $30,000. Mat seam: B $1,500, P 0.01, L $50,000. Warning sign: B $20, P 0.02, L $10,000. How many of the three have P × L greater than B?',
          answer: 2,
          hints: [
            'Work out P × L for each: rail, mat seam, sign.',
            'Rail: $1,200 vs $200. Mat: $500 vs $1,500. Sign: $200 vs $20.',
          ],
          solution: 'Rail: 0.04 × $30,000 = $1,200 > $200, yes. Mat seam: 0.01 × $50,000 = $500 < $1,500, no. Sign: 0.02 × $10,000 = $200 > $20, yes. Two of the three pass.',
          after: 'The full mat repair can wait, but never leave a known hazard bare: tape the seam down and log it. Rail and sign now.',
        },
      },
      {
        check: {
          ask: 'A member was hurt on a torn mat. The owner says, “He signed the waiver, so we’re fine.” What is the best reply?',
          replies: ['“Correct, waivers cover everything.”', '“Waivers may help, but courts read them narrowly, so we should still fix the mat.”', '“Waivers are illegal.”', '“Only the insurer needs the waiver.”'],
          right: 1,
          why: 'A waiver can limit some claims but is read narrowly and usually can’t excuse gross negligence. The mat is still a hazard, and fixing it protects people and the gym.',
        },
      },
      { say: 'Insurance rounds it out. Tell the insurer promptly about any serious incident, even if no one has sued. Late notice can put coverage at risk.' },
      {
        say: 'Your product is a one-page recommendation to the owner. Lead with the answer. The owner has a gym to run.',
        board: {
          title: 'The one-page recommendation',
          lines: [
            'Top three hazards, in order',
            'What each fix costs, and why in that order',
            'Who does it, and by when',
            'What the log and incident form will show',
          ],
        },
      },
      {
        code: {
          title: 'The memo to the owner',
          kind: 'write',
          prompt: 'Write a short memo to the gym’s owner recommending what to fix first. Use the rail ($200) and the warning sign ($20) as the first two fixes and say why. Mention keeping an inspection log.',
          starter: 'Everything is a risk. Fix it all.',
          tests: [
            { name: 'Names the rail', uses: 'rail', flags: 'i' },
            { name: 'Names the sign', uses: 'sign', flags: 'i' },
            { name: 'Gives costs', uses: '\\$\\s?\\d', flags: 'i' },
            { name: 'Mentions the log or inspection', uses: 'log|inspect', flags: 'i' },
            { name: 'Says who and when', uses: 'by |this week|friday|monday|next week|before', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Lead with the order: rail first, then the sign, and the cost of each.',
            'Say why: the chance and cost of an injury is much more than the cost of the fix. Add who and by when.',
          ],
          solution: 'I recommend two fixes first. One: tighten the loose stair rail for about $200. A fall there could cost around $30,000 in harm, so the fix is cheap against the risk. Two: put up the missing warning sign for about $20. I will do both by Friday. I will also keep a weekly inspection log, signed and dated, so we can show we look for hazards. The mat seam costs more to repair than its risk justifies right now, so I will tape the seam flat today and log it each week until it is repaired.',
          review: 'A good memo leads with the answer, ranks the fixes with costs and a reason, says who does each by when, mentions the log, and fits one page.',
          after: 'The owner can read that in a minute, sign off and move on. That is what good safety work looks like.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why is a signed, dated inspection log valuable, and what makes a log entry good?',
          example: 'It shows the gym looked for hazards and acted on them. A good entry is specific, says what and where, and what was done about it.',
        },
      },
    ],
    recap: [
      'Customers sue in tort; employees mostly get workers’ compensation. Keep a dated, specific inspection log and a same-day, facts-only incident form.',
      'A waiver is a second layer, read narrowly and weak against gross negligence. It never replaces repairs. Tell the insurer of serious incidents.',
      'Rank fixes with the Hand formula and write a one-page recommendation: top three, cost, order, who and by when.',
    ],
    words: [
      { term: 'workers’ compensation', means: 'insurance that pays employees’ job injuries, in place of a lawsuit against the employer' },
      { term: 'OSHA', means: 'the federal agency that sets and enforces workplace safety rules for employees' },
      { term: 'inspection log', means: 'a dated record of safety checks and what was found and fixed' },
      { term: 'incident report', means: 'a same-day written record of an accident, in facts, not blame' },
      { term: 'waiver', means: 'a signed release giving up some claims; read narrowly by courts' },
      { term: 'gross negligence', means: 'extreme carelessness that a waiver usually cannot excuse' },
    ],
    homework: {
      deed: 'Write a facts-only incident report and rank one fix',
      how: '1. Think of a small accident or near miss you saw this month (a trip, a spill, a slipping chair). 2. Write an incident report: who, when, where, what happened, witnesses, what was done. Facts only, no blame. 3. Add one fix, its rough cost, and a quick P × L check. 4. Keep both pages. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'law204-12',
    title: 'Product safety: complaints, warnings and recalls',
    minutes: 14,
    goals: [
      'Log complaints and compute a rate to find a pattern',
      'Say who must report a hazard to the CPSC, and what a recall does',
      'Write a clear warning and tell customers plainly',
    ],
    steps: [
      {
        say: 'Last case of the unit. You work at a small company that sells a children’s desk lamp. This week three customers wrote that the cord got hot. What now?',
        board: {
          title: 'LAW 204 · On the Job: Product Safety',
          lines: [
            'A complaint log and a rate',
            'Who must tell the CPSC, and how fast',
            'What a recall is, and how customers are told',
            'A clear warning label',
          ],
        },
      },
      {
        say: 'First, take it seriously and write it down. The tool is a complaint log, a plain spreadsheet. Every complaint gets a row, even if it seems small.',
        board: {
          title: 'The complaint log',
          lines: [
            'Date and how it came in (email, phone, review)',
            'Product, model and lot number',
            'What happened, in the customer’s words',
            'Injury or damage? Photos? Product returned?',
            'What the company did, and when',
          ],
        },
      },
      { say: 'Then look for a pattern. Same lot? Same cord supplier? Same weeks? One bad batch suggests a manufacturing defect; every lot suggests design.' },
      { say: 'Next compute a rate. Complaints per thousand units sold lets you compare lots and see whether the problem is growing. Raw counts mislead.' },
      {
        check: {
          ask: 'All three overheating complaints name lamps from lot 7, made in one week. What does that most suggest?',
          replies: ['A design defect in every lamp', 'Customers misusing lamps', 'A possible manufacturing defect in that lot', 'Nothing; three is too few to matter'],
          right: 2,
          why: 'Complaints clustered in one lot point to something wrong with how that batch was made. It is not proof, but it tells you where to test, and it should not be ignored just because the number is small.',
        },
      },
      {
        solve: {
          title: 'The rate for lot 7',
          prompt: 'Lot 7 sold 400 lamps and drew all 3 complaints. Other lots sold 800 lamps with none. How many complaints per 1,000 lamps is that for lot 7?',
          answer: 7.5,
          hints: [
            'Complaints divided by units, times 1,000.',
            '3 ÷ 400 = 0.0075, and times 1,000 is the answer.',
          ],
          solution: '3 ÷ 400 = 0.0075. Times 1,000: 7.5 complaints per 1,000 lamps in lot 7. Across all 1,200 lamps the rate is 2.5, which hides the cluster.',
          after: 'The cluster is plain in lot 7 and hidden in the total. That is why you break it down.',
        },
      },
      { say: 'Now the law. In the U.S., the Consumer Product Safety Commission, the CPSC, oversees most consumer products. Federal law requires hazard reports.' },
      {
        say: 'The rule is Section 15(b) of the Consumer Product Safety Act. It is strict on timing, and fines for late reports are real.',
        board: {
          title: 'The duty to report: Section 15(b)',
          lines: [
            'Who: makers, importers, distributors and retailers',
            'What: information a product may have a defect that',
            '   could create a substantial product hazard',
            'When: within 24 hours of getting that information',
            'A short check is fine. Call the lawyer today.',
          ],
        },
      },
      { say: 'You are not the lawyer. Your job is to get the facts to the company’s lawyer the same day, so the report decision is made fast and correctly.' },
      {
        check: {
          ask: 'A retailer learns of the same overheating hazard, but did not make the lamp. Does the reporting duty reach it?',
          replies: ['No — only manufacturers must report', 'Yes — retailers and distributors, as well as makers, have a duty to report', 'No — only the customer must report', 'Yes, but only after a lawsuit'],
          right: 1,
          why: 'Section 15(b) covers manufacturers, importers, distributors and retailers. Everyone in the chain with the information has a duty, so don’t assume someone else will report.',
        },
      },
      { say: 'Meanwhile, protect customers. If a hot cord could burn a child, the safest short-term step is to stop selling and shipping lot 7 until you know more.' },
      { say: 'A recall tells customers to stop using a product and offers a fix: a repair, replacement or refund. The CPSC works out the plan with the company.' },
      { say: 'Tell people plainly: a website notice, an email to every buyer you can reach, and a note to retailers. The CPSC posts recalls on its own site.' },
      {
        say: 'Warnings matter too. A good warning has four parts. And it supplements a safe design; it never replaces one.',
        board: {
          title: 'Anatomy of a warning',
          lines: [
            'Signal word: WARNING, short and bold',
            'The hazard: what it is, in plain words',
            'The result: what could happen',
            'The action: what to do or not do',
          ],
        },
      },
      { say: 'Ethics matter most. Never hide complaints, delete reviews reporting injuries, or blame customers without evidence. Cover-ups make it worse.' },
      {
        code: {
          title: 'A warning for the lamp’s cord',
          kind: 'write',
          prompt: 'Write the warning label for lot 7’s lamp. Use a signal word, name the hazard, say what could happen and tell the owner what to do.',
          starter: 'Be careful with the lamp.',
          tests: [
            { name: 'Has the signal word WARNING', uses: 'WARNING' },
            { name: 'Names the hot cord or overheating', uses: 'hot|overheat|heat', flags: 'i' },
            { name: 'Says what could happen', uses: 'burn|fire|shock', flags: 'i' },
            { name: 'Says what to do', uses: 'unplug|stop using|do not use|return|contact', flags: 'i' },
            { name: '15 to 60 words', words: [15, 60] },
          ],
          hints: [
            'Start with the signal word, WARNING, and name the hazard: the cord can overheat.',
            'Then say the result, a burn or fire, and the action: unplug the lamp and stop using it.',
          ],
          solution: 'WARNING: The cord on this lamp can overheat. Overheating can cause burns or a fire. Unplug the lamp and stop using it now. Contact us for a free replacement.',
          review: 'A good label has a signal word, names the hazard plainly, says what could happen and tells the user exactly what to do, in short sentences.',
          after: 'Short, plain and specific. A tired parent can read that at a glance and do the right thing.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why does it help to compute complaints per thousand units instead of just counting complaints?',
          look: ['rate', 'lot', 'pattern', 'compare'],
          model: 'A rate lets you compare lots and see a cluster that the overall total hides. Three complaints out of 1,200 looks small, but 3 out of 400 in one lot shows a likely manufacturing problem.',
        },
      },
    ],
    recap: [
      'Log every complaint, look for patterns by lot and supplier, and compute rates per thousand units, because totals can hide a cluster.',
      'Makers, importers, distributors and retailers must report a possible substantial hazard to the CPSC within 24 hours. Call the lawyer today.',
      'A recall tells customers to stop using it and offers a repair, replacement or refund. A warning has a signal word, hazard, result and action.',
    ],
    words: [
      { term: 'CPSC', means: 'the Consumer Product Safety Commission, the federal agency for most consumer product safety' },
      { term: 'complaint log', means: 'a record of every customer complaint with date, lot, details and action taken' },
      { term: 'lot number', means: 'a code that identifies the batch a product was made in' },
      { term: 'recall', means: 'a company’s notice to stop using a product, with a repair, replacement or refund' },
      { term: 'substantial product hazard', means: 'a defect that creates a substantial risk of serious injury to the public' },
      { term: 'warning label', means: 'a notice on a product naming a hazard, the result and what to do' },
    ],
    homework: {
      deed: 'Read one real recall notice and check your own home against recalls',
      how: '1. Open the CPSC recall list and pick a recall in a product category you own (a lamp, a heater, a toy, a crib). 2. Write down the hazard, the remedy offered, and how it was announced. 3. Search the list for one other product in your home and note whether it is recalled. Do not fix anything electrical yourself. 20 minutes.',
      link: 'https://www.cpsc.gov/Recalls',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'law204-13',
    title: 'Your project: plan a hazard review of one real place',
    minutes: 13,
    goals: [
      'Choose a safe, permitted place and set a small scope',
      'Turn the tort questions into a checklist for each area',
      'Write a one-page plan with a four-sitting schedule',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4: your own project. Over four lessons you will review the safety of one real place and write it up, as a risk consultant would.',
        board: {
          title: 'LAW 204 · Your Project: The Hazard Review',
          lines: [
            'One real place, a few areas, one honest memo',
            'Lesson 13: plan it',
            'Lesson 14: do the walk-through',
            'Lesson 15: check it and fix what is safe · Lesson 16: show it',
          ],
        },
      },
      {
        say: 'Here is the project. Walk through one place, find hazards a careful person would fix, rank them, fix the safe ones and write a two-page memo.',
        board: {
          title: 'The deliverable',
          lines: [
            'A checklist you built from this course',
            'A log of what you saw, with photos',
            'Findings ranked by risk and fix cost',
            'A two-page memo, and a résumé line',
          ],
        },
      },
      { say: 'It uses the whole course. Duty and breach become what to look for. Causation and damages become how bad. The Hand formula ranks what to fix first.' },
      { say: 'It is real work too. Property managers, safety coordinators and insurance inspectors write reviews like this, and a good one can go in a portfolio.' },
      {
        say: 'Choose the place. It must be somewhere you can look at safely and legally. Best choices are close to home.',
        board: {
          title: 'Choosing the place',
          lines: [
            'Best: your own home or room',
            'Good: a family shop, club room or campus space,',
            '   with the owner’s written permission',
            'No: anywhere you must sneak, climb or force a way in',
          ],
        },
      },
      { say: 'Permission matters. Walking through a business without leave can be trespass, and a review of their property is theirs to approve. Ask in writing.' },
      {
        check: {
          ask: 'Which place is the best choice for this project?',
          replies: ['A neighbor’s house, when they are out', 'Your own apartment’s entry, stairs and kitchen', 'A closed warehouse you pass on the way home', 'A stranger’s roof, for the view'],
          right: 1,
          why: 'Your own home is yours to look at, and it is safe and legal. Entering others’ property without permission can be trespass, and roofs and closed buildings are dangerous.',
        },
      },
      { say: 'Set a small scope: three to five areas. For a home: entry, stairs, kitchen, bathroom, yard. Small and finished beats big and abandoned.' },
      { say: 'Know who uses each area. Reasonable care is judged against foreseeable people: children, guests, older relatives, delivery people. Pets count too.' },
      {
        say: 'Now build the checklist. Ask the tort questions as safety questions, once for every area.',
        board: {
          title: 'Checklist: questions for every area',
          lines: [
            'Could someone slip, trip or fall here?',
            'Any sign of fire or electrical trouble?',
            'Could something fall or be knocked over?',
            'Light and exits: can people see and get out?',
            'Who might foreseeably be here?',
          ],
        },
      },
      { say: 'Safety rules for the project. You look; you don’t repair wiring or gas. No ladders, no roofs, no heavy lifting. Photograph hazards, never people.' },
      { say: 'Remember, this is a safety review, not legal advice. Never write “you would lose a lawsuit.” Write what the hazard is and how to fix it.' },
      {
        check: {
          ask: 'While looking around your kitchen, you find a lamp cord with the covering worn through. What is the right action?',
          replies: ['Tape it and keep using it', 'Photograph and log it, and unplug the lamp until a safe replacement', 'Rewire the lamp yourself', 'Ignore it, since nothing has happened'],
          right: 1,
          why: 'Log it, then unplug by the plug, hands dry; never touch bare wire. A frayed cord risks fire and shock. Leave repair to a pro. Repairs to electrical items should be left to a professional or replaced.',
        },
      },
      {
        lab: {
          title: 'Three project plans at the signing table',
          at: 1,
          intro: 'Come over to the signing table. Rosalind has three student plans in a folder. Pick out what is wrong, and what is right, in each.',
          steps: [
            {
              do: 'Read plan one',
              ask: 'Plan one: “I will review the whole 40-room hotel where I work, starting tonight.” What is the main problem?',
              replies: ['The scope is too large, and there is no permission', 'It is too small', 'Hotels can’t be reviewed'],
              right: 0,
              why: 'Forty rooms is far too big for four short sittings, and a workplace needs the manager’s written permission. A small, permitted scope gets finished.',
            },
            {
              do: 'Read plan two',
              ask: 'Plan two: “Areas: entry, stairs, kitchen. Users: me, guests, my aunt who uses a cane.” What is good about it?',
              replies: ['It names foreseeable users, which shapes what to look for', 'It names too few areas', 'Nothing; the aunt does not matter'],
              right: 0,
              why: 'A guest with a cane changes what counts as a hazard: a curled rug edge, a dim stair. Naming foreseeable users is the heart of a careful review.',
            },
            {
              do: 'Read plan three',
              ask: 'Plan three: “I will climb on the garage roof to check the gutters and rewire the porch light.” What should change?',
              replies: ['Nothing; it is thorough', 'Remove the roof and the rewiring; log them for a professional', 'Add a longer ladder'],
              right: 1,
              why: 'Roofs, ladders and wiring are exactly the dangerous work this project skips. The review only needs to notice and log them, and tell the owner to call a professional.',
            },
          ],
          record: 'In your own words: what makes a project plan small enough to finish and safe enough to start?',
          after: 'A permitted place, a few areas, named users and nothing risky. That is a plan an employer would trust.',
        },
      },
      {
        say: 'Last, schedule it. Four short sittings, one per lesson of this unit. Put them on your calendar now, so the project doesn’t drift.',
        board: {
          title: 'Four sittings',
          lines: [
            '1. Plan: place, permission, areas, checklist',
            '2. Walk-through: log, photos, ratings',
            '3. Check: second look, safe fixes, improved log',
            '4. Finish: memo, show it, résumé line',
          ],
        },
      },
      {
        code: {
          title: 'Your one-page project plan',
          kind: 'write',
          prompt: 'Write your plan: the place you chose and why it is safe and permitted, the areas you will review, who uses them, and when your four sittings will happen. Use a real place of your own.',
          starter: 'I will look at my house sometime.',
          tests: [
            { name: 'Names the place', uses: 'home|house|apartment|room|shop|club|kitchen|dorm', flags: 'i' },
            { name: 'Says it is permitted or yours', uses: 'my own|permission|my home|mine|my room|allowed', flags: 'i' },
            { name: 'Lists areas', uses: 'stairs|entry|kitchen|bathroom|yard|hall|garage|porch|desk', flags: 'i' },
            { name: 'Names who uses the place', uses: 'guest|child|kid|visitor|aunt|grand|roommate|pet|friend|parent|family', flags: 'i' },
            { name: 'Gives a schedule', uses: 'monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|day|evening|sitting', flags: 'i' },
            { name: '60 to 160 words', words: [60, 160] },
          ],
          hints: [
            'Say which place and why it is yours or permitted. Then list three to five areas.',
            'Name who uses it (guests, kids, a relative) and give your four sitting days.',
          ],
          solution: 'I will review my own apartment, which is mine to inspect, so no permission is needed. The areas are the entry, the hallway, the kitchen and the bathroom. Users are me, my roommate, guests, and my grandmother, who visits monthly and uses a cane. I will not do any wiring or ladder work. I will plan on Monday, walk through on Wednesday, check and fix on Saturday, and write the memo the following Monday.',
          review: 'A good plan names a place that is safe and permitted, three to five areas, the foreseeable users, what it will not do, and four specific sitting dates.',
          after: 'Your plan is a promise to yourself. Keep it small, and you will finish it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why does knowing who uses a place change what counts as a hazard?',
          example: 'Reasonable care is measured against foreseeable users. A curled rug is a small risk for a young adult and a real one for a guest with a cane.',
        },
      },
    ],
    recap: [
      'Choose your own home or a place with the owner’s written permission, and never anywhere that needs climbing, sneaking or dangerous work.',
      'Keep the scope to three to five areas, name the foreseeable users, and build a checklist from the tort questions for every area.',
      'This is a safety review, not legal advice. Plan four short sittings and put them on your calendar.',
    ],
    words: [
      { term: 'scope', means: 'what a review covers and what it leaves out' },
      { term: 'checklist', means: 'a list of questions asked the same way about every area' },
      { term: 'foreseeable user', means: 'a person who could reasonably be expected to be in a place' },
      { term: 'hazard', means: 'something that could cause injury if left alone' },
      { term: 'permission', means: 'the owner’s agreement, in writing where possible, to look at a place' },
    ],
    homework: {
      deed: 'Write your one-page plan and checklist for the hazard review',
      how: '1. Choose your place (your own home or a permitted space). 2. Write the page: the place, why it is yours or permitted, three to five areas, the foreseeable users, and what you will not do (wiring, ladders, lifting). 3. Copy the five checklist questions and add one of your own. 4. Put the four sittings on your calendar. 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'law204-14',
    title: 'Your project: the walk-through, the log and the ratings',
    minutes: 14,
    goals: [
      'Write findings as facts, with a place, a size and a photo',
      'Rate each hazard by chance, harm and fix cost',
      'Know which fixes are safe to do and which are for a professional',
    ],
    steps: [
      {
        say: 'Sitting two: the walk-through. You have a plan and a checklist. Now you do the work: look carefully, and write down what is really there.',
        board: {
          title: 'LAW 204 · Your Project: The Walk-Through',
          lines: [
            'Walk each area the same way, slowly',
            'Log facts: place, size, photo',
            'Rate each hazard: P, L and B',
            'Fix only what is safe',
          ],
        },
      },
      {
        say: 'Walk the same route in every area. Look low, high and in between. About ten minutes an area is right.',
        board: {
          title: 'What to look at, in every area',
          lines: [
            'Floor: wet, uneven, curled, cluttered',
            'Light: dark stairs, burnt-out bulbs',
            'Hip height: sharp corners, tipping furniture',
            'Cords, outlets, heaters; doors and exits',
          ],
        },
      },
      {
        say: 'Write each finding as a log entry. It should read the same way tomorrow, to you or to a stranger.',
        board: {
          title: 'A log entry',
          lines: [
            'Area and exact spot',
            'What you saw, with a size or a count',
            'Photo number',
            'Date and time',
            'No opinions: save those for the rating',
          ],
        },
      },
      { say: 'Compare. Good: “Back stairs, third tread, 1 inch of wobble, no landing light, photo 4.” Bad: “Stairs are dangerous.” Only the first can be re-checked.' },
      {
        check: {
          ask: 'Which log entry is best?',
          replies: ['“The kitchen is a mess and unsafe.”', '“Kitchen, left of stove: oven mitt 3 inches from burner, photo 7.”', '“Probably a fire hazard somewhere.”', '“Floor slippery?”'],
          right: 1,
          why: 'It gives a place, a measurement and a photo. A stranger can find the same thing and a fix can be checked later. The others are impressions that nobody can verify.',
        },
      },
      { say: 'Keep what you saw apart from what you guess. “Rug corner curls 2 inches in the hall” is seen. “Someone will trip” is a guess: it goes in the rating.' },
      {
        say: 'Rate each hazard with three numbers. Use a simple scale and say so in your memo. It is judgment, not science.',
        board: {
          title: 'A simple scale for this project',
          lines: [
            'P, chance this year: low 0.01, medium 0.05, high 0.20',
            'L, harm: minor $1,000, serious $20,000, severe $100,000',
            'B, cost to fix: your honest price',
            'Rank by P × L compared with B',
          ],
        },
      },
      { say: 'These are estimates, not facts. Choose a scale, write it atop your memo and use it the same way every time. Honest ranges beat false precision.' },
      { say: 'For B, price the fix honestly: grip tape, a nightlight, a latch, a bulb, or a handyman’s hour. If you can’t price it, write “ask a professional.”' },
      { say: 'Then compare. If P × L is far bigger than B, fix it first. If it is far smaller, it can wait, and you should say why in the memo.' },
      {
        solve: {
          title: 'Which hazard first?',
          prompt: 'Hazard A, a loose stair tread: P 0.20, L $20,000, fix $50. Hazard B, a curled rug edge: P 0.05, L $1,000, fix $10. What is P × L for hazard A?',
          answer: 4000,
          unit: 'dollars',
          accept: ['$4,000', '4000.00'],
          hints: [
            'Multiply the chance by the harm: 0.20 × $20,000.',
            '0.20 × $20,000 is the answer. Compare it with the $50 fix.',
          ],
          solution: 'P × L for A = 0.20 × $20,000 = $4,000, against a $50 fix: fix it first. For B, 0.05 × $1,000 = $50 against $10: also worth it, but second.',
          after: 'Both are worth fixing, but A first. The numbers rank the work, they don’t decide the law.',
        },
      },
      {
        check: {
          ask: 'You live alone, but your grandmother stays with you monthly and uses the stairs. Should that count when you rate the stairs?',
          replies: ['No — only people who live there count', 'Yes — she is a foreseeable user and raises both P and L', 'No — visitors are always at their own risk', 'Only if she has fallen before'],
          right: 1,
          why: 'Foreseeable users count, whether or not they live there. An older visitor raises the chance and the severity of a fall, so the rating should reflect her.',
        },
      },
      {
        say: 'Fixes you may do right away are simple ones. Photograph before and after, and log the date and cost.',
        board: {
          title: 'Safe to fix, or leave to a professional',
          lines: [
            'Safe: clear clutter from a walkway',
            'Safe: grip tape under a rug; a new bulb; a cord off the floor',
            'Professional: wiring, gas, structure, roofs, heights',
            'For those: log it, rate it, tell the owner',
          ],
        },
      },
      { say: 'Put each rating in the same row as its finding. One row per hazard means your table is already half your memo.' },
      { say: 'Fixing is optional; the log and rating are the heart. Never take a risk to fix something: a loose stair tread is for the owner or a handyman.' },
      {
        code: {
          title: 'Turn vague notes into log entries',
          kind: 'write',
          prompt: 'Rewrite these three vague notes as log entries with a place, a size or count, and a photo number: “stairs are dangerous,” “kitchen cords are bad,” “the rug is a problem.”',
          starter: 'The stairs are dangerous. The kitchen cords are bad. The rug is a problem.',
          tests: [
            { name: 'Mentions the stairs', uses: 'stair|tread|step', flags: 'i' },
            { name: 'Mentions the cords', uses: 'cord|cable|outlet|plug', flags: 'i' },
            { name: 'Mentions the rug', uses: 'rug|mat|carpet', flags: 'i' },
            { name: 'Gives sizes or counts', count: '\\b\\d+', min: 4 },
            { name: 'Refers to photos', count: 'photo', min: 3, flags: 'i' },
            { name: 'No loaded words', lacks: 'dangerous|terrible|awful|disaster|negligen|deadly', flags: 'i' },
          ],
          hints: [
            'Give each entry a spot, a measurement or count and a photo number, like “Back stairs, third tread, 1 inch of wobble, photo 4.”',
            'Write three entries, one for the stairs, one for the cords, one for the rug, each with its own photo number.',
          ],
          solution: 'Back stairs, third tread: 1 inch of wobble when stepped on, no light on the landing, photo 4. Kitchen counter, left of the sink: 2 cords run across the floor to the outlet, one with a cracked cover, photo 5. Hallway rug: front corner curls up 2 inches, no grip pad underneath, photo 6.',
          review: 'A good entry has a place, a size or count and a photo number, with no opinion words. Each of the three notes should become its own specific entry.',
          after: 'Now anyone could find each one, and anyone could check that it was fixed.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what is the difference between a fact in your log and a guess in your rating, and why keep them apart?',
          example: 'A fact is something I saw, with a size and a photo. A guess is how likely or how bad. Keeping them apart lets a reader check the facts and argue with the guesses.',
        },
      },
    ],
    recap: [
      'Walk every area the same way and log facts: the exact spot, a size or count, a photo number and the date. Leave opinions out of the log.',
      'Rate each hazard with P, L and B on a simple scale you state in the memo. They are estimates, so say so, and rank by P × L against B.',
      'Fix only the simple, safe things and photograph before and after. Log wiring, gas, structure, roofs and heights for a professional.',
    ],
    words: [
      { term: 'log entry', means: 'a dated record of one finding: place, size, photo and no opinion' },
      { term: 'rating scale', means: 'the simple numbers you use for chance, harm and cost, stated up front' },
      { term: 'expected loss', means: 'chance times harm, the number compared with a fix’s cost' },
      { term: 'before and after', means: 'photos and notes showing a hazard and its fix' },
      { term: 'estimate', means: 'an honest rough number, labeled as a judgment' },
    ],
    homework: {
      deed: 'Walk your place, log at least ten findings with photos, and rate them',
      how: '1. Walk each of your areas with your checklist, about ten minutes each. 2. Log at least ten findings (a note that a spot checked out fine counts) in a spreadsheet or on paper: area, exact spot, what you saw with a size or count, photo number, date. 3. Take at least three photos of hazards (no people). 4. Add columns for P, L and B and fill them in with your stated scale. 5. Do only safe fixes, with before and after photos. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'law204-15',
    title: 'Your project: check your work and fix what is safe',
    minutes: 14,
    goals: [
      'Test your top hazards with the four boxes and catch hindsight bias',
      'Compare your log with a second person’s and improve it',
      'Fix safe items, show before and after, and avoid overclaiming',
    ],
    steps: [
      {
        say: 'Sitting three: check and improve. A review you haven’t checked is a first draft. Today you test your findings, fix what is safe and sharpen the log.',
        board: {
          title: 'LAW 204 · Your Project: Check and Improve',
          lines: [
            'Test the top three hazards with the four boxes',
            'Get a second pair of eyes',
            'Say what you found, not what you would win in court',
            'Fix what is safe, and show it',
          ],
        },
      },
      {
        say: 'Take your top three hazards by P × L against B. Put each through the four boxes, as a safety check, not a lawsuit.',
        board: {
          title: 'The four boxes as a safety check',
          lines: [
            'Duty: who is in this place, and who is owed care?',
            'Breach: would a careful person fix this?',
            'Cause: how would it hurt someone?',
            'Damages: how badly, at worst?',
          ],
        },
      },
      { say: 'The point isn’t to decide who would win. It is to test whether the hazard is real: a careful person, with this knowledge, would reasonably fix it.' },
      { say: 'Watch for hindsight bias. Would a careful person have seen this before anything went wrong? If only an accident would show it, rate it lower.' },
      {
        check: {
          ask: 'You rate a sturdy bookshelf “high risk” because you once read about a shelf tipping. You have seen no sign it is unstable. What is the likely mistake?',
          replies: ['Story bias: rating from a scary story, not from what you saw', 'Under-rating a real hazard', 'Choosing the wrong place', 'Using too many photos'],
          right: 0,
          why: 'Rate from what you observed, like a missing wall anchor or a wobble. A scary story overstates risk. Hindsight bias is the mirror error: calling it obvious only after an accident.',
        },
      },
      { say: 'Watch for the opposite mistake: missing a foreseeable user. Revisit each area as a child, a guest with a cane, a courier at night, a pet.' },
      { say: 'Now get a second pair of eyes. Ask a friend or relative to walk one area with your checklist and not look at your notes. Then compare lists.' },
      {
        say: 'Comparing lists is where the review gets better. Each difference tells you something.',
        board: {
          title: 'Comparing two lists',
          lines: [
            'On both lists: you can be confident',
            'Only on yours: double-check it',
            'Only on theirs: add it, with a photo',
            'Rated differently: say why, or revise',
          ],
        },
      },
      { say: 'Each difference is something you missed or a note that wasn’t clear. Fix the note or add the finding. Don’t argue your friend out of what they saw.' },
      { say: 'Avoid overclaiming. A review says “this is a hazard; here is the fix,” not “this is negligence” or “you would be liable.” That is a lawyer’s call.' },
      {
        check: {
          ask: 'Which sentence belongs in your memo?',
          replies: ['“The landlord is clearly negligent and would lose in court.”', '“Stair 4 tread wobbles 1 inch; rated high risk; re-fasten, about $10.”', '“Anyone who falls will win a big lawsuit.”', '“This house is a deathtrap.”'],
          right: 1,
          why: 'It states a fact, a rating and a fix. The others make legal predictions or use loaded language that you can’t support, and a careful reviewer avoids both.',
        },
      },
      { say: 'Now fix what is safe. Do one or two cheap fixes with before and after photos, and log the date. A fixed hazard is the best proof the review worked.' },
      {
        solve: {
          title: 'What did the fix buy?',
          prompt: 'A loose rug corner had P 0.05 and L $20,000. You fixed it with grip tape for $15, which cut P to 0.005. By how many dollars did the expected loss fall?',
          answer: 900,
          unit: 'dollars',
          accept: ['$900', '900.00'],
          hints: [
            'Before: 0.05 × $20,000. After: 0.005 × $20,000.',
            'Before $1,000, after $100. Subtract.',
          ],
          solution: 'Before: 0.05 × $20,000 = $1,000. After: 0.005 × $20,000 = $100. The expected loss fell by $900 for a $15 fix.',
          after: '$900 of risk removed for $15. That is the kind of line that goes in your memo and on your résumé.',
        },
      },
      { say: 'Keep costs down. You are not making the place perfect. You are removing the biggest risks for the least money, and noting the rest.' },
      {
        say: 'Then update the log. Show each hazard before and after, and keep the open items with a date to check them again.',
        board: {
          title: 'Updating the log',
          lines: [
            'Fixed: before photo, after photo, date, cost',
            'Not fixed: reason (needs a professional, costs too much)',
            'New P after any fix',
            'A date to look at each open item again',
          ],
        },
      },
      {
        code: {
          title: 'Rewrite an overclaim',
          kind: 'write',
          prompt: 'A draft memo says: “The stairs are a lawsuit waiting to happen and the owner is negligent.” Rewrite the finding for your memo in two or three sentences, with a fact, a rating and a fix.',
          starter: 'The stairs are a lawsuit waiting to happen and the owner is negligent.',
          tests: [
            { name: 'States a fact about the stairs', uses: 'stair|tread|step|rail', flags: 'i' },
            { name: 'Gives a rating', uses: 'risk|rated|rating|high|medium|low', flags: 'i' },
            { name: 'Proposes a fix', uses: 'fix|replace|secure|tighten|re-fasten|repair|install|add', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'No legal conclusions', lacks: '\\b(negligen\\w*|liable|lawsuit|sue|court|legal)\\b', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
          ],
          hints: [
            'Say what you saw, with a number: which tread, how much it wobbles.',
            'Then give the rating, high, medium or low, and a fix with its cost. Leave legal words out.',
          ],
          solution: 'The back stairs have a loose third tread with 1 inch of wobble and no light on the landing. I rate it a high risk, because older guests use them. Ask the owner to have the tread re-fastened, and add a landing bulb; about $15 in all.',
          review: 'A good rewrite has an observed fact with a number, a rating, a specific low-cost fix and no legal conclusion.',
          after: 'The facts stand on their own. The owner can act on that sentence tomorrow.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why should a safety review avoid words like “negligent” or “you would lose in court”?',
          look: ['hazard', 'fact', 'lawyer', 'legal advice'],
          model: 'A safety review reports hazards, ratings and fixes. Words like negligent or liable are legal conclusions, and only a lawyer can give legal advice. Sticking to facts keeps the memo accurate and keeps you out of unauthorized practice.',
        },
      },
    ],
    recap: [
      'Test your top hazards with the four boxes. Rate from what you observed, not from scary stories, and check each area as every foreseeable user.',
      'Compare your log with a second person’s. Add what you missed, clarify what was unclear, and don’t argue away what they saw.',
      'Fix safe items with before and after photos, then update the ratings. Leave out legal conclusions: state fact, rating and fix.',
    ],
    words: [
      { term: 'hindsight bias', means: 'calling a hazard obvious only because you already know an accident happened' },
      { term: 'story bias', means: 'rating a hazard from a scary story instead of what you observed' },
      { term: 'second look', means: 'a second person reviewing the same area independently' },
      { term: 'overclaiming', means: 'stating more than you can support, such as a legal conclusion' },
      { term: 'open item', means: 'a hazard not yet fixed, with a reason and a date to re-check' },
      { term: 'risk reduction', means: 'how much a fix lowers the expected loss' },
    ],
    homework: {
      deed: 'Test your top three hazards, get a second look and fix one thing safely',
      how: '1. Run your top three hazards through the four boxes and write a line for each. 2. Ask a friend or relative to walk one area with your checklist, then compare lists and write down the differences. 3. Do one or two safe fixes with before and after photos and the cost. 4. Update P for the fixed items and add a re-check date to open items. 5. Rewrite any legal-sounding sentence as fact, rating and fix. 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'law204-16',
    title: 'Your project: finish, show it and name it honestly',
    minutes: 14,
    goals: [
      'Assemble a clear one-to-two-page memo that leads with the answer',
      'Prepare it to show, with private details removed',
      'Describe the project truthfully on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Final sitting: finish and show. You have findings, ratings, fixes and checks. Now one clean memo, and a way to talk about it that employers value.',
        board: {
          title: 'LAW 204 · Your Project: Finish and Show',
          lines: [
            'The memo: lead with the answer',
            'Showing it, and protecting privacy',
            'A résumé line that is true and specific',
            'A sixty-second interview story, and what to learn next',
          ],
        },
      },
      {
        say: 'The memo runs one or two pages. Lead with the answer: the top three hazards and what to do. A busy reader may only get through the first paragraph.',
        board: {
          title: 'The memo',
          lines: [
            'Top: three hazards and the fix for each',
            'Middle: findings table with P, L, B and photo numbers',
            'Fixes made: before and after, date, cost',
            'Bottom: open items and a re-check date',
          ],
        },
      },
      { say: 'Then the evidence: your table, and the fixes you made with before-and-after photos. Short sentences, plain words, numbers where you have them.' },
      { say: 'End with a re-check plan. Safety isn’t one-time. Say when you will walk it again: each season, or after anything changes, like new furniture.' },
      { say: 'Be honest about sources. Mark what you measured and what you estimated. Add the date, your scale and your name, so a reader knows how it was done.' },
      { say: 'Now show it. Give a copy to the owner, a parent or a housemate and ask: what would you change? Their answer is feedback, and part of your story.' },
      {
        check: {
          ask: 'You want to put the review in an online portfolio. What should you do first?',
          replies: ['Post it as is, with the address and photos of family', 'Remove addresses, names and people from photos, and get the owner’s approval', 'Delete the findings table', 'Add the neighbors’ hazards too'],
          right: 1,
          why: 'A portfolio piece should show your method without exposing private details. Strip addresses, names and people, and make sure the owner is fine with it being shown.',
        },
      },
      { say: 'For a portfolio, keep the method, the table, the before and after photos and a short reflection. Remove anything that identifies a person or address.' },
      {
        say: 'On a résumé, say what you did, how much, and with what result. A strong bullet starts with a verb and carries a number.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb + what you did + a number + the result',
            'Example (use your own real numbers):',
            '“Reviewed 5 areas of a home for fall and fire risk;',
            '   ranked 12 findings by cost and risk; fixed 4,',
            '   cutting the top hazard from high to low.”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé bullet is best, assuming it is all true?',
          replies: ['“Risk consultant with expertise in all safety law”', '“Did safety stuff at home”', '“Reviewed 4 areas of an apartment; logged 11 hazards; fixed 3 for under $40”', '“Passionate about safety and law”'],
          right: 2,
          why: 'It has a verb, specifics and numbers, and it claims only what was done. The others are vague, or they claim a title or expertise that a course project does not give.',
        },
      },
      { say: 'Never inflate. Don’t say “consultant” or imply a license. Say “completed a home safety review as a course project.” Honest and specific beats grand.' },
      {
        say: 'In an interview, tell it as a short story: the situation, what you did, what happened. About sixty seconds. Say it out loud once before you need it.',
        board: {
          title: 'A sixty-second story',
          lines: [
            'Situation: what place, and why',
            'Action: how you reviewed and ranked it',
            'Result: what you fixed, with a number',
            'Lesson: what you would do differently',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet for your hazard review, using your own real numbers. Start with a verb, include a number and a result, and claim nothing you didn’t do.',
          starter: 'Did safety stuff at my house.',
          tests: [
            { name: 'Starts with an action verb', uses: '^\\W*(Reviewed|Audited|Inspected|Assessed|Documented|Identified|Ranked|Completed|Logged|Fixed|Evaluated)', flags: 'i' },
            { name: 'Includes a number', count: '\\b\\d+', min: 2 },
            { name: 'Names hazards or risk', uses: 'hazard|risk|safety', flags: 'i' },
            { name: 'Names a result', uses: 'fixed|reduced|cut|lowered|resolved|ranked|corrected|improved', flags: 'i' },
            { name: 'No inflated titles', lacks: 'expert|consultant|licensed|certified', flags: 'i' },
            { name: '15 to 50 words', words: [15, 50] },
          ],
          hints: [
            'Start with a verb like Reviewed, then say how many areas and findings.',
            'End with a result: how many you fixed, or what you reduced. Use only true numbers.',
          ],
          solution: 'Reviewed 4 areas of an apartment for fall and fire hazards; logged and ranked 11 findings by risk and cost; fixed 3 for under $40, cutting the top hazard from high to low.',
          review: 'A good bullet opens with a verb, has at least two real numbers, names the work and a result, and claims no title or credential.',
          after: 'Specific, numbers, a result and nothing inflated. A hiring manager will believe it.',
        },
      },
      {
        code: {
          title: 'Your sixty-second story',
          kind: 'write',
          prompt: 'Write what you would say in an interview when asked, “Tell me about a project you’re proud of.” Cover the situation, what you did, the result and one thing you would do differently.',
          starter: 'I looked at some stuff and it was fine.',
          tests: [
            { name: 'Sets the situation', uses: 'apartment|home|house|room|shop|place', flags: 'i' },
            { name: 'Says what you did', uses: 'walk|logged|rated|ranked|photograph|reviewed|checked', flags: 'i' },
            { name: 'Gives a result with a number', uses: '\\d' },
            { name: 'Says what you would change', uses: 'next time|would|differently|learned|improve', flags: 'i' },
            { name: 'Five to ten sentences', sentences: [5, 10] },
            { name: '80 to 170 words', words: [80, 170] },
          ],
          hints: [
            'Open with the place and why you chose it, then how you walked, logged and ranked.',
            'Close with a number from your results and what you would do differently next time.',
          ],
          solution: 'For my torts class I reviewed the safety of my own apartment. I chose it because it was mine to inspect, and my grandmother visits and uses a cane. I walked 4 areas with a checklist, logged 11 hazards with photos and rated each by chance, harm and cost to fix. I ranked them and fixed 3 safe ones for under $40, including a bulb for a dark landing. That cut my top hazard from high to low. I also asked a friend to walk one area, and she found a cord I had missed. Next time I would involve a second person from the start.',
          review: 'A good story follows situation, action, result and lesson in about sixty seconds. It uses real numbers, shows method and admits one thing to do better.',
          after: 'Sixty seconds, and it shows judgment, method and honesty. That is what interviewers listen for.',
        },
      },
      { say: 'Proofread once, out loud. Cut every word that doesn’t help the reader act, and check that every number matches your log.' },
      { say: 'What next? This work links to Civil Procedure and Evidence, paralegal and claims jobs, and safety training like OSHA’s ten-hour outreach course.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: what did the hazard review teach you about torts that reading about them did not?',
          example: 'That foreseeable users change what counts as a hazard, that cheap fixes often beat big risks, and that facts with numbers are what make a review useful.',
        },
      },
    ],
    recap: [
      'Lead the memo with the top three hazards and fixes, then the table, the fixes with before and after, open items and a re-check date.',
      'Show it with private details removed and the owner’s approval. Keep the method, table and photos.',
      'A true résumé bullet has a verb, numbers and a result, with no inflated title. Tell the project in sixty seconds: situation, action, result, lesson.',
    ],
    words: [
      { term: 'memo', means: 'a short written report that leads with its answer' },
      { term: 'portfolio', means: 'a collection of your work that you can show a reader' },
      { term: 're-check date', means: 'when you will review the open items again' },
      { term: 'résumé bullet', means: 'one line of work history that starts with a verb and carries a number' },
      { term: 'sixty-second story', means: 'situation, action, result and lesson, told in about a minute' },
    ],
    homework: {
      deed: 'Finish the memo, show it to someone, and add your résumé line',
      how: '1. Write your final memo, one or two pages: top three hazards and fixes first, then the findings table, the fixes with before and after, open items and a re-check date. 2. Show a copy to the owner or a housemate and write down one change they suggest. 3. Write your résumé bullet and your sixty-second story. 4. Save the memo as a PDF with private details removed. 45 minutes.',
      link: 'https://www.osha.gov/',
    },
  },
];

export const EXAM = [
  {
    ask: 'In a negligence case, a plaintiff proves the defendant owed him care, was careless, and that he was hurt. What must he still prove?',
    replies: ['That the defendant is rich', 'That the defendant meant to hurt him', 'Nothing more', 'That the defendant’s carelessness caused his harm'],
    right: 3,
    why: 'Negligence needs duty, breach, causation and damages. Carelessness and harm aren’t enough unless the carelessness caused the harm. Intent isn’t part of it.',
  },
  {
    ask: 'A cheap guard rail would cost $300. Without it, the yearly chance of a fall is 2 percent, and a fall would cost $50,000. By the Hand formula, is skipping the rail likely a breach?',
    replies: ['No — the chance is too small', 'Yes — P × L is $1,000, more than the $300 burden', 'No — $300 is too much to spend', 'Cannot be told without a trial'],
    right: 1,
    why: 'P × L = 0.02 × $50,000 = $1,000, which is more than B = $300. A reasonable owner would spend the $300, so skipping it is likely a breach.',
  },
  {
    ask: 'A careless driver hits a cyclist, who is hurt and put in an ambulance. A plane crashing onto the highway destroys the ambulance. Which idea may cut off the driver’s liability for that?',
    replies: ['Consent', 'Res ipsa loquitur', 'A superseding cause breaking proximate cause', 'The thin-skull rule'],
    right: 2,
    why: 'A freak, unforeseeable event can break the chain of proximate cause. The driver still answers for the cyclist’s first injuries, but not for the crash.',
  },
  {
    ask: 'Mia pulls her chair away as Ben sits, intending only a prank. He falls and is bruised. Which tort fits?',
    replies: ['Battery — she intended the harmful contact', 'Trespass to land', 'Assault only', 'Nothing — it was a joke'],
    right: 0,
    why: 'Intent means acting on purpose or knowing the result is substantially certain. A prank is no defense to battery. Mia set up the fall, and he was hurt.',
  },
  {
    ask: 'A man on a hike, believing it public land, walks across a fenced farm. Is he a trespasser?',
    replies: ['No — he didn’t mean to trespass', 'No — no harm was done', 'Yes, but only if he took something', 'Yes — he meant to enter, and a reasonable mistake is no defense'],
    right: 3,
    why: 'Trespass needs only the intent to be on the land. A mistake about who owns it doesn’t excuse it, though damages may be small.',
  },
  {
    ask: 'A blogger writes, “In my opinion, this mayor’s plan is foolish.” Is that likely defamation?',
    replies: ['No — it is opinion, not a provable false fact', 'Yes — any criticism is defamation', 'Yes — if it was posted online', 'No — mayors can’t be defamed'],
    right: 0,
    why: 'Defamation needs a false statement of fact. A statement of opinion about a plan can’t be proved true or false. And a public official would also have to prove actual malice.',
  },
  {
    ask: 'A company blasts to clear a quarry. It takes every precaution, but a rock lands on a neighbor’s car. What is the likely basis for liability?',
    replies: ['Negligence — the company was careless', 'Strict liability — blasting is abnormally dangerous', 'Battery', 'None — it took every precaution'],
    right: 1,
    why: 'Blasting is an abnormally dangerous activity, so strict liability applies. The company answers for the harm even without carelessness.',
  },
  {
    ask: 'Every model of a space heater tips over easily, and a cheap wider base was available. Which kind of defect is it?',
    replies: ['A manufacturing defect', 'A warning defect', 'No defect — the heaters match the design', 'A design defect'],
    right: 3,
    why: 'The danger is built into the design of the whole line, and a reasonable safer design was available. That is a design defect.',
  },
  {
    ask: 'A jury finds a plaintiff’s damages are $200,000 and that she was 40 percent at fault. In a pure comparative fault state, what does she recover?',
    replies: ['$80,000', '$200,000', '$120,000', '$0'],
    right: 2,
    why: 'She recovers the defendant’s 60 percent share: $200,000 × 0.60 = $120,000. In a contributory negligence state she would get nothing.',
  },
  {
    ask: 'A plaintiff is 55 percent at fault in a state that bars recovery if a plaintiff’s fault is more than 50 percent. What results?',
    replies: ['She recovers 45 percent of her damages', 'She recovers all her damages', 'She recovers nothing', 'She recovers 55 percent'],
    right: 2,
    why: 'In a modified comparative state, her share past the cutoff bars her completely. A pure comparative state would let her recover 45 percent.',
  },
  {
    ask: 'A shopper drops a jar of salsa, and another shopper slips on it two minutes later. What must the injured shopper show to prove the store’s breach?',
    replies: ['That the store sold the salsa', 'That the store had actual or constructive notice in time to clean it', 'That the store had a waiver', 'That the salsa was expensive'],
    right: 1,
    why: 'When someone else makes the hazard, the plaintiff must show the store knew or should have known in time to fix it. Two minutes may be too short for constructive notice.',
  },
  {
    ask: 'A careless driver breaks Ray’s leg. At the hospital a surgeon makes a mistake that worsens Ray’s injury. Is the driver likely liable for the added harm?',
    replies: ['Yes — negligent treatment is a foreseeable result of an injury', 'No — the surgeon alone is liable', 'No — the driver’s duty ended at the crash', 'Only if Ray signed a waiver'],
    right: 0,
    why: 'Medical care and its mistakes are a foreseeable consequence of an injury, so they don’t cut the chain. The surgeon may share liability, but the driver is not off the hook.',
  },
  {
    ask: 'A careless bump would cost an average person $2,000, but because of a rare bleeding disorder it costs Dana $30,000. With no other defenses, how much harm is the defendant liable for?',
    replies: ['$2,000', '$15,000', '$30,000', '$0'],
    right: 2,
    why: 'Under the thin-skull rule the defendant takes the plaintiff as found. The kind of harm was foreseeable, so the full extent of Dana’s real injury counts.',
  },
  {
    ask: 'Which statement is most likely protected as opinion rather than defamation?',
    replies: ['“The chef was fired for stealing.”', '“The pasta here is the worst I’ve had.”', '“The owner has a criminal record.”', '“The restaurant failed its health inspection last week,” when it did not'],
    right: 1,
    why: '“The worst I’ve had” is a judgment of taste with no provable core. The other statements can be proved true or false, so if false they could be defamatory.',
  },
  {
    ask: 'A plaintiff proves $50,000 in damages and is 30 percent at fault, in a state that bars recovery only at 51 percent fault. What does she recover?',
    replies: ['$0', '$15,000', '$50,000', '$35,000'],
    right: 3,
    why: 'Thirty percent is under the bar, so she recovers 70 percent: $50,000 × 0.70 = $35,000. Add first, then reduce by her share.',
  },
  {
    ask: 'A caller to a law office asks the legal assistant, “Should I accept the insurer’s $5,000 offer?” What is the right response?',
    replies: ['“Yes, take it, insurers never pay more.”', '“No, it is too low.”', '“I can’t give legal advice. The attorney will review it and call you.”', '“Accept only if your friend agrees.”'],
    right: 2,
    why: 'Only a lawyer may advise on a legal decision. A legal assistant who answers risks unauthorized practice of law. The right move is to record the offer and pass it to the attorney.',
  },
  {
    ask: 'A gym member who signed a waiver is hurt when a rail the gym knew was loose gives way. Which statement is most accurate?',
    replies: ['The waiver may not protect it: courts read waivers narrowly, and gross negligence is usually not excused', 'The waiver bars every claim', 'Waivers are always illegal', 'Only the insurer is affected by it'],
    right: 0,
    why: 'Waivers are read narrowly and usually can’t excuse gross negligence. A known, unrepaired hazard looks like carelessness, so repairing it matters more than the paper.',
  },
  {
    ask: 'An adjuster finds a claim is clearly valid and far under the policy limit. Which action best fits the insurer’s duty of good faith?',
    replies: ['Wait months so the claimant gives up', 'Offer far less than it is worth and say it is final', 'Deny it and wait for a lawsuit', 'Handle it promptly and make a fair offer based on the proof'],
    right: 3,
    why: 'Insurers owe good faith and fair dealing, and many states set deadlines for responding to claims. Stalling or lowballing a clear claim can be bad faith.',
  },
  {
    ask: 'A maker learns of three reports of a product’s cord igniting. Under the federal reporting rule, when is a report to the CPSC expected once the information reasonably suggests a substantial product hazard?',
    replies: ['After a lawsuit is filed', 'Within 24 hours', 'Within a year', 'Never, if the company disagrees'],
    right: 1,
    why: 'Section 15(b) expects a report within 24 hours of getting information that reasonably supports a substantial product hazard, and the company should not wait to be certain. Ask the company lawyer the same day.',
  },
  {
    ask: 'Which entry belongs in a hazard-review log?',
    replies: ['“The stairs are a lawsuit waiting to happen.”', '“Someone will definitely fall here.”', '“Stairs are bad.”', '“Back stairs, third tread: 1 inch of wobble, photo 4, rated high risk, re-fasten for $10.”'],
    right: 3,
    why: 'A good entry gives a place, a measurement, a photo, a rating and a fix, and avoids legal predictions. The others are opinions or conclusions that a reader can’t verify.',
  },
];

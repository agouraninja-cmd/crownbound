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
];

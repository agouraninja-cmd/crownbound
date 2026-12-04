// ANSC 202 — Animal Breeding & Reproduction. Professor Tobias Brannock, the Calving
// Stalls (the Great Barn, Greenmantle). Genetics for breeders and heritability, heat
// cycles, breeding and artificial insemination, pregnancy, birth and the newborn, and
// selection and a breeding plan. Its stations: 0 the demonstration table (the coat-
// color draw, a semen straw to thaw), 1 the stalls (Dessa: a calf and two ewes, the
// newborn's first hours), 2 the feed bench (Lorne's record book). Breeds and traits
// are AG 104, feeding ANSC 201, health and welfare ANSC 301, production systems
// ANSC 302. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ansc202-1',
    title: 'Genetics for breeders: traits and heritability',
    minutes: 13,
    goals: [
      'Predict the coat or horn outcome of a cross for a one-gene trait',
      'Explain heritability and why some traits improve faster',
      'Estimate how much a herd improves from the parents you select',
    ],
    steps: [
      {
        say: 'Welcome back to the Calving Stalls. Every animal in this barn exists because of a breeding decision. Today: what you are choosing.',
        board: {
          title: 'ANSC 202 · Lesson 1: Genetics for breeders',
          lines: [
            'One-gene traits: horns, coat color',
            'Many-gene traits: growth, milk, fertility',
            'Heritability: how much of the difference is genes',
            'Selection: how fast a herd can improve',
          ],
        },
      },
      { say: 'Look at that calf in the stall. Her mother was picked. Her father was picked, maybe from a catalog. What did they hand down to her?' },
      {
        say: 'Traits are built from genes. A gene comes in versions called alleles, and an animal gets one allele from each parent.',
        board: {
          title: 'Words for breeders',
          lines: [
            'gene: a stretch of DNA that affects a trait',
            'allele: one version of a gene (you carry two)',
            'genotype: the alleles an animal carries (Pp)',
            'phenotype: what you can see (polled, black)',
            'dominant allele shows even when only one copy is present',
          ],
        },
      },
      { say: 'Horns are a good first example. In cattle the polled allele, P, means no horns, and it is dominant over the horned allele, p.' },
      { say: 'So a Pp calf has no horns, but she carries p and can pass it on. Only pp calves grow horns. You cannot see a carrier; you need the pedigree.' },
      {
        check: {
          ask: 'A polled bull (Pp) is bred to horned cows (pp). About what share of the calves will be polled?',
          replies: ['All of them', 'None of them', 'One quarter', 'About half'],
          right: 3,
          why: 'The bull passes P half the time and p half the time. The cows always pass p. So half the calves are Pp (polled) and half are pp (horned).',
        },
      },
      {
        say: 'Coat color works the same way. In cattle, black, B, is dominant over red, b. Cross two black carriers, Bb by Bb, and a Punnett square shows the odds.',
        board: {
          title: 'Bb × Bb: the Punnett square',
          lines: [
            '         B     b',
            '   B    BB    Bb',
            '   b    Bb    bb',
            'Black: 3 of 4 (BB, Bb, Bb). Red: 1 of 4 (bb).',
          ],
        },
      },
      { say: 'Odds are for the long run. One mating is one draw. Two black parents can have red calf after red calf, or none, and neither is a surprise.' },
      {
        lab: {
          title: 'Drawing alleles from a bag',
          at: 0,
          intro: 'Come to the demonstration table. I have two bags of tokens, one for the bull and one for the cow. Each carries one B token and one b token.',
          steps: [
            {
              do: 'Draw one token from each bag',
              see: 'You pull a black B from the first bag and a red b from the second. The pair is Bb, so this calf will be black. Put both tokens back and draw again.',
            },
            {
              do: 'Draw ten more pairs and tally them',
              see: 'You count 7 black calves and 3 red. The average over many draws would be 3 black to 1 red, but ten draws wander. A small herd can run well off the odds.',
            },
            {
              do: 'Look at the red calves',
              ask: 'Every red calf in your tally is bb. What did each of its parents have to carry?',
              replies: ['Both carried the b allele', 'Only the bull carried b', 'Both parents were red'],
              right: 0,
              why: 'A bb calf got one b from each parent. These parents are black, so each was Bb, a carrier. A recessive trait can hide for generations.',
            },
            {
              do: 'Swap in a red cow (bb) and draw again',
              ask: 'Black bull Bb, red cow bb. What will the draws give you over time?',
              replies: ['All black', 'Half black, half red', 'All red'],
              right: 1,
              why: 'The cow always gives b. The bull gives B or b equally. So half the calves are Bb (black) and half are bb (red).',
            },
          ],
          record: 'In your own words: why can two black parents have a red calf?',
          after: 'Breeders use exactly this logic to avoid unwanted traits. Genetic tests now tell them which animals are carriers.',
        },
      },
      {
        say: 'Single-gene traits are the exception. Milk yield, growth and fertility come from hundreds of genes, plus feed, weather and care.',
        board: {
          title: 'Genes plus environment',
          lines: [
            'Phenotype = Genes + Environment',
            'P = G + E',
            'A heavy calf: good genes, a good milker, or both?',
            'Records alone do not say which',
          ],
        },
      },
      {
        say: 'Heritability is the share of the differences among animals that comes from genes, from 0 to 1. At 0.4, about forty percent is genetic.',
        board: {
          title: 'Heritability (h²), typical beef ranges',
          lines: [
            'h² = genetic differences ÷ all differences',
            'marbling, birth and yearling weight: about 0.4',
            'weaning weight: about 0.2 to 0.3',
            'pregnancy rate, fertility: about 0.05 to 0.1',
            'Rough ranges. Herds and studies differ.',
          ],
        },
      },
      { say: 'Low heritability does not mean genes do not matter. It means that on your farm the differences between animals are mostly feed, health and care.' },
      {
        check: {
          ask: 'Cows in your herd differ a lot in how often they get pregnant. Fertility has a heritability near 0.1. What helps most?',
          replies: [
            'Keep only the cows with the shiniest coats',
            'Better feed, health and heat detection first',
            'Nothing helps, since fertility is a lottery',
            'Select hard on this one trait alone',
          ],
          right: 1,
          why: 'With low heritability, most of the difference between cows is environment, so management pays off fastest. Selection still helps, but slowly.',
        },
      },
      {
        say: 'How fast does a herd move? Subtract the herd average from the average of the parents you keep. That gap is the selection differential, S.',
        board: {
          title: 'Response to selection',
          lines: [
            'S = parents’ average − herd average',
            'R = h² × S',
            'next generation = herd average + R',
            'Example: herd 500, parents 560, h² 0.25',
            'S = 60, R = 0.25 × 60 = 15, offspring about 515',
          ],
        },
      },
      {
        solve: {
          title: 'How much will weaning weight rise?',
          prompt: 'A herd weans calves at an average of 520 lb. You keep bulls and heifers from calves averaging 580 lb. Weaning weight has `h² = 0.25`. How many pounds should the next calf crop gain, on average?',
          answer: 15,
          unit: 'lb',
          hints: [
            'First find the selection differential: the parents’ average minus the herd average.',
            'S = 580 − 520 = 60 lb. Now multiply by the heritability, 0.25.',
          ],
          solution: 'S = 580 − 520 = 60 lb. R = h² × S = 0.25 × 60 = 15 lb. The next calf crop should average about 535 lb, if feed and weather stay the same.',
          after: 'Only a quarter of that 60 lb edge came through. The rest was luck and environment.',
        },
      },
      {
        check: {
          ask: 'Two herds keep parents with the same edge over their herds. Trait A has h² 0.40 and trait B has h² 0.10. Which improves faster?',
          replies: ['Trait A, four times as fast', 'Trait B, since it has more room', 'Both the same, since the edge matches', 'Trait A, but only a little faster'],
          right: 0,
          why: 'R = h² × S. With the same S, A gains 0.40 × S and B gains 0.10 × S. Four times as much is passed on.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a trait with low heritability improve slowly when you select for it?',
          look: ['heritability', 'environment', 'genes', 'offspring'],
          model: 'Low heritability means most of the differences between animals come from environment, not genes. A top performer may owe its edge to feed or luck, so little of it passes to its offspring and the herd moves slowly.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in a line: genes set the odds, heritability says how much of what you see is genes, and selection moves a herd only that far.' },
    ],
    recap: [
      'A gene has versions called alleles. A dominant allele shows even in carriers, so a carrier can hide a recessive trait.',
      'A Punnett square gives the odds of a cross. One mating is one draw, so small herds can run off the odds.',
      'Heritability is the share of differences between animals that comes from genes. Low means management matters most.',
      'Response to selection R = h² × S: the gain is the heritability times the edge of the parents.',
    ],
    words: [
      { term: 'allele', means: 'one version of a gene; an animal carries two' },
      { term: 'genotype', means: 'the alleles an animal carries, like Bb' },
      { term: 'phenotype', means: 'what you can see or measure in the animal' },
      { term: 'dominant', means: 'an allele that shows in the animal even with one copy' },
      { term: 'heritability', means: 'the share of the differences between animals that comes from genes, from 0 to 1' },
      { term: 'selection differential', means: 'the parents’ average minus the herd average' },
    ],
    homework: {
      deed: 'Work out the odds for three crosses on paper',
      how: 'On paper, draw a Punnett square for each cross: Bb × Bb, Bb × bb and Pp × Pp (B black over red, P polled over horned). Write the share of each phenotype. Then look up the heritability of one trait for a species you like in a university extension fact sheet, and write it down with the source.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ansc202-2',
    title: 'Heat cycles, breeding and artificial insemination',
    minutes: 13,
    goals: [
      'Describe a heat cycle and the signs that a cow is ready to breed',
      'Choose when to breed after heat is seen',
      'Explain how frozen semen is handled for artificial insemination',
    ],
    steps: [
      {
        say: 'Last lesson was about which animals to choose. Today is about timing, because a perfect pairing at the wrong hour makes no calf.',
        board: {
          title: 'ANSC 202 · Lesson 2: Heat and breeding',
          lines: [
            'The cycle: about 21 days in a cow',
            'Heat: the signs, and when to breed',
            'Natural service or artificial insemination',
            'The straw, handled right',
          ],
        },
      },
      { say: 'A cow that is not pregnant comes into heat, or estrus, about every 21 days (18 to 24).' },
      { say: 'Heat is the short window when she will stand to be mounted.' },
      {
        say: 'In that window an egg is on its way. Miss it and the next chance is three weeks off, which hurts a herd meant to calve yearly.',
        board: {
          title: 'The cow’s cycle',
          lines: [
            'Cycle: about 21 days (18 to 24)',
            'Heat lasts about half a day',
            'Standing to be mounted is the sure sign',
            'Ovulation: roughly 10 to 14 hours after heat ends',
          ],
        },
      },
      { say: 'The surest sign is standing heat: she stays still when another cow mounts her.' },
      { say: 'Before that she sniffs, bellows and mounts others, but it is not yet time.' },
      { say: 'Other signs: clear, stringy mucus, a swollen vulva, restlessness, less milk, rubbed hair on her rump. Tail paint and pedometers help.' },
      {
        check: {
          ask: 'A cow is mounting other cows, bellowing and sniffing, but she runs off when one tries to mount her. What is she?',
          replies: ['Fully in standing heat, so breed her now', 'Coming into heat, so watch for standing', 'In the middle of her cycle, nothing to do', 'Already pregnant'],
          right: 1,
          why: 'Mounting others is a sign that heat is near. Standing still when mounted is what marks real heat. Watch again in a few hours.',
        },
      },
      {
        say: 'The egg lives only hours, and sperm need time in the cow. So: seen standing in the morning, breed that evening; in the evening, next morning.',
        board: {
          title: 'The AM/PM rule',
          lines: [
            'Standing heat first seen in the morning: breed that evening',
            'Standing heat first seen in the evening: breed next morning',
            'Check for heat at least twice a day, 20 to 30 min a time',
          ],
        },
      },
      {
        lab: {
          title: 'Reading Dessa’s heat chart',
          at: 1,
          intro: 'Come to the stalls. Dessa keeps a heat chart on the post. We will read it the way she does on a busy morning.',
          steps: [
            {
              do: 'Read cow 41’s line on the chart',
              see: 'Dessa wrote: “6 AM: standing, mucus clear. Paint rubbed off.” The row above shows her last heat 21 days ago. Both fit a cow in estrus.',
            },
            {
              do: 'Decide when to breed cow 41',
              ask: 'Cow 41 was first seen standing at 6 AM. When does Dessa breed her?',
              replies: ['Right now, at 6 AM', 'That evening', 'The next morning', 'In three weeks'],
              right: 1,
              why: 'The AM/PM rule: first seen standing in the morning, breed that evening. This lines the sperm up with ovulation, which comes after the heat ends.',
            },
            {
              do: 'Read cow 44’s line',
              see: 'It says: “7 PM: standing for one cow, then not.” Dessa circles it and writes “watch 6 AM.”',
            },
            {
              do: 'Read cow 47’s line',
              ask: 'Cow 47 was bred 25 days ago and her chart shows no heat since. What should Dessa think first?',
              replies: ['She may be pregnant, so check her', 'She is sick, so treat her', 'Her heat was missed, so breed her'],
              right: 0,
              why: 'A cow that does not return to heat after breeding may be pregnant. Heat is easy to miss, so confirm with a pregnancy check before deciding.',
            },
          ],
          record: 'In your own words: why does Dessa note the time of day she first sees standing heat?',
          after: 'The record is the tool. Heat that was seen but not written down is easy to forget by evening.',
        },
      },
      {
        say: 'Other species differ. A sow cycles every 21 days, heat lasting two or three days. A ewe is a seasonal breeder, cycling every 17 days in fall.',
        board: {
          title: 'Cycles and gestation',
          lines: [
            'Cow: cycle 21 d, gestation about 283 d',
            'Ewe: cycle 17 d (fall), gestation about 147 d',
            'Sow: cycle 21 d, gestation 114 d',
            'Hen: no heat to watch; eggs hatch in 21 d',
          ],
        },
      },
      { say: 'To get one calf a year from a cow, count back. A year is 365 days and gestation is about 283, so she has only about 82 days to be pregnant again.' },
      {
        solve: {
          title: 'The 82-day window',
          prompt: 'A cow calved on March 10. To calve again within 365 days and gestation takes 283 days, by how many days after calving must she conceive?',
          answer: 82,
          unit: 'days',
          hints: [
            'She needs one calf every 365 days. The pregnancy itself uses up part of that.',
            '365 minus the gestation length of 283 gives the days left for rest and rebreeding.',
          ],
          solution: '365 − 283 = 82 days. She must be bred and conceive within about 82 days of calving. Heat often returns 40 to 80 days after calving, so there is little room.',
          after: 'That is why a missed heat is expensive, and why the records have to be good.',
        },
      },
      {
        say: 'Breeding is natural or by artificial insemination, AI. Natural: one mature bull covers roughly 25 cows, and you feed and house him.',
        board: {
          title: 'Natural service or AI',
          lines: [
            'Bull: breeds without heat detection; costs upkeep',
            'AI: semen from top sires, no bull kept for it',
            'AI needs heat detection and a trained technician',
            'Breeding soundness exam for every bull, each year',
          ],
        },
      },
      { say: 'AI gives a small herd the world’s best sires. Semen is frozen in thin straws and stored in liquid nitrogen at minus 196 degrees Celsius.' },
      {
        check: {
          ask: 'A small herd wants calves from a top proven sire it could never afford to own. What fits best?',
          replies: ['Buy the next best bull in the county', 'Artificial insemination with frozen semen', 'Use whichever bull is nearest', 'Wait until a calf shows the traits'],
          right: 1,
          why: 'AI lets any herd use a top sire’s frozen semen without owning him. It needs good heat detection and handling, which is the cost of the benefit.',
        },
      },
      {
        lab: {
          title: 'Thawing a straw correctly',
          at: 0,
          intro: 'Come to the demonstration table. I have a practice straw and a water bath set to 95 degrees Fahrenheit. A careless thaw can ruin the sperm.',
          steps: [
            {
              do: 'Read the straw’s label',
              see: 'It shows the bull’s name, his registration number and the date it was frozen. Confirm it against the breeding plan before it leaves the tank. A wrong straw cannot be undone.',
            },
            {
              do: 'Check the water bath thermometer',
              ask: 'The bath reads 95°F, about 35°C. Why not use hot water to thaw it faster?',
              replies: ['Heat damages the sperm', 'Hot water freezes the straw', 'Cold water works better'],
              right: 0,
              why: 'Too hot kills sperm, and so does cooling them too fast after thaw. Thaw at the temperature the semen supplier lists, usually 95°F for 30 to 45 seconds.',
            },
            {
              do: 'Thaw for 30 to 45 seconds, then dry it',
              see: 'You hold the straw in the bath for 40 seconds, then wipe it dry. Water on the outside can carry cold or contamination in the gun.',
            },
            {
              do: 'Load the straw into a warm gun and shield it',
              ask: 'The barn is cold. How long can the loaded straw wait before it is used?',
              replies: ['A few minutes, kept warm and out of sunlight', 'Up to an hour in the pocket', 'All day, as long as it is dry'],
              right: 0,
              why: 'Thawed semen loses quality quickly and cold shock hurts it. A technician thaws one straw at a time and breeds within minutes.',
            },
          ],
          record: 'In your own words: list three things that can ruin a straw between the tank and the cow.',
          after: 'Good AI is mostly small careful habits. The technician’s hands matter as much as the sire’s name.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is catching heat at the right time as important as picking a good sire?',
          look: ['heat', 'ovulation', 'timing', 'pregnant'],
          model: 'The egg can be fertilized only for a few hours around ovulation. If the cow is bred at the wrong time she does not conceive, so a top sire gives nothing. Good timing turns the plan into a calf.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: know the 21-day cycle, believe standing heat, apply the AM/PM rule, and write everything down. Next time we deal with what happens after.' },
    ],
    recap: [
      'A cow cycles about every 21 days. Standing to be mounted marks true heat, and it lasts about half a day.',
      'Standing heat first seen in the morning: breed that evening. Seen in the evening: breed next morning.',
      'To keep a 12-month calving interval, a cow must conceive within about 82 days of calving.',
      'AI uses frozen semen kept at −196°C. Thaw it carefully at the supplier’s directions and breed within minutes.',
    ],
    words: [
      { term: 'estrus', means: 'heat; the time a female will accept a male' },
      { term: 'standing heat', means: 'a cow standing still to be mounted, the sure sign of estrus' },
      { term: 'ovulation', means: 'release of the egg from the ovary' },
      { term: 'gestation', means: 'the length of pregnancy; about 283 days in a cow' },
      { term: 'artificial insemination', means: 'placing semen in the female with a gun instead of by a bull' },
      { term: 'seasonal breeder', means: 'an animal like the ewe that cycles only in certain months' },
    ],
    homework: {
      deed: 'Make a heat-detection checklist for a small herd',
      how: 'On one page, write the signs of heat in order from first sign to standing heat, how often you would check each day, and the AM/PM rule. Then count from today: if a cow calves today, write the date by which she must be bred to calve again in 365 days (82 days from now).',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ansc202-3',
    title: 'Pregnancy, birth and the newborn',
    minutes: 13,
    goals: [
      'Describe the signs and stages of calving and when to call for help',
      'Care for a newborn in its first hours',
      'Work out how much colostrum a calf needs',
    ],
    steps: [
      {
        say: 'Now to the stalls, where the work shows. We start at pregnancy and end at a standing calf.',
        board: {
          title: 'ANSC 202 · Lesson 3: Birth and the newborn',
          lines: [
            'Pregnancy checks and late gestation',
            'The signs and three stages of calving',
            'When to help, and when to call the vet',
            'The newborn: breath, navel, colostrum',
          ],
        },
      },
      { say: 'A cow is pregnant about 283 days. A vet can feel it by hand at 45 to 60 days, or use ultrasound earlier.' },
      { say: 'Checking early finds open cows while you can still act.' },
      { say: 'Most of the calf’s growth happens in the last third of pregnancy. That is when the cow needs better feed, and ewes carrying twins need it most.' },
      {
        say: 'A few days before calving, she tells you. Learn the signs and you will be there for the birth, not after it.',
        board: {
          title: 'Signs calving is close',
          lines: [
            'Udder fills (“bagging up”); teats look tight',
            'Vulva swells and relaxes',
            'Muscles beside the tailhead sink and loosen',
            'She leaves the herd, restless, tail raised',
          ],
        },
      },
      {
        say: 'Calving has three stages. In stage one, contractions open the cervix. She may be restless for hours. Heifers often take longer than cows.',
        board: {
          title: 'The three stages of calving',
          lines: [
            '1. Contractions open the cervix: several hours',
            '2. Delivery: the water bag, then the calf',
            '3. The afterbirth comes out, usually within 12 hours',
            'Normal: two front feet, soles down, nose on top',
          ],
        },
      },
      { say: 'In stage two, the water bag shows, then two front feet, soles down, with the nose on top. That diving position is normal.' },
      { say: 'Anything else is a problem.' },
      {
        check: {
          ask: 'A cow has been straining hard for an hour. You see only one hoof, or you see soles up with no nose. What do you do?',
          replies: ['Wait another hour', 'Pull hard on the one leg', 'Call the vet now and keep her calm', 'Walk her around the pen'],
          right: 2,
          why: 'A single foot or wrong presentation means the calf is in a bad position and pulling can hurt both. A guideline is to call after about an hour of hard straining with no progress.',
        },
      },
      { say: 'Do not rush in. Most cows calve fine alone. Watch from a distance, and ask your vet to set your herd’s rule for when to step in.' },
      {
        lab: {
          title: 'A calf’s first hour',
          at: 1,
          intro: 'Come to the stalls. A calf was born in the night. Dessa is working through what she checks first. Let us follow along.',
          steps: [
            {
              do: 'Check the calf is breathing',
              see: 'She is wet and still on the straw. Dessa clears the mucus from the nose and tickles a straw inside it. The calf sneezes, shakes her head and takes a deep breath.',
            },
            {
              do: 'Dip the navel in iodine',
              see: 'Dessa dips the wet navel stump in 7% iodine, letting the cup surround it for a few seconds. The navel is an open door for germs, and the dip dries it out.',
            },
            {
              do: 'Check that she stands and nurses',
              ask: 'It is two hours after birth. The calf stands but has not nursed. What does Dessa do?',
              replies: ['Wait until tomorrow', 'Help her find the teat or feed colostrum now', 'Give water first'],
              right: 1,
              why: 'A calf should nurse within the first couple of hours. The gut takes in antibodies best early and loses that ability by about a day, so feed colostrum without delay.',
            },
            {
              do: 'Test the colostrum with the refractometer',
              ask: 'Colostrum with a Brix reading of 22% or above is good quality. This one reads 14%. What now?',
              replies: ['Feed it anyway, as it is her mother’s', 'Use stored better colostrum or a replacer product', 'Throw out the calf’s milk for good'],
              right: 1,
              why: 'A Brix of 22% or higher marks colostrum rich in antibodies. A weak batch gives the calf too few, so use banked good colostrum or a quality replacer.',
            },
          ],
          record: 'In your own words: write the four things Dessa does for a newborn calf, in order.',
          after: 'Five minutes of care in the first hour can decide how healthy a calf is for the first month.',
        },
      },
      {
        say: 'A calf is born with almost no antibodies. Colostrum, her mother’s first milk, carries them. The gut absorbs them only in the first hours.',
        board: {
          title: 'Colostrum rules',
          lines: [
            'Feed as soon as possible, in the first hours',
            'About 10% of birth weight in the first 12 hours',
            'Brix 22% or higher marks good colostrum',
            'About 2 lb a quart, rounded',
          ],
        },
      },
      {
        solve: {
          title: 'How much colostrum?',
          prompt: 'A Holstein heifer calf weighs 90 lb at birth. She should get about 10% of her birth weight in colostrum. If a quart of colostrum weighs about 2 lb, how many quarts is that?',
          answer: 4.5,
          tolerance: 0.1,
          unit: 'quarts',
          hints: [
            'Ten percent of 90 lb is the weight of colostrum she needs.',
            '9 lb of colostrum. Divide by 2 lb per quart.',
          ],
          solution: '10% of 90 lb = 9 lb. At about 2 lb a quart, 9 ÷ 2 = 4.5 quarts. In practice this is given in two feedings, the first as early as possible.',
          after: 'Many farms give 3 to 4 quarts at the first feeding, as early as they can, and the rest within 12 hours.',
        },
      },
      {
        say: 'A calf that gets too few antibodies has failed passive transfer. She gets sick more and dies more. It is the most preventable loss in the barn.',
      },
      {
        check: {
          ask: 'A calf is 30 hours old and has still never nursed or been fed colostrum. What is the main problem?',
          replies: ['She cannot digest milk any more', 'Her gut can no longer take in antibodies', 'She needs a vaccine first', 'She is only hungry'],
          right: 1,
          why: 'The gut absorbs antibodies whole for only about the first day. After that, colostrum still feeds her but cannot give the antibodies she lacks.',
        },
      },
      { say: 'Lambs need colostrum within the first hours too. Piglets are born in a farrowing crate, because a sow lying down can crush them.' },
      {
        explain: {
          ask: 'In your own words: why must a newborn calf get colostrum within the first hours of life?',
          look: ['colostrum', 'antibodies', 'hours', 'gut'],
          model: 'A calf is born with almost no antibodies. Colostrum carries her mother’s antibodies, and the calf’s gut can absorb them only in the first hours, closing by about a day. Without them she is open to infections.',
        },
      },
      { pause: PAUSE },
      { say: 'So: watch for the signs, let normal birth be normal, call early when it is not, and get breath, navel and colostrum done in the first hours.' },
    ],
    recap: [
      'Calving signs: a full udder, a relaxed vulva and tailhead, and a cow that leaves the herd. Normal birth is two front feet and a nose.',
      'Call the vet if there is hard straining without progress, or a wrong presentation. Do not pull hard on a single leg.',
      'Newborn: clear the nose, dip the navel in iodine, make sure she stands and nurses.',
      'A calf needs about 10% of her birth weight in good colostrum in the first 12 hours, and as early as possible.',
    ],
    words: [
      { term: 'colostrum', means: 'the first milk after birth, rich in antibodies' },
      { term: 'dystocia', means: 'a difficult birth' },
      { term: 'presentation', means: 'how the calf lies as it is born; front feet first is normal' },
      { term: 'failed passive transfer', means: 'a newborn that did not absorb enough antibodies from colostrum' },
      { term: 'Brix', means: 'a refractometer reading used to judge colostrum quality' },
      { term: 'afterbirth', means: 'the placenta, which should pass within about 12 hours' },
    ],
    homework: {
      deed: 'Write a one-page calving plan for a small herd',
      how: 'On one page, list the signs that calving is near, the three stages, the point at which you would call a vet, and the steps for a newborn calf in the first two hours. Add a line for the vet’s phone number and a place to write the colostrum amount for a calf of a weight you pick.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ansc202-4',
    title: 'Selection and building a breeding plan',
    minutes: 14,
    goals: [
      'Use records to compare animals fairly',
      'Read expected progeny differences to choose a sire',
      'Put goals, selection, mating and records into a simple breeding plan',
    ],
    steps: [
      {
        say: 'We end with the decision that started it all. Every calf in this barn was picked. Today you learn how to pick on evidence, not looks.',
        board: {
          title: 'ANSC 202 · Lesson 4: Selection and a plan',
          lines: [
            'Records: weights and fair comparisons',
            'EPDs: what a sire is expected to pass on',
            'Mating: crossbreeding and inbreeding',
            'A written plan for the herd',
          ],
        },
      },
      { say: 'Looks matter some. A cow must be sound on her feet and udder. But looks do not show milk, growth or fertility. Records do.' },
      { say: 'Start with the plan’s first question: what do you sell? Selling calves at weaning means picking differently than raising your own heifers.' },
      {
        say: 'The commonest record in beef is the weaning weight. But calves are weighed at different ages, so you adjust each to 205 days to compare them fairly.',
        board: {
          title: 'Adjusted 205-day weaning weight',
          lines: [
            'daily gain = (weaning wt − birth wt) ÷ age in days',
            'adjusted wt = daily gain × 205 + birth wt',
            'Example: birth 80, weaned 520 lb at 220 days',
            'gain = 440 ÷ 220 = 2.0 lb a day',
            '2.0 × 205 + 80 = 490 lb',
          ],
        },
      },
      {
        solve: {
          title: 'Adjust a weaning weight',
          prompt: 'A calf was 85 lb at birth and weighed 535 lb at 225 days old. What is its adjusted 205-day weaning weight? Work out daily gain first.',
          answer: 495,
          tolerance: 1,
          unit: 'lb',
          hints: [
            'Daily gain = (535 − 85) ÷ 225.',
            'Daily gain is 2.0 lb a day. Multiply by 205 and add the birth weight, 85.',
          ],
          solution: 'Daily gain = (535 − 85) ÷ 225 = 450 ÷ 225 = 2.0 lb a day. Adjusted weight = 2.0 × 205 + 85 = 410 + 85 = 495 lb.',
          after: 'Now you can set this calf beside one born three weeks later and compare them fairly.',
        },
      },
      { say: 'Real programs also correct for the age of the dam; we skip that here. Fair also means the same group: sex, season, pasture. Those are contemporaries.' },
      {
        check: {
          ask: 'A bull calf from a heifer on creek-bottom pasture weighs more than a steer calf from an older cow on poor hill ground. What is the fair comparison?',
          replies: ['The heavier calf wins, as weight is weight', 'Compare each to its own contemporary group’s average', 'The older cow’s calf wins, since she has more experience', 'Pick the calf that looks best'],
          right: 1,
          why: 'Sex, dam age and pasture all change weight. Compare each calf to its contemporaries, those raised alike, to see which really outperformed.',
        },
      },
      {
        say: 'For sires, breeders use the expected progeny difference, EPD: the sire’s expected edge in his calves, in the trait’s own units.',
        board: {
          title: 'Reading an EPD',
          lines: [
            'EPD: expected difference in the sire’s calves, in lb',
            'Weaning weight EPD +50 vs +30: 20 lb apart in his calves',
            'Birth weight EPD +4 vs +1: bigger calves at birth',
            'Accuracy: how sure the number is (higher is better)',
          ],
        },
      },
      { say: 'A calf gets half its genes from the sire, and EPDs already count that. So two sires’ EPD gap is the gap expected in their calves.' },
      {
        lab: {
          title: 'Choosing a sire from Lorne’s book',
          at: 2,
          intro: 'Come to the feed bench. Lorne keeps the herd’s record book here. We have two bulls to pick from, and a plan to pick them for.',
          steps: [
            {
              do: 'Read the plan on the first page',
              see: 'Lorne wrote: “Sell calves at weaning. Breed first-calf heifers easy.” Two goals: heavier weaning weights, and small calves at birth for the heifers.',
            },
            {
              do: 'Read bull A’s row',
              see: 'Bull A: birth weight EPD +5.5, weaning weight EPD +60. A heavy grower, but with a big calf at birth.',
            },
            {
              do: 'Read bull B’s row',
              see: 'Bull B: birth weight EPD +0.5, weaning weight EPD +38. Smaller calves, a decent gain.',
            },
            {
              do: 'Choose a sire for the heifers',
              ask: 'The first-calf heifers must calve easily. Which bull does Lorne use on them?',
              replies: ['Bull A, since he grows fastest', 'Bull B, with the low birth weight EPD', 'Either one, since EPDs do not matter'],
              right: 1,
              why: 'A big calf makes a hard birth for a young heifer. Bull B’s low birth weight EPD fits the heifers’ goal, and his weaning weight is still good.',
            },
            {
              do: 'Choose a sire for the mature cows',
              ask: 'Mature cows calve easily. They are sold at weaning. What might Lorne say now?',
              replies: ['Bull A could pay, since big cows handle his calves', 'Neither, since mature cows do not need a sire', 'Bull B, because every cow gets the same bull'],
              right: 0,
              why: 'Mature cows are less at risk for large calves. The plan values weaning weight, so Bull A’s edge can pay there. A good plan matches the bull to the group.',
            },
          ],
          record: 'In your own words: why should the same bull not be used on every cow in the herd?',
          after: 'The best bull is the one that fits the plan. Records are what make that choice possible.',
        },
      },
      {
        solve: {
          title: 'Comparing two sires',
          prompt: 'Sire A has a weaning weight EPD of +52 lb and Sire B has +34 lb. Mated to similar cows, how many pounds heavier at weaning should Sire A’s calves be, on average?',
          answer: 18,
          unit: 'lb',
          hints: [
            'EPDs are already the expected difference in the sire’s calves.',
            'Subtract: 52 − 34.',
          ],
          solution: 'The difference in EPDs is the expected difference in progeny: 52 − 34 = 18 lb. Averaged over many calves; any one calf may differ.',
          after: 'That is an average over a calf crop. One calf can come in above or below.',
        },
      },
      {
        say: 'Selection picks parents; mating pairs them. Inbreeding, mating relatives, makes gene pairs alike, so recessives show up and animals do worse.',
        board: {
          title: 'Mating systems',
          lines: [
            'Inbreeding: relatives mated; performance often drops',
            'Crossbreeding: two breeds mated; hybrid vigor (heterosis)',
            'Heterosis is biggest for low-heritability traits',
            'like fertility, calf survival and cow longevity',
          ],
        },
      },
      { say: 'Crossbreeding goes the other way. Two-breed offspring often beat their parents’ average in fertility, calf survival and cow longevity.' },
      {
        check: {
          ask: 'A herd has poor fertility and calf survival, both low-heritability traits. Which tool gives the quickest gain?',
          replies: ['Selecting hard for fertility alone', 'Crossbreeding for hybrid vigor', 'Inbreeding the best cows', 'Waiting for luck'],
          right: 1,
          why: 'Low-heritability traits improve slowly by selection but show the most heterosis in crosses. A planned crossbreeding system uses that quickly.',
        },
      },
      {
        say: 'Finally the plan. Write it down, so it survives a bad year. It has a few parts, and each one is a short list.',
        board: {
          title: 'A simple breeding plan',
          lines: [
            '1. Goal: what you sell, and the traits that earn it',
            '2. Records: birth, weaning, breeding dates, pregnancy check',
            '3. Selection: keep by records and EPDs, cull open cows',
            '4. Mating: which sire for which group',
            '5. A set breeding season, 60 to 75 days',
          ],
        },
      },
      { say: 'A set breeding season gives calves of even age and size. Cows open at the pregnancy check are culled, which slowly raises herd fertility.' },
      {
        explain: {
          ask: 'In your own words: why is a bull picked by EPDs and records a better bet than a bull picked because he looks impressive?',
          look: ['records', 'EPD', 'trait', 'calves'],
          model: 'Looks do not show how well his calves will grow, calve or breed. EPDs and records measure those traits against other bulls, so they predict his calves far better than appearance does.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole arc: genes, timing, birth and now the plan. Break any one link and the herd stalls, so keep the book honest.' },
    ],
    recap: [
      'Compare animals fairly: adjust weaning weight to 205 days and compare within a contemporary group.',
      'An EPD is a sire’s expected difference in his calves. The gap between two sires’ EPDs is the gap you expect in their calves.',
      'Match the bull to the group: low birth weight EPDs for heifers, more growth where calving is easy.',
      'Crossbreeding lifts low-heritability traits through hybrid vigor; inbreeding tends to lower performance. Write the plan down.',
    ],
    words: [
      { term: 'EPD', means: 'expected progeny difference; a sire’s expected edge in his calves, in the trait’s units' },
      { term: 'contemporary group', means: 'animals of the same sex, age and management, compared fairly with each other' },
      { term: 'adjusted weight', means: 'a weight corrected to a standard age, such as 205 days' },
      { term: 'heterosis', means: 'hybrid vigor; crossbred offspring doing better than their parents’ average' },
      { term: 'inbreeding', means: 'mating relatives, which tends to lower performance' },
      { term: 'cull', means: 'to remove an animal from the breeding herd, such as an open cow' },
    ],
    homework: {
      deed: 'Write a one-page breeding plan for an imaginary herd',
      how: 'Pick a herd of 20 cows and what it sells. Write the goal, three traits to record, how you would pick a bull (name the EPDs you would look at and why), and the length of the breeding season. Then adjust one calf’s weaning weight to 205 days using made-up numbers and show the steps.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A black bull (Bb) is bred to a red cow (bb). What share of the calves are expected to be red?',
    replies: ['None', 'One quarter', 'All of them', 'One half'],
    right: 3,
    why: 'The cow always gives b. The bull gives B or b equally, so half the calves are Bb (black) and half bb (red).',
  },
  {
    ask: 'A trait has a heritability of 0.10. What does that tell a breeder?',
    replies: [
      'Most of the differences between animals are environment, so selection will be slow',
      'Genes do not matter for the trait',
      'The trait cannot be improved at all',
      'Selection will make it improve very fast',
    ],
    right: 0,
    why: 'Low heritability means most of the differences come from environment. Selection still works, but slowly, and management matters most.',
  },
  {
    ask: 'A herd averages 600 lb at weaning. The parents kept average 680 lb. The trait has h² = 0.30. What is the expected next crop average?',
    replies: ['680 lb', '624 lb', '640 lb', '608 lb'],
    right: 1,
    why: 'S = 680 − 600 = 80. R = 0.30 × 80 = 24. The next crop averages 600 + 24 = 624 lb.',
  },
  {
    ask: 'A cow is first seen standing in heat at 7 PM. When should she be bred, by the AM/PM rule?',
    replies: ['At once', 'In 24 hours', 'The next morning', 'The same night at midnight'],
    right: 2,
    why: 'First seen standing in the evening, breed the next morning. The egg is released after heat ends, so waiting a little lines up the sperm.',
  },
  {
    ask: 'Which sign marks true heat in a cow?',
    replies: ['Sniffing other cows', 'Bellowing', 'Mounting other cows', 'Standing still when mounted'],
    right: 3,
    why: 'Standing to be mounted is the sure sign. The others come before it and show only that heat is close.',
  },
  {
    ask: 'Why is frozen semen thawed at the supplier’s directed temperature and used within minutes?',
    replies: [
      'To save the cost of water',
      'Heat or cold shock and time damage the sperm',
      'Cold semen is more fertile',
      'The straw would melt',
    ],
    right: 1,
    why: 'Sperm are damaged by thawing too hot or cooling too fast, and quality falls as the straw sits. Thaw as directed and breed within minutes.',
  },
  {
    ask: 'A heifer has strained hard for an hour. You see one front hoof only. What is the best next step?',
    replies: ['Pull firmly on the hoof with a chain', 'Wait until morning', 'Call the vet now', 'Give her more feed'],
    right: 2,
    why: 'One foot means the calf is not presented normally. Pulling can injure both, so call help early.',
  },
  {
    ask: 'When is a calf’s gut best able to absorb antibodies from colostrum?',
    replies: ['In the first hours of life', 'At about 48 hours', 'At one week', 'It is the same at any age'],
    right: 0,
    why: 'Antibody absorption is best in the first hours and has closed by about a day. Feed colostrum early.',
  },
  {
    ask: 'Two bulls have weaning weight EPDs of +45 and +28. About how much heavier at weaning will the first bull’s calves be?',
    replies: ['45 lb', '73 lb', '17 lb', '28 lb'],
    right: 2,
    why: 'EPDs show the expected difference in progeny. The gap is 45 − 28 = 17 lb on average.',
  },
  {
    ask: 'A herd wants better calf survival and fertility, both low-heritability. Which approach adds the most, fastest?',
    replies: ['Inbreeding the best cows', 'Picking by looks', 'Selecting on weaning weight', 'A crossbreeding system for hybrid vigor'],
    right: 3,
    why: 'Heterosis is largest for low-heritability traits like fertility and survival, so crossing breeds helps quickly where selection moves slowly.',
  },
];

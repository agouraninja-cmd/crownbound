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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ansc202-5',
    title: 'Counting the calendar: due dates and breeding seasons',
    minutes: 12,
    goals: [
      'Work out a due date from a breeding date and a species’ gestation',
      'Lay out a breeding season and the calving season it produces',
      'Calculate days open and a calving interval, and spot a late cow',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2. In Unit 1 you learned the biology. Now you use it on real dates, because breeding is a calendar job as much as a genetics one.',
        board: {
          title: 'ANSC 202 · Lesson 5: Counting the calendar',
          lines: [
            'Due date = breeding date + gestation',
            'A breeding season makes a calving season',
            'Days open and the calving interval',
            'Check every date twice',
          ],
        },
      },
      { say: 'Dessa keeps a wall calendar by the stalls, and Lorne copies it into his book every evening. A wrong date in either one costs a calf a good start.' },
      { say: 'Why bother with the calendar? Because the right night to be in the barn depends on one date, and a date is only as good as the count behind it.' },
      {
        say: 'You met these gestation lengths in Lesson 2. Keep them near, because every due date starts here.',
        board: {
          title: 'Gestation, to the nearest day',
          lines: [
            'Cow: about 283 days',
            'Ewe: about 147 days',
            'Sow: 114 days (3 months, 3 weeks, 3 days)',
            'Individuals run a few days either way',
          ],
        },
      },
      { say: 'Count forward from the breeding date, not the heat date before it and not the pregnancy check. Add the days, then land on a calendar date.' },
      { say: 'Do it in chunks: count to the end of the month, then add whole months, then the leftover days. Slow and boring is how errors get caught.' },
      {
        solve: {
          title: 'Find the due date',
          prompt: 'A cow is bred on June 1. Gestation is 283 days, and the next February has 28 days. On what date is she due? Type month and day, like Mar 11.',
          answer: 'Mar 11',
          accept: ['March 11', 'Mar. 11', 'March 11th'],
          hints: [
            'June 1 to June 30 is 29 days. Then add the full months July, August and so on, and keep a running total.',
            'The total reaches 272 at the end of February. 283 − 272 = 11 more days into March.',
          ],
          solution: 'Running total from June 1: Jun 29, Jul 60, Aug 91, Sep 121, Oct 152, Nov 182, Dec 213, Jan 244, Feb 272. 283 − 272 = 11, so March 11.',
          after: 'Good. In practice you round it to a window of about a week either side and watch her from a few days before.',
        },
      },
      { say: 'Check it a second way: count backward from the due date. If you do not land on June 1, one of the two counts is wrong.' },
      {
        check: {
          ask: 'A ewe is bred on September 15. Gestation is about 147 days. When is she due?',
          replies: ['February 9', 'January 20', 'March 1', 'December 10'],
          right: 0,
          why: 'September 15 to the end of September is 15 days. Then Oct 46, Nov 76, Dec 107, Jan 138. Nine more days is February 9.',
        },
      },
      { say: 'Sheep and pigs work the same way, only the number changes. Pick the right gestation for the species before you count anything.' },
      {
        say: 'Now the season. A herd is not bred on one day. A 63-day season is three 21-day heat cycles, so a cow that misses twice still gets a third try.',
        board: {
          title: 'Season in, season out',
          lines: [
            'Bulls in May 1, bulls out about July 3 (63 days)',
            'First calves due about Feb 8',
            'Last calves due about April 12',
            'Calving season = breeding season, shifted 283 days',
          ],
        },
      },
      { say: 'This is why the breeding season is short. A tight calving season means calves of even age and size, and one busy month to staff for instead of six.' },
      {
        lab: {
          title: 'Laying out a season on the calendar',
          at: 0,
          intro: 'Come to the demonstration table. Lorne left the year’s calendar pinned flat. We are going to plan a season from the bull’s turn-out date.',
          steps: [
            {
              do: 'Mark the day the bull goes in: May 1',
              see: 'You put a red tag on May 1. Every cow that settles on day one is due 283 days later. Lorne writes “283” on a slip of paper and tapes it beside the tag.',
            },
            {
              do: 'Count 283 days forward from May 1',
              ask: 'A cow that conceives the very first day, May 1, is due about when?',
              replies: ['February 8', 'February 18', 'January 29'],
              right: 0,
              why: 'May 1 plus 283 days: Jun 30 is 60, Aug 31 is 122, Oct 31 is 183, Dec 31 is 244, Jan 31 is 275, and 8 more days is February 8.',
            },
            {
              do: 'Mark the last day for a 63-day season',
              see: 'You count 63 days from May 1 and land on July 3. The bull comes out. A cow bred on July 2 will be due about 283 days later, in the second week of April.',
            },
            {
              do: 'Check a cow that calved on April 5',
              ask: 'She conceived about June 26, near the end of the 63 days. What does that say about her?',
              replies: ['She conceived late, so she is in the last third of the season', 'She was bred at the first heat', 'Nothing, since calves come when they want'],
              right: 0,
              why: 'A calf born long after the first due dates means a late conception, often after several missed cycles. Late cows tend to stay late next year, so note her.',
            },
          ],
          record: 'In your own words: how do you find the last day of the calving season from the bull’s turn-out date?',
          after: 'Plan the season on the calendar first. Everything else follows it: the staffing, the feed and the vet visits.',
        },
      },
      {
        say: 'A herd’s dates belong on one page, as a table, so any hand on the farm can see where each cow stands.',
        board: {
          title: 'Dates to write down for each cow',
          lines: [
            'Cow ID and the sire used',
            'Bred date (bred + 283 = due date)',
            'Calved date and the calf’s ID',
            'Pregnancy check date and result',
          ],
        },
      },
      { say: 'Two numbers tell you how a cow is doing. Days open is the time from calving to her next conception. The calving interval is days open plus gestation.' },
      {
        solve: {
          title: 'A cow’s calving interval',
          prompt: 'A cow calved on February 20 and conceived on June 10 of the same year, which has 365 days. How many days is her calving interval? Count her days open first, then add 283.',
          answer: 393,
          unit: 'days',
          hints: [
            'Days open: from February 20 to June 10. Feb 8, Mar 39, Apr 69, May 100, then 10 more.',
            'Days open is 110. Add the 283 days of gestation.',
          ],
          solution: 'Days open: 8 + 31 + 30 + 31 + 10 = 110. Calving interval = 110 + 283 = 393 days. That is 28 days past a year.',
          after: 'A 393-day interval means her calves come a month later each year. Two years of that and she drops out of the season.',
        },
      },
      { say: 'A cow that is open is not pregnant. Every extra day she stays open is feed eaten for no calf, which is why days open matters to the budget.' },
      {
        check: {
          ask: 'A cow’s days open is 110. Her herd wants a 365-day calving interval. What was the longest days open that would have kept her on track?',
          replies: ['62 days', '110 days', '82 days', '283 days'],
          right: 2,
          why: '365 − 283 = 82 days. She had to conceive within 82 days of calving. At 110 she was 28 days over.',
        },
      },
      {
        check: {
          ask: 'A new hire counts gestation as “9 months, so 270 days.” What does that do to the due dates?',
          replies: ['Nothing, 270 is close enough', 'They come about 2 weeks too early', 'They come about 2 weeks too late', 'It only matters for ewes'],
          right: 1,
          why: 'A cow carries about 283 days, 13 more than 270. Due dates 13 days early send the crew out too soon and lead to a wrong idea of who is late.',
        },
      },
      { say: 'Round-number thinking costs money. Use the real figures every time, and write down which gestation you used so the next person can check you.' },
      {
        note: {
          prompt: 'Write the steps you follow to find a due date, and one mistake you will check for each time.',
          example: '1. Start at the breeding date. 2. Count to month end, then whole months. 3. Land on a date. Check: used 283, not 9 months.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson we stay in practice with crosses and odds on harder cases. For now, pick up a pencil: dates are an easy place to be sure of yourself.' },
    ],
    recap: [
      'Due date = breeding date + gestation (cow about 283 days, ewe about 147, sow 114). Count in chunks and land on a date.',
      'A 63-day breeding season is three heat cycles. The calving season is the breeding season moved forward by the gestation.',
      'Days open runs from calving to conception. Calving interval = days open + 283. To stay at 365 days she must conceive within 82.',
      'Check every date twice, and use the day count, not “nine months.”',
    ],
    words: [
      { term: 'days open', means: 'the days from a cow’s calving to her next conception' },
      { term: 'calving interval', means: 'the days between one calving and the next; days open plus gestation' },
      { term: 'breeding season', means: 'the set stretch of days when females are bred, often 60 to 75' },
      { term: 'turn-out', means: 'the day the bulls are put in with the cows' },
    ],
    homework: {
      deed: 'Build a breeding and calving calendar on paper or a sheet',
      how: '1. Pick a start date for a 63-day breeding season. 2. Work out the first and last due dates for cows (283 days) and for ewes (147 days). 3. In Google Sheets or Excel, type a bred date in a cell and a formula that adds 283 to it to give the due date. 4. Check three dates by hand against the sheet. Save the file or take a photo of your paper.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ansc202-6',
    title: 'Crosses and carrier odds on harder cases',
    minutes: 12,
    goals: [
      'Work out the odds for two traits at once',
      'Find the chance that a black calf from two carriers is itself a carrier',
      'Judge how much evidence a test mating needs before a bull is called clean',
    ],
    steps: [
      {
        say: 'In Unit 1 you ran a single-trait cross. Today the cases get harder, the way they do in a real herd, where nobody hands you the parents’ genotypes.',
        board: {
          title: 'ANSC 202 · Lesson 6: Crosses and carrier odds',
          lines: [
            'Two traits at once: coat and horns',
            'Carrier odds, given what you can see',
            'Test matings: how many calves is enough?',
            'Odds are for the long run',
          ],
        },
      },
      { say: 'Same two traits as before: black B over red b, polled P over horned p. They sit on different chromosomes, so they sort independently.' },
      { say: 'Quick reminder: a dominant allele shows with one copy, a recessive needs two. That is all this lesson rests on.' },
      {
        say: 'Cross two double carriers, Bb Pp. Each parent makes four gametes, BP, Bp, bP and bp, in equal shares, so the square has sixteen boxes.',
        board: {
          title: 'Bb Pp × Bb Pp: the 16 boxes',
          lines: [
            'Black and polled: 9 of 16',
            'Black and horned: 3 of 16',
            'Red and polled: 3 of 16',
            'Red and horned: 1 of 16',
          ],
        },
      },
      { say: 'Check the total: 9 plus 3 plus 3 plus 1 is 16. Always add your boxes up. If they do not make the whole, you dropped one.' },
      {
        solve: {
          title: 'How many red polled calves?',
          prompt: 'Two Bb Pp cattle are mated and have 48 calves over several years. Using the 9 : 3 : 3 : 1 ratio, how many red polled calves would you expect?',
          answer: 9,
          unit: 'calves',
          hints: [
            'Red and polled is one of the four groups, and the ratio says its share.',
            'Red and polled is 3 of 16. Find 3 ÷ 16 of 48.',
          ],
          solution: '3 ÷ 16 × 48 = 9 calves. Expected counts are averages: the real number in any one herd can easily be a few higher or lower.',
          after: 'Right. Expect swings. A herd that gets 6 or 12 is not breaking any rule.',
        },
      },
      { say: 'Notice the problem used the ratio, not a drawing. Once you trust the square you can use 9 : 3 : 3 : 1 directly.' },
      {
        say: 'Now the question breeders really ask. A calf is black. Its parents were both Bb. Is it a carrier of red?',
        board: {
          title: 'Black calf, two carrier parents',
          lines: [
            'Bb × Bb gives BB, Bb, Bb, bb',
            'Red (bb) is ruled out: the calf is black',
            'That leaves 3 black outcomes: BB, Bb, Bb',
            'Carrier odds: 2 of 3, or about 67%',
          ],
        },
      },
      { say: 'Why 3 outcomes, not 4? You can see the calf is black. Information you already have changes the odds, and that is how carrier reasoning works.' },
      {
        check: {
          ask: 'A red calf is born to two black parents. What is the chance the NEXT calf from that same pair is red?',
          replies: ['Zero, since they just had one', 'One quarter, as every calf is a fresh draw', 'One half, to even things out', 'Three quarters'],
          right: 1,
          why: 'Each calf is an independent draw. The parents are both Bb, so each calf has a 1 in 4 chance of being red, whatever came before.',
        },
      },
      { say: 'Odds have no memory. Gamblers forget that, and so do breeders. Every calf is a fresh draw from the same four boxes.' },
      {
        say: 'Now the bull you bought. He is black, but his pedigree is silent. BB or Bb? A test mating to red cows can tell, since they can only give b.',
        board: {
          title: 'Test mating to red (bb) cows',
          lines: [
            'BB bull: every calf is black',
            'Bb bull: each calf is black or red, half and half',
            'One red calf proves he is Bb',
            'No red calves proves nothing yet: it only builds odds',
          ],
        },
      },
      {
        lab: {
          title: 'How many calves clear a bull?',
          at: 0,
          intro: 'Back to the demonstration table. Our black bull has a mystery pedigree. We will test him on red cows with the token bags.',
          steps: [
            {
              do: 'Bag one: only B tokens (BB). Bag two: half B, half b (Bb)',
              see: 'Two bags stand for the two possible bulls. The cows’ bag holds only b tokens. A calf is one draw from the bull’s bag plus one b.',
            },
            {
              do: 'Draw four calves from the Bb bag',
              ask: 'What is the chance a Bb bull sires four black calves in a row from red cows?',
              replies: ['1 in 4', '1 in 16', '1 in 2'],
              right: 1,
              why: 'Each calf is black half the time. Four in a row is ½ × ½ × ½ × ½ = 1/16, about 6 percent.',
            },
            {
              do: 'Draw five more and tally',
              see: 'You get black, black, red. The third calf settles it: a red calf can only come from a Bb bull. He is a carrier, and Lorne marks his page.',
            },
            {
              do: 'Decide what a clean test needs',
              ask: 'A bull sires eight black calves from red cows. Is he proven BB?',
              replies: ['Yes, with certainty', 'Not with certainty, but the odds are strong: a Bb bull would do this about 1 time in 256', 'No, eight is too few to say anything'],
              right: 1,
              why: 'Eight black calves is ½⁸ = 1 in 256 for a Bb bull. Not a proof, but strong evidence. A DNA test is the sure way and is widely sold now.',
            },
          ],
          record: 'In your own words: why can a test mating show a bull is a carrier but never fully prove he is clean?',
          after: 'Now a DNA test does that job in days. The odds still matter for old records and for traits no test covers.',
        },
      },
      { say: 'Farms do this less now. A cheap DNA test on a hair sample answers the question for common traits. The odds still help you read old records.' },
      {
        check: {
          ask: 'A black bull is bred to red (bb) cows and sires one red calf. What does that single calf prove about him?',
          replies: ['Nothing, since one calf is chance', 'He carries b, so he is Bb: any red calf proves it', 'He is BB', 'He needs five more calves to be sure'],
          right: 1,
          why: 'Red calves are bb. A cow bb gives b, so the other b came from him. One red calf from red cows is enough to prove he is Bb.',
        },
      },
      { say: 'One more habit: when a recessive defect matters, ask the seller for the bull’s test result in writing before you buy him.' },
      {
        explain: {
          ask: 'In your own words: why does having a clean test result on two or three calves not prove a bull is free of a recessive?',
          look: ['odds', 'calves', 'carrier', 'recessive'],
          model: 'Each calf is a chance draw, so a carrier can go several calves without showing the trait. Only a red calf proves it. The more clean calves, the less likely he is a carrier, but a few calves leave real odds that he is.',
        },
      },
      { pause: PAUSE },
      { say: 'Hold both ideas: odds are exact, and herds are small. Be sure of the arithmetic and humble about any one season’s calves.' },
    ],
    recap: [
      'Two independent one-gene traits cross in a 16-box square: 9 : 3 : 3 : 1 for double carriers. Add the boxes to check.',
      'Each calf is an independent draw. A red calf last year does not change this year’s odds.',
      'A black calf of two Bb parents is a carrier 2 times in 3, because red is ruled out.',
      'A test mating can prove a carrier with one red calf, but clean results only build odds; a DNA test is the sure way.',
    ],
    words: [
      { term: 'gamete', means: 'a sperm or egg, carrying one allele of each gene' },
      { term: 'independent assortment', means: 'genes on different chromosomes sort separately, as for coat and horns' },
      { term: 'test mating', means: 'breeding an animal of unknown genotype to ones that show the trait, to reveal what he carries' },
      { term: 'carrier', means: 'an animal with one copy of a recessive allele, not showing it' },
    ],
    homework: {
      deed: 'Solve and photograph five cross problems with your working',
      how: '1. On paper, write five crosses: Bb × Bb, Bb Pp × Bb Pp, Bb × bb, Pp × pp and a test mating of a black bull to red cows. 2. For each, draw the square and write the expected share of every outcome. 3. For the double cross, check your boxes total 16. 4. For the test mating, work out the chance of six black calves in a row if he is Bb. Photograph the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ansc202-7',
    title: 'Response to selection: both parents, and the interval',
    minutes: 13,
    goals: [
      'Average the selection edge of sires and dams to predict the next crop',
      'Turn a gain per generation into a gain per year',
      'Explain the cost of selecting too few animals too hard',
    ],
    steps: [
      {
        say: 'Lesson 1 gave you R = h² × S, a tidy case. Real herds select sires and dams differently, and a generation takes years. Now we use it properly.',
        board: {
          title: 'ANSC 202 · Lesson 7: Response to selection',
          lines: [
            'S = average of the sires’ and dams’ edge',
            'R = h² × S, the gain per generation',
            'Gain per year = R ÷ generation interval',
            'Selection intensity and its limits',
          ],
        },
      },
      { say: 'Think of selection as a filter. The harder you filter, the bigger the edge, but it works only on traits that parents can pass down.' },
      { say: 'A calf gets half its genes from each parent. So the edge of the sires and the edge of the dams both count, each for half.' },
      {
        say: 'Find each side’s edge by taking the selected group’s average minus the whole herd’s. Then average the two edges for the overall S.',
        board: {
          title: 'Worked case: yearling weight',
          lines: [
            'Herd average: 800 lb, h² = 0.40',
            'Selected sires average 880: sire edge 80',
            'Selected dams average 820: dam edge 20',
            'S = (80 + 20) ÷ 2 = 50',
            'R = 0.40 × 50 = 20 lb',
          ],
        },
      },
      { say: 'Walk the board with me: two edges, one average, then h² scales it down. End with a pound figure you can sanity-check.' },
      {
        solve: {
          title: 'Your turn: the next crop',
          prompt: 'Herd average weaning weight is 500 lb, with `h² = 0.30`. Selected sires average 580 lb. Selected dams average 520 lb. By how many pounds should the next calf crop improve?',
          answer: 15,
          unit: 'lb',
          hints: [
            'Sire edge is 580 − 500. Dam edge is 520 − 500. Average the two to get S.',
            'S = (80 + 20) ÷ 2 = 50. Now multiply by 0.30.',
          ],
          solution: 'Sire edge 80, dam edge 20. S = (80 + 20) ÷ 2 = 50 lb. R = 0.30 × 50 = 15 lb. The next crop should average about 515 lb.',
          after: 'Notice how little the cows’ edge added. Bulls usually carry most of the progress, because you pick them from a far bigger pool.',
        },
      },
      { say: 'Two quick checks on any answer: R must be smaller than S, since h² is under 1, and here it cannot be negative, because you kept the better animals.' },
      { say: 'That is the gain per generation. But a cattle generation is long: heifers first calve at about two, and bulls and cows stay for several years.' },
      {
        say: 'The average age of the parents when their calves are born is the generation interval, L. For beef cattle it is typically around four to six years.',
        board: {
          title: 'Gain per year',
          lines: [
            'Generation interval L: parents’ average age at birth',
            'Beef cattle: roughly 4 to 6 years',
            'Gain per year = R ÷ L',
            'Shorter L, faster gain: younger parents, AI sires',
          ],
        },
      },
      { say: 'A heifer bred young and a young AI sire both cut the interval. Both are management choices, not luck.' },
      {
        solve: {
          title: 'Gain per year',
          prompt: 'A herd gains 20 lb in yearling weight per generation. Its generation interval is 5 years. How many pounds a year is that, on average?',
          answer: 4,
          unit: 'lb a year',
          hints: [
            'You want the gain spread over the years a generation takes.',
            'Divide the 20 lb per generation by 5 years.',
          ],
          solution: '20 ÷ 5 = 4 lb a year. If AI sires cut the interval to 4 years the gain would be 5 lb a year, from the same selection.',
          after: 'It looks small. But four pounds a year is forty pounds in a decade, for free, with no extra feed.',
        },
      },
      { say: 'Four pounds a year sounds small, but it adds up like interest. It is why breeders keep careful records for decades.' },
      {
        check: {
          ask: 'Two herds have the same R per generation. Herd A has L = 6 years and herd B has L = 4. Which improves faster per year?',
          replies: ['Herd A, because it waits longer', 'They gain the same', 'Herd B, since gain per year is R ÷ L', 'It cannot be known'],
          right: 2,
          why: 'Same R spread over fewer years is more per year. B gains R/4 a year and A gains R/6.',
        },
      },
      {
        say: 'Why not pick only the very best one animal? Because a tiny parent group means everyone ends up related. Inbreeding creeps up, and the gains stop.',
        board: {
          title: 'The cost of picking too few',
          lines: [
            'Fewer parents, bigger edge, bigger R',
            'But relatives mate, so inbreeding rises',
            'Inbred calves tend to be weaker and less fertile',
            'Keep enough unrelated sires and dams',
          ],
        },
      },
      { say: 'There is no magic number of sires. A common guide is to use several unrelated sires over the years and avoid mating close relatives.' },
      {
        check: {
          ask: 'A breeder keeps one bull for the whole herd for ten years to “lock in” his genes. What is the risk?',
          replies: [
            'His daughters get mated back to him, so inbreeding builds',
            'Calves will be too uniform to sell',
            'The herd will lose its heritability',
            'There is no risk, since he is the best',
          ],
          right: 0,
          why: 'After a few years his daughters are in the herd. Mating them to him is close inbreeding, which tends to lower fertility and vigor. Rotate sires.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do bulls, not cows, usually drive most of a herd’s genetic progress?',
          look: ['bulls', 'selected', 'calves', 'cows'],
          model: 'One bull sires many calves, and you can choose him from a huge pool and push the edge high. Each cow has only about one calf a year and most heifers must be kept to keep the herd going, so little selection is possible on the cow side.',
        },
      },
      { pause: PAUSE },
      { say: 'So, in practice: pick sires hard, pick dams where you can, keep the interval short, and keep your sires unrelated enough that the gains last.' },
    ],
    recap: [
      'For the next crop, find each side’s edge, average the two to get S, and apply R = h² × S.',
      'Gain per year = R ÷ the generation interval. Beef cattle take roughly 4 to 6 years a generation.',
      'A shorter interval, from younger parents or AI sires, makes the same selection pay faster.',
      'Selecting too few parents too hard raises inbreeding. Rotate unrelated sires.',
    ],
    words: [
      { term: 'generation interval', means: 'the average age of parents when their calves are born' },
      { term: 'selection intensity', means: 'how hard you select; how far above average the kept parents are' },
      { term: 'response to selection', means: 'the expected gain in the next generation, R' },
      { term: 'genetic progress', means: 'the steady improvement of a herd’s average genes' },
    ],
    homework: {
      deed: 'Predict a herd’s progress from made-up records',
      how: '1. Invent a herd of 30 cows with an average of 550 lb weaning weight. 2. Pick a trait’s heritability from a university extension fact sheet and write down the source. 3. Choose sire and dam averages and work out S, R and the gain per year for a 5-year interval. 4. Write one sentence on what you would do to make the gain faster without raising inbreeding. Save a photo or file.',
      link: 'https://beefimprovement.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ansc202-8',
    title: 'Reading records: ratios, EPD trade-offs and bad data',
    minutes: 13,
    goals: [
      'Calculate a weaning ratio and use it to rank calves in one group',
      'Balance an EPD choice that helps one trait and hurts another',
      'Spot the errors that make a record page unreliable',
    ],
    steps: [
      {
        say: 'Records only help if you can read them and trust them. Lorne says half his job is catching a bad number before it picks a bad bull.',
        board: {
          title: 'ANSC 202 · Lesson 8: Reading records',
          lines: [
            'Ratio: a calf against its own group',
            'EPD trade-offs: growth against birth weight',
            'Checking the page for bad data',
            'A number you cannot trust is worse than none',
          ],
        },
      },
      { say: 'Ratio first, because it is simple: how far above or below the pack is this calf? Then we turn to the sires.' },
      { say: 'In Lesson 4 you adjusted weaning weights to 205 days and compared calves in a contemporary group. Today you finish that job with a ratio.' },
      {
        say: 'A ratio says how a calf did against its group. Divide the calf’s adjusted weight by the group’s average and multiply by 100. 100 is average.',
        board: {
          title: 'Weaning ratio',
          lines: [
            'ratio = calf’s adjusted wt ÷ group average × 100',
            'Group average 500 lb; this calf 540 lb',
            '540 ÷ 500 × 100 = 108',
            '108: eight percent above his group',
          ],
        },
      },
      {
        solve: {
          title: 'Rank the calf',
          prompt: 'A heifer calf has an adjusted 205-day weight of 480 lb. Her contemporary group averages 500 lb. What is her weaning ratio? Round to the nearest whole number.',
          answer: 96,
          tolerance: 0.5,
          hints: [
            'Divide her weight by the group average, then multiply by 100.',
            '480 ÷ 500 = 0.96.',
          ],
          solution: '480 ÷ 500 × 100 = 96. She is four percent under her group, so as a replacement heifer she is below average on this trait.',
          after: 'Below 100 is not shameful once in a while. A ratio under 100 year after year is what to watch.',
        },
      },
      { say: 'Ratios help rank replacement heifers and bull calves. Keep the best ratios, but still look at feet, udder and temperament in person.' },
      { say: 'Ratios compare within a group only. A ratio of 108 in a group of poor calves and 108 in a group of great ones are not the same calf. Never mix groups.' },
      {
        say: 'EPDs let you compare sires across herds. But traits pull against each other: big growth tends to come with bigger birth weights and harder calvings.',
        board: {
          title: 'The growth and birth trade-off',
          lines: [
            'Weaning weight EPD up: heavier calves at weaning',
            'Birth weight EPD up: heavier calves at birth',
            'Heavy births raise calving trouble, most in heifers',
            'Choose to the use: a bull for heifers is not a bull for cows',
          ],
        },
      },
      {
        lab: {
          title: 'Choosing between two sires',
          at: 2,
          intro: 'Come to the feed bench. Lorne has two bulls on his list, and a heifer group and a cow group. One bull will not fit both.',
          steps: [
            {
              do: 'Read Bull A’s EPDs: birth weight +1.0, weaning weight +40',
              see: 'A small-calf bull with strong growth. Lorne writes “heifers?” beside his name.',
            },
            {
              do: 'Read Bull B’s EPDs: birth weight +5.0, weaning weight +62',
              see: 'A bigger-calf bull with more growth. He would add about 22 more pounds at weaning than A, but calves about 4 lb heavier at birth.',
            },
            {
              do: 'Decide for the heifers, first-calf mothers',
              ask: 'Which bull do you use on the first-calf heifers?',
              replies: ['Bull A, since birth size matters most for heifers', 'Bull B, since growth is worth more', 'Either, as EPDs are only guesses'],
              right: 0,
              why: 'First-calf heifers are small and least able to deliver a large calf. A lower birth weight EPD cuts calving trouble. The extra growth comes later with cows.',
            },
            {
              do: 'Decide for mature cows with an easy calving history',
              ask: 'Which bull suits the mature cows better, if the herd sells calves at weaning?',
              replies: ['Bull A, always', 'Bull B, as the cows can handle bigger calves and the extra growth is paid for', 'Neither'],
              right: 1,
              why: 'Mature cows calve bigger calves more easily, and the 22 extra lb at weaning is sold. The risk is still checked in the calving record.',
            },
          ],
          record: 'In your own words: why is one bull not the right pick for every group in the same herd?',
          after: 'Match the bull to the group. That is the whole skill: a number is only good or bad for a purpose.',
        },
      },
      { say: 'Each EPD comes with an accuracy figure. Low accuracy, as on a young bull, means the number may move as more of his calves are recorded.' },
      {
        check: {
          ask: 'Sire X has weaning weight EPD +50 and sire Y has +34. All else equal, how much heavier will X’s calves be at weaning, on average?',
          replies: ['84 lb', '16 lb', '50 lb', '8 lb'],
          right: 1,
          why: 'EPDs are differences. The gap between two sires is the expected gap in their calves: 50 − 34 = 16 lb.',
        },
      },
      {
        say: 'Now catch a bad page. Look for impossible dates, wild weights, a calf weighed at the wrong age, and numbers copied twice.',
        board: {
          title: 'Five checks before you trust a page',
          lines: [
            'Dates in order: bred, due, born, weaned',
            'Weights believable for the breed and age',
            'Weaning age roughly 160 to 250 days to adjust',
            'Same dam or ID not entered twice',
            'Group lists sex and age, so ratios compare fairly',
          ],
        },
      },
      { say: 'Do the checks in the order on the board. Dates come first, because a wrong date poisons every figure worked out from it.' },
      {
        check: {
          ask: 'A calf’s row shows him born March 2, and the date his dam was bred to produce him as June 20 of the same year. What is wrong?',
          replies: ['Nothing: cows breed in June', 'The cow was bred after the calf was born, which is impossible', 'The calf was born early, but that happens', 'The weaning date is missing'],
          right: 1,
          why: 'A calf born March 2 was bred about 283 days earlier, in late May of the year before. A bred date after the birth means a typing slip or a mixed-up row. Find the true date.',
        },
      },
      { say: 'Lorne keeps his checks on a card taped inside the record book. It is coffee-stained, and it has stopped a bad bull more than once.' },
      {
        note: {
          prompt: 'List three checks you will run on any record page before using it to pick animals.',
          example: 'Dates in order. Weights believable for age. Group the same sex and age before ranking.',
        },
      },
      { pause: PAUSE },
      { say: 'Practice is done. Next unit we leave the classroom and see how people who do this for a living use the same arithmetic in their day.' },
    ],
    recap: [
      'Weaning ratio = a calf’s adjusted weight ÷ its group average × 100. It compares only within one contemporary group.',
      'The gap between two sires’ EPDs is the expected gap in their calves. A trait can help and hurt: growth and birth weight go together.',
      'Choose the bull to the group and the purpose: low birth weight EPD for heifers, more growth for mature cows.',
      'Check a page for impossible dates, wild weights, odd weaning ages, duplicates and unfair groups before trusting it.',
    ],
    words: [
      { term: 'ratio', means: 'a calf’s adjusted weight against its group’s average, with 100 as average' },
      { term: 'birth weight EPD', means: 'a sire’s expected difference in his calves’ birth weight, in pounds' },
      { term: 'trade-off', means: 'a gain in one trait that comes with a cost in another' },
      { term: 'replacement heifer', means: 'a young female kept to join the breeding herd' },
    ],
    homework: {
      deed: 'Audit a record page and fix five mistakes',
      how: '1. In a spreadsheet, type ten made-up calves: ID, sex, birth date, bred date, birth weight, weaning weight and weaning age. 2. Plant five mistakes of your own, such as a bred date after birth. 3. Swap with a friend or family member, or leave it a day, and then find all five. 4. Add a column for the adjusted 205-day weight and one for the ratio within each sex. Save the file.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ansc202-9',
    title: 'On the job: heat detection, AI and the breeding record',
    minutes: 13,
    goals: [
      'Describe how a technician finds heats and records each breeding',
      'Handle a semen tank safely and know who sets hormone protocols',
      'Work out conception rate and services per conception and report them',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. From here we work like people paid to do this job. Each lesson starts with a real task handed to you.',
        board: {
          title: 'ANSC 202 · Lesson 9: Heat detection and AI',
          lines: [
            'The task: breed the heifers and report',
            'Finding heats, recording every service',
            'The semen tank: handled safely',
            'Two numbers: conception and services',
          ],
        },
      },
      { say: 'Lorne hands you a clipboard. Forty heifers are in the breeding pen, and he wants to know by Friday how the week went. That is your case.' },
      { say: 'First, find the heats. Paid technicians walk the pen at set times, at least twice a day, at quiet hours, never in the feeding rush.' },
      {
        say: 'They use tools, and they use more than one. A tired eye misses things, and a second method catches what it missed.',
        board: {
          title: 'Ways to find a heat',
          lines: [
            'Watching: standing to be mounted is the sure sign',
            'Tail paint: a stripe that is rubbed off by mounting',
            'Heat-mount patches glued on the tailhead',
            'Activity collars or tags that send alerts',
          ],
        },
      },
      {
        check: {
          ask: 'At the evening walk, a heifer’s tail paint is half rubbed off, but she is not standing for anyone. What is the best move?',
          replies: [
            'Breed her at once, since the paint is gone',
            'Mark her, watch her again in a few hours, and breed only if she shows standing heat',
            'Ignore the paint, since only the eye counts',
            'Repaint her and forget it',
          ],
          right: 1,
          why: 'Rubbed paint is a clue, not proof: another cow may just have rubbed on her. Confirm with standing heat or a second sign, then use the AM/PM rule.',
        },
      },
      { say: 'Once she is in heat and bred, the record matters as much as the breeding. A straw bred but not written down is a calf whose father nobody knows.' },
      {
        say: 'Here is a good record line, the kind Lorne keeps in a spreadsheet or a herd software program. Anyone could read it a year from now.',
        board: {
          title: 'One breeding, one line',
          lines: [
            'Heifer ID and date and time bred',
            'Heat sign seen: standing, paint, collar alert',
            'Sire name and straw ID, and who bred her',
            'Notes: mucus, restlessness, repeat breeding?',
          ],
        },
      },
      { say: 'Now the semen tank. Frozen semen lives in liquid nitrogen at minus 196 degrees Celsius, and the tank is a piece of equipment that can hurt people.' },
      {
        say: 'Liquid nitrogen causes freezing burns, and it boils off into gas that displaces air. A closed space with a leaky tank can leave you short of oxygen.',
        board: {
          title: 'Tank safety',
          lines: [
            'Gloves and face shield when pouring or reaching in',
            'Store and carry it where air moves, never a closed cab',
            'Lift canes only to the frost line, for a few seconds',
            'Check nitrogen level on a schedule and log it',
          ],
        },
      },
      {
        check: {
          ask: 'A new hire wants to carry the tank home inside a car with the windows up. What is the problem?',
          replies: [
            'Nothing, tanks are sealed',
            'The straws would warm up',
            'Leaking nitrogen gas can displace the air, so carry it somewhere ventilated and secured',
            'The car would smell',
          ],
          right: 2,
          why: 'Nitrogen gas pushes oxygen out of a small closed space and a person can pass out without noticing. Tanks ride in the open or a ventilated space, strapped down.',
        },
      },
      { say: 'Hormone protocols are another job. Drugs that bunch the heats are set by the herd’s vet and the labels. A technician follows the vet’s written plan.' },
      { say: 'And learn the breeding itself in a hands-on course with a trained instructor and live animals, not from a video alone.' },
      { say: 'Back to your clipboard. Lorne wants two numbers. Conception rate is the share of services that ended in pregnancy.' },
      {
        say: 'Services per conception is the average number of straws used to get one pregnancy. Lower is better, and 1.0 would be perfect.',
        board: {
          title: 'The two numbers',
          lines: [
            'Conception rate = pregnancies ÷ services × 100',
            'Services per conception = services ÷ pregnancies',
            'Example: 52 services, 26 pregnant: 50%',
            'Same example: 52 ÷ 26 = 2.0 services each',
          ],
        },
      },
      {
        solve: {
          title: 'Friday’s numbers',
          prompt: 'Forty heifers got 60 services in all this week, and the pregnancy check found 36 pregnant. What is the services per conception?',
          answer: 1.67,
          tolerance: 0.02,
          hints: [
            'Services per conception means total services divided by pregnancies.',
            '60 ÷ 36 gives the answer. Round to two decimals.',
          ],
          solution: '60 services ÷ 36 pregnancies = 1.67. Each pregnancy took on average about 1.7 straws.',
          after: 'Good. Numbers like these are how Lorne spots a problem before the owner does.',
        },
      },
      {
        check: {
          ask: 'A herd’s services per conception creeps from 1.6 to 2.1 over a season. Where do you look first?',
          replies: [
            'Timing of breeding against heat, semen handling and heat detection',
            'The sires’ pedigrees',
            'The color of the heifers',
            'The price of the straws',
          ],
          right: 0,
          why: 'A sudden slide is usually a handling or timing problem: thawing, breeding too early or late, or breeding cows that were not truly in heat. Genetics change slowly.',
        },
      },
      { say: 'The last part is telling someone: a short report with the numbers, what they mean and what you suggest. A boss reads two lines and acts.' },
      {
        code: {
          title: 'Report to Lorne',
          kind: 'write',
          prompt: 'Write a short email to Lorne with this week’s numbers: 40 heifers bred, 60 services, 36 pregnant. Give the conception rate per service, the services per conception, and one thing to check.',
          starter: '',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Gives the conception rate of 60%', uses: '\\b60\\s?(%|percent)' },
            { name: 'Gives the services per conception of 1.67 or 1.7', uses: '1\\.6[67]|1\\.7' },
            { name: 'Suggests something to check or do', uses: '\\b(check|watch|review|suggest|recommend)', flags: 'i' },
          ],
          hints: [
            'Lead with the result. Conception rate per service is pregnancies ÷ services, 36 ÷ 60.',
            'Give both numbers, then say what you would check next, such as heat timing or semen handling.',
          ],
          solution: 'Hi Lorne, here is this week’s breeding report. We bred 40 heifers with 60 services in all, and the pregnancy check found 36 pregnant. That is a 60 percent conception rate and 1.67 services per conception, and 36 of the 40 heifers are pregnant. It is a good week, but I would still check that each straw was thawed and used within minutes, and keep logging the heat sign for every service. Let me know if you want the full sheet.',
          review: 'A good email puts the result first, gives both numbers correctly (36 ÷ 60 is a 60 percent conception rate, 60 ÷ 36 is 1.67 services per conception), and names one concrete next step. It should not confuse 36 of 40 heifers pregnant with the per-service conception rate.',
          after: 'Short, plain and numbered. That is what an employer wants in an inbox.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a technician record every breeding, even when it seems obvious who bred whom?',
          look: ['record', 'sire', 'date', 'pregnancy'],
          model: 'The record links each calf to a sire and a date, so you can check due dates, find which bull or method worked, and spot a handling problem. Memory fails, and a calf with no record cannot be used for selection.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the calving barn at night, where the same careful records save calves and sleep.' },
    ],
    recap: [
      'Find heats with more than one method, twice a day at quiet times. Standing to be mounted is the sure sign, and paint or collars are clues.',
      'Record every service: who, when, which sire and straw, what sign. A breeding not written down cannot be used.',
      'Liquid nitrogen burns and displaces air. Wear gloves and a shield, carry the tank where air moves, and follow the vet on hormone protocols.',
      'Conception rate = pregnancies ÷ services; services per conception = services ÷ pregnancies. Report the result first, then one thing to check.',
    ],
    words: [
      { term: 'conception rate', means: 'the share of breedings that ended in pregnancy' },
      { term: 'services per conception', means: 'the average number of inseminations used to get one pregnancy' },
      { term: 'heat-mount patch', means: 'a patch glued on the tailhead that changes color when a cow is mounted' },
      { term: 'straw', means: 'the thin tube that holds one dose of frozen semen' },
      { term: 'synchronization', means: 'a vet-directed drug plan that brings a group of females into heat together' },
    ],
    homework: {
      deed: 'Set up a breeding record sheet and run the two numbers',
      how: '1. In Google Sheets or Excel make columns: animal ID, date bred, time, heat sign, sire, bred by, and later pregnant yes or no. 2. Type ten made-up services (use 6 pregnancies). 3. Add formulas for conception rate and services per conception. 4. Write a three-sentence note to a pretend manager with the result and one thing to check. Save the file.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ansc202-10',
    title: 'On the job: calving season, night checks and the handoff',
    minutes: 13,
    goals: [
      'Run a safe night check and know when to call for help',
      'Keep a calving log that a day crew can use',
      'Write a short handoff note at the end of a shift',
    ],
    steps: [
      {
        say: 'Calving season is the busiest stretch of a breeding herd’s year. Tonight you have the 10 PM to 6 AM check on a fifty-cow herd.',
        board: {
          title: 'ANSC 202 · Lesson 10: Calving season',
          lines: [
            'The night check: safe and on schedule',
            'The calving log, one line a birth',
            'When to call the vet',
            'The handoff note at shift change',
          ],
        },
      },
      { say: 'Dessa hands over at ten. She tells you who is close, who is odd and where the flashlight is. A good handoff is half the night’s work done.' },
      { say: 'Most herds check cows near calving about every three to four hours, heifers a little more often, and every check is quiet and short.' },
      {
        say: 'Safety first, because a night shift is alone. A cow with a new calf will protect it, and twelve hundred pounds of protective mother is dangerous.',
        board: {
          title: 'Staying safe at night',
          lines: [
            'Tell someone where you are and carry a charged phone',
            'Never stand between a cow and her calf',
            'Know your exit before you enter the pen',
            'Gloves for hands-on work; wash up after',
          ],
        },
      },
      { say: 'Gloves matter for more than mess. Some diseases pass from cattle to people through birth fluids, so wash up and keep your hands off your face.' },
      {
        check: {
          ask: 'A cow has just calved and the calf is down in the corner. How do you approach to dip the navel?',
          replies: [
            'Walk straight between them and grab the calf',
            'Wait until she steps off or a helper comes, and keep an exit',
            'Crawl in quietly from behind',
            'Throw feed to distract her and go in',
          ],
          right: 1,
          why: 'A new mother can charge. Wait for her to step away or use a helper and a gate, and always know the way out. A calf is not worth an injury.',
        },
      },
      {
        lab: {
          title: 'Night check at the stalls',
          at: 1,
          intro: 'Come to the stalls. It is dark, and Dessa lent you her flashlight. We will walk the check the way a night worker does.',
          steps: [
            {
              do: 'Sweep the pen with the light, slowly',
              see: 'Eyes shine green in the beam. Most cows are lying down chewing. One heifer stands apart near the far fence with her tail raised and her back arched.',
            },
            {
              do: 'Note the time and watch from the gate',
              see: 'It is 1:10 AM. She paws, lies down, gets up. You write the time in your notebook and watch for a water bag or hooves. Nothing yet.',
            },
            {
              do: 'Check again at 2:10 AM',
              ask: 'She has strained hard for an hour. You see one foot only. What do you do?',
              replies: ['Wait until morning', 'Call the vet, as your herd’s rule says', 'Pull on the foot with a chain'],
              right: 1,
              why: 'An hour of hard straining with no progress, or a single foot, is the point to call. Pulling on a calf that is lying wrong can injure the heifer and the calf.',
            },
            {
              do: 'Later, check the calf from a normal birth',
              ask: 'A calf born an hour ago is up but has not nursed. What goes first in the log and the care?',
              replies: ['Note the birth details, but get the calf nursing or fed colostrum first', 'Nothing, since it is night', 'Weigh her before anything else'],
              right: 0,
              why: 'Record what you saw while it is fresh, but the calf’s first hours are the priority: she must nurse or be given colostrum early, as in Lesson 3.',
            },
          ],
          record: 'In your own words: what are the three things you will do on the night shift, in order, when you find a cow in labor?',
          after: 'Notice how much of the job is waiting, watching and writing the time. Rushing is how animals get hurt.',
        },
      },
      {
        say: 'Know your call-the-vet rules before the night starts. Write them on the barn wall beside the vet’s number so nobody decides in a panic at 3 AM.',
        board: {
          title: 'Call the vet when',
          lines: [
            'Hard straining for an hour with no progress',
            'One foot only, or soles up with no nose',
            'No feet after the water bag has shown',
            'Heavy bleeding, or a cow that is down',
          ],
        },
      },
      {
        say: 'The calving log is the herd’s memory. One line a birth, filled in at the time, in a notebook that lives in the barn or a sheet on a phone.',
        board: {
          title: 'One birth, one line',
          lines: [
            'Dam ID, calf tag, date and time born',
            'Sex and birth weight if you weigh',
            'Calving ease score: 1 is no help, higher is more help',
            'Colostrum: time and amount. Navel dipped?',
          ],
        },
      },
      { say: 'Ease scales vary by farm, but all run from an unassisted birth up to surgery. Use your farm’s scale the same way each time so scores compare.' },
      { say: 'A log kept in pencil in the barn beats a perfect one left in the truck. Fill it in while the details are fresh.' },
      {
        solve: {
          title: 'How much colostrum for a beef calf?',
          prompt: 'A beef calf weighs 84 lb at birth. She needs colostrum equal to about 10% of her birth weight in the first 12 hours. At about 2 lb a quart, how many quarts is that in total?',
          answer: 4.2,
          tolerance: 0.1,
          unit: 'quarts',
          hints: [
            'Ten percent of 84 lb is the weight of colostrum.',
            'That is 8.4 lb. Divide by about 2 lb a quart.',
          ],
          solution: '10% of 84 = 8.4 lb. 8.4 ÷ 2 = 4.2 quarts across the first 12 hours, with the first feeding as early as possible.',
          after: 'And write the time and amount in the log, so the day crew does not feed her again by mistake.',
        },
      },
      {
        check: {
          ask: 'Colostrum from a cow reads 15% on the Brix refractometer. Good quality is 22% or higher. What does the crew do?',
          replies: [
            'Feed it, since it is her own mother’s',
            'Use banked colostrum or a quality replacer instead, and note the reading in the log',
            'Dilute it with water',
            'Skip colostrum for this calf',
          ],
          right: 1,
          why: 'Weak colostrum gives too few antibodies. A good bank or replacer fills the gap, and the log tells the day crew what was fed.',
        },
      },
      { say: 'Keep a bank of good colostrum in the freezer from the first cows to calve, with the date and the reading on each bag. It saves a bad night.' },
      { say: 'At six, the day crew arrives. The handoff note is the last thing you write, and it has one job: let a tired person who was not there act at once.' },
      {
        code: {
          title: 'The handoff note',
          kind: 'write',
          prompt: 'Write a handoff note for the day crew. Tonight: heifer 214 calved a bull calf at 3:40 AM with no help; the calf nursed. Cow 87 is close to calving and being watched. Heifer 301 is limping.',
          starter: '',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names heifer 214 and her calf', uses: '214' },
            { name: 'Names cow 87 as close to calving', uses: '\\b87\\b' },
            { name: 'Names heifer 301 and her problem', uses: '\\b301\\b' },
            { name: 'Gives the birth time', uses: '3:40' },
          ],
          hints: [
            'Lead with what happened and who needs attention now. Use ID numbers.',
            'Three items: 214 and her bull calf at 3:40, 87 close, 301 limping and who should look at her.',
          ],
          solution: 'Morning crew: heifer 214 calved a bull calf at 3:40 AM with no help, and he has nursed. Please check his navel and write the colostrum time in the log. Cow 87 is close to calving, so please check her first at 7. Heifer 301 is limping on her left hind leg, and she needs a look before she moves with the herd.',
          review: 'A good handoff is specific, ordered by urgency and names who or what needs action. It uses IDs and times, not “the one in the corner.” Two things it must carry: the calf’s feeding status and the one that needs help.',
          after: 'That note could be handed to anyone. That is the test of a good one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a night worker write times down instead of trusting memory?',
          look: ['time', 'log', 'decide', 'call'],
          model: 'Times tell you whether a labor is on schedule or has stalled, so you know when to call the vet. And the day crew was not there, so the log is how they know what was fed, done and watched.',
        },
      },
      { pause: PAUSE },
      { say: 'In the next lesson the calves are on the ground and the question becomes: how did the season go?' },
    ],
    recap: [
      'Check cows near calving every three to four hours, quietly and on a schedule. Tell someone where you are and know your exit.',
      'Never stand between a cow and her calf. Wear gloves and wash up, since some diseases pass from cattle to people.',
      'Log each birth at the time: IDs, times, sex, ease score, colostrum amount and navel care. Call the vet when your rule says.',
      'The handoff note is specific and ordered by urgency, so someone who was not there can act at once.',
    ],
    words: [
      { term: 'night check', means: 'a regular walk through the calving pen overnight to find cows in labor' },
      { term: 'calving ease score', means: 'a number recording how much help a birth needed' },
      { term: 'handoff', means: 'the report one shift gives the next so work carries on without gaps' },
      { term: 'refractometer', means: 'a handheld meter that reads Brix, used to judge colostrum quality' },
    ],
    homework: {
      deed: 'Draw up a calving log and a handoff note for a pretend herd',
      how: '1. On paper or in a sheet, make a calving log with columns for dam ID, date and time, sex, ease score, colostrum time and amount, navel dipped. 2. Fill in four made-up births. 3. Write a 60-word handoff note from the night shift using three of them. 4. Show it to someone and ask if they could act on it without asking you a question. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ansc202-11',
    title: 'On the job: pregnancy checks and the herd report',
    minutes: 13,
    goals: [
      'Explain how pregnancy is checked and who does it',
      'Work out pregnancy rate and how many calves came early in the season',
      'Write a herd report with a plain recommendation',
    ],
    steps: [
      {
        say: 'The calves are on the ground. Now the question the owner asks: how did the breeding season go? Your job is to answer with numbers.',
        board: {
          title: 'ANSC 202 · Lesson 11: Pregnancy checks and the report',
          lines: [
            'Finding which cows are pregnant, and who does it',
            'Pregnancy rate and calving distribution',
            'Open cows: the decision and how it is made',
            'The report to the owner',
          ],
        },
      },
      { say: 'The owner has 80 cows that were exposed to bulls. At weaning he wants to know who is pregnant and who is not.' },
      { say: 'A veterinarian usually checks, by feel or with an ultrasound scanner. Blood and milk tests are also sold, and a lab reads them.' },
      { say: 'Ask your vet when the check is best on your farm. The answer depends on the method, and a check done too early can miss a young pregnancy.' },
      {
        say: 'Two numbers summarize the season. Pregnancy rate is the share of exposed females that are pregnant. It is the first thing an owner asks for.',
        board: {
          title: 'The season in two numbers',
          lines: [
            'Pregnancy rate = pregnant ÷ exposed × 100',
            'Example: 72 pregnant of 80 exposed = 90%',
            'Calving distribution: share born in each 21 days',
            'Early calves are older, heavier and easier to sell',
          ],
        },
      },
      {
        solve: {
          title: 'Pregnancy rate',
          prompt: 'The vet checks 85 cows exposed to bulls and finds 78 pregnant. What is the pregnancy rate? Round to the nearest whole number.',
          answer: 92,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Divide pregnant cows by exposed cows, then multiply by 100.',
            '78 ÷ 85 is about 0.918.',
          ],
          solution: '78 ÷ 85 = 0.918, so 92 percent. Seven cows are open.',
          after: 'Seven of eighty-five is the number to watch. Is it the same cows as last year?',
        },
      },
      { say: 'The calves come later, and then a second number matters. In a tight season most calves arrive in the first 21 days, the mark of a fertile herd.' },
      {
        say: 'Many extension guides aim for roughly 60 percent of calves in the first 21 days and about 85 percent by day 42. Ask your vet for your herd’s target.',
        board: {
          title: 'Calving distribution',
          lines: [
            'Count calves born in days 1 to 21, 22 to 42, 43 to 63',
            'Cumulative share is the running total',
            'Common aim: about 60% by day 21, 85% by day 42',
            'Late cows get a note, and a second look next year',
          ],
        },
      },
      {
        solve: {
          title: 'How many came by day 42?',
          prompt: 'A herd has 75 calves. In the first 21 days 42 were born, and in days 22 to 42 another 21. What percent of the calves were born by day 42?',
          answer: 84,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Add the calves from the two periods, then divide by all the calves.',
            '42 + 21 = 63 of 75.',
          ],
          solution: '42 + 21 = 63 calves by day 42. 63 ÷ 75 = 0.84, which is 84 percent.',
          after: 'Right at the common aim of about 85. Good. You can say that in one line to the owner.',
        },
      },
      {
        check: {
          ask: 'A herd had 90 percent of cows pregnant but only 35 percent of calves in the first 21 days. What does that point to?',
          replies: [
            'Most settled late: check heat detection, bulls and body condition',
            'Nothing, since 90 percent is good',
            'The calves were weighed wrong',
            'The pregnancy check was wrong',
          ],
          right: 0,
          why: 'A high final rate with a late spread means many cows missed the early cycles. Look at bull soundness, feed and body condition before breeding.',
        },
      },
      { say: 'Write the exposed count at the season’s start, not its end. Cows sold or lost midseason change the total, so note them.' },
      { say: 'Now the hard decision. Open cows are females that did not settle. Keeping one costs a year of feed and care and gives no calf to sell.' },
      {
        say: 'Owners cull for sound reasons, and they write them down. Keeping one open cow “because she is nice” is a choice the books will not forgive.',
        board: {
          title: 'Reasons to cull',
          lines: [
            'Open at the pregnancy check',
            'A calf lost, or a very late calver year after year',
            'Bad feet, bad udder or an unsafe temperament',
            'Age or condition she cannot keep up with',
          ],
        },
      },
      {
        check: {
          ask: 'A cow is open, and she was also open last year. The owner wants to keep her because she is gentle. What is the honest advice?',
          replies: [
            'Keep her, gentle cows are rare',
            'Cull her: two open years means a year of feed for nothing, and she is unlikely to improve',
            'Give her a third year',
            'Sell her calf and keep her',
          ],
          right: 1,
          why: 'A cow open two years running costs real money and is unlikely to improve. A kind word is fine, but the advice should follow the records, and she should be sold or handled humanely.',
        },
      },
      { say: 'Selling or culling is handled with care for the animal and the buyer: honest description, a sound animal to travel, and a handled-gently trip.' },
      {
        code: {
          title: 'The herd report',
          kind: 'write',
          prompt: 'Write a short report to the owner. 85 cows exposed, 78 pregnant (92%). 42 of 75 calves came in the first 21 days (56%). Seven cows open, two of them open last year too. Give one recommendation.',
          starter: '',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'States the 92 percent pregnancy rate', uses: '\\b92\\s?(%|percent)' },
            { name: 'Mentions the seven open cows', uses: '\\b(seven|7)\\b[\\s\\S]*open|open[\\s\\S]*\\b(seven|7)\\b', flags: 'i' },
            { name: 'Makes a recommendation', uses: '\\b(recommend|suggest|should|cull|sell)', flags: 'i' },
          ],
          hints: [
            'Open with the big result, 92 percent, then the open cows and the late spread.',
            'Recommend selling the two cows that were open two years running, and checking early-season heat detection.',
          ],
          solution: 'This season 78 of 85 exposed cows are pregnant, a 92 percent pregnancy rate. Seven cows are open, and two of them were also open last year. Only 56 percent of calves came in the first 21 days, a little under the common aim of about 60 percent. I recommend selling the two cows that were open two years running, and checking heat detection and bull soundness before next season. I can give you the full list of cows by ID.',
          review: 'A good report leads with the headline number, includes the open cows and the late spread, and ends with one recommendation the owner can approve or reject. It does not hedge everything or hide the open cows.',
          after: 'Facts, one recommendation, an offer of the details. The owner can decide in a minute.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is calving distribution a better measure of fertility than the final pregnancy rate alone?',
          look: ['early', 'distribution', 'cycles', 'pregnant'],
          model: 'A herd can end the season with a high pregnancy rate and still be late, if most cows settled in the last cycles. Distribution shows how many got pregnant early, which is what makes calves older, heavier and a herd that is easier to run.',
        },
      },
      { pause: PAUSE },
      { say: 'One more job lies ahead: next year’s sires. We take it up in the next lesson.' },
    ],
    recap: [
      'A veterinarian usually checks pregnancy, by feel or ultrasound; blood and milk tests exist too. Ask when the check works best.',
      'Pregnancy rate = pregnant ÷ exposed × 100. Calving distribution shows how many calves came in each 21 days.',
      'A high final rate with a late spread points to missed early cycles: look at heat detection, bulls and condition.',
      'Cull for reasons written in the records, humanely. A herd report leads with the number and ends with one recommendation.',
    ],
    words: [
      { term: 'pregnancy rate', means: 'the share of exposed females found pregnant' },
      { term: 'calving distribution', means: 'how the calves are spread over the calving season, such as the share in the first 21 days' },
      { term: 'open', means: 'not pregnant after the breeding season' },
      { term: 'exposed', means: 'put with a bull, or inseminated, during the breeding season' },
    ],
    homework: {
      deed: 'Write a herd report from a made-up season',
      how: '1. Invent a herd of 60 cows: how many exposed, pregnant, and how many calves in each 21-day block. 2. In a sheet, work out the pregnancy rate and the cumulative share by day 21 and 42. 3. Write a 100-word report to a pretend owner with the headline numbers and one recommendation. 4. Look up your state’s extension office for a beef herd target and quote it. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ansc202-12',
    title: 'On the job: choosing a bull or semen for a customer',
    minutes: 13,
    goals: [
      'Compare owning a bull with using AI on cost and on what is left out',
      'List what to ask for before buying a bull or semen',
      'Write a plain recommendation to a customer',
    ],
    steps: [
      {
        say: 'A customer walks into the office. She has 30 cows and 12 first-calf heifers, and she asks: should I buy a bull or use artificial insemination?',
        board: {
          title: 'ANSC 202 · Lesson 12: Choosing a bull or semen',
          lines: [
            'The case: a small herd and a budget',
            'Cost per calf, and what the number leaves out',
            'What to ask for before a purchase',
            'A recommendation she can act on',
          ],
        },
      },
      { say: 'You are not the vet, and you are not selling anything. Your job is to help her choose well and tell the truth, even when the cheap answer is wrong.' },
      { say: 'Start with her goal. What does she sell, and what does she need from the next calf crop: weight, easy calving, or replacement heifers?' },
      { say: 'Tonight she wants an answer, but the best answer may be ‘it depends on your heat detection.’ Ask how she checks her cows now.' },
      { say: 'A bull is a big purchase. Before any money moves, he needs a breeding soundness exam, done by a vet before the season.' },
      {
        say: 'That exam covers his body, his feet and legs, the size of his scrotum and a look at his semen under a microscope, for movement and shape.',
        board: {
          title: 'Before you buy or use a bull',
          lines: [
            'A breeding soundness exam, each year',
            'EPDs and records for the traits she cares about',
            'Test results for known defects in his breed',
            'Health records, and state testing rules: check your state',
          ],
        },
      },
      {
        say: 'On numbers: a mature bull usually covers about 25 to 30 cows. A young bull covers fewer, so ask the vet. That helps you work out what each calf costs.',
        board: {
          title: 'Cost per calf from a bull',
          lines: [
            'Total cost = price − resale + upkeep over the years',
            'Calves = calves a year × years in service',
            'Cost per calf = total cost ÷ calves',
            'Example: 5,000 − 1,500 + 4 × 1,000 = 7,500',
          ],
        },
      },
      {
        solve: {
          title: 'What does each calf cost?',
          prompt: 'A bull costs $5,000, sells for $1,500 after 4 years and costs $1,000 a year to keep. He sires 22 calves a year. What is his cost per calf, to the nearest dollar?',
          answer: 85,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Total cost is the price minus the resale, plus four years of upkeep.',
            '5,000 − 1,500 + 4,000 = 7,500. Calves are 4 × 22 = 88.',
          ],
          solution: 'Total cost = 5,000 − 1,500 + 4 × 1,000 = $7,500. Calves = 22 × 4 = 88. 7,500 ÷ 88 = $85.23, so about $85 a calf.',
          after: 'Now the AI side. Her straws cost $25 each and the technician charges $15 a service.',
        },
      },
      {
        check: {
          ask: 'With 1.6 services per pregnancy, AI costs about $64 a calf in straws and fees. A bull costs $85. Is AI simply the better choice?',
          replies: [
            'Yes, $64 beats $85 every time',
            'Not necessarily: each figure leaves out labor or sire quality',
            'No, a bull is always cheaper',
            'Yes, because AI never fails',
          ],
          right: 1,
          why: 'A cost per calf is only half the picture. AI needs heat detection and skill, and a bull works on his own. Quality of the sire matters too. Show both costs and what each leaves out.',
        },
      },
      { say: 'Be honest about what each choice asks of her. AI means checking heats twice a day and handling a tank. A bull means feeding and housing him.' },
      {
        say: 'Then the documents. A registered bull has breed association papers, and his EPD sheet, tests and health records should come with him.',
        board: {
          title: 'The paperwork',
          lines: [
            'Registration papers and a written sale agreement',
            'Current EPD sheet',
            'Defect and disease test results, in writing',
            'Vaccination records and any state-required tests',
          ],
        },
      },
      { say: 'If the seller will not hand over a test result in writing, that is the answer. You say so to your customer plainly.' },
      {
        check: {
          ask: 'A seller says the bull is “sound as a bell” but has no exam or test papers. What do you tell your customer?',
          replies: [
            'Buy him, the seller sounds sure',
            'Get the exam and written test results first, or look at another bull',
            'Buy him and test him later',
            'Pay half now',
          ],
          right: 1,
          why: 'Promises are not records. A bull who has never been examined can be infertile, and a season is lost before anyone knows. Ask for the papers or walk away.',
        },
      },
      {
        say: 'Ethics in this job is plain. Do not recommend the pricey option to earn more. Do not hide a flaw. Say when something is beyond you and needs a vet.',
        board: {
          title: 'Straight dealing',
          lines: [
            'Recommend what suits her herd and budget',
            'Disclose a known flaw or defect, even a minor one',
            'Say “ask your vet” when it is a vet’s question',
            'Put the advice and the numbers in writing',
          ],
        },
      },
      {
        code: {
          title: 'A recommendation to the customer',
          kind: 'write',
          prompt: 'Write a short email to the customer. 30 cows and 12 heifers. A bull is about $85 a calf, AI about $64 but needs heat detection. Recommend a plan for the heifers and one for the cows, and say what to get in writing.',
          starter: '',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Mentions both the bull and AI', uses: '(?=[\\s\\S]*\\bbull\\b)(?=[\\s\\S]*\\b(AI|artificial insemination)\\b)', flags: 'i' },
            { name: 'Mentions the heifers', uses: '\\bheifers?\\b' },
            { name: 'Mentions getting papers or tests in writing', uses: '\\b(writing|written|papers|records|results)\\b', flags: 'i' },
          ],
          hints: [
            'Say what you recommend for the heifers first. They need easy calving, so the sire’s birth weight EPD matters.',
            'Give both costs honestly, and tell her what to ask the seller or the vet for in writing.',
          ],
          solution: 'Thanks for coming in. For your 12 heifers I would use AI with a proven low-birth-weight sire, since easy calving matters most for first calves, and I would plan to check heats twice a day. For the 30 cows a bull is simpler: about $85 a calf, compared with about $64 for AI but with the added labor of heat detection. Before you buy him, have a vet do a breeding soundness exam and get the test results and EPD sheet in writing. Call me if you want help reading them.',
          review: 'A good recommendation answers her question, splits the plan by group (heifers vs cows), gives both costs and what they leave out, names the vet exam, and asks for papers in writing. It is honest and not pushy.',
          after: 'Clear, honest and in writing. That is the kind of advice people come back for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is cost per calf not the only thing you tell the customer?',
          look: ['cost', 'labor', 'quality', 'sire'],
          model: 'A cost per calf leaves things out: AI needs heat detection and labor, a bull needs feed and care, and the quality of the sire changes the calves’ value. A fair answer shows both costs and what each leaves out.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes Unit 3. In Unit 4 you build your own project: a breeding plan and record book that you keep.' },
    ],
    recap: [
      'Before buying a bull: a vet’s breeding soundness exam, EPDs, written test results for known defects, and health records.',
      'Cost per calf = (price − resale + upkeep) ÷ calves. It leaves out labor, heat detection and the sire’s quality, so say so.',
      'Ask for papers in writing: registration, EPDs, tests, vaccinations and any state-required tests.',
      'Recommend what suits her herd, disclose flaws, say “ask your vet,” and put the advice and numbers in writing.',
    ],
    words: [
      { term: 'breeding soundness exam', means: 'a vet’s check of a bull’s body, reproductive organs and semen before the season' },
      { term: 'registration papers', means: 'a breed association’s record of an animal’s identity and pedigree' },
      { term: 'cost per calf', means: 'the total cost of using a sire divided by the calves he produces' },
      { term: 'proven sire', means: 'a bull with enough recorded calves for his EPDs to be trusted' },
    ],
    homework: {
      deed: 'Write a bull-versus-AI recommendation for a pretend customer',
      how: '1. Invent a customer with 25 cows. 2. Look up one real bull sale catalog or breed association sire summary online and pick two bulls; note their EPDs. 3. Work out a cost per calf for a bull of your own made-up price and for AI at $25 a straw plus $15 a service. 4. Write a 120-word recommendation including what to ask for in writing. Save it.',
      link: 'https://beefimprovement.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ansc202-13',
    title: 'Your project: plan a breeding-season record book',
    minutes: 12,
    goals: [
      'Choose a herd for your project and say what the project must show',
      'Decide what to record and the dates the season runs on',
      'Write a one-paragraph plan you could hand to someone',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. For four lessons you build one thing and keep it: a breeding-season plan and record book for one herd.',
        board: {
          title: 'ANSC 202 · Lesson 13: Plan the project',
          lines: [
            'The project: a plan and a record book for one herd',
            'Lesson 13 plan · 14 build · 15 check · 16 show',
            'Each lesson’s homework is that step, done in real life',
            'You will end with a file you can show',
          ],
        },
      },
      { say: 'Everything you learned goes into it: the calendar, the odds, the records and the report. Today you plan it, because a plan is cheap.' },
      { say: 'First, choose the herd. Best is a real one: a relative’s, a 4-H or FFA project, or a local farm where the owner says yes to sharing its numbers.' },
      { say: 'If you cannot reach a real herd, use a case herd: a published extension example, or one you build with realistic numbers.' },
      {
        say: 'Either way, never walk into a pen without the owner. For the project you need the records, not the animals, and records can be shared on paper.',
        board: {
          title: 'Choose your herd',
          lines: [
            'A real herd, with the owner’s permission, or a case herd',
            '20 to 40 females is plenty: cows or ewes',
            'Say plainly in the file which kind it is',
            'Ask for numbers, never to handle animals',
          ],
        },
      },
      {
        check: {
          ask: 'A neighbor says you can look at his herd’s breeding records. What is the right way to go about it?',
          replies: [
            'Walk into the pen and look around',
            'Arrange a time with him, ask only for the records, and say what you will do with them',
            'Take photos without asking',
            'Copy the file when he is out',
          ],
          right: 1,
          why: 'Permission, a set time and a clear purpose keep you safe and keep the owner’s trust. His records are his, and you use only what he agrees to share.',
        },
      },
      { say: 'Next, the goal. What is this herd for: weaned calves, replacement heifers, or both? The goal decides what you record and measure.' },
      {
        say: 'Then decide what the book must hold. Less is better. Record what you will use for a decision, and nothing more.',
        board: {
          title: 'What the record book holds',
          lines: [
            'Each female: ID, calved date, calf ID and sex',
            'Breeding: date, sire, method, heat sign',
            'Due date and pregnancy check result',
            'Weights if you have them: birth, weaning, age',
          ],
        },
      },
      { say: 'And the calendar: a season start, a length, and the dates that follow from them. You did this by hand in Lesson 5. Now it goes in a sheet.' },
      {
        solve: {
          title: 'How many calves to plan for?',
          prompt: 'Your herd has 40 cows exposed to bulls. The goal is a 90 percent pregnancy rate. How many calves should the plan expect, if every pregnancy ends in a live calf?',
          answer: 36,
          unit: 'calves',
          hints: [
            'Pregnancy rate is the share pregnant. Turn 90 percent into a number of cows.',
            '0.90 × 40.',
          ],
          solution: '0.90 × 40 = 36 pregnant cows, so about 36 calves. Real herds lose a few before and after birth, so a plan notes a range, not one number.',
          after: 'Good. Put a range in the plan and update it as the season runs.',
        },
      },
      {
        check: {
          ask: 'Which goal makes the best test of a breeding-season plan?',
          replies: [
            'Make the herd better',
            'Reach at least 90 percent pregnant, with about 60 percent of calves in the first 21 days',
            'Breed as many cows as possible',
            'Try everything',
          ],
          right: 1,
          why: 'A goal you can measure at season’s end tells you whether the plan worked. “Better” cannot be checked; two numbers can.',
        },
      },
      { say: 'Keep it small: one herd, one season, one sheet. A small project finished beats a grand one left half done.' },
      { say: 'Questions you cannot answer yet go on a list. Your reviewer can help with them later, so write them down now.' },
      {
        say: 'Finally, the plan: a paragraph you could hand to someone, short enough to read in a minute.',
        board: {
          title: 'The plan paragraph',
          lines: [
            'The herd: size, species, real or case',
            'The goal, in numbers',
            'Season start and length',
            'What you will record, and who will review it',
          ],
        },
      },
      {
        code: {
          title: 'Your project plan',
          kind: 'write',
          prompt: 'Write your plan in one paragraph: which herd (real or a case herd), its goal, the season dates, three things you will record, and one person you could ask for a review.',
          starter: '',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'At least four sentences', sentences: [4, null] },
            { name: 'Names the herd and its size', uses: '\\b\\d{2}\\b' },
            { name: 'Gives a goal', uses: '\\b(goal|aim|target|want|plan to)\\b', flags: 'i' },
            { name: 'Names something to record', uses: '\\b(record|track|log|write down)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the herd: how many animals, whose, real or case. Then the goal in one sentence.',
            'Give season start and end dates, three things you will record, and who could review the finished book, such as a 4-H leader or an extension agent.',
          ],
          solution: 'My project is a breeding-season record book for a case herd of 30 cows from a university extension example. The goal is at least 90 percent pregnant, with about 60 percent of calves in the first 21 days. The season runs from May 1 for 63 days. I will record each cow’s ID, bred date and sire, and her due date and pregnancy check. When it is finished I will ask my 4-H leader to review it.',
          review: 'A good plan names the herd and its size, says whether it is real or a case, states a measurable goal, gives dates, lists what will be recorded and names a reviewer. It is short enough to read in a minute.',
          after: 'That paragraph is your map for the next three lessons.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the plan start with a measurable goal instead of with the spreadsheet?',
          look: ['goal', 'measure', 'record', 'decision'],
          model: 'The goal decides what you record and how you judge the result. Without a measurable goal you can build a handsome sheet that answers nothing. With one, every column earns its place.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this step done in real life. Tomorrow we start to build.' },
    ],
    recap: [
      'Choose a herd of 20 to 40 females, real with the owner’s permission or a case herd, and say which. Ask for numbers, not to handle animals.',
      'Set a goal you can measure at the end, such as at least 90 percent pregnant and about 60 percent of calves in the first 21 days.',
      'Record only what feeds a decision: IDs, calved and bred dates, sire, due date, pregnancy check, weights.',
      'Put the plan in one paragraph: herd, goal, dates, records and a reviewer.',
    ],
    words: [
      { term: 'case herd', means: 'a worked example of a herd, from a published source or built with realistic numbers' },
      { term: 'measurable goal', means: 'a target stated in numbers you can check at the end' },
      { term: 'record book', means: 'the sheet or notebook where a herd’s breeding and calving facts are kept' },
      { term: 'reviewer', means: 'a knowledgeable person who reads your work and tells you what to fix' },
    ],
    homework: {
      deed: 'Project step 1: choose the herd, set the goal, write the plan',
      how: '1. Pick your herd: ask a relative, a 4-H or FFA leader or a local farmer for permission to see records, or choose a case herd from a university extension fact sheet. 2. Write one measurable goal. 3. Choose the season start date and length. 4. Write the one-paragraph plan, with a named reviewer. Save it as a document.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ansc202-14',
    title: 'Your project: build the record book and calendar',
    minutes: 13,
    goals: [
      'Set up a sheet with formulas for due dates, days open and pregnancy rate',
      'Adjust a weaning weight inside the sheet',
      'Fill the sheet with real or case-herd data and a season calendar',
    ],
    steps: [
      {
        say: 'Today you build. Open a blank spreadsheet, in Google Sheets or Excel, and we set it up the way a herd technician would.',
        board: {
          title: 'ANSC 202 · Lesson 14: Build it',
          lines: [
            'Columns first, then formulas',
            'Due date, days open, adjusted weight',
            'Totals: pregnancy rate and distribution',
            'Fill it with your herd’s data',
          ],
        },
      },
      { say: 'Lorne kept his book on paper for twenty years, then moved to a sheet. He says its one gift is that it never miscounts days, if you tell it right.' },
      {
        lab: {
          title: 'Setting up the sheet at Lorne’s bench',
          at: 2,
          intro: 'Come to the feed bench. Lorne’s record book lies open, and he asks you to lay out the columns before any numbers go in.',
          steps: [
            {
              do: 'Write the column headings across the top row',
              see: 'ID, Calved, Calf ID, Sex, Birth wt, Bred, Sire, Due, Preg check, Days open. Lorne taps the sheet: “One fact to a column. Never two.”',
            },
            {
              do: 'Type dates as real dates, not words',
              ask: 'Why must a bred date be a real date in the cell, not the words “June first”?',
              replies: ['So formulas can add 283 to it', 'So it looks neat', 'There is no reason'],
              right: 0,
              why: 'A sheet stores a real date as a number of days, which is what lets a formula add 283 or subtract two dates. Words are only text, and formulas cannot count with them.',
            },
            {
              do: 'Write the due-date formula in the Due column',
              see: 'You type =F2+283 beside a bred date in F2. The cell shows a date 283 days later. Lorne checks it against his wall calendar, and it matches.',
            },
            {
              do: 'Write the days-open formula',
              ask: 'Bred date is in F2 and calved date is in B2. Which formula gives days open?',
              replies: ['=F2-B2', '=B2-F2', '=F2+B2'],
              right: 0,
              why: 'Days open runs from calving to conception, so later date minus earlier date. =B2-F2 would give a negative number.',
            },
          ],
          record: 'In your own words: why are the formulas, not the typed numbers, the part of the sheet to trust?',
          after: 'Now the sheet does the counting. Your job is to give it clean dates and read the answers.',
        },
      },
      { say: 'Why a sheet and not a notebook? A sheet counts for you, sorts for you and keeps the same format all season.' },
      { say: 'Name each tab plainly: Herd, Calendar, Summary. Anyone opening the file should know where to look in five seconds.' },
      {
        say: 'A few habits protect the file. They cost a minute each and have saved many an afternoon.',
        board: {
          title: 'Habits that save the file',
          lines: [
            'Save a dated copy before big changes',
            'One tab for the herd, one for the calendar',
            'Freeze the heading row so it stays in view',
            'Never type over a formula',
          ],
        },
      },
      {
        say: 'Two more formulas turn the sheet into a report. Pregnancy rate counts the yeses and divides by the cows exposed.',
        board: {
          title: 'The formulas to copy',
          lines: [
            'Due date: =F2+283',
            'Days open: =F2-B2',
            'Pregnancy rate: =COUNTIF(I:I,"yes")/COUNTA(A:A)',
            'Adjusted wt: =(wean − birth)/age*205 + birth',
          ],
        },
      },
      { say: 'Test every formula on one row you can work by hand before you copy it down the column. One minute of care saves an afternoon of cleanup.' },
      { say: 'Replace the column letters with your own. In a real sheet COUNTA(A:A) counts the heading row too, so subtract one, or point at the data rows only.' },
      {
        solve: {
          title: 'What should the weight cell show?',
          prompt: 'A calf was 90 lb at birth and 560 lb at 215 days. The sheet’s formula is (weaning − birth) ÷ age × 205 + birth. What adjusted 205-day weight should it show, to the nearest pound?',
          answer: 538,
          tolerance: 1,
          unit: 'lb',
          hints: [
            'Daily gain is (560 − 90) ÷ 215, about 2.19 lb a day.',
            '2.186 × 205 is about 448. Add the birth weight, 90.',
          ],
          solution: 'Gain = 470 ÷ 215 = 2.186 lb a day. × 205 = 448.1. + 90 = 538.1, so 538 lb.',
          after: 'Test this one by hand every time you write a new formula. If the sheet and you agree, trust it.',
        },
      },
      {
        check: {
          ask: 'You copy a due-date formula down a column and one cow shows a due date in the past. What do you check first?',
          replies: [
            'Whether that cow’s bred date was typed as a real date and typed right',
            'Whether the sheet is broken',
            'Whether the cow is pregnant',
            'The sheet’s font',
          ],
          right: 0,
          why: 'A formula copied down is only as good as the dates it reads. A text date or a typo, such as the wrong year, is the usual cause.',
        },
      },
      { say: 'Now the data. Enter your herd one row at a time, a few cows to start. Keep the original numbers somewhere safe, so you can always go back.' },
      { say: 'If you are using a case herd, build it with realistic numbers: bred dates inside your season, about 90 percent pregnant, and a few late cows.' },
      {
        say: 'Add a calendar tab. It shows the season start, the first and last due dates and the day the bulls come out, from your own start date.',
        board: {
          title: 'The calendar tab',
          lines: [
            'Bulls in: your start date',
            'Bulls out: start + season length',
            'First due: start + 283',
            'Last due: bulls-out date + 283',
          ],
        },
      },
      {
        check: {
          ask: 'You add a column “Notes” and type three facts into each cell. Why is that a problem for the sheet?',
          replies: [
            'It is too long',
            'Formulas cannot read it, and you cannot sort or count by it',
            'Notes are not allowed in sheets',
            'It uses too much memory',
          ],
          right: 1,
          why: 'One fact a column lets you sort, count and filter. A cell with three facts hides them. Give each fact its own column and keep Notes for loose remarks only.',
        },
      },
      {
        note: {
          prompt: 'Write the three formulas you use most in your sheet, and what each answers in one line.',
          example: 'Due: bred + 283, the night to watch. Days open: bred − calved. Pregnancy rate: yeses ÷ exposed.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time you break it on purpose, because a sheet that has never been tested is a sheet you cannot trust.' },
    ],
    recap: [
      'One fact to a column, and dates typed as real dates so formulas can count with them.',
      'Due date =bred+283; days open =bred−calved; pregnancy rate =COUNTIF of yeses ÷ cows exposed.',
      'Adjusted weight = (weaning − birth) ÷ age × 205 + birth. Test each new formula by hand once.',
      'A calendar tab shows season start, bulls out, first and last due dates. Keep the original data safe.',
    ],
    words: [
      { term: 'formula', means: 'a cell instruction that works out a result from other cells, such as =F2+283' },
      { term: 'COUNTIF', means: 'a spreadsheet function that counts the cells matching a condition' },
      { term: 'real date', means: 'a date stored as a number of days, so formulas can add and subtract it' },
      { term: 'data row', means: 'one animal’s line in the sheet' },
    ],
    homework: {
      deed: 'Project step 2: build the sheet, formulas and calendar tab',
      how: '1. Open Google Sheets or Excel and set up the columns. 2. Enter at least ten animals from your real or case herd, with dates as real dates. 3. Add formulas for due date, days open, adjusted weight and pregnancy rate. 4. Add the calendar tab. 5. Check three rows by hand. Save the file with a clear name.',
      link: 'https://sheets.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ansc202-15',
    title: 'Your project: test it, break it and improve it',
    minutes: 12,
    goals: [
      'Test a sheet against cases worked by hand and catch the usual errors',
      'Run a what-if on conception rate and see what it costs in straws',
      'Ask a knowledgeable person for a review and use it',
    ],
    steps: [
      {
        say: 'You have a working sheet. Today you try to break it, because the person who finds the mistake first should be you, not the owner.',
        board: {
          title: 'ANSC 202 · Lesson 15: Test and improve',
          lines: [
            'Check formulas against hand-worked cases',
            'Plant errors and see if the sheet catches them',
            'What-if: change one number, see what moves',
            'Ask for a review, then fix',
          ],
        },
      },
      { say: 'Professionals check in three ways. Do the answer a second way, try odd inputs, and let someone else look. You will do all three.' },
      { say: 'First, hand checks. Pick three rows and work each on paper: due date, days open and weight. If sheet and paper disagree, one is wrong.' },
      {
        say: 'Common errors are boring and common. Learn the list, and you will find most of your mistakes in a few minutes.',
        board: {
          title: 'The usual errors',
          lines: [
            'A date typed as text, so the formula ignores it',
            'A formula not copied to the last row',
            'Wrong gestation: 283 for a cow, not for a ewe',
            'Bred before calved: days open goes negative',
            'A range that skips the first or last row',
          ],
        },
      },
      {
        check: {
          ask: 'The pregnancy rate shows 94% but you count 36 yeses in 40 cows, which is 90%. What is the likeliest cause?',
          replies: [
            'The range counts the heading row or skips a data row',
            'The formula is right and the hand count is wrong',
            'The sheet cannot do percentages',
            'The cows changed',
          ],
          right: 0,
          why: 'A range that includes the heading row or leaves out a row changes the count. Look at what the cells in the formula actually cover.',
        },
      },
      { say: 'Remember that nobody is graded on never making a mistake. You are graded on finding it before it reaches the owner.' },
      { say: 'Next, plant errors on purpose. Put a bred date before the calved date, or leave one blank, and see if the sheet warns you or shows a silly number.' },
      { say: 'A sheet can protect itself. A simple IF formula can flag a negative days open or a due date before the bred date, so the mistake jumps out.' },
      {
        say: 'Now a what-if. Change one number and watch what moves. That is how an owner thinks: if my conception rate falls, what does it cost me?',
        board: {
          title: 'A what-if on conception',
          lines: [
            'Straws needed = pregnancies wanted ÷ conception rate',
            '36 pregnancies at 60%: 36 ÷ 0.60 = 60 straws',
            'At 50%: 36 ÷ 0.50 = 72 straws',
            'A drop of ten points costs 12 more straws',
          ],
        },
      },
      {
        solve: {
          title: 'What does a drop in conception cost?',
          prompt: 'To get 36 pregnancies you need services equal to pregnancies ÷ conception rate. At a 60% conception rate that is 60 services. How many MORE services are needed if the rate falls to 50%?',
          answer: 12,
          unit: 'services',
          hints: [
            'At 50 percent, services = 36 ÷ 0.50.',
            '36 ÷ 0.50 = 72. Subtract the 60 you needed at 60 percent.',
          ],
          solution: '36 ÷ 0.50 = 72 services. 72 − 60 = 12 more services, each with a straw and a technician’s fee.',
          after: 'Now you can say in a sentence what ten points of conception is worth.',
        },
      },
      {
        check: {
          ask: 'Your what-if shows that cutting days open from 110 to 82 gets every cow back to a 365-day interval. What does that tell the owner?',
          replies: [
            'Rebreed within 82 days of calving, so early heat detection matters',
            'Days open does not matter',
            'Cows should be bred earlier than their heats',
            'Gestation is too long',
          ],
          right: 0,
          why: 'A 365-day interval minus 283 days of gestation leaves 82 days. A what-if turns that into a clear target for the owner.',
        },
      },
      { say: 'Keep a list of what you tested and what you found. It goes on your summary page in the next lesson.' },
      {
        say: 'Last, the review. Ask someone who knows more: a 4-H or FFA leader, a teacher, an extension agent, or the owner of the herd.',
        board: {
          title: 'Asking for a review',
          lines: [
            'Send the sheet and the one-paragraph plan',
            'Ask one specific question, not “what do you think?”',
            'Name a day you hope to hear by',
            'Thank them, then use what they said',
          ],
        },
      },
      { say: 'A reviewer’s answer may sting a little. That is the point. Thank them, ask one follow-up and fix the problem rather than defend it.' },
      {
        explain: {
          ask: 'In your own words: why do you test a sheet against cases you worked by hand before you trust it?',
          look: ['hand', 'check', 'formula', 'error'],
          model: 'A formula copies mistakes as faithfully as it copies facts. A hand-worked case is an independent answer: if the sheet matches it, the formula is probably right, and if not, you have found the mistake early.',
        },
      },
      { pause: PAUSE },
      { say: 'After the review, fix what they found, and keep the first version. A changelog line, such as “v2: fixed range, added flags,” is a professional habit.' },
    ],
    recap: [
      'Check a sheet three ways: hand-work three rows, plant errors on purpose, and ask someone else to review it.',
      'Usual errors: dates typed as text, formulas not copied down, wrong gestation, bred before calved, and ranges that skip a row.',
      'A what-if shows what a change costs: at 60 percent conception 36 pregnancies need 60 services, and at 50 percent 72.',
      'Ask a specific question of a reviewer, fix what they found, and keep the first version and a changelog line.',
    ],
    words: [
      { term: 'what-if', means: 'changing one number to see what changes, to test a plan' },
      { term: 'hand check', means: 'working an answer on paper to compare with the sheet’s result' },
      { term: 'range', means: 'the set of cells a formula reads, such as I2:I41' },
      { term: 'changelog', means: 'a short note of what changed between versions' },
    ],
    homework: {
      deed: 'Project step 3: test the sheet, run a what-if and get a review',
      how: '1. Work three rows by hand and compare each with the sheet. 2. Plant two errors, such as a bred date before the calved date, and add a flag formula that catches them. 3. Run a what-if on conception rate and write two sentences about what it costs. 4. Send the sheet and plan to a reviewer with one specific question (if the herd is real, remove names and ask the owner first). 5. Fix what they find and save it as version 2 with a changelog line.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ansc202-16',
    title: 'Your project: finish it and show it',
    minutes: 12,
    goals: [
      'Finish the project with a one-page summary and a clean file',
      'Describe it honestly on a résumé and in an interview',
      'Name the next steps for learning more about animal breeding',
    ],
    steps: [
      {
        say: 'You have a sheet, a plan, a calendar, tests and a review. Today you finish, and learn to show it, because work nobody sees is soon forgotten.',
        board: {
          title: 'ANSC 202 · Lesson 16: Finish and show it',
          lines: [
            'A one-page summary beside the sheet',
            'A résumé line that is honest and specific',
            'Sixty seconds for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with a one-page summary. It is what someone reads before opening the sheet, and it may be all they read.' },
      {
        say: 'Put the herd, the goal, the dates and the key results on one page. If you used a case herd, say so in the first line. Honesty is part of the work.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Herd: size, species, real or case herd',
            'Goal and season dates',
            'Results or expected results, in numbers',
            'What I checked, what a reviewer found, what I fixed',
          ],
        },
      },
      { say: 'Keep the folder tidy: the sheet, the PDF and the plan. Three clearly named files are easier to show than ten.' },
      { say: 'Save two files: the sheet, and the summary as a PDF. Name them clearly. “breeding-record-book-v2” beats “final-final-new.”' },
      { say: 'Remove names and private data before sharing. If the herd is a real person’s, show them the file first and keep only what they agree to.' },
      {
        check: {
          ask: 'You built the project on a neighbor’s real herd records. Before putting it in an online portfolio, what do you do?',
          replies: [
            'Post it, since you did the work',
            'Remove or change names and ask the neighbor before sharing anything from his records',
            'Post only the cow numbers',
            'Post it without saying where it came from',
          ],
          right: 1,
          why: 'The records are the neighbor’s. Get his okay, and take out names and details he did not agree to share. A professional protects the people she works for.',
        },
      },
      { say: 'Now the résumé. One line a project: a strong verb, what you made, and a number. Plain and true beats grand.' },
      {
        say: 'Say what the project was. If it was a case herd or practice data, say so. An employer who learns later it was not real will doubt the rest.',
        board: {
          title: 'A good résumé line',
          lines: [
            'Verb + what you built + a number',
            '“Built a breeding record book for a 30-cow case herd”',
            '“Tracked due dates, days open and pregnancy rate”',
            'Say real or case herd. Never inflate it.',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Expert in livestock genetics',
            'Built a record book for a 30-cow case herd tracking due dates and days open',
            'Managed a large breeding operation',
            'Did a school project about cows',
          ],
          right: 1,
          why: 'It begins with a verb, says what was built, gives a number and is honest about the herd. The others are vague or claim more than was done.',
        },
      },
      { say: 'An interviewer may say: tell me about a project. A good answer takes a minute: the situation, what you did, the result, what you learned.' },
      {
        code: {
          title: 'Your résumé line and your minute',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a 60-second interview answer in four short parts: situation, what you did, the result and what you learned.',
          starter: '',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'At least five sentences', sentences: [5, null] },
            { name: 'Says what was built', uses: '\\b(built|made|created|developed)\\b', flags: 'i' },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Says what you learned', uses: '\\b(learned|learnt|found out|realized)\\b', flags: 'i' },
          ],
          hints: [
            'Résumé line first: verb, what you built, a number. Then the interview answer in four parts.',
            'Mention what a test or review caught, and end with one thing you learned about breeding records.',
          ],
          solution: 'Built a breeding-season record book for a 30-cow case herd that tracks due dates, days open and pregnancy rate. The situation: I wanted to turn what I learned in animal breeding into something I could use. I built a spreadsheet with formulas for due dates and days open and tested it against rows I worked by hand. My reviewer found that my pregnancy rate counted the heading row, and I fixed it. I learned that a formula copies mistakes as faithfully as facts, so I check every one by hand.',
          review: 'A good answer states what was built with a number, says honestly that it was a case herd, describes a concrete test or mistake and ends with a real lesson. It stays near a minute when spoken.',
          after: 'Say it aloud twice. If it sounds like you, you are ready.',
        },
      },
      { say: 'Where next? This class sits between animal science and the courses on health and welfare, and on production systems. Those are ANSC 301 and ANSC 302.' },
      {
        say: 'Outside the game, there are real next steps. Many are free or cheap, and an employer notices each one.',
        board: {
          title: 'What to do next',
          lines: [
            'Beef Quality Assurance training, free online at bqa.org',
            'A 4-H or FFA project, or volunteer at a farm',
            'Your state’s extension service: fact sheets and short courses',
            'A hands-on insemination (AI) course with an instructor',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: what is one thing in the project that you could do again on a real herd, and what would you change?',
          look: ['record', 'check', 'herd', 'change'],
          model: 'I would use the same sheet with the due-date and days-open formulas on a real herd, and test it on a few cows first. I would add a flag for late cows and ask the owner what he wants to see before I design the columns.',
        },
      },
      { pause: PAUSE },
      { say: 'You began this class with a bag of tokens and a Punnett square. You leave with a tool, a method and a file to show. That is real work.' },
    ],
    recap: [
      'Finish with a one-page summary and clear file names. Say whether the herd is real or a case herd, and protect any real owner’s information.',
      'A résumé line is a verb, what you built and a number, and it is honest about what the project was.',
      'An interview minute has four parts: the situation, what you did, the result and what you learned.',
      'Next steps: BQA training, 4-H or FFA, your extension service, ANSC 301 and 302, and a hands-on insemination course with an instructor.',
    ],
    words: [
      { term: 'portfolio', means: 'a small collection of your work that you can show to others' },
      { term: 'Beef Quality Assurance', means: 'a national training program in responsible cattle care and handling, often called BQA' },
      { term: 'extension service', means: 'a state university program that gives farmers and the public free practical guidance' },
      { term: 'summary page', means: 'a one-page overview that sits in front of the full work' },
    ],
    homework: {
      deed: 'Project step 4: finish the summary page and write your résumé line',
      how: '1. Write the one-page summary and save it as a PDF beside the sheet. 2. Remove private names and check you have permission for anything from a real herd. 3. Write one honest résumé line and a 60-second interview answer, and say the answer aloud twice. 4. Take one next step from the list: look up BQA training, a 4-H club or your state extension office, and note it. 5. Keep the files together in one folder.',
      link: 'https://www.bqa.org',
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
  {
    ask: 'A cow is bred on June 1. Using 283 days of gestation, and counting through a February with 28 days, when is she due?',
    replies: ['February 25', 'March 1', 'March 11', 'March 26'],
    right: 2,
    why: 'Counting from June 1: Jun 29, Jul 60, Aug 91, Sep 121, Oct 152, Nov 182, Dec 213, Jan 244, Feb 272. The last 11 days land on March 11.',
  },
  {
    ask: 'A cow calved February 20 and conceived June 10, 110 days later. What is her calving interval?',
    replies: ['393 days', '365 days', '283 days', '110 days'],
    right: 0,
    why: 'Calving interval is days open plus gestation: 110 + 283 = 393 days, a month longer than the 365 a herd aims for.',
  },
  {
    ask: 'Two cattle that are Bb Pp (black over red, polled over horned) are mated. What share of calves are expected to be red and horned?',
    replies: ['3 in 16', '9 in 16', '1 in 4', '1 in 16'],
    right: 3,
    why: 'Red needs bb (1 in 4) and horned needs pp (1 in 4), and the two are independent: ¼ × ¼ = 1 in 16.',
  },
  {
    ask: 'A black calf has two Bb parents. What is the chance it is a carrier of red?',
    replies: ['1 in 2', '2 in 3', '1 in 4', '3 in 4'],
    right: 1,
    why: 'Bb × Bb gives BB, Bb, Bb and bb. The calf is black, so bb is ruled out, leaving three outcomes of which two are Bb.',
  },
  {
    ask: 'A herd averages 500 lb. Selected sires average 580 lb and selected dams 520 lb. With h² = 0.30, how much should the next crop gain?',
    replies: ['15 lb', '24 lb', '30 lb', '80 lb'],
    right: 0,
    why: 'Sire edge 80, dam edge 20, so S = 50. R = 0.30 × 50 = 15 lb.',
  },
  {
    ask: 'A herd gains 24 lb per generation and its generation interval is 6 years. What is the gain per year?',
    replies: ['144 lb', '30 lb', '4 lb', '18 lb'],
    right: 2,
    why: 'Gain per year is the gain per generation divided by the interval: 24 ÷ 6 = 4 lb a year.',
  },
  {
    ask: 'Why should a semen tank not be carried in a closed car cab?',
    replies: [
      'The straws would freeze solid',
      'The tank is too heavy for a seat',
      'The cold would break the windows',
      'Nitrogen gas can leak out and displace the air in a small closed space',
    ],
    right: 3,
    why: 'Liquid nitrogen boils off into gas that pushes oxygen out of a closed space. Carry the tank somewhere with air moving, strapped down.',
  },
  {
    ask: 'A herd has 90 percent of cows pregnant, but only 35 percent of calves came in the first 21 days. What is the best first step?',
    replies: [
      'Cull all the cows that calved late',
      'Look at heat detection, bull fertility and body condition early in the season',
      'Ignore it, since 90 percent is high',
      'Buy a heavier bull',
    ],
    right: 1,
    why: 'A high final rate with a late spread means many cows missed the early cycles. The causes to check are detection, the bulls and condition.',
  },
  {
    ask: 'A technician bred 60 cows with 90 services and found 60 pregnant. What are the services per conception?',
    replies: ['0.67', '67', '1.5', '150'],
    right: 2,
    why: 'Services per conception is services divided by pregnancies: 90 ÷ 60 = 1.5. Lower is better.',
  },
  {
    ask: 'You wrote a due-date formula in your project sheet. What is the best way to test it before you trust it?',
    replies: [
      'Compare it with a few due dates you worked out by hand',
      'Copy it down the whole column and assume it is right',
      'Ask the sheet to recalculate',
      'Change the font so you can read it',
    ],
    right: 0,
    why: 'A hand-worked case is an independent answer. If the sheet matches it, the formula is probably right; if not, you found the error early.',
  },
];

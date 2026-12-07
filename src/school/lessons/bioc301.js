// BIOC 301 — Human Biochemistry. Professor Lakshmi Iyengar, the Pre-Med Lab (the Teaching
// Infirmary, Heartsease). How the organs share fuel fed and fasting, how fats and
// cholesterol travel and clog, how hormones and enzymes go wrong in diabetes and the
// inborn errors, and how a metabolic panel reads the whole. Stations: 0 the demonstration
// table (a glucose trace; sample reports), 1 the microscopes (Tomasz: the pancreatic
// islets), 2 the centrifuge (a milky plasma sample). Assumes chem301's pathways (glycolysis,
// the citric acid cycle, beta oxidation, gluconeogenesis). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bioc301-1',
    title: 'Fed and fasting: sharing fuel between organs',
    minutes: 14,
    goals: [
      'Say what insulin and glucagon tell the liver, muscle and fat to do',
      'Follow glucose, fatty acids and ketone bodies between organs from a meal to a long fast',
      'Explain why muscle cannot share its glycogen and fat cannot become glucose',
    ],
    steps: [
      {
        say: "Welcome back to the Pre-Med Lab. You know the pathways from chemistry. Today we put them in a body, where they have to be shared out.",
        board: {
          title: 'BIOC 301 · Lesson 1: Fed and fasting',
          lines: [
            'Each organ has its own fuel and its own job',
            'Fed: insulin says store',
            'Fasting: glucagon says release',
            'Days without food: fat and ketones spare protein',
          ],
        },
      },
      { say: "In clinic, a patient who skipped a meal and a patient who ate a big one can have very different blood tests. Today you learn why, organ by organ." },
      {
        say: 'Think of five departments of one company. Each takes up fuel in its own way.',
        board: {
          title: 'The cast of organs',
          lines: [
            'Liver: the distributor; makes, stores and ships glucose',
            'Muscle: keeps its glycogen for itself',
            'Fat tissue: stores triglyceride, releases fatty acids',
            'Brain: runs mostly on glucose; about 120 g a day',
            'Red blood cells: glucose only, no mitochondria',
          ],
        },
      },
      { say: 'Red cells have no mitochondria, so they only run glycolysis and make lactate. The brain burns fatty acids poorly. Both need steady blood glucose.' },
      {
        say: 'After a meal, blood glucose rises and the pancreas releases insulin. This is the fed, or absorptive, state, a few hours long.',
        board: {
          title: 'Fed state: insulin high',
          lines: [
            'Liver: stores glycogen, makes fat, stops making glucose',
            'Muscle: takes in glucose (GLUT4), stores glycogen',
            'Fat: takes in glucose and fatty acids, stores triglyceride',
            'All: protein is built from the amino acids absorbed',
            'Fat tissue stops breaking down its stored fat',
          ],
        },
      },
      { say: 'Insulin is the storage signal. It moves GLUT4 transporters to the surface of muscle and fat cells, and switches the liver from making to saving.' },
      {
        check: {
          ask: 'Two hours after a large pasta meal, what is the liver doing?',
          replies: [
            'Storing glycogen and making fat; releasing no new glucose',
            'Breaking down glycogen to raise blood glucose',
            'Making ketone bodies from stored fat',
          ],
          right: 0,
          why: 'Insulin is high, so the liver builds glycogen, makes fatty acids and stops gluconeogenesis. Breaking glycogen down and making ketones belong to the fasting state.',
        },
      },
      {
        say: 'Hours later the meal is gone. Insulin falls and glucagon rises. This is the fasting state, and now the liver has to supply the brain.',
        board: {
          title: 'Fasting: glucagon high, insulin low',
          lines: [
            'Liver glycogen breaks down to glucose (glycogenolysis)',
            'Then the liver makes new glucose (gluconeogenesis)',
            'Fat tissue releases fatty acids and glycerol',
            'Muscle and liver burn fatty acids, sparing glucose',
            'Brain and red cells keep the glucose',
          ],
        },
      },
      { say: 'Liver glycogen lasts roughly a day. The muscle store is bigger, but muscle has no glucose-6-phosphatase, so it cannot put that glucose into blood.' },
      {
        lab: {
          title: 'A day of blood glucose',
          at: 0,
          intro: 'Come over to the demonstration table. This is a continuous glucose monitor trace from a healthy volunteer, one full day.',
          steps: [
            {
              do: 'Read the overnight line',
              see: 'From midnight to 7 AM the line is nearly flat, about 80 to 90 mg/dL, even though nothing has been eaten for hours.',
            },
            {
              do: 'Find breakfast at 8 AM',
              see: 'The line climbs to about 130 mg/dL by 9 AM, then sinks back toward 90 by 10:30. The curve is a hill, and then it is level again.',
            },
            {
              do: 'Ask what brought it back down',
              ask: 'Which hormone is mainly responsible for the fall after breakfast?',
              replies: ['Insulin from the pancreas', 'Glucagon from the pancreas', 'Adrenaline from the adrenal gland'],
              right: 0,
              why: 'Rising glucose makes beta cells release insulin. Insulin sends glucose into muscle and fat and tells the liver to stop releasing it. Glucagon does the opposite.',
            },
            {
              do: 'Look at the 5 AM reading again',
              ask: 'Nine hours since food, yet the trace sits at 85. Where is the glucose coming from?',
              replies: ['From the liver, from glycogen and new glucose', 'From muscle glycogen released into blood', 'From fat, turned straight into glucose'],
              right: 0,
              why: 'The liver supplies it. Muscle cannot release glucose, and human cells cannot turn fatty acids into net glucose, so only the liver covers the brain’s needs.',
            },
            {
              do: 'Note the 3 PM walk',
              see: 'During a 20-minute walk the line dips a few mg/dL. Working muscle takes up glucose even with little insulin around, one reason exercise helps.',
            },
          ],
          record: 'In your own words: why is the overnight line flat, and what would happen to the brain if it were not?',
          after: 'That is the liver working all night. You are never really "between meals" as far as your brain is concerned.',
        },
      },
      {
        say: 'Where does new glucose come from? Lactate, glycerol and amino acids. Fatty acids are not on the list, and the reason is important.',
      },
      { say: 'Fatty acids break down to acetyl-CoA, and in humans acetyl-CoA cannot make net glucose. Its carbons leave the cycle as CO₂ first.' },
      { say: 'So the sources are lactate (from red cells and muscle, the Cori cycle), glycerol from triglyceride, and amino acids, especially alanine.' },
      {
        check: {
          ask: 'A starving person has plenty of body fat. Why can that fat not keep the brain supplied with glucose by itself?',
          replies: [
            'Fat cells cannot release anything into the blood',
            'Fatty acids give acetyl-CoA, which cannot make net glucose; only glycerol can',
            'The brain cannot use any substance from fat',
          ],
          right: 1,
          why: 'Only the glycerol backbone, about a tenth of a triglyceride’s mass, can become glucose. The fatty acids are burned for energy or made into ketones.',
        },
      },
      {
        say: 'So in a long fast the liver makes ketone bodies: small, water-soluble fuels made from acetyl-CoA that can cross into the brain.',
        board: {
          title: 'Prolonged fasting: ketones',
          lines: [
            'Liver makes acetoacetate and β-hydroxybutyrate',
            'Fatty acids flood the liver; oxaloacetate goes to glucose',
            'Acetyl-CoA piles up and is turned into ketones',
            'Brain, heart and muscle burn them; red cells cannot',
            'The liver itself cannot use them',
          ],
        },
      },
      { say: 'After a few days the brain gets much of its energy from ketones. It needs less glucose, so less muscle protein is broken down.' },
      {
        check: {
          ask: 'After a week of fasting, which organ cannot use ketone bodies at all?',
          replies: ['The brain', 'The heart', 'The red blood cells'],
          right: 2,
          why: 'Ketones are burned in mitochondria, and red blood cells have none. They still depend on glucose even in a long fast, which the liver keeps making from glycerol and amino acids.',
        },
      },
      {
        say: 'Stores matter, so let us put numbers on them. Fat holds about 9 kcal per gram. Glycogen holds about 4.',
        board: {
          title: 'Fuel stores, roughly',
          lines: [
            'Liver glycogen: about 100 g (about 400 kcal)',
            'Muscle glycogen: about 400 g, kept for muscle',
            'Fat: say 15 kg × 9 kcal/g = 135,000 kcal',
            'Brain: about 120 g glucose per day',
            'Compare: fat covers weeks; liver glycogen covers hours',
          ],
        },
      },
      {
        solve: {
          title: 'How long does liver glycogen last?',
          prompt: 'Suppose the liver holds 100 g of glycogen and the brain, alone, uses 120 g of glucose a day. About how many hours would the liver’s glycogen cover the brain? This is a rough estimate.',
          answer: 20,
          tolerance: 1,
          unit: 'hours',
          hints: [
            'Days = grams stored ÷ grams used per day. Then change days to hours.',
            '100 ÷ 120 = 0.83 of a day. Multiply by 24.',
          ],
          solution: '100 g ÷ 120 g/day = 0.83 day. 0.83 × 24 h = 20 hours. The brain alone would drain the liver in about a day; the rest of the body draws on it too, so gluconeogenesis begins well before that.',
          after: 'So the liver switches to making new glucose within hours, which is why that overnight line stays flat.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what changes in the liver between the two hours after a meal and many hours after it?',
          look: ['insulin', 'glucagon', 'glycogen', 'gluconeogenesis'],
          model: 'After a meal, insulin is high, so the liver stores glycogen and makes fat. Hours later insulin is low and glucagon is high, so the liver breaks down glycogen and then makes new glucose from lactate, glycerol and amino acids to keep blood glucose steady for the brain and red cells.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: insulin says store, glucagon says release, and the liver feeds the brain until the fat’s ketones can take over.' },
    ],
    recap: [
      'Fed: insulin is high, GLUT4 opens muscle and fat to glucose, and the liver stores glycogen and fat.',
      'Fasting: glucagon is high, and the liver breaks down glycogen and then makes new glucose from lactate, glycerol and amino acids.',
      'Fatty acids cannot make net glucose, and muscle cannot export glucose. Only the liver supplies the blood.',
      'In a long fast the liver makes ketones, which the brain learns to burn. Red blood cells still need glucose.',
    ],
    words: [
      { term: 'insulin', means: 'the hormone that says "store": it lowers blood glucose' },
      { term: 'glucagon', means: 'the hormone that says "release": it raises blood glucose through the liver' },
      { term: 'glycogenolysis', means: 'breaking down glycogen to release glucose' },
      { term: 'gluconeogenesis', means: 'making new glucose from lactate, glycerol and amino acids' },
      { term: 'ketone bodies', means: 'acetoacetate and β-hydroxybutyrate: fuels the liver makes from fat in a fast' },
      { term: 'Cori cycle', means: 'lactate from muscle and red cells goes to the liver, which turns it back into glucose' },
    ],
    homework: {
      deed: 'Draw the fed and fasting map from memory, then check it',
      how: 'On one sheet of paper, draw the liver, muscle, fat tissue, brain and red blood cells. Draw arrows for glucose, fatty acids, lactate and ketones in the fed state in one color and in a long fast in another. Then compare it with your chemistry notes and mark every arrow you missed or got wrong.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bioc301-2',
    title: 'Fats, cholesterol and heart disease',
    minutes: 14,
    goals: [
      'Follow dietary fat and cholesterol through chylomicrons, VLDL, LDL and HDL',
      'Explain how LDL builds plaque and how statins lower it',
      'Read a lipid panel and calculate LDL from the other numbers',
    ],
    steps: [
      {
        say: 'Fat and water do not mix, yet your blood is mostly water. So how does fat travel? In packages. Today we follow the packages.',
        board: {
          title: 'BIOC 301 · Lesson 2: Fats and cholesterol',
          lines: [
            'Lipoproteins: fat in a protein-coated package',
            'From the gut, to the liver, to the arteries',
            'LDL, HDL and plaque',
            'The lipid panel, and a formula',
          ],
        },
      },
      { say: 'Heart disease is the leading cause of death in the U.S. Most of what you will learn today is why, and where a medicine can step in.' },
      {
        say: 'A lipoprotein is a sphere with a core of triglyceride and cholesterol ester and a shell of phospholipid and protein. The proteins are apolipoproteins.',
        board: {
          title: 'The four packages',
          lines: [
            'Chylomicron: dietary fat from gut; apoB-48; least dense',
            'VLDL: liver’s fat for the body; apoB-100',
            'LDL: cholesterol-rich; apoB-100; "bad" cholesterol',
            'HDL: returns cholesterol to the liver; apoA-I; densest',
            'More protein, less fat means denser',
          ],
        },
      },
      { say: 'After a meal, gut cells absorb the fat and pack it into chylomicrons. These enter the lymph, then the blood, and can turn plasma cloudy.' },
      { say: 'An enzyme on capillary walls, lipoprotein lipase, strips off fatty acids for muscle and fat to use. The remnant goes to the liver.' },
      { say: 'The liver packs its fat into VLDL and sends it to the body. As lipase strips it, VLDL shrinks and becomes LDL, which is mostly cholesterol.' },
      { say: 'Cells take up LDL through the LDL receptor, which grabs apoB-100. HDL goes the other way: it brings cholesterol from tissues to the liver.' },
      {
        check: {
          ask: 'Which particle carries fat from a cheeseburger out of the gut into the blood?',
          replies: ['HDL', 'LDL', 'VLDL', 'A chylomicron'],
          right: 3,
          why: 'Chylomicrons are built in the intestinal cells from absorbed dietary fat. VLDL carries the liver’s own fat, and LDL and HDL are mostly cholesterol carriers.',
        },
      },
      {
        say: 'Cholesterol is not a poison. Cells need it for membranes, and the body builds bile acids, steroid hormones and vitamin D from it.',
        board: {
          title: 'Making cholesterol, and statins',
          lines: [
            'The liver builds cholesterol from acetyl-CoA',
            'The slow step is HMG-CoA reductase',
            'Statins block that enzyme',
            'The liver then makes more LDL receptors',
            'More receptors pull more LDL out of the blood',
          ],
        },
      },
      { say: 'Statins typically lower LDL by roughly a third to a half, depending on the drug and dose. They are among the most studied medicines there are.' },
      {
        lab: {
          title: 'Spinning a milky sample',
          at: 2,
          intro: 'Come over to the centrifuge. Here is a tube of plasma from a patient drawn after a fatty meal. It looks like milk.',
          steps: [
            {
              do: 'Look at the tube before the spin',
              see: 'The plasma is cloudy and whitish instead of pale yellow and clear. The cloudiness is fat, carried in large particles.',
            },
            {
              do: 'Balance it and spin it',
              see: 'You put a matching tube opposite and spin it hard. A creamy white layer rises to the top, with clearer yellow plasma below.',
            },
            {
              do: 'Think about the cream layer',
              ask: 'Why does the cream layer end up at the top?',
              replies: ['Those particles are the least dense, mostly fat', 'Those particles are the heaviest', 'Fat reacts with the tube wall'],
              right: 0,
              why: 'Fat is less dense than water. Chylomicrons are mostly triglyceride and very little protein, so they float. HDL, rich in protein, is the densest.',
            },
            {
              do: 'Read the triglyceride result: 450 mg/dL',
              ask: 'The lab’s triglyceride is 450 mg/dL. Can the usual LDL formula be trusted?',
              replies: ['Yes; it works at any level', 'No; it is valid only below about 400', 'Only if the patient fasted a year'],
              right: 1,
              why: 'The formula assumes VLDL is about one fifth of triglycerides. That breaks down when triglycerides pass about 400 mg/dL, so the lab measures LDL directly.',
            },
          ],
          record: 'In your own words: what makes a plasma sample look milky, and how would you prove it is fat?',
          after: 'That is why some lipid tests ask you to fast. A fatty meal clouds the plasma and can change the numbers.',
        },
      },
      {
        say: 'Now the damage. LDL slips under the lining of an artery and is chemically altered there. White cells swallow it and swell with fat.',
        board: {
          title: 'How a plaque forms',
          lines: [
            'LDL enters the artery wall; it is oxidized',
            'Macrophages eat it and become foam cells',
            'A fatty streak grows into a plaque with a cap',
            'The cap cracks; a clot forms on it',
            'Heart attack (heart) or stroke (brain)',
          ],
        },
      },
      { say: 'Risk is not only LDL. Smoking, blood pressure, diabetes, age and family history all add to it, so goals are set for the whole person.' },
      {
        check: {
          ask: 'A young adult has an LDL above 190 mg/dL and a parent with a heart attack in the 40s. What kind of defect fits best?',
          replies: [
            'A defective LDL receptor, so LDL stays in the blood',
            'A missing chylomicron enzyme in the gut',
            'Too much HDL taking cholesterol out of the liver',
          ],
          right: 0,
          why: 'Familial hypercholesterolemia is classically an LDL receptor problem: cells cannot clear LDL, and the blood level runs high from birth. Treatment starts early.',
        },
      },
      {
        say: 'A lipid panel reports four numbers. Learn the common cutoffs, in mg/dL, but remember the goals are set by a doctor for each person.',
        board: {
          title: 'Lipid panel, adult cutoffs (mg/dL)',
          lines: [
            'Total cholesterol: under 200 desirable',
            'LDL: under 100 optimal; 160–189 high; 190+ very high',
            'HDL: under 40 is low (under 50 in women is often used)',
            'Triglycerides: under 150 normal; 200–499 high',
          ],
        },
      },
      {
        say: 'Many labs calculate LDL rather than measure it, with the Friedewald formula. It assumes VLDL is one fifth of the triglycerides.',
        board: {
          title: 'The Friedewald formula',
          lines: [
            'LDL = total cholesterol − HDL − (triglycerides ÷ 5)',
            'Example: total 210, HDL 50, TG 150',
            'LDL = 210 − 50 − 30 = 130 mg/dL',
            'Not valid when triglycerides are 400 or more',
          ],
        },
      },
      {
        solve: {
          title: 'Calculating LDL',
          prompt: 'A panel shows total cholesterol 240, HDL 40 and triglycerides 200 (all mg/dL). Use the Friedewald formula to find the LDL.',
          answer: 160,
          unit: 'mg/dL',
          hints: [
            'LDL = total − HDL − TG/5. First find TG ÷ 5.',
            '200 ÷ 5 = 40. Now 240 − 40 − 40.',
          ],
          solution: 'VLDL estimate = 200 ÷ 5 = 40. LDL = 240 − 40 − 40 = 160 mg/dL, in the "high" range.',
          after: 'And that number is a reason to talk to a doctor about the whole picture, not a diagnosis by itself.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how does a statin lower the LDL in your blood, even though it acts inside liver cells?',
          look: ['HMG-CoA', 'receptor', 'liver', 'LDL'],
          model: 'A statin blocks HMG-CoA reductase, the slow step in making cholesterol, so liver cells make less of their own. They respond by making more LDL receptors on their surface, and those receptors pull more LDL out of the blood.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: fat travels in packages, the LDL package builds plaque, and the panel lets us see how many are out there.' },
    ],
    recap: [
      'Chylomicrons carry dietary fat from the gut; VLDL carries the liver’s fat and becomes LDL; HDL returns cholesterol to the liver.',
      'LDL is cleared by the LDL receptor. Too much of it enters the artery wall and builds plaque.',
      'Statins block HMG-CoA reductase, the liver makes more LDL receptors, and blood LDL falls.',
      'LDL = total − HDL − TG/5, valid only if triglycerides are under 400 mg/dL.',
    ],
    words: [
      { term: 'lipoprotein', means: 'a package of fat and protein that carries lipids through the blood' },
      { term: 'chylomicron', means: 'the lipoprotein that carries dietary fat from the gut' },
      { term: 'LDL', means: 'low-density lipoprotein: the cholesterol-rich package that builds plaque' },
      { term: 'HDL', means: 'high-density lipoprotein: it returns cholesterol to the liver' },
      { term: 'statin', means: 'a drug that blocks HMG-CoA reductase and lowers LDL' },
      { term: 'atherosclerosis', means: 'plaque building up in artery walls' },
    ],
    homework: {
      deed: 'Read five nutrition labels and one lipid report',
      how: 'Pick five foods at home and write down saturated fat, trans fat and fiber per serving. Rank them. Then read the MedlinePlus page on cholesterol, and apply the Friedewald formula to the sample panel in the lesson with a different set of numbers you make up. Check your answers against a calculator.',
      link: 'https://medlineplus.gov/cholesterol.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bioc301-3',
    title: 'Hormones, diabetes and metabolic disorders',
    minutes: 14,
    goals: [
      'Trace how a rise in glucose becomes insulin release and a response in cells',
      'Distinguish type 1 from type 2 diabetes and follow untreated type 1 to ketoacidosis',
      'Link phenylketonuria, a glycogen storage disease and a fat-oxidation defect to the step that is broken',
    ],
    steps: [
      {
        say: 'Last lesson we met the fed and fasting states. Today we meet what happens when the controls themselves fail.',
        board: {
          title: 'BIOC 301 · Lesson 3: Hormones and disorders',
          lines: [
            'How a beta cell senses glucose',
            'Type 1 and type 2 diabetes',
            'Diagnosis: glucose and A1c',
            'Inborn errors: one broken enzyme, a pattern of symptoms',
          ],
        },
      },
      { say: 'Every disorder today follows one rule: find the broken step, and you can predict what builds up and what runs short.' },
      {
        say: 'Start with the sensor. A pancreatic beta cell takes up glucose in proportion to the level in blood, so its ATP rises as glucose rises.',
        board: {
          title: 'How a beta cell releases insulin',
          lines: [
            'Glucose enters (GLUT2); glycolysis raises ATP',
            'ATP closes the potassium channels',
            'The cell depolarizes; calcium channels open',
            'Calcium floods in; insulin vesicles fuse and release',
          ],
        },
      },
      { say: 'Insulin binds a receptor on muscle and fat cells. Its tyrosine kinase signal moves GLUT4 to the surface, and the cell takes up glucose.' },
      { say: 'Below about 70 mg/dL the body fights back: glucagon, adrenaline, cortisol and growth hormone push glucose up. Shaking and sweating are the alarm.' },
      {
        lab: {
          title: 'The pancreatic islets',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz has a stained slide of pancreas. Somewhere in it are the cells that make insulin.',
          steps: [
            {
              do: 'Find the tissue at low power',
              see: 'Most of the slide is a sea of dark-staining, grape-like clusters. Scattered among them are pale, round patches with no duct.',
            },
            {
              do: 'Name the pale patches',
              ask: 'These pale clusters are the endocrine part of the pancreas. What are they called?',
              replies: ['Glomeruli', 'Villi', 'Islets of Langerhans'],
              right: 2,
              why: 'The islets of Langerhans hold the cells that make insulin, glucagon and other hormones. Glomeruli are in the kidney, and villi line the small intestine.',
            },
            {
              do: 'Move to high power on one islet',
              see: 'Pale cells in cords sit beside many tiny capillaries. No duct leaves an islet: hormones go directly into the blood.',
            },
            {
              do: 'Think about how much is islet',
              ask: 'About what fraction of the pancreas is islet tissue?',
              replies: ['About half', 'About 1 to 2 percent', 'About 90 percent'],
              right: 1,
              why: 'The dark clusters, the acinar cells, are most of the organ: they make digestive enzymes. Only a sliver is islet, yet it controls the body’s sugar.',
            },
          ],
          record: 'In your own words: how can you tell an endocrine tissue from an exocrine one on a slide?',
          after: 'A tiny part of one organ, and yet it decides whether a person has diabetes.',
        },
      },
      {
        say: 'Diabetes means too much glucose in the blood from too little insulin action. There are two main kinds, with very different causes.',
        board: {
          title: 'Type 1 and type 2 diabetes',
          lines: [
            'Type 1: the immune system destroys beta cells',
            '  No insulin at all; it must be given',
            'Type 2: cells resist insulin; beta cells tire',
            '  Linked to weight, inactivity and genes',
            'Both: high glucose damages vessels and nerves over years',
          ],
        },
      },
      { say: 'Without insulin, glucose cannot enter muscle and fat, and the liver keeps making more. Blood glucose climbs while the cells themselves starve.' },
      {
        say: 'Above about 180 mg/dL glucose spills into the urine and drags water with it: constant thirst, frequent urination, weight loss.',
        board: {
          title: 'Untreated type 1: the chain',
          lines: [
            'No insulin: fat tissue breaks down fat unopposed',
            'The liver turns the fatty acids into ketone bodies',
            'Ketones are acids; the blood turns acidic',
            'Diabetic ketoacidosis: an emergency',
            'Fast, deep breathing; fruity breath (acetone)',
          ],
        },
      },
      {
        check: {
          ask: 'A teenager has glucose 480 mg/dL, ketones in the urine and deep, rapid breathing. Which is the best explanation?',
          replies: [
            'Type 2 diabetes from eating too much sugar',
            'Insulin deficiency leading to ketoacidosis, as in type 1',
            'A beta cell that makes too much insulin',
          ],
          right: 1,
          why: 'No insulin means unopposed fat breakdown, ketones and acid; the fast breathing blows off CO₂ to compensate. It is an emergency treated with insulin and fluids.',
        },
      },
      { say: 'Type 2 is treated first with food and activity, then a drug like metformin, which lowers the liver’s glucose output. Other drugs and insulin follow.' },
      {
        say: 'How is it diagnosed? With glucose and with A1c, the percent of hemoglobin that has glucose stuck to it. It reflects the last two to three months.',
        board: {
          title: 'Diagnosing diabetes (adults, U.S.)',
          lines: [
            'Fasting glucose: 126 mg/dL or more',
            'A1c: 6.5% or more',
            '2-hour glucose tolerance test: 200 mg/dL or more',
            'Prediabetes: fasting 100–125, or A1c 5.7–6.4%',
            'A single result is usually repeated to confirm',
          ],
        },
      },
      {
        say: 'A1c can be turned into an average glucose, eAG. The formula is eAG = 28.7 × A1c − 46.7 mg/dL. For example, an A1c of 7% means about 154.',
      },
      {
        solve: {
          title: 'Estimated average glucose',
          prompt: 'A patient’s A1c is 8.0%. Use eAG = 28.7 × A1c − 46.7. What is the estimated average glucose, in mg/dL?',
          answer: 183,
          tolerance: 1,
          unit: 'mg/dL',
          hints: [
            'Multiply 28.7 by 8.0 first.',
            '28.7 × 8.0 = 229.6. Now subtract 46.7.',
          ],
          solution: '28.7 × 8.0 = 229.6. 229.6 − 46.7 = 182.9, about 183 mg/dL.',
          after: 'An A1c of 8 is a fairly high average. Each point of A1c is about 29 mg/dL.',
        },
      },
      {
        say: 'Now the inborn errors: one gene, one broken enzyme. Each shows the same lesson in miniature.',
        board: {
          title: 'Three broken steps',
          lines: [
            'PKU: no phenylalanine hydroxylase; Phe builds up',
            'Glycogen storage I: no glucose-6-phosphatase',
            '  The liver cannot release glucose: low sugar in a fast',
            'MCAD: cannot burn medium-chain fatty acids',
            '  Low sugar in a fast, with few ketones',
          ],
        },
      },
      { say: 'In PKU, phenylalanine cannot become tyrosine and piles up. A newborn heel-stick screens for it, and a low-phenylalanine diet prevents the harm.' },
      {
        check: {
          ask: 'A child gets very low blood sugar after a short fast, has an enlarged liver full of glycogen, and lactic acid is high. Which step is likely broken?',
          replies: [
            'Phenylalanine hydroxylase',
            'The LDL receptor',
            'Glucose-6-phosphatase, so the liver cannot release glucose',
          ],
          right: 2,
          why: 'Without glucose-6-phosphatase the liver stores glycogen but cannot free the glucose, either from glycogen or from gluconeogenesis. That is glycogen storage disease type I.',
        },
      },
      {
        check: {
          ask: 'An infant has low blood sugar after not eating overnight, with very few ketones in the urine. What fits best?',
          replies: [
            'A defect in burning fatty acids, such as MCAD deficiency',
            'Type 1 diabetes',
            'Too much glucagon',
          ],
          right: 0,
          why: 'The body cannot burn fat in a fast, so it makes few ketones and burns through glucose. Low sugar with low ketones points to a fat-oxidation defect. Type 1 gives high sugar.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a person with untreated type 1 diabetes lose weight and make ketones even though their blood is full of glucose?',
          look: ['insulin', 'glucose', 'fat', 'ketone'],
          model: 'Without insulin, glucose cannot enter muscle and fat, so the cells act as if they were starving. Fat tissue breaks down fat without restraint, and the liver turns the fatty acids into ketone bodies, which are acids. The glucose in the blood is useless to the cells that cannot take it up.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: find the broken step and you can predict the symptoms, whether it is a hormone or an enzyme.' },
    ],
    recap: [
      'Glucose raises beta-cell ATP, closes K⁺ channels, opens Ca²⁺ channels and releases insulin. Insulin moves GLUT4 to the cell surface.',
      'Type 1 is autoimmune loss of insulin and can end in ketoacidosis. Type 2 is insulin resistance with tiring beta cells.',
      'Diabetes: fasting glucose ≥ 126, A1c ≥ 6.5%, or 2-hour test ≥ 200. eAG = 28.7 × A1c − 46.7.',
      'PKU, glycogen storage disease I and MCAD show how one broken enzyme gives a predictable pattern.',
    ],
    words: [
      { term: 'beta cell', means: 'the pancreatic islet cell that makes insulin' },
      { term: 'insulin resistance', means: 'cells respond poorly to insulin, so glucose stays high' },
      { term: 'ketoacidosis', means: 'a dangerous acid buildup from ketone bodies, as in untreated type 1 diabetes' },
      { term: 'A1c', means: 'the percent of hemoglobin with glucose attached; shows the past two to three months' },
      { term: 'metformin', means: 'a drug that lowers the liver’s glucose output and helps in type 2' },
      { term: 'phenylketonuria', means: 'PKU: an inherited failure to convert phenylalanine to tyrosine' },
      { term: 'inborn error of metabolism', means: 'an inherited enzyme defect with a predictable pattern of symptoms' },
    ],
    homework: {
      deed: 'Explain diabetes to a friend in five minutes',
      how: 'Choose a friend or relative. In five minutes, explain how insulin works, what goes wrong in type 1 and type 2, and why the symptoms follow. Do not use charts. Afterward write down the questions they asked and which one you could not answer, then look that up.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bioc301-4',
    title: 'Reading a metabolic panel',
    minutes: 14,
    goals: [
      'Name the tests in a basic and a comprehensive metabolic panel and what each reflects',
      'Calculate an anion gap and a corrected calcium and say what they mean',
      'Tell a liver-cell injury pattern from a bile-flow pattern, and keep one odd value in proportion',
    ],
    steps: [
      {
        say: 'A metabolic panel is a snapshot of everything we have studied: the fuel, the kidneys, the liver. Today you learn to read one like a doctor.',
        board: {
          title: 'BIOC 301 · Lesson 4: The metabolic panel',
          lines: [
            'What is on the panel',
            'Electrolytes and the anion gap',
            'Kidney tests; liver tests',
            'Calcium and albumin',
          ],
        },
      },
      { say: 'In clinic I read these every day. The skill is not memorizing ranges. It is asking which pathway a number is a window on.' },
      {
        say: 'The basic panel has eight tests. The comprehensive one adds six that read the liver and protein, for fourteen.',
        board: {
          title: 'BMP and CMP',
          lines: [
            'BMP (8): glucose, calcium, sodium, potassium,',
            '  CO₂ (bicarbonate), chloride, BUN, creatinine',
            'CMP adds (6): albumin, total protein, ALP,',
            '  ALT, AST, bilirubin',
          ],
        },
      },
      { say: 'Reference ranges differ a bit from lab to lab. The ones I use are typical adult values. Always use the range printed on the report in front of you.' },
      {
        say: 'Start with the electrolytes. They control water, nerves and the heart, and bicarbonate is the blood’s main buffer.',
        board: {
          title: 'Electrolytes, typical adult (mmol/L)',
          lines: [
            'Sodium 135–145: water balance',
            'Potassium 3.5–5.0: heart rhythm',
            'Chloride 98–107',
            'Bicarbonate (CO₂) 22–29: acid–base',
          ],
        },
      },
      { say: 'Potassium deserves respect. A value of 6.0 or more can cause a dangerous heart rhythm. A damaged sample can fake it, so repeat it quickly.' },
      {
        say: 'Now the anion gap. It is a quick check on acid in the blood: the sodium minus the chloride and bicarbonate. A normal gap is roughly 8 to 12.',
        board: {
          title: 'The anion gap',
          lines: [
            'Anion gap = Na − (Cl + HCO₃)',
            'Normal: Na 140, Cl 104, HCO₃ 24 → 140 − 128 = 12',
            'DKA: Na 138, Cl 98, HCO₃ 10 → 138 − 108 = 30',
            'A high gap means an added acid: ketones, lactate, toxins',
          ],
        },
      },
      { say: 'In ketoacidosis, ketone acids use up the bicarbonate and add anions the panel does not list. That is why the gap rises.' },
      {
        solve: {
          title: 'Calculate an anion gap',
          prompt: 'A patient has sodium 135, chloride 100 and bicarbonate 11 mmol/L. What is the anion gap?',
          answer: 24,
          unit: 'mmol/L',
          hints: [
            'Gap = Na − (Cl + HCO₃). Add the chloride and bicarbonate first.',
            '100 + 11 = 111. Now 135 − 111.',
          ],
          solution: '100 + 11 = 111. 135 − 111 = 24 mmol/L. Well above the normal 8 to 12, so there is an added acid.',
          after: 'A gap of 24 with that bicarbonate calls for an urgent search: ketones, lactate or a toxin.',
        },
      },
      {
        say: 'Kidney tests: creatinine is a muscle waste made at a steady rate and filtered by the kidney. BUN is urea, the liver’s waste from amino acids.',
        board: {
          title: 'Kidney tests',
          lines: [
            'Creatinine ~0.6–1.3 mg/dL: rises when filtering falls',
            'BUN ~7–20 mg/dL: also rises with dehydration',
            'BUN ÷ creatinine above 20: think dehydration',
            'eGFR from creatinine, age and sex: normal 90+',
            'Under 60 for 3 months: chronic kidney disease',
          ],
        },
      },
      { say: 'Creatinine is a late signal. Kidneys can lose about half their filtering before it leaves the normal range, so a rise from 1.0 to 2.0 matters.' },
      {
        check: {
          ask: 'A patient’s creatinine, normally 1.0 mg/dL, is now 2.4 mg/dL. What does this mean?',
          replies: [
            'The patient has more muscle than before',
            'The kidneys are filtering much less, so more creatinine stays in the blood',
            'The liver is making too much urea',
          ],
          right: 1,
          why: 'Creatinine is made at a steady rate, so its blood level depends on how well the kidney clears it. A doubling means filtering has fallen a great deal, perhaps by half or more.',
        },
      },
      {
        say: 'Liver tests: ALT and AST are enzymes inside liver cells. When cells are injured they leak, and the blood level rises. ALT is the more liver-specific.',
        board: {
          title: 'Liver tests, two patterns',
          lines: [
            'Cell injury: ALT and AST very high',
            '  hepatitis, acetaminophen overdose',
            'Bile flow blocked: ALP and bilirubin high',
            '  gallstone, bile duct tumor',
            'Albumin: made by liver; low in long-standing disease',
          ],
        },
      },
      { say: 'AST also comes from heart and muscle, and ALP also from bone. Bilirubin is the yellow breakdown product of heme; too much gives jaundice.' },
      { say: 'Albumin carries calcium. When albumin is low, total calcium reads low though active calcium is fine. Correct it: add 0.8 per 1 g/dL albumin under 4.' },
      {
        solve: {
          title: 'Corrected calcium',
          prompt: 'A patient has total calcium 7.2 mg/dL and albumin 2.5 g/dL. Use corrected Ca = measured Ca + 0.8 × (4.0 − albumin). What is the corrected calcium? (Example: 8.0 and albumin 3.0 gives 8.8.)',
          answer: 8.4,
          tolerance: 0.1,
          unit: 'mg/dL',
          hints: [
            'First 4.0 − 2.5. Then multiply by 0.8.',
            '4.0 − 2.5 = 1.5, and 0.8 × 1.5 = 1.2. Add that to 7.2.',
          ],
          solution: '4.0 − 2.5 = 1.5. 0.8 × 1.5 = 1.2. 7.2 + 1.2 = 8.4 mg/dL: just under the usual 8.5 to 10.2 range. Most of the low calcium was the low albumin.',
          after: 'Low albumin and low calcium together are one finding, not two.',
        },
      },
      {
        lab: {
          title: 'Five reports on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Simone has laid out five sample reports. Tell me what each one says.',
          steps: [
            {
              do: 'Read report 1: Na 138, Cl 102, HCO₃ 24, glucose 92',
              ask: 'What is its anion gap?',
              replies: ['12', '24', '8'],
              right: 0,
              why: '102 + 24 = 126, and 138 − 126 = 12. It is normal, and the glucose is normal too. A quiet report.',
            },
            {
              do: 'Read report 2: glucose 480, Na 132, Cl 97, HCO₃ 8',
              ask: 'The gap is 27. Together with the glucose, what is the pattern?',
              replies: ['Dehydration alone', 'High-gap acidosis, as in ketoacidosis', 'A liver problem'],
              right: 1,
              why: '97 + 8 = 105; 132 − 105 = 27. High glucose, a low bicarbonate and a high gap fit diabetic ketoacidosis. The ketones are the unmeasured acid.',
            },
            {
              do: 'Read report 3: ALT 1,200, AST 1,100, ALP 95, bilirubin 3.1',
              ask: 'Which pattern is this?',
              replies: ['A blocked bile duct', 'A bone problem', 'Liver cell injury'],
              right: 2,
              why: 'Very high ALT and AST, with a near-normal ALP, point to injury to the liver cells themselves: viral hepatitis or a toxin like acetaminophen are examples.',
            },
            {
              do: 'Read report 4: ALP 480, ALT 60, bilirubin 6.0',
              ask: 'What does this pattern suggest?',
              replies: ['Injured liver cells', 'Blocked bile flow, for example a stone', 'Normal variation'],
              right: 1,
              why: 'ALP and bilirubin lead, while ALT is only a little up. That is the pattern of bile flow blocked, as by a gallstone or a tumor. An ultrasound is the next test.',
            },
            {
              do: 'Read report 5: BUN 48, creatinine 1.0',
              see: 'BUN is far above normal while creatinine is normal. A ratio near 48 to 1 points to dehydration, a high-protein load or a bleed in the gut rather than failing kidneys.',
            },
          ],
          record: 'In your own words: which one value on one of the reports would you want repeated, and why?',
          after: 'You just read five reports. Real patients do not come so tidy, but the logic holds.',
        },
      },
      { say: 'One last caution. A reference range covers the middle 95 percent of healthy people, so about 1 in 20 healthy people flag on any single test.' },
      {
        check: {
          ask: 'A healthy person has a 14-test panel, and one value is slightly outside its range. What is the best view?',
          replies: [
            'This proves disease',
            'The panel is useless',
            'This is expected fairly often; look at the pattern and repeat before worrying',
          ],
          right: 2,
          why: 'Each test flags about 5 percent of healthy people. Across 14 tests, if they were independent, about half of healthy people would have at least one flag. One mild flag is a question, not a diagnosis.',
        },
      },
      {
        check: {
          ask: 'A panel shows potassium 6.4 mmol/L, a high value. What is the right response?',
          replies: [
            'Ignore it; potassium does not matter',
            'Treat it as urgent: repeat it right away and check the heart rhythm',
            'Tell the patient to eat more bananas',
          ],
          right: 1,
          why: 'High potassium can cause fatal heart rhythms. A damaged sample can fake it, but you check rather than assume. A repeat and an ECG come first.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a single slightly abnormal lab value usually not a diagnosis?',
          look: ['range', 'healthy', 'repeat', 'pattern'],
          model: 'A reference range covers about 95 percent of healthy people, so some healthy people fall outside it on any test, and more so across many tests. One mildly abnormal value means look at the pattern, the other results and the person, and repeat it if needed.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: each number is a window on a pathway, and the pattern across the numbers tells the story.' },
    ],
    recap: [
      'A BMP has eight tests; a CMP adds albumin, total protein, ALP, ALT, AST and bilirubin for fourteen.',
      'Anion gap = Na − (Cl + HCO₃). A high gap (above about 12) means an added acid, such as ketones or lactate.',
      'Creatinine and eGFR read the kidney; ALT and AST read liver cell injury, while ALP and bilirubin read bile flow.',
      'Correct calcium for albumin, treat a high potassium as urgent, and read patterns rather than one flagged value.',
    ],
    words: [
      { term: 'BMP', means: 'basic metabolic panel: eight chemistry tests of glucose, electrolytes and kidney function' },
      { term: 'CMP', means: 'comprehensive metabolic panel: the BMP plus six tests of liver and protein' },
      { term: 'anion gap', means: 'Na − (Cl + HCO₃): a quick check for added acid in the blood' },
      { term: 'creatinine', means: 'a muscle waste filtered by the kidney; high when filtering falls' },
      { term: 'ALT', means: 'an enzyme in liver cells; high in liver cell injury' },
      { term: 'ALP', means: 'alkaline phosphatase: from bile ducts and bone; high when bile flow is blocked' },
      { term: 'reference range', means: 'the span that covers the middle 95 percent of healthy people' },
    ],
    homework: {
      deed: 'Read a real lab report line by line',
      how: 'Open your own most recent lab results in your health portal, or a sample report from the MedlinePlus lab tests pages. For each value write what it measures, whether it is within range, and which pathway it is a window on. Write two questions you would ask a clinician. If you have no results, pick two tests on MedlinePlus and do the same.',
      link: 'https://medlineplus.gov/lab-tests/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bioc301-5',
    title: 'Practice: fuel cases from a fast to a marathon',
    minutes: 13,
    goals: [
      'Work any fuel case with three questions: which hormone, which organ, which fuel',
      'Explain hitting the wall, alcohol low blood sugar and refeeding from the pathways',
      'Catch the common mistakes people make when they reason about fuel',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You learned how organs share fuel. Now you will work real cases until the reasoning is quick and sure.',
        board: {
          title: 'BIOC 301 · Lesson 5: Fuel cases',
          lines: [
            'A worked case, then one with me, then one alone',
            'The marathon wall',
            'A night of drinking with no dinner',
            'Feeding someone who has starved',
          ],
        },
      },
      {
        say: 'Every fuel case falls to the same three questions. Ask them in order and write the answers down before you guess at anything.',
        board: {
          title: 'Three questions for any fuel case',
          lines: [
            '1. Which hormone is high: insulin or glucagon?',
            '2. Which organ is supplying the blood, and from what?',
            '3. Which fuel is running short, and who needs it?',
            'Then: what will the blood tests show?',
          ],
        },
      },
      { say: 'Worked case first. A healthy student skips breakfast and has a 9 AM exam. Glucagon is high, insulin low. The liver supplies glucose from glycogen.' },
      { say: 'Nothing is short yet: liver glycogen lasts about a day. Blood glucose is normal, ketones are only slightly up. Hungry, but fine.' },
      {
        check: {
          ask: 'In that skipped-breakfast case, what would a blood test most likely show at 9 AM?',
          replies: [
            'Normal glucose and, at most, slightly raised ketones',
            'Very low glucose and very high ketones',
            'High glucose and high insulin',
          ],
          right: 0,
          why: 'After about 12 to 14 hours the liver is still breaking down glycogen and making new glucose. Ketones rise a little; they climb high only after a day or more.',
        },
      },
      {
        say: 'Now one with me. A runner in a marathon slows badly around mile 20. Runners call it hitting the wall.',
        board: {
          title: 'Case: the marathon wall',
          lines: [
            'Hormones: adrenaline and glucagon up, insulin down',
            'Muscle burns its own glycogen and fatty acids',
            'Glycogen is the fast fuel; fat is slower to burn',
            'Glycogen runs out: pace must drop to what fat can feed',
          ],
        },
      },
      { say: 'Fat feeds only a slower pace: it needs more oxygen per ATP, and fat tissue can release it only so fast. Carbohydrate is the fast fuel.' },
      {
        solve: {
          title: 'How far does stored glycogen go?',
          prompt: 'A runner has about 400 g of glycogen in muscle and 100 g in the liver. Each gram yields about 4 kcal. If running costs about 100 kcal a mile, roughly how many miles could glycogen alone cover?',
          answer: 20,
          tolerance: 1,
          unit: 'miles',
          hints: [
            'Total glycogen first: 400 + 100 grams. Then turn grams into kcal.',
            '500 g × 4 kcal/g = 2,000 kcal. Divide by 100 kcal per mile.',
          ],
          solution: '400 + 100 = 500 g. 500 × 4 = 2,000 kcal. 2,000 ÷ 100 = 20 miles. In real life fat supplies part of the energy all along, but the estimate shows why the wall often comes near mile 20.',
          after: 'That is why runners eat carbohydrate during a race and "carb-load" before it: to fill and spare the glycogen.',
        },
      },
      {
        say: 'Your turn on the next one. A man drinks heavily all evening and skips dinner. At 3 AM he is confused and sweaty, and his glucose is 45 mg/dL.',
        board: {
          title: 'Case: alcohol and no dinner',
          lines: [
            'Liver glycogen was low already: no dinner',
            'Liver breaks down ethanol, making lots of NADH',
            'High NADH turns pyruvate to lactate, OAA to malate',
            'So gluconeogenesis stalls: no new glucose',
          ],
        },
      },
      { say: 'Ethanol itself is not the sugar thief. The extra NADH it makes in the liver blocks the steps that build new glucose, just when glycogen is gone.' },
      {
        check: {
          ask: 'Why is low blood sugar after drinking worse when the person has not eaten?',
          replies: [
            'Alcohol makes the pancreas stop releasing glucagon',
            'Glycogen is used up, and alcohol’s NADH blocks gluconeogenesis, the only other source',
            'Alcohol turns blood glucose into fat directly',
          ],
          right: 1,
          why: 'A fed liver can still release glycogen. A fasting liver must make new glucose, and the NADH from ethanol stops that. Both supplies fail together.',
        },
      },
      {
        say: 'One more on your own. Someone who has barely eaten for weeks is given full meals. Within days their phosphate falls dangerously low.',
        board: {
          title: 'Case: refeeding after starvation',
          lines: [
            'Food arrives: insulin rises sharply',
            'Cells take up glucose and phosphorylate it',
            'Phosphate, potassium and magnesium rush into cells',
            'Blood levels drop: heart and breathing can fail',
          ],
        },
      },
      { say: 'This is refeeding syndrome. Care teams restart food slowly, give thiamine, and check phosphate, potassium and magnesium every day at first.' },
      {
        check: {
          ask: 'What is the first sign of refeeding syndrome a lab would show?',
          replies: [
            'A high phosphate level',
            'A very high glucose level',
            'A falling phosphate level, often with low potassium and magnesium',
          ],
          right: 2,
          why: 'Insulin pulls phosphate into cells to make ATP and phosphorylated sugars. Blood phosphate falls first, often with potassium and magnesium.',
        },
      },
      {
        lab: {
          title: 'Three people, three glucose traces',
          at: 0,
          intro: 'Come to the demonstration table. Here are three overnight glucose traces. Work each with the three questions before you answer.',
          steps: [
            {
              do: 'Read trace A',
              see: 'A healthy adult, dinner at 7 PM, nothing after. The line falls gently to about 85 mg/dL by midnight and holds there till morning.',
            },
            {
              do: 'Read trace B',
              ask: 'Trace B: no dinner, drinks till 1 AM, then glucose slides below 55 by 4 AM. Which supply failed?',
              replies: ['Gluconeogenesis, blocked by NADH from ethanol', 'Muscle glycogen release', 'Insulin production'],
              right: 0,
              why: 'With no dinner the liver had little glycogen, and the NADH from ethanol stalled new glucose. Muscle never supplies blood glucose.',
            },
            {
              do: 'Read trace C',
              ask: 'Trace C: a long run at 6 AM after no breakfast. The line dips to 70 and recovers. What brings it back?',
              replies: ['The liver, driven by glucagon and adrenaline', 'Fat cells releasing glucose', 'The brain releasing stored glucose'],
              right: 0,
              why: 'Exercise raises glucagon and adrenaline, which push the liver to release glucose. Fat cells and the brain do not export glucose.',
            },
            {
              do: 'Compare the three',
              see: 'Only trace B fell into a dangerous range. The healthy liver kept A and C steady; in B both of its supplies were cut at once.',
            },
          ],
          record: 'In your own words: which of the three traces worried you most, and which of the three questions told you why?',
          after: 'Good. You read each trace by its hormones and its supply, not by guessing. That habit is the whole point of this unit.',
        },
      },
      {
        say: 'Last, the mistakes I see most often when students reason about fuel. Check your own work against them.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            '"Muscle glycogen feeds the brain": it cannot leave muscle',
            '"Fat makes glucose": only glycerol can',
            '"Ketones mean diabetes": fasting makes them too',
            'Forgetting the time since the last meal',
          ],
        },
      },
      { say: 'The last one matters most. Always ask how long since the last meal. The same glucose reading means different things at 2 and at 20 hours.' },
      {
        note: {
          prompt: 'Write one fuel case of your own from real life, then answer the three questions for it.',
          example: 'Case: I skipped lunch and played tennis. Glucagon and adrenaline high; liver supplying glucose; muscle glycogen running low; I would feel tired by the third set.',
        },
      },
      { pause: PAUSE },
      { say: 'Hormone, organ, fuel. Ask them every time, and these cases stop being puzzles. Next we practice the same way on lipid panels.' },
    ],
    recap: [
      'For any fuel case, ask which hormone is high, which organ supplies the blood, and which fuel is running short.',
      'The marathon wall is glycogen running out; fat alone can feed only a slower pace.',
      'Alcohol after no dinner causes low blood sugar: glycogen is gone and ethanol’s NADH blocks gluconeogenesis.',
      'Refeeding after starvation drives phosphate, potassium and magnesium into cells; restart food slowly and check the labs.',
    ],
    words: [
      { term: 'hitting the wall', means: 'a sudden drop in an endurance athlete’s pace when muscle and liver glycogen run out' },
      { term: 'carbohydrate loading', means: 'eating extra carbohydrate in the days before a long event to fill glycogen stores' },
      { term: 'NADH', means: 'the reduced electron carrier; too much of it in the liver blocks gluconeogenesis' },
      { term: 'refeeding syndrome', means: 'dangerous falls in phosphate, potassium and magnesium when a starved person is fed too fast' },
      { term: 'thiamine', means: 'vitamin B1, needed by enzymes that burn glucose; given before refeeding' },
    ],
    homework: {
      deed: 'Label one real day of your own as fed, fasting or exercising',
      how: '1) On paper, draw a line for yesterday from waking to bed. 2) Mark each meal, snack and bout of exercise with its time. 3) Shade each stretch as fed (0–4 hours after eating), fasting, or exercising. 4) For three moments, answer the three questions: hormone, supplying organ, fuel running short. 5) Keep the page. This is a reasoning exercise only; do not change your eating to test it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bioc301-6',
    title: 'Practice: lipid panels from start to finish',
    minutes: 13,
    goals: [
      'Calculate LDL and non-HDL cholesterol and know when the formula fails',
      'Convert lipid results between mmol/L and mg/dL',
      'Tell a chylomicron sample from a VLDL sample at the bench',
    ],
    steps: [
      {
        say: 'Today you will read lipid panels until it is routine. You know the particles and the Friedewald formula. Now you use them on real-looking reports.',
        board: {
          title: 'BIOC 301 · Lesson 6: Lipid panels',
          lines: [
            'LDL and non-HDL, worked and practiced',
            'When the LDL formula fails',
            'mmol/L and mg/dL',
            'A creamy sample at the centrifuge',
          ],
        },
      },
      {
        say: 'First a second number that is easy and useful: non-HDL cholesterol. It counts the cholesterol in every particle that can clog an artery.',
        board: {
          title: 'Non-HDL cholesterol',
          lines: [
            'Non-HDL = total cholesterol − HDL',
            'Includes LDL, VLDL and their remnants',
            'Works fasting or not; no triglyceride limit',
            'Often aimed at about 30 mg/dL above the LDL goal',
          ],
        },
      },
      { say: 'Worked example. Total 240, HDL 40, triglycerides 200. Friedewald LDL is 240 − 40 − 40 = 160. Non-HDL is 240 − 40 = 200.' },
      { say: 'Notice non-HDL is always higher than LDL, by the cholesterol in VLDL. Here that gap is the 40 from triglycerides ÷ 5.' },
      { say: 'Your turn now. Work it on paper first, then type the answer. Write each step so you can find your own mistake.' },
      {
        solve: {
          title: 'Your turn: LDL and non-HDL',
          prompt: 'A panel reads total cholesterol 215, HDL 45 and triglycerides 150 mg/dL. Using the Friedewald formula, what is the LDL in mg/dL?',
          answer: 140,
          unit: 'mg/dL',
          hints: [
            'LDL = total − HDL − (triglycerides ÷ 5).',
            '150 ÷ 5 = 30. Then 215 − 45 − 30.',
          ],
          solution: 'Triglycerides ÷ 5 = 150 ÷ 5 = 30. LDL = 215 − 45 − 30 = 140 mg/dL. The non-HDL is 215 − 45 = 170.',
          after: 'Right. Now always ask the next question: can the formula be trusted on this sample?',
        },
      },
      {
        say: 'The formula assumes VLDL carries one fifth of its weight as cholesterol. Very high triglycerides break that guess.',
        board: {
          title: 'When the LDL formula fails',
          lines: [
            'Triglycerides 400 mg/dL or more: do not use it',
            'Very low LDL (under about 70): it underestimates',
            'Labs then measure LDL directly',
            'Or use a newer equation (Martin-Hopkins, NIH)',
          ],
        },
      },
      { say: 'Fasting matters less than people think. U.S. guidelines accept a non-fasting panel for most screening; fasting is asked for if triglycerides run high.' },
      {
        check: {
          ask: 'A panel shows triglycerides of 520 mg/dL and a calculated LDL. What should you do with that LDL?',
          replies: [
            'Report it; the formula always works',
            'Distrust it; ask for a directly measured LDL or use non-HDL',
            'Double the triglycerides and recalculate',
          ],
          right: 1,
          why: 'Above 400 mg/dL the Friedewald formula is not valid. A direct LDL, a newer equation, or the non-HDL number gives a trustworthy picture.',
        },
      },
      {
        say: 'Most countries outside the U.S., and many research papers, report lipids in mmol/L. Mixing the units is a classic mistake.',
        board: {
          title: 'Converting units',
          lines: [
            'Cholesterol (total, LDL, HDL): mmol/L × 38.67 = mg/dL',
            'Triglycerides: mmol/L × 88.57 = mg/dL',
            'Different factors: different molecules, different masses',
            'Always write the unit beside the number',
          ],
        },
      },
      {
        solve: {
          title: 'Convert an LDL result',
          prompt: 'A report from abroad gives LDL cholesterol 4.2 mmol/L. What is that in mg/dL? Round to the nearest whole number.',
          answer: 162,
          tolerance: 1,
          unit: 'mg/dL',
          hints: [
            'For cholesterol, multiply mmol/L by 38.67.',
            '4.2 × 38.67 = ?',
          ],
          solution: '4.2 × 38.67 = 162.4, so about 162 mg/dL. That is in the high range on U.S. charts.',
        },
      },
      {
        check: {
          ask: 'Why can you not use the cholesterol factor, 38.67, to convert triglycerides?',
          replies: [
            'Triglycerides are measured only in mg/dL',
            'A triglyceride molecule weighs more, so each mmol is more milligrams',
            'The factor is a guess that changes from lab to lab',
          ],
          right: 1,
          why: 'Converting moles to grams uses the molecule’s mass. A triglyceride weighs about 886 g/mol and cholesterol about 387, so their factors differ.',
        },
      },
      {
        lab: {
          title: 'The standing-plasma test',
          at: 2,
          intro: 'Come to the centrifuge. Two plasma samples have stood in the refrigerator overnight. The way they settle tells you which particle is high.',
          steps: [
            {
              do: 'Look at sample 1',
              see: 'A thick creamy layer floats on top, and the plasma beneath it is clear.',
            },
            {
              do: 'Name the particle in sample 1',
              ask: 'A cream layer on top with clear plasma below. Which particle is that?',
              replies: ['Chylomicrons', 'LDL', 'HDL'],
              right: 0,
              why: 'Chylomicrons are the largest, least dense particles and float up as cream. LDL and HDL are too small and dense to make any layer.',
            },
            {
              do: 'Look at sample 2',
              see: 'No cream layer. The whole tube is evenly cloudy, like dilute milk.',
            },
            {
              do: 'Name the particle in sample 2',
              ask: 'Evenly cloudy, nothing floating. Which particle is high?',
              replies: ['VLDL', 'Chylomicrons', 'HDL'],
              right: 0,
              why: 'VLDL particles are big enough to scatter light but too small to float up overnight, so they leave the plasma evenly turbid.',
            },
            {
              do: 'Ask Tomasz when sample 1 was drawn',
              see: 'Two hours after a fried breakfast. A non-fasting sample shows chylomicrons; it is not a disease by itself.',
            },
          ],
          record: 'In your own words: how does the way a sample settles tell you which lipoprotein is high?',
          after: 'Labs still note a "lipemic" sample, because the cloudiness can upset other tests. Knowing why it is cloudy is a real skill.',
        },
      },
      {
        say: 'Before you sign off on any panel, run through this list. It catches most errors.',
        board: {
          title: 'Check your own lipid work',
          lines: [
            'Units written and the same throughout',
            'Triglycerides under 400 before trusting a calculated LDL',
            'Non-HDL worked out as a cross-check',
            'Fasting or not noted on the report',
          ],
        },
      },
      { say: 'Lab reports in many places print a calculated LDL automatically. Your job is to notice when the conditions for it are not met.' },
      { say: 'One more point. A lipid panel is one part of heart risk. Age, blood pressure, smoking and diabetes all count, and the doctor weighs them together.' },
      {
        explain: {
          ask: 'In your own words: why is non-HDL cholesterol a useful cross-check when triglycerides are very high?',
          look: ['total', 'HDL', 'triglycerides', 'formula'],
          model: 'Non-HDL is just total cholesterol minus HDL, so it needs no guess about VLDL. When triglycerides are 400 or more the Friedewald LDL fails, but non-HDL still counts all the cholesterol in the particles that can build plaque.',
        },
      },
      { pause: PAUSE },
      { say: 'Calculate, check the conditions, convert carefully, and cross-check with non-HDL. That is how a careful person reads a lipid panel.' },
    ],
    recap: [
      'Non-HDL cholesterol is total minus HDL; it counts every particle that can clog an artery and needs no fasting.',
      'Do not trust a Friedewald LDL when triglycerides are 400 mg/dL or more; use a direct LDL or a newer equation.',
      'Cholesterol mmol/L × 38.67 gives mg/dL; triglycerides use 88.57. Always write the unit.',
      'A cream layer on standing plasma means chylomicrons; even cloudiness means VLDL.',
    ],
    words: [
      { term: 'non-HDL cholesterol', means: 'total cholesterol minus HDL: the cholesterol in all the particles that can build plaque' },
      { term: 'direct LDL', means: 'an LDL measured by the lab instead of calculated from the other numbers' },
      { term: 'lipemic', means: 'cloudy with fat; said of a blood sample rich in chylomicrons or VLDL' },
      { term: 'mmol/L', means: 'millimoles per liter: counts molecules, as used in most countries outside the U.S.' },
    ],
    homework: {
      deed: 'Work five lipid panels and check each with the list',
      how: '1) Make up five lipid panels on paper, one with triglycerides over 400 and one in mmol/L. 2) For each, write the Friedewald LDL (or why you will not trust it) and the non-HDL. 3) Convert the mmol/L panel to mg/dL. 4) Run each through the four-line checklist from class and tick it. 5) Check one answer with an online LDL calculator from a medical site. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bioc301-7',
    title: 'Practice: glucose, A1c and the acid crises',
    minutes: 13,
    goals: [
      'Turn an A1c into an estimated average glucose and back',
      'Name the conditions that make an A1c read falsely high or low',
      'Tell DKA from HHS from the numbers on a report',
    ],
    steps: [
      {
        say: 'Today we practice diabetes numbers: the A1c, the average glucose behind it, and the two emergencies of very high sugar.',
        board: {
          title: 'BIOC 301 · Lesson 7: Glucose and A1c',
          lines: [
            'A1c to average glucose',
            'When the A1c misleads',
            'DKA and HHS side by side',
            'Ketones: which test sees which',
          ],
        },
      },
      {
        say: 'Remember the A1c is the share of hemoglobin with glucose stuck to it. It reflects about the last two to three months, the life of a red cell.',
        board: {
          title: 'A1c and average glucose',
          lines: [
            'eAG (mg/dL) = 28.7 × A1c − 46.7',
            'A1c 6%: about 126 mg/dL',
            'A1c 7%: about 154 mg/dL',
            'Recent weeks weigh more than older ones',
          ],
        },
      },
      { say: 'The formula came from a large study that compared A1c with many glucose readings in the same people over three months.' },
      { say: 'Worked example. An A1c of 9%: 28.7 × 9 = 258.3, minus 46.7 is 211.6. So about 212 mg/dL on average. Now you do one.' },
      {
        solve: {
          title: 'Average glucose from an A1c',
          prompt: 'A patient’s A1c is 8.0%. Using eAG = 28.7 × A1c − 46.7, what is the estimated average glucose in mg/dL? Round to the nearest whole number.',
          answer: 183,
          tolerance: 1,
          unit: 'mg/dL',
          hints: [
            'Multiply 28.7 by 8 first.',
            '28.7 × 8 = 229.6. Subtract 46.7.',
          ],
          solution: '28.7 × 8.0 = 229.6. 229.6 − 46.7 = 182.9, about 183 mg/dL.',
        },
      },
      {
        say: 'Here is the mistake to catch. The A1c assumes red cells live a normal life span. Anything that changes that changes the A1c.',
        board: {
          title: 'When the A1c misleads',
          lines: [
            'Falsely low: blood loss, hemolysis, recent transfusion',
            'Falsely low: pregnancy, some kidney disease',
            'Falsely high: iron-deficiency anemia (older red cells)',
            'Hemoglobin variants (e.g. sickle trait) can upset assays',
            'Then use fingersticks, a CGM or fructosamine',
          ],
        },
      },
      { say: 'So when the A1c and the home readings disagree, do not just pick one. Ask whether the red cells have had a normal life.' },
      {
        check: {
          ask: 'A patient with a recent big bleed has an A1c of 5.4%, but home readings run 180 to 220 mg/dL. What is the likely explanation?',
          replies: [
            'The home meter is broken',
            'New red cells from the bleed have had little time to collect glucose',
            'The patient’s diabetes has been cured',
          ],
          right: 1,
          why: 'After blood loss the body makes many new red cells. Young cells carry less glycated hemoglobin, so the A1c reads low against the true glucose.',
        },
      },
      {
        say: 'Now the two crises of very high sugar. They look alike at first and are different underneath.',
        board: {
          title: 'DKA and HHS',
          lines: [
            'DKA: little or no insulin; ketones high; acidic',
            'DKA: glucose often 250+; bicarbonate low; gap high',
            'HHS: some insulin, so few ketones',
            'HHS: glucose often 600+; very dehydrated; osmolality 320+',
            'DKA mostly type 1; HHS mostly older adults with type 2',
          ],
        },
      },
      { say: 'The difference is how much insulin is left. A little insulin stops fat breakdown and ketone making, so HHS has sugar and dehydration but no acid.' },
      {
        check: {
          ask: 'An 80-year-old with type 2 diabetes has glucose 950 mg/dL, normal bicarbonate, few ketones and severe dehydration. Which is it?',
          replies: [
            'Diabetic ketoacidosis',
            'Hyperosmolar hyperglycemic state',
            'Refeeding syndrome',
          ],
          right: 1,
          why: 'Very high glucose, severe dehydration and little or no acid or ketones is the HHS pattern. Some insulin remains, so ketones stay low.',
        },
      },
      { say: 'Both are emergencies. Both need fluids, insulin and close watching of potassium in a hospital. The numbers tell the team which one it is.' },
      {
        say: 'One more trap: which ketone a test can see. The body makes two, and in DKA most of it is β-hydroxybutyrate.',
        board: {
          title: 'Which ketone test sees which',
          lines: [
            'Urine dipstick: sees acetoacetate, not β-hydroxybutyrate',
            'Blood β-hydroxybutyrate meter: sees the main ketone',
            'Early DKA: urine can look less severe than it is',
            'Hospitals follow blood β-hydroxybutyrate',
          ],
        },
      },
      { say: 'So a negative urine dipstick does not rule out early DKA. A blood ketone test does a better job.' },
      {
        solve: {
          title: 'The gap in a DKA case',
          prompt: 'A teenager in DKA has sodium 136, chloride 100 and bicarbonate 8 mmol/L. What is the anion gap?',
          answer: 28,
          unit: 'mmol/L',
          hints: [
            'Anion gap = sodium − (chloride + bicarbonate).',
            '100 + 8 = 108. Then 136 − 108.',
          ],
          solution: 'Anion gap = 136 − (100 + 8) = 28 mmol/L. A normal gap is roughly 8 to 12, so this is high: the ketone acids are the unmeasured anions.',
          after: 'As insulin works, ketone making stops and this gap closes. Watching it close is how the team knows the acid is clearing.',
        },
      },
      { say: 'Check yourself the same way each time: compute the gap, compare glucose to osmolality, look for ketones by the right test, and ask about insulin.' },
      {
        note: {
          prompt: 'Make a two-column table, DKA and HHS, with five rows: insulin left, glucose, ketones, acid, who usually gets it.',
          example: 'Insulin: none / some. Glucose: 250+ / 600+. Ketones: high / low. Acid: yes / no. Who: type 1 / older, type 2.',
        },
      },
      { pause: PAUSE },
      { say: 'You now have the numbers of diabetes in hand. Next lesson we read a whole metabolic panel in one careful order.' },
    ],
    recap: [
      'Estimated average glucose = 28.7 × A1c − 46.7; an A1c of 7% is about 154 mg/dL.',
      'The A1c misleads when red cell life changes: bleeding, hemolysis, transfusion and pregnancy read low; iron deficiency can read high.',
      'DKA has little insulin, ketones and acid; HHS has some insulin, extreme glucose and dehydration with few ketones.',
      'Urine dipsticks miss β-hydroxybutyrate, the main ketone in DKA; blood testing sees it.',
    ],
    words: [
      { term: 'eAG', means: 'estimated average glucose: the average blood glucose an A1c corresponds to' },
      { term: 'fructosamine', means: 'a test of glycated blood proteins that reflects the last two to three weeks' },
      { term: 'HHS', means: 'hyperosmolar hyperglycemic state: extreme glucose and dehydration with few ketones' },
      { term: 'osmolality', means: 'the concentration of dissolved particles in the blood; very high in HHS' },
      { term: 'β-hydroxybutyrate', means: 'the main ketone body in DKA, missed by urine dipsticks' },
    ],
    homework: {
      deed: 'Make an A1c-to-glucose table and a DKA-HHS card',
      how: '1) In a spreadsheet or on paper, list A1c values from 5% to 12% in steps of 0.5. 2) Beside each, compute eAG = 28.7 × A1c − 46.7. 3) Check two of your rows with the American Diabetes Association’s eAG calculator. 4) On an index card, write the DKA and HHS table from class from memory, then correct it. Keep both.',
      link: 'https://professional.diabetes.org/glucose_calc',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bioc301-8',
    title: 'Practice: a whole panel, read in order',
    minutes: 14,
    goals: [
      'Read a full metabolic panel in a fixed order so nothing is missed',
      'Calculate serum osmolality and the BUN-to-creatinine ratio',
      'Spot a result that is an error of the sample, not the patient',
    ],
    steps: [
      {
        say: 'Last practice lesson. Today you read a whole panel the way an experienced clinician does: in the same order, every time.',
        board: {
          title: 'BIOC 301 · Lesson 8: The whole panel',
          lines: [
            'A fixed order for reading',
            'Two more calculations',
            'Errors of the sample, not the patient',
            'Five reports to read alone',
          ],
        },
      },
      {
        say: 'Here is the order. Going in sequence stops your eye jumping to the most dramatic number and missing a quiet one.',
        board: {
          title: 'Read a panel in this order',
          lines: [
            '1. Glucose',
            '2. Sodium, potassium, chloride, bicarbonate; the gap',
            '3. BUN and creatinine',
            '4. Calcium with albumin',
            '5. Liver tests; then compare with old results',
          ],
        },
      },
      {
        say: 'Two calculations help in step 2 and step 3. Serum osmolality tells you how concentrated the blood is.',
        board: {
          title: 'Two more calculations',
          lines: [
            'Osmolality ≈ 2 × Na + glucose ÷ 18 + BUN ÷ 2.8',
            'Normal about 275 to 295 mOsm/kg',
            'BUN ÷ creatinine: usually about 10 to 20',
            'Over 20: think dehydration or low blood flow to kidney',
          ],
        },
      },
      { say: 'Sodium counts twice because each sodium ion brings a partner anion with it. Glucose and BUN are converted from mg/dL to mmol/L.' },
      { say: 'Worked example. Na 140, glucose 90, BUN 14. Twice 140 is 280. 90 ÷ 18 is 5. 14 ÷ 2.8 is 5. Total 290. Normal.' },
      {
        solve: {
          title: 'Calculate the osmolality',
          prompt: 'A patient has sodium 150 mmol/L, glucose 720 mg/dL and BUN 42 mg/dL. Using 2 × Na + glucose ÷ 18 + BUN ÷ 2.8, what is the calculated osmolality?',
          answer: 355,
          tolerance: 1,
          unit: 'mOsm/kg',
          hints: [
            '2 × 150 = 300. Then 720 ÷ 18 and 42 ÷ 2.8.',
            '720 ÷ 18 = 40 and 42 ÷ 2.8 = 15. Add all three.',
          ],
          solution: '2 × 150 = 300. 720 ÷ 18 = 40. 42 ÷ 2.8 = 15. 300 + 40 + 15 = 355 mOsm/kg, far above normal: the HHS pattern.',
        },
      },
      { say: 'Above 320 or so, people become drowsy or confused. That is why HHS can look like a stroke at first.' },
      {
        check: {
          ask: 'BUN is 48 and creatinine is 1.6 mg/dL. The ratio is 30. What does that point to first?',
          replies: [
            'Dehydration or poor blood flow to the kidneys',
            'Liver failure',
            'A normal result',
          ],
          right: 0,
          why: 'A ratio above about 20 suggests the kidney is getting too little blood, often from dehydration, so it holds back urea. Fluids often fix it.',
        },
      },
      {
        say: 'Now the mistake that fools even doctors: a result that is wrong because of the sample. Before you believe a strange number, ask how it was drawn.',
        board: {
          title: 'Errors of the sample',
          lines: [
            'Hemolyzed tube: burst red cells raise potassium',
            'Drawn above an IV: glucose high, others diluted',
            'Sat for hours unspun: cells eat glucose; it falls',
            'Wrong tube (EDTA): potassium high, calcium very low',
          ],
        },
      },
      { say: 'The fix is simple. A potassium of 6.8 in a hemolyzed tube with a normal ECG is redrawn before anyone treats it. The lab flags the hemolysis.' },
      { say: 'Good labs catch many of these: the analyzer measures how red the plasma is and flags hemolysis on the report. Read the flags.' },
      {
        check: {
          ask: 'A tube sat in a clinic for five hours before it was spun. Its glucose reads 52 mg/dL in a well person. What is the likely reason?',
          replies: [
            'The patient is dangerously low and needs sugar now',
            'The blood cells used up glucose while the tube sat',
            'The meter in the lab is reading high',
          ],
          right: 1,
          why: 'Living blood cells keep running glycolysis in the tube, burning several percent of the glucose each hour. Tubes for glucose are spun promptly or use a preservative.',
        },
      },
      {
        lab: {
          title: 'Five reports, read in order',
          at: 0,
          intro: 'Come to the demonstration table. Five reports, all made up. Read each in the order on the board before you answer.',
          steps: [
            {
              do: 'Report 1: K 6.9, tube marked hemolyzed',
              ask: 'Potassium 6.9, sample hemolyzed, patient well. What is the right next step?',
              replies: ['Redraw the sample and repeat the potassium', 'Treat high potassium at once', 'Ignore it entirely'],
              right: 0,
              why: 'Burst red cells release potassium into the sample. A redraw shows whether the patient is truly high. A real 6.9 would be urgent, so it is not ignored.',
            },
            {
              do: 'Report 2: Na 132, glucose 610, BUN 40',
              ask: 'About what is the calculated osmolality?',
              replies: ['About 312', 'About 290', 'About 350'],
              right: 0,
              why: '2 × 132 = 264. 610 ÷ 18 ≈ 34. 40 ÷ 2.8 ≈ 14. 264 + 34 + 14 ≈ 312 mOsm/kg: high.',
            },
            {
              do: 'Report 3: BUN 36, creatinine 1.2',
              see: 'The ratio is 30. The note says the patient has had vomiting for two days. That fits dehydration.',
            },
            {
              do: 'Report 4: calcium 7.6, albumin 2.0',
              ask: 'What is the corrected calcium?',
              replies: ['9.2 mg/dL', '7.6 mg/dL', '5.6 mg/dL'],
              right: 0,
              why: 'Corrected Ca = 7.6 + 0.8 × (4.0 − 2.0) = 7.6 + 1.6 = 9.2 mg/dL, inside the normal range. The low albumin explained the low total.',
            },
            {
              do: 'Report 5: compare with last month',
              see: 'Creatinine 1.1 today, 1.0 last month, 1.0 last year. A small wobble within the range. Trends tell you more than one value.',
            },
          ],
          record: 'In your own words: which report would you have misread if you had not asked how the sample was handled?',
          after: 'Well done. Order, calculations, sample checks, and trends. That is a full and honest reading.',
        },
      },
      { say: 'Notice that two of the five "abnormal" numbers were not disease at all: one was the tube, one was low albumin. That happens every day.' },
      {
        explain: {
          ask: 'In your own words: why should you read a panel in the same order every time?',
          look: ['order', 'miss', 'glucose', 'sample'],
          model: 'Going in a fixed order — glucose, electrolytes and gap, kidney, calcium with albumin, liver, then trends — stops me from fixing on the most striking number and missing a quiet one, and it reminds me to check whether the sample itself could be the cause.',
        },
      },
      { say: 'And remember the boundary. Reading a panel well helps you understand and learn. Deciding what it means for a patient is a licensed clinician’s job.' },
      { pause: PAUSE },
      { say: 'That ends the practice unit. Next unit you go to work: a clinic, a pharmacy, a hospital lab and a newborn screening program.' },
    ],
    recap: [
      'Read every panel in one order: glucose, electrolytes and gap, BUN and creatinine, calcium with albumin, liver, then trends.',
      'Osmolality ≈ 2 × Na + glucose ÷ 18 + BUN ÷ 2.8; normal is about 275 to 295.',
      'A BUN-to-creatinine ratio over about 20 points to dehydration or poor blood flow to the kidneys.',
      'Hemolysis, IV contamination, slow spinning and the wrong tube make false results; ask how the sample was drawn.',
    ],
    words: [
      { term: 'hemolysis', means: 'bursting of red cells, here in the tube; it falsely raises potassium' },
      { term: 'pseudohyperkalemia', means: 'a high potassium caused by the sample, not the patient' },
      { term: 'BUN-to-creatinine ratio', means: 'BUN divided by creatinine; over about 20 suggests dehydration' },
      { term: 'calculated osmolality', means: 'an estimate of the blood’s concentration from sodium, glucose and BUN' },
      { term: 'trend', means: 'how a result has changed across several tests over time' },
    ],
    homework: {
      deed: 'Write your panel-reading checklist and test it on three reports',
      how: '1) On one card, write the five-step reading order and the three calculations (gap, osmolality, corrected calcium). 2) Find three sample metabolic panel reports online (search "sample CMP report"), or use ones you make up. 3) Read each in order, write one line per step, and note any value that could be a sample error. 4) Keep the card and your notes. Do not use anyone’s real results without their permission.',
      link: 'https://medlineplus.gov/lab-tests/comprehensive-metabolic-panel-cmp/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bioc301-9',
    title: 'On the job: a clinic visit for prediabetes',
    minutes: 14,
    goals: [
      'Read a patient’s glucose results against the U.S. cutoffs for prediabetes',
      'Explain from biochemistry why the Diabetes Prevention Program works',
      'Write a plain-language portal message that a patient can act on',
    ],
    steps: [
      {
        say: 'Unit 3 is on the job. Each lesson is a real kind of workday. Today you are on the care team at a family clinic.',
        board: {
          title: 'BIOC 301 · Lesson 9: A prediabetes visit',
          lines: [
            'The patient and her results',
            'What the numbers mean',
            'The program that works, and why',
            'Telling her clearly, in writing',
          ],
        },
      },
      { say: 'Ms. Rivera is 52. Her mother had type 2 diabetes. Her A1c is 6.1% and her fasting glucose is 112 mg/dL. The physician has seen her.' },
      { say: 'The physician makes the diagnosis and the plan. Your job is to help her understand it and to prepare the written message she will read at home.' },
      {
        say: 'First, where do her numbers fall? These are the American Diabetes Association’s cutoffs for adults.',
        board: {
          title: 'Prediabetes and diabetes (adults, U.S.)',
          lines: [
            'A1c: under 5.7 normal · 5.7–6.4 prediabetes · 6.5+ diabetes',
            'Fasting glucose: 100–125 prediabetes · 126+ diabetes',
            '2-hour glucose test: 140–199 prediabetes · 200+ diabetes',
            'Diabetes needs two abnormal results to confirm',
          ],
        },
      },
      {
        check: {
          ask: 'Ms. Rivera’s A1c is 6.1% and her fasting glucose 112 mg/dL. What do both results show?',
          replies: [
            'Normal glucose control',
            'Prediabetes on both tests',
            'Type 2 diabetes',
          ],
          right: 1,
          why: 'An A1c of 5.7 to 6.4% and a fasting glucose of 100 to 125 mg/dL are both in the prediabetes range. She does not meet the diabetes cutoffs.',
        },
      },
      { say: 'Prediabetes is common: the CDC estimates about one in three U.S. adults has it, and most do not know. It is the moment when change helps most.' },
      {
        say: 'The best evidence comes from the Diabetes Prevention Program, a large U.S. trial. Its lifestyle goals are simple to say and hard to do.',
        board: {
          title: 'The Diabetes Prevention Program',
          lines: [
            'Goal: lose 7% of body weight',
            'Goal: 150 minutes of brisk activity a week',
            'Result: 58% fewer new cases of diabetes over about 3 years',
            'Metformin alone: about 31% fewer',
            'Today: CDC-recognized lifestyle programs nationwide',
          ],
        },
      },
      { say: 'Why does it work? Working muscle moves GLUT4 to its surface even without insulin, and losing weight shrinks liver fat, so insulin works better again.' },
      { say: 'The weight loss does not have to be fast. In the trial it came over months, through smaller portions, less fat and sugar, and walking.' },
      {
        solve: {
          title: 'Her weight-loss goal',
          prompt: 'Ms. Rivera weighs 210 pounds. The program’s goal is to lose 7% of body weight. How many pounds is that? Give one decimal place.',
          answer: 14.7,
          tolerance: 0.1,
          unit: 'pounds',
          hints: [
            '7% as a decimal is 0.07.',
            '0.07 × 210 = ?',
          ],
          solution: '0.07 × 210 = 14.7 pounds. A goal of about 15 pounds, lost slowly over months, is what the trial asked of its people.',
          after: 'A number she can picture helps. "About fifteen pounds over six months" is clearer than "seven percent".',
        },
      },
      {
        say: 'Now the tools of the trade. Almost all of this happens in the electronic health record, the EHR.',
        board: {
          title: 'Tools of the day',
          lines: [
            'EHR: the chart, the results, the problem list',
            'Prediabetes coded as ICD-10 R73.03',
            'Referral to a CDC-recognized lifestyle program',
            'After-visit summary and a patient portal message',
          ],
        },
      },
      { say: 'Patients forget much of what they hear in a visit. A clear written message, at about a sixth to eighth grade reading level, is what lasts.' },
      {
        check: {
          ask: 'Which sentence is best for her portal message?',
          replies: [
            'Your HbA1c indicates impaired glycemic regulation consistent with prediabetes.',
            'Your blood sugar test was a little high. This is called prediabetes, and you can lower it.',
            'You are diabetic now and must change everything.',
          ],
          right: 1,
          why: 'Short words, the result in plain terms, the name of the condition and some hope. The first is jargon; the third is wrong and frightening.',
        },
      },
      {
        say: 'And the rules of the work. These keep the patient safe and keep you inside your role.',
        board: {
          title: 'Standards and ethics',
          lines: [
            'The licensed clinician diagnoses and prescribes',
            'Educate with the plan she was given; do not change it',
            'No promises: "lowers your risk", never "cures"',
            'Privacy (HIPAA); an interpreter if she needs one',
          ],
        },
      },
      { say: 'Now write it. Lead with the result, then what it means, then one thing to do, then how to reach us. Keep every sentence short.' },
      {
        code: {
          title: 'A portal message to Ms. Rivera',
          kind: 'write',
          prompt: 'Write a short portal message to Ms. Rivera (60–150 words) in plain language. Give her A1c of 6.1%, say what it means, name the 150 minutes of activity, and tell her how to ask a question.',
          starter: '',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'Gives her A1c of 6.1%', uses: '6\\.1' },
            { name: 'Names prediabetes', uses: 'prediabetes', flags: 'i' },
            { name: 'Names the 150 minutes of activity', uses: '150' },
            { name: 'Tells her how to ask a question', uses: 'question', flags: 'i' },
            { name: 'Promises no cure', lacks: '\\bcure', flags: 'i' },
          ],
          hints: [
            'Start with the result: "Your A1c blood test was 6.1%."',
            'Then what it means, one thing to do, and "If you have a question, reply here or call the clinic."',
          ],
          solution: 'Dear Ms. Rivera,\n\nThank you for coming in today. Your A1c blood test was 6.1%. This number shows your average blood sugar over the last three months. It is a little high, and it is called prediabetes. This is common, and you can lower your risk of diabetes.\n\nThe plan from Dr. Patel has two parts. Try to be active for 150 minutes a week, such as a 30-minute walk five days a week. We have also sent a referral to a lifestyle program near you, and they will call you.\n\nIf you have a question, reply to this message or call the clinic. We will check your A1c again in six months.\n\nThe care team',
          review: 'Plain words, the result and what it means, one clear action, how to ask, and no promise of a cure or change to the doctor’s plan.',
          after: 'That is a message she can read at her kitchen table and act on. That is the real goal of the visit.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do exercise and weight loss lower blood sugar in someone with prediabetes?',
          look: ['GLUT4', 'muscle', 'insulin', 'liver'],
          model: 'Working muscle moves GLUT4 transporters to its surface and takes up glucose even with little insulin. Losing weight reduces fat in the liver and muscle, so cells respond to insulin better and the liver releases less glucose.',
        },
      },
      { pause: PAUSE },
      { say: 'Results, meaning, mechanism, plain words. You will use that chain every day in any clinical job.' },
    ],
    recap: [
      'Prediabetes in adults: A1c 5.7 to 6.4%, fasting glucose 100 to 125 mg/dL, or a 2-hour glucose test of 140 to 199.',
      'The Diabetes Prevention Program cut new diabetes by 58% with 7% weight loss and 150 minutes of activity a week.',
      'Exercise moves GLUT4 to muscle surfaces; weight loss shrinks liver fat, so insulin works better.',
      'Write to patients in plain words at a sixth to eighth grade level, within the clinician’s plan, promising no cure.',
    ],
    words: [
      { term: 'prediabetes', means: 'blood glucose above normal but below the diabetes cutoff' },
      { term: 'Diabetes Prevention Program', means: 'the U.S. trial showing lifestyle change cuts new diabetes by more than half' },
      { term: 'EHR', means: 'electronic health record: the computer chart' },
      { term: 'ICD-10', means: 'the code set used to record diagnoses; prediabetes is R73.03' },
      { term: 'after-visit summary', means: 'the written summary a patient takes home from a visit' },
      { term: 'health literacy', means: 'how well a person can find, understand and use health information' },
    ],
    homework: {
      deed: 'Take the CDC prediabetes risk test and write a sample portal message',
      how: '1) Take the CDC’s one-minute prediabetes risk test for yourself and note your score (it is a screening quiz, not a diagnosis). 2) Read the CDC’s page on prediabetes. 3) Invent a patient with an A1c between 5.7 and 6.4%, and write a plain-language portal message for them of 60 to 150 words. 4) Paste it into a free readability checker and revise until it reads at grade 8 or below. Keep the final message. If your score is high, talk with your own doctor.',
      link: 'https://www.cdc.gov/diabetes/risktest/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bioc301-10',
    title: 'On the job: the pharmacy counter and statins',
    minutes: 14,
    goals: [
      'Say who U.S. guidelines say should take a statin, and how hard it should work',
      'Recognize the side effects and interactions that matter',
      'Follow a patient’s lipid results after a statin is started',
    ],
    steps: [
      {
        say: 'Today you are a pharmacy student working beside a pharmacist at a busy counter. A new statin prescription has just come in.',
        board: {
          title: 'BIOC 301 · Lesson 10: Statins at the counter',
          lines: [
            'Who gets a statin',
            'How hard it should work',
            'Side effects and interactions',
            'The follow-up labs',
          ],
        },
      },
      { say: 'Mr. Chen is 58, with diabetes and high blood pressure. His LDL is 170 mg/dL. His doctor has prescribed atorvastatin 40 mg each night.' },
      { say: 'The pharmacist leads the counseling; a student counsels only under her supervision. You will prepare, listen and learn why each question matters.' },
      { say: 'Before anything is filled, the pharmacist checks the dose, his other medicines and his allergies in the pharmacy system.' },
      {
        say: 'The 2018 ACC and AHA guideline names four main groups who benefit from a statin.',
        board: {
          title: 'Four statin benefit groups (U.S.)',
          lines: [
            'Known heart or vessel disease (heart attack, stroke)',
            'LDL 190 mg/dL or higher',
            'Diabetes, age 40 to 75',
            'Age 40 to 75 with a 10-year risk of 7.5% or more',
          ],
        },
      },
      {
        check: {
          ask: 'Which group does Mr. Chen, 58 and with diabetes, fall into?',
          replies: [
            'Known heart disease',
            'LDL of 190 or higher',
            'Diabetes, age 40 to 75',
          ],
          right: 2,
          why: 'He has diabetes and is 58, so he is in the diabetes group even without heart disease. His LDL of 170 is below 190.',
        },
      },
      { say: 'Outside those groups, a doctor and patient decide together, weighing risk factors such as family history or a high Lp(a).' },
      {
        say: 'Statins are grouped by how much they lower LDL. The dose you see on a label tells you which group it is.',
        board: {
          title: 'Statin intensity',
          lines: [
            'High: lowers LDL 50% or more (atorvastatin 40–80 mg)',
            'High: rosuvastatin 20–40 mg',
            'Moderate: lowers LDL 30% to 49%',
            'Recheck lipids 4 to 12 weeks after starting',
          ],
        },
      },
      { say: 'Remember the mechanism from Lesson 2. The statin blocks HMG-CoA reductase, the liver makes more LDL receptors, and LDL is pulled from the blood.' },
      {
        solve: {
          title: 'What should his LDL become?',
          prompt: 'Mr. Chen’s LDL is 170 mg/dL. A high-intensity statin is expected to lower LDL by at least 50%. What is the highest LDL in mg/dL that would show it working as expected?',
          answer: 85,
          unit: 'mg/dL',
          hints: [
            'A 50% fall leaves half of what he started with.',
            '170 × 0.5 = ?',
          ],
          solution: 'A 50% drop leaves 50%: 170 × 0.5 = 85 mg/dL. Any LDL of 85 or lower at the recheck means at least a 50% fall.',
        },
      },
      {
        say: 'Now the side effects. Most people take statins without trouble. A few warnings matter a great deal.',
        board: {
          title: 'Side effects and interactions',
          lines: [
            'Muscle aches: the common complaint; true injury is uncommon',
            'Severe pain, weakness or dark urine: call at once',
            'Usually stopped in pregnancy: tell the doctor',
            'Grapefruit and some drugs raise levels (e.g. simvastatin)',
          ],
        },
      },
      { say: 'Dark, cola-colored urine with muscle pain can mean rhabdomyolysis: muscle breaking down, its myoglobin clogging the kidneys. It is rare and urgent.' },
      {
        check: {
          ask: 'A week later Mr. Chen calls: severe thigh pain and dark brown urine. What should he be told?',
          replies: [
            'Stop the statin and seek medical care today',
            'Take an extra dose to push through it',
            'Wait a month and see if it passes',
          ],
          right: 0,
          why: 'Severe pain with dark urine can be rhabdomyolysis. The drug is stopped, and a blood test for CK and kidney function is needed the same day.',
        },
      },
      {
        lab: {
          title: 'Mr. Chen’s six-week recheck',
          at: 0,
          intro: 'Come to the demonstration table. Here are Mr. Chen’s labs before the statin and six weeks after. Let us read what changed.',
          steps: [
            {
              do: 'Read the baseline panel',
              see: 'Before: total 250, HDL 42, triglycerides 190, LDL 170 mg/dL. ALT 28 U/L, normal.',
            },
            {
              do: 'Read the six-week panel',
              ask: 'Six weeks later his LDL is 78 mg/dL. About how much did it fall?',
              replies: ['About 54%', 'About 92%', 'About 30%'],
              right: 0,
              why: '170 − 78 = 92, and 92 ÷ 170 ≈ 0.54, a 54% fall. That is a high-intensity response, as expected.',
            },
            {
              do: 'Read his note about aches',
              see: 'He mentions mild calf soreness after gardening. No weakness, normal urine. The pharmacist notes it for the doctor and tells him what to watch for.',
            },
            {
              do: 'Decide whether a CK is needed today',
              ask: 'Mild soreness after work, no weakness, normal urine. What is reasonable?',
              replies: ['Note it, tell the doctor, and watch for warning signs', 'Send him to the emergency room', 'Tell him to double the dose'],
              right: 0,
              why: 'Mild aches without weakness or dark urine are common and often unrelated. They are reported and watched. Warning signs would change that.',
            },
          ],
          record: 'In your own words: how did you know the statin was working as expected?',
          after: 'That is the cycle of care: start, recheck, ask about side effects, report. You will see it with almost every long-term medicine.',
        },
      },
      { say: 'When a statin is not enough, other drugs add on: ezetimibe blocks cholesterol uptake in the gut, and PCSK9 inhibitors keep more LDL receptors alive.' },
      { say: 'One myth to answer gently: a statin does not replace food and activity. Both together lower risk more than either alone.' },
      {
        note: {
          prompt: 'Write the five things a patient starting a statin should know, in plain words a patient would understand.',
          example: 'What it is for. Take it at the same time daily. Mild aches are common; severe pain or dark urine, call right away. Tell the doctor if pregnant or planning to be. Labs again in a few weeks.',
        },
      },
      { pause: PAUSE },
      { say: 'Who, how strong, what to watch, and the recheck. That is how statins are handled by the people who dispense them every day.' },
    ],
    recap: [
      'U.S. guidelines name four statin groups: known heart disease, LDL 190+, diabetes at 40 to 75, and 10-year risk of 7.5%+ at 40 to 75.',
      'High-intensity statins lower LDL by 50% or more; moderate ones by 30% to 49%. Lipids are rechecked in 4 to 12 weeks.',
      'Muscle aches are common; severe pain, weakness or dark urine can mean rhabdomyolysis and needs care at once.',
      'The pharmacist leads counseling at the counter; ezetimibe and PCSK9 inhibitors are the usual add-ons.',
    ],
    words: [
      { term: 'statin intensity', means: 'how much a statin dose lowers LDL: high 50%+, moderate 30–49%' },
      { term: 'rhabdomyolysis', means: 'rapid muscle breakdown; myoglobin from it can injure the kidneys' },
      { term: 'CK', means: 'creatine kinase: an enzyme released from injured muscle, measured in blood' },
      { term: 'ezetimibe', means: 'a drug that blocks cholesterol absorption in the gut' },
      { term: 'PCSK9 inhibitor', means: 'an injected drug that saves LDL receptors from being destroyed, lowering LDL' },
    ],
    homework: {
      deed: 'Read a statin drug guide and write a five-point patient card',
      how: '1) Open MedlinePlus’s page on atorvastatin and read the sections on side effects and precautions. 2) On an index card or in a document, write five plain-language points a patient starting it should know. 3) Underline the one warning sign that means "call right away". 4) Check every point against the page. Keep the card. This is study only; never tell anyone to start, stop or change a medicine.',
      link: 'https://medlineplus.gov/druginfo/meds/a600045.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bioc301-11',
    title: 'On the job: the hospital lab on a DKA night',
    minutes: 14,
    goals: [
      'Follow DKA through a night of serial lab results',
      'Explain why potassium is watched so closely when insulin starts',
      'Phone a critical value and document it correctly',
    ],
    steps: [
      {
        say: 'Tonight you are the clinical lab scientist on the night shift. At 1 AM the emergency department sends blood from a very sick young man.',
        board: {
          title: 'BIOC 301 · Lesson 11: A DKA night',
          lines: [
            'The first panel',
            'The potassium trap',
            'Results through the night',
            'Calling a critical value',
          ],
        },
      },
      { say: 'He is 19, has type 1 diabetes, and has been vomiting since yesterday. He ran out of insulin. You run his panel and a blood ketone.' },
      { say: 'The doctor will treat him. Your part is results that are right, fast and clearly flagged. The team will act on every number you send.' },
      {
        say: 'Here is what your analyzer reports.',
        board: {
          title: 'The 1 AM panel',
          lines: [
            'Glucose 520 mg/dL · Na 132 · K 5.6 · Cl 96 · HCO₃ 9',
            'BUN 28 · creatinine 1.4 mg/dL',
            'β-hydroxybutyrate 6.2 mmol/L (normal under 0.6)',
            'Venous pH 7.12',
          ],
        },
      },
      {
        check: {
          ask: 'What is the anion gap on this panel, and what does it mean?',
          replies: [
            '27; a high gap from ketone acids',
            '12; normal',
            '36; low bicarbonate only',
          ],
          right: 0,
          why: '132 − (96 + 9) = 27, well above about 12. With high β-hydroxybutyrate and a low pH, that is ketoacidosis.',
        },
      },
      {
        say: 'Now the trap. His potassium reads high, yet his body is low on potassium. He has lost a great deal in urine and vomit.',
        board: {
          title: 'The potassium trap',
          lines: [
            'Acid and no insulin push potassium out of cells',
            'So blood K reads high while total body K is low',
            'Insulin drives K back in: blood K can crash',
            'K checked every 1–2 hours; insulin held if K under 3.3',
          ],
        },
      },
      { say: 'This is why the lab matters so much in DKA. A potassium result reported fast and right can prevent a dangerous heart rhythm.' },
      { say: 'Treatment is fluids, an insulin drip and potassium added to the fluids, all guided by your results every hour or two.' },
      {
        say: 'One more calculation the team uses. High glucose pulls water out of cells and dilutes sodium, so they correct it.',
        board: {
          title: 'Corrected sodium',
          lines: [
            'Corrected Na = Na + 1.6 × (glucose − 100) ÷ 100',
            'Shows what sodium will be once glucose falls',
            'Some teams use 2.4 instead of 1.6 at very high glucose',
          ],
        },
      },
      {
        solve: {
          title: 'Correct his sodium',
          prompt: 'His sodium is 132 mmol/L and his glucose 520 mg/dL. Using corrected Na = Na + 1.6 × (glucose − 100) ÷ 100, what is the corrected sodium? One decimal place.',
          answer: 138.7,
          tolerance: 0.2,
          unit: 'mmol/L',
          accept: ['139'],
          hints: [
            'glucose − 100 = 420. Divide by 100.',
            '1.6 × 4.2 = 6.72. Add it to 132.',
          ],
          solution: '(520 − 100) ÷ 100 = 4.2. 1.6 × 4.2 = 6.72. 132 + 6.72 = 138.7 mmol/L, which is normal. His true sodium is fine once the sugar is counted.',
        },
      },
      {
        lab: {
          title: 'Results through the night',
          at: 0,
          intro: 'Come to the demonstration table. Here are his results at 1, 3, 7 and 11 AM as treatment goes on. Read them like a story.',
          steps: [
            {
              do: 'Read the 3 AM results',
              ask: 'After two hours of fluids and insulin his K is 3.1 mmol/L. Your lab lists under 3.0 as critical. What do you do?',
              replies: ['Report it at once and call the team, since it is falling fast', 'Hold it until morning rounds', 'Rerun it three times first'],
              right: 0,
              why: 'It is just above the critical line and falling fast, and under 3.3 the team holds insulin. A responsible lab reports it at once and many will call.',
            },
            {
              do: 'Read the 7 AM results',
              ask: 'Na 138, Cl 106, HCO₃ 16. What is the gap now?',
              replies: ['16', '27', '8'],
              right: 0,
              why: '138 − (106 + 16) = 16. The gap is closing from 27 as ketone making stops.',
            },
            {
              do: 'Read the 11 AM results',
              see: 'Glucose 180, HCO₃ 20, gap 11, β-hydroxybutyrate 0.4 mmol/L, pH 7.34. The acid has cleared.',
            },
            {
              do: 'Note what fell first',
              see: 'Glucose fell first and fastest. The acid took until late morning. That is why teams follow ketones and the gap, not glucose alone.',
            },
          ],
          record: 'In your own words: why is a normal glucose not enough to say the DKA has cleared?',
          after: 'Exactly. Glucose falls first; the acid clears later. The lab’s serial results are how the team knows when it is truly over.',
        },
      },
      { say: 'Many protocols call DKA resolved when ketones are low and the pH or bicarbonate has recovered. Each hospital writes its own rules down.' },
      {
        say: 'Now the call. A critical value goes to a licensed caregiver by phone, and you document it every time.',
        board: {
          title: 'Calling a critical value',
          lines: [
            'Two identifiers; the test and the value',
            'They read it back to you',
            'Document: who, when, read-back done',
            'Never edit a result to make it "look right"',
          ],
        },
      },
      {
        check: {
          ask: 'You phone a critical potassium and the nurse says "got it" without repeating it. What do you do?',
          replies: [
            'Hang up; she said she got it',
            'Ask her to read back the patient and the value, then document it',
            'Send an email instead',
          ],
          right: 1,
          why: 'A read-back catches misheard numbers and wrong patients. It is a U.S. safety standard for critical results, and your note records that it was done.',
        },
      },
      { say: 'Labs also run delta checks: the system flags a result that changed far more than expected since the last one, in case of a mixed-up tube.' },
      { say: 'Point-of-care meters at the bedside read glucose quickly, but at very high values they may show only "HI". Lab results are the reference.' },
      {
        explain: {
          ask: 'In your own words: why can a DKA patient’s blood potassium be high at first and then fall dangerously?',
          look: ['insulin', 'cells', 'acid', 'total'],
          model: 'Without insulin and with the acid, potassium moves out of cells into the blood, so it reads high even though the body has lost a lot. When insulin is given it drives potassium back into cells, and the blood level can drop fast, so it is checked often and replaced.',
        },
      },
      { pause: PAUSE },
      { say: 'Fast, right and reported well. That is the lab’s part in saving a life in the middle of the night.' },
    ],
    recap: [
      'DKA shows high glucose, high ketones, low bicarbonate, a high anion gap and a low pH.',
      'Blood potassium can read high while the body is low; insulin drives it into cells, so it is checked every 1 to 2 hours.',
      'Corrected Na = Na + 1.6 × (glucose − 100) ÷ 100 shows the sodium hidden by high glucose.',
      'Glucose falls first; ketones and the gap show when the acid clears. Critical values are phoned, read back and documented.',
    ],
    words: [
      { term: 'serial results', means: 'the same tests repeated over hours to follow a patient’s course' },
      { term: 'corrected sodium', means: 'the sodium adjusted for high glucose, showing its true level' },
      { term: 'read-back', means: 'the listener repeats a phoned result so errors are caught' },
      { term: 'point-of-care test', means: 'a test done at the bedside, such as a glucose meter' },
      { term: 'clinical lab scientist', means: 'a trained, often licensed, professional who runs and checks patient tests' },
    ],
    homework: {
      deed: 'Chart a made-up DKA night in a spreadsheet and write the critical call',
      how: '1) In a spreadsheet, make columns for time, glucose, sodium, potassium, chloride, bicarbonate and anion gap. 2) Enter the four time points from class and add a formula column for the gap. 3) Make a line chart of glucose and of the gap over time. 4) Write the exact words of a critical-value phone call for the 3 AM potassium, with the read-back and the note you would document. Keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bioc301-12',
    title: 'On the job: newborn screening and the hard call',
    minutes: 14,
    goals: [
      'Describe how a newborn screen is collected, tested and followed up',
      'Convert a phenylalanine result between µmol/L and mg/dL',
      'Explain why a positive screen is not yet a diagnosis, and who tells the family',
    ],
    steps: [
      {
        say: 'Today you work in a state newborn screening lab. Almost every baby born in the U.S. passes through a lab like this one in its first days.',
        board: {
          title: 'BIOC 301 · Lesson 12: Newborn screening',
          lines: [
            'A few drops of blood on a card',
            'One machine, dozens of conditions',
            'A positive screen, and what happens next',
            'Ethics: speed, accuracy, families and consent',
          ],
        },
      },
      { say: 'Screening exists because some inborn errors, like PKU and MCAD deficiency, harm a baby within days or weeks, yet are very treatable if caught early.' },
      { say: 'Your lab tests thousands of cards a week. Each card is a baby, and most results are normal. Your job is to find the rare one quickly.' },
      {
        say: 'Here is how a screen is done.',
        board: {
          title: 'From heel to result',
          lines: [
            'Heel prick at 24 to 48 hours of age',
            'Blood soaks through printed circles on a filter card',
            'Card dried flat, then mailed to the state lab',
            'Tandem mass spectrometry: amino acids, acylcarnitines',
            'Each state chooses its panel; most follow the RUSP',
          ],
        },
      },
      { say: 'The RUSP is the federal Recommended Uniform Screening Panel. It lists more than thirty core conditions, and states add to it.' },
      {
        lab: {
          title: 'Is this card fit to test?',
          at: 1,
          intro: 'Come to the microscopes. Tomasz has three filter cards under the lamp and lenses. Decide which can be tested.',
          steps: [
            {
              do: 'Look at card 1',
              see: 'Each circle is filled evenly and soaked through to the back. Collected at 30 hours of age. Dry.',
            },
            {
              do: 'Look at card 2',
              ask: 'Card 2 shows small blood spots layered on top of each other, with dark rings. Can it be tested?',
              replies: ['No; layered spots give wrong amounts, so ask for a new card', 'Yes; more blood is better', 'Yes, if you test it twice'],
              right: 0,
              why: 'Each circle must hold a set volume of blood from one drop soaking through. Layering puts in too much, and results would be falsely high.',
            },
            {
              do: 'Look at card 3',
              ask: 'Card 3 is well filled but was collected at 10 hours of age. What is the concern?',
              replies: ['Too early: PKU can be missed before Phe has had time to build up', 'No concern at all', 'It is too late to be useful'],
              right: 0,
              why: 'Phenylalanine climbs over the first days after birth, as the baby feeds. A card taken before 24 hours can miss PKU, so a repeat card is requested.',
            },
            {
              do: 'Test card 1',
              see: 'The mass spectrometer reports phenylalanine 1,210 µmol/L and tyrosine low. The normal cutoff is about 120.',
            },
          ],
          record: 'In your own words: why can a perfect test give a wrong answer from a badly collected card?',
          after: 'Good eye. Labs reject a few percent of cards for collection faults. Each is a baby stuck again, so training the people who collect matters.',
        },
      },
      {
        say: 'The result is in µmol/L. Many doctors and older papers use mg/dL. For phenylalanine, one mg/dL is about 60.5 µmol/L.',
        board: {
          title: 'Phenylalanine units',
          lines: [
            'µmol/L ÷ 60.5 = mg/dL',
            'Newborn screen cutoff: often about 120 µmol/L (2 mg/dL)',
            'PKU treatment target: about 120 to 360 µmol/L',
          ],
        },
      },
      {
        solve: {
          title: 'Convert the baby’s result',
          prompt: 'The baby’s phenylalanine is 1,210 µmol/L. Dividing by 60.5, what is it in mg/dL?',
          answer: 20,
          tolerance: 0.2,
          unit: 'mg/dL',
          hints: [
            'Divide 1,210 by 60.5.',
            '60.5 × 20 = 1,210.',
          ],
          solution: '1,210 ÷ 60.5 = 20 mg/dL, about ten times the cutoff. That is a strongly positive screen for a phenylalanine disorder such as PKU.',
        },
      },
      { say: 'Recall the biochemistry: in PKU the enzyme phenylalanine hydroxylase fails, so Phe builds up and harms the growing brain. A special diet prevents it.' },
      { say: 'Treatment starts as early as possible, ideally in the first week or two, with a special formula low in phenylalanine.' },
      {
        check: {
          ask: 'The screen is strongly positive for PKU. What is the right next step?',
          replies: [
            'Tell the parents the baby has PKU',
            'Follow-up staff call the baby’s doctor today, and confirmatory testing is arranged',
            'Repeat the same card next month',
          ],
          right: 1,
          why: 'A screen finds babies who need testing; it does not diagnose. Follow-up staff reach the baby’s clinician fast, and a specialist confirms with new blood tests.',
        },
      },
      {
        say: 'Who does what after a positive screen.',
        board: {
          title: 'After a positive screen',
          lines: [
            'State follow-up staff contact the baby’s clinician',
            'Clinician contacts the family; specialist referral',
            'Metabolic genetics team confirms and starts treatment',
            'Genetic counselor explains inheritance to the family',
          ],
        },
      },
      { say: 'MCAD deficiency shows a different signal: a raised C8 acylcarnitine. You learned in Lesson 3 why a long fast is dangerous for those babies.' },
      {
        check: {
          ask: 'Why are false positives accepted in newborn screening?',
          replies: [
            'The labs are careless',
            'Cutoffs are set so almost no affected baby is missed; confirmatory tests sort out the rest',
            'False positives are illegal and never happen',
          ],
          right: 1,
          why: 'Missing a baby with PKU or MCAD can mean lasting harm or death. So cutoffs favor sensitivity, and the worry of a false alarm is eased by quick, kind follow-up.',
        },
      },
      {
        say: 'The work has real ethical weight.',
        board: {
          title: 'Ethics of the screen',
          lines: [
            'Speed: some results are emergencies in a week-old baby',
            'Privacy: results are protected health information',
            'Parents may refuse in some states; check your state',
            'Stored cards: rules on keeping and research vary by state',
          ],
        },
      },
      { say: 'Your job in the lab is the result and the alert. Telling the family is for the clinician and the specialists, with time for questions.' },
      {
        note: {
          prompt: 'Write the three-line note you would send to follow-up staff about this baby: the test, the result, how urgent.',
          example: 'Card ID ending 2291, collected at 30 hours. Phe 1,210 µmol/L (20 mg/dL), tyrosine low; strongly positive. Urgent: contact clinician today for confirmatory testing.',
        },
      },
      { pause: PAUSE },
      { say: 'A drop of blood, a careful lab, a fast phone call and a kind specialist. That chain gives these children normal lives.' },
    ],
    recap: [
      'Newborn screens use a heel-prick blood card at 24 to 48 hours, tested by tandem mass spectrometry; most states follow the RUSP.',
      'A badly collected card or one taken too early can give a wrong answer and must be repeated.',
      'Phenylalanine µmol/L ÷ 60.5 = mg/dL; a screen around 1,200 µmol/L is strongly positive.',
      'A positive screen is not a diagnosis: follow-up staff call the clinician, specialists confirm, and a genetic counselor helps the family.',
    ],
    words: [
      { term: 'newborn screening', means: 'testing nearly every baby for treatable hidden conditions in the first days' },
      { term: 'dried blood spot', means: 'blood soaked into a filter card, dried and mailed for testing' },
      { term: 'tandem mass spectrometry', means: 'an instrument that measures many amino acids and acylcarnitines at once' },
      { term: 'RUSP', means: 'Recommended Uniform Screening Panel: the federal list of conditions to screen for' },
      { term: 'confirmatory testing', means: 'new, more exact tests done after a positive screen to make a diagnosis' },
      { term: 'genetic counselor', means: 'a professional who explains inherited conditions and their risks to families' },
    ],
    homework: {
      deed: 'Look up your state’s newborn screening panel and write a family fact sheet',
      how: '1) On Baby’s First Test (babysfirsttest.org), find your state and list how many conditions it screens. 2) Find PKU and MCAD on your state’s list. 3) Write a half-page fact sheet for new parents: why the test is done, when, what a positive screen means and does not mean, and who will call. 4) Check it against the site. Keep it.',
      link: 'https://www.babysfirsttest.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bioc301-13',
    title: 'Project: plan a plain-language guide to one lab test',
    minutes: 13,
    goals: [
      'Choose one lab test from this class and the reader your guide is for',
      'Gather trustworthy sources and an outline of five sections',
      'Set the rules your finished guide must pass',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. Over four lessons you will make one real thing: a one-page, plain-language guide to a lab test, for real people.',
        board: {
          title: 'BIOC 301 · Lesson 13: Plan the guide',
          lines: [
            'The project: a one-page guide to one lab test',
            'Lesson 13 plan · 14 draft · 15 check · 16 finish',
            'Written for an adult with no science background',
            'Yours to keep, and to show',
          ],
        },
      },
      { say: 'Why this project? Doctors, pharmacists and dietitians explain lab results every day. Most patients leave confused. You will learn to do it well.' },
      { say: 'It also uses everything in this class. To explain a test simply, you must understand the biochemistry under it better than ever.' },
      {
        say: 'First, pick your test. Choose one you understand and that people you know actually get.',
        board: {
          title: 'Choose one test',
          lines: [
            'The A1c (Lessons 3 and 7)',
            'The lipid panel (Lessons 2 and 6)',
            'The basic metabolic panel (Lessons 4 and 8)',
            'Liver tests: ALT, AST, ALP, bilirubin (Lesson 4)',
          ],
        },
      },
      { say: 'Next, your reader. Picture one real adult: a parent, a neighbor, a coworker. Write for that one person, not for your professor.' },
      { say: 'Write the reader down: their name, their age, and what they already know. When a sentence feels hard, ask whether that person would get it.' },
      {
        say: 'Then your sources. A guide about health must be right, so use sources that experts trust and that are kept up to date.',
        board: {
          title: 'Trustworthy sources',
          lines: [
            'MedlinePlus (U.S. National Library of Medicine)',
            'CDC, NIH institutes such as NIDDK and NHLBI',
            'Professional bodies: ADA, American Heart Association',
            'Check the page date; avoid sites that sell something',
          ],
        },
      },
      {
        check: {
          ask: 'Which source is best for the facts in your guide?',
          replies: [
            'A supplement company’s blog about cholesterol',
            'A MedlinePlus page on the test, reviewed and dated',
            'A post in a social media group',
          ],
          right: 1,
          why: 'MedlinePlus is written and reviewed by the National Library of Medicine and shows when it was updated. A seller or a social post may be wrong or biased.',
        },
      },
      {
        say: 'Now the outline. Five short sections fit one page and answer what a reader really asks.',
        board: {
          title: 'Five sections',
          lines: [
            '1. What the test measures, in one plain sentence',
            '2. What happens in your body (the biochemistry, simply)',
            '3. What the numbers mean, with one worked example',
            '4. What can throw a result off',
            '5. Questions to ask your doctor',
          ],
        },
      },
      { say: 'Notice what is missing: advice. Your guide explains; it never tells a reader to start, stop or change a treatment. That is their clinician’s job.' },
      {
        solve: {
          title: 'A word budget for one page',
          prompt: 'A readable one-page guide holds about 450 words, and about 50 of those go to the title and the source list. How many words does each of your five sections get, if they share the rest equally?',
          answer: 80,
          unit: 'words',
          hints: [
            'Words for the sections = 450 − 50.',
            '400 ÷ 5 = ?',
          ],
          solution: '450 − 50 = 400 words for the sections. 400 ÷ 5 = 80 words each. That is about four or five short sentences a section.',
          after: 'Eighty words is tight. That is the point: it forces you to choose what matters most.',
        },
      },
      {
        say: 'Last, set the rules your guide must pass before you call it done. Write them down now, so you cannot move them later.',
        board: {
          title: 'Rules for the finished guide',
          lines: [
            'Fits on one page; about 450 words',
            'Reads at grade 8 or below',
            'Every fact matches a named source',
            'Two readers can explain it back correctly',
          ],
        },
      },
      {
        check: {
          ask: 'Why decide the rules for "done" before you start writing?',
          replies: [
            'So you can change them if the draft is weak',
            'So you judge the finished guide against a fixed, honest standard',
            'Because the professor likes lists',
          ],
          right: 1,
          why: 'Rules set in advance stop you from moving the goal to fit what you made. Scientists pre-register a study’s rules for the same reason.',
        },
      },
      { say: 'Now put the plan in one paragraph. Name the test, the reader, two sources and your finish line.' },
      {
        code: {
          title: 'Your project statement',
          kind: 'write',
          prompt: 'Write a project statement of 40–100 words: the test you chose, the one reader you are writing for, two sources you will use, and how you will know it is done.',
          starter: 'My guide is about ',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Names a reader', uses: 'for my|reader|written for', flags: 'i' },
            { name: 'Names MedlinePlus, CDC, NIH, ADA or AHA as a source', uses: 'MedlinePlus|CDC|NIH|NIDDK|NHLBI|ADA|American Heart|American Diabetes', flags: 'i' },
            { name: 'Says how you will know it is done', uses: 'done|finished|grade|explain it back', flags: 'i' },
          ],
          hints: [
            'One sentence each: the test, the reader, the sources, the finish line.',
            'For example: "It is done when it fits one page, reads at grade 8, and two readers can explain it back."',
          ],
          solution: 'My guide is about the A1c blood test. It is written for my uncle, who was told his A1c was high and did not understand why. I will use MedlinePlus and the CDC’s pages on diabetes as my sources. It is done when it fits on one page, reads at grade 8 or below, every fact matches a source, and two readers can explain it back to me correctly.',
          after: 'Good. That paragraph is your contract with yourself for the next three lessons.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does explaining a lab test simply require understanding its biochemistry well?',
          look: ['simple', 'understand', 'mistake', 'reader'],
          model: 'To make something simple you have to know which parts matter and which can be left out. If I only half understand the pathway, I will either copy jargon or simplify it into something wrong. Knowing it well lets me say it plainly and still be right.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is this lesson’s step, done in real life: the plan on paper. Next lesson you write the draft.' },
    ],
    recap: [
      'The project is a one-page, plain-language guide to one lab test, written for one real adult reader.',
      'Use trusted, dated sources: MedlinePlus, the CDC, NIH institutes, and bodies like the ADA and AHA.',
      'Five sections of about 80 words: what it measures, the body, the numbers, what throws it off, questions for the doctor.',
      'Set the rules for "done" in advance, and give no medical advice: the guide explains, the clinician decides.',
    ],
    words: [
      { term: 'plain language', means: 'writing a reader can understand the first time they read it' },
      { term: 'audience', means: 'the particular reader a piece of writing is for' },
      { term: 'word budget', means: 'the number of words planned for each part of a document' },
      { term: 'project statement', means: 'a short paragraph naming the goal, reader, sources and finish line' },
    ],
    homework: {
      deed: 'Write your guide’s project statement, outline and source list',
      how: '1) Choose your test and your one reader. 2) Find two or three trusted pages on it (start with MedlinePlus) and save the links with their "last updated" dates. 3) Write your project statement (40–100 words). 4) Under the five section headings, jot three bullet points each from your sources. 5) Write your four rules for "done". Keep it all on one page or in one document.',
      link: 'https://medlineplus.gov/lab-tests/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bioc301-14',
    title: 'Project: draft the guide and its worked example',
    minutes: 14,
    goals: [
      'Write each section in plain language within its word budget',
      'Build one worked example from a sample report and check its numbers',
      'Cite each fact as you write it',
    ],
    steps: [
      {
        say: 'Today you draft. A first draft is meant to be imperfect. The aim is a complete page, every section filled, with its sources marked.',
        board: {
          title: 'BIOC 301 · Lesson 14: Draft the guide',
          lines: [
            'Plain-language rules',
            'Write section by section',
            'One worked example, checked',
            'Cite as you go',
          ],
        },
      },
      {
        say: 'These rules come from the CDC and federal plain-language guidance. They work for any reader.',
        board: {
          title: 'Plain-language rules',
          lines: [
            'Most important point first',
            'Short sentences: about 15 words on average',
            'Everyday words; define a term the first time',
            'Speak to the reader as "you"; use active verbs',
            'Numbers with units, and what they mean',
          ],
        },
      },
      { say: 'Here is the rule in action. "Hemoglobin A1c reflects mean glycemia" becomes "The A1c shows your average blood sugar over the last three months."' },
      { say: 'Same fact, half the hard words, and it tells the reader what it means for them. That is the whole skill, done sentence by sentence.' },
      {
        check: {
          ask: 'Which sentence follows the plain-language rules best?',
          replies: [
            'Elevated LDL-C is associated with atherosclerotic cardiovascular disease.',
            'LDL is the cholesterol that can build up in your arteries. Higher LDL means more risk.',
            'LDL, which some people call bad cholesterol, though that is a simplification, matters.',
          ],
          right: 1,
          why: 'Short sentences, everyday words and the meaning for the reader. The first is jargon; the third wanders.',
        },
      },
      { say: 'Section 2 is where your biochemistry shows. Pick one picture to explain it, like LDL as a delivery truck for cholesterol, and keep it accurate.' },
      { say: 'An analogy must not mislead. If you call HDL "good cholesterol", say it is the package that carries cholesterol back to the liver.' },
      { say: 'Section 1 is one sentence. If you cannot say what the test measures in one sentence, you are not ready to write the rest.' },
      {
        say: 'Section 3 needs a worked example: a sample report, walked through. Real-looking numbers make a guide useful.',
        board: {
          title: 'A worked example',
          lines: [
            'Use a made-up report, never a real person’s',
            'Show the number, the range, and what it means',
            'If there is a calculation, show it step by step',
            'Say that ranges vary by lab',
          ],
        },
      },
      {
        lab: {
          title: 'Choose and check a sample report',
          at: 0,
          intro: 'Come to the demonstration table. Tomasz has laid out sample reports for each test. Pick one for your guide and check it before you trust it.',
          steps: [
            {
              do: 'Pick the A1c sample',
              see: 'Sample report: A1c 6.8%. Reference range printed as "under 5.7%". The note says "Diabetes range: 6.5% or higher".',
            },
            {
              do: 'Work out its average glucose',
              ask: 'Using eAG = 28.7 × A1c − 46.7, what average glucose fits an A1c of 6.8%?',
              replies: ['About 148 mg/dL', 'About 195 mg/dL', 'About 68 mg/dL'],
              right: 0,
              why: '28.7 × 6.8 = 195.2, and 195.2 − 46.7 = 148.5, about 148 mg/dL. 195 is the step before subtracting.',
            },
            {
              do: 'Check what the sample can claim',
              ask: 'One A1c of 6.8% in a person with no symptoms. What may your guide say?',
              replies: ['It is in the diabetes range; a repeat test confirms a diagnosis', 'This person definitely has diabetes', 'The result is normal'],
              right: 0,
              why: 'Without symptoms, diabetes is confirmed by a second abnormal result. The guide states the rule; the doctor makes the call.',
            },
            {
              do: 'Write the worked example’s line',
              see: '"Example: an A1c of 6.8% means an average blood sugar of about 148 mg/dL. That is in the diabetes range, and a doctor would repeat the test to confirm."',
            },
          ],
          record: 'In your own words: what did you check before trusting the sample report for your guide?',
          after: 'Good. A wrong number in a health guide is worse than none. Always work the example yourself.',
        },
      },
      { say: 'If your guide is on a different test, do the same thing: work each number on paper before you put it on the page.' },
      {
        solve: {
          title: 'Check a lipid example',
          prompt: 'If your guide is on the lipid panel, here is its sample: total 230, HDL 50, triglycerides 150 mg/dL. What LDL should your worked example show, by the Friedewald formula?',
          answer: 150,
          unit: 'mg/dL',
          hints: [
            'LDL = total − HDL − triglycerides ÷ 5.',
            '150 ÷ 5 = 30. Then 230 − 50 − 30.',
          ],
          solution: 'Triglycerides ÷ 5 = 30. LDL = 230 − 50 − 30 = 150 mg/dL. The non-HDL is 230 − 50 = 180.',
        },
      },
      {
        say: 'As you write each fact, mark its source beside it, even roughly. You will tidy the list later; finding a source again later is slow and often fails.',
        board: {
          title: 'Cite as you go',
          lines: [
            'After each fact: [1], [2] … matching your list',
            'List: organization, page title, date, link',
            'A fact with no source: find one, or cut it',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote "A1c reflects about three months" and cannot find it in your sources. What do you do?',
          replies: [
            'Leave it in; you remember it from class',
            'Find a trusted source that says it, or cut the sentence',
            'Change it to two months to be safe',
          ],
          right: 1,
          why: 'Every fact in a health guide should be traceable. It is true, so a source will say it; find and cite it. Never guess a number to be safe.',
        },
      },
      { say: 'Section 4, what throws a result off, comes straight from Lesson 8 and Lesson 7: the sample, the red cells, the time since a meal.' },
      { say: 'Section 5 gives readers words to use: "What does my result mean for me?" and "When should I be tested again?" Questions, not answers.' },
      {
        code: {
          title: 'Draft your "what the numbers mean" section',
          kind: 'write',
          prompt: 'Draft section 3 for an A1c guide in 60–100 words: what normal, prediabetes and diabetes ranges are, one worked example, and a note that ranges can vary by lab.',
          starter: 'Hemoglobin A1c reflects mean glycemia.',
          tests: [
            { name: '60 to 100 words', words: [60, 100] },
            { name: 'Gives the 5.7% cutoff', uses: '5\\.7' },
            { name: 'Gives the 6.5% cutoff', uses: '6\\.5' },
            { name: 'Has a worked example', uses: 'example|for instance', flags: 'i' },
            { name: 'Says ranges vary by lab', uses: 'lab', flags: 'i' },
            { name: 'No jargon: avoids "glycemia"', lacks: 'glycemia', flags: 'i' },
          ],
          hints: [
            'Start: "Your A1c is a percent." Then the three ranges in one or two sentences.',
            'Then: "For example, an A1c of 6.8% means…" and end: "Ranges can differ a little from lab to lab."',
          ],
          solution: 'Your A1c result is a percent. Under 5.7% is normal. From 5.7% to 6.4% is called prediabetes. At 6.5% or higher is in the diabetes range, and a doctor usually repeats the test to be sure. For example, an A1c of 6.8% means your average blood sugar was about 148 mg/dL over the last three months. Each step down matters for your health. Ranges can differ a little from lab to lab, so read the range printed on your own report.',
          review: 'Plain words, correct cutoffs, one example with its meaning, and the lab caveat; no advice to change treatment.',
          after: 'That section alone would help a real person reading their own report. Write the other four the same way.',
        },
      },
      {
        note: {
          prompt: 'Write the one picture or analogy you will use in section 2, and one way it could mislead a reader if you are not careful.',
          example: 'LDL is a delivery truck that drops cholesterol off in artery walls. Careful: cholesterol itself is needed by every cell; the problem is too much delivered.',
        },
      },
      { pause: PAUSE },
      { say: 'A full draft, every fact sourced, the example worked by hand. That is your homework: the whole page. Next lesson we test it on real readers.' },
    ],
    recap: [
      'Plain language: main point first, short sentences, everyday words, "you", and numbers with their units and meaning.',
      'Use one accurate picture for the biochemistry, and check it cannot mislead.',
      'Build the worked example from a made-up report, work every number yourself, and say ranges vary by lab.',
      'Cite each fact as you write it; a fact with no trusted source is found or cut.',
    ],
    words: [
      { term: 'first draft', means: 'a complete but unpolished version, meant to be revised' },
      { term: 'analogy', means: 'a comparison to something familiar that helps explain an idea' },
      { term: 'citation', means: 'a note saying where a fact came from' },
      { term: 'worked example', means: 'a sample problem shown step by step with its answer' },
    ],
    homework: {
      deed: 'Write the full first draft of your one-page guide',
      how: '1) Write all five sections in a document, about 80 words each. 2) Build your worked example from a made-up report and check every number by hand. 3) Mark each fact with [1], [2] … and list your sources at the bottom with their dates and links. 4) Save it as "draft 1" and keep it unchanged; you will compare it with the final. Use no real person’s results.',
      link: 'https://www.cdc.gov/ccindex/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bioc301-15',
    title: 'Project: check it, test it on readers, improve it',
    minutes: 14,
    goals: [
      'Fact-check every claim in your draft against its source',
      'Measure the reading level and bring it to grade 8 or below',
      'Run a teach-back test with real readers and revise from what you learn',
    ],
    steps: [
      {
        say: 'Today you check and improve. A draft is only a guess until it is tested. You will test it three ways: facts, reading level and real readers.',
        board: {
          title: 'BIOC 301 · Lesson 15: Check and improve',
          lines: [
            'Check 1: every fact against its source',
            'Check 2: the reading level',
            'Check 3: teach-back with two readers',
            'Revise, and keep a list of changes',
          ],
        },
      },
      {
        say: 'Check 1 is the fact check. Go line by line. For each fact, open its source and compare the exact words and numbers.',
        board: {
          title: 'The fact check',
          lines: [
            'Each number: same value and unit as the source?',
            'Each claim: does the source really say it?',
            'Ranges: labeled as ranges that vary by lab?',
            'Any advice to change treatment? Remove it',
          ],
        },
      },
      { say: 'The commonest errors are a rounded number that changed its meaning, a unit dropped, and a "may" in the source that became a "will" in your draft.' },
      { say: 'Check the dates too. If a source is more than a few years old, look for a newer page from the same body; cutoffs do change.' },
      {
        check: {
          ask: 'Your source says statins lower LDL "by 30% to 50% or more, depending on dose". Your draft says "statins cut LDL in half". What is wrong?',
          replies: [
            'Nothing; half is close enough',
            'It overstates it: only high-intensity doses reliably lower LDL by half',
            'It understates it',
          ],
          right: 1,
          why: 'Moderate doses lower LDL by 30% to 49%. "In half" is true only of high intensity. Keep the range the source gives.',
        },
      },
      {
        say: 'Check 2 is the reading level. The Flesch-Kincaid grade estimates the school grade a reader needs, from sentence length and word length.',
        board: {
          title: 'Flesch-Kincaid grade level',
          lines: [
            'Grade = 0.39 × (words ÷ sentences)',
            '      + 11.8 × (syllables ÷ words) − 15.59',
            'Long sentences and long words push it up',
            'Aim for grade 8 or below; many aim for 6',
          ],
        },
      },
      {
        solve: {
          title: 'Grade a paragraph',
          prompt: 'A paragraph has 120 words, 8 sentences and 168 syllables. Using grade = 0.39 × (words ÷ sentences) + 11.8 × (syllables ÷ words) − 15.59, what is its grade level? One decimal place.',
          answer: 6.8,
          tolerance: 0.1,
          hints: [
            'words ÷ sentences = 15, and syllables ÷ words = 1.4.',
            '0.39 × 15 = 5.85. 11.8 × 1.4 = 16.52. Add them and subtract 15.59.',
          ],
          solution: '120 ÷ 8 = 15 and 168 ÷ 120 = 1.4. 0.39 × 15 = 5.85; 11.8 × 1.4 = 16.52. 5.85 + 16.52 − 15.59 = 6.78, about grade 6.8. That passes.',
          after: 'Free readability checkers do this sum for you. Now you know what they measure, and what to change when the grade is too high.',
        },
      },
      { say: 'To lower the grade, split long sentences and swap long words for short ones: "use" for "utilize", "high" for "elevated", "body" for "physiological".' },
      { say: 'But keep the medical words a reader will see on their report, like "A1c" or "LDL". Define them once instead of avoiding them.' },
      {
        say: 'Check 3 is the most important. A guide works only if real readers understand it. The method is called teach-back.',
        board: {
          title: 'Teach-back with two readers',
          lines: [
            'Hand them the page; let them read it alone',
            'Ask: "In your own words, what does this test show?"',
            'Ask: "What would an A1c of 6.8% mean?"',
            'Note where they hesitate or get it wrong',
            'The page failed, not the reader: revise the page',
          ],
        },
      },
      { say: 'Choose readers like your audience: adults without science training. A classmate in this course is the wrong reader; they know too much.' },
      {
        lab: {
          title: 'A teach-back with Tomasz',
          at: 0,
          intro: 'Come to the demonstration table. Tomasz has agreed to be your first reader. He has never studied biochemistry. Watch what he does with the page.',
          steps: [
            {
              do: 'Hand him the draft',
              see: 'He reads it in about two minutes. He pauses at section 2 and reads one sentence twice: "Glucose binds to hemoglobin nonenzymatically."',
            },
            {
              do: 'Ask what the test shows',
              see: '"It shows your blood sugar on average, over a few months, I think." Close to the guide’s point, said in his own words.',
            },
            {
              do: 'Ask about the example',
              ask: 'He says an A1c of 6.8% "means you have diabetes for sure". What should change?',
              replies: ['Make the "repeat test to confirm" line clearer and earlier', 'Nothing; he misread it', 'Remove the example'],
              right: 0,
              why: 'If a reader takes away the wrong point, the page is unclear there. Put the confirmation rule in its own short sentence where it cannot be missed.',
            },
            {
              do: 'Fix the sentence he reread',
              ask: 'Which rewrite of "Glucose binds to hemoglobin nonenzymatically" is best?',
              replies: ['Sugar in your blood sticks to the hemoglobin in red blood cells.', 'Glucose glycates hemoglobin.', 'Delete section 2'],
              right: 0,
              why: 'Plain words keep the true idea: sugar attaches to hemoglobin without any enzyme. "Glycates" is just another hard word.',
            },
          ],
          record: 'In your own words: what did Tomasz teach you about your page that you could not have seen yourself?',
          after: 'That is why professionals test patient materials on real readers. You cannot unknow what you know, so you need someone who does not.',
        },
      },
      {
        check: {
          ask: 'Your second reader also gets the example wrong in the same way. What does that tell you?',
          replies: [
            'Both readers were careless',
            'The page is unclear there, and the fix you made needs to be stronger',
            'The test was too hard to explain',
          ],
          right: 1,
          why: 'Two readers making the same mistake is a pattern, and it points at the page. Revise that part again and, if you can, test it on a third reader.',
        },
      },
      { say: 'After you revise, test once more if you can. A fix that seems obvious to you can still confuse a new reader.' },
      { say: 'Keep a change log: each change, why you made it, and which check found it. It shows your work and makes the finished guide easy to defend.' },
      {
        note: {
          prompt: 'Start your change log: three changes you would make to your own draft today, and which of the three checks would find each.',
          example: 'Split the 32-word sentence in section 2 (reading level). Added "ranges vary by lab" (fact check). Moved the repeat-test rule up (teach-back).',
        },
      },
      { pause: PAUSE },
      { say: 'Facts, reading level, real readers, and a log of changes. Do it in real life this week. Next lesson you finish the guide and learn to show it.' },
    ],
    recap: [
      'Fact-check line by line: each number, unit and claim matches its source, and no advice to change treatment remains.',
      'Flesch-Kincaid grade = 0.39 × words per sentence + 11.8 × syllables per word − 15.59; aim for grade 8 or below.',
      'Teach-back: readers explain it in their own words; a shared mistake means the page must change.',
      'Keep a change log of each revision and the check that found it.',
    ],
    words: [
      { term: 'fact check', means: 'comparing each claim in a draft with its source' },
      { term: 'readability', means: 'how easy a text is to read, often given as a school grade level' },
      { term: 'Flesch-Kincaid grade', means: 'a readability formula from words per sentence and syllables per word' },
      { term: 'teach-back', means: 'asking a reader to explain in their own words to check they understood' },
      { term: 'change log', means: 'a list of revisions, with the reason for each' },
    ],
    homework: {
      deed: 'Fact-check your draft, grade its reading level and teach it back to two people',
      how: '1) Check every fact in your draft against its source and fix what differs. 2) Paste the text into a free readability checker; revise until it reads at grade 8 or below. 3) Ask two adults (family or friends) to read it, then ask them what the test shows and what the worked example means. 4) Write down where they stumbled, revise, and keep a change log. Save it as "draft 2". This is a reading test of your page, not health advice to them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bioc301-16',
    title: 'Project: finish the guide and show your work',
    minutes: 13,
    goals: [
      'Lay out the final one-page guide with its sources, date and disclaimer',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next after this class',
    ],
    steps: [
      {
        say: 'Last lesson. You finish the guide, and you learn to show it. A finished, tested piece of work is worth far more than a drawer of drafts.',
        board: {
          title: 'BIOC 301 · Lesson 16: Finish and show',
          lines: [
            'The final page',
            'Your résumé line',
            'Your interview answer',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The final page has a few parts that make it trustworthy, not just readable.',
        board: {
          title: 'The final page',
          lines: [
            'A clear title: "Your A1c Test: What It Means"',
            'Five short sections, with headings',
            'One simple figure or table',
            'Sources with dates; "written on" date',
            'A line: "This guide explains; ask your doctor about you."',
          ],
        },
      },
      { say: 'The disclaimer is honest, not legal decoration. Your guide teaches; it does not know the reader’s history, and it must say so.' },
      {
        check: {
          ask: 'Why put the date you wrote the guide on the page?',
          replies: [
            'To look official',
            'Guidelines change, so readers can judge whether it is still current',
            'It is required by law on every document',
          ],
          right: 1,
          why: 'Cutoffs and treatment advice are revised as evidence grows. A date tells a reader, or you next year, when to check the guide against newer sources.',
        },
      },
      { say: 'Save it as a PDF so the layout holds on any device. Keep draft 1, draft 2, the change log and the final together. That folder is your evidence.' },
      { say: 'Read the final page aloud once. Anywhere you stumble, a reader will too. It is the cheapest last check there is.' },
      {
        say: 'Now, how to name it. On a résumé, a project line says what you made, for whom, and the result, with a number if you have one.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Verb + what you made + for whom + the result',
            '"Wrote and tested a one-page patient guide to the A1c',
            ' test at grade 6.8; two readers explained it correctly"',
            'Put it under Projects; link the PDF in a portfolio',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Did a project about diabetes for class.',
            'Wrote, fact-checked and reader-tested a one-page A1c guide at a grade 7 reading level.',
            'Passionate about helping patients understand health.',
          ],
          right: 1,
          why: 'It names what you did, how you checked it, and a measurable result. The first is vague; the third is a claim with no evidence.',
        },
      },
      {
        say: 'In an interview, for medical school, a lab job or a clinic, tell it as a short story: the situation, the task, what you did, and the result.',
        board: {
          title: 'Tell it in four beats',
          lines: [
            'Situation: patients leave confused about lab results',
            'Task: a one-page guide a non-scientist could use',
            'Action: sources, worked example, three checks',
            'Result: grade 6.8; readers explained it; what I learned',
          ],
        },
      },
      { say: 'End with what you learned about people, not only science. "I learned I cannot judge my own clarity" is an honest, memorable answer.' },
      {
        code: {
          title: 'Your interview answer',
          kind: 'write',
          prompt: 'Write your answer to "Tell me about a project you are proud of" in 80–160 words, in three or more sentences, naming your guide, how you checked it, and what you learned.',
          starter: 'I made a guide.',
          tests: [
            { name: '80 to 160 words', words: [80, 160] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Names the guide or the test', uses: 'guide', flags: 'i' },
            { name: 'Says how you checked it', uses: 'check|tested|teach-back|readers|reading level|grade', flags: 'i' },
            { name: 'Says what you learned', uses: 'learned', flags: 'i' },
          ],
          hints: [
            'Situation and task in two sentences, then what you did, then the result.',
            'Finish with "What I learned was…" and something true about explaining science to people.',
          ],
          solution: 'In my human biochemistry class I noticed that people I know got lab results back and had no idea what they meant. So I set out to write a one-page guide to the A1c test that an adult with no science background could use. I based every fact on MedlinePlus and CDC pages, worked a sample result by hand, and checked the reading level, which came out at grade 6.8. Then I tested it on two readers with teach-back, and when both misread the example I rewrote it. What I learned was that I cannot judge my own clarity; real readers have to tell me.',
          review: 'A clear situation, a concrete action including the checks, a measurable result, and an honest lesson learned.',
          after: 'Say it aloud two or three times. By the interview it will sound like you, not like a script.',
        },
      },
      { say: 'Keep the answer to about a minute. Interviewers ask follow-ups; your folder of drafts and the change log is what lets you answer them well.' },
      {
        say: 'What next? Here are honest next steps from this class.',
        board: {
          title: 'What to learn next',
          lines: [
            'BIOC 302: molecular and cell biology, genes to proteins',
            'MCAT: biochemistry is a large share of two sections',
            'Volunteer where health information is given out',
            'Make a second guide for a different test',
          ],
        },
      },
      { say: 'The MCAT tests biochemistry in its biology section and its chemistry section. What you reasoned through here is exactly what it asks.' },
      {
        explain: {
          ask: 'In your own words: what is the most important thing this class taught you about how the body uses fuel, and about explaining it?',
          look: ['insulin', 'liver', 'tests', 'plain'],
          model: 'The body runs on hormones that tell organs to store or release fuel: insulin after meals, glucagon between them, with the liver keeping blood glucose steady. Lab tests show where that breaks down. And explaining it well means plain words, checked facts and testing on real readers.',
        },
      },
      { pause: PAUSE },
      { say: 'You started with insulin and glucagon and finished with a guide a real person can read. That is biochemistry put to work. I am proud of you.' },
    ],
    recap: [
      'The final page has a clear title, five sections, a figure, dated sources, a written-on date and an honest disclaimer.',
      'A résumé line names what you made, for whom, how you checked it and a measurable result.',
      'Tell the project in four beats, situation, task, action, result, and end with what you learned.',
      'Next: BIOC 302, MCAT biochemistry, volunteering with health information, and a second guide.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of finished work you can show, often online' },
      { term: 'disclaimer', means: 'a statement of what a document does not do, such as give personal medical advice' },
      { term: 'STAR method', means: 'telling a story as situation, task, action and result' },
      { term: 'MCAT', means: 'the Medical College Admission Test, taken to apply to U.S. medical schools' },
    ],
    homework: {
      deed: 'Finish your guide as a PDF and write its résumé line and interview answer',
      how: '1) Make your final page from draft 2: title, five sections, one figure or table, sources with dates, the date written, and the disclaimer. 2) Save it as a PDF in a folder with draft 1, draft 2 and the change log. 3) Write your résumé line under Projects. 4) Write your interview answer and say it aloud three times, recording it on your phone once. 5) Optional: give the guide to the reader you wrote it for.',
      link: 'https://students-residents.aamc.org/prepare-mcat-exam/whats-mcat-exam',
    },
  },

];

export const EXAM = [
  {
    ask: 'Eight hours after dinner, a healthy person’s blood glucose is a steady 85 mg/dL. Where is it mostly coming from?',
    replies: [
      'Glucose being released from muscle glycogen',
      'Glucose made from fatty acids',
      'Glucose released by the liver from glycogen and new glucose it makes',
      'Glucose absorbed late from the gut',
    ],
    right: 2,
    why: 'The liver supplies the blood in a fast. Muscle lacks glucose-6-phosphatase, and fatty acids cannot make net glucose. The gut has long since finished.',
  },
  {
    ask: 'Why can the glycogen in a sprinter’s leg muscles not be used to raise blood glucose?',
    replies: [
      'Muscle has no glycogen phosphorylase',
      'Muscle lacks glucose-6-phosphatase, so its glucose cannot leave the cell',
      'Insulin blocks muscle from releasing anything',
      'Muscle glycogen is not made of glucose',
    ],
    right: 1,
    why: 'Muscle can break glycogen down for its own use but, without glucose-6-phosphatase, the glucose-6-phosphate is trapped inside. Only liver (and kidney) can free glucose.',
  },
  {
    ask: 'After several days of fasting, which fuel supplies a large share of the brain’s energy?',
    replies: [
      'Fatty acids from adipose tissue',
      'Muscle glycogen',
      'Lactate from the gut',
      'Ketone bodies made by the liver',
    ],
    right: 3,
    why: 'Fatty acids do not cross into the brain well, but ketone bodies do. The brain adapts to burn them, which reduces how much glucose, and muscle protein, the body must use.',
  },
  {
    ask: 'Which lipoprotein carries dietary triglyceride from the intestine through the lymph into the blood?',
    replies: ['LDL', 'A chylomicron', 'HDL', 'VLDL'],
    right: 1,
    why: 'Chylomicrons are built in intestinal cells from absorbed fat. VLDL carries triglyceride the liver made, and LDL and HDL are mainly cholesterol carriers.',
  },
  {
    ask: 'How does a statin lower the amount of LDL in the blood?',
    replies: [
      'It blocks LDL from leaving the gut',
      'It blocks HMG-CoA reductase, so the liver makes more LDL receptors that clear LDL',
      'It converts LDL to HDL',
      'It stops the liver from making triglyceride',
    ],
    right: 1,
    why: 'Statins block the slow step of cholesterol synthesis. Liver cells respond with more LDL receptors, which pull more LDL out of the blood.',
  },
  {
    ask: 'Total cholesterol 200, HDL 60 and triglycerides 100 mg/dL. What is the LDL by the Friedewald formula?',
    replies: ['120 mg/dL', '140 mg/dL', '80 mg/dL', '160 mg/dL'],
    right: 0,
    why: 'LDL = total − HDL − TG/5 = 200 − 60 − 20 = 120 mg/dL. The formula is valid here because triglycerides are under 400.',
  },
  {
    ask: 'In untreated type 1 diabetes, why do ketones build up even though blood glucose is very high?',
    replies: [
      'The pancreas makes too much glucagon',
      'The liver is converting glucose to ketones',
      'The brain is making ketones from glucose',
      'Without insulin, fat is broken down unopposed and the liver makes ketones from it',
    ],
    right: 3,
    why: 'Insulin normally restrains fat breakdown. With none, fatty acids flood the liver, which turns them into ketone bodies, and the blood turns acidic.',
  },
  {
    ask: 'A newborn has low blood sugar after a long gap between feeds and almost no ketones. Which problem fits best?',
    replies: [
      'A defect in burning fatty acids, such as MCAD deficiency',
      'Phenylketonuria',
      'Familial hypercholesterolemia',
      'Type 2 diabetes',
    ],
    right: 0,
    why: 'Fat cannot be burned, so few ketones are made and glucose runs out. Low sugar with low ketones is the pattern of a fat-oxidation defect.',
  },
  {
    ask: 'A patient has sodium 140, chloride 98 and bicarbonate 12 mmol/L. What is the anion gap, and what does it suggest?',
    replies: [
      '10; normal',
      '12; nothing important',
      '30; low potassium',
      '30; an added acid, such as ketones or lactate',
    ],
    right: 3,
    why: '140 − (98 + 12) = 30. A normal gap is roughly 8 to 12. A high gap with low bicarbonate means an unmeasured acid has been added to the blood.',
  },
  {
    ask: 'A panel shows ALP 520 and bilirubin 7.0 with a near-normal ALT. What do these tests point to?',
    replies: [
      'Injury to the liver cells, as in hepatitis',
      'Kidney failure',
      'Blocked bile flow, such as a gallstone in the duct',
      'Low albumin',
    ],
    right: 2,
    why: 'ALP and bilirubin lead when bile cannot drain. ALT and AST lead when the liver cells themselves are hurt. Here the bile ducts are the more likely problem.',
  },
  {
    ask: 'A man drinks heavily all evening without eating dinner and is found confused at 4 AM with glucose 40 mg/dL. What best explains it?',
    replies: [
      'Muscle glycogen was released into the blood too fast',
      'Liver glycogen was low and ethanol’s NADH blocked gluconeogenesis',
      'Alcohol caused a surge of glucagon',
      'Fatty acids were turned into too much glucose',
    ],
    right: 1,
    why: 'With no dinner the liver had little glycogen, and the extra NADH from breaking down ethanol stalls the steps of gluconeogenesis. Both supplies of glucose fail together.',
  },
  {
    ask: 'A severely malnourished patient starts full meals. Two days later, which lab change most strongly suggests refeeding syndrome?',
    replies: [
      'A rising phosphate',
      'A rising albumin',
      'A falling creatinine',
      'A falling phosphate, often with low potassium and magnesium',
    ],
    right: 3,
    why: 'Insulin released by feeding drives phosphate, potassium and magnesium into cells. Blood phosphate falls first, which can upset the heart and breathing.',
  },
  {
    ask: 'A lipid panel shows triglycerides of 480 mg/dL. Which cholesterol number is still reliable from the standard panel?',
    replies: [
      'Non-HDL cholesterol (total minus HDL)',
      'The Friedewald LDL',
      'The LDL after doubling the triglycerides',
      'Triglycerides divided by 5',
    ],
    right: 0,
    why: 'The Friedewald formula fails at triglycerides of 400 mg/dL or more. Non-HDL needs no guess about VLDL, so it still counts all the plaque-forming cholesterol.',
  },
  {
    ask: 'A patient with a recent large bleed has an A1c of 5.3%, but home glucose readings average about 200 mg/dL. Why might the A1c be misleading?',
    replies: [
      'The home meter must be faulty',
      'A1c only reflects the last week',
      'Many young red cells have had little time to collect glucose, so the A1c reads falsely low',
      'Bleeding raises blood glucose',
    ],
    right: 2,
    why: 'The A1c assumes normal red cell life. After blood loss, new young cells carry little glycated hemoglobin, so the A1c underestimates the true average glucose.',
  },
  {
    ask: 'An elderly patient with type 2 diabetes has glucose 900 mg/dL, normal bicarbonate, few ketones and severe dehydration. Which condition fits?',
    replies: [
      'Diabetic ketoacidosis',
      'Hypoglycemia',
      'Refeeding syndrome',
      'Hyperosmolar hyperglycemic state',
    ],
    right: 3,
    why: 'Extreme glucose and dehydration without acid or many ketones is HHS. Some insulin remains, enough to stop fat breakdown and ketone making.',
  },
  {
    ask: 'A healthy outpatient’s potassium is 6.7 mmol/L, and the lab flags the sample as hemolyzed. What is the best next step?',
    replies: [
      'Redraw the blood and repeat the potassium',
      'Ignore the result entirely',
      'Report it as normal',
      'Assume kidney failure',
    ],
    right: 0,
    why: 'Burst red cells release potassium into the tube, falsely raising it. A careful redraw shows whether the patient is truly high, which would be urgent.',
  },
  {
    ask: 'Under the 2018 ACC/AHA guideline, which person belongs to a statin benefit group on that basis alone?',
    replies: [
      'A 30-year-old with an LDL of 120 mg/dL',
      'A 55-year-old with diabetes',
      'A 25-year-old athlete with a high HDL',
      'An 85-year-old with no risk factors',
    ],
    right: 1,
    why: 'The four groups are known heart or vessel disease, LDL 190 or higher, diabetes at ages 40 to 75, and ages 40 to 75 with a 10-year risk of 7.5% or more.',
  },
  {
    ask: 'Why is blood potassium checked every one to two hours once insulin is started in DKA?',
    replies: [
      'Insulin raises blood potassium sharply',
      'Potassium does not change during DKA treatment',
      'Insulin drives potassium into cells, so a body already low on it can fall dangerously low',
      'Potassium is needed to measure the anion gap',
    ],
    right: 2,
    why: 'Acid and lack of insulin shift potassium out of cells, hiding a total-body loss. Insulin pushes it back in, and the blood level can crash and upset the heart.',
  },
  {
    ask: 'A newborn screen shows phenylalanine of 1,210 µmol/L. What happens next?',
    replies: [
      'The lab tells the parents their baby has PKU',
      'Nothing until the baby shows symptoms',
      'The same card is retested next month',
      'Follow-up staff contact the baby’s clinician quickly and confirmatory tests are arranged',
    ],
    right: 3,
    why: 'A screen identifies babies who need testing; it is not a diagnosis. Fast follow-up and confirmation by specialists let treatment start within the first weeks.',
  },
  {
    ask: 'You are writing a one-page guide to a lab test for patients. Which practice is right?',
    replies: [
      'Use the most technical words, to sound accurate',
      'Tell readers which dose of medicine to take',
      'Cite trusted dated sources, write at grade 8 or below, and test it with teach-back',
      'Use a real patient’s report as the worked example',
    ],
    right: 2,
    why: 'Good patient materials are sourced, plain and tested on real readers. They explain without giving personal advice, and they never use a real person’s results without consent.',
  },
];

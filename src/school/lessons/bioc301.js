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
];

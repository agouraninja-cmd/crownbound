// ISE 302 — Quality & Statistical Process Control. Professor Mei-Ling Tsuchiya, the Process Lab, in
// the Crucible Hall. Four lessons and the final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ise302-1',
    title: 'Variation, sampling and measuring a process',
    minutes: 13,
    goals: [
      'Tell common-cause variation from special-cause variation',
      'Compute a mean and a sample standard deviation from process data',
      'Sample a process sensibly and ask how much of what you see is the gauge',
    ],
    steps: [
      {
        say: "Welcome to Quality. Here is the fact the whole class rests on: no two parts, however carefully made, are ever exactly alike.",
        board: {
          title: 'Variation, Sampling, Measuring',
          lines: [
            'Every process varies',
            'Common cause and special cause',
            'Mean and standard deviation',
            'Sampling, and the gauge itself',
          ],
        },
      },
      { say: "Look at the steel bars on Esther's bench. Same steel, same furnace, same technician. Measure them closely enough and every one is different." },
      {
        say: "Walter Shewhart saw in the 1920s that variation comes in two kinds. Deming later named them common and special cause. Learn to tell them apart.",
        board: {
          title: 'Two kinds of variation',
          lines: [
            'COMMON cause: always there, small, part of the system',
            '   e.g. tiny drafts, material lot noise, gauge wobble',
            'SPECIAL cause: a specific event; large; comes and goes',
            '   e.g. a worn tool, a wrong setting, a new operator',
            'Common: fix the system.  Special: find the event.',
          ],
        },
      },
      {
        check: {
          ask: 'A bakery oven runs steady all week. On Thursday a door seal fails and loaves come out pale. What is that?',
          replies: ['A special cause: a specific event you can find and fix', 'A common cause: the oven simply varies', 'Measurement error only', 'Normal; nothing to look into'],
          right: 0,
          why: 'A sudden shift with an identifiable event is special-cause variation. Tracking it down and removing it is cheap. Redesigning the whole oven would be the wrong response.',
        },
      },
      {
        say: "To describe a process, we need a center and a spread. The center is the mean. The spread we measure with the standard deviation. Copy the recipe.",
        board: {
          title: 'Mean and sample standard deviation',
          lines: [
            'mean = (sum of values) ÷ n',
            's = sqrt( Σ(x − mean)² ÷ (n − 1) )',
            'Data: 8, 10, 12, 14, 6   mean = 50 ÷ 5 = 10',
            'Deviations: −2, 0, 2, 4, −4   squares: 4, 0, 4, 16, 16',
            'Sum = 40;  ÷ 4 = 10;  s = sqrt(10) = 3.16',
          ],
        },
      },
      { say: "Why n minus 1? Your sample mean sits closer to your own data than the true mean does. Dividing by n − 1 corrects for that." },
      { say: "Think of s as the typical distance from the mean. For bell-shaped data, about 95 percent of values fall within two s of it." },
      { say: "Nearly all values, about 99.7 percent, fall within three s. Hold on to that number. Control charts are built on it." },
      {
        say: "Now the question that decides quality work: which parts do you measure? You almost never measure everything. You sample.",
        board: {
          title: 'Sampling a process',
          lines: [
            'Random: every part has an equal chance of being picked',
            'Rational subgroup: a few parts made close together',
            '   same machine, same shift, same material',
            'Within a subgroup you see only common cause.',
            'Between subgroups, special causes show up.',
          ],
        },
      },
      {
        check: {
          ask: 'You want to catch drift on a molding machine. Which subgroup is best?',
          replies: ['Five parts in a row each hour, from that machine', 'One part from each of five different machines at 3 PM', 'The first five parts of the week', 'Five parts picked from a full pallet at the end of a shift'],
          right: 0,
          why: 'Consecutive parts from one machine capture short-term variation. Mixing machines or a whole shift inside a subgroup hides the very differences you want to see.',
        },
      },
      { say: "Bad sampling fools you. Pull parts only from the top of the bin, or only on Monday mornings, and you describe your habit, not the process." },
      { pause: "Any questions about sampling or standard deviation? Ask now, before we put numbers on the gauge." },
      {
        say: "One more source of variation is easy to forget. Your gauge. Every number you record is the part's true size plus the gauge's own wobble.",
        board: {
          title: 'The measurement system',
          lines: [
            'Repeatability: same person, same part, same gauge',
            'Reproducibility: different people measuring the same part',
            'Resolution: gauge steps should be ~1/10 of the spread',
            'Variances add:  s_total² = s_process² + s_gauge²',
            'Bad gauge? Fix it before you chart anything.',
          ],
        },
      },
      {
        check: {
          ask: 'Total measured variation has s = 0.5 mm. A gauge study shows the gauge alone has s = 0.3 mm. What is the real process s?',
          replies: ['0.2 mm', '0.4 mm', '0.8 mm', '0.15 mm'],
          right: 1,
          why: 'Variances add, not standard deviations. 0.5² = 0.25 and 0.3² = 0.09. The process variance is 0.25 − 0.09 = 0.16, so s = 0.4 mm.',
        },
      },
      { say: "Resolution matters too. If parts differ by a hundredth of a millimeter and your gauge reads to a tenth, it cannot see the spread at all." },
      { say: "Rahul has been timing liquid through the reactor column all morning. Let's use his stopwatch." },
      {
        lab: {
          title: 'Timing the column: variation at work',
          at: 2,
          intro: "Come over to the reactor column. Rahul times how long a measured dose of liquid takes to drain. Same setup every time. Let's see what that means.",
          steps: [
            {
              do: 'Time five drains in a row',
              see: "Rahul reads 12.4, 12.1, 12.6, 12.3 and 12.2 seconds. Same liquid, same valve setting, and no two times alike. The mean is about 12.3 s, with s about 0.19 s.",
            },
            {
              do: 'Ask what causes that wobble',
              ask: 'Valve, bead bed and liquid are all unchanged. What kind of variation is the 0.2 s scatter?',
              replies: ['Common cause: small, always present noise', 'Special cause: something broke', 'A calculation mistake'],
              right: 0,
              why: 'Small, steady scatter that never goes away is the signature of common-cause variation. Steady scatter belongs to the system, and no single event explains it.',
            },
            {
              do: 'Run a sixth drain',
              see: 'The liquid hesitates, then trickles. The stopwatch says 15.8 s. Rahul looks into the column: a clump of beads has packed together near the bottom.',
            },
            {
              do: 'Classify the 15.8 s run',
              ask: 'Why does 15.8 s belong in a different class from the other five?',
              replies: ['It has an identifiable cause, the clump', 'It is just the biggest of six', 'It proves the stopwatch is bad'],
              right: 0,
              why: 'A far-off value with a findable cause is special-cause variation. You fix it by breaking up the clump, not by adjusting the valve.',
            },
            {
              do: 'Time one drain with two stopwatches',
              see: 'Rahul and Esther each time the same drain by eye: 12.3 and 12.5 seconds. The gauge itself, two people with thumbs, adds spread of its own.',
            },
          ],
          record: 'In your own words: one common cause and one special cause you could find in a process you know.',
          after: 'Good. You just separated the noise a system always makes from the signal that needs action.',
        },
      },
      {
        solve: {
          title: 'Spread of five fill times',
          prompt: 'A bottling line\'s fill times for five bottles, in seconds: `12, 15, 9, 13, 11`. Compute the sample standard deviation s (use n − 1). Give two decimals.',
          answer: 2.24,
          tolerance: 0.02,
          unit: 'seconds',
          hints: [
            'The mean is 60 ÷ 5 = 12. Subtract it from each value and square: 0, 9, 9, 1, 1.',
            'The squares add to 20. Divide by n − 1 = 4 to get 5, then take the square root.',
          ],
          solution: 'Mean = 12. Squared deviations: 0 + 9 + 9 + 1 + 1 = 20. Variance = 20 ÷ 4 = 5. s = sqrt(5) = 2.24 seconds.',
          after: 'That s is the kind of number control limits are built from next time.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the difference between common-cause and special-cause variation, and what you do about each.',
          example: 'Common cause is the steady noise built into the system; you reduce it by improving the system. Special cause is a specific event; you find it and remove it.',
        },
      },
      { say: "Everything in this class begins here. Know your variation, sample it sensibly, and trust your gauge. Then you can chart it." },
    ],
    recap: [
      'Common-cause variation is the steady noise of the system; special-cause variation comes from a specific event you can find.',
      'The sample standard deviation is s = sqrt(Σ(x − mean)² ÷ (n − 1)), the typical distance from the mean.',
      'Rational subgroups are a few consecutive parts from one source, so each shows only short-term variation.',
      'Gauge variation adds in variance: s_total² = s_process² + s_gauge². Check the gauge first.',
    ],
    words: [
      { term: 'common-cause variation', means: 'steady, built-in noise from the system itself' },
      { term: 'special-cause variation', means: 'variation from a specific, findable event' },
      { term: 'standard deviation', means: 'the typical distance of values from their mean' },
      { term: 'rational subgroup', means: 'a small group of parts made close together under the same conditions' },
      { term: 'repeatability', means: 'the spread when one person measures the same part with the same gauge' },
      { term: 'reproducibility', means: 'the spread between different people measuring the same part' },
    ],
    homework: {
      deed: 'Measure one everyday process 15 times and find its mean and s',
      how: 'Pick something you repeat: your commute, brewing coffee, a free throw count. Time or count it 15 times and write the numbers down. Compute the mean and the sample standard deviation (a spreadsheet\'s STDEV.S does it). Note any value that stands apart and guess its special cause.',
      link: 'https://www.itl.nist.gov/div898/handbook/pmc/pmc.htm',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ise302-2',
    title: 'Control charts for averages and defects',
    minutes: 13,
    goals: [
      'Compute the limits of an X-bar and R chart from subgroup data',
      'Choose between a p chart and a c chart, and compute c-chart limits',
      'Read a chart: when to act, and when to leave the process alone',
    ],
    steps: [
      {
        say: "Last time you measured variation. Today you watch it as it happens. That is a control chart, Shewhart's idea from the 1920s, and it is still the tool.",
        board: {
          title: 'Control Charts',
          lines: [
            'A run chart with a center line and two limits',
            'Limits at 3 standard errors from the center',
            'X-bar and R: measurements',
            'p and c: counts of defects',
          ],
        },
      },
      { say: "A control chart answers one question each time you plot a point: is this still the same process that I know, or has something changed?" },
      {
        say: "Why three standard errors? For a stable, bell-shaped process, almost every point falls inside. A point outside is rare enough to be worth a look.",
        board: {
          title: 'The idea of the limits',
          lines: [
            'Inside the limits: normal common-cause noise',
            'Outside: only about 0.3% chance by luck (1 in 370)',
            'So an outside point is a signal. Go and look.',
            'Control limits come from the process data,',
            'NOT from what the customer wants (that is a spec)',
          ],
        },
      },
      {
        check: {
          ask: 'A point lands above the upper control limit. What should you do first?',
          replies: ['Look for what changed at that time', 'Adjust the machine downward', 'Ignore it; one point is nothing', 'Widen the limits to include it'],
          right: 0,
          why: 'An outside point signals a possible special cause. Investigate. Adjusting without a cause adds variation. Widening the limits hides the signal.',
        },
      },
      {
        say: "For measurements, you take subgroups of n parts and plot two charts: the average of each subgroup, and the range, which is largest minus smallest.",
        board: {
          title: 'X-bar and R charts',
          lines: [
            'X-bar chart: limits = grand mean ± A2 × R-bar',
            'R chart: center = R-bar',
            '   UCL = D4 × R-bar,   LCL = D3 × R-bar',
            'Constants for n = 5: A2 = 0.577, D3 = 0, D4 = 2.114',
            'For n = 4: A2 = 0.729, D3 = 0, D4 = 2.282',
          ],
        },
      },
      {
        say: "Worked example. Grand mean 50.0, average range 4.0, subgroups of five. Copy down every step.",
        board: {
          title: 'Worked example',
          lines: [
            'Grand mean = 50.0,   R-bar = 4.0,   n = 5',
            'UCL = 50.0 + 0.577 × 4.0 = 52.31',
            'LCL = 50.0 − 0.577 × 4.0 = 47.69',
            'R chart: UCL = 2.114 × 4.0 = 8.46,  LCL = 0',
            'Check the R chart first: spread must be stable.',
          ],
        },
      },
      { say: "Chart the average and the range because a process can shift its center, change its spread, or both. Each chart watches one of those." },
      { say: "Check the R chart first. The X-bar limits are built from the average range. If the spread is unstable, the averages' limits mean nothing." },
      { pause: "Any questions about where those constants come from? They come from the statistics of ranges; for now, a table you can look up." },
      {
        say: "Sometimes you cannot measure. You can only count. Then you chart attributes. First, learn two words that sound alike and are not.",
        board: {
          title: 'Defective vs. defect',
          lines: [
            'DEFECTIVE: a whole unit that fails (pass/fail)',
            '   chart the fraction defective: p chart',
            'DEFECT: one flaw; a unit may have several',
            '   chart the count per unit: c chart',
            'c chart: center = c-bar,  limits = c-bar ± 3·sqrt(c-bar)',
          ],
        },
      },
      {
        check: {
          ask: 'You count scratches on each painted door panel. A panel can have zero, one or ten. Which chart?',
          replies: ['c chart', 'p chart', 'X-bar and R chart', 'No chart fits'],
          right: 0,
          why: 'Scratches are defects, counts of flaws per unit, so a c chart. A p chart would be for panels judged pass or fail as whole units.',
        },
      },
      {
        say: "Example. A circuit board averages 9 solder defects. Limits: 9 plus or minus 3 times the square root of 9. That is 9 plus or minus 9. So 18 and 0.",
        board: {
          title: 'c chart example',
          lines: [
            'c-bar = 9 defects per board',
            'sqrt(9) = 3, so 3 × 3 = 9',
            'UCL = 9 + 9 = 18',
            'LCL = 9 − 9 = 0  (a count cannot be negative)',
          ],
        },
      },
      { say: "Limits are only half of reading a chart. Patterns count too. A common rule flags eight points in a row on one side of the center line." },
      { say: "Another common rule flags six points in a row steadily rising or falling. Rule sets differ a little; the logic is always how unlikely the pattern is." },
      { say: "The most expensive mistake is tampering: reacting to every up and down. Adjusting a stable process after each point makes it worse." },
      {
        lab: {
          title: "Esther's furnace chart",
          at: 1,
          intro: "Come to the furnace. Esther charts the hardness of her quenched bars: five bars a batch, center line 58.0, limits 56.8 and 59.2.",
          steps: [
            {
              do: 'Read the first twenty batches',
              see: 'The points wander up and down around 58, never touching either limit. Esther: "That is a process in control. Boring is good."',
            },
            {
              do: 'Read batch 21',
              ask: 'Batch 21 averages 59.6, above the 59.2 limit. What does that signal?',
              replies: ['A likely special cause worth investigating', 'Nothing; one point is luck', 'That the whole chart is wrong'],
              right: 0,
              why: 'Outside the control limit means unlikely by chance alone. Esther checks the furnace log and finds the thermocouple drifted. She replaces it.',
            },
            {
              do: 'Look at batches 30 to 38',
              ask: 'Nine batches in a row fall below 58.0, all inside the limits. Is that a signal?',
              replies: ['Yes: a run on one side suggests a shift', 'No: every point is inside the limits'],
              right: 0,
              why: 'Staying inside the limits is not enough. Eight or nine in a row on one side of the center is very unlikely by chance, so the average has probably moved. Look for the cause.',
            },
            {
              do: 'Compare with the tamperer',
              see: 'On a second chart a night operator nudged the furnace after every batch that was above or below target. The points swing wider than the daytime chart. Fiddling made it worse.',
            },
          ],
          record: 'In your own words: when would you act on a chart, and when would you leave the process alone?',
          after: 'A chart tells you when to act. Just as important, it tells you when not to.',
        },
      },
      {
        solve: {
          title: 'The upper control limit of an X-bar chart',
          prompt: 'A process has grand mean 30.0 and average range R-bar = 3.0, in subgroups of n = 4 (A2 = 0.729). Find the upper control limit of the X-bar chart.',
          answer: 32.19,
          tolerance: 0.01,
          hints: [
            'UCL = grand mean + A2 × R-bar.',
            '0.729 × 3.0 = 2.187. Add it to 30.0.',
          ],
          solution: 'UCL = 30.0 + 0.729 × 3.0 = 30.0 + 2.187 = 32.19. (LCL = 27.81.)',
        },
      },
      {
        solve: {
          title: 'Upper limit of a c chart',
          prompt: 'A line averages 16 paint flaws per car door panel, so c-bar = 16. Find the upper control limit of its c chart.',
          answer: 28,
          hints: [
            'UCL = c-bar + 3 × sqrt(c-bar).',
            'The square root of 16 is 4, and 3 × 4 = 12.',
          ],
          solution: 'sqrt(16) = 4. UCL = 16 + 3 × 4 = 28 flaws. LCL = 16 − 12 = 4.',
          after: 'Here the lower limit is 4, not zero. A count below 4 would be a good sign worth studying.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a point outside the control limits is a signal, and what you do about it.',
          look: ['rare', 'chance', 'special cause', 'investigate', 'limits'],
          model: 'The limits are set at three standard errors, so a stable process almost never goes outside them by chance. A point outside is therefore a likely special cause, so you investigate what changed rather than adjust blindly.',
        },
      },
    ],
    recap: [
      'A control chart plots a statistic over time against a center line and limits at three standard errors.',
      'X-bar and R: UCL = center + A2 × R-bar on the averages; UCL = D4 × R-bar on the ranges. Check the R chart first.',
      'Count defects per unit with a c chart (c-bar ± 3·sqrt(c-bar)); chart the fraction of failed units with a p chart.',
      'Act on points outside limits and on runs of eight or so on one side; never adjust for common-cause wiggle.',
    ],
    words: [
      { term: 'control chart', means: 'a time plot with a center line and limits, used to spot special causes' },
      { term: 'subgroup', means: 'the small sample taken at one time for one plotted point' },
      { term: 'range', means: 'the largest value in a subgroup minus the smallest' },
      { term: 'UCL / LCL', means: 'upper and lower control limits, usually three standard errors from the center' },
      { term: 'defect', means: 'one flaw; a unit may have several' },
      { term: 'tampering', means: 'adjusting a stable process in response to common-cause noise, which adds variation' },
    ],
    homework: {
      deed: 'Plot a run chart of your own process and mark center and limits',
      how: 'Use your 15 numbers from last time, or collect 20 new ones. Plot them in order on paper or a spreadsheet. Draw the mean as the center line. Estimate rough limits as the mean ± 3 × s (a first sketch of a chart for single readings) and mark any point outside, or any run of eight on one side. Write one sentence on what you would investigate.',
      link: 'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ise302-3',
    title: 'Process capability and Six Sigma ideas',
    minutes: 13,
    goals: [
      'Compute Cp and Cpk and say what each value means',
      'Convert defects to DPMO and relate it to a sigma level',
      'Describe the five phases of DMAIC',
    ],
    steps: [
      {
        say: "A control chart says whether a process is stable, not whether the product is good enough. Today's question: can this process meet the spec?",
        board: {
          title: 'Capability and Six Sigma',
          lines: [
            'Voice of the process vs. voice of the customer',
            'Cp and Cpk',
            'DPMO and sigma level',
            'DMAIC: the Six Sigma method',
          ],
        },
      },
      { say: "Two voices. The process speaks through its natural spread, about six sigma wide. The customer speaks through the spec limits, LSL and USL." },
      {
        say: "A fair comparison needs a stable process first. If it is not in control, any capability number is a guess about a moving target.",
        board: {
          title: 'Cp: the potential',
          lines: [
            'Cp = (USL − LSL) ÷ (6 × sigma)',
            'Tolerance width divided by the process width (±3 sigma)',
            'Cp = 1: the process just fits, if perfectly centered',
            'Cp > 1: room to spare.  Cp < 1: cannot fit.',
          ],
        },
      },
      {
        say: "Cp ignores where the process sits. A narrow process off-center still makes scrap. Cpk adds that. It measures the distance to the nearer limit.",
        board: {
          title: 'Cpk: the actual',
          lines: [
            'Cpk = min( (USL − mean) ÷ 3σ ,  (mean − LSL) ÷ 3σ )',
            'Cpk ≤ Cp, always. Equal only when centered.',
            'Common minimum target: Cpk ≥ 1.33',
            '(a 4-sigma gap to the nearer limit)',
            'Critical features: some customers ask for 1.67 or more',
          ],
        },
      },
      {
        check: {
          ask: 'A process has Cp = 1.5 but Cpk = 0.8. What does that tell you?',
          replies: ['It is capable in spread but badly off-center', 'It is too variable', 'The data are wrong', 'It is perfect'],
          right: 0,
          why: 'Cp 1.5 says the spread is narrow enough. The much lower Cpk says the mean sits near one limit. The cheap fix is to re-center the process.',
        },
      },
      {
        say: "Example. Shafts: spec 10.00 plus or minus 0.30 mm. The process averages 10.06 with sigma 0.08. Let's find both.",
        board: {
          title: 'Worked example',
          lines: [
            'USL = 10.30, LSL = 9.70, mean = 10.06, sigma = 0.08',
            'Cp = 0.60 ÷ (6 × 0.08) = 0.60 ÷ 0.48 = 1.25',
            'Upper: (10.30 − 10.06) ÷ 0.24 = 1.00',
            'Lower: (10.06 − 9.70) ÷ 0.24 = 1.50',
            'Cpk = min(1.00, 1.50) = 1.00',
          ],
        },
      },
      { say: "Cp looks comfortable at 1.25. Cpk of 1.00 is not: the nearer limit is only three sigma away, so over a part in a thousand is scrap on that side." },
      { say: "For a centered, stable, bell-shaped process, Cp = 1.33 means about 63 parts per million out of spec. Cp = 1.67 is under one part per million." },
      { pause: "Questions about Cp versus Cpk? That distinction is the one people mix up most." },
      {
        say: "Six Sigma began at Motorola in the 1980s. A sigma level counts the standard deviations between the mean and the nearest spec limit.",
        board: {
          title: 'DPMO and sigma level',
          lines: [
            'DPMO = defects ÷ (units × opportunities) × 1,000,000',
            'With the usual 1.5-sigma long-term shift:',
            '3 sigma: 66,807 DPMO     4 sigma: 6,210',
            '5 sigma: 233             6 sigma: 3.4',
            'The 1.5 shift is a convention, not a law of nature.',
          ],
        },
      },
      {
        check: {
          ask: 'A shop finds 12 defects in 400 units, and each unit has 5 chances to go wrong. What is DPMO?',
          replies: ['6,000', '30,000', '600', '60,000'],
          right: 0,
          why: 'Opportunities = 400 × 5 = 2,000. Rate = 12 ÷ 2,000 = 0.006. Times a million is 6,000 DPMO. Forgetting the 5 would give 30,000.',
        },
      },
      {
        say: "Six Sigma is also a method. Five phases: Define, Measure, Analyze, Improve, Control. A Six Sigma project walks through them in order.",
        board: {
          title: 'DMAIC',
          lines: [
            'Define: the problem, the customer, the goal',
            'Measure: the gauge, the baseline (this class, lesson 1)',
            'Analyze: find the causes; the data decide',
            'Improve: change the process; test it (lesson 4)',
            'Control: keep it there with charts (lesson 2)',
          ],
        },
      },
      { say: "Six Sigma also asks who the customer is, and what they call a defect. A process can be perfectly in spec and still miss what they want." },
      { say: "Notice you already own most of it. Measure is lesson one, Control is lesson two, and Improve is lesson four. DMAIC just puts the order on the work." },
      {
        lab: {
          title: 'Three shaft processes against the spec',
          at: 0,
          intro: "Come to the demonstration table. Esther has laid out three shaft processes as printed histograms, each with the same spec limits, 9.70 to 10.30 mm.",
          steps: [
            {
              do: 'Read process A',
              see: 'A is centered at 10.00 with sigma 0.05. The whole bell sits well inside both limits. Cp = 0.60 ÷ 0.30 = 2.0 and Cpk is also 2.0.',
            },
            {
              do: 'Read process B',
              see: 'B is centered at 10.00 but wider, sigma 0.10. The tails just touch the limits. Cp = 0.60 ÷ 0.60 = 1.0, and Cpk = 1.0 too.',
            },
            {
              do: 'Read process C',
              see: 'C is narrow, sigma 0.05, but centered at 10.15. Cp = 2.0 but Cpk = (10.30 − 10.15) ÷ 0.15 = 1.0. The right tail pokes at the USL.',
            },
            {
              do: 'Choose the cheaper fix',
              ask: 'B and C both have Cpk = 1.0. Which is usually cheaper to fix?',
              replies: ['C: just re-center the process', 'B: just re-center the process', 'They cost the same'],
              right: 0,
              why: 'C is narrow already, so a setting adjustment moves it to the middle and Cpk jumps to 2.0. B has to get less variable, which usually means real process improvement.',
            },
          ],
          record: 'In your own words: why can two processes share the same Cpk and still need different fixes?',
          after: 'Cp tells you what the spread could do. Cpk tells you what the process does today.',
        },
      },
      {
        solve: {
          title: 'Cpk of a bolt process',
          prompt: 'Bolt length spec: LSL = 24.0 mm, USL = 26.0 mm. The process is stable with mean 25.5 and sigma 0.25. Compute Cpk. Give two decimals.',
          answer: 0.67,
          tolerance: 0.01,
          hints: [
            'Upper side: (USL − mean) ÷ (3 × sigma) = 0.5 ÷ 0.75.',
            'Lower side is (25.5 − 24.0) ÷ 0.75 = 2.0. Cpk is the smaller of the two.',
          ],
          solution: 'Upper: (26.0 − 25.5) ÷ (3 × 0.25) = 0.5 ÷ 0.75 = 0.67. Lower: (25.5 − 24.0) ÷ 0.75 = 2.00. Cpk = min = 0.67. (Cp would be 2.0 ÷ 1.5 = 1.33: capable, but badly off-center.)',
        },
      },
      {
        solve: {
          title: 'Defects per million opportunities',
          prompt: 'An invoice has 8 places a clerk could make a mistake. In 500 invoices, 20 mistakes were found. Compute DPMO.',
          answer: 5000,
          hints: [
            'Opportunities = 500 invoices × 8 places = 4,000.',
            'Defect rate = 20 ÷ 4,000 = 0.005. Multiply by 1,000,000.',
          ],
          solution: 'Opportunities = 500 × 8 = 4,000. Rate = 20 ÷ 4,000 = 0.005. DPMO = 0.005 × 1,000,000 = 5,000, about 4.1 sigma on the usual table.',
          after: 'Quality works in offices as well as in factories. A mistake is a defect anywhere.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between Cp and Cpk, and which one would you report to a customer?',
          example: 'Cp compares spec width to process width and ignores centering; Cpk uses the nearer limit, so it shows the real performance. I would report Cpk, with Cp as a hint on what centering could gain.',
        },
      },
      { say: "Capability needs a stable process, a good gauge and honest data. A pretty Cpk from bad measurements fools nobody for long." },
    ],
    recap: [
      'Cp = (USL − LSL) ÷ 6σ is potential; Cpk uses the nearer limit and shows actual performance, so Cpk ≤ Cp.',
      'A common minimum target is Cpk ≥ 1.33; capability numbers only mean something for a stable process.',
      'DPMO = defects ÷ (units × opportunities) × 1,000,000; with the usual 1.5-sigma shift, 6 sigma is 3.4 DPMO.',
      'DMAIC: Define, Measure, Analyze, Improve, Control, the Six Sigma order of work.',
    ],
    words: [
      { term: 'specification limits (USL, LSL)', means: 'the upper and lower limits the customer will accept' },
      { term: 'Cp', means: 'spec width divided by six sigma, the process potential if centered' },
      { term: 'Cpk', means: 'the distance from the mean to the nearer spec limit in units of three sigma' },
      { term: 'DPMO', means: 'defects per million opportunities' },
      { term: 'sigma level', means: 'standard deviations from the mean to the nearest spec limit; DPMO tables assume a 1.5-sigma long-term shift' },
      { term: 'DMAIC', means: 'Define, Measure, Analyze, Improve, Control: the Six Sigma project method' },
    ],
    homework: {
      deed: 'Find the DPMO of something you do, such as typing or tests',
      how: 'Choose a task with clear mistakes: typos in a paragraph, wrong answers on a practice quiz, missed free throws. Decide what counts as one opportunity, count opportunities and defects over a few tries, and compute DPMO. Look up the nearest sigma level on the table in the lesson.',
      link: 'https://asq.org/quality-resources/six-sigma',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ise302-4',
    title: 'Designing experiments to improve a process',
    minutes: 13,
    goals: [
      'Explain why changing one factor at a time can mislead',
      'Compute the main effects and interaction in a 2 by 2 factorial',
      'Use randomization and replication to protect an experiment',
    ],
    steps: [
      {
        say: "A chart says the process has a problem, not how to fix it. To find what really improves results, you run a planned experiment.",
        board: {
          title: 'Designing Experiments',
          lines: [
            'Factors, levels and a response',
            'One factor at a time can mislead',
            '2 × 2 factorial: effects and interaction',
            'Randomize, replicate, then confirm',
          ],
        },
      },
      { say: "Ronald Fisher built this in the 1920s at a farm research station, asking which fertilizer really raised the crop. Industry uses it constantly." },
      {
        say: "The vocabulary. A factor is a thing you control. A level is a setting of it. The response is the number you want to improve.",
        board: {
          title: 'Words of an experiment',
          lines: [
            'Factor: temperature, catalyst, speed, supplier',
            'Level: low / high; catalyst A / B',
            'Response: yield, hardness, time, defects',
            'Run: one trial at one combination of levels',
            'Effect: how much the response changes with a factor',
          ],
        },
      },
      { say: "Most people improve a process by changing one thing at a time. It feels careful. It has a hidden flaw: factors can team up." },
      {
        say: "A reactor's yield, in percent, at four combinations of temperature and catalyst. We will use this one table all lesson.",
        board: {
          title: 'Yield data (%)',
          lines: [
            '               Catalyst A      Catalyst B',
            'Low temp           60              54',
            'High temp          72              88',
            'Heat helps both, but far more with catalyst B.',
          ],
        },
      },
      {
        check: {
          ask: 'You start at low temp with A (60). You first change the catalyst to B and see 54. What might you wrongly conclude?',
          replies: ['That catalyst B is worse, so stick with A', 'That heat does nothing', 'That the reactor is broken', 'That the data are random'],
          right: 0,
          why: 'Switching catalyst alone made yield drop, but at high temperature B is the best of all, 88. One-factor-at-a-time can miss it because the answer depends on the order you try things.',
        },
      },
      {
        say: "A full factorial runs every combination: two factors at two levels is four runs. An effect is the average at high minus the average at low.",
        board: {
          title: 'Main effects',
          lines: [
            'Temp effect = avg(high) − avg(low)',
            '  = (72 + 88)/2 − (60 + 54)/2 = 80 − 57 = +23',
            'Catalyst effect = avg(B) − avg(A)',
            '  = (54 + 88)/2 − (60 + 72)/2 = 71 − 66 = +5',
          ],
        },
      },
      { say: "Temperature is a big lever: 23 points. Catalyst, averaged over temperature, looks small at 5. But that average hides the real story." },
      {
        say: "An interaction means one factor's effect depends on the other's level. Heat adds 12 with A and 34 with B. Half the difference is the interaction.",
        board: {
          title: 'Interaction',
          lines: [
            'Heat gain with A = 72 − 60 = 12',
            'Heat gain with B = 88 − 54 = 34',
            'Interaction = (34 − 12) ÷ 2 = +11',
            'Big interaction: do not judge a factor alone.',
          ],
        },
      },
      { say: "Check your arithmetic with a sanity rule: the interaction is zero when the heat gains are equal. Here 12 and 34 are far apart." },
      { pause: "Questions on effects and interaction? Try the arithmetic once yourself on the board before we run the lab." },
      {
        check: {
          ask: 'If the lines for the two catalysts on a yield-versus-temperature plot are parallel, what is the interaction?',
          replies: ['About zero', 'Large and positive', 'Large and negative', 'Cannot be told'],
          right: 0,
          why: 'Parallel lines mean the effect of temperature is the same with either catalyst. That is no interaction. Crossing or diverging lines signal one.',
        },
      },
      { say: "With more factors the runs grow fast: three factors is eight runs, four is sixteen. Fractional designs run a carefully chosen part of them." },
      {
        say: "Three habits make an experiment trustworthy: randomize the run order, replicate runs to see the noise, and confirm the winner with a fresh run.",
        board: {
          title: 'Protecting an experiment',
          lines: [
            'Randomize run order: guards against drift and fatigue',
            'Replicate: repeat runs to estimate common-cause noise',
            'Block: group runs that share a nuisance (a day, a batch)',
            'Confirm: run the predicted best before you adopt it',
            'Compare the effect to the noise, not to zero.',
          ],
        },
      },
      {
        lab: {
          title: 'Four runs at the reactor column',
          at: 2,
          intro: "Come back to the reactor column. Rahul will run all four temperature and catalyst combinations, in an order drawn at random.",
          steps: [
            {
              do: 'Draw the run order',
              see: 'Rahul draws slips from a cup: high-B, low-A, high-A, low-B. Random order spreads any drift, like a warming room, across all conditions.',
            },
            {
              do: 'Run all four',
              see: 'He records 88, 60, 72 and 54 percent yield. Earlier repeat runs at one setting scattered by about 3 points: that is the noise.',
            },
            {
              do: 'Judge the catalyst effect',
              ask: 'The catalyst effect averaged over temperature is +5, against noise of about 3. How much weight should you give it alone?',
              replies: ['Little: it is close to the noise and hides the interaction', 'A lot: positive means B always wins', 'None: effects below 10 never count'],
              right: 0,
              why: 'A 5-point average effect barely beats 3 points of noise. The interaction (+11) carries the real message: B pays off only when the temperature is high.',
            },
            {
              do: 'Pick the setting to try',
              ask: 'Which setting would you run in a confirmation test?',
              replies: ['High temperature with catalyst B', 'Low temperature with catalyst A', 'High temperature with catalyst A'],
              right: 0,
              why: 'It scored 88, the highest. Before adopting it, run it again: a confirmation run checks that the table was not a fluke.',
            },
          ],
          record: 'In your own words: why did the four-run design show something that two one-at-a-time changes could miss?',
          after: 'Four runs gave you both main effects and the interaction. That is an efficient experiment.',
        },
      },
      {
        solve: {
          title: 'The interaction',
          prompt: 'A new run set. Yields: low temp with A = 45, high with A = 61, low with B = 51, high with B = 75. Find the interaction: half the difference between the heat gain with B and the heat gain with A.',
          answer: 4,
          unit: 'percentage points',
          hints: [
            'Heat gain with A = 61 − 45 = 16. Heat gain with B = 75 − 51 = 24.',
            'The difference of the gains is 24 − 16 = 8. Take half.',
          ],
          solution: 'Heat gain with A = 61 − 45 = 16. Heat gain with B = 75 − 51 = 24. Interaction = (24 − 16) ÷ 2 = +4 percentage points.',
          after: 'Plus 4: a small interaction. Here the factors act nearly alone, so one-at-a-time changes would have misled you much less.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what an interaction is, using the temperature and catalyst example.',
          look: ['depends', 'effect', 'temperature', 'catalyst', 'together'],
          model: 'An interaction means the effect of one factor depends on the level of the other. Heating raised yield by 12 points with catalyst A but by 34 with catalyst B, so the two factors work best together.',
        },
      },
      { say: "That closes the loop of the class: measure variation, chart it, judge capability, and then run an experiment to move the process. Good work." },
    ],
    recap: [
      'Changing one factor at a time can miss interactions and depends on the order you try things.',
      'A two-factor, two-level factorial takes four runs; an effect is the average at high minus the average at low.',
      'An interaction means one factor’s effect depends on the other’s level; it is half the difference between that factor’s effects at the two levels.',
      'Randomize run order, replicate to see the noise, and confirm the winner before adopting it.',
    ],
    words: [
      { term: 'factor', means: 'a variable you deliberately control in an experiment' },
      { term: 'level', means: 'one setting of a factor, such as low or high' },
      { term: 'response', means: 'the measured outcome you want to improve' },
      { term: 'main effect', means: 'the average change in response when a factor goes from low to high' },
      { term: 'interaction', means: 'when one factor’s effect depends on the level of another' },
      { term: 'randomization', means: 'choosing run order by chance to spread out hidden drift' },
      { term: 'replication', means: 'repeating runs so you can estimate the noise' },
    ],
    homework: {
      deed: 'Run a small 2 x 2 experiment on something in your own life',
      how: 'Pick a response you can measure (minutes to fall asleep, pages read, a recipe\'s rating) and two factors with two levels each. Run all four combinations at least twice, in an order chosen by coin flips or cards. Compute each main effect and the interaction, then write one sentence on what you would do.',
      link: 'https://www.itl.nist.gov/div898/handbook/pri/pri.htm',
    },
  },
];

export const EXAM = [
  {
    ask: 'A machine makes slightly different parts every cycle, all within a narrow band. On Tuesday a bent fixture makes every part too long. Which statement is right?',
    replies: ['Both are special cause, since each makes the parts differ', 'Both are common cause, since the same machine made them', 'The band is common cause; the bent fixture is special cause', 'The band is special cause; the bent fixture is common cause'],
    right: 2,
    why: 'Steady narrow scatter is the system’s common-cause variation. A specific event like a bent fixture is a special cause, and it is the one to find and fix.',
  },
  {
    ask: 'The sample standard deviation uses n − 1 in the denominator. Why?',
    replies: ['It widens the control limits so that false alarms are rarer', 'It keeps s from growing too large when the sample is big', 'The first value is a warm-up reading and is left out of the sum', 'The sample mean lies closer to the data than the true mean, so n underestimates spread'],
    right: 3,
    why: 'Deviations from the sample’s own mean are slightly too small. Dividing by n − 1 corrects that bias in the variance estimate.',
  },
  {
    ask: 'Total variation in measurements has s = 1.0 and the gauge alone has s = 0.6. What is the process s?',
    replies: ['0.4', '0.8', '1.6', '0.64'],
    right: 1,
    why: 'Variances add. 1.0² − 0.6² = 1 − 0.36 = 0.64, and the square root is 0.8. Subtracting the standard deviations directly gives the wrong answer, 0.4.',
  },
  {
    ask: 'A rational subgroup for an X-bar chart is best described as…',
    replies: ['Parts mixed from several machines, so it is representative', 'A few consecutive parts from one source under the same conditions', 'The largest and the smallest parts made that day', 'Every part made over a full week of production'],
    right: 1,
    why: 'Consecutive parts from one source capture only short-term, common-cause variation. Differences between subgroups then show special causes.',
  },
  {
    ask: 'For n = 5, A2 = 0.577. With grand mean 100 and R-bar = 10, what is the X-bar chart UCL?',
    replies: ['100.58', '94.23', '105.77', '110.00'],
    right: 2,
    why: 'UCL = grand mean + A2 × R-bar = 100 + 0.577 × 10 = 105.77. The lower limit is 94.23.',
  },
  {
    ask: 'A line counts the number of dents on each car hood, an average of 4 a hood. Which chart, and what is its UCL?',
    replies: ['p chart, UCL 0.06', 'c chart, UCL 10', 'X-bar chart, UCL 4', 'c chart, UCL 16'],
    right: 1,
    why: 'Dents are defects counted per unit, so a c chart. UCL = 4 + 3 × sqrt(4) = 4 + 6 = 10. The LCL formula gives −2, so it is set to 0.',
  },
  {
    ask: 'A chart’s last nine points are all inside the limits but all above the center line. What should you conclude?',
    replies: ['The process mean has probably shifted; look for a cause', 'Nothing; every point is inside the limits, so all is well', 'The control limits are too tight and should be widened', 'The process has become less variable than before'],
    right: 0,
    why: 'A long run on one side of the center is very unlikely if the process is steady. Staying within the limits does not rule out a small shift.',
  },
  {
    ask: 'Spec is 20 ± 3 and the process has mean 21.5 and sigma 0.5. What is Cpk?',
    replies: ['3.0', '2.0', '1.0', '1.5'],
    right: 2,
    why: 'Upper side: (23 − 21.5) ÷ 1.5 = 1.0. Lower side: (21.5 − 17) ÷ 1.5 = 3.0. Cpk is the smaller, 1.0. (Cp would be 6 ÷ 3 = 2.0.)',
  },
  {
    ask: 'A team finds 30 defects in 1,000 units with 10 opportunities each. What is the DPMO?',
    replies: ['300', '3', '30,000', '3,000'],
    right: 3,
    why: 'Opportunities = 1,000 × 10 = 10,000. Rate = 30 ÷ 10,000 = 0.003. Times a million is 3,000 DPMO.',
  },
  {
    ask: 'In a 2 × 2 experiment, yield at low-A, high-A, low-B, high-B is 40, 50, 42, 66. The effect of heating with catalyst B is larger than with A. This is…',
    replies: ['A replication', 'Randomization', 'Blocking', 'An interaction'],
    right: 3,
    why: 'Heating adds 10 with A but 24 with B. When one factor’s effect depends on the other’s level, that is an interaction.',
  },
];

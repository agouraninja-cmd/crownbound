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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ise302-5',
    title: 'Checking the gauge before you trust the data',
    minutes: 12,
    goals: [
      'Combine repeatability and reproducibility into one gauge number',
      'Judge a gauge by its share of the total variation and of the tolerance',
      'Spot a gauge problem, tell which kind it is, and say how to fix it',
    ],
    steps: [
      {
        say: "Unit one taught you the tools. This unit makes you quick and careful with them. We start where every study starts: can you trust the numbers?",
        board: {
          title: 'Gauge Studies in Practice',
          lines: [
            'A gauge study measures the measuring',
            'Repeatability and reproducibility',
            'Gauge R&R as a share of the variation',
            'The usual mistakes in running one',
          ],
        },
      },
      { say: "A chart built on bad measurements does not show your process. It shows your ruler. Nobody learns this by being told, so we will practice it." },
      {
        say: "A gauge study, often called gauge R and R, has several people measure the same parts several times. Then you split the scatter by its source.",
        board: {
          title: 'Gauge R&R',
          lines: [
            'Repeatability (EV): one person, one gauge, one part, again',
            'Reproducibility (AV): differences between people',
            'GRR = sqrt( EV² + AV² )   (variances add)',
            '%GRR = GRR ÷ total study s × 100',
            'Typical study: 10 parts, 3 people, 2 or 3 trials',
          ],
        },
      },
      { say: "Remember from lesson one: variances add, standard deviations do not. That one fact runs the whole calculation." },
      {
        say: "Worked example. A caliper study on pins. Repeatability 0.04 mm, reproducibility 0.03 mm, and the whole study's standard deviation is 0.25 mm.",
        board: {
          title: 'Worked example',
          lines: [
            'EV = 0.04 mm,  AV = 0.03 mm',
            'GRR = sqrt(0.0016 + 0.0009) = sqrt(0.0025) = 0.05 mm',
            'Total study s = 0.25 mm',
            '%GRR = 0.05 ÷ 0.25 = 20%',
            'Part-to-part s = sqrt(0.0625 − 0.0025) = 0.245 mm',
          ],
        },
      },
      { say: "Twenty percent of the spread you see is the gauge. Part-to-part variation is the signal you want, and the gauge is noise on top of it." },
      { say: "Bias is a fourth thing to watch. A gauge can be perfectly consistent and still read high, and only a certified reference piece will show it." },
      {
        check: {
          ask: 'Inspector A reads one part 4.51, 4.50, 4.52, 4.51, 4.50. Inspector B reads it 4.58, 4.57, 4.59, 4.58, 4.57. The gauge problem is mainly…',
          replies: ['Reproducibility: the two people disagree with each other', 'Repeatability: each one is inconsistent', 'Resolution: the gauge reads too coarsely', 'There is no problem; both are tight'],
          right: 0,
          why: 'Each person is consistent with themselves, so repeatability is fine. The 0.07 mm gap between their averages is a person-to-person difference. That is reproducibility.',
        },
      },
      {
        say: "How big a share is too big? The widely used guideline comes from the AIAG measurement systems manual. Copy it down.",
        board: {
          title: 'Reading %GRR',
          lines: [
            'Under 10%: the gauge is fine',
            '10% to 30%: marginal; weigh cost and risk',
            'Over 30%: fix the gauge before you chart',
            'Also %P/T = 6 × GRR ÷ tolerance width',
            'Software also reports ndc; 5 or more is the usual minimum',
          ],
        },
      },
      { say: "Which share matters depends on the job. To control a process, use the share of total variation. To sort parts, use the share of tolerance." },
      { say: "Example: GRR 0.05 mm and a tolerance of plus or minus 1.0 mm. Six times 0.05 is 0.30, over a tolerance width of 2.0, gives 15 percent. Marginal." },
      {
        check: {
          ask: 'A gauge study shows %GRR = 25% of total variation. By the common guideline, what is it?',
          replies: ['Marginal: weigh the cost and the use', 'Fine: it is under 30%', 'Unacceptable: replace it today', 'Excellent'],
          right: 0,
          why: 'Between 10% and 30% is marginal. It may be fine for a cheap part and a loose tolerance, and a bad idea for a critical feature. The guideline asks you to think.',
        },
      },
      {
        say: "Resolution is the third trap. A gauge reading to 0.1 on a process only 0.3 wide gives three or four distinct values. Charts go flat.",
        board: {
          title: 'How studies go wrong',
          lines: [
            'Parts all alike: pick parts across the whole process range',
            'Operators know which part is which: blind and randomize',
            'Gauge too coarse: aim for ten steps across the spread',
            'Trials back to back: someone remembers the last number',
            'Study done once: repeat after a repair or a new person',
          ],
        },
      },
      { pause: "Any questions about running a gauge study? Ask now, because the lab uses a real tool: Esther's micrometer." },
      {
        check: {
          ask: 'A process spreads from 5.1 to 5.3 mm. Your gauge reads only to 0.1 mm, so every reading is 5.1, 5.2 or 5.3. What is the fix?',
          replies: ['A finer gauge, reading to about 0.01 mm', 'Average more readings and carry on', 'Chart it anyway; the limits will adjust', 'Round the readings to the nearest whole number'],
          right: 0,
          why: 'With so few distinct values the chart cannot see small changes. Averaging does not rescue a coarse gauge. You need steps about a tenth of the spread, here 0.01 mm.',
        },
      },
      {
        lab: {
          title: 'Two people, one bar',
          at: 0,
          intro: "Come to the demonstration table. Esther and Rahul will each measure the same steel bar with one micrometer. Watch who differs from whom.",
          steps: [
            {
              do: 'Watch Esther measure four times',
              see: 'Esther reads 3.02, 3.01, 3.03 and 3.02 mm. The mean is 3.02, and the scatter is about 0.008 mm. Very consistent.',
            },
            {
              do: 'Watch Rahul measure four times',
              see: 'Rahul reads 3.06, 3.05, 3.07 and 3.06 mm. Also tight, with a mean of 3.06. But the two means differ by 0.04 mm.',
            },
            {
              do: 'Diagnose the problem',
              ask: 'Each is consistent alone, yet they differ by 0.04 mm. Which kind of gauge variation is that?',
              replies: ['Reproducibility, person to person', 'Repeatability, within one person', 'Resolution'],
              right: 0,
              why: 'Differences between operators on the same part are reproducibility. Repeatability would show up as scatter in each person\'s own readings.',
            },
            {
              do: 'Look at how each turns the micrometer',
              see: 'Esther turns the ratchet until it clicks. Rahul turns the thimble by hand until it feels snug. They squeeze the bar with different force.',
            },
            {
              do: 'Pick the fix',
              ask: 'What is the best fix?',
              replies: ['Write one method, use the ratchet every time, retrain, then re-run the study', 'Tell Rahul to be more careful', 'Average the two people\'s readings from now on'],
              right: 0,
              why: 'A written method removes the cause. Asking for care changes nothing. Averaging hides the difference and keeps the cause in place.',
            },
          ],
          record: 'In your own words: a measurement at work or home where two people might get different numbers, and why.',
          after: 'Good. Most gauge problems are about a method nobody wrote down.',
        },
      },
      {
        solve: {
          title: 'Combining gauge variation',
          prompt: 'A gauge study finds repeatability (EV) of 0.06 mm and reproducibility (AV) of 0.08 mm. What is the combined gauge R&R (GRR) in mm?',
          answer: 0.1,
          tolerance: 0.001,
          unit: 'mm',
          hints: [
            'Add the squares, not the numbers: 0.06² = 0.0036 and 0.08² = 0.0064.',
            'The sum is 0.0100. Take the square root.',
          ],
          solution: 'GRR = sqrt(0.06² + 0.08²) = sqrt(0.0036 + 0.0064) = sqrt(0.01) = 0.10 mm. (A 3-4-5 triangle in disguise: 0.6, 0.8, 1.0.)',
        },
      },
      {
        solve: {
          title: 'Gauge share of total variation',
          prompt: 'The gauge above has GRR = 0.10 mm. The whole study has a standard deviation of 0.40 mm. What percent of the total variation is gauge R&R?',
          answer: 25,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            '%GRR = GRR ÷ total study s × 100.',
            '0.10 ÷ 0.40 = 0.25.',
          ],
          solution: '%GRR = 0.10 ÷ 0.40 × 100 = 25%. That is marginal by the 10% and 30% guideline.',
          after: 'Marginal. Whether you can live with it depends on what the part does.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you would ask before trusting any measurement at a job: about people, about the gauge, about the parts chosen.',
          example: 'Do different people get the same number? Can the gauge read fine enough steps? Did the study use parts across the whole range, in random order?',
        },
      },
      { say: "Make this a habit. Before you chart anything, ask how the number was made. The best chart in the world cannot fix a bad ruler." },
    ],
    recap: [
      'Gauge R&R combines repeatability and reproducibility as GRR = sqrt(EV² + AV²), because variances add.',
      '%GRR is GRR over the total study variation; under 10% is fine, 10% to 30% marginal, over 30% needs a fix first.',
      'Repeatability is one person disagreeing with themselves; reproducibility is people disagreeing with each other.',
      'Good studies use parts across the whole range, blind, in random order, with a gauge fine enough to see the spread.',
    ],
    words: [
      { term: 'gauge R&R', means: 'a study splitting measurement scatter into repeatability and reproducibility' },
      { term: 'GRR', means: 'the combined gauge variation, sqrt(EV² + AV²)' },
      { term: '%GRR', means: 'GRR as a percent of the total variation in the study' },
      { term: '%P/T', means: 'precision-to-tolerance: 6 × GRR as a percent of the tolerance width' },
      { term: 'bias', means: 'a steady error: the gauge reads high or low compared with the true value' },
      { term: 'resolution', means: 'the smallest step the gauge can show' },
    ],
    homework: {
      deed: 'Run a mini gauge study on a kitchen scale or a ruler',
      how: '1. Choose a scale or ruler you own and three small items of different sizes. 2. Measure each item five times, in a shuffled order, writing every reading down. 3. Ask a family member or friend to do the same. 4. For each person, compute the standard deviation of the five readings on one item (repeatability), and compare the two people\'s averages (reproducibility). 5. Write two sentences: is the gauge good enough for the differences between your items?',
      link: 'https://www.itl.nist.gov/div898/handbook/mpc/mpc.htm',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ise302-6',
    title: 'Building charts from raw data: X-bar, R and individuals',
    minutes: 13,
    goals: [
      'Set up trial limits from raw data and clear a special cause properly',
      'Compute individuals-chart limits from the moving range',
      'Avoid the common mistakes: spec limits as control limits, and moving limits',
    ],
    steps: [
      {
        say: "Last unit you used the formulas on tidy numbers. Real data arrives messy, with a point that does not fit. Today you build a chart from scratch.",
        board: {
          title: 'Charts from Raw Data',
          lines: [
            'Trial limits from 20 to 25 subgroups',
            'Finding and clearing a special cause',
            'Individuals chart: one reading at a time',
            'Mistakes that make charts useless',
          ],
        },
      },
      { say: "The first set of limits is called trial limits, because they come from the same data they judge. Their job is to show you what to clean up." },
      {
        say: "Worked case. Seven subgroups of four. One subgroup mean, 53.6, looks high. Compute the first-pass limits with the recipe from lesson two.",
        board: {
          title: 'First pass, n = 4',
          lines: [
            'Means: 50.2 49.8 50.4 53.6 49.6 50.1 49.5',
            'Grand mean = 353.2 ÷ 7 = 50.46,  R-bar = 3.14',
            'UCL = 50.46 + 0.729 × 3.14 = 52.75',
            'LCL = 50.46 − 0.729 × 3.14 = 48.17',
            'The fourth mean, 53.6, is above 52.75: look into it.',
          ],
        },
      },
      {
        check: {
          ask: 'A subgroup mean is above the trial UCL and you find nothing unusual about it after a careful look. What do you do?',
          replies: ['Keep it in the calculation: no cause means no reason to drop it', 'Delete it, since it is outside the limits', 'Move the limits up so it fits inside', 'Throw out the whole day'],
          right: 0,
          why: 'A point is removed only when you find and fix a real cause. A point that is merely inconvenient stays in. Otherwise you shrink the limits until the chart looks calm and means nothing.',
        },
      },
      {
        say: "Suppose the operator tells you that subgroup was run on a bad lot of material, now gone. You have an assignable cause. Remove it and recompute.",
        board: {
          title: 'Second pass, six subgroups',
          lines: [
            'Drop subgroup 4. Means left: 50.2 49.8 50.4 49.6 50.1 49.5',
            'Grand mean = 299.6 ÷ 6 = 49.93',
            'Ranges left give R-bar = 3.0',
            'UCL = 49.93 + 0.729 × 3.0 = 52.12',
            'LCL = 49.93 − 2.187 = 47.74',
          ],
        },
      },
      { say: "Then you freeze those limits and plot new subgroups against them. Do not recompute every week, or the limits chase the drift and never catch it." },
      { say: "Frozen limits also let you apply the pattern rules from lesson two: eight on one side of the center, or six rising in a row, flag a shift early." },
      { say: "Twenty to twenty-five subgroups is the usual base. Ten subgroups give shaky limits, and the first points you plot are the ones to be careful with." },
      { pause: "Any questions about trial limits? Next we handle the case where you cannot take subgroups at all." },
      {
        say: "Often you get one reading per batch, per day, per patient. There is no subgroup. Then you use an individuals chart and a moving range.",
        board: {
          title: 'Individuals chart (I-MR)',
          lines: [
            'Moving range MR = |this reading − the one before|',
            'MR-bar = average of the moving ranges',
            'Center = mean of the readings',
            'Limits = mean ± 2.66 × MR-bar',
            '2.66 is 3 ÷ 1.128, from the statistics of ranges',
          ],
        },
      },
      {
        check: {
          ask: 'Readings in order: 10, 14, 11, 13. What is the average moving range, MR-bar?',
          replies: ['3', '4', '2', '12'],
          right: 0,
          why: 'The moving ranges are |14 − 10| = 4, |11 − 14| = 3 and |13 − 11| = 2. They add to 9, and 9 ÷ 3 = 3. Four readings give three moving ranges.',
        },
      },
      { say: "Why a moving range and not the ordinary standard deviation? A long drift inflates the standard deviation, but steps between neighbors stay small." },
      { say: "In a spreadsheet this is a few formulas: AVERAGE for the center, ABS of the difference for each moving range, then a line chart with three flat lines." },
      {
        say: "The mistakes people make with charts are always the same ones. Know them and you will catch your own.",
        board: {
          title: 'Chart mistakes',
          lines: [
            'Spec limits drawn as control limits (they are different)',
            'Limits recomputed every period: they chase the drift',
            'Points deleted just because they are out',
            'Limits from only a few points',
            'Subgroups that mix machines or shifts',
          ],
        },
      },
      {
        lab: {
          title: 'Trial limits on twenty-five batches',
          at: 1,
          intro: "Come to the furnace. Esther has twenty-five batch averages of hardness and has just drawn trial limits from them. Let's clean her chart up properly.",
          steps: [
            {
              do: 'Plot all twenty-five points',
              see: 'Three points sit above the upper limit, at batches 6, 11 and 19. The rest wander about the center line.',
            },
            {
              do: 'Choose the first move',
              ask: 'Three points are out. What is the right first step?',
              replies: ['Look for a cause behind each one in the furnace log', 'Delete all three and move on', 'Widen the limits until all three are inside'],
              right: 0,
              why: 'Every point outside the limits earns a look. Only then do you decide what to keep. Deleting or widening first throws away the information the chart gave you.',
            },
            {
              do: 'Read the furnace log',
              see: 'Batches 6 and 11 ran on a thermocouple later found loose, now replaced. Batch 19 has no entry at all: no cause can be found.',
            },
            {
              do: 'Decide what to remove',
              ask: 'Which points come out of the limit calculation?',
              replies: ['Batches 6 and 11 only, since they have a fixed cause', 'All three', 'None of them'],
              right: 0,
              why: 'Remove what you can explain and have fixed. Batch 19 stays in: with no cause found, it may be part of the ordinary scatter.',
            },
            {
              do: 'Freeze the new limits',
              see: 'Esther recomputes from the 23 points left, writes the date on the chart, and plots every new batch against these limits.',
            },
          ],
          record: 'In your own words: when is it right to remove a point from the limit calculation, and when is it not?',
          after: 'That is trial limits done honestly. Clean what you can explain, keep the rest, then freeze.',
        },
      },
      {
        solve: {
          title: 'Upper limit after clearing a point',
          prompt: 'After removing the explained subgroup, an X-bar chart with n = 4 has grand mean 50.0 and average range R-bar = 3.0 (A2 = 0.729). Find the new upper control limit.',
          answer: 52.19,
          tolerance: 0.02,
          hints: [
            'UCL = grand mean + A2 × R-bar.',
            '0.729 × 3.0 = 2.187. Add it to 50.0.',
          ],
          solution: 'UCL = 50.0 + 0.729 × 3.0 = 50.0 + 2.187 = 52.19. The LCL is 47.81.',
        },
      },
      {
        solve: {
          title: 'Limits for single readings',
          prompt: 'Daily readings have mean 40.0 and an average moving range MR-bar of 2.5. Find the upper control limit of the individuals chart.',
          answer: 46.65,
          tolerance: 0.02,
          hints: [
            'UCL = mean + 2.66 × MR-bar.',
            '2.66 × 2.5 = 6.65.',
          ],
          solution: 'UCL = 40.0 + 2.66 × 2.5 = 40.0 + 6.65 = 46.65. The LCL is 40.0 − 6.65 = 33.35.',
          after: 'On steady data this is close to mean plus three s. When the process drifts, these limits stay narrower and still catch it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why limits must be frozen after you set them, instead of being recomputed each week.',
          look: ['drift', 'chase', 'signal', 'frozen', 'baseline'],
          model: 'If you recompute limits every week, they move with the process, so a slow drift keeps pulling the limits along and never shows up as a signal. Frozen limits from a stable baseline let a shift stand out against them.',
        },
      },
      { say: "Good. With a chart that is built honestly and frozen, you can trust what it says. Next we turn to counts." },
    ],
    recap: [
      'Trial limits come from 20 to 25 subgroups; investigate every point outside, and remove only points with a cause you found and fixed.',
      'After cleaning, freeze the limits and plot new data against them; moving limits chase the drift.',
      'For single readings, use an individuals chart: mean ± 2.66 × MR-bar, with MR the gap between neighboring readings.',
      'Never draw spec limits as control limits, and never delete points just because they are inconvenient.',
    ],
    words: [
      { term: 'trial limits', means: 'first control limits, computed from the same data they will judge' },
      { term: 'assignable cause', means: 'a specific, found reason for a point or pattern; a special cause' },
      { term: 'individuals chart', means: 'a chart of single readings in time order' },
      { term: 'moving range', means: 'the absolute difference between two neighboring readings' },
      { term: 'frozen limits', means: 'limits kept fixed from a stable baseline so changes show up against them' },
    ],
    homework: {
      deed: 'Build an individuals chart from 20 readings of your own process',
      how: '1. Use your 15 or 20 readings from the first unit, or collect 20 new ones in time order. 2. In a spreadsheet, put readings in column A and moving ranges (the absolute difference from the row above) in column B. 3. Compute the mean of A and MR-bar of B. 4. Compute limits as mean ± 2.66 × MR-bar and chart the readings with the three lines. 5. Mark any point outside, or any run of eight on one side, and write what you would check first.',
      link: 'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ise302-7',
    title: 'Attribute charts in practice: p charts and counts',
    minutes: 12,
    goals: [
      'Compute p-chart limits and see how the sample size changes them',
      'Compute the overall fraction defective correctly from uneven samples',
      'Choose between p, c and u charts for a real counting problem',
    ],
    steps: [
      {
        say: "Many real problems are counts: late deliveries, bad welds, wrong forms. Today you practice charts for counts, with samples of different sizes.",
        board: {
          title: 'Attribute Charts in Practice',
          lines: [
            'p chart: fraction of units that fail',
            'Limits that change with the sample size',
            'u chart: defects per unit, uneven units',
            'Choosing the right chart',
          ],
        },
      },
      {
        say: "The p chart plots the fraction of units that fail, in each sample. Its limits come from the binomial, and they depend on the sample size n.",
        board: {
          title: 'p chart',
          lines: [
            'p-bar = total defective ÷ total inspected',
            'sigma = sqrt( p-bar × (1 − p-bar) ÷ n )',
            'Limits = p-bar ± 3 × sigma',
            'If the lower limit is negative, use 0',
            'Check n × p-bar ≥ 5, or the chart is mostly zeros',
          ],
        },
      },
      { say: "The most common slip is the first line. The overall fraction is total defective over total inspected, not the average of the daily percentages." },
      { say: "Notice what the chart can see. With a very small sample the lower limit sinks below zero, so a low point can never be flagged." },
      {
        say: "Worked example. Over a month p-bar is 0.04 and each sample is 100 units. Compute sigma, then both limits.",
        board: {
          title: 'Worked example',
          lines: [
            'sigma = sqrt(0.04 × 0.96 ÷ 100) = sqrt(0.000384) = 0.0196',
            '3 sigma = 0.0588',
            'UCL = 0.04 + 0.0588 = 0.0988  (9.88%)',
            'LCL = 0.04 − 0.0588 < 0, so LCL = 0',
          ],
        },
      },
      {
        check: {
          ask: 'Three days: 6 defective of 100, 14 of 400, 10 of 200. What is the correct overall fraction defective, p-bar?',
          replies: ['30 ÷ 700 = 4.29%', '(6% + 3.5% + 5%) ÷ 3 = 4.83%', '30 ÷ 3 = 10%', '30 ÷ 400 = 7.5%'],
          right: 0,
          why: 'Add the defectives (30) and the units inspected (700). Averaging the daily percentages gives the 400-unit day the same weight as the 100-unit day, and that is wrong.',
        },
      },
      {
        say: "When the sample size changes from day to day, so do the limits. Small samples are noisy, so their limits are wide. Large samples give tight limits.",
        board: {
          title: 'Limits move with n',
          lines: [
            'p-bar = 5%',
            'n = 200:  UCL = 5% + 4.6% = 9.6%',
            'n = 50:   UCL = 5% + 9.2% = 14.2%',
            'Quadruple n, and the limit width halves',
            'Plot the limits as a stepped line, not a straight one',
          ],
        },
      },
      { say: "So the same twelve percent failing is a signal on a 200-bar day and perfectly ordinary on a 50-bar day. The chart knows, and your eyeball does not." },
      { say: "If every sample is the same size, you can plot the count itself on an np chart. Same information, and a plain count is easier to read on a shop floor." },
      {
        check: {
          ask: 'A p chart has p-bar = 5%. For a day with a bigger sample, how do the limits change?',
          replies: ['They get tighter: less noise in a bigger sample', 'They get wider', 'They stay the same', 'They are not defined'],
          right: 0,
          why: 'Sigma has n under a square root, so a bigger sample shrinks it. Quadrupling the sample cuts the width of the limits in half.',
        },
      },
      { pause: "Any questions about changing limits? Next, the cousin that counts defects when the unit size varies." },
      {
        say: "When a unit can have several flaws and the units differ in size, use a u chart: defects per unit. A c chart is the special case of equal units.",
        board: {
          title: 'u chart',
          lines: [
            'u = defects ÷ units in the sample',
            'u-bar = total defects ÷ total units inspected',
            'Limits = u-bar ± 3 × sqrt( u-bar ÷ n )',
            'Example: 120 defects in 60 units, so u-bar = 2',
            'n = 8 units:  2 ± 3 × sqrt(2 ÷ 8) = 2 ± 1.5 = 0.5 to 3.5',
          ],
        },
      },
      {
        check: {
          ask: 'A billing office checks batches of different numbers of invoices. Each invoice can hold several errors. Which chart?',
          replies: ['u chart', 'p chart', 'X-bar and R chart', 'Individuals chart'],
          right: 0,
          why: 'Errors are defects counted per unit, and the number of invoices changes, so the u chart fits. A p chart would count invoices judged as bad or good.',
        },
      },
      { say: "One more case: very rare events, like a patient fall every few weeks. A chart of counts is flat zero, so plot the days between events instead." },
      { say: "Whatever you count, write down what counts as a defect first. If two inspectors judge a scratch differently, you chart their opinions, not the parts." },
      {
        lab: {
          title: 'Esther\'s rejected bars, day by day',
          at: 0,
          intro: "Come to the demonstration table. Esther tests bars for hardness and posts the fraction rejected each day. Over the month, p-bar is 5%.",
          steps: [
            {
              do: 'Read a 100-bar day',
              see: 'On a day with 100 bars, 11 are rejected, 11%. The upper limit for n = 100 is 5% + 6.5% = 11.5%. The point sits just inside.',
            },
            {
              do: 'Read a 30-bar day',
              see: 'A short day tests only 30 bars, and 4 are rejected, about 13%. The limit for n = 30 is much wider, about 17%.',
            },
            {
              do: 'Judge the short day',
              ask: 'The 30-bar day shows 13%, higher than the 100-bar day. Is it more suspicious?',
              replies: ['No: with n = 30 the limit is wider, and 13% is inside it', 'Yes: it is the highest percentage of the month', 'Yes: any day above 10% is a signal'],
              right: 0,
              why: 'Small samples are noisy. The limit for 30 bars is near 17%, so 13% is ordinary. Judge each point against its own limit, not against the other points.',
            },
            {
              do: 'Read a bad day',
              see: 'One day tests 30 bars and 7 are rejected, 23%. That is above the 17% limit, so it is a signal even with such a small sample.',
            },
          ],
          record: 'In your own words: why do the control limits of a p chart move when the sample size changes?',
          after: 'Right. The chart is fair to small samples and strict with big ones.',
        },
      },
      {
        solve: {
          title: 'Upper limit of a p chart',
          prompt: 'A line has p-bar = 0.05 and checks 200 units a day. Find the upper control limit of its p chart, as a percent. Give two decimals.',
          answer: 9.62,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'sigma = sqrt(0.05 × 0.95 ÷ 200) = sqrt(0.0002375) = 0.01541.',
            'Three sigma is 0.0462. Add it to 0.05.',
          ],
          solution: 'sigma = sqrt(0.05 × 0.95 ÷ 200) = 0.01541. UCL = 0.05 + 3 × 0.01541 = 0.0962, or 9.62%.',
        },
      },
      {
        solve: {
          title: 'The overall fraction defective',
          prompt: 'In three days a shop finds 6 defective of 100 units, 14 of 400 and 10 of 200. What is the overall p-bar, as a percent? Give two decimals.',
          answer: 4.29,
          tolerance: 0.02,
          unit: 'percent',
          hints: [
            'Add the defectives: 6 + 14 + 10 = 30. Add the units: 100 + 400 + 200 = 700.',
            '30 ÷ 700 = 0.0429.',
          ],
          solution: 'p-bar = total defective ÷ total inspected = 30 ÷ 700 = 0.0429, or 4.29%. Averaging the three percentages would give 4.83%, which is wrong.',
        },
      },
      {
        note: {
          prompt: 'Describe a process of your own that produces counts, and say which chart (p, u or c) would suit it and why.',
          example: 'Typos per email I send: each email can hold several, and emails differ in length, so a u chart per hundred words.',
        },
      },
      { say: "You now can chart anything you can count, whatever the sample size. Counting needs care, so next time we put these tools to work on a job." },
    ],
    recap: [
      'p-bar is total defective over total inspected; p chart limits are p-bar ± 3 × sqrt(p-bar × (1 − p-bar) ÷ n).',
      'Limits move with n: a bigger sample gives tighter limits, and quadrupling n halves their width.',
      'Use a u chart for defects per unit when unit sizes differ, with limits u-bar ± 3 × sqrt(u-bar ÷ n); a c chart is the equal-unit case.',
      'For very rare events, plot the time between events rather than counts that are mostly zero.',
    ],
    words: [
      { term: 'p chart', means: 'a chart of the fraction of units in a sample that fail' },
      { term: 'u chart', means: 'a chart of defects per unit when the number of units varies' },
      { term: 'binomial', means: 'the pattern of counts of pass or fail results in a fixed-size sample' },
      { term: 'p-bar', means: 'the overall fraction defective: total defective over total inspected' },
      { term: 'operational definition', means: 'a precise written rule saying what counts as a defect' },
    ],
    homework: {
      deed: 'Make a p chart from ten sets of twenty tries at something',
      how: '1. Pick a pass-or-fail action you can repeat quickly and miss about one time in three: free throws, paper balls into a bin from across the room, a short typing line with no typos. (If you almost never fail, the chart is all zeros.) 2. Write down what counts as a pass. 3. Do ten sets of twenty tries, recording the failures in each set. 4. Compute p-bar (total failures ÷ 200), then the UCL and LCL with n = 20. 5. Plot the ten fractions with the limits and note any point outside.',
      link: 'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc33.htm',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ise302-8',
    title: 'Capability studies and replicated experiments',
    minutes: 13,
    goals: [
      'Estimate sigma from the average range and compute Cpk, including one-sided specs',
      'Estimate experimental noise from replicate runs',
      'Judge an effect against its noise before believing it',
    ],
    steps: [
      {
        say: "Two last skills for the practice unit. How to compute capability from real data, and how to tell a real effect from luck in an experiment.",
        board: {
          title: 'Capability and Effects, Practiced',
          lines: [
            'Sigma from the average range',
            'One-sided specs',
            'Replicates reveal the noise',
            'Effect against noise',
          ],
        },
      },
      { say: "In lesson three you were handed sigma. In real work you must find it, and the careful way uses the within-subgroup variation, from a stable chart." },
      {
        say: "From a control chart, the standard estimate of the short-term sigma is the average range divided by a constant called d2. Copy it.",
        board: {
          title: 'Sigma from the range chart',
          lines: [
            'sigma = R-bar ÷ d2',
            'Constants:  n = 2: 1.128   n = 4: 2.059   n = 5: 2.326',
            'Cpk = min( (USL − mean), (mean − LSL) ) ÷ (3 × sigma)',
            'Worked: R-bar = 1.163, n = 5, so sigma = 0.50',
            'USL 22, LSL 18, mean 20.4:  Cpk = 1.6 ÷ 1.5 = 1.07',
          ],
        },
      },
      { say: "Short-term sigma shows what the process could do. The ordinary standard deviation of all the data includes drift. Many customers call that Ppk." },
      { say: "A Cpk is only an estimate, so ask how many parts it came from. Thirty parts give a rough number, and a hundred or more give one you can lean on." },
      {
        say: "Some specs have only one side: delivery within two hours, impurity below a limit. Then only one half of the Cpk formula exists.",
        board: {
          title: 'One-sided specs',
          lines: [
            'Only an upper limit:  Cpk = (USL − mean) ÷ 3 sigma',
            'Only a lower limit:   Cpk = (mean − LSL) ÷ 3 sigma',
            'Example: USL 35, mean 30, sigma 2',
            'Cpk = 5 ÷ 6 = 0.83: not capable of 1.33',
          ],
        },
      },
      {
        check: {
          ask: 'A delivery must arrive within 35 minutes. Deliveries average 30 minutes with sigma 2. What is Cpk?',
          replies: ['0.83', '1.67', '2.5', '5.0'],
          right: 0,
          why: 'Only the upper limit applies. (35 − 30) ÷ (3 × 2) = 5 ÷ 6 = 0.83. That is short of the 1.33 most customers want.',
        },
      },
      { pause: "Any questions about capability? Next the experimental side, where the question is always: is this effect real?" },
      {
        say: "In lesson four you ran each combination once. A replicate repeats the same combination. The two runs should match, so the gap between them is noise.",
        board: {
          title: 'Noise from replicates',
          lines: [
            'Each combination run twice: pairs with a difference d',
            'Each pair gives a variance estimate d² ÷ 2',
            'Pooled s² = average of the d² ÷ 2 values',
            'Example: pair differences 4, 4, 4, 4',
            's² = (8 + 8 + 8 + 8) ÷ 4 = 8,  so s = 2.83',
          ],
        },
      },
      {
        say: "An effect is an average over runs, so it is steadier than one run. With r replicates in a 2 by 2, its standard error is s × sqrt(1 ÷ r).",
        board: {
          title: 'Is the effect real?',
          lines: [
            'Standard error of an effect = s × sqrt(1 ÷ r)',
            'r = 2 replicates:  SE = 0.71 × s',
            'Ratio = effect ÷ SE',
            'Ratio over about 2.8 (4 degrees of freedom): believe it',
            'Ratio near 1 or 2: could be luck; run more',
          ],
        },
      },
      { say: "Back to our reactor: s = 2.83 and two replicates give SE = 2.0. Temperature gave 23, a ratio above eleven. Catalyst gave 5, a ratio of 2.5." },
      { say: "Randomize the order of the replicates too. Two runs made back to back share hidden conditions, which makes the noise look smaller than it is." },
      { say: "So temperature is real beyond doubt. The catalyst alone is not clearly real. The interaction of 11 is more than five times its error, so it stands." },
      {
        check: {
          ask: 'An effect of +6 has a standard error of 4. How should you treat it?',
          replies: ['Not clearly real yet: the ratio is only 1.5, so run more replicates', 'Real: any positive effect counts', 'Real: 6 is bigger than 4', 'Proven wrong'],
          right: 0,
          why: 'A ratio of 1.5 is well within what luck produces. More replicates shrink the error, and then the picture clears. Do not announce an improvement on this evidence.',
        },
      },
      {
        lab: {
          title: 'Esther\'s replicated hardness test',
          at: 1,
          intro: "Come to the furnace. Esther quenched bars at two bath temperatures and two bar sizes, two bars for each combination. Let's read the noise first.",
          steps: [
            {
              do: 'Read the replicate pairs',
              see: 'The four pairs of hardness readings differ by 3, 1, 2 and 2 points. Pooled, that gives s = 1.5.',
            },
            {
              do: 'Work out the standard error',
              ask: 'With two replicates, what is the standard error of an effect, SE = s × 0.71?',
              replies: ['About 1.1', 'About 1.5', 'About 3.0'],
              right: 0,
              why: '1.5 × 0.707 = 1.06. An average over several runs is steadier than a single run, so the SE is smaller than s.',
            },
            {
              do: 'Read the effect of the bath temperature',
              see: 'Warm bath versus cold gives an effect of +4.0 points. The ratio is 4.0 ÷ 1.06, about 3.8.',
            },
            {
              do: 'Judge it',
              ask: 'The ratio is 3.8, above the cutoff of about 2.8. What do you conclude?',
              replies: ['The effect is very likely real', 'It is probably luck', 'Nothing: effects need ten replicates'],
              right: 0,
              why: 'A ratio well above 2.8 is unlikely from noise alone. The effect is very likely real. Confirm it with a fresh run before changing the procedure.',
            },
          ],
          record: 'In your own words: why do replicates matter more than a single clean-looking run?',
          after: 'Replicates give you the yardstick. Without them an effect has nothing to be measured against.',
        },
      },
      {
        solve: {
          title: 'Cpk from the average range',
          prompt: 'A stable process with subgroups of n = 5 has R-bar = 2.0 (d2 = 2.326), mean 100.5, LSL 97 and USL 103. Compute Cpk. Give two decimals.',
          answer: 0.97,
          tolerance: 0.01,
          hints: [
            'sigma = R-bar ÷ d2 = 2.0 ÷ 2.326 = 0.860.',
            'Upper side: (103 − 100.5) ÷ (3 × 0.860) = 2.5 ÷ 2.58. Lower side is larger.',
          ],
          solution: 'sigma = 2.0 ÷ 2.326 = 0.860. Upper: 2.5 ÷ 2.58 = 0.97. Lower: 3.5 ÷ 2.58 = 1.36. Cpk is the smaller, 0.97.',
        },
      },
      {
        solve: {
          title: 'Noise from replicate pairs',
          prompt: 'Four pairs of replicate runs differ by 3, 1, 2 and 2 units. Pooled s² is the average of d² ÷ 2 over the pairs. What is s?',
          answer: 1.5,
          tolerance: 0.01,
          hints: [
            'd² values: 9, 1, 4, 4. Each divided by 2: 4.5, 0.5, 2, 2.',
            'Their average is 9 ÷ 4 = 2.25. Take the square root.',
          ],
          solution: 'd² ÷ 2 = 4.5, 0.5, 2, 2. Their average is 2.25, and s = sqrt(2.25) = 1.5.',
          after: 'That 1.5 is your noise yardstick for the whole experiment.',
        },
      },
      {
        note: {
          prompt: 'Describe an effect you have seen in your own life that might have been luck. What would you need to find out?',
          example: 'I felt sharper the one day I skipped breakfast. One day is a single run. I would repeat it on random days and compare with the usual scatter.',
        },
      },
      { say: "That ends the practice unit. You can check a gauge, build charts, count defects, measure capability and weigh an effect against noise. Now, to work." },
    ],
    recap: [
      'Short-term sigma is R-bar ÷ d2; Cpk uses the nearer spec limit over three sigma, and a one-sided spec uses its only side.',
      'Replicate runs of the same combination show the noise; the pooled s² is the average of d² ÷ 2 over the pairs.',
      'An effect in a 2 by 2 with r replicates has standard error s × sqrt(1 ÷ r); believe it when the ratio is about 2.8 or more.',
      'An effect near its own error is not proven. Run more replicates before announcing an improvement.',
    ],
    words: [
      { term: 'd2', means: 'a constant that turns the average range of subgroups into an estimate of sigma' },
      { term: 'Ppk', means: 'like Cpk, but using the overall standard deviation, drift included' },
      { term: 'one-sided specification', means: 'a spec with only an upper or only a lower limit' },
      { term: 'standard error', means: 'the typical size of the noise in an average or an effect' },
      { term: 'replicate', means: 'a repeat of the same combination of settings' },
    ],
    homework: {
      deed: 'Compute a one-sided Cpk and an effect-to-noise ratio of your own',
      how: '1. Take your 20 readings from the individuals chart. Set a spec limit that matters to you, such as a time that must stay under a number. 2. Compute the mean and standard deviation and then Cpk = (limit − mean) ÷ (3 × s), or the other side for a lower limit. 3. If you ran the 2 by 2 experiment before, repeat each of its four combinations once more. 4. Compute s from the replicate pairs, the standard error s × 0.71, and the ratio for each main effect. 5. Write two sentences: is your process capable, and which effect do you believe?',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ise302-9',
    title: "A supplier's part: capability data and a control plan",
    minutes: 13,
    goals: [
      'Read a supplier\'s capability numbers and decide what to ask for',
      'Say what a control plan holds and what its reaction plan is for',
      'Write a short, specific request to a supplier that gets action',
    ],
    steps: [
      {
        say: "Now we go to work. Quality engineers spend much of their week on one question: can we trust the parts that other companies send us?",
        board: {
          title: "A Supplier's Part",
          lines: [
            'The case: bolts that arrive too long',
            'Capability numbers as evidence',
            'The control plan',
            'The email that gets a reply',
          ],
        },
      },
      { say: "Our case. A firm assembles bicycle brakes. Dana, its quality engineer, hears that six brakes rub the wheel. A pivot bolt is too long." },
      {
        say: "The bolt's drawing calls for 40.0 mm, plus or minus 0.5. Dana does not argue. She asks the supplier for data, and she contains the problem first.",
        board: {
          title: 'Dana\'s first moves',
          lines: [
            '1. Contain: hold and check the bolts on the shelf',
            '2. Gather: the drawing, the supplier\'s data, the gauge',
            '3. Judge: is the process capable and centered?',
            '4. Ask: write down what you need and by when',
            'Contain first; investigate second.',
          ],
        },
      },
      { say: "Containment means stopping the bad parts from reaching customers. Sort what you have. Fix the cause only after the problem has stopped spreading." },
      { say: "Notice what Dana did not do. She did not blame the supplier yet. First she needs facts, and the facts must be traceable to dates and lots." },
      {
        say: "The supplier sends thirty bolt lengths from a stable process: mean 40.22 mm, standard deviation 0.12. Dana does what lesson three taught.",
        board: {
          title: 'Reading the supplier\'s data',
          lines: [
            'USL 40.5,  LSL 39.5,  mean 40.22,  s 0.12',
            'Cp = 1.0 ÷ (6 × 0.12) = 1.39',
            'Upper: (40.5 − 40.22) ÷ 0.36 = 0.78',
            'Lower: (40.22 − 39.5) ÷ 0.36 = 2.00',
            'Cpk = 0.78: spread is fine, the center is too long',
          ],
        },
      },
      {
        check: {
          ask: 'The supplier has Cp = 1.39 and Cpk = 0.78. What should Dana ask for?',
          replies: ['Re-center the process; the spread is already good', 'A new machine; the spread is the problem', 'More inspection and nothing else', 'Nothing; Cp is above 1.33, so it is fine'],
          right: 0,
          why: 'A big gap between Cp and Cpk means the mean is off-center. That is a setting, not a machine. Cp alone would have hidden the problem.',
        },
      },
      { say: "With z = 2.33 on the upper side, a normal table gives about one percent beyond the limit. One bolt in a hundred is plenty to cause six returns." },
      { say: "Customers set their own bar. In the auto industry the buyer's approval process is PPAP, which often asks for initial capability near 1.67." },
      {
        say: "To keep a fix from fading, a good supplier writes a control plan: a table of how each important feature is controlled, by whom and how often.",
        board: {
          title: 'A control plan, row by row',
          lines: [
            'Characteristic: bolt length 40.0 ± 0.5 mm',
            'Method: micrometer with a ratchet stop, checked weekly',
            'Sample: 5 bolts every hour; X-bar and R chart',
            'Control: stop if a point is out or 8 run on one side',
            'Reaction plan: who is called, what is held and sorted',
          ],
        },
      },
      {
        check: {
          ask: 'An X-bar point on the bolt chart lands above the UCL. What does the reaction plan say first?',
          replies: ['Stop, contain the parts made since the last good check, and call the person in charge', 'Keep running and write it down for later', 'Move the control limits up', 'Wait for two more points above the limit'],
          right: 0,
          why: 'A reaction plan answers in advance. Stop the line, contain the suspect parts, and escalate. It is written down so nobody has to decide under pressure.',
        },
      },
      {
        say: "A word on honesty. The supplier gives you data, and you rely on it. Ask for the whole record, not a handpicked page, and keep what you receive.",
        board: {
          title: 'Standards and ethics',
          lines: [
            'ISO 9001 expects documents and records you can show',
            'Ask for all the data, with dates and gauge used',
            'Never drop a bad point to improve a Cpk',
            'Say what you do not know yet',
            'Copy the right people on the email',
          ],
        },
      },
      { pause: "Any questions about capability data or control plans? Next we write the email, and then you will practice it at the table." },
      { say: "A good request is specific. It states the facts, says what you need and gives a date. Vague alarm gets a vague reply." },
      {
        check: {
          ask: 'Which opening sentence of an email to the supplier is the best?',
          replies: ['Six brakes came back with bolts over the 40.5 mm limit; please send your data by Friday.', 'Your bolts are terrible and this is urgent!!', 'We have some concerns about quality in general.', 'Please improve your process as soon as you can.'],
          right: 0,
          why: 'It gives the problem in numbers, names what you need, and sets a date. The others give the reader nothing to act on and no date to meet.',
        },
      },
      {
        lab: {
          title: "Reading a supplier's data package",
          at: 0,
          intro: "Come to the demonstration table. Esther has laid out a supplier's package for a steel pin: drawing, chart and capability sheet. Read it like Dana.",
          steps: [
            {
              do: 'Read the capability sheet',
              see: 'The sheet says Cp = 1.8 and Cpk = 1.7 on 100 pins from three days of production. The chart behind it shows a stable process.',
            },
            {
              do: 'Check where the data came from',
              see: 'The sheet quotes only one shift, and the micrometer\'s last calibration was fourteen months ago. The gauge study is missing.',
            },
            {
              do: 'Decide what to ask',
              ask: 'The numbers look excellent. What is the best next request?',
              replies: ['Data from all three shifts, the gauge study and a current calibration record', 'Nothing: Cpk of 1.7 is enough', 'A lower price'],
              right: 0,
              why: 'Good numbers made with an unchecked gauge or from the best shift prove little. Ask for the full record before trusting the number.',
            },
            {
              do: 'Check the control plan',
              see: 'The plan lists the pin\'s diameter, a micrometer, five pins an hour and a chart, but the reaction plan cell is blank.',
            },
            {
              do: 'Name the gap',
              ask: 'What is wrong with a blank reaction plan?',
              replies: ['Nobody knows what to do when the chart signals', 'It makes the chart limits wrong', 'It has no effect on quality'],
              right: 0,
              why: 'A chart that signals with no agreed response is only a picture. The reaction plan is what turns a signal into action.',
            },
          ],
          record: 'In your own words: two things you would ask a supplier for before accepting a Cpk number.',
          after: 'Good. A capability number is only as honest as the data and the gauge behind it.',
        },
      },
      {
        solve: {
          title: 'The supplier\'s Cpk',
          prompt: 'Bolt length spec is 39.5 to 40.5 mm. The supplier\'s stable process has mean 40.22 and sigma 0.12. Compute Cpk. Give two decimals.',
          answer: 0.78,
          tolerance: 0.01,
          hints: [
            'Upper side: (40.5 − 40.22) ÷ (3 × 0.12) = 0.28 ÷ 0.36.',
            'Lower side is (40.22 − 39.5) ÷ 0.36 = 2.0. Cpk is the smaller.',
          ],
          solution: 'Upper: 0.28 ÷ 0.36 = 0.78. Lower: 0.72 ÷ 0.36 = 2.00. Cpk = 0.78.',
        },
      },
      {
        solve: {
          title: 'Bolts over the limit',
          prompt: 'The bolts are z = (40.5 − 40.22) ÷ 0.12 = 2.33 standard deviations below the upper limit. A normal table gives 0.0099 beyond z = 2.33. About what percent of bolts exceed 40.5 mm?',
          answer: 1,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The table value 0.0099 is a fraction of all bolts.',
            'Multiply the fraction by 100 to make it a percent.',
          ],
          solution: 'The fraction is 0.0099, so about 0.99 percent, or one bolt in a hundred, is over 40.5 mm.',
          after: 'One in a hundred sounds small. At ten thousand bolts a month, it is a hundred bad ones.',
        },
      },
      {
        code: {
          title: 'The email to the supplier',
          kind: 'write',
          prompt: 'Write an email of 70 to 150 words to the supplier. State the problem with a number, say you have contained the parts, ask for the Cpk and the full data, and give a day of the week.',
          starter: 'Your bolts are bad. Fix this ASAP!!',
          tests: [
            { name: '70 to 150 words', words: [70, 150] },
            { name: 'Two to four short paragraphs', paragraphs: [2, 4] },
            { name: 'Asks for the Cpk', uses: 'Cpk', flags: 'i' },
            { name: 'Says the parts are contained or sorted', uses: 'contain|sorted|quarantin|on hold|held', flags: 'i' },
            { name: 'Gives a day of the week', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday' },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Keeps a calm tone', lacks: 'ASAP|URGENT|!!|terrible', flags: 'i' },
          ],
          hints: [
            'Open with the facts: how many returns, how far over the limit, which part.',
            'Say what you have done, then what you need from them and the day you need it.',
          ],
          solution: 'Hello Sam,\nSix of our brakes were returned this month because the pivot bolt (drawing 4471) measured over the 40.5 mm upper limit. We have sorted our shelf stock and put the suspect lots on hold.\n\nPlease send the length data for the last three lots, your gauge study and your current Cpk for this feature. We would also like a written control plan with its reaction plan.\n\nCould you reply by Friday? I am glad to talk by phone if that is easier.\n\nThank you, Dana',
          review: 'The professor looks for a problem stated in numbers, containment named, a specific request and a deadline, in a polite and calm tone.',
          after: 'That email can be acted on. It is specific, polite and dated.',
        },
      },
      {
        note: {
          prompt: 'Write two or three things you would put in the reaction plan for a chart watching something you care about.',
          example: 'If a point is out: stop, set aside what was made since the last good check, tell the supervisor, find the cause, then restart.',
        },
      },
      { say: "That is the daily work: judge the evidence, contain the problem and ask for what you need in plain words. Next time, how to find a root cause." },
    ],
    recap: [
      'Contain first, then investigate; judge a supplier by Cp and Cpk from stable data and a trustworthy gauge.',
      'A big gap between Cp and Cpk means the process is off-center, which is usually a setting to correct.',
      'A control plan names the feature, the gauge, the sample and frequency, the chart and a reaction plan for signals.',
      'A good supplier email gives the facts in numbers, states the request and sets a date; ask for the full data, not a handpicked page.',
    ],
    words: [
      { term: 'containment', means: 'stopping bad parts from reaching customers while the cause is sought' },
      { term: 'control plan', means: 'a table of how each important feature is measured, charted and controlled' },
      { term: 'reaction plan', means: 'the agreed response when a chart signals' },
      { term: 'PPAP', means: 'production part approval process: a buyer\'s check that a supplier can make a part reliably' },
      { term: 'ISO 9001', means: 'the widely used standard for a quality management system' },
    ],
    homework: {
      deed: 'Write a short control plan and a request email for a real thing',
      how: '1. Pick something that matters in your life and can vary: a monthly bill, your weekly study hours, your commute. 2. Write a one-row control plan: what you measure, with what, how often, the chart you would keep, and a reaction plan for a signal. 3. Draft a 70 to 120 word email to a real or imagined supplier of something you buy (a landlord, an internet provider) that states a problem with a number and asks for a specific fix by a day of the week. 4. Save both in one document. Send the email only if it is a real request.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ise302-10',
    title: 'Root causes: Pareto charts, fishbones and the 8D report',
    minutes: 13,
    goals: [
      'Build a Pareto chart and use it to choose where to start',
      'Take a problem down to a root cause with a fishbone and the five whys',
      'Say what the eight steps of an 8D report ask for, and how a fix is verified',
    ],
    steps: [
      {
        say: "A chart tells you something is wrong. Today you learn how teams find out why. Our case is a hospital lab, where a labeling mistake can hurt a patient.",
        board: {
          title: 'Finding the Root Cause',
          lines: [
            'Check sheet and Pareto chart',
            'Fishbone and the five whys',
            'The 8D report',
            'Proving the fix worked',
          ],
        },
      },
      { say: "Marisol runs quality for a hospital lab. Last month, 100 specimens were rejected for labeling problems, and each one means a patient is stuck again." },
      {
        say: "She starts with a check sheet, a simple count of each kind of problem. Then she sorts the counts and adds a running total. That is a Pareto chart.",
        board: {
          title: 'Pareto: counts of 100 rejects',
          lines: [
            'Missing label           45   (45%)',
            'Wrong patient ID        25   (70%)',
            'Illegible label         15   (85%)',
            'Wrong tube type         10   (95%)',
            'Other                    5  (100%)',
          ],
        },
      },
      { say: "Two causes make up seventy percent of the trouble. The Pareto idea is that a few causes carry most of the cost, so start with the vital few." },
      {
        check: {
          ask: 'Late delivery happens 60 times a year at $10 each. Damage happens 10 times a year at $500 each. Which does a cost Pareto point you to first?',
          replies: ['Damage: $5,000 against $600', 'Late delivery: it happens more often', 'Both are equal', 'Neither; they are too small'],
          right: 0,
          why: 'Counts and costs can point in opposite directions. Rank by what matters: here damage costs $5,000 a year and lateness only $600.',
        },
      },
      {
        say: "Take the top cause, missing labels. A fishbone diagram, also called an Ishikawa diagram, lists what could be behind it, in groups.",
        board: {
          title: 'Fishbone: missing labels',
          lines: [
            'People: rushed on night shift, new staff untrained',
            'Method: labels printed away from the bedside',
            'Machine: the printer jams or runs out of labels',
            'Materials: tubes arrive without a label strip',
            'Environment: crowded ward, many interruptions',
          ],
        },
      },
      { say: "A fishbone is a list of guesses. Guesses are fine when you then check them with data. Marisol watches the process and counts what she sees." },
      { say: "Notice that the Pareto told her where to dig, and the fishbone told her what to check. Neither one names the cause. Only observation and data do." },
      {
        say: "She finds the printer sits at the nurses' station. Now she asks why, over and over, until the answer is something that can be changed.",
        board: {
          title: 'Five whys',
          lines: [
            'Why a missing label? The nurse labeled the tube later.',
            'Why later? The labels print at the station, far away.',
            'Why there? The only printer was set up there years ago.',
            'Why not at the bedside? It was never reviewed.',
            'Root cause: the process puts printing far from collection.',
          ],
        },
      },
      {
        check: {
          ask: 'An investigation ends with "the nurse made a mistake." What is wrong with stopping there?',
          replies: ['It names a person, not a cause of the process that let it happen', 'It is too kind to the nurse', 'Nothing; human error is the root cause', 'It is too long'],
          right: 0,
          why: 'Human error is where the investigation starts. Ask what in the system made the error easy and the catch hard. Fix the system, or the same mistake returns with a new person.',
        },
      },
      {
        say: "Teams in many industries record the whole effort in an 8D report, short for eight disciplines. It began in the auto industry and is used widely.",
        board: {
          title: '8D report',
          lines: [
            'D1 Team   D2 Describe the problem with numbers',
            'D3 Contain: protect the customer now',
            'D4 Root cause, shown by data',
            'D5 Choose a fix   D6 Put it in place and verify',
            'D7 Prevent it elsewhere   D8 Thank the team',
          ],
        },
      },
      { say: "In regulated settings the same loop goes by other names, such as CAPA, corrective and preventive action. The names differ, and the logic does not." },
      { say: "One ethical point. Report errors fully and promptly, and never alter a record. A lab that hides mistakes cannot learn, and patients pay for that." },
      { pause: "Any questions about the Pareto chart, the fishbone or the 8D? Next, the step many teams skip: proving the fix worked." },
      {
        check: {
          ask: 'Marisol moves the printer to the bedside. Which is the best proof that the fix worked?',
          replies: ['Rejection rates on a chart shift down and stay down for several weeks', 'The staff say they like the printer', 'One good week with no rejections', 'The manager signs the report'],
          right: 0,
          why: 'Verification is data: a sustained shift on the same chart that showed the problem. One quiet week, or opinions, can be luck.',
        },
      },
      {
        lab: {
          title: "Esther's reject tags",
          at: 1,
          intro: "Come to the furnace. Esther has a bin of red reject tags from eighty heat-treated bars. She sorts them by reason and builds a Pareto chart.",
          steps: [
            {
              do: 'Count the piles',
              see: 'Cracked 28, soft 24, warped 12, scale 8, other 8. That is eighty tags in all.',
            },
            {
              do: 'Read the Pareto',
              ask: 'The top two piles, cracked and soft, make up what share of the 80 bars?',
              replies: ['65%', '35%', '80%'],
              right: 0,
              why: '28 + 24 = 52, and 52 ÷ 80 = 0.65. Two causes carry two thirds of the rejects, so they are where to dig first.',
            },
            {
              do: 'Look for a pattern in the cracks',
              see: 'The cracked bars come mostly from batches that waited an hour between quench and tempering.',
            },
            {
              do: 'Choose the next question',
              ask: 'What is the best next question?',
              replies: ['Why did those bars wait an hour before tempering?', 'Which operator was on shift?', 'Can we hire a second inspector?'],
              right: 0,
              why: 'Keep asking why about the process. Naming a person or adding inspection leaves the delay in place.',
            },
            {
              do: 'Read the answer',
              see: 'The tempering furnace was full. Esther changes the schedule so batches go straight in. Over the next twenty days, her chart of the fraction cracked drops and stays low.',
            },
          ],
          record: 'In your own words: how would a Pareto chart change what you work on first at a job you know?',
          after: 'A few causes carry most of the cost, and a sustained shift on the chart is how you know it is fixed.',
        },
      },
      {
        solve: {
          title: 'Where the first two causes stand',
          prompt: 'A lab rejects 100 specimens: 45 missing label, 25 wrong ID, 15 illegible, 10 wrong tube, 5 other. What percent do the top two causes make up?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Add the top two counts: 45 + 25.',
            'Out of 100 rejects, that count is already the percent.',
          ],
          solution: '45 + 25 = 70 of the 100 rejects, so the top two causes make up 70 percent.',
        },
      },
      {
        solve: {
          title: 'A Pareto by cost',
          prompt: 'A warehouse logs 60 late deliveries at $20 each, 15 damaged items at $200 each and 25 wrong items at $80 each. What percent of the total cost is damage? Give one decimal.',
          answer: 48.4,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Costs: 60 × 20 = 1,200; 15 × 200 = 3,000; 25 × 80 = 2,000. Total 6,200.',
            'Damage share = 3,000 ÷ 6,200.',
          ],
          solution: 'Late: $1,200. Damage: $3,000. Wrong item: $2,000. Total $6,200. Damage share = 3,000 ÷ 6,200 = 48.4 percent. By count it is only the fewest.',
          after: 'The fewest events carry the most cost. That is why you rank by cost.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why "human error" is not a satisfying root cause, and what you ask instead.',
          look: ['system', 'process', 'why', 'prevent', 'again'],
          model: 'Human error says who slipped but not why the process let the slip happen or go unnoticed. I keep asking why until I reach something about the system that I can change, so the mistake does not return with the next person.',
        },
      },
      { say: "Pareto to choose, fishbone and five whys to dig, 8D to record, a chart to prove it. That sequence is the routine of every good quality team." },
    ],
    recap: [
      'A Pareto chart sorts causes by count or, better, by cost, so you start with the vital few.',
      'A fishbone lists possible causes by group; the five whys follow one chain down to something about the process that can be changed.',
      'An 8D report records team, problem, containment, root cause, fix, verification, prevention and credit; CAPA is a close cousin.',
      'A fix is proven by a sustained shift on the chart that showed the problem, not by opinion or one good week.',
    ],
    words: [
      { term: 'Pareto chart', means: 'causes sorted from biggest to smallest with a running total' },
      { term: 'check sheet', means: 'a simple form for counting each kind of problem as it happens' },
      { term: 'fishbone diagram', means: 'a map of possible causes in groups such as people, method and machine; also called Ishikawa' },
      { term: 'five whys', means: 'asking why repeatedly to reach a cause that can be fixed' },
      { term: '8D report', means: 'a standard eight-step record of solving a quality problem' },
      { term: 'root cause', means: 'the underlying cause which, if removed, stops the problem returning' },
    ],
    homework: {
      deed: 'Make a Pareto chart of a week of your own phone screen time',
      how: '1. Open Screen Time on an iPhone or Digital Wellbeing on an Android phone and read the minutes for each app over the last 7 days. 2. List the apps in a spreadsheet, largest to smallest, and add a running percent column. 3. Chart it as bars with a line for the running percent. 4. For the top app, write five whys about why it takes that much time. 5. Write one change you could test next week and how you would know it worked.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ise302-11',
    title: 'Incoming inspection and sampling plans',
    minutes: 13,
    goals: [
      'Read a single sampling plan (n, c) and compute the chance a lot is accepted',
      'Explain producer\'s and consumer\'s risk and what an AQL does not mean',
      'Follow the paperwork when a lot is rejected',
    ],
    steps: [
      {
        say: "When a shipment arrives, someone must decide whether to accept it. You cannot check every part. A sampling plan is the agreed way to decide.",
        board: {
          title: 'Incoming Inspection',
          lines: [
            'A lot, a sample and a decision',
            'The plan (n, c)',
            'How likely is a lot to be accepted?',
            'Paperwork when a lot is rejected',
          ],
        },
      },
      { say: "Our case: Luis, a receiving inspector at a plant that assembles pumps, gets a lot of 2,000 electrical connectors. He cannot test them all." },
      {
        say: "The plan has two numbers. Draw n parts at random. If the number of defective parts is c or fewer, accept the lot. If it is more, reject it.",
        board: {
          title: 'A single sampling plan',
          lines: [
            'Lot: 2,000 connectors',
            'n = 50 drawn at random',
            'c = 1: accept if 0 or 1 defective',
            'Reject if 2 or more',
            'Random means every part had an equal chance',
          ],
        },
      },
      { say: "Random matters. If Luis takes the top layer of the box, he checks what the packer put on top, not the lot." },
      {
        say: "How likely is a lot to pass? It depends on how bad the lot truly is. For small samples, the binomial gives the chance of exactly 0 or 1 defective.",
        board: {
          title: 'Chance of acceptance, n = 50, c = 1',
          lines: [
            'Lot has 2% defective: p = 0.02',
            'P(0 defective) = 0.98^50 = 0.364',
            'P(1 defective) = 50 × 0.02 × 0.98^49 = 0.372',
            'P(accept) = 0.364 + 0.372 = 0.736',
            'So a 2%-defective lot passes about 74% of the time.',
          ],
        },
      },
      { say: "Plot the chance of acceptance against the lot's true defect rate, and you get an operating characteristic curve, or OC curve. It slopes downward." },
      {
        check: {
          ask: 'With the same plan, which lot is more likely to be accepted?',
          replies: ['One that is 1% defective', 'One that is 5% defective', 'One that is 10% defective', 'They are all equally likely'],
          right: 0,
          why: 'The chance of acceptance falls as the lot gets worse. That downward slope is the OC curve, and it is what a plan is designed around.',
        },
      },
      {
        say: "No plan is perfect. Two kinds of mistake remain, and each has a name. Learn both, because suppliers and buyers argue about them.",
        board: {
          title: 'Two risks and an AQL',
          lines: [
            'Producer\'s risk: a good lot is rejected by bad luck',
            'Consumer\'s risk: a bad lot is accepted by good luck',
            'AQL: acceptance quality limit, a level a plan treats as fine',
            'An AQL is not a promise that defects are acceptable',
            'Bigger samples shrink both risks, at a cost',
          ],
        },
      },
      { say: "Published tables spare you the algebra. In the U.S. they are ANSI/ASQ Z1.4, and ISO 2859-1 is the international twin. You pick lot size and AQL." },
      { say: "Some buyers insist on c = 0, accept only if there are no defects. It is stricter and is used where one bad part is costly." },
      { say: "A sample is also only as good as its draw, and every sampling plan assumes lots that are made of one kind of thing, not a mix of batches." },
      {
        check: {
          ask: 'A sample of 20 connectors has 0 defective. What may Luis honestly say about the lot?',
          replies: ['It passed the plan; it may still contain some defects', 'The lot has no defective parts', 'The supplier\'s process is capable', 'The lot is 100% good'],
          right: 0,
          why: 'Passing a sample means the lot probably is not very bad. It does not prove that it is free of defects. Only a stable process, and not inspection, makes parts good.',
        },
      },
      { say: "That is Deming's point: you cannot inspect quality into a product. Inspection only sorts. Control charts at the source are what make good parts." },
      { pause: "Any questions about the plan, the OC curve or the risks? Next we run a real inspection and fill in the paperwork that follows a reject." },
      {
        check: {
          ask: 'A lot fails its sampling plan. Which is the right first step?',
          replies: ['Hold it, tag it and write a nonconformance report', 'Ship it anyway and mention it later', 'Draw a second sample until it passes', 'Throw the lot away without telling anyone'],
          right: 0,
          why: 'A failed lot is held and documented. Re-sampling until it passes is a classic way to cheat the plan, and it destroys the risk numbers the plan was built on.',
        },
      },
      {
        lab: {
          title: 'Drawing a sample, then a reject',
          at: 0,
          intro: "Come to the demonstration table. Esther will inspect a lot of 200 steel bars with a plan of n = 20 and c = 0. Watch how she draws and what she writes.",
          steps: [
            {
              do: 'Number the bars and draw',
              see: 'Esther numbers the bars 1 to 200 and takes twenty numbers from a random-number table. She does not just grab the top layer.',
            },
            {
              do: 'Inspect the twenty',
              see: 'Nineteen bars pass the hardness check. One has a visible crack.',
            },
            {
              do: 'Apply the plan',
              ask: 'The plan is n = 20, c = 0, and the sample has one defective bar. What is the decision?',
              replies: ['Reject the lot', 'Accept: only one in twenty failed', 'Draw twenty more and hope'],
              right: 0,
              why: 'With c = 0, any defective bar rejects the lot. Drawing again until it passes would defeat the plan.',
            },
            {
              do: 'Write the nonconformance report',
              see: 'Her report (NCR) lists the lot number, supplier, lot size, sample size, the defect found, the date and her name. The lot gets a red HOLD tag.',
            },
            {
              do: 'Choose who decides',
              ask: 'The line is short of bars. Who may approve using the rejected lot as is?',
              replies: ['The responsible engineer, in writing, as a documented concession', 'Whoever is closest to the lot', 'The inspector, quietly'],
              right: 0,
              why: 'A concession is a formal exception, signed by someone with the authority and the technical knowledge. A quiet exception leaves no record and shifts the risk to a customer.',
            },
          ],
          record: 'In your own words: why is drawing another sample until the lot passes a bad practice?',
          after: 'Good. The decision belongs to the plan, and the record belongs to the file.',
        },
      },
      {
        solve: {
          title: 'The chance of a pass with c = 0',
          prompt: 'A plan draws n = 20 and accepts only if there are no defective parts. The lot is truly 5% defective. What is the chance that it is accepted, as a percent? Give one decimal.',
          answer: 35.8,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'With c = 0, accept only if all 20 parts are good: 0.95 raised to the 20th power.',
            '0.95^20 = 0.358.',
          ],
          solution: 'P(accept) = P(0 defective) = 0.95^20 = 0.358, about 35.8 percent. A 5%-defective lot still slips through more than a third of the time.',
        },
      },
      {
        solve: {
          title: 'The chance of a pass with c = 1',
          prompt: 'A plan draws n = 50 and accepts with 0 or 1 defective. The lot is truly 2% defective. What is P(accept), as a percent? Give one decimal.',
          answer: 73.6,
          tolerance: 0.2,
          unit: 'percent',
          hints: [
            'P(0) = 0.98^50 = 0.364. P(1) = 50 × 0.02 × 0.98^49 = 0.372.',
            'Add the two chances: 0.364 + 0.372.',
          ],
          solution: 'P(0) = 0.98^50 = 0.364. P(1) = 50 × 0.02 × 0.98^49 = 0.372. Together 0.736, or 73.6 percent.',
          after: 'Allowing one defect makes the plan far more forgiving than c = 0, at the same sample size.',
        },
      },
      {
        note: {
          prompt: 'Describe something you "inspect" in daily life, such as checking a package or a receipt, and say what sample size you really use.',
          example: 'I check three items in a grocery bag and assume the rest are right. My sample is three, and I accept the bag with zero defects.',
        },
      },
      { say: "Incoming inspection is a safety net, not a quality system. The best news a receiving inspector can get is a supplier whose charts you trust." },
    ],
    recap: [
      'A single sampling plan (n, c) draws n parts at random and accepts the lot if there are c or fewer defective parts.',
      'The chance of acceptance falls as the lot gets worse; that curve is the OC curve, and it can be computed from the binomial.',
      'Producer\'s risk rejects a good lot, consumer\'s risk accepts a bad one; an AQL is not a license to ship defects.',
      'A failed lot is held and written up on a nonconformance report; re-sampling until it passes is cheating, and a concession needs written approval.',
    ],
    words: [
      { term: 'sampling plan', means: 'a rule saying how many parts to check and how many defects are allowed' },
      { term: 'OC curve', means: 'a graph of the chance of accepting a lot against its true defect rate' },
      { term: 'AQL', means: 'acceptance quality limit, the defect level a sampling plan is built around' },
      { term: 'NCR', means: 'nonconformance report, the record of a part or lot that failed' },
      { term: 'concession', means: 'a written approval to use a nonconforming part' },
      { term: 'consumer\'s risk', means: 'the chance of accepting a bad lot' },
    ],
    homework: {
      deed: 'Plot an OC curve in a spreadsheet for two plans',
      how: '1. In a spreadsheet, list defect rates 1%, 2%, 3%, 5%, 8% and 10% in column A. 2. In column B, compute the chance of accepting with n = 20, c = 0 using =BINOM.DIST(0, 20, A2, TRUE) (Google Sheets and Excel both have it). 3. In column C, do the same for n = 50, c = 1 using =BINOM.DIST(1, 50, A2, TRUE). 4. Chart both columns against column A. 5. Write two sentences on which plan is stricter at 2% and which you would want as a buyer.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ise302-12',
    title: 'Telling the story: costs of quality and the one-page report',
    minutes: 12,
    goals: [
      'Sort quality costs into prevention, appraisal, internal and external failure',
      'Compute a payback time for an improvement',
      'Write a one-page summary that leads with the answer and states a recommendation',
    ],
    steps: [
      {
        say: "Finding a problem is half the job. The other half is getting someone with money and authority to act. That takes a short, honest report.",
        board: {
          title: 'The Quality Report',
          lines: [
            'The cost of poor quality',
            'Payback: will it be worth it?',
            'One page: answer, evidence, ask',
            'Honesty in reporting',
          ],
        },
      },
      { say: "Our case: Mr. Okoye, a plant manager, asks one question in the hallway. Is line 3 okay? He has two minutes and he will remember how you answer." },
      {
        say: "Managers think in money. The standard frame is the cost of quality, which splits what you spend into four boxes. Copy them.",
        board: {
          title: 'The four costs of quality',
          lines: [
            'Prevention: training, planning, charts, a new fixture',
            'Appraisal: inspection, testing, gauge calibration',
            'Internal failure: scrap and rework before shipping',
            'External failure: returns, warranty, complaints, recalls',
            'Failure costs are the cost of poor quality.',
          ],
        },
      },
      { say: "The usual pattern is that failure costs dominate, and external failures hurt most, because the customer sees them. Prevention is the smallest box." },
      {
        say: "Worked example. Line 3's month: prevention $4,000, appraisal $10,000, internal failure $30,000 and external failure $26,000.",
        board: {
          title: 'Line 3, one month',
          lines: [
            'Prevention      $4,000',
            'Appraisal      $10,000',
            'Internal fail  $30,000',
            'External fail  $26,000      Total $70,000',
            'Failure = 56,000 ÷ 70,000 = 80% of all quality cost',
          ],
        },
      },
      {
        check: {
          ask: 'A customer returns a pump and the company pays for a replacement. Which box of quality cost is that?',
          replies: ['External failure', 'Internal failure', 'Appraisal', 'Prevention'],
          right: 0,
          why: 'The defect reached the customer, so it is an external failure. Scrap found inside the plant would be internal failure.',
        },
      },
      {
        say: "To ask for money, show how fast it comes back. Payback is the cost of the project divided by the saving each month.",
        board: {
          title: 'Payback',
          lines: [
            'Scrap falls from 4% to 2.5% of 20,000 units a month',
            'Saved: 1.5% × 20,000 = 300 units',
            'At $6 a unit: $1,800 a month',
            'Project costs $9,000',
            'Payback = 9,000 ÷ 1,800 = 5 months',
          ],
        },
      },
      { say: "Be honest about the saving. Say what you measured, what you assumed and how sure you are. A modest, true number beats a flashy one." },
      {
        say: "Now the page itself. A busy reader should be able to stop after the first lines and still know what to do.",
        board: {
          title: 'The one-page report',
          lines: [
            'Answer first: is it OK, and what do you recommend?',
            'Evidence: one chart and two or three numbers with units',
            'Cause: what the data say drove it',
            'Ask: the action, its cost and its payback',
            'Risks and next step, with a date',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Okoye asks whether line 3 is okay. Which is the best opening line of your summary?',
          replies: ['Line 3 is stable but off-center: scrap is 4%, and a $9,000 fixture should cut it to 2.5%.', 'First, a little history of how the line was installed.', 'There are many factors to consider before one can say.', 'Attached are 14 charts for your review.'],
          right: 0,
          why: 'It answers the question, gives a number and states the recommendation in one line. A reader who stops there still knows what to do.',
        },
      },
      {
        say: "Honesty is the center of the job. Your charts go on the wall, and your signature goes on the page. Copy these rules.",
        board: {
          title: 'Reporting honestly',
          lines: [
            'Show the whole chart, including the bad week',
            'Never drop or adjust data to meet a target',
            'Say how sure you are, and what you do not know',
            'Report a safety risk at once, to the right person',
            'Keep the records: ISO 9001 audits will ask for them',
          ],
        },
      },
      { pause: "Any questions on costs, payback or the page? Then we practice with numbers and write a summary for Mr. Okoye." },
      { say: "Notice what the report leaves out: statistics jargon. Say \"the process is stable\" and show the chart, not a lecture on control limits." },
      { say: "A chart earns its place by making one point. Title it with the point, such as 'Scrap fell after the new fixture', and label the axes with units." },
      {
        solve: {
          title: 'The share of failure cost',
          prompt: 'Quality costs for a month: prevention $4,000, appraisal $10,000, internal failure $30,000, external failure $26,000. What percent of the total is failure cost (internal plus external)?',
          answer: 80,
          unit: 'percent',
          hints: [
            'Failure cost = 30,000 + 26,000. The total of all four is 70,000.',
            '56,000 ÷ 70,000.',
          ],
          solution: 'Failure = 30,000 + 26,000 = 56,000. Total = 70,000. 56,000 ÷ 70,000 = 0.80, or 80 percent.',
        },
      },
      {
        solve: {
          title: 'Months to pay back',
          prompt: 'A project costing $9,000 cuts scrap from 4% to 2.5% of 20,000 units a month. Each scrapped unit costs $6. In how many months does it pay back?',
          answer: 5,
          unit: 'months',
          hints: [
            'Units saved a month: (4% − 2.5%) × 20,000 = 300. Saving = 300 × $6.',
            'Payback = $9,000 ÷ the monthly saving of $1,800.',
          ],
          solution: 'Saved units = 1.5% × 20,000 = 300. Saving = 300 × $6 = $1,800 a month. Payback = 9,000 ÷ 1,800 = 5 months.',
          after: 'Five months is an easy yes for most managers.',
        },
      },
      {
        code: {
          title: 'A summary for Mr. Okoye',
          kind: 'write',
          prompt: 'Write a summary of 70 to 140 words. Lead with the answer, give at least three numbers with units, recommend one action and name a next step.',
          starter: 'There are many factors to consider on line 3 and a lot of data to look at.',
          tests: [
            { name: '70 to 140 words', words: [70, 140] },
            { name: 'One to three short paragraphs', paragraphs: [1, 3] },
            { name: 'Gives at least three numbers', count: '\\d+(\\.\\d+)?', min: 3 },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Names a payback or cost', uses: 'payback|cost|saves?|\\$', flags: 'i' },
            { name: 'Names a next step', uses: 'next step|next week|by (Monday|Tuesday|Wednesday|Thursday|Friday)|will', flags: 'i' },
            { name: 'Avoids vague filler', lacks: 'many factors|a lot of data', flags: 'i' },
          ],
          hints: [
            'Start with: Line 3 is (stable / not stable) and (what the number is).',
            'Then the cause in one sentence, your recommendation with its cost and payback, and the next step.',
          ],
          solution: 'Line 3 is stable but off-center: scrap runs at 4% of 20,000 units a month, about $4,800 in loss.\n\nThe chart shows no signals, and the gauge study is acceptable at 8% of variation. The cause is a fixture that holds parts 0.2 mm off true.\n\nI recommend a new fixture at $9,000. It should cut scrap to 2.5%, which saves about $1,800 a month, a payback of 5 months. Next step: I will order it this week and chart the first 20 days after it is fitted.',
          review: 'The professor looks for the answer first, numbers with units, one clear recommendation with cost and payback, a next step, and honesty about what is estimated.',
          after: 'He can stop after the first line and still act. That is the goal.',
        },
      },
      {
        note: {
          prompt: 'Write the first sentence of a summary about a process you know. It must give the answer and one number.',
          example: 'My weekly study time is steady at about 11 hours, but 4 of the last 6 weeks fell below my 12-hour goal.',
        },
      },
      { say: "A report is how analysis becomes action. Next unit, you carry one whole project, and it ends with a page like this one that you can show anyone." },
    ],
    recap: [
      'Quality costs fall in four boxes: prevention, appraisal, internal failure and external failure; failure costs are the cost of poor quality.',
      'Payback is the project cost divided by the monthly saving; give an honest estimate with its assumptions.',
      'A one-page report leads with the answer and a recommendation, then evidence, cause, cost and a next step with a date.',
      'Report honestly: show the whole chart, never alter data, say what you do not know, and flag safety risks at once.',
    ],
    words: [
      { term: 'cost of poor quality', means: 'the cost of failures: scrap, rework, returns and complaints' },
      { term: 'internal failure', means: 'a defect found and paid for inside the plant' },
      { term: 'external failure', means: 'a defect found by the customer' },
      { term: 'appraisal cost', means: 'what is spent on inspecting and testing' },
      { term: 'prevention cost', means: 'what is spent to stop defects from happening' },
      { term: 'payback', means: 'the time for a project\'s savings to equal what it cost' },
    ],
    homework: {
      deed: 'Write a one-page quality report and ask someone to read it',
      how: '1. Take the chart you built from your own data in lesson 6. 2. Write a 100 to 130 word summary that leads with the answer in one sentence, uses at least three numbers with units, gives one recommendation and names a next step with a day. 3. Put the chart and the summary on one page. 4. Send it to a friend or family member and ask: "What would you do after reading this?" 5. Save their reply and note whether you would reword anything.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ise302-13',
    title: 'Your project, step one: plan it',
    minutes: 13,
    goals: [
      'Choose a small process of your own that is safe and measurable',
      'Write a charter with a measure and a goal, and plan how to collect the data',
      'Plan a 2 by 2 experiment with a run order and a rule for deciding',
    ],
    steps: [
      {
        say: "For the last four lessons you will do one real project. You plan it today, run it, analyze it, and finish with a page you can show anyone.",
        board: {
          title: 'The Project',
          lines: [
            'Take one short routine of your own',
            'Measure it and chart it',
            'Run a small experiment to improve it',
            'Confirm the result and write it up',
          ],
        },
      },
      { say: "Employers like a story with numbers in it. A project like this is something you did, with data, and not something you read about." },
      {
        say: "Every project starts with a charter, a few lines saying what you will do and how you will know. Maya, who types her notes, wrote this one.",
        board: {
          title: "Maya's charter",
          lines: [
            'Problem: typing a 25-word sentence takes about 40 seconds',
            'Measure: seconds on a phone stopwatch, first key to last',
            'Goal: an average of 35 seconds or less',
            'Scope: this task, at my desk, nothing else changed',
            'Done by: two weeks from today',
          ],
        },
      },
      { say: "Notice the measure is a number, the goal is a number, and the scope is small. A charter that says 'be more productive' gives you nothing to chart." },
      {
        say: "Choose your process with care. A good project is short, repeatable and safe, and it hands you a number every time.",
        board: {
          title: 'A good project',
          lines: [
            'One run takes under a minute',
            'Each run gives a number: seconds, count, score',
            'You can repeat it 30 times in one sitting',
            'It is safe, free and entirely your own',
            'You would like the result to improve',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these makes the best first project?',
          replies: ['The seconds to type the same kind of 25-word sentence', 'Being happier this year', 'My grade in all my classes this semester', 'The heaviest weight I can lift'],
          right: 0,
          why: 'It is quick, gives a number each time and can be repeated many times today. The others are slow, vague or unsafe to push to the limit.',
        },
      },
      { say: "Now the measure itself. Write exactly where timing starts and stops. Two people, or you on two days, must get the same number for the same run." },
      { say: "Remember lesson five. Time the same simple thing five times with your gauge, a stopwatch or a counter. If the readings differ a lot, fix your method." },
      {
        say: "Plan the data too. Decide the order, the number of runs and what you will write down. A sheet like this one means nothing is forgotten.",
        board: {
          title: 'The data sheet',
          lines: [
            'Run | Date and time | Condition | Result | Notes',
            'Baseline: 20 runs, nothing changed, in time order',
            'Experiment: 8 runs, order drawn from shuffled slips',
            'Notes column: anything odd (a call, a bad night)',
            'Same place, same method, every run',
          ],
        },
      },
      { say: "Do a few practice runs before the baseline. A new task improves with plain practice, and that learning would be mistaken for your change." },
      { say: "Next, pick two factors you can set and that you suspect matter, each with two levels. Maya chose music on or off, and one warm-up sentence or none." },
      {
        check: {
          ask: 'Which pair of factors is a safe, sensible choice for a personal experiment?',
          replies: ['Music on versus off, and a warm-up versus none', 'A full night of sleep versus none', 'No coffee versus four coffees', 'Resting versus running until you are exhausted'],
          right: 0,
          why: 'Both are harmless to change. Never use a factor that strains your health or safety, such as sleep loss, heavy caffeine or exhaustion.',
        },
      },
      {
        say: "Four combinations, each run twice, is eight runs. Shuffle slips of paper for a random order. That is lesson eight's design on your own life.",
        board: {
          title: 'Eight runs, random order',
          lines: [
            'A = music (off −, on +),  B = warm-up (none −, yes +)',
            'Combinations: (−,−)  (+,−)  (−,+)  (+,+)',
            'Each twice = 8 runs; write them on slips or cards and shuffle',
            'Write the order down before you start',
          ],
        },
      },
      { say: "Last, write your decision rule now, before any data. Example: adopt the change if its effect is about three times its noise and worth two seconds." },
      { pause: "Any questions about the charter, the measure or the design? In a moment you will check someone else's plan, then write your own." },
      {
        check: {
          ask: 'Why write the decision rule before collecting data?',
          replies: ['So the result cannot be bent to match what you hoped for', 'Because the rule makes the data come out right', 'It is a requirement of the stopwatch', 'So you can skip the baseline'],
          right: 0,
          why: 'A rule fixed in advance keeps you honest. After seeing the numbers, almost anything can be argued to be a success.',
        },
      },
      {
        lab: {
          title: "Reviewing a student's plan",
          at: 1,
          intro: "Come to the furnace. A student left a charter on Esther's bench. Let's read it as a reviewer would, and fix what is weak.",
          steps: [
            {
              do: 'Read the charter',
              see: 'It says: "I want to be more productive. I will try harder and see what happens, starting sometime soon."',
            },
            {
              do: 'Find the first weakness',
              ask: 'What is the biggest problem with this charter?',
              replies: ['There is no measure and no goal, so nothing can be charted', 'It is too short', 'It uses the word "productive"'],
              right: 0,
              why: 'Without a number to record and a target to reach, nothing can be charted or judged. The first fix is a measure and a goal.',
            },
            {
              do: 'Read the proposed experiment',
              see: 'The student plans to change music, desk, lighting and drink all at once for a week, and compare it with last month.',
            },
            {
              do: 'Judge the design',
              ask: 'Why is changing four things at once for a week a poor design?',
              replies: ['You cannot tell which change helped, and the week differs from last month', 'Four changes cost too much', 'It is too short to see any effect'],
              right: 0,
              why: 'Changes tangled together cannot be separated, and comparing against a different month mixes in everything else that changed. A small factorial in random order avoids both.',
            },
            {
              do: 'Rewrite it',
              see: 'Esther helps the student write: one process, a stopwatch measure, 20 baseline runs, then an 8-run randomized 2 by 2, with a rule for adopting the change.',
            },
          ],
          record: 'In your own words: the first two things you would fix in a weak plan.',
          after: 'A plan that is clear about measure, goal and design nearly does the project for you.',
        },
      },
      {
        solve: {
          title: 'How many runs?',
          prompt: 'You want to test three factors at two levels each, with every combination run twice. How many runs is that in all?',
          answer: 16,
          unit: 'runs',
          hints: [
            'Three factors at two levels each give 2 × 2 × 2 combinations.',
            'Eight combinations, each run twice.',
          ],
          solution: '2 × 2 × 2 = 8 combinations. Twice each is 16 runs. With only two factors it is 4 × 2 = 8, which is why we start there.',
        },
      },
      {
        solve: {
          title: 'Will it fit in your evening?',
          prompt: 'A plan needs 20 baseline runs and an 8-run experiment. Each run takes 45 seconds including writing down the result. How many minutes is it all?',
          answer: 21,
          unit: 'minutes',
          hints: [
            'Total runs = 20 + 8 = 28.',
            '28 × 45 seconds = 1,260 seconds. Divide by 60.',
          ],
          solution: '28 runs × 45 seconds = 1,260 seconds = 21 minutes. It fits in one sitting, so pick a task that short.',
        },
      },
      {
        code: {
          title: 'Write your charter',
          kind: 'write',
          prompt: 'Write your charter in 40 to 90 words: the problem with a number, how you will measure it, a goal, the scope and a finish date.',
          starter: 'I want to get better at things.',
          tests: [
            { name: '40 to 90 words', words: [40, 90] },
            { name: 'Gives at least three numbers', count: '\\d+(\\.\\d+)?', min: 3 },
            { name: 'Says how it is measured', uses: 'measure', flags: 'i' },
            { name: 'States a goal', uses: 'goal', flags: 'i' },
            { name: 'Gives a finish time', uses: 'weeks?|days?|Sunday|Friday|Saturday|by the end', flags: 'i' },
            { name: 'Avoids vague wishes', lacks: 'get better|try harder|improve myself|more productive', flags: 'i' },
          ],
          hints: [
            'Start with the problem and its number, such as the average time or score now.',
            'Then say how you will measure it, the number you are aiming for, the scope and the date.',
          ],
          solution: 'Problem: typing a 25-word sentence takes me about 40 seconds, and I would like it faster for taking notes. Measure: seconds on a phone stopwatch, from my first key to my last, one run on each new sentence of 25 words. Goal: an average of 35 seconds or less. Scope: this task only, at my desk, with 20 baseline runs and an 8-run experiment on music and a warm-up. Finish within two weeks.',
          review: 'The professor looks for a problem stated with a number, a clear measure, a numeric goal, a limited scope and a date.',
          after: 'That charter could be handed to a stranger and carried out. That is the test.',
        },
      },
      {
        note: {
          prompt: 'Write down your chosen process, your two factors with their levels, and your decision rule.',
          example: 'Process: typing a 25-word sentence. Factors: music off or on, warm-up none or one sentence. Rule: adopt a change worth at least 2 seconds with an effect about three times its noise.',
        },
      },
      { say: "Planning is the part most people skip, and it decides whether the data can answer anything. Next time you collect it, with care." },
    ],
    recap: [
      'A charter states the problem with a number, a measure, a goal, a small scope and a finish date.',
      'A good first project is short, gives a number every run, can be repeated many times and is entirely safe.',
      'Plan the measure, a data sheet, 20 baseline runs and a randomized 2 by 2 with two replicates before starting.',
      'Write the decision rule first, so the data cannot be bent to match your hopes.',
    ],
    words: [
      { term: 'charter', means: 'a short statement of a project\'s problem, measure, goal, scope and deadline' },
      { term: 'baseline', means: 'a run of data with nothing changed, used for comparison' },
      { term: 'scope', means: 'what the project covers, and what it leaves alone' },
      { term: 'data sheet', means: 'a form that records each run, its conditions and any notes' },
      { term: 'decision rule', means: 'a rule set in advance for judging whether a change worked' },
    ],
    homework: {
      deed: 'Write your project plan: charter, data sheet and a random run order',
      how: '1. Pick a process that meets the checklist: under a minute a run, a number each time, safe, yours. 2. Write the charter with its problem, measure, goal, scope and date. 3. Time the same simple action five times with your gauge and note the scatter. 4. Set up a spreadsheet or paper sheet with the columns run, date and time, condition, result and notes. 5. Choose two factors with two levels and write each of the four combinations twice on eight slips of paper, shuffle them and copy down the order you draw them. 6. Save it all on one page.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ise302-14',
    title: 'Your project, step two: collect the data',
    minutes: 13,
    goals: [
      'Collect a baseline and experiment runs with clean, honest records',
      'Chart the baseline as an individuals chart and decide whether it is stable',
      'Handle a run that goes wrong without spoiling the data',
    ],
    steps: [
      {
        say: "Plans are cheap, and data is where projects succeed or fail. Today is about collecting it so that you can trust every number on the sheet.",
        board: {
          title: 'Collecting the Data',
          lines: [
            'Rules at the bench',
            'Practice, then the baseline',
            'Is the baseline stable?',
            'The randomized experiment',
          ],
        },
      },
      {
        say: "Good technicians follow a few habits that never change. Copy them. They protect you from your own tidy-minded memory.",
        board: {
          title: 'Rules at the bench',
          lines: [
            'Write each result down at once, in ink or a locked cell',
            'Never erase or overwrite: strike out and add a note',
            'Record the conditions and anything odd',
            'Same gauge, same method, every run',
            'Back up the sheet: a photo of paper, a copy of a file',
          ],
        },
      },
      { say: "Start with five practice runs and do not count them. A new task improves with plain familiarity, and you want that learning behind you." },
      { say: "Then take the baseline: twenty runs, nothing changed, written in time order. Plot each point as you go, on paper or in your sheet." },
      {
        say: "Use the individuals chart from lesson six. Here is a short example with six readings, to show how quickly the numbers fall out.",
        board: {
          title: 'Quick chart of six readings',
          lines: [
            'Readings: 30, 32, 29, 31, 33, 29',
            'Mean = 184 ÷ 6 = 30.67',
            'Moving ranges: 2, 3, 2, 2, 4;  MR-bar = 13 ÷ 5 = 2.6',
            'UCL = 30.67 + 2.66 × 2.6 = 37.58',
            'LCL = 30.67 − 6.92 = 23.75',
          ],
        },
      },
      { say: "Six points are too few for real limits. Twenty is the usual base. But the arithmetic is the same, and a spreadsheet does it in seconds." },
      {
        check: {
          ask: 'During your baseline the times fall steadily from 45 s to 36 s as you get used to the task. What do you do?',
          replies: ['Do more practice runs until the times level off, then take a fresh baseline', 'Use the 36 s as your goal and stop', 'Average all twenty and carry on', 'Delete the first ten runs and keep the rest'],
          right: 0,
          why: 'A steady slide is learning, not noise. A baseline must be stable, so keep practicing until the scatter is flat. Deleting runs after the fact hides what happened.',
        },
      },
      { say: "If the baseline shows one wild point, look for a cause as you did in lesson six. Note it. If you find and fix it, redo that run. If not, it stays." },
      { say: "Do not start the experiment until the baseline is stable. Otherwise an improvement could be the old drift running on." },
      { say: "Think of the baseline as your yardstick. Everything the experiment shows is measured against it, so it deserves the most care of all." },
      {
        say: "Now the experiment. Follow the random order you wrote down. Do not reorder to suit your mood.",
        board: {
          title: 'Run table, as drawn',
          lines: [
            'Run 1: music on, warm-up yes',
            'Run 2: music off, warm-up no',
            'Run 3: music on, warm-up no',
            'Run 4: music off, warm-up yes',
            'Runs 5 to 8: the same four, shuffled',
          ],
        },
      },
      { say: "Keep everything else the same: the time of day, the sentence length, the chair. Try equally hard every time, even on the setting you hope wins." },
      {
        check: {
          ask: 'A phone call interrupts one of your runs halfway. What is the best handling?',
          replies: ['Record the result, mark it in the notes, and repeat that combination at the end', 'Erase it and pretend it did not happen', 'Keep it and say nothing', 'Delete the whole sheet and start over'],
          right: 0,
          why: 'Keep the record with a note, and add a clean rerun. Erasing hides what happened, and silently keeping a spoiled run adds a special cause to your noise.',
        },
      },
      { pause: "Any questions about the baseline or the run order? Then we visit Rahul, whose logbook shows what clean records look like." },
      {
        check: {
          ask: 'Why have a notes column on the data sheet?',
          replies: ['Odd events explain special causes later, when you read the chart', 'Notes make the sheet longer and more official', 'It lets you change a result afterward', 'It is only for the final report'],
          right: 0,
          why: 'When a point is out you ask what happened that day. Without a note written then, you will not remember. Notes turn a mystery point into an assignable cause.',
        },
      },
      {
        lab: {
          title: "Rahul's logbook",
          at: 2,
          intro: "Come back to the reactor column. Rahul keeps a logbook for every run. Let's compare his habits with a messy one.",
          steps: [
            {
              do: 'Read a good page',
              see: 'Each line has the run number, the time, the setting, the result and a note, all in ink. A mistake is struck through once, initialed and re-entered beside it.',
            },
            {
              do: 'Read a messy page',
              see: 'A borrowed sheet has results in pencil, two numbers rubbed out and rewritten, no times and an empty notes column.',
            },
            {
              do: 'Judge the messy page',
              ask: 'What is the biggest problem with the messy page?',
              replies: ['Nobody can tell what was changed, so the data cannot be trusted', 'It is not neat', 'It lacks a title'],
              right: 0,
              why: 'Rubbed-out numbers and missing conditions destroy trust. Even if every number is right, no one can show it. Tidiness is not the issue, traceability is.',
            },
            {
              do: 'Read how Rahul handles a bad run',
              see: 'One run had the valve set wrong. Rahul wrote "wrong valve" in the notes, kept the number, and repeated the run at the end of the day.',
            },
            {
              do: 'Pick the lesson',
              ask: 'What does Rahul\'s handling of the bad run protect?',
              replies: ['The ability to show exactly what happened', 'His reputation for speed', 'The next day\'s runs'],
              right: 0,
              why: 'A record that includes its own mistakes can be trusted, because nothing in it is hidden. That is what an auditor, a boss or a reader of your report looks for.',
            },
          ],
          record: 'In your own words: how you will handle a run that goes wrong in your project.',
          after: 'Good habits now mean no excuses later.',
        },
      },
      {
        solve: {
          title: 'Moving range of the baseline',
          prompt: 'Six readings in time order: 30, 32, 29, 31, 33, 29. What is the average moving range, MR-bar?',
          answer: 2.6,
          tolerance: 0.01,
          hints: [
            'The moving ranges are |32 − 30|, |29 − 32|, |31 − 29|, |33 − 31|, |29 − 33|.',
            'They are 2, 3, 2, 2, 4. Add them and divide by 5.',
          ],
          solution: 'Moving ranges: 2, 3, 2, 2, 4. Their sum is 13, and 13 ÷ 5 = 2.6.',
        },
      },
      {
        solve: {
          title: 'The upper limit of the baseline',
          prompt: 'The same six readings have mean 30.67 and MR-bar 2.6. What is the upper control limit of the individuals chart?',
          answer: 37.58,
          tolerance: 0.02,
          hints: [
            'UCL = mean + 2.66 × MR-bar.',
            '2.66 × 2.6 = 6.92.',
          ],
          solution: 'UCL = 30.67 + 2.66 × 2.6 = 30.67 + 6.92 = 37.58. The LCL is 23.75.',
          after: 'Any new reading above 37.58 or below 23.75 would be worth a look.',
        },
      },
      {
        note: {
          prompt: 'Write two rules you will follow when collecting your own data so that it can be trusted.',
          example: 'I will write every result in the sheet right away and never overwrite one. I will put anything odd in the notes column.',
        },
      },
      { say: "Collect cleanly and everything after is easy. Next time you chart it, read the effects against the noise, and confirm." },
    ],
    recap: [
      'Follow bench habits: record at once, never erase, note conditions and oddities, keep the gauge and method the same, back up.',
      'Do practice runs first, then a 20-run baseline in time order, and plot it on an individuals chart.',
      'Do not start the experiment until the baseline is stable; a steady slide is learning, so practice more.',
      'Run the experiment in the written random order, and handle a spoiled run with a note and a rerun, never an erasure.',
    ],
    words: [
      { term: 'practice runs', means: 'early runs not counted, so learning does not pose as an improvement' },
      { term: 'stable baseline', means: 'a run of data showing only common-cause scatter' },
      { term: 'traceability', means: 'being able to show where each number came from and what the conditions were' },
      { term: 'run order', means: 'the sequence in which an experiment\'s combinations are performed' },
      { term: 'logbook', means: 'the dated record of every run, kept as it happened' },
    ],
    homework: {
      deed: 'Collect your baseline and the eight experiment runs',
      how: '1. Do five practice runs of your process and do not count them. 2. Do 20 baseline runs with nothing changed, writing each result straight into your data sheet with the time and a note if anything is odd. 3. Compute the mean, the moving ranges and the individuals-chart limits, and plot the baseline. 4. If it drifts or slides, practice more and take the baseline again. 5. Once it is stable, do the 8 experiment runs in the random order you wrote down, with conditions and notes for every run. 6. Back up the sheet.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ise302-15',
    title: 'Your project, step three: analyze, decide and confirm',
    minutes: 13,
    goals: [
      'Compute the effects, the noise and the effect-to-noise ratios from your runs',
      'Decide with your rule, and confirm the winner with a few fresh runs',
      'Compare the improved process with the baseline chart honestly',
    ],
    steps: [
      {
        say: "You have a baseline and eight runs. Now you find out what they say, and whether the answer is strong enough to act on.",
        board: {
          title: 'Analyze, Decide, Confirm',
          lines: [
            'Effects and interaction',
            'Noise from the replicates',
            'The decision rule',
            'A confirmation run, then the chart',
          ],
        },
      },
      {
        say: "Maya's results, in seconds, so lower is better. Each combination was run twice. We will analyze it exactly as in lesson eight.",
        board: {
          title: "Maya's eight runs (seconds)",
          lines: [
            '                    No warm-up     Warm-up',
            'Music off           40, 42         34, 36',
            'Music on            41, 43         35, 37',
            'Cell means:  off/no 41, on/no 42, off/yes 35, on/yes 36',
          ],
        },
      },
      {
        say: "The effect of warm-up is the average of the warm-up runs minus the average of the no-warm-up runs. Do the same for music.",
        board: {
          title: 'Main effects',
          lines: [
            'Warm-up = (35 + 36) ÷ 2 − (41 + 42) ÷ 2 = 35.5 − 41.5 = −6',
            'Music = (42 + 36) ÷ 2 − (41 + 35) ÷ 2 = 39 − 38 = +1',
            'Interaction = ((36 − 35) − (42 − 41)) ÷ 2 = 0',
            'Warm-up saves 6 seconds. Music adds about 1.',
          ],
        },
      },
      {
        say: "Next the noise. The replicate pairs differ by 2 each time, so d squared over 2 is 2 for each pair, and the pooled s is the square root of 2.",
        board: {
          title: 'Effect against noise',
          lines: [
            's = sqrt(2) = 1.41',
            'SE = s × 0.71 = 1.0   (two replicates)',
            'Warm-up: 6.0 ÷ 1.0 = 6.0   (cutoff about 2.8)',
            'Music: 1.0 ÷ 1.0 = 1.0   (within the noise)',
            'Interaction: 0',
          ],
        },
      },
      { say: "Warm-up is real, and music is not clearly doing anything. Note the careful wording: we did not prove music has no effect, only that we see none." },
      { say: "Always draw the picture too. A plot of the eight runs by condition shows at a glance what the arithmetic says, and it makes the report easier to read." },
      {
        check: {
          ask: 'Music shows an effect of 1 second with a standard error of 1. What do you write in your report?',
          replies: ['No clear effect of music was seen in this test', 'Music slows typing, which is proven', 'Music has exactly zero effect', 'Music speeds up typing'],
          right: 0,
          why: 'An effect the size of its noise is not evidence either way. Say what you saw, and do not claim that it is zero or that it is real.',
        },
      },
      { say: "Now apply your decision rule, written before you began. Maya's rule asked for a ratio near three and a two-second gain. Warm-up passes both." },
      {
        say: "Before adopting it, confirm it. Repeat the winning setting a few times, ideally on another day, and chart the results against the baseline.",
        board: {
          title: 'Confirmation',
          lines: [
            'Baseline: mean 40, MR-bar 2.0, limits 34.7 to 45.3',
            'Five warm-up runs: 34, 36, 35, 33, 35   mean 34.6',
            'All five lie below the old center line',
            'Gain: (40 − 34.6) ÷ 40 = 13.5%',
            'Goal was 35 s or less: met, with the warm-up',
          ],
        },
      },
      { say: "Five runs all below the old center is good evidence. Eight in a row is the rule from lesson two, so a few more runs would settle it." },
      { say: "Be careful in two ways. A lucky streak can revert to the average, and a new habit can seem helpful just because it is new. A second day protects you." },
      {
        check: {
          ask: 'Why run a confirmation test of the winning setting before adopting it?',
          replies: ['The table could have been a lucky pattern, and fresh runs check it', 'Because the formula demands it', 'To make the baseline disappear', 'To get a bigger effect'],
          right: 0,
          why: 'With only eight runs a lucky pattern is possible. Fresh runs at the winning setting either repeat it or do not, and that is the strongest evidence you can get.',
        },
      },
      {
        say: "One more idea: practical size. A real effect can still be too small to matter. A tenth of a second, however certain, may not be worth a new habit.",
        board: {
          title: 'Statistical and practical',
          lines: [
            'Statistically real: well above its noise',
            'Practically important: big enough to matter to you',
            'You need both before changing a routine',
            'State both in the report',
          ],
        },
      },
      { pause: "Any questions about the effects, the noise or the confirmation? Then we look at a finished study at the table." },
      {
        check: {
          ask: 'An effect of 0.4 seconds is eight times its noise. What do you conclude?',
          replies: ['It is real but may be too small to matter to you', 'It is large and certainly worth adopting', 'It is probably luck', 'The test failed'],
          right: 0,
          why: 'Eight times the noise says it is real. Whether 0.4 seconds is worth a new habit depends on your goal. You need a real effect and one big enough to matter.',
        },
      },
      {
        lab: {
          title: 'A finished study on the table',
          at: 0,
          intro: "Come to the demonstration table. Esther has left a student's finished hardness study. Read it the way you will read your own.",
          steps: [
            {
              do: 'Read the effects',
              see: 'Quench-oil temperature has an effect of +4.0 hardness points with an SE of 1.0. Bar size has an effect of +1.5 with the same SE. The interaction is +0.5.',
            },
            {
              do: 'Rank the ratios',
              ask: 'Which effect clearly stands above its noise, with a cutoff near 2.8?',
              replies: ['Oil temperature, ratio 4', 'Bar size, ratio 1.5', 'All three', 'None'],
              right: 0,
              why: 'Only the oil temperature, at 4.0 ÷ 1.0, is well above the cutoff. The others are within a reasonable amount of luck.',
            },
            {
              do: 'Read the confirmation',
              see: 'Five bars at the best oil temperature average 4.2 points above the old average. All five are above the old center line.',
            },
            {
              do: 'Choose the honest summary',
              ask: 'Which sentence in the report is most honest?',
              replies: ['Warmer oil raised hardness about 4 points in this small test; a larger trial is advised.', 'Oil temperature is proven to raise hardness.', 'The study shows the old process was bad.'],
              right: 0,
              why: 'It states the size, says how small the test was and asks for more evidence. Honest reports claim exactly what the data show and no more.',
            },
          ],
          record: 'In your own words: what would make you trust a result from a small experiment more?',
          after: 'Careful words are part of good analysis. They protect you, and everyone who relies on you.',
        },
      },
      {
        solve: {
          title: 'The size of an improvement',
          prompt: 'Your baseline mean was 40.0 seconds. After the change, five confirmation runs average 34.6 seconds. By what percent did the time fall? Give one decimal.',
          answer: 13.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The drop is 40.0 − 34.6 = 5.4 seconds.',
            'Divide by the baseline, 40.0, and multiply by 100.',
          ],
          solution: 'Drop = 40.0 − 34.6 = 5.4 s. 5.4 ÷ 40.0 = 0.135, or 13.5 percent.',
        },
      },
      {
        solve: {
          title: 'Effect against noise',
          prompt: 'In your own experiment, an effect is 4.5 seconds. The pooled noise is s = 1.5 and you have two replicates, so SE = s × 0.7071. What is the ratio of the effect to its SE? Give two decimals.',
          answer: 4.24,
          tolerance: 0.05,
          hints: [
            'SE = 1.5 × 0.7071 = 1.06.',
            'Ratio = 4.5 ÷ 1.06.',
          ],
          solution: 'SE = 1.5 × 0.7071 = 1.06. Ratio = 4.5 ÷ 1.06 = 4.24, well above the cutoff of about 2.8.',
          after: 'A ratio of 4 is strong, though still worth confirming.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why you confirm a winning setting with fresh runs before adopting it.',
          look: ['luck', 'fresh', 'repeat', 'small', 'evidence'],
          model: 'With only a few runs, a pattern can look real by luck. Running the winning setting again on fresh runs checks that the effect repeats, and that is much stronger evidence than the first table alone.',
        },
      },
      { say: "Now you know what your data say and how sure you can be. Last step: finishing the project properly, and showing it to someone." },
    ],
    recap: [
      'A main effect is the average at the high level minus the average at the low level; the interaction is half the difference of the effects.',
      'Pooled noise comes from replicate pairs; SE = s × sqrt(1 ÷ r), and an effect near 2.8 times its SE or more is believable.',
      'Apply the decision rule written beforehand, then confirm the winner with fresh runs and compare with the baseline chart.',
      'Claim only what the data show: real is not the same as important, and no clear effect is not the same as zero.',
    ],
    words: [
      { term: 'confirmation run', means: 'fresh runs at the winning setting to check that an effect repeats' },
      { term: 'practical significance', means: 'an effect big enough to matter to the person or business' },
      { term: 'pooled standard deviation', means: 'one noise estimate made from all the replicate pairs together' },
      { term: 'effect-to-noise ratio', means: 'an effect divided by its standard error' },
      { term: 'regression to the mean', means: 'the tendency of an unusually good result to be followed by a more ordinary one' },
    ],
    homework: {
      deed: 'Analyze your experiment, apply your rule and run a confirmation test',
      how: '1. Put your eight runs in a 2 by 2 table of cell means. 2. Compute the two main effects and the interaction. 3. Compute s from the replicate pairs (the average of d² ÷ 2, then the square root), the standard error s × 0.71 and each effect-to-noise ratio. 4. Apply the decision rule you wrote in lesson 13 and write down the decision. 5. Run the winning setting five more times, on another day if you can, and plot them against your baseline chart. 6. Compute the percent change from the baseline mean.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ise302-16',
    title: 'Your project, step four: finish it and show it',
    minutes: 13,
    goals: [
      'Lock in the improvement with a written method and a chart that keeps watch',
      'Write the project up as a one-page report and a truthful résumé line',
      'Tell the project as a short interview story, and name what to learn next',
    ],
    steps: [
      {
        say: "A project that stops at 'it worked once' is half finished. Today you make the gain last, write it up and learn to tell it truthfully.",
        board: {
          title: 'Finish and Show',
          lines: [
            'Control: make the gain last',
            'The one-page report',
            'A résumé line and an interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: "The last letter of DMAIC is Control. Without it, old habits creep back. You make the improvement the new standard and keep watching.",
        board: {
          title: 'Control for a personal project',
          lines: [
            'Write the new method in three lines',
            'Keep charting each run against the frozen limits',
            'Say what counts as a signal: a point out, 8 on one side',
            'Say what you will do if it signals',
            'Review the chart in two weeks',
          ],
        },
      },
      { say: "Maya's three lines: do one warm-up sentence first; use the stopwatch method; log the time. And a signal means going back to find what changed." },
      {
        say: "Now the report. Use the page from lesson twelve: the answer first, the evidence, the cause, the action and the next step. Here is Maya's.",
        board: {
          title: "Maya's one page",
          lines: [
            'Answer: a warm-up cut my typing time 13.5%, to 34.6 s',
            'Evidence: 20-run baseline chart, 8-run 2×2, 5 confirmation runs',
            'Cause: warm-up effect −6.0 s (6× its noise); music: none seen',
            'Action: keep the warm-up; chart weekly',
            'Limits: one person, one task, small sample',
          ],
        },
      },
      { say: "Notice the last line. A good report says what it cannot show. Readers trust a page that names its own limits." },
      {
        check: {
          ask: 'Which belongs on the one page?',
          replies: ['One clear chart, key numbers, the study\'s limits and the next step', 'Every reading in a long table with no summary', 'Only the good results', 'A list of all the statistics terms you used'],
          right: 0,
          why: 'One clear chart and a few numbers serve the reader. Hiding the bad runs breaks the honesty rule, and a table with no summary makes the reader do your job.',
        },
      },
      {
        say: "Next, turn it into a résumé line. A good line has a verb, what you did, how you did it and the result with a number. Copy the pattern.",
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + method + result',
            'Cut my 25-word typing time 13.5% (40 s to 34.6 s) by',
            'running a randomized 2×2 experiment, after charting',
            'a 20-run baseline on an individuals control chart.',
            'Label it: personal project',
          ],
        },
      },
      { say: "Be truthful. It was a personal project, with one person and a small sample, and you say so. Employers value honest scale more than inflated claims." },
      {
        check: {
          ask: 'Which résumé line is the most honest and the most useful?',
          replies: ['Personal project: cut my typing time 13.5% with a control chart and a randomized 2×2 test.', 'Responsible for process improvement at scale.', 'Used Six Sigma to transform productivity.', 'Helped with a quality project.'],
          right: 0,
          why: 'It has a verb, a number, a named method and it labels itself as a personal project. The others are vague or claim more than was done.',
        },
      },
      {
        say: "For an interview, tell it as a story. The usual frame is situation, task, action, result. Keep it to about a minute.",
        board: {
          title: 'The story in four beats',
          lines: [
            'Situation: my typing felt slow and I never measured it',
            'Task: cut the time below 35 seconds, with data',
            'Action: baseline chart, randomized 2×2, confirmation runs',
            'Result: 13.5% faster; music did nothing; what I would repeat',
          ],
        },
      },
      { say: "End with what you would do next or differently. 'I would test on a second person' is a strong answer, because it shows you understand the limits." },
      { pause: "Any questions about the page, the résumé line or the story? Then Rahul will play interviewer for a minute." },
      {
        check: {
          ask: 'In the interview you are asked what you would change. Which answer is strongest?',
          replies: ['I would use more runs and a second person, because eight runs can mislead', 'Nothing; it was perfect', 'I would have started earlier', 'I do not remember'],
          right: 0,
          why: 'It names a real limit of the design and a specific fix. It shows you understand why results can mislead, which is the point of the whole class.',
        },
      },
      {
        lab: {
          title: 'A mock interview',
          at: 1,
          intro: "Come to the furnace. Rahul, who is interviewing for an internship, will practice telling a process story. Listen as an interviewer would.",
          steps: [
            {
              do: 'Hear the first answer',
              see: 'Rahul says, "I worked on improving a process and the results were great. I used a lot of statistics." He stops.',
            },
            {
              do: 'Judge it',
              ask: 'What is missing from that answer?',
              replies: ['The situation, what he did, and the numbers', 'More statistics terms', 'A longer pause'],
              right: 0,
              why: 'An interviewer cannot picture it. A story needs a situation, an action and a result with a number.',
            },
            {
              do: 'Hear the second answer',
              see: 'Rahul tries again: "I timed my reactor drains, charted them, and found one clump caused the slow runs. After fixing it, times fell 12%, and the chart stayed in control for three weeks."',
            },
            {
              do: 'Judge it again',
              ask: 'What makes the second answer strong?',
              replies: ['Specific action, a number and a check that it lasted', 'It sounds confident', 'It is shorter'],
              right: 0,
              why: 'It names the cause he found, gives a size, and shows the gain was checked over time. Specific beats confident.',
            },
          ],
          record: 'In your own words: the four beats of your own project story, in one line each.',
          after: 'Good. A real story with real numbers beats the best adjectives.',
        },
      },
      {
        solve: {
          title: 'The percent saved',
          prompt: 'Your task took 42.0 seconds on average before the change and 36.0 seconds after. By what percent did it fall? Give one decimal.',
          answer: 14.3,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The drop is 42.0 − 36.0 = 6.0 seconds.',
            'Divide by the starting time, 42.0.',
          ],
          solution: '6.0 ÷ 42.0 = 0.1429, so the time fell by 14.3 percent.',
        },
      },
      {
        solve: {
          title: 'What it adds up to',
          prompt: 'A change saves 5 seconds on a task you do 30 times a day. How many hours does that save in a year of 365 days? Give one decimal.',
          answer: 15.2,
          tolerance: 0.1,
          unit: 'hours',
          hints: [
            '5 × 30 = 150 seconds a day, which is 2.5 minutes.',
            '2.5 × 365 = 912.5 minutes. Divide by 60.',
          ],
          solution: '150 seconds a day = 2.5 minutes. 2.5 × 365 = 912.5 minutes = 15.2 hours a year.',
          after: 'Small gains repeated many times become real time, and that is why companies chase them.',
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet of 20 to 45 words: a verb, what you did, the method, and the result with a number. Mark it as a personal project.',
          starter: 'Responsible for helping with some quality stuff.',
          tests: [
            { name: '20 to 45 words', words: [20, 45] },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Names a method', uses: 'control chart|experiment|baseline|factorial|Pareto|gauge', flags: 'i' },
            { name: 'Marks it as a personal project', uses: 'personal project', flags: 'i' },
            { name: 'Avoids empty phrases', lacks: 'responsible for|helped with|stuff|synergy', flags: 'i' },
            { name: 'Is one sentence or fragment', sentences: [1, 2] },
          ],
          hints: [
            'Start with a strong verb such as cut, raised, reduced or tested.',
            'Add the number, then how you did it, then label it as a personal project.',
          ],
          solution: 'Personal project: cut my typing time on a 25-word sentence by 13.5%, from 40 to 34.6 seconds, by running a randomized 2×2 experiment and confirming it against a 20-run baseline control chart.',
          review: 'The professor looks for a verb, a number, a named method and an honest label, in about one line.',
          after: 'Put that on your résumé and be ready to tell the story behind it.',
        },
      },
      {
        explain: {
          ask: 'Tell the story of your project in three sentences, as you would to an interviewer.',
          look: ['measured', 'baseline', 'experiment', 'result', 'chart'],
          model: 'I wanted to cut the time it takes me to type a sentence, so I measured it and charted twenty baseline runs. Then I ran a randomized two-by-two experiment and confirmed the best setting, which cut my time by about 13 percent. I would repeat it with more runs and another person.',
        },
      },
      { say: "Where next? Learn a stats tool: Excel first, then Minitab or JMP, and R or Python when you want to script it." },
      { say: "Read Montgomery's Introduction to Statistical Quality Control, Wheeler's Understanding Variation, and the free NIST handbook of statistical methods." },
      { say: "ASQ offers certifications like Six Sigma Green Belt and Certified Quality Engineer. Check ASQ's current rules, and keep this project handy." },
    ],
    recap: [
      'Control makes the gain last: write the new method, keep charting against frozen limits and set a rule for what counts as a signal.',
      'A one-page report leads with the answer, shows one chart and key numbers, and names its own limits.',
      'A résumé line has a verb, what you did, the method and a number, and it honestly says personal project.',
      'Tell the project as situation, task, action and result, and end with what you would do differently.',
    ],
    words: [
      { term: 'control plan', means: 'the written method and monitoring that keep an improvement in place' },
      { term: 'portfolio', means: 'a small collection of your work, to show to employers' },
      { term: 'STAR story', means: 'situation, task, action, result: a frame for telling what you did' },
      { term: 'Six Sigma Green Belt', means: 'a certification in the Six Sigma method, offered by groups such as ASQ' },
      { term: 'limitations', means: 'what a study cannot show, stated honestly in the report' },
    ],
    homework: {
      deed: 'Finish your project: write the report, a résumé line and show it to one person',
      how: '1. Write your new method in three lines and set a signal rule. 2. Make a one-page report: the answer first, one chart, the key numbers with units, the cause, your action and the limits of your study. 3. Write one résumé bullet of 20 to 45 words with a verb, the method, a number and the words personal project. 4. Write your four-beat story in one line each. 5. Show the page to one person and ask what was unclear. 6. Save the page, the data sheet and the bullet together as your portfolio piece.',
      link: 'https://www.itl.nist.gov/div898/handbook/',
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
  {
    ask: 'A gauge study finds repeatability (EV) of 0.03 mm and reproducibility (AV) of 0.04 mm. What is the combined gauge R&R?',
    replies: ['0.07 mm', '0.05 mm', '0.035 mm', '0.0025 mm'],
    right: 1,
    why: 'Variances add: 0.03² + 0.04² = 0.0009 + 0.0016 = 0.0025, and the square root is 0.05. Adding the standard deviations directly gives the wrong answer, 0.07.',
  },
  {
    ask: 'A line has p-bar = 0.10 and checks 100 units a sample. What is the upper control limit of its p chart?',
    replies: ['13%', '10.9%', '19%', '30%'],
    right: 2,
    why: 'sigma = sqrt(0.10 × 0.90 ÷ 100) = 0.03, so three sigma is 0.09. UCL = 0.10 + 0.09 = 0.19, or 19%.',
  },
  {
    ask: 'A part has only an upper spec limit of 50. The process is stable with mean 44 and sigma 2. What is Cpk?',
    replies: ['1.00', '0.33', '3.00', '2.00'],
    right: 0,
    why: 'With one limit, Cpk = (USL − mean) ÷ 3 sigma = 6 ÷ 6 = 1.00. Forgetting the 3 would give 3.00.',
  },
  {
    ask: 'In a replicated experiment an effect is +3.0 and its standard error is 1.5. The cutoff is about 2.8. How should you read it?',
    replies: ['As real, because it is positive', 'As exactly zero, because it is small', 'As an improvement worth reporting at once', 'As not yet clear: the ratio is 2.0, so replicate more'],
    right: 3,
    why: 'A ratio of 2.0 is below the cutoff, so luck could explain it. More replicates shrink the error, and then the picture clears.',
  },
  {
    ask: 'A supplier reports Cp = 1.6 but Cpk = 0.6 for a shaft diameter. What should you ask for?',
    replies: ['That the process be re-centered, since the spread is already good', 'A new machine, because the spread is too wide', 'A wider tolerance from the customer', 'A hundred percent inspection of every shaft forever'],
    right: 0,
    why: 'Cp says the spread would fit. The much lower Cpk says the mean sits near one limit. Re-centering is usually a setting, far cheaper than a machine.',
  },
  {
    ask: 'Three problems: A happens 200 times at $2 each, B happens 5 times at $300 each, C happens 40 times at $20 each. Which comes first in a Pareto by cost?',
    replies: ['A, since it is the most frequent', 'B, at $1,500 in all', 'C, at $800 in all', 'They cost about the same'],
    right: 1,
    why: 'A costs $400, B $1,500 and C $800. A cost Pareto ranks by money, so the rare, expensive problem comes first.',
  },
  {
    ask: 'A sampling plan draws n = 10 and accepts only with 0 defective. The lot is truly 10% defective. About what chance is it accepted?',
    replies: ['10%', '65%', '90%', '35%'],
    right: 3,
    why: 'All ten must be good: 0.9^10 = 0.349, about 35%. Even a 10%-defective lot slips through about a third of the time.',
  },
  {
    ask: 'Single readings have mean 20.0 and an average moving range of 1.5. What is the upper limit of the individuals chart?',
    replies: ['21.5', '27.0', '23.99', '24.5'],
    right: 2,
    why: 'UCL = mean + 2.66 × MR-bar = 20.0 + 3.99 = 23.99. Using 3 instead of 2.66 would give 24.5.',
  },
  {
    ask: 'In your personal project, the baseline times slide steadily from 45 s to 36 s as you get used to the task. What should you do?',
    replies: ['Practice more until the times level off, then take a fresh baseline', 'Take the last value, 36 s, as the baseline', 'Average all twenty and start the experiment at once', 'Delete the first ten runs and say nothing'],
    right: 0,
    why: 'A steady slide is learning. A baseline must show only common-cause scatter, so practice until it is flat. Deleting runs silently hides what happened.',
  },
  {
    ask: 'In your 2 by 2 project, one setting gave the best result across the eight runs. What is the right next step before adopting it?',
    replies: ['Adopt it at once; eight runs are plenty', 'Throw away the baseline, since it is no longer needed', 'Report it as proven to your whole class', 'Run it a few more times as a confirmation and chart them against the baseline'],
    right: 3,
    why: 'Eight runs can show a lucky pattern. Fresh runs at the winning setting check that it repeats, and charting them against the baseline limits shows whether the change is real.',
  },
];

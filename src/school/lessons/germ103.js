// GERM 103 — Getting Things Done. Professor Henrike Tiedemann, the Linden Room,
// the German House (Manytongues, the Language Campus). The room speaks de-DE.
// The third German class: shopping and paying (prices, quantities, the numbers
// past a hundred), asking the way with the dative case, plans and invitations
// (the present with a time word, ordinals and dates), and the modal verbs that
// send the second verb to the end. The stations: the demonstration table (0),
// the bakery counter with Frau Meinert (1), the ticket window with Herr
// Petersen (2).
//
// Pronunciation lines ("say") follow GERM 101: stressed syllable in capitals,
// ah eh ee oh oo for the vowels, "uh" for the weak final -e and -er, hh for the
// soft ch of "ich", kh for the hard ch of "Bach", EW for ü and UH for ö (an
// honest approximation: round your lips). The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ103-1',
    title: 'Einkaufen: was kostet das? and big numbers',
    minutes: 14,
    goals: [
      'Ask what something costs and understand the price you hear',
      'Say and read numbers from 100 to 1,000 and beyond',
      'Order by weight and quantity, and pay in cash or by card',
    ],
    steps: [
      {
        say: 'Guten Tag! Today is a day of errands: the bakery, the market, the cash desk. By the end you can buy things and understand the price.',
        board: {
          title: 'GERM 103 · Lesson 1: Einkaufen',
          lines: [
            'Was kostet das? Prices in euros and cents',
            'The big numbers: hundert, tausend',
            'Quantities: ein Kilo, ein Liter, eine Flasche',
            'Paying: bar oder mit Karte?',
          ],
        },
      },
      { say: 'You already know zero to a hundred and the bakery from last class. Frau Meinert is waiting at her counter, so let us put that to work.' },
      {
        say: 'First the question every shopper asks: how much is it? One thing costs, many things cost. The verb follows the thing.',
        board: {
          title: 'Was kostet das?',
          lines: [
            'Was kostet das? — How much is that? (one thing)',
            'Was kosten die Brötchen? — (more than one)',
            'Wie viel kostet das zusammen? — How much in all?',
            'Das kostet … Euro. · Das macht … Euro.',
            'kostet = one thing · kosten = several things',
          ],
        },
      },
      { phrase: { text: 'Was kostet das?', say: 'vahs KOS-tet dahs', means: 'How much is that?' } },
      { phrase: { text: 'Was kosten die Brötchen?', say: 'vahs KOS-ten dee BRUHT-hhen', means: 'How much are the rolls?' } },
      { speak: { text: 'Was kostet das?', say: 'vahs KOS-tet dahs', means: 'How much is that?' } },
      {
        check: {
          ask: 'You point at one loaf of bread. Which question is right?',
          replies: ['Was kosten das Brot?', 'Was kostet das Brot?', 'Was kostet die Brot?'],
          right: 1,
          why: 'One loaf means one thing, so the verb is kostet. Brot is das Brot, so the article is das. Kosten is for several things, like die Brötchen.',
        },
      },
      {
        say: 'Now the answer. A price is said as euros, then cents. 3,50 € is “three euros fifty.” You skip the word Cent when it comes after Euro.',
        board: {
          title: 'Prices',
          lines: [
            '3,50 € = drei Euro fünfzig',
            '0,80 € = achtzig Cent',
            '2,05 € = zwei Euro fünf',
            'After a number: zwei Euro, fünfzig Cent — never -s',
            'Comma = decimal: 3,50 · dot = thousands: 1.200 €',
          ],
        },
      },
      { phrase: { text: 'Das macht drei Euro fünfzig.', say: 'dahs mahkht dry OY-roh FEWNF-tsikh', means: 'That comes to 3.50 euros.' } },
      { speak: { text: 'Das macht drei Euro fünfzig.', say: 'dahs mahkht dry OY-roh FEWNF-tsikh', means: 'That comes to 3.50 euros.' } },
      { say: 'Watch the comma. German puts a comma where English has a decimal point, and a dot where English has a comma. So 1.200 € is twelve hundred euros.' },
      {
        check: {
          ask: 'The sign says 2,05 €. How do you say it?',
          replies: ['zwei Euro fünfzig', 'zwanzig Euro fünf', 'zwei Euro fünf'],
          right: 2,
          why: 'The comma splits euros from cents: two euros and five cents, zwei Euro fünf. Zwei Euro fünfzig would be 2,50 €.',
        },
      },
      {
        say: 'Prices climb past a hundred fast, so learn the big numbers. They are built like the numbers you know, and written as one word.',
        board: {
          title: 'Hundreds and thousands',
          lines: [
            '100 hundert · 101 hunderteins · 110 hundertzehn',
            '200 zweihundert · 350 dreihundertfünfzig',
            '375 dreihundertfünfundsiebzig',
            '1.000 tausend · 2.400 zweitausendvierhundert',
            'Usually no “und” after hundert or tausend; only in 21–99',
          ],
        },
      },
      { say: 'Say 375 from left to right: three hundred, then five-and-seventy. The old ones-first order is still inside the last two digits.' },
      { phrase: { text: 'hundert, zweihundert, dreihundert', say: 'HOON-dert, TSVY-hoon-dert, DRY-hoon-dert', means: '100, 200, 300' } },
      { phrase: { text: 'tausend, zweitausendvierhundert', say: 'TOW-zent, TSVY-tow-zent-FEER-hoon-dert', means: '1,000; 2,400' } },
      { speak: { text: 'dreihundertfünfundsiebzig', say: 'DRY-hoon-dert-FEWNF-oont-ZEEP-tsikh', means: '375' } },
      {
        say: 'Now how much of a thing. Weights, volumes and containers all work the same: the amount, then the thing. No word for “of.”',
        board: {
          title: 'Quantities',
          lines: [
            'ein Kilo Äpfel — a kilo of apples',
            'ein Pfund Butter — half a kilo (500 g)',
            'zweihundert Gramm Käse · ein Liter Milch',
            'eine Flasche Wasser · ein Stück Kuchen',
            'No “of”: the thing follows the amount directly',
          ],
        },
      },
      { say: 'After a number, measures stay singular: zwei Kilo, drei Liter. A container like Flasche is a feminine noun, so it takes a plural: zwei Flaschen.' },
      { phrase: { text: 'Ein Kilo Äpfel, bitte.', say: 'ine KEE-loh EP-fel, BIT-tuh', means: 'A kilo of apples, please.' } },
      { phrase: { text: 'Zweihundert Gramm Käse, bitte.', say: 'TSVY-hoon-dert GRAHM KAY-zuh, BIT-tuh', means: 'Two hundred grams of cheese, please.' } },
      { speak: { text: 'Zwei Kilo Äpfel, bitte.', say: 'tsvy KEE-loh EP-fel, BIT-tuh', means: 'Two kilos of apples, please.' } },
      {
        check: {
          ask: 'Which is right for “a liter of milk”?',
          replies: ['ein Liter Milch', 'ein Liter von Milch', 'ein Liters Milch'],
          right: 0,
          why: 'The amount comes straight before the thing: ein Liter Milch. German uses no “of” here, and Liter does not take an -s.',
        },
      },
      {
        say: 'Last, the checkout. The cashier asks whether anything else is wanted, then how you pay.',
        board: {
          title: 'Paying',
          lines: [
            'Sonst noch etwas? — Anything else?',
            'Nein, das ist alles, danke. — No, that is all.',
            'Bar oder mit Karte? — Cash or card?',
            'Stimmt so. — Keep the change.',
            'Hier, bitte. · Danke, schönen Tag noch!',
          ],
        },
      },
      { say: 'Cash is still common in Germany, and many small shops take no card, so ask first. Most plastic bottles and cans also carry a deposit, the Pfand.' },
      { phrase: { text: 'Bar oder mit Karte?', say: 'BAR OH-duh mit KAR-tuh', means: 'Cash or card?' } },
      { speak: { text: 'Mit Karte, bitte.', say: 'mit KAR-tuh, BIT-tuh', means: 'By card, please.' } },
      {
        lab: {
          title: 'At the bakery counter',
          at: 1,
          intro: 'Come over to the bakery counter. Frau Meinert has her price board up. Buy four rolls and pay.',
          steps: [
            { do: 'Read the price board', see: 'Brötchen 0,60 €. Laugenbrezel (a lye pretzel) 1,20 €. Roggenbrot (rye bread) 3,40 €. Käsekuchen 2,80 € das Stück.' },
            {
              do: 'Ask the price of one pretzel',
              ask: 'Which question do you ask?',
              replies: ['Was kostet die Brezel?', 'Was kosten die Brezel?', 'Wie kostet die Brezel?'],
              right: 0,
              why: 'One pretzel is one thing: kostet. Brezel is feminine, so die Brezel. The question word is was, not wie.',
            },
            { do: 'Order four rolls', see: 'You say: “Vier Brötchen, bitte.” Frau Meinert counts them into a paper bag: eins, zwei, drei, vier.' },
            {
              do: 'She says: “Zwei Euro vierzig.”',
              ask: 'What do four rolls cost?',
              replies: ['2,04 €', '2,40 €', '4,20 €'],
              right: 1,
              why: 'Zwei Euro vierzig is 2,40 €: four rolls at 0,60 € each. The lookalike 2,04 € would be zwei Euro vier.',
            },
            {
              do: 'Hand over a five-euro note',
              ask: 'She asks: “Bar oder mit Karte?” What do you say?',
              replies: ['Bar, bitte.', 'Mit Karte, bitte.'],
              right: 0,
              why: 'You are paying with a banknote, so it is cash: bar. She gives you zwei Euro sechzig back, and you say “Danke, schönen Tag!”',
            },
          ],
          record: 'Write the price of three things you bought this week, in German words: for example 2,40 € is zwei Euro vierzig.',
          after: 'Genau! That is a whole shopping trip in German. Prices are the numbers you will use most.',
        },
      },
      { say: 'Let us work one together. Two pretzels at 1,20 € come to 2,40 €. Add a 3,40 € loaf: 5,80 €, fünf Euro achtzig. Now you try one.' },
      {
        solve: {
          title: 'The bakery total',
          prompt: 'Frau Meinert sells a Roggenbrot for 3,40 € and rolls for 0,60 € each. You buy one loaf and five rolls. How many euros is the total?',
          answer: 6.4,
          tolerance: 0.01,
          unit: 'euros',
          accept: ['6,40'],
          hints: [
            'First find the price of the five rolls: five times 0,60.',
            'Five rolls cost 3,00 €. Now add the loaf at 3,40 €.',
            'Three euros plus 3,40 € is 6,40 €, sechs Euro vierzig.',
          ],
          solution: 'Five rolls: 5 × 0,60 = 3,00 €. Add the loaf: 3,40 + 3,00 = 6,40 €. Frau Meinert says: “Das macht sechs Euro vierzig.”',
          after: 'Sechs Euro vierzig. If you can add it in euros, you can pay for it in German.',
        },
      },
      { translate: { ask: 'Write in German: How much is the bread?', accept: ['Was kostet das Brot?', 'was kostet das brot', 'wie viel kostet das brot', 'wieviel kostet das brot'], hint: 'Was … das Brot? One thing, so which verb ending?' } },
      { translate: { ask: 'Write in German: 250 grams of cheese', accept: ['zweihundertfünfzig Gramm Käse', 'zweihundertfünfzig gramm käse', 'zweihundertfünfzig gramm käse bitte', '250 gramm käse', '250 gramm käse bitte'], hint: 'One word for 250. Then Gramm, then the thing.' } },
      {
        listen: {
          text: 'Das macht neun Euro neunzig.',
          ask: 'How much does she want?',
          replies: ['9,09 €', '19,90 €', '9,90 €'],
          right: 2,
          why: 'Neun Euro neunzig: nine euros and ninety cents, 9,90 €. Listen for the pair of nines, then the cents.',
        },
      },
      { note: { prompt: 'Write the numbers 150, 480 and 1.250 in German words, then say them aloud.', example: 'hundertfünfzig, vierhundertachtzig, tausendzweihundertfünfzig' } },
      { pause: 'Fragen? Any questions about prices or the big numbers? Ask me. Hold V to talk, or type it.' },
      { say: 'Next time we ask the way to the bakery, the post office and the station, and the articles change shape. Practice your prices until then.' },
    ],
    recap: [
      'Was kostet das? for one thing, Was kosten die …? for several. Das macht … Euro gives the total.',
      '3,50 € is drei Euro fünfzig. A comma splits euros from cents; Euro and Cent take no -s after a number.',
      '100 hundert, 200 zweihundert, 1.000 tausend. Written as one word, usually with no und after the hundred.',
      'Amount, then thing, no “of”: ein Kilo Äpfel. Pay with Bar oder mit Karte? and Stimmt so.',
    ],
    words: [
      { term: 'Was kostet das?', means: 'how much is that?', say: 'vahs KOS-tet dahs' },
      { term: 'Das macht … Euro', means: 'that comes to … euros', say: 'dahs mahkht … OY-roh' },
      { term: 'hundert', means: 'one hundred', say: 'HOON-dert' },
      { term: 'tausend', means: 'one thousand', say: 'TOW-zent' },
      { term: 'das Kilo', means: 'kilo (kilogram)', say: 'dahs KEE-loh' },
      { term: 'das Pfund', means: 'pound (500 grams)', say: 'dahs PFOONT' },
      { term: 'die Flasche', means: 'bottle', say: 'dee FLAH-shuh' },
      { term: 'bar', means: 'in cash', say: 'BAR' },
      { term: 'die Karte', means: 'card', say: 'dee KAR-tuh' },
      { term: 'Sonst noch etwas?', means: 'anything else?', say: 'zonst nokh ET-vahs' },
      { term: 'Stimmt so.', means: 'keep the change', say: 'shtimt ZOH' },
      { term: 'der Käse', means: 'cheese', say: 'dair KAY-zuh' },
    ],
    homework: {
      deed: 'Price five things in German from a supermarket flyer',
      how: 'Find a German supermarket’s weekly flyer online (Aldi, Lidl and Rewe all post one). Pick five products and write each price as words, for example 1,99 € is ein Euro neunundneunzig. Then say the five prices aloud as if you were reading them to a friend.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ103-2',
    title: 'Wo ist…? Directions and the dative case',
    minutes: 14,
    goals: [
      'Ask where a place is and understand the directions you are given',
      'Use the dative articles dem, der, den after mit, zu, von and others',
      'Say where something is with neben, vor, hinter and zwischen',
    ],
    steps: [
      {
        say: 'Guten Tag! A town is easy to cross if you can ask the way. Today you learn the questions, the directions and one new case.',
        board: {
          title: 'GERM 103 · Lesson 2: Wo ist…?',
          lines: [
            'Asking where a place is',
            'Links, rechts, geradeaus: following directions',
            'The dative case: dem, der, den',
            'Where things stand: neben, hinter, zwischen',
          ],
        },
      },
      { say: 'Start with manners. A stranger gets a polite opening: Entschuldigung, which means excuse me. Then the question.' },
      {
        say: 'Here are the places you need most. Learn each noun with its article, because the article will matter in a moment.',
        board: {
          title: 'Places in town',
          lines: [
            'der Bahnhof · der Supermarkt · der Park',
            'die Post · die Bank · die Apotheke · die Kirche',
            'das Rathaus · das Krankenhaus · das Café',
            'Wo ist die Post? — Where is the post office?',
            'Gibt es hier eine Bank? — Is there a bank here?',
          ],
        },
      },
      { phrase: { text: 'Entschuldigung, wo ist die Post?', say: 'ent-SHOOL-di-goong, voh ist dee POST', means: 'Excuse me, where is the post office?' } },
      { say: 'Es gibt, there is, always takes the accusative. That is why it is eine Apotheke and einen Park. You met the accusative in GERM 102.' },
      { phrase: { text: 'Gibt es hier eine Apotheke?', say: 'gipt es HEER INE-uh ah-poh-TAY-kuh', means: 'Is there a pharmacy here?' } },
      { speak: { text: 'Entschuldigung, wo ist die Post?', say: 'ent-SHOOL-di-goong, voh ist dee POST', means: 'Excuse me, where is the post office?' } },
      {
        say: 'Now the answer. People give directions with a few small words. Learn these, and you can follow nearly any set of directions.',
        board: {
          title: 'Directions',
          lines: [
            'geradeaus — straight ahead',
            'links · rechts — left · right',
            'die erste Straße links — the first street on the left',
            'an der Ampel · an der Kreuzung — at the light · crossing',
            'Gehen Sie … · Nehmen Sie … — Go … · Take …',
          ],
        },
      },
      { say: 'Gehen Sie is a polite command: the verb first, then Sie. Erste and zweite mean first and second. The next lesson explains them.' },
      { phrase: { text: 'Gehen Sie geradeaus.', say: 'GAY-en zee guh-RAH-duh-ows', means: 'Go straight ahead.' } },
      { phrase: { text: 'Nehmen Sie die zweite Straße rechts.', say: 'NAY-men zee dee TSVY-tuh SHTRAH-suh REHHTS', means: 'Take the second street on the right.' } },
      {
        check: {
          ask: 'You hear: “Die erste Straße rechts.” Which turn is it?',
          replies: ['The second street on the left', 'The first street on the right', 'The first street on the left'],
          right: 1,
          why: 'Erste is first and rechts is right: the first street on the right. Links would be left, and zweite would be second.',
        },
      },
      {
        say: 'Here is the new thing. You know the nominative, for the subject, and the accusative, for the thing acted on. The third case is the dative.',
        board: {
          title: 'The dative articles',
          lines: [
            'der → dem   masculine   mit dem Bus',
            'die → der   feminine    mit der Bahn',
            'das → dem   neuter      mit dem Auto',
            'die → den + n   plural  mit den Freunden',
            'ein → einem · eine → einer · ein → einem',
          ],
        },
      },
      { say: 'Masculine and neuter share dem. Feminine becomes der. Plural becomes den, and the noun adds an n unless it already ends in one: den Kindern.' },
      {
        say: 'Some words always call for the dative. A rhyme for the classics: aus, bei, mit, nach, seit, von, zu. Learn them, and the dative follows them.',
        board: {
          title: 'Always dative',
          lines: [
            'mit — with, by: mit dem Bus · nach — to a city: nach Berlin',
            'von — from: vom Bahnhof · zu — to: zur Post',
            'bei — at (someone’s): beim Bäcker · aus — out of: aus dem Haus',
            'zum = zu dem · zur = zu der · beim · vom · im · am',
            'aus, bei, mit, nach, seit, von, zu',
          ],
        },
      },
      { phrase: { text: 'Wie komme ich zum Bahnhof?', say: 'vee KOM-muh ihh tsoom BAHN-hohf', means: 'How do I get to the station?' } },
      { phrase: { text: 'Ich fahre mit dem Bus.', say: 'ihh FAH-ruh mit daym BOOS', means: 'I am going by bus.' } },
      { speak: { text: 'Wie komme ich zum Bahnhof?', say: 'vee KOM-muh ihh tsoom BAHN-hohf', means: 'How do I get to the station?' } },
      {
        check: {
          ask: 'Complete: “Wie komme ich ___ Apotheke?”',
          replies: ['zum', 'zu die', 'zur'],
          right: 2,
          why: 'Zu always takes the dative. Apotheke is feminine, so zu der, which joins to zur. Zum is for masculine and neuter nouns.',
        },
      },
      {
        say: 'One more group. These small words say where something is. When the question is wo, where, the answer takes the dative.',
        board: {
          title: 'Where things stand',
          lines: [
            'neben — next to · vor — in front of · hinter — behind',
            'zwischen — between · gegenüber (von) — across from',
            'in — in · an — at, on the edge · auf — on top of',
            'Die Post ist neben der Bank.',
            'Der Park ist hinter dem Rathaus.',
          ],
        },
      },
      { say: 'Most of these can also take the accusative, when something moves toward a place. That is for GERM 104. Today they only answer wo, so the dative.' },
      { phrase: { text: 'Die Post ist neben der Bank.', say: 'dee POST ist NAY-ben dair BAHNK', means: 'The post office is next to the bank.' } },
      { phrase: { text: 'Der Park ist hinter dem Rathaus.', say: 'dair PARK ist HIN-tuh daym RAHT-hows', means: 'The park is behind the town hall.' } },
      { speak: { text: 'Das Café ist zwischen der Bank und der Apotheke.', say: 'dahs kah-FAY ist TSVISH-en dair BAHNK oont dair ah-poh-TAY-kuh', means: 'The café is between the bank and the pharmacy.' } },
      {
        check: {
          ask: 'Complete: “Die Apotheke ist neben ___ Rathaus.”',
          replies: ['dem', 'der', 'den'],
          right: 0,
          why: 'Neben with wo takes the dative. Rathaus is neuter, and the dative of das is dem. Der would be right for a feminine noun.',
        },
      },
      {
        lab: {
          title: 'Reading the wall map',
          at: 0,
          intro: 'Come over to the demonstration table. The wall map shows a small town. Find your way from the station with me.',
          steps: [
            { do: 'Find the Bahnhof on the map', see: 'It stands at the bottom. Bahnhofstraße runs straight north from its front door. On the right stand the Bank, then the Café, then the Apotheke. The Post and the Park are on the left.' },
            { do: 'Trace the way to the Apotheke', see: 'Straight ahead on Bahnhofstraße: “Gehen Sie geradeaus.” The Apotheke is the third building on the right, neben dem Café.' },
            {
              do: 'Place the Café on the street',
              ask: 'The Café stands between the Bank and the Apotheke. What do you say?',
              replies: ['Das Café ist zwischen die Bank und die Apotheke.', 'Das Café ist zwischen der Bank und der Apotheke.', 'Das Café ist zwischen dem Bank und dem Apotheke.'],
              right: 1,
              why: 'Zwischen with wo takes the dative, and both nouns are feminine, so der Bank and der Apotheke. Feminine dative is der.',
            },
            {
              do: 'Find the Park on the left side',
              ask: 'The Park lies behind the Post. How do you say it?',
              replies: ['Der Park ist hinter der Post.', 'Der Park ist hinter die Post.', 'Der Park ist hinter dem Post.'],
              right: 0,
              why: 'Die Post is feminine and hinter answers wo, so the dative: hinter der Post. Dem would be for a masculine or neuter noun.',
            },
            { do: 'Give the whole route aloud', see: 'You say: “Gehen Sie geradeaus. Die Apotheke ist rechts, neben dem Café.” Professor Tiedemann nods. “Genau. Kurz und klar.” Short and clear.' },
          ],
          record: 'Draw a small map of your own street and describe three places on it with neben, vor or hinter.',
          after: 'Sehr gut! You gave directions in German and the dative came out right. Keep looking at the article before you speak.',
        },
      },
      { translate: { ask: 'Write in German: The post office is next to the bank.', accept: ['Die Post ist neben der Bank.', 'die post ist neben der bank', 'die post ist neben der bank.'], hint: 'Neben takes the dative. Bank is feminine.' } },
      { translate: { ask: 'Write in German: I am going by bus.', accept: ['Ich fahre mit dem Bus.', 'ich fahre mit dem bus', 'ich fahre mit dem bus.'], hint: 'Mit always takes the dative. Bus is masculine.' } },
      {
        listen: {
          text: 'Gehen Sie geradeaus und dann die zweite Straße links.',
          ask: 'Where do you turn?',
          replies: ['The second street on the left', 'The first street on the right', 'The second street on the right'],
          right: 0,
          why: 'Zweite is second and links is left: after going straight, take the second street on the left.',
        },
      },
      { note: { prompt: 'Write one phrase with mit dem, one with mit der and one with zu der or zur, each with a noun you know.', example: 'mit dem Bus · mit der Bahn · zur Bank' } },
      { pause: 'Fragen? Any questions about the dative, or about directions? Ask me. Hold V to talk, or type it.' },
      { say: 'German towns reward the lost. People will gladly point the way, so ask. Next time we turn all this into plans for the week and the weekend.' },
    ],
    recap: [
      'Ask: Entschuldigung, wo ist …? or Wie komme ich zum …? Answer with geradeaus, links, rechts and an der Ampel.',
      'The dative articles: der and das become dem, die becomes der, plural becomes den (and the noun adds n).',
      'Aus, bei, mit, nach, seit, von, zu always take the dative: mit dem Bus, zur Post, beim Bäcker.',
      'Neben, vor, hinter, zwischen, in, an and auf answer wo with the dative: neben der Bank.',
    ],
    words: [
      { term: 'Entschuldigung', means: 'excuse me', say: 'ent-SHOOL-di-goong' },
      { term: 'geradeaus', means: 'straight ahead', say: 'guh-RAH-duh-ows' },
      { term: 'links', means: 'left', say: 'LINKS' },
      { term: 'rechts', means: 'right', say: 'REHHTS' },
      { term: 'die Straße', means: 'street', say: 'dee SHTRAH-suh' },
      { term: 'die Ampel', means: 'traffic light', say: 'dee AHM-pel' },
      { term: 'die Kreuzung', means: 'intersection', say: 'dee KROY-tsoong' },
      { term: 'die Apotheke', means: 'pharmacy', say: 'dee ah-poh-TAY-kuh' },
      { term: 'das Rathaus', means: 'town hall', say: 'dahs RAHT-hows' },
      { term: 'neben', means: 'next to', say: 'NAY-ben' },
      { term: 'hinter', means: 'behind', say: 'HIN-tuh' },
      { term: 'zwischen', means: 'between', say: 'TSVISH-en' },
      { term: 'zum, zur', means: 'to the (zu dem, zu der)', say: 'TSOOM, TSOOR' },
    ],
    homework: {
      deed: 'Give German directions from your door to a place nearby',
      how: 'Pick a place within ten minutes’ walk of where you live: a shop, a park, a stop. Write four to six sentences of directions in German, as if to a stranger: Gehen Sie geradeaus, dann die erste Straße links, … Use at least two phrases with the dative. Read them aloud once.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ103-3',
    title: 'Am Samstag gehe ich…: plans, dates, invitations',
    minutes: 14,
    goals: [
      'Talk about plans using the present tense and a time word',
      'Say and read dates, using the ordinals and the months',
      'Invite someone, accept, or decline politely',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you make plans. You will say what you are doing on Saturday, give a date, and invite a friend along.',
        board: {
          title: 'GERM 103 · Lesson 3: Am Samstag gehe ich…',
          lines: [
            'Plans: the present tense and a time word',
            'The ordinals and the months: dates',
            'Inviting, accepting and declining',
            'Wann treffen wir uns? Fixing a time',
          ],
        },
      },
      { say: 'German has a pleasant shortcut. It has no separate future for everyday plans. You say the present and add a time word. “I go tomorrow” does the work.' },
      {
        say: 'The time word tells the listener when. Here are the ones you need most for the next few days.',
        board: {
          title: 'Time words',
          lines: [
            'heute — today · morgen — tomorrow',
            'übermorgen — the day after tomorrow',
            'heute Abend — this evening · am Wochenende — on the weekend',
            'am Samstag — on Saturday · nächste Woche — next week',
            'Morgen fahre ich nach Köln. — Tomorrow I am going to Cologne.',
          ],
        },
      },
      { phrase: { text: 'Morgen fahre ich nach Köln.', say: 'MOR-gen FAH-ruh ihh nahkh KUHLN', means: 'Tomorrow I am going to Cologne.' } },
      { say: 'Remember verb second from GERM 102. When the time word comes first, the verb stays second and the subject moves after it: Morgen fahre ich.' },
      {
        check: {
          ask: 'Which sentence is right for “Tomorrow I am going to Köln”?',
          replies: ['Morgen ich fahre nach Köln.', 'Ich morgen fahre nach Köln.', 'Morgen fahre ich nach Köln.'],
          right: 2,
          why: 'After the time word comes the verb, then the subject: Morgen fahre ich. Ich fahre morgen nach Köln is also right. The verb is always second.',
        },
      },
      {
        say: 'Now, what do people do on a Saturday? Here are some everyday plans. Ins Kino means to the cinema. Treat it as a set phrase for now.',
        board: {
          title: 'Plans: what you do',
          lines: [
            'ins Kino gehen · schwimmen gehen · einkaufen gehen',
            'nach Köln fahren · Freunde treffen',
            'meine Oma besuchen · Fußball spielen',
            'ins Kino = to the cinema (a set phrase for now)',
            'treffen: du triffst, er trifft · fahren: du fährst, er fährt',
          ],
        },
      },
      { say: 'Two of these verbs change their vowel for du and er: treffen becomes du triffst, and fahren becomes du fährst. Ich and wir stay regular.' },
      { phrase: { text: 'Am Samstag gehe ich ins Kino.', say: 'ahm ZAHMS-tahk GAY-uh ihh ins KEE-noh', means: 'On Saturday I am going to the cinema.' } },
      { speak: { text: 'Am Samstag gehe ich ins Kino.', say: 'ahm ZAHMS-tahk GAY-uh ihh ins KEE-noh', means: 'On Saturday I am going to the cinema.' } },
      {
        say: 'Dates need ordinals: first, second, third. Up to nineteen you add -te. From twenty you add -ste. Four of them are irregular.',
        board: {
          title: 'The ordinals',
          lines: [
            '1. erste · 2. zweite · 3. dritte · 4. vierte',
            '5. fünfte · 6. sechste · 7. siebte · 8. achte',
            '12. zwölfte · 19. neunzehnte',
            '20. zwanzigste · 21. einundzwanzigste · 30. dreißigste',
            'Irregular: erste, dritte, siebte, achte',
          ],
        },
      },
      { say: 'On a page, a number with a dot after it is an ordinal. So 5. Mai is der fünfte Mai, the fifth of May. Say the whole word aloud.' },
      {
        say: 'The months are masculine, and easy to guess from English. Austria often says Jänner for January.',
        board: {
          title: 'Dates and the months',
          lines: [
            'Januar · Februar · März · April · Mai · Juni',
            'Juli · August · September · Oktober · November · Dezember',
            'Heute ist der fünfte Mai. — Today is May 5th.',
            'am fünften Mai — on May 5th · im Mai — in May',
            'Written day first: 3.10. = the 3rd of October',
          ],
        },
      },
      { say: 'On a date, German adds -n to the ordinal: am fünften Mai. That is the dative. Am is an plus dem, so a masculine dative.' },
      { phrase: { text: 'Heute ist der fünfte Mai.', say: 'HOY-tuh ist dair FEWNF-tuh MY', means: 'Today is May 5th.' } },
      { speak: { text: 'Ich habe am zwölften Juni Geburtstag.', say: 'ihh HAH-buh ahm TSVUHLF-ten YOO-nee guh-BOORTS-tahk', means: 'My birthday is on June 12th.' } },
      {
        check: {
          ask: 'How do you say “on March 8th”?',
          replies: ['am achten März', 'am acht März', 'am achtten März'],
          right: 0,
          why: 'Eight is irregular: achte, with one t. After am the ending is -n: am achten März. Do not double the t.',
        },
      },
      {
        say: 'Now an invitation. Ask if your friend is free, then answer yes or no. Notice that German also says it nicely when it says no.',
        board: {
          title: 'Invitations',
          lines: [
            'Hast du am Samstag Zeit? — Are you free on Saturday?',
            'Ja, gern! · Klar! · Gute Idee! — Yes, gladly!',
            'Tut mir leid, ich habe keine Zeit. — Sorry, no time.',
            'Wann treffen wir uns? — When shall we meet?',
            'Um sieben, vor dem Kino. · Bis Samstag!',
          ],
        },
      },
      { say: 'Keine Zeit means no time. Kein is the “not a” word, the negative of ein, and it takes the same endings. You will use it a lot.' },
      { phrase: { text: 'Hast du am Samstag Zeit?', say: 'hahst doo ahm ZAHMS-tahk TSITE', means: 'Are you free on Saturday?' } },
      { phrase: { text: 'Ja, gern! Wann treffen wir uns?', say: 'yah, GAIRN! vahn TREF-fen veer OONS', means: 'Yes, gladly! When shall we meet?' } },
      { phrase: { text: 'Tut mir leid, ich habe keine Zeit.', say: 'toot meer LITE, ihh HAH-buh KINE-uh TSITE', means: 'I am sorry, I have no time.' } },
      { speak: { text: 'Ja, gern!', say: 'yah, GAIRN', means: 'Yes, gladly!' } },
      {
        check: {
          ask: 'German says “Ich fahre morgen nach Wien.” How does it show the future?',
          replies: ['It adds the helper verb will', 'It uses the present tense plus a time word', 'It uses a special future ending'],
          right: 1,
          why: 'Everyday plans use the present tense with a time word: morgen. German does have a future with werden, but the present is what people say.',
        },
      },
      {
        lab: {
          title: 'The calendar at the ticket window',
          at: 2,
          intro: 'Come over to the ticket window. Herr Petersen has a calendar page and a day trip to plan. Read the dates with him.',
          steps: [
            { do: 'Look at the calendar page', see: 'It says Mai. The first is marked in red: Tag der Arbeit, May Day, a public holiday in Germany. Saturdays are shaded blue.' },
            {
              do: 'He asks: “Wann möchten Sie fahren?”',
              ask: 'You want to go on the 4th. What do you say?',
              replies: ['Am vierten Mai.', 'Am vier Mai.', 'Der vierte Mai.'],
              right: 0,
              why: 'A date with am takes an ordinal and an -n: am vierten Mai. Der vierte Mai names the date; it does not say “on” it.',
            },
            { do: 'Ask him to read out Saturday', see: 'He taps the page: “Samstag, der zehnte Mai.” You write 10.5. in your notebook: day first, then the month.' },
            {
              do: 'He reads a date: “am dritten Oktober”',
              ask: 'Which date, written the German way?',
              replies: ['10.3.', '3.10.', '30.1.'],
              right: 1,
              why: 'Dritten is third, and Oktober is the tenth month, so 3.10. It is the Day of German Unity, a public holiday.',
            },
            {
              do: 'Plan a trip: “Nächste Woche fahre ich nach Wien.”',
              ask: 'When are you going?',
              replies: ['Last week', 'Next week', 'This week'],
              right: 1,
              why: 'Nächste means next, so it is next week, nächste Woche. The present tense fahre is doing the work of the future.',
            },
          ],
          record: 'Write your own three plans for next week in German. Start each sentence with a time word.',
          after: 'Prima! Plans, a date and a day trip. That is how most German conversations about the week sound.',
        },
      },
      { translate: { ask: 'Write in German: Tomorrow I am going to Cologne.', accept: ['Morgen fahre ich nach Köln.', 'morgen fahre ich nach köln', 'ich fahre morgen nach köln', 'morgen gehe ich nach köln', 'ich gehe morgen nach köln', 'morgen fahre ich nach koeln', 'ich fahre morgen nach koeln'], hint: 'Morgen first, then the verb, then ich.' } },
      { translate: { ask: 'Write in German: On Saturday I am meeting friends.', accept: ['Am Samstag treffe ich Freunde.', 'am samstag treffe ich freunde', 'am samstag treffe ich meine freunde', 'ich treffe am samstag freunde', 'ich treffe am samstag meine freunde', 'am samstag treffe ich mich mit freunden', 'am samstag treffe ich mich mit meinen freunden', 'ich treffe mich am samstag mit freunden'], hint: 'Am Samstag, then the verb treffen with ich.' } },
      {
        listen: {
          text: 'Mein Geburtstag ist am dritten Oktober.',
          ask: 'When is the birthday?',
          replies: ['October 3rd', 'March 10th', 'October 13th'],
          right: 0,
          why: 'Dritten is third, and Oktober is October: the third. Dreizehnten, thirteenth, is a much longer word.',
        },
      },
      { note: { prompt: 'Write your own birthday as a full German sentence, using am and an ordinal.', example: 'Ich habe am zwölften Juni Geburtstag.' } },
      { pause: 'Fragen? Any questions about plans, dates or invitations? Ask me. Hold V to talk, or type it.' },
      { say: 'German calendars start the week on Monday, and being on time is part of good manners. Next time: the little verbs that say can, must and want.' },
    ],
    recap: [
      'Everyday plans use the present with a time word: Morgen fahre ich nach Köln. The verb stays second.',
      'Ordinals: erste, zweite, dritte, vierte … -te to 19, -ste from 20. Irregular: erste, dritte, siebte, achte.',
      'A date with am takes -n: am fünften Mai. Dates are written day first: 3.10. is the 3rd of October.',
      'Invite with Hast du am Samstag Zeit? Say Ja, gern! or Tut mir leid, ich habe keine Zeit. Fix it: Wann treffen wir uns?',
    ],
    words: [
      { term: 'heute', means: 'today', say: 'HOY-tuh' },
      { term: 'morgen', means: 'tomorrow', say: 'MOR-gen' },
      { term: 'übermorgen', means: 'the day after tomorrow', say: 'EW-buh-mor-gen' },
      { term: 'am Wochenende', means: 'on the weekend', say: 'ahm VOKH-en-en-duh' },
      { term: 'nächste Woche', means: 'next week', say: 'NEHHKS-tuh VOKH-uh' },
      { term: 'der Geburtstag', means: 'birthday', say: 'dair guh-BOORTS-tahk' },
      { term: 'erste, zweite, dritte', means: 'first, second, third', say: 'AIRS-tuh, TSVY-tuh, DRIT-tuh' },
      { term: 'der Monat', means: 'month', say: 'dair MOH-naht' },
      { term: 'Hast du Zeit?', means: 'are you free?', say: 'hahst doo TSITE' },
      { term: 'gern', means: 'gladly', say: 'GAIRN' },
      { term: 'leider', means: 'unfortunately', say: 'LY-duh' },
      { term: 'Tut mir leid', means: 'I am sorry', say: 'toot meer LITE' },
      { term: 'Wann treffen wir uns?', means: 'when shall we meet?', say: 'vahn TREF-fen veer OONS' },
    ],
    homework: {
      deed: 'Write your week in German and invite someone for one day',
      how: 'Write five plans for the coming week in German, each starting with a different time word or day (Am Montag …, Morgen …). Then write a short invitation to a real friend, such as Hast du am Samstag Zeit? Send it if you like, or read it aloud once.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ103-4',
    title: 'Können, müssen, wollen: the modal verbs',
    minutes: 14,
    goals: [
      'Conjugate können, müssen, wollen and möchten',
      'Build sentences with the second verb at the end',
      'Ask for help, make requests and decline an invitation with a reason',
    ],
    steps: [
      {
        say: 'Guten Tag! You can go to the bakery, ask the way and make plans. Now you learn the four verbs that say what you can, must and want to do.',
        board: {
          title: 'GERM 103 · Lesson 4: Können, müssen, wollen',
          lines: [
            'Four helper verbs: können, müssen, wollen, möchten',
            'The bracket: the modal second, the other verb last',
            'Questions and “nicht”',
            'Asking for help, saying no with a reason',
          ],
        },
      },
      { say: 'In English, “I can swim” has two verbs: can and swim. German does the same. The helper is called a modal verb, and it changes with the subject.' },
      {
        say: 'Meet können, can, and müssen, must. Both have a small oddity in the singular: ich and er take no ending, and the umlaut disappears.',
        board: {
          title: 'können and müssen',
          lines: [
            'können — can, be able to      müssen — must, have to',
            'ich kann · du kannst · er kann',
            'wir können · ihr könnt · sie können',
            'ich muss · du musst · wir müssen · ihr müsst',
            'Ich kann schwimmen. · Ich muss heute arbeiten.',
          ],
        },
      },
      { say: 'Note it well: ich kann and er kann are the same, with no ending. The umlaut returns in the plural: wir können. Müssen works the same way.' },
      {
        say: 'Now wollen, to want, and möchten, would like. You already know ich möchte from the bakery. It is really a modal verb too.',
        board: {
          title: 'wollen and möchten',
          lines: [
            'wollen — to want        möchten — would like',
            'ich will · du willst · er will',
            'wir wollen · ihr wollt · sie wollen',
            'ich möchte · du möchtest · er möchte',
            'wir möchten · ihr möchtet · sie möchten',
          ],
        },
      },
      { say: 'Wollen is strong. Ich will ein Eis can sound demanding. Möchten is the polite one, so use it to ask for things: Ich möchte ein Brot kaufen.' },
      {
        say: 'Here is the key to the whole lesson. The modal sits in second place, and the other verb goes to the very end, as an infinitive.',
        board: {
          title: 'The bracket',
          lines: [
            'Ich | muss | heute | arbeiten.',
            'The modal: second place · the infinitive: the very end',
            'Am Samstag muss ich arbeiten. (time first)',
            'Kannst du kommen? (a question starts with the modal)',
            'Ich kann nicht kommen. (nicht before the infinitive)',
          ],
        },
      },
      { say: 'Declining with a reason is polite, and it is the modal verbs that make it easy: Leider nicht, ich muss arbeiten. You will hear that a lot.' },
      { phrase: { text: 'Ich kann schwimmen.', say: 'ihh KAHN SHVIM-men', means: 'I can swim.' } },
      { phrase: { text: 'Ich muss heute arbeiten.', say: 'ihh MOOS HOY-tuh AR-by-ten', means: 'I have to work today.' } },
      { speak: { text: 'Ich muss heute arbeiten.', say: 'ihh MOOS HOY-tuh AR-by-ten', means: 'I have to work today.' } },
      {
        check: {
          ask: 'Complete: “Ich ___ heute nicht kommen.” (I cannot come today)',
          replies: ['kannst', 'können', 'kann'],
          right: 2,
          why: 'With ich the modal is kann, with no ending. Kannst belongs to du, and können to wir, sie or Sie.',
        },
      },
      { say: 'Beware nicht müssen. Du musst nicht kommen does not mean you must not come. It means you do not have to. For a ban German uses another verb, dürfen.' },
      {
        check: {
          ask: 'What does “Du musst nicht kommen” mean?',
          replies: ['You must not come.', 'You do not have to come.', 'You cannot come.'],
          right: 1,
          why: 'Nicht müssen means not having to: you may come, but there is no need. A ban is dürfen nicht, which you will meet later.',
        },
      },
      {
        say: 'Modals also make requests and polite refusals, so they are the most useful verbs for a traveler. Here are the sentences you will use most.',
        board: {
          title: 'Asking for help',
          lines: [
            'Können Sie mir helfen? — Can you help me?',
            'Können Sie das bitte wiederholen? — Repeat that?',
            'Kannst du am Samstag kommen? — Can you come Saturday?',
            'Nein, leider nicht. Ich muss arbeiten.',
            'Ich möchte ein Brot kaufen. · Wir wollen ins Kino gehen.',
          ],
        },
      },
      { say: 'A separable verb stays whole at the end: Ich will früh aufstehen. A motion verb can drop out: Ich muss nach Hause, with gehen understood.' },
      { say: 'Mir means to me. It is a dative word, like dem and der. Können Sie mir helfen? is the most useful sentence a traveler owns.' },
      { phrase: { text: 'Können Sie mir bitte helfen?', say: 'KUH-nen zee meer BIT-tuh HEL-fen', means: 'Can you help me, please?' } },
      { phrase: { text: 'Ich möchte ein Brot kaufen.', say: 'ihh MUHHH-tuh ine BROHT KOW-fen', means: 'I would like to buy a loaf of bread.' } },
      { speak: { text: 'Können Sie mir bitte helfen?', say: 'KUH-nen zee meer BIT-tuh HEL-fen', means: 'Can you help me, please?' } },
      { speak: { text: 'Ich möchte ein Brot kaufen.', say: 'ihh MUHHH-tuh ine BROHT KOW-fen', means: 'I would like to buy a loaf of bread.' } },
      {
        lab: {
          title: 'Building sentences with word cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have word cards. Build each sentence with the modal in second place and the infinitive last.',
          steps: [
            { do: 'Lay out: Ich · muss · heute · arbeiten', see: 'You build it: Ich muss heute arbeiten. The modal sits second and the infinitive takes the last place, like a clip at each end.' },
            {
              do: 'Start the sentence with “Heute”',
              ask: 'Which order is right?',
              replies: ['Heute muss ich arbeiten.', 'Heute ich muss arbeiten.', 'Heute arbeiten muss ich.'],
              right: 0,
              why: 'Heute fills the first place, the modal is still second, and ich follows it. The infinitive arbeiten stays last.',
            },
            { do: 'Turn it into a question', see: 'Move the modal to the front: Muss ich heute arbeiten? A question with a modal begins with the modal, and the infinitive still waits at the end.' },
            {
              do: 'Build “We want to go to the cinema tomorrow.”',
              ask: 'Which card goes last in: Wir wollen morgen ins Kino …?',
              replies: ['gehen', 'Kino', 'wollen'],
              right: 0,
              why: 'The infinitive goes last: Wir wollen morgen ins Kino gehen. Wollen is already in second place.',
            },
            {
              do: 'Swap in a separable verb',
              ask: 'How do you say “I want to get up early”?',
              replies: ['Ich will früh aufstehen.', 'Ich will früh stehen auf.', 'Ich stehe früh auf will.'],
              right: 0,
              why: 'In the infinitive a separable verb stays whole, aufstehen, and takes the last place. It splits only when it is the main verb.',
            },
          ],
          record: 'Write three true sentences about your own day with muss, kann and will, each with its infinitive last.',
          after: 'Genau. The clip at each end: modal in second place, infinitive at the end. Everything else goes between.',
        },
      },
      { translate: { ask: 'Write in German: I have to work today.', accept: ['Ich muss heute arbeiten.', 'ich muss heute arbeiten', 'heute muss ich arbeiten'], hint: 'Ich muss … The other verb goes last.' } },
      { translate: { ask: 'Write in German: Can you help me, please?', accept: ['Können Sie mir bitte helfen?', 'können sie mir bitte helfen', 'können sie mir helfen', 'koennen sie mir bitte helfen', 'kannst du mir bitte helfen', 'kannst du mir helfen'], hint: 'The modal starts the question. Helfen goes last.' } },
      {
        listen: {
          text: 'Am Samstag kann ich leider nicht kommen. Ich muss arbeiten.',
          ask: 'Why can the speaker not come?',
          replies: ['They are traveling', 'They have to work', 'They do not want to'],
          right: 1,
          why: 'Ich muss arbeiten: I have to work. Müssen is have to, and arbeiten is the verb at the end.',
        },
      },
      {
        explain: {
          ask: 'Explain where the verbs go in “Ich muss heute arbeiten,” and what changes in the question.',
          look: ['second', 'end', 'infinitive', 'modal'],
          model: 'The modal verb takes the second place and the other verb goes to the end as an infinitive: Ich muss heute arbeiten. In a question the modal goes first: Muss ich heute arbeiten?',
        },
      },
      { pause: 'Fragen? Any questions about the modal verbs? Ask me. Hold V to talk, or type it.' },
      { say: 'Dürfen, to be allowed, and sollen, to be supposed to, work the same way. You now have what you need for errands, directions and plans. Gut gemacht.' },
    ],
    recap: [
      'Ich kann, du kannst, wir können. Ich muss, du musst, wir müssen. Ich will, du willst, wir wollen. Ich möchte, du möchtest.',
      'The modal takes second place; the other verb goes last as an infinitive: Ich muss heute arbeiten.',
      'A question starts with the modal: Können Sie mir helfen? Nicht goes before the infinitive: Ich kann nicht kommen.',
      'Nicht müssen means not having to. Möchten asks politely; wollen is strong. Decline with a reason: Leider nicht. Ich muss arbeiten.',
    ],
    words: [
      { term: 'können', means: 'can, to be able to', say: 'KUH-nen' },
      { term: 'müssen', means: 'must, to have to', say: 'MEW-sen' },
      { term: 'wollen', means: 'to want', say: 'VOL-len' },
      { term: 'möchten', means: 'would like', say: 'MUHHH-ten' },
      { term: 'arbeiten', means: 'to work', say: 'AR-by-ten' },
      { term: 'schwimmen', means: 'to swim', say: 'SHVIM-men' },
      { term: 'helfen', means: 'to help', say: 'HEL-fen' },
      { term: 'kaufen', means: 'to buy', say: 'KOW-fen' },
      { term: 'wiederholen', means: 'to repeat', say: 'vee-duh-HOH-len' },
      { term: 'nicht', means: 'not', say: 'NIHHT' },
      { term: 'früh', means: 'early', say: 'FREW' },
      { term: 'Können Sie mir helfen?', means: 'can you help me?', say: 'KUH-nen zee meer HEL-fen' },
    ],
    homework: {
      deed: 'Write and say six sentences about tomorrow with modal verbs',
      how: 'Write six true sentences about tomorrow: two with muss, two with kann or kann nicht, one with will and one with möchte. Put the infinitive last in every one and check that each modal matches its subject. Then say them aloud once, slowly.',
      link: 'https://learngerman.dw.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'The sign at the bakery says 4,05 €. How do you say the price?',
    replies: ['vier Euro fünf', 'vierzig Euro fünf', 'vier Euro fünfzig', 'fünf Euro vier'],
    right: 0,
    why: 'The comma splits euros from cents: four euros and five cents, vier Euro fünf. Vier Euro fünfzig would be 4,50 €.',
  },
  {
    ask: 'Which is the number 375 in German?',
    replies: ['dreihundertsiebzigfünf', 'dreihundertsiebenundfünfzig', 'dreihundertfünfundsiebzig', 'dreiundsiebzighundertfünf'],
    right: 2,
    why: 'Three hundred, then five-and-seventy, written as one word: dreihundertfünfundsiebzig. Everyday German adds no und after hundert.',
  },
  {
    ask: 'How do you ask for two liters of milk?',
    replies: ['zwei Liter von Milch', 'zwei Liter Milch', 'zwei Liters Milch', 'zweimal Liter der Milch'],
    right: 1,
    why: 'The amount comes straight before the thing, with no word for “of,” and the measure stays singular: zwei Liter Milch.',
  },
  {
    ask: 'You are lost and want the station (der Bahnhof). Which question is right?',
    replies: ['Wie komme ich zur Bahnhof?', 'Wie komme ich zu den Bahnhof?', 'Wie komme ich zu Bahnhof?', 'Wie komme ich zum Bahnhof?'],
    right: 3,
    why: 'Zu takes the dative. Bahnhof is masculine, so zu dem, which joins to zum. Zur is for a feminine noun.',
  },
  {
    ask: 'Complete: “Der Park ist hinter ___ Rathaus.”',
    replies: ['das', 'der', 'dem', 'den'],
    right: 2,
    why: 'Hinter with wo takes the dative. Rathaus is neuter, and the dative of das is dem.',
  },
  {
    ask: 'You hear: “Gehen Sie geradeaus, dann die erste Straße links.” What do you do first?',
    replies: ['Go straight ahead', 'Turn right at once', 'Take the second street on the left', 'Turn around'],
    right: 0,
    why: 'Geradeaus means straight ahead. The turn comes after: dann, then, the first street on the left.',
  },
  {
    ask: 'A friend says: “Du musst nicht kommen.” What does that mean?',
    replies: ['You must not come.', 'You do not have to come.', 'You cannot come.', 'You do not want to come.'],
    right: 1,
    why: 'Nicht müssen means not having to: there is no need. A ban would use dürfen nicht.',
  },
  {
    ask: 'How do you say “on June 21st”?',
    replies: ['am einundzwanzigste Juni', 'am einundzwanzig Juni', 'am zwanzigsten Juni', 'am einundzwanzigsten Juni'],
    right: 3,
    why: 'From twenty on the ordinal ends in -ste, and after am it takes -n: am einundzwanzigsten Juni.',
  },
  {
    ask: 'Which sentence is right for “On Sunday I am visiting my aunt”?',
    replies: ['Am Sonntag ich besuche meine Tante.', 'Am Sonntag besuchen ich meine Tante.', 'Am Sonntag besuche ich meine Tante.', 'Ich am Sonntag besuche meine Tante.'],
    right: 2,
    why: 'The time word fills the first place, then the verb stays second, and ich follows: Am Sonntag besuche ich meine Tante.',
  },
  {
    ask: 'Which sentence is right for “We want to go to the cinema on Saturday”?',
    replies: ['Wir wollen am Samstag ins Kino gehen.', 'Wir wollen am Samstag gehen ins Kino.', 'Wir gehen wollen am Samstag ins Kino.', 'Wir wollt am Samstag ins Kino gehen.'],
    right: 0,
    why: 'The modal wollen is second, and the infinitive gehen goes last. Wollen is the form for wir; wollt belongs to ihr.',
  },
];

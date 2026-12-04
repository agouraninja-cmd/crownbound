// PORT 103 — Getting Things Done. Professor Thaís Vasconcelos, the Veranda Room,
// the Portuguese House (Manytongues, the Language Campus). The room speaks pt-BR.
// The third Portuguese class, in the Portuguese of Brazil: shopping at the
// street market (quanto custa, kilos and dozens, the hundreds and thousands,
// reais and centavos, paying with Pix, card or cash); asking the way with onde
// fica and following directions, with the contractions no, na, do and da; plans
// and invitations with ir + an infinitive, the months and dates; and querer,
// poder and ter que with an infinitive. The stations: the demonstration table
// (0), the juice bar with Jussara (1), the ticket window with Seu Raimundo (2).
//
// Pronunciation lines ("say") follow PORT 101 and 102: the stressed syllable in
// capitals; an unstressed final o is "oo", final e "ee", final a "uh"; d before
// an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel; an r that starts
// a word, or rr, is written "h"; an l that ends a syllable is a w sound. The
// numbers 0–100 were PORT 101's; the present tense of regular verbs, the time
// and the days were PORT 102's. Only whole reais are typed in a problem (the
// answer box ignores commas). The shape of all of it is in ./index.js.

const PAUSE_1 = 'Perguntas? Ask me about big numbers, kilos and dozens, or paying at a market. Hold V to talk, or type it.';
const PAUSE_2 = 'Perguntas? Ask me about no, na, do and da, or any direction. Hold V to talk, or type it.';
const PAUSE_3 = 'Perguntas? Ask me about ir, dates or how to invite someone. Hold V to talk, or type it.';
const PAUSE_4 = 'Perguntas? Ask me about querer, poder or ter que. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port103-1',
    title: 'Na feira: quanto custa? and big numbers',
    minutes: 14,
    goals: [
      'Ask what something costs and understand the answer',
      'Say and read the hundreds and thousands, and prices in reais',
      'Buy by the kilo or the dozen and pay with Pix, card or cash',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to PORT 103. Today we go shopping, because the Brazilian street market, the feira, is the best classroom in the country.',
        board: {
          title: 'PORT 103 · Lesson 1: Na feira',
          lines: [
            'Quanto custa? — how much is it?',
            'The hundreds and thousands: 200, 500, 1.000',
            'Quilo, dúzia, cada: how things are sold',
            'Paying: Pix, cartão, dinheiro',
          ],
        },
      },
      { say: 'A feira is an open-air market. In many cities it moves to a different street each day, with fruit, fish and vendors calling out prices.' },
      {
        say: 'The question you need most is quanto custa. Use custa for one thing and custam for several things.',
        board: {
          title: 'Quanto custa? Quanto custam?',
          lines: [
            'Quanto custa a manga? — one thing: custa',
            'Quanto custam as bananas? — many things: custam',
            'Quanto é? / Quanto fica? — how much is it all?',
            'custa = KOOS-tuh · custam = KOOS-tow (nasal)',
          ],
        },
      },
      { phrase: { text: 'Quanto custa a manga?', say: 'KWAN-too KOOS-tuh ah MAN-guh', means: 'How much is the mango?' } },
      { phrase: { text: 'Quanto custam as bananas?', say: 'KWAN-too KOOS-tow (nasal) ahs bah-NAH-nahs', means: 'How much are the bananas?' } },
      { say: 'The vendor answers with a price and how it is sold. Learn these three: o quilo is the kilo, a dúzia is the dozen and cada is each.' },
      {
        say: 'Fruit and vegetables are sold by the quilo, eggs by the dúzia, a pineapple cada. Meio quilo is half a kilo, and meia dúzia is six.',
        board: {
          title: 'How things are sold',
          lines: [
            'seis reais o quilo — six reais a kilo',
            'sete reais a dúzia — seven reais a dozen',
            'nove reais cada — nine reais each',
            'meio quilo · meia dúzia · duzentos gramas',
          ],
        },
      },
      { phrase: { text: 'Seis reais o quilo.', say: 'SAYSS heh-AYSS oo KEE-loo', means: 'Six reais a kilo.' } },
      { speak: { text: 'Quanto custa o abacaxi?', say: 'KWAN-too KOOS-tuh oo ah-bah-kah-SHEE', means: 'How much is the pineapple?' } },
      {
        check: {
          ask: 'You point at several oranges. Which question is right?',
          replies: ['Quanto custa as laranjas?', 'Quanto custam as laranjas?', 'Quanto custam a laranja?'],
          right: 1,
          why: 'Laranjas is plural, so the verb is plural too: custam. Custa goes with one thing, like a laranja.',
        },
      },
      {
        say: 'Now the big numbers. You know up to cem from PORT 101. The hundreds are new, and most of them end in -centos.',
        board: {
          title: 'Os números 100–1.000',
          lines: [
            '100 cem · 101 cento e um · 150 cento e cinquenta',
            '200 duzentos · 300 trezentos · 400 quatrocentos',
            '500 quinhentos · 600 seiscentos · 700 setecentos',
            '800 oitocentos · 900 novecentos',
            '1.000 mil · 1.200 mil e duzentos · 2.000 dois mil',
          ],
        },
      },
      { say: 'Three rules. Exactly 100 is cem, and 101 to 199 is cento. An e joins the pieces: duzentos e cinquenta is 250. And mil never changes: dois mil.' },
      { say: 'After mil, an e comes only before a round hundred: mil e duzentos for 1.200, but mil duzentos e cinquenta for 1.250.' },
      { phrase: { text: 'duzentos e cinquenta reais', say: 'doo-ZEN-toos ee seen-KWEN-tuh heh-AYSS', means: 'two hundred fifty reais' } },
      { say: 'From 200 up, the hundreds agree with what they count: duzentos reais, but duzentas laranjas. Remember laranja is feminine.' },
      { speak: { text: 'quinhentos e vinte', say: 'keen-YEN-toos ee VEEN-chee', means: 'five hundred twenty' } },
      {
        check: {
          ask: 'A taxi driver says “trezentos e quinze reais.” How much is that?',
          replies: ['R$ 315', 'R$ 135', 'R$ 3.015'],
          right: 0,
          why: 'Trezentos is 300, and quinze is 15, joined by e: 315. Cento e trinta e cinco would be 135.',
        },
      },
      {
        solve: {
          title: 'Read the number',
          prompt: 'A sign at the feira says “quinhentos e quarenta e dois gramas”. Type the number in digits.',
          answer: 542,
          unit: 'grams',
          hints: [
            'Quinhentos is 500. Then quarenta is 40 and dois is 2.',
            'Add the pieces: 500 + 40 + 2.',
            'The answer is five hundred forty-two.',
          ],
          solution: 'Quinhentos = 500, quarenta = 40, dois = 2. 500 + 40 + 2 = 542 grams: a little more than half a kilo.',
          after: 'Quinhentos gramas is half a kilo, so you will hear it a lot.',
        },
      },
      {
        say: 'Money. One real is um real, and many are reais. A real has 100 centavos. In Brazil the comma is the decimal point and the dot marks thousands.',
        board: {
          title: 'Reais e centavos',
          lines: [
            'R$ 12,50 = doze reais e cinquenta centavos',
            'Said fast: doze e cinquenta',
            'R$ 1.250,00 = mil duzentos e cinquenta reais',
            'um real · dois reais · cinquenta centavos',
            'Comma = decimals · dot = thousands',
          ],
        },
      },
      {
        lab: {
          title: 'Buying fruit at the stall',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has turned her mangoes into a feira stall, with prices chalked on a board. You are the customer.',
          steps: [
            { do: 'Greet Jussara', see: 'You say “Bom dia!” She smiles: “Oi, tudo bem? Hoje tem manga, abacaxi e maracujá.” The board reads: manga R$ 6 o quilo, abacaxi R$ 9 cada.' },
            {
              do: 'Ask the price of the mangoes',
              ask: 'What do you say?',
              replies: ['Quanto custa o quilo da manga?', 'Quantos anos tem a manga?', 'Onde fica a manga?'],
              right: 0,
              why: 'Quanto custa is how much. Quantos anos tem would ask how old the mango is, and onde fica is where it is.',
            },
            {
              do: 'Jussara: “Seis reais o quilo.” You take two kilos',
              ask: 'How much do two kilos cost?',
              replies: ['R$ 8', 'R$ 12', 'R$ 62'],
              right: 1,
              why: 'Two kilos at six reais each: 2 × 6 = 12. Doze reais.',
            },
            {
              do: 'Add a pineapple and ask for the total',
              ask: 'You say “Quanto fica tudo?” She says “Fica vinte e um reais.” What is that?',
              replies: ['R$ 12', 'R$ 29', 'R$ 21'],
              right: 2,
              why: 'Doze for the mangoes plus nove for the pineapple is 21. Vinte e um: twenty and one.',
            },
            { do: 'Ask how you can pay', see: 'You say “Aceita Pix?” Jussara laughs: “Aceito, sim! Pix, cartão ou dinheiro.” You pay, and she hands over the bag with a smile: “Obrigada, viu?”' },
          ],
          record: 'Write one price for each way things are sold: o quilo, a dúzia and cada, with the numbers in words.',
          after: 'You just did your first feira shopping in Portuguese. Do it a few more times and it becomes automatic.',
        },
      },
      {
        say: 'Paying has its own small words. Pix is Brazil’s instant payment system and almost everyone uses it. Cartão is the card, and dinheiro is cash.',
        board: {
          title: 'Pagando',
          lines: [
            'Aceita Pix? · Aceita cartão?',
            'Só dinheiro — cash only',
            'Débito ou crédito? — debit or credit?',
            'Tem troco? — do you have change?',
            'o troco = the change · a nota = the bill',
          ],
        },
      },
      { phrase: { text: 'Aceita cartão?', say: 'ah-SAY-tuh kar-TOW (nasal)', means: 'Do you take cards?' } },
      { phrase: { text: 'Tem troco para cinquenta?', say: 'TAYN TROH-koo PAH-ruh seen-KWEN-tuh', means: 'Do you have change for fifty?' } },
      { speak: { text: 'Aceita Pix?', say: 'ah-SAY-tuh PEEKS', means: 'Do you take Pix?' } },
      { speak: { text: 'Quanto fica tudo?', say: 'KWAN-too FEE-kuh TOO-doo', means: 'How much is it all?' } },
      { say: 'If the price is high, a polite way is: Está caro! Then ask, Tem desconto? Do you have a discount? Many sellers will lower it a little.' },
      { translate: { ask: 'Write in Portuguese: How much is the pineapple?', accept: ['Quanto custa o abacaxi?', 'quanto custa o abacaxi', 'quanto é o abacaxi', 'quanto custa um abacaxi', 'quanto é um abacaxi'], hint: 'Quanto … o abacaxi?' } },
      { translate: { ask: 'Write in Portuguese: two hundred reais', accept: ['duzentos reais', 'duzentos reais.'], hint: 'duzentos …' } },
      {
        listen: {
          text: 'Fica trinta e cinco reais.',
          ask: 'How much does the vendor say?',
          replies: ['R$ 35', 'R$ 25', 'R$ 53'],
          right: 0,
          why: 'Trinta e cinco is 30 + 5 = 35. Cinquenta e três would be 53, and vinte e cinco would be 25.',
        },
      },
      {
        solve: {
          title: 'How much change?',
          prompt: 'You buy things that come to R$ 37 and you pay with a R$ 50 note. How much troco do you get? Type the number of reais.',
          answer: 13,
          unit: 'reais',
          hints: [
            'Change is what you paid minus what it cost.',
            '50 − 37.',
            'Thirty-seven plus 13 makes 50.',
          ],
          solution: 'You paid 50 and it cost 37. Change = 50 − 37 = 13 reais: treze reais.',
          after: 'Treze reais de troco. Count the change before you leave the stall: everyone does.',
        },
      },
      {
        check: {
          ask: 'A friend asks how a vendor sells eggs. He says “Sete reais a dúzia.” What does that mean?',
          replies: ['Seven reais each egg', 'Seven reais for twelve eggs', 'Seven reais for half a kilo'],
          right: 1,
          why: 'A dúzia is a dozen: twelve. So seven reais buys twelve eggs. Each egg would be cada.',
        },
      },
      { pause: PAUSE_1 },
      {
        note: {
          prompt: 'Write three prices in Portuguese, in words, using quilo, dúzia and cada. Choose real things from a market you know.',
          example: 'Tomate: cinco reais o quilo. Ovos: oito reais a dúzia. Abacaxi: nove reais cada.',
        },
      },
      { say: 'Next time you find your way around the market and the whole city: onde fica…? Até a próxima!' },
    ],
    recap: [
      'Quanto custa? for one thing and quanto custam? for several; the answer says how it is sold: o quilo, a dúzia, cada.',
      'Cem is exactly 100, cento is 101–199, and the hundreds join the rest with e: duzentos e cinquenta.',
      'From 200 up the hundreds agree in gender: duzentos reais, duzentas laranjas. Mil never changes.',
      'Brazil writes R$ 12,50 with a decimal comma, and pays with Pix, cartão or dinheiro.',
    ],
    words: [
      { term: 'quanto custa?', means: 'how much is it? (one thing)', say: 'KWAN-too KOOS-tuh' },
      { term: 'quanto custam?', means: 'how much are they? (several)', say: 'KWAN-too KOOS-tow (nasal)' },
      { term: 'o quilo', means: 'the kilo', say: 'oo KEE-loo' },
      { term: 'a dúzia', means: 'the dozen', say: 'ah DOO-zyuh' },
      { term: 'cada', means: 'each', say: 'KAH-duh' },
      { term: 'duzentos', means: 'two hundred', say: 'doo-ZEN-toos' },
      { term: 'quinhentos', means: 'five hundred', say: 'keen-YEN-toos' },
      { term: 'mil', means: 'one thousand', say: 'MEEW' },
      { term: 'o real / os reais', means: 'the real (Brazilian money)', say: 'oo heh-AHW / oos heh-AYSS' },
      { term: 'o Pix', means: 'Brazil’s instant payment system', say: 'oo PEEKS' },
      { term: 'o cartão', means: 'the card', say: 'oo kar-TOW (nasal)' },
      { term: 'o troco', means: 'the change', say: 'oo TROH-koo' },
      { term: 'caro / barato', means: 'expensive / cheap', say: 'KAH-roo / bah-RAH-too' },
    ],
    homework: {
      deed: 'Price a shopping list in reais and say the prices aloud',
      how: 'Open a Brazilian supermarket or feira price list online, or invent a list of six items. For each item write the price in words, such as seis reais o quilo or duzentos e cinquenta reais, then say each aloud with Quanto custa…? in front.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port103-2',
    title: 'Onde fica…? No, na, do, da, and directions',
    minutes: 14,
    goals: [
      'Ask where a place is with onde fica and say where it is',
      'Join em and de with o and a: no, na, do, da',
      'Understand and give simple directions',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? You can buy a pineapple now. Today you learn to find the market, the bank, the pharmacy and the bus station.',
        board: {
          title: 'PORT 103 · Lesson 2: Onde fica…?',
          lines: [
            'Onde fica…? — where is it?',
            'em + o = no · em + a = na',
            'de + o = do · de + a = da',
            'Directions: direita, esquerda, em frente',
          ],
        },
      },
      { say: 'To ask where a fixed place is, Brazilians say onde fica, literally “where does it stay”. A bank stays where it is, so it fica somewhere.' },
      { say: 'First, manners. Start with com licença, excuse me, to get a stranger’s attention. Then ask: Com licença, onde fica o banco?' },
      { phrase: { text: 'Onde fica o banco?', say: 'OHN-jee FEE-kuh oo BAN-koo', means: 'Where is the bank?' } },
      { say: 'For more than one place it is onde ficam. Onde ficam os banheiros? Where are the bathrooms? Same idea as custa and custam.' },
      {
        say: 'To answer, you need small words for in. Em means in or on, but before o and a it joins them. Em plus o becomes no, and em plus a becomes na.',
        board: {
          title: 'em + o / a = no, na',
          lines: [
            'em + o = no   → no banco, no centro',
            'em + a = na   → na rua, na praça',
            'em + os = nos · em + as = nas',
            'O banco fica no centro.',
            'A farmácia fica na praça.',
          ],
        },
      },
      { phrase: { text: 'A farmácia fica na praça.', say: 'ah far-MAH-syuh FEE-kuh nah PRAH-suh', means: 'The pharmacy is on the square.' } },
      { speak: { text: 'O banco fica no centro.', say: 'oo BAN-koo FEE-kuh noo SEN-troo', means: 'The bank is downtown.' } },
      {
        check: {
          ask: 'Complete: “O supermercado fica ___ rua da igreja.”',
          replies: ['no', 'na', 'nas'],
          right: 1,
          why: 'Rua is feminine and singular, so em + a = na. No goes with a masculine word like centro.',
        },
      },
      {
        say: 'Now de. De means of or from, and it joins o and a the same way: do and da. You need them to say near, far, beside and behind.',
        board: {
          title: 'de + o / a = do, da',
          lines: [
            'perto do banco · perto da praça — near',
            'longe do metrô · longe da casa — far from',
            'ao lado do hotel · ao lado da igreja — beside',
            'atrás da padaria — behind the bakery',
            'em frente ao banco — in front of the bank',
          ],
        },
      },
      { say: 'In em frente ao banco the word is ao, which is a plus o. With a feminine word it is à: em frente à farmácia. You will hear both all day.' },
      { phrase: { text: 'Fica perto da praça.', say: 'FEE-kuh PEHR-too dah PRAH-suh', means: 'It is near the square.' } },
      { phrase: { text: 'Fica ao lado do banco.', say: 'FEE-kuh OW LAH-doo doo BAN-koo', means: 'It is next to the bank.' } },
      {
        check: {
          ask: 'Complete: “A padaria fica longe ___ igreja.”',
          replies: ['do', 'da', 'no'],
          right: 1,
          why: 'Longe takes de, and igreja is feminine, so de + a = da. No is em, and em means in, not far from.',
        },
      },
      {
        say: 'Now directions. Say them to a person you call você, as you did with a vendor or a stranger.',
        board: {
          title: 'Direções',
          lines: [
            'Siga em frente — go straight ahead',
            'Vire à direita · Vire à esquerda — turn right · left',
            'no semáforo · na esquina — at the light · at the corner',
            'a primeira rua · a segunda rua — the first · second street',
            'dois quarteirões — two blocks',
          ],
        },
      },
      { say: 'Vire is turn and siga is go on. The accent in à direita comes from a plus a. Some places say quadra instead of quarteirão for a block.' },
      { phrase: { text: 'Siga em frente e vire à direita.', say: 'SEE-guh ayn FREN-chee ee VEE-ree ah jee-RAY-tuh', means: 'Go straight and turn right.' } },
      { speak: { text: 'Vire à esquerda no semáforo.', say: 'VEE-ree ah ees-KEHR-duh noo seh-MAH-foh-roo', means: 'Turn left at the light.' } },
      {
        lab: {
          title: 'Asking the way at the ticket window',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo knows every street near the bus station. Ask him how to get to the market.',
          steps: [
            {
              do: 'Ask where the market is',
              ask: 'How do you ask?',
              replies: ['Onde fica a feira?', 'Onde ficam a feira?', 'Quanto custa a feira?'],
              right: 0,
              why: 'Feira is one place, so onde fica. Ficam is for more than one, and quanto custa asks for a price.',
            },
            { do: 'Listen to the first directions', see: 'Seu Raimundo: “Siga em frente dois quarteirões.” He holds up two fingers. Then: “No semáforo, vire à esquerda.”' },
            {
              do: 'Follow the directions on his map',
              ask: 'After two blocks, at the light, which way do you go?',
              replies: ['Right', 'Left', 'Straight on'],
              right: 1,
              why: 'Vire à esquerda is turn left. Direita is right, and em frente is straight ahead.',
            },
            { do: 'Hear where the market is', see: 'He finishes: “A feira fica na rua da igreja, ao lado da padaria.” The market is on the church street, next to the bakery.' },
            {
              do: 'Check your understanding',
              ask: 'What is next to the market?',
              replies: ['The bakery', 'The bank', 'The church'],
              right: 0,
              why: 'Ao lado da padaria: next to the bakery. The church gives the street its name, but it is not the neighbor.',
            },
            { do: 'Thank him', see: 'You say “Muito obrigado!” He grins: “De nada! Dá para ir a pé. Fica a cinco minutos.” It is five minutes on foot.' },
          ],
          record: 'Write the directions you were given, in order, in your own words, in English or Portuguese.',
          after: 'Directions are always the same few pieces: a distance, a turn, a landmark. Listen for those three.',
        },
      },
      { say: 'Streets have names and buildings have numbers: na Rua das Flores (das is de + as), no número cento e vinte. Your new hundreds help here.' },
      { say: 'Two more questions help a lot: É longe? Is it far? And Dá para ir a pé? Can you walk it? The answer is often: Fica a cinco minutos a pé.' },
      { phrase: { text: 'Dá para ir a pé?', say: 'DAH PAH-ruh EER ah PEH', means: 'Can you walk there?' } },
      { speak: { text: 'Onde fica o banheiro?', say: 'OHN-jee FEE-kuh oo bah-NYAY-roo', means: 'Where is the bathroom?' } },
      { translate: { ask: 'Write in Portuguese: Where is the pharmacy?', accept: ['Onde fica a farmácia?', 'onde fica a farmácia', 'onde é a farmácia'], hint: 'Onde … a farmácia?' } },
      { translate: { ask: 'Write in Portuguese: Turn left.', accept: ['Vire à esquerda.', 'vire à esquerda', 'vire a esquerda', 'vira à esquerda', 'vira a esquerda', 'vire para a esquerda', 'vire pra esquerda', 'vira pra esquerda', 'dobre à esquerda', 'dobre a esquerda'], hint: 'Vire … esquerda.' } },
      {
        listen: {
          text: 'A padaria fica atrás da igreja.',
          ask: 'Where is the bakery?',
          replies: ['In front of the church', 'Behind the church', 'Next to the church'],
          right: 1,
          why: 'Atrás da is behind. Em frente à would be in front of, and ao lado da would be next to.',
        },
      },
      { pause: PAUSE_2 },
      {
        note: {
          prompt: 'Write directions from your front door to somewhere near you, using siga, vire and two landmarks with no, na, do or da.',
          example: 'Siga em frente até a esquina. Vire à direita. O mercado fica na rua da escola, ao lado do banco.',
        },
      },
      { say: 'Good. You can ask where it is and understand the answer. Next time you make plans and invite people out.' },
    ],
    recap: [
      'Onde fica o banco? for one place, onde ficam os banheiros? for several; answer with fica.',
      'em + o = no, em + a = na, de + o = do, de + a = da: perto do banco, na praça, atrás da igreja.',
      'a + o = ao and a + a = à: em frente ao banco, à direita, à esquerda.',
      'Directions: siga em frente, vire à direita, vire à esquerda, no semáforo, na esquina, a segunda rua.',
    ],
    words: [
      { term: 'onde fica…?', means: 'where is it? (a place)', say: 'OHN-jee FEE-kuh' },
      { term: 'fica / ficam', means: 'is / are located', say: 'FEE-kuh / FEE-kow (nasal)' },
      { term: 'perto de', means: 'near', say: 'PEHR-too jee' },
      { term: 'longe de', means: 'far from', say: 'LOHN-zhee jee' },
      { term: 'ao lado de', means: 'beside', say: 'OW LAH-doo jee' },
      { term: 'atrás de', means: 'behind', say: 'ah-TRYSS jee' },
      { term: 'à direita', means: 'to the right', say: 'ah jee-RAY-tuh' },
      { term: 'à esquerda', means: 'to the left', say: 'ah ees-KEHR-duh' },
      { term: 'siga em frente', means: 'go straight ahead', say: 'SEE-guh ayn FREN-chee' },
      { term: 'vire', means: 'turn', say: 'VEE-ree' },
      { term: 'a esquina', means: 'the corner', say: 'ah ees-KEE-nuh' },
      { term: 'o semáforo', means: 'the traffic light', say: 'oo seh-MAH-foh-roo' },
      { term: 'o quarteirão', means: 'the city block', say: 'oo kwar-tay-ROW (nasal)' },
      { term: 'a pé', means: 'on foot', say: 'ah PEH' },
    ],
    homework: {
      deed: 'Give Portuguese directions for a real walk near your home',
      how: 'Pick a short walk you know well, such as from your door to a store or a bus stop. Write the directions in Portuguese with siga, vire à direita or à esquerda, and two landmarks with perto do, na or ao lado da. Say them aloud as if you were talking to a visitor.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port103-3',
    title: 'Vou viajar: plans, dates and invitations',
    minutes: 14,
    goals: [
      'Say what you are going to do with ir and a verb',
      'Say dates, with the months, and when something happens',
      'Invite someone, accept, or turn an invitation down politely',
    ],
    steps: [
      {
        say: 'Oi! Today you make plans: what you are going to do, when, and how to invite a friend along.',
        board: {
          title: 'PORT 103 · Lesson 3: Vou viajar',
          lines: [
            'ir = to go: vou, vai, vamos, vão',
            'vou + verb = I am going to…',
            'Dates: dia 3 de dezembro',
            'Vamos…? — let’s…? an invitation',
          ],
        },
      },
      { say: 'The verb ir means to go, and it is very irregular. You simply learn it by heart.' },
      {
        say: 'Here it is. Vai goes with você, ele and ela, and vão goes with vocês and eles. Say them aloud a few times.',
        board: {
          title: 'Ir = to go',
          lines: [
            'eu vou — I go, I am going',
            'você vai · ele vai · ela vai',
            'nós vamos · a gente vai — we go',
            'vocês vão · eles vão — they go',
            'vou = VOH · vai = VY · vamos = VAH-moos · vão = VOW',
          ],
        },
      },
      { say: 'Casually, Brazilians say a gente vai for we are going, just as you saw a gente in PORT 102. It takes vai, the same as você.' },
      { phrase: { text: 'Eu vou para São Paulo.', say: 'EH-oo VOH PAH-ruh sow (nasal) POW-loo', means: 'I am going to São Paulo.' } },
      { say: 'To a city, use para or a: vou para Salvador. To a place, use a plus o or a, which you know as ao and à: vou ao mercado, vou à praia.' },
      {
        say: 'Here is the best trick. Put ir in front of another verb in the infinitive and you have the future: vou viajar is I am going to travel.',
        board: {
          title: 'ir + infinitive = plans',
          lines: [
            'Eu vou viajar. — I am going to travel.',
            'Ela vai trabalhar. — She is going to work.',
            'Nós vamos comer. — We are going to eat.',
            'Eles não vão estudar. — They are not going to study.',
            'Put não before ir to say no.',
          ],
        },
      },
      { say: 'Notice what stays the same: the second verb never changes. Only ir does: vou comer, vai comer, vamos comer.' },
      { phrase: { text: 'Amanhã eu vou viajar.', say: 'ah-mah-NYUH EH-oo VOH vee-ah-ZHAR', means: 'Tomorrow I am going to travel.' } },
      { speak: { text: 'Eu vou visitar minha mãe.', say: 'EH-oo VOH vee-zee-TAR MEEN-yuh MY (nasal)', means: 'I am going to visit my mother.' } },
      {
        check: {
          ask: 'Complete: “Nós ___ almoçar com meus tios.” (We are going to have lunch with my aunt and uncle.)',
          replies: ['vão', 'vamos', 'vai'],
          right: 1,
          why: 'Nós goes with vamos. Vão is for vocês and eles, and vai is for você, ele and ela.',
        },
      },
      {
        say: 'Plans need time words. You know hoje, amanhã and the days. Add these. Em plus o gives no: no sábado, no fim de semana.',
        board: {
          title: 'Quando?',
          lines: [
            'hoje · amanhã · depois — today · tomorrow · later',
            'na semana que vem — next week',
            'no mês que vem — next month',
            'no sábado · no domingo · no fim de semana',
            'às oito — at eight (à + as = às)',
          ],
        },
      },
      {
        say: 'Now dates. Brazilians say the day, then de and the month, and months have no capital letter. The first of the month is primeiro: primeiro de maio.',
        board: {
          title: 'Os meses',
          lines: [
            'janeiro · fevereiro · março · abril',
            'maio · junho · julho · agosto',
            'setembro · outubro · novembro · dezembro',
            'Hoje é dia 3 de dezembro. · É dia primeiro de maio.',
            'Que dia é hoje? — what is the date today?',
          ],
        },
      },
      { phrase: { text: 'Hoje é dia três de dezembro.', say: 'OH-zhee EH JEE-uh TRAYSS jee deh-ZEN-broo', means: 'Today is December third.' } },
      { say: 'To say on a date, use no dia: no dia vinte de março. Months are not capitalized, and a birthday is the same: meu aniversário é dia dez de agosto.' },
      { speak: { text: 'Vou viajar no dia vinte de março.', say: 'VOH vee-ah-ZHAR noo JEE-uh VEEN-chee jee MAR-soo', means: 'I am going to travel on March twentieth.' } },
      {
        solve: {
          title: 'How many days until the trip?',
          prompt: 'Hoje é dia 3 de dezembro. Sua viagem é no dia 24 de dezembro. How many days until the trip? Type the number.',
          answer: 21,
          unit: 'days',
          hints: [
            'Both dates are in the same month, so just subtract the days.',
            '24 − 3.',
            'Count: the 3rd plus 21 days is the 24th.',
          ],
          solution: 'Both days are in December. 24 − 3 = 21. Faltam vinte e um dias: twenty-one days to go.',
          after: 'Vinte e um dias. Time to pack.',
        },
      },
      {
        lab: {
          title: 'Jussara’s wall calendar',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has a calendar on the wall with her weekend marked, and she is happy to tell you about it.',
          steps: [
            { do: 'Look at Saturday', see: 'Jussara points: “No sábado eu vou à feira.” In pencil she has drawn a basket. She will go to the market on Saturday.' },
            {
              do: 'Read Sunday',
              ask: 'She says “No domingo vou viajar para Salvador.” What is she doing on Sunday?',
              replies: ['Visiting her mother', 'Traveling to Salvador', 'Working at the juice bar'],
              right: 1,
              why: 'Vou viajar para Salvador: I am going to travel to Salvador. Viajar is to travel.',
            },
            {
              do: 'Ask about the date',
              ask: 'How do you ask “What is the date today?”',
              replies: ['Onde fica hoje?', 'Que dia é hoje?', 'Quanto custa hoje?'],
              right: 1,
              why: 'Que dia é hoje? is the question for the date. The other two ask for a place and a price.',
            },
            { do: 'Invite her to the cinema', see: 'You say “Jussara, vamos ao cinema na sexta?” She checks the wall: “Vamos, sim! Que horas?” You answer: “Às sete.” “Combinado!”' },
            {
              do: 'Now she invites you to the beach',
              ask: 'You have to work. She says “Vamos à praia amanhã?” Which answer turns it down politely?',
              replies: ['Vamos, sim!', 'Que pena! Eu já tenho um compromisso.', 'Combinado!'],
              right: 1,
              why: 'Que pena is what a pity, and eu já tenho um compromisso is I already have an engagement. The others say yes.',
            },
          ],
          record: 'Write three plans for your own next week, with a day and a time, each beginning with vou or vamos.',
          after: 'Vamos is the friendliest word in the language. Say it and you have already made the plan.',
        },
      },
      {
        say: 'Invitations. Vamos plus a verb or place, said with a question rise, means shall we. A yes is Vamos, sim, or Combinado, deal. A no is usually softened.',
        board: {
          title: 'Convites',
          lines: [
            'Vamos ao cinema? — shall we go to the movies?',
            'Vamos, sim! · Combinado! · Boa ideia!',
            'Que pena! Eu tenho um compromisso.',
            'Que horas? — what time?',
            'Vou, sim. · Não vou, não. — I will. · I will not.',
          ],
        },
      },
      { phrase: { text: 'Vamos ao cinema?', say: 'VAH-moos ow see-NEH-muh', means: 'Shall we go to the movies?' } },
      { phrase: { text: 'Que pena! Eu tenho um compromisso.', say: 'kee PEH-nuh EH-oo TEN-yoo oom kohn-proh-MEE-soo', means: 'What a pity! I have another commitment.' } },
      { say: 'Notice Não vou, não. Brazilians often repeat the não after a no, and the sim after a yes: Vou, sim. It is clear and friendly, not rude.' },
      { speak: { text: 'Vamos à praia no sábado?', say: 'VAH-moos ah PRY-uh noo SAH-bah-doo', means: 'Shall we go to the beach on Saturday?' } },
      { translate: { ask: 'Write in Portuguese: I am going to study tomorrow.', accept: ['Eu vou estudar amanhã.', 'eu vou estudar amanhã', 'vou estudar amanhã', 'amanhã eu vou estudar', 'amanhã vou estudar'], hint: 'Eu vou … amanhã.' } },
      { translate: { ask: 'Write in Portuguese: Shall we eat?', accept: ['Vamos comer?', 'vamos comer', 'vamos almoçar', 'vamos jantar'], hint: 'Vamos …?' } },
      {
        listen: {
          text: 'Vamos ao cinema na sexta?',
          ask: 'What is she proposing?',
          replies: ['A trip on Friday', 'A movie on Friday', 'Lunch on Saturday'],
          right: 1,
          why: 'Ao cinema is to the movies, and na sexta is on Friday: a movie on Friday.',
        },
      },
      {
        check: {
          ask: 'Which sentence means “She is not going to work today”?',
          replies: ['Ela vai não trabalhar hoje.', 'Ela não vai trabalhar hoje.', 'Ela vão não trabalhar hoje.'],
          right: 1,
          why: 'Não goes right before ir: ela não vai trabalhar. And vai, not vão, goes with ela.',
        },
      },
      { pause: PAUSE_3 },
      {
        note: {
          prompt: 'Write your next weekend in Portuguese, three sentences with vou or vamos, a day and a time or a date.',
          example: 'No sábado vou à feira. No domingo vamos almoçar com minha tia. Na sexta, dia dez de julho, vou viajar.',
        },
      },
      { say: 'Boa. You can say what you are going to do and ask a friend along. Next time we talk about what you want, can and must do.' },
    ],
    recap: [
      'Ir: eu vou, você vai, nós vamos, eles vão. Vou + infinitive means I am going to: vou viajar.',
      'Dates are the day, de, the month: dia três de dezembro. The first is primeiro, and months are lowercase.',
      'Use no for days (no sábado), ao and à for places (ao cinema, à praia) and para for cities.',
      'Vamos…? invites, Vamos, sim and Combinado accept, and Que pena! Eu tenho um compromisso declines.',
    ],
    words: [
      { term: 'eu vou', means: 'I go; I am going', say: 'EH-oo VOH' },
      { term: 'você vai', means: 'you go; you are going', say: 'voh-SEH VY' },
      { term: 'nós vamos', means: 'we go; let’s go', say: 'NAWSS VAH-moos' },
      { term: 'eles vão', means: 'they go', say: 'EH-leess VOW' },
      { term: 'viajar', means: 'to travel', say: 'vee-ah-ZHAR' },
      { term: 'visitar', means: 'to visit', say: 'vee-zee-TAR' },
      { term: 'a viagem', means: 'the trip', say: 'ah vee-AH-zhayn' },
      { term: 'o fim de semana', means: 'the weekend', say: 'oo FEEM jee seh-MAH-nuh' },
      { term: 'que dia é hoje?', means: 'what is the date today?', say: 'kee JEE-uh EH OH-zhee' },
      { term: 'março / julho', means: 'March / July', say: 'MAR-soo / ZHOO-lyoo' },
      { term: 'dezembro', means: 'December', say: 'deh-ZEN-broo' },
      { term: 'vamos', means: 'let’s…; shall we…?', say: 'VAH-moos' },
      { term: 'combinado', means: 'deal; agreed', say: 'kohm-bee-NAH-doo' },
      { term: 'o compromisso', means: 'a commitment; an appointment', say: 'oo kohn-proh-MEE-soo' },
    ],
    homework: {
      deed: 'Plan a real weekend in Portuguese and invite a friend',
      how: 'Write a plan for the next two days in Portuguese: three sentences with vou or vamos, a day and a time. Then write one invitation, such as Vamos ao cinema no sábado? and send it to a friend, or to a language partner online, even in a mix of languages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port103-4',
    title: 'Querer, poder, ter que: want, can, must',
    minutes: 14,
    goals: [
      'Say what you want with querer and what you can do with poder',
      'Say what you have to do with ter que',
      'Ask politely for help, permission and a slower repeat',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today three verbs do most of the work in daily life: querer, poder and ter que. Want, can and must.',
        board: {
          title: 'PORT 103 · Lesson 4: Querer, poder, ter que',
          lines: [
            'querer — to want',
            'poder — to be able to; may I?',
            'ter que — to have to',
            'Each one is followed by an infinitive.',
          ],
        },
      },
      { say: 'All three work the same way: the verb, then a second verb in its infinitive, just like vou viajar. Quero comer. Posso entrar? Tenho que estudar.' },
      {
        say: 'First querer. It works like comer, with one twist: for você, ele and ela it is quer, not quere.',
        board: {
          title: 'Querer = to want',
          lines: [
            'eu quero — I want',
            'você quer · ele quer · ela quer',
            'nós queremos',
            'vocês querem · eles querem',
            'quero = KEH-roo · quer = KEHR',
          ],
        },
      },
      { say: 'You will hear querer all day: Quero um café, Quero ir embora. With a noun it means want, and with an infinitive it means want to.' },
      { phrase: { text: 'Eu quero viajar para o Brasil.', say: 'EH-oo KEH-roo vee-ah-ZHAR PAH-ruh oo brah-ZEEW', means: 'I want to travel to Brazil.' } },
      { say: 'Quero is direct. At a counter Brazilians soften it with eu queria, which you used in PORT 102. With friends, Você quer ir? is a normal invitation.' },
      { speak: { text: 'Você quer ir ao cinema?', say: 'voh-SEH KEHR EER ow see-NEH-muh', means: 'Do you want to go to the movies?' } },
      {
        say: 'Next, poder, to be able to. Posso is I can. It also asks permission: Posso entrar? May I come in? Pode is can you, or you can.',
        board: {
          title: 'Poder = can, may',
          lines: [
            'eu posso — I can · Posso entrar? — may I come in?',
            'você pode · ele pode · ela pode',
            'nós podemos',
            'vocês podem · eles podem',
            'posso = PAW-soo · pode = PAW-jee',
          ],
        },
      },
      { phrase: { text: 'Posso pagar com cartão?', say: 'PAW-soo pah-GAR koh kar-TOW (nasal)', means: 'Can I pay by card?' } },
      { say: 'Pode also asks a favor: Pode repetir? Can you repeat that? Pode me ajudar? Can you help me? Pode falar mais devagar? Slower, please. Use them daily.' },
      { phrase: { text: 'Pode falar mais devagar, por favor?', say: 'PAW-jee fah-LAR MYSS deh-vah-GAR poor fah-VOR', means: 'Can you speak more slowly, please?' } },
      { speak: { text: 'Pode repetir, por favor?', say: 'PAW-jee heh-peh-CHEER poor fah-VOR', means: 'Can you repeat that, please?' } },
      {
        check: {
          ask: 'You did not understand and want the speaker to say it again. What do you say?',
          replies: ['Eu quero repetir.', 'Pode repetir, por favor?', 'Eu tenho que repetir.'],
          right: 1,
          why: 'Pode repetir? asks the other person to repeat. Quero repetir says that you want to repeat it yourself.',
        },
      },
      {
        say: 'Third, ter que, to have to. You already know ter from PORT 102. Add que and an infinitive and you have an obligation.',
        board: {
          title: 'Ter que = have to',
          lines: [
            'eu tenho que estudar — I have to study',
            'você tem que sair · ela tem que ir',
            'nós temos que chegar cedo',
            'vocês têm que pagar',
            'tenho que = TEN-yoo kee · tem que = TAYN kee',
          ],
        },
      },
      { say: 'Ter que is the everyday way to say must (ter de means the same). Careful: tem is você, ele, ela; têm, with the accent, is vocês and eles.' },
      { phrase: { text: 'Tenho que trabalhar amanhã.', say: 'TEN-yoo kee trah-bah-LYAR ah-mah-NYUH', means: 'I have to work tomorrow.' } },
      { say: 'Precisar is a close cousin: preciso estudar means I need to study, and preciso de um quarto means I need a room. It is a regular -ar verb, like falar.' },
      {
        say: 'Now put them together. Mas means but and porque means because. A polite no usually uses all three verbs.',
        board: {
          title: 'Um não educado',
          lines: [
            'Quero ir, mas não posso.',
            'Tenho que trabalhar.',
            'Não posso porque tenho que estudar.',
            'Negative: put não before the first verb.',
            'mas = MAHS · porque = poor-KEH',
          ],
        },
      },
      { speak: { text: 'Quero ir, mas não posso.', say: 'KEH-roo EER MAHS NOW (nasal) PAW-soo', means: 'I want to go, but I can’t.' } },
      {
        check: {
          ask: 'Which sentence means “We have to leave at seven”?',
          replies: ['Nós queremos sair às sete.', 'Nós podemos sair às sete.', 'Nós temos que sair às sete.'],
          right: 2,
          why: 'Temos que is we have to. Queremos would be we want to, and podemos we can.',
        },
      },
      {
        lab: {
          title: 'The bus leaves at eight',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo is waiting for you, and your bus leaves soon. He has a few things to tell you.',
          steps: [
            { do: 'Show your ticket', see: 'Seu Raimundo reads it. “O ônibus sai às oito. Você tem que chegar às sete e meia.” You have to be there at seven thirty.' },
            {
              do: 'Check what he said',
              ask: 'When do you have to arrive?',
              replies: ['At eight', 'At seven thirty', 'At seven'],
              right: 1,
              why: 'Às sete e meia is seven thirty. The bus leaves at eight, but he wants you there half an hour before.',
            },
            {
              do: 'Ask if you can leave your suitcase',
              ask: 'How do you ask “May I leave my suitcase here?” (a mala is suitcase)',
              replies: ['Posso deixar a mala aqui?', 'Eu tenho que deixar a mala aqui?', 'Eu queria posso a mala?'],
              right: 0,
              why: 'Posso plus an infinitive asks permission: posso deixar. Tenho que deixar would ask whether you must leave it.',
            },
            { do: 'Hear his answer', see: 'He nods: “Pode, sim. Pode deixar ali, ao lado da porta.” He points. You can leave it by the door.' },
            {
              do: 'Say you cannot stay',
              ask: 'You want to chat, but the bus is leaving. What do you say?',
              replies: ['Quero ficar, mas tenho que ir.', 'Quero ficar, mas posso ir.', 'Tenho ficar, mas quero ir.'],
              right: 0,
              why: 'Quero ficar, mas tenho que ir: I want to stay, but I have to go. Ter needs que before the infinitive.',
            },
          ],
          record: 'Write one thing you want, one thing you can and one thing you must do tomorrow, in Portuguese.',
          after: 'Quero, posso, tenho que. With those three and an infinitive you can say a surprising amount.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I want a juice, please.', accept: ['Eu quero um suco, por favor.', 'eu quero um suco, por favor', 'quero um suco, por favor', 'quero um suco por favor', 'eu quero um suco por favor', 'por favor, eu quero um suco', 'eu queria um suco, por favor', 'queria um suco, por favor', 'eu queria um suco por favor', 'queria um suco por favor'], hint: 'Eu … um suco' } },
      { translate: { ask: 'Write in Portuguese: I have to study tomorrow.', accept: ['Eu tenho que estudar amanhã.', 'eu tenho que estudar amanhã', 'tenho que estudar amanhã', 'eu tenho de estudar amanhã', 'tenho de estudar amanhã', 'amanhã eu tenho que estudar', 'amanhã tenho que estudar'], hint: 'Tenho … estudar …' } },
      {
        listen: {
          text: 'Você pode falar mais devagar?',
          ask: 'What is the speaker asking?',
          replies: ['Can you speak more slowly?', 'Where is the bus station?', 'Do you want a juice?'],
          right: 0,
          why: 'Você pode falar mais devagar? is can you speak more slowly? Devagar is slowly.',
        },
      },
      { pause: PAUSE_4 },
      {
        explain: {
          ask: 'In your own words: when do you use querer, poder and ter que?',
          look: ['want', 'can', 'may', 'have to', 'infinitive'],
          model: 'Querer says what I want, poder says what I can or may do, and ter que says what I must do. All three are followed by another verb in the infinitive: quero ir, posso ir, tenho que ir.',
        },
      },
      { say: 'Ótimo. You have finished PORT 103. You can shop, ask the way, make plans and say what you want, can and must. Até a próxima aula!' },
    ],
    recap: [
      'Querer: quero, quer, queremos, querem. Poder: posso, pode, podemos, podem. Each takes an infinitive.',
      'Ter que + infinitive is must: tenho que trabalhar, temos que sair. Precisar is need: preciso estudar.',
      'Pode repetir? and Pode falar mais devagar? are the learner’s best friends. Posso…? asks permission.',
      'Quero is direct at a counter; eu queria is softer. A polite no: Quero, mas não posso. Tenho que…',
    ],
    words: [
      { term: 'eu quero', means: 'I want', say: 'EH-oo KEH-roo' },
      { term: 'você quer', means: 'you want', say: 'voh-SEH KEHR' },
      { term: 'eu posso', means: 'I can; may I', say: 'EH-oo PAW-soo' },
      { term: 'você pode', means: 'you can; can you?', say: 'voh-SEH PAW-jee' },
      { term: 'eu tenho que', means: 'I have to', say: 'EH-oo TEN-yoo kee' },
      { term: 'nós temos que', means: 'we have to', say: 'NAWSS TAY-moos kee' },
      { term: 'eu preciso', means: 'I need', say: 'EH-oo preh-SEE-zoo' },
      { term: 'pode repetir?', means: 'can you repeat?', say: 'PAW-jee heh-peh-CHEER' },
      { term: 'mais devagar', means: 'more slowly', say: 'MYSS deh-vah-GAR' },
      { term: 'mas', means: 'but', say: 'MAHS' },
      { term: 'porque', means: 'because', say: 'poor-KEH' },
      { term: 'a mala', means: 'the suitcase', say: 'ah MAH-luh' },
      { term: 'entrar', means: 'to come in; to enter', say: 'en-TRAR' },
      { term: 'ajudar', means: 'to help', say: 'ah-zhoo-DAR' },
    ],
    homework: {
      deed: 'Write and say a day of wants, cans and musts in Portuguese',
      how: 'Write six sentences about tomorrow: two with quero, two with posso and two with tenho que. Add one with mas, like Quero sair, mas tenho que estudar. Say them aloud, then try Pode falar mais devagar? on a Portuguese video, a podcast or a language partner.',
    },
  },
];

export const EXAM = [
  {
    ask: 'At the feira, you point at a pile of pears and want to know the price of all of them. Which question is right?',
    replies: ['Quanto custa as peras?', 'Quanto custam as peras?', 'Quantos custa as peras?', 'Onde ficam as peras?'],
    right: 1,
    why: 'Peras is plural, so custam. Custa goes with a single thing, and onde ficam asks where they are.',
  },
  {
    ask: 'A vendor says “duzentos e cinquenta reais.” How much is it?',
    replies: ['R$ 205', 'R$ 2.050', 'R$ 520', 'R$ 250'],
    right: 3,
    why: 'Duzentos is 200 and cinquenta is 50, joined by e: 250. Quinhentos e vinte would be 520.',
  },
  {
    ask: 'Which is the right way to say 1.200 reais?',
    replies: ['mil e duzentos reais', 'cem e duzentos reais', 'dois mil reais', 'doze cem reais'],
    right: 0,
    why: 'Mil is 1,000 and duzentos is 200, so 1,200 is mil e duzentos. It is not cem, which is exactly 100.',
  },
  {
    ask: 'You owe R$ 37 and hand over a R$ 50 note. What does the seller say about the change?',
    replies: ['Seu troco é onze reais.', 'Seu troco é treze reais.', 'Seu troco é vinte e sete reais.', 'Seu troco é trinta e sete reais.'],
    right: 1,
    why: 'Fifty minus thirty-seven is thirteen: treze reais. Troco is change.',
  },
  {
    ask: 'Complete: “A farmácia fica ___ praça, ao lado do banco.”',
    replies: ['no', 'do', 'da', 'na'],
    right: 3,
    why: 'Em plus a gives na, in or on the square. Da is de plus a, and no goes with a masculine word.',
  },
  {
    ask: 'A stranger tells you: “Siga em frente e, no semáforo, vire à esquerda.” What do you do?',
    replies: ['Turn left at the light', 'Turn right at the light', 'Stop at the light and wait', 'Turn left before the light'],
    right: 0,
    why: 'Siga em frente is go straight, no semáforo is at the light and vire à esquerda is turn left.',
  },
  {
    ask: 'Which sentence means “Tomorrow we are going to visit my aunt”?',
    replies: ['Amanhã nós vão visitar minha tia.', 'Amanhã nós vamos visitar minha tia.', 'Amanhã nós vou visitar minha tia.', 'Amanhã nós visitar minha tia.'],
    right: 1,
    why: 'Nós goes with vamos, and ir plus an infinitive gives the plan: vamos visitar. Vão is for they.',
  },
  {
    ask: 'Your friend asks “Vamos ao cinema amanhã?” and you are busy. Which reply is polite?',
    replies: ['Combinado!', 'Não vou ao cinema, não quero.', 'Que pena! Eu tenho um compromisso.', 'Boa ideia, vamos!'],
    right: 2,
    why: 'Que pena! Eu tenho um compromisso declines kindly. Combinado and Boa ideia say yes.',
  },
  {
    ask: 'You are in a shop and the clerk talks too fast. Which request is natural?',
    replies: ['Eu tenho que falar devagar.', 'Eu quero devagar.', 'Pode falar mais devagar, por favor?', 'Posso falar mais devagar?'],
    right: 2,
    why: 'Pode falar mais devagar? asks the other person to slow down. Posso falar would ask whether you may speak.',
  },
  {
    ask: 'Which means “I want to go, but I have to work”?',
    replies: ['Posso ir, mas quero trabalhar.', 'Tenho que ir, mas posso trabalhar.', 'Quero ir, porque tenho trabalhar.', 'Quero ir, mas tenho que trabalhar.'],
    right: 3,
    why: 'Quero ir is I want to go, mas is but, and tenho que trabalhar is I have to work. Ter needs que.',
  },
];

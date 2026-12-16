import { campusMenu } from '../../ui/campusMenu.js';
import { getState, spendCoins } from '../../state/state.js';

const DRINKS = [
  { id: 'coffee', name: 'House coffee', cost: 0, hint: 'Courtesy of the library', note: 'Pia slides a blue cup across the counter. The first sip tastes faintly of orange peel.' },
  { id: 'honey', name: 'Wild honey latte', cost: 1, hint: '1 coin', note: 'Pia draws a little owl in the foam. The honey comes from the hives by the faculty treehouses.' },
  { id: 'cacao', name: 'Spiced chocolate', cost: 1, hint: '1 coin', note: 'Cinnamon curls in the steam. Under your saucer, someone has tucked a recipe for chocolate biscuits.' },
];

// Coffee is a social break. A drink never changes the daily stamina rules.
export async function orderCoffee() {
  const title = 'The Lantern Café';
  const coins = getState().coins;
  const id = await campusMenu({
    title, kicker: 'Pia  ·  Library under the Falls',
    body: '“Something to warm you up after the swim?”\nYour purse holds ' + coins + (coins === 1 ? ' coin.' : ' coins.'),
    choices: DRINKS.map(({ id, name, cost, hint }) => ({ id, label: name, hint, disabled: cost > coins })),
  });
  const drink = DRINKS.find((d) => d.id === id);
  if (!drink || (drink.cost && !spendCoins(drink.cost).ok)) return;
  const next = await campusMenu({
    kicker: title, title: drink.name, body: drink.note,
    choices: [{ id: 'study', label: 'Review my study cards' }, { id: 'read', label: 'Browse further reading' }],
    close: 'Finish my drink',
  });
  if (!next) return;
  const { openStudy, openShelf } = await import('../../school/library.js');
  return next === 'study' ? openStudy() : openShelf('further');
}

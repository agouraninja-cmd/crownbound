// The chest's little clockworks. Each mechanism moves around its own pin on the
// parchment, at the player's request. The chest never spends coins or changes the save.
import { DATA } from '../martia/data/contest.js';

const brass = '#d9a441', copper = '#b06239', wood = '#8e542e', iron = '#53636a', blue = '#34676b';
const path = (d, fill = 'none') => `<path d="${d}" fill="${fill}"/>`;
const disk = (cx, cy, r, fill = brass) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const pin = (x, y) => disk(x, y, 4) + disk(x, y, 1.7, '#fff0ac');
const move = (type, values, seconds, count, parts) =>
  `<g><animateTransform attributeName="transform" type="${type}" values="${values}" dur="${seconds}s" repeatCount="${count}" begin="indefinite"/>${parts}</g>`;
const turn = (x, y, angles, seconds, count, parts) =>
  move('rotate', angles.map(a => `${a} ${x} ${y}`).join(';'), seconds, count, parts);
const rock = (x, y, a, parts) => turn(x, y, [0, a, 0, -a, 0], .56, 3, parts);
const hop = (x, y, parts) => move('translate', `0 0;${x} ${y};0 0`, .35, 3, parts);

const pictures = {
  stirringPot:
    path('M16 37Q1 31 6 40L16 45M48 37Q63 31 58 40L48 45M21 47L18 54M43 47L46 54') +
    path('M12 31Q12 53 32 53Q52 53 52 31Z', copper) +
    '<ellipse cx="32" cy="31" rx="20" ry="6" fill="#f0b848"/>' +
    rock(32, 32, 32, path('M30 33L29 9Q32 5 35 9L34 33Z', wood)) +
    path('M14 35Q32 44 50 35') + pin(32, 44),
  bellows:
    path('M13 26L48 20L48 44L13 37Z', copper) +
    path('M10 31L47 26M10 33L47 36M12 32H45') +
    rock(14, 32, -12, path('M11 26L57 11L59 16L12 31Z', wood)) +
    rock(14, 32, 12, path('M11 36L57 53L59 48L12 31Z', wood)) +
    path('M4 30L16 26V38L4 34Z', brass) + pin(16, 32),
  rooster:
    path('M27 40V53H21M36 40V53H30M41 31Q55 12 60 27Q52 22 49 35L59 34Q56 43 41 41Z', blue) +
    rock(23, 33, -18, path('M16 19L14 12L20 14L22 8L27 14L33 12L29 21Z', '#b43928') +
      path('M15 23L6 27L16 29', brass) + path('M18 36Q9 19 21 18Q30 17 29 34Z', brass) + disk(19, 23, 1.3, iron)) +
    path('M16 30Q49 21 48 37Q43 50 29 46Q14 43 16 30Z', copper) +
    path('M25 34Q35 27 44 37Q28 45 25 34Z', brass) + pin(30, 36),
  boots: [0, 1].map(i =>
    `<g transform="translate(${i * 22} ${i * 5})">` + rock(18, 38, i ? 19 : -19,
      path('M12 14H31L29 37L35 42V49H10V44L15 36Z', i ? wood : copper) +
      path('M11 14H32V20H11ZM11 42H35V46H11Z', brass) + path('M18 26H26M18 30H26') + pin(19, 36)) + '</g>').join(''),
  chair:
    path('M12 52L16 12H23V47L18 52ZM42 45V53H49L47 45Z', wood) +
    path('M17 42H51V47H17Z', copper) +
    '<g transform="translate(36 42)">' +
    move('scale', '1 1;1 2.4;1 1', .35, 3, path('M-8 0L8 -2L-8 -4L8 -6L-8 -8')) + '</g>' +
    hop(0, -11, path('M17 34Q17 24 34 25Q51 24 51 34Z', '#9f3d2e') + path('M19 32H49')) + pin(22, 44),
  toast:
    [0, 1].map(i => `<g transform="translate(${i * 18} 0)">` +
      hop(0, i ? -11 : -7, path('M16 48V31Q6 21 23 20Q39 20 31 31V48Z', '#e8bb74') +
        path('M19 27L27 25L29 32L20 34Z', '#fff0a4')) + '</g>').join('') +
    path('M8 36H56L52 51H12ZM11 51H53V54H11Z', copper) +
    path('M15 39V48M20 39V48M25 39V48M39 39V48M44 39V48M49 39V48') + pin(32, 43),
  cradle: rock(32, 46, 15,
    path('M18 39V50M46 39V50M6 42Q32 61 58 42L55 48Q32 63 9 48Z', brass) +
    path('M11 23Q14 10 24 16Q29 21 21 27Z', '#f7e8b2') +
    path('M9 20Q33 34 55 20L49 42H15Z', wood) +
    path('M14 29Q32 38 50 29M17 38H47') + pin(32, 33)),
  windmill:
    path('M7 45Q13 43 15 39Q19 25 32 25Q46 25 49 40Q50 43 57 45Q32 55 7 45Z', blue) +
    path('M16 37Q32 43 48 37L50 42Q32 48 14 42Z', brass) + path('M32 27V17') +
    turn(32, 18, [0, 360], .48, 4,
      path('M32 18L25 6L32 4ZM32 18L44 11L46 18ZM32 18L39 30L32 32ZM32 18L20 25L18 18Z', '#f4dfa0')) + pin(32, 18),
  snore:
    path('M12 46V23L41 18V51Z', '#a44035') + path('M17 23V46M22 22V47M27 21V48M32 20V49M37 19V50') +
    path('M7 23H15V46H7ZM39 16H45V52H39Z', brass) +
    hop(4, 0, path('M44 31L54 23V45L44 38Z', copper) + path('M55 28V40')) + pin(11, 34),
  rover:
    rock(45, 36, 33, path('M43 35Q55 32 54 19L58 18Q61 35 45 39Z', brass)) +
    path('M18 29H46V43H18Z', brass) +
    [22, 42].map(x => rock(x, 39, x === 22 ? 24 : -24, path(`M${x-3} 38h6v14h-10v-4h4Z`, iron)) + pin(x, 39)).join('') +
    path('M9 21L17 15L26 19V32L10 34L5 28H9Z', copper) +
    path('M17 17L25 13L27 26Z', iron) + disk(14, 24, 2, '#fff8c0') + path('M7 30L16 29') + pin(32, 35),
  scarer:
    path('M29 53V18H35V53ZM21 53H43V56H21Z', wood) +
    rock(32, 30, 43, path('M9 27L31 29L32 32L9 36Z', brass)) +
    rock(32, 30, -43, path('M55 27L33 29L32 32L55 36Z', brass)) +
    disk(32, 19, 8, '#bd7746') + disk(29, 18, 1, iron) + disk(35, 18, 1, iron) +
    path('M20 15L26 13V8H38V13L44 15Z', iron) + pin(32, 31),
  quill:
    path('M9 30H42L51 51H15Z', '#fff1bf') + path('M16 35H26M18 39H33M20 43H26M20 47H41') +
    rock(31, 41, 13, path('M30 43Q30 13 52 8L49 21L44 23L48 24Q45 30 34 33Z', blue) +
      path('M29 44L48 14') + pin(35, 32)),
  knocker:
    path('M10 7H54V57H10Z', wood) + path('M16 7V57M25 7V57M39 7V57M48 7V57') +
    disk(32, 22, 11) + disk(32, 45, 5, copper) +
    hop(0, -8, '<circle cx="32" cy="33" r="13" stroke="#302315" stroke-width="7" fill="none"/><circle cx="32" cy="33" r="13" stroke="#e6b451" stroke-width="4" fill="none"/>') +
    pin(32, 20),
  picker:
    path('M14 31H45L48 51Q37 58 11 51Z', '#89aaa1') + path('M11 31H48V35H11Z', brass) +
    hop(0, -13, path('M22 27Q24 19 30 25Q37 34 29 42Q21 47 24 38Q26 32 22 27Z', '#76953f') +
      path('M20 34L42 14L31 37M26 29L28 35') + pin(33, 25)),
  brush:
    rock(29, 33, 14, path('M24 30L14 22L30 6L39 14Z', '#f2dfaf') + path('M17 19L25 27M20 16L28 24M23 13L31 21M26 10L34 18') +
      path('M11 48L28 31Q26 19 45 8L56 19Q45 37 33 36L17 54Q8 56 11 48Z', copper) +
      path('M14 50L32 32M37 19L45 12M45 27L52 19') + pin(38, 26)),
};

const items = Object.values(DATA.stalls).flatMap(stall => stall.pitches.map(p => ({ ...p, maker: stall.name })));

export function showInventions(place, goods, sfx) {
  const kept = items.filter(item => goods[item.id]);
  if (!kept.length) return;
  place.className = 'sheet-section';
  place.innerHTML = `<h2>Inventions from Martia · ${kept.length} of ${items.length}</h2>` +
    kept.map(p => `<div class="deed ware">
      <span class="ware-pic">
        <svg class="ware-svg" viewBox="0 0 64 64" stroke="#352516" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <ellipse cx="32" cy="54" rx="22" ry="3" fill="#352516" stroke="none" opacity=".15"/>
          ${pictures[p.id]}
        </svg>
      </span>
      <span class="deed-text"><b>${p.name}</b> · ${p.maker}<br><span class="muted" role="status">${p.flaw}</span></span>
      <button type="button" data-try="${p.id}">${p.use}</button>
    </div>`).join('');
  for (const button of place.querySelectorAll('[data-try]')) {
    const p = kept.find(item => item.id === button.dataset.try);
    const row = button.closest('.ware');
    button.addEventListener('click', () => {
      sfx[p.sound](0.5);
      row.querySelector('[role=status]').textContent = p.result;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (const part of row.querySelectorAll('animateTransform')) part.beginElement?.();
      }
    });
  }
}

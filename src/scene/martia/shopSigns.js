import * as THREE from 'three';

// The little shops and workshops keep their original trade marks. The names
// belong to those trades, in the plan's street order (independent of LOD).
const NAMES = {
  loaf: ['Three Rye Loaves', 'Ginger & Pear', 'The Last Crust', 'Lark Bakery', 'The Butter Roll', 'Honeyhill Breads', 'The Mill Wheel', 'Apple Turnover', 'Hearth & Grain', 'Cloud Cakes', 'The Old Oven', 'Barley Brothers', 'Finch & Flour', 'The Foxglove Bakery'],
  fish: ['Silver Fins', 'The Red Net', 'Catch of the Day', 'Alder & Eel', 'Saltmouth Fish', 'Brine & Smoke', 'Otter Wharf', 'Blue Heron Trout'],
  needle: ['The Silk Knot', 'Thimble & Pin', 'Swift Tailors', 'Madder & Moss', 'Goldfinch Lace', 'The Long Hem', 'Wild Rose Silks', 'Mending by Meg', 'Linen & Flax', 'The Wool Basket', 'Amber Loom', 'Robin’s Ribbons'],
  boot: ['Pike’s Riding Boots', 'The Red Heel', 'Treadwell Shoes', 'The Spare Sole', 'The Cobbler’s Bench', 'Field & Hide', 'The Little Slipper', 'Badger Boots', 'Briar Leather', 'Hobnail & Son'],
  pot: ['Marsh Clay', 'The Potter’s Wheel', 'Bowl & Basin', 'Copper Kettle', 'Red Earth Pots', 'Wren Stoneware', 'The Blue Jug'],
  book: ['The Brass Bookmark', 'Crow & Quill', 'The Open Page', 'Dry Ink', 'Oakleaf Books', 'The Map Case', 'Swift Press', 'Rook Bindery', 'The Reading Fox', 'Papers & Pens', 'The Book Burrow'],
  tankard: ['The Idle Pike', 'The Merry Mole', 'Fox & Hound', 'The Copper Cup', 'Pearwood Cider', 'The Long Pour', 'Fallow Ale', 'The Sleeping Boar', 'Barrel & Bee', 'The Crooked Elm', 'The Red Mare', 'The Thirsty Badger'],
  key: ['Lock & Latch', 'The Brass Ward', 'The Key Chest', 'Turner & Sons', 'The Iron Door', 'Keeper’s Locks', 'The Spare Key', 'Seven Bolts', 'Brass & Bit', 'The Secret Drawer', 'Locksmith Lane', 'Gable Hinges', 'Blue Steel Keys', 'The Little Lock', 'The Old Gate', 'Bolt & Brace', 'The Puzzle Chest'],
  cog: ['The Gilded Gear', 'Oak Clockworks', 'The Round Dial', 'Fine Springs', 'Rivet & Ring', 'The Winding Wheel', 'Tinkers’ Hall', 'The Copper Finch', 'Southwind Clocks', 'The Music Box', 'Hour & Hand', 'The Brass Beetle', 'The Water Wheel', 'Little Engines'],
  anvil: ['Copper & Coal', 'Farrier’s Pride', 'Iron Leaf', 'The Horseshoe', 'The Red Hammer', 'Chain & Hook', 'Elm Toolworks', 'The Black Tongs', 'Steel & Stone', 'The Nail Works'],
};

export function nameShops(boards) {
  const seen = {};
  for (const board of boards) {
    const { trade } = board;
    const index = seen[trade] ?? 0;
    const list = NAMES[trade];
    board.text = list[index] ?? list[index % list.length] + ' ' + (1 + Math.floor(index / list.length));
    seen[trade] = index + 1;
  }
}

// One opaque, lamp-lit draw for any number of painted boards. Four pixels
// of bleed at every edge keep the next shop's color out of a distant sign.
export function shopSigns(boards) {
  if (!boards.length || typeof document === 'undefined') return null;
  const W = 384, H = 56, cols = Math.min(5, boards.length);
  const canvas = document.createElement('canvas');
  canvas.width = W * cols;
  canvas.height = H * Math.ceil(boards.length / cols);
  const ctx = canvas.getContext?.('2d');
  if (!ctx) return null;

  const positions = [], uv = [], indices = [];
  for (const [i, board] of boards.entries()) {
    const { corners } = board;
    const l = W * (i % cols), t = H * Math.floor(i / cols);
    const x0 = (l + 4) / canvas.width, x1 = (l + W - 4) / canvas.width;
    const y0 = 1 - (t + H - 4) / canvas.height, y1 = 1 - (t + 4) / canvas.height;
    positions.push(...corners.flat());
    uv.push(x0, y0, x1, y0, x1, y1, x0, y1);
    const a = 4 * i;
    indices.push(a, a + 1, a + 2, a, a + 2, a + 3);
  }
  const paint = () => {
    for (const [i, board] of boards.entries()) {
      ctx.save();
      ctx.translate(W * (i % cols), H * Math.floor(i / cols));
      ctx.fillStyle = '#' + board.color.toString(16).padStart(6, '0');
      ctx.fillRect(0, 0, W, H);
      const wash = ctx.createLinearGradient(0, 0, 0, H);
      wash.addColorStop(0, '#271408b0');
      wash.addColorStop(0.32, '#190e0a30');
      wash.addColorStop(1, '#140c0ab0');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#d4ad62';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(8, 8, W - 16, H - 16);
      for (const x of [22, W - 22]) {
        ctx.save();
        ctx.translate(x, H / 2);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#efd596';
        ctx.fillRect(-4, -4, 8, 8);
        ctx.restore();
      }
      const caps = board.caps;
      ctx.font = (caps ? 'bold 27px ' : 'bold 32px ') + '"IM Fell English", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const text = caps ? board.text.toUpperCase() : board.text;
      ctx.fillStyle = '#140b07';
      ctx.fillText(text, W / 2, 31, W - 72);
      ctx.fillStyle = '#fff0c0';
      ctx.fillText(text, W / 2, 29, W - 72);
      ctx.restore();
    }
  };
  paint();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  if (document.fonts?.status === 'loading') document.fonts.ready.then(() => {
    paint();
    map.needsUpdate = true;
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  const signs = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map }));
  signs.name = 'martia-trade-names';
  signs.receiveShadow = true;
  return signs;
}

import {
  BufferGeometry, BufferAttribute, Float32BufferAttribute, Mesh, Group, Color, Vector3, MathUtils,
} from './shared-three.js';
import { surface, CLOTH, PLATE, HIDE, EYE, HORN, MAIL } from './watchSurface.js';

const { sin, cos, PI, abs } = Math;
const steel = 0x93a3af, blued = 0x53657a, gold = 0xd5a660, leather = 0x553629;
const wool = 0x254567, mail = 0x485159, shadow = 0x211820, ivory = 0xe1ceaa;
const tint = (color, scale) => new Color(color).multiplyScalar(scale);
const blend = (a, b, t) => new Color(a).lerp(new Color(b), t);

// Work in millimetres, facing +Z. Join successive contours with indexed
// triangles and smooth across their seams. Only the six moving parts draw.
class Part {
  positions = [];
  colors = [];
  finishes = [];
  uv = [];
  indices = [];

  grid(rows, sides, finish, point, reverse = false) {
    const start = this.finishes.length, paint = new Color();
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < sides; j++) {
        const [x,y,z,color,shade=1,u=0,v=0] = point(i, j * 2*PI/sides, j);
        this.positions.push(x*.001, y*.001, z*.001);
        paint.set(color).multiplyScalar(shade);
        this.colors.push(paint.r,paint.g,paint.b);
        this.finishes.push(finish);
        this.uv.push(u,v);
        if (i === 0) continue;
        const a = start+(i-1)*sides+j, b = j+1 === sides ? a-j : a+1;
        const c = a+sides, d = b+sides;
        if (reverse) this.indices.push(a,c,b, b,c,d);
        else this.indices.push(a,b,c, b,d,c);
      }
    }
  }

  // Horizontal sections from foot to crown: height, radii, offsets, shade.
  loft(color, finish, sections, shape, sides = 24) {
    this.grid(sections.length, sides, finish, (i,a) => {
      const [y,w,d,z=0,x=0,shade=1] = sections[i];
      const pt = [x+w*sin(a), y, z+d*cos(a), color, shade];
      shape?.(pt, a, i);
      if (finish===MAIL) pt.push(a/(2*PI)*Math.round(w*.56), y*.151);
      return pt;
    });
  }

  // Carry a cross section along a curved ridge, finger, horn or tail.
  sweep(color, finish, path, sides = 10, aspect = 1, axis = [1,0,0]) {
    const centers = path.map(([x,y,z]) => new Vector3(x,y,z));
    const along = new Vector3(), right = new Vector3(), up = new Vector3(...axis);
    this.grid(path.length, sides, finish, (i,a,j) => {
      if (!j) {
        along.subVectors(centers[Math.min(i+1,path.length-1)], centers[Math.max(i-1,0)]).normalize();
        right.crossVectors(along,up).normalize();
        up.crossVectors(right,along).normalize();
      }
      const [x,y,z,r,shade=1,dye=color] = path[i];
      const h = r*cos(a), w = r*sin(a)*aspect;
      return [x+h*up.x+w*right.x, y+h*up.y+w*right.y, z+h*up.z+w*right.z,
        dye, shade, a, i/(path.length-1)];
    });
  }

  boss(color, finish, x,y,z,w,h,d, sides=10) {
    this.grid(7,sides,finish,(i,a) => {
      const t = (i-3)*PI/6;
      return [x+w*sin(a)*cos(t),y+h*sin(t),z+d*cos(a)*cos(t),color,.88+.12*sin(t)];
    });
  }

  mesh(name) {
    const geometry = new BufferGeometry();
    geometry.setIndex(this.indices);
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions,3));
    geometry.setAttribute('color', new Float32BufferAttribute(this.colors,3));
    geometry.setAttribute('finish', new BufferAttribute(new Uint8Array(this.finishes),1));
    geometry.setAttribute('uv', new Float32BufferAttribute(this.uv,2));
    geometry.computeVertexNormals();
    const mesh = new Mesh(geometry, surface);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = name;
    return mesh;
  }
}

// Longitudinal sections, from nape to nose. Each pair marks the next
// anatomical landmark from the midline down to the edge of the lip.
function muzzle(part, hide, sections, light) {
  const half = sections[0].length/2 - 1;
  for (const end of [0,-1]) {
    const row = sections.at(end);
    const cap = [row[0]+(end === 0 ? -1 : 1)];
    for (let j=0; j<=half; j++) cap.push(0,(row[2]+row.at(-1))*.5);
    if (end === 0) sections.unshift(cap);
    else sections.push(cap);
  }
  part.grid(sections.length, half*2, HIDE, (i,a,j) => {
    const [z,...contour] = sections[i];
    const k = Math.min(j,half*2-j);
    const x = contour[2*k], y = contour[2*k+1];
    return [j>half ? -x : x, y, z, hide, light[k]];
  }, true);
}

function face(head, jaw, eyes, hide, style) {
  const shade = tint(hide,.48), ridge = blend(hide,0xc8b991,.12);
  const chin = blend(hide,0xdbc28c,.29);
  muzzle(head,hide,[
    [-140, 0,112,  9,110, 15,103, 19,96,  20,85,  19,73,  16,64,  10,59, 0,58],
    [-106, 0,182, 48,176, 86,152, 111,121,117,84, 107,55, 84,27,  51,10, 0,0],
    [ -46, 0,212, 65,201, 110,174,137,129,145,89, 138,45, 119,10, 72,-9, 0,-16],
    [  18, 0,211, 70,198, 110,170,138,123,147,84, 140,48, 123,24, 80,18, 0,12],
    [  66, 0,193, 61,182, 104,157,125,121,133,85, 131,52, 121,32, 81,27, 0,25],
    [  99, 0,165, 56,156, 91,142, 103,113,117,87, 118,57, 113,34, 79,29, 0,28],
    [ 136, 0,139, 42,133, 70,120, 81,101, 97,82,  104,58, 103,28, 76,24, 0,23],
    [ 171, 0,114, 35,111, 59,103, 73,89,  86,73,   97,52,  98,24, 73,20, 0,20],
    [ 212, 0,104, 30,102, 56,95,  72,88,  82,74,   92,54,  94,32, 70,27, 0,27],
    [ 243, 0,105, 29,103, 54,94,  69,85,  78,74,   86,53,  86,34, 66,30, 0,31],
    [ 266, 0,95,  21,94,  35,87,  49,77,  60,62,   65,46,  61,32, 47,29, 0,29],
    [ 280, 0,70,  13,69,  21,64,  28,58,  32,50,   33,42,  30,34, 22,31, 0,30],
    [ 284, 0,50,   5,49,   8,47,  10,46,  11,44,   12,42,  11,40,  8,38, 0,37],
  ],[1.19,1,.85,.57,.83,1.08,.78,.32,.17]);
  // The lip, gum and mandible rotate around the hinge behind the eye.
  muzzle(jaw,chin,[
    [-42,0,36,  57,33, 87,26,  98,4,    89,-36, 57,-61, 0,-70],
    [ 25,0,33,  77,31, 108,25, 117,1,  104,-42, 73,-69, 0,-78],
    [ 84,0,28,  81,26, 106,23, 110,2,   97,-30, 70,-56, 0,-71],
    [134,0,20,  67,18, 94,15,   96,-1,  87,-25, 61,-44, 0,-56],
    [172,0,14,  62,13, 88,12,   91,-4,  80,-24, 51,-40, 0,-50],
    [216,0,22,  61,21, 84,19,   88,2,   78,-21, 53,-37, 0,-46],
    [246,0,26,  56,24, 76,21,   79,4,   73,-20, 50,-39, 0,-45],
    [264,0,23,  40,22, 52,18,   57,5,   51,-15, 35,-28, 0,-33],
    [274,0,14,  17,14, 24,12,   27,5,   24,-5,  16,-10, 0,-11],
  ],[.05,.1,.52,1.05,.85,.65,.48]);
  head.boss(0x3e1e24,CLOTH,0,28,152,91,16,117,20);
  jaw.boss(0x552b2a,CLOTH,0,11,144,64,10,92,16);
  for (const s of [-1,1]) {
    const line = (color, path, aspect=1, finish=HIDE, sides=10) =>
      head.sweep(color,finish,path.map(([x,...p])=>[s*x,...p]),sides,aspect);

    // Set the amber eye into a swept almond-shaped socket. Only the
    // aperture moves when blinking, leaving the brow and cheek in place.
    function orbit(part, finish, rings) {
      part.grid(rings.length,32,finish,(i,a) => {
        const [width,height,depth,color] = rings[i];
        const u = width*cos(a), v = height*sin(a)*(.8+.2*abs(sin(a)));
        return [s*(111+.63*u+.78*depth), (part===head?110:0)+v+.22*u, 110-.78*u+.63*depth,
          color, 1, (u+4)/15, v/13];
      }, s<0);
    }
    orbit(head,HIDE,[[43,27,-7,shade],[33,20,6,ridge],[28,15,9,hide],[25,13,7,shadow],[22,11,1,shadow],[0,0,0,shadow]]);
    orbit(eyes,EYE,[[26,14,6,0x894412],[21,12,10,0xe69428],[15,10,13,0xfabb48],[8,6,15,0xffd76a],[0,0,16,0xffdc7a]]);
    eyes.boss(0xfff8df,CLOTH,s*119,4,124,2.1,2.1,2.1,8);

    line(shade,[[59,111,165,2],[79,127,145,15],[107,146,112,25],[132,161,65,28],[137,168,24,20],[148,181,-21,2]],.7);
    line(hide,[[62,121,162,2],[82,137,142,14],[110,158,109,21],[128,172,66,24],[137,180,23,16],[147,181,-20,1]],.73);
    line(ridge,[[74,133,160,1],[91,150,135,5],[119,169,101,7],[135,181,62,5],[144,186,20,1]],.7);
    line(hide,[[74,74,194,1],[97,72,148,13],[117,75,106,17],[141,88,66,23],[154,101,12,31],[169,117,-67,5]],.83);
    for (let i=0;i<3;i++) {
      const h = 36+i*38, l = 133+i*12;
      line(i===1?hide:shade,[[111,h-3,84,5],[136,h,39,20],[149,h+7,-3,28],[158,h+13,-43,18],
        [l+46,h+22,-92,10,.83],[l+57,h+34,-148-i*8,.4,.55]],.8);
      line(ridge,[[136,h+8,52,.4],[155,h+16,4,6],[170,h+23,-43,4],[l+48,h+30,-101,.3]]);
    }
    // Raised nostril rim around a recessed dark opening.
    const nose = [[27,16,-10,hide],[25,15,0,hide],[19,12,7,ridge],[14,8,8,shade],[12,6,4,shadow],[0,0,2,shadow]];
    head.grid(nose.length,22,HIDE,(i,a)=>{
      const [w,h,d,color]=nose[i], u=w*cos(a), v=h*sin(a);
      return [s*(65+.67*u-.42*v+.6*d),85+.77*v+.65*d,244-.74*u-.39*v+.49*d,color];
    }, s<0);
    for(let i=0;i<6;i++) {
      const z = 119+i*23, x = 96-i*3.3, y = i<4?24:32;
      const length = [15,29,17,14,39,18][i];
      head.sweep(ivory,HORN,[[s*x,y+14,z,8,.58],[s*(x+3),y,z,7],[s*(x+3),y-length*.58,z-1,4.5],[s*x,y-length,z-6,.4]]);
      const lower = s*(78-i*3);
      jaw.sweep(ivory,HORN,[[lower,4,z+7,5,.4],[lower,15,z+8,4,.7],[lower,27,z+4,.2]],7);
    }
    for (let i=0;i<5;i++) {
      const z=64+i*34;
      jaw.sweep(hide,HIDE,[[s*(101-i*6),-7,z,11],[s*(107-i*6),-19,z-12,9],[s*(113-i*6),-31,z-33,.5]],8);
    }
    // Horn growth rings and a dark keratin tip. Each knight has a
    // different sweep, from the close crest to a wide pair of hooks.
    const crown = style === 'spire'
      ? [[88,170,0,47],[124,208,-42,42],[137,246,-96,32],[128,286,-145,23],[110,335,-165,13],[99,402,-164,.3]]
      : style === 'hook'
      ? [[91,166,0,53],[139,201,-46,49],[189,221,-99,39],[224,252,-121,27],[238,299,-103,14],[227,338,-54,.3]]
      : [[89,170,1,52],[122,211,-43,44],[147,237,-100,35],[160,251,-170,25],[172,279,-232,13],[182,325,-287,.3]];
    const horn = [];
    for(let i=0;i<crown.length-1;i++) {
      for(let j=0;j<6;j++) {
        const t = (i+j/6)/5;
        // Interpolate tangents at the growth rings, including the turn
        // back towards the brow on Oren's horns.
        const u = j/6;
        const [x,y,z,r] = crown[i].map((b,k)=>{
          const a = crown[Math.max(0,i-1)][k], c = crown[i+1][k], d = crown[Math.min(i+2,crown.length-1)][k];
          return b + .5*u*(c-a + u*(2*a-5*b+4*c-d + u*(3*(b-c)+d-a)));
        });
        const color = blend(0x453329,0xcdab76,Math.sin(PI*t)**2);
        horn.push([x,y,z,r*(1+.054*cos(j*PI)),.88+.12*cos(j*PI),color]);
      }
    }
    horn.push(crown.at(-1));
    line(0x392622,horn,.86,HORN,16);
    line(shade,[[61,137,36,16],[83,158,12,48],[97,176,-12,57],[111,194,-32,51],[117,198,-36,42],[122,199,-38,16]],.9);
  }
  // A row of swept cranial plates continues over the crown.
  for (const [y,z,r] of [[99,221,16],[111,171,19],[142,128,22],[177,81,25],[199,31,30],[204,-24,32],[183,-79,29],[145,-114,21]]) {
    head.sweep(hide,HIDE,[[0,y-14,z+15,r*.67,.55],[0,y+3,z,r],[0,y+r*.77,z-r, r*.63,1.2],
      [0,y+r*1.6,z-r*2.45,.5,.6]],10,.74);
  }
}

// Roll the exposed rim of each overlapping plate back onto itself. Shade
// the tucked-in edge to keep the joint readable in indirect light.
function lame(part, color, x,y,z, w,d,h, drop, trim=gold) {
  part.loft(color, PLATE, [
    [2,w*.6,d*.6,0,0,.21],[0,w-8,d-8,0,0,.31],[0,w,d,0,0,.78],[4,w+1,d+1],
    [9,w,d],[11,w-3,d-3,0,0,.62],[h*.56,w-8,d-7],[h,w-14,d-14,0,0,.43],
    [h,w-26,d-26,0,0,.26],[h-9,w*.56,d*.56,0,0,.18],
  ], (pt,a,i)=>{
    pt[0] += x;
    pt[1] += y + drop(a)*(1-i*.075);
    pt[2] += z;
    if (i>0 && i<5) pt[3]=trim;
  });
}

function cuirass(body, hide) {
  // Countershading under the throat continues up to the chin.
  const throat = blend(hide,0xedcf98,.24);
  body.loft(hide,HIDE,[
    [1380,127,119,-12],[1490,141,134,-12],[1550,134,127,-9,0,.58],
    [1612,116,125,0],[1672,113,119,18],[1746,99,101,27,0,.56],
  ],(pt,a)=> {
    if (cos(a)>.65) pt[3]=throat;
    if (cos(a)>.87) pt[2]+=5;
  });
  for (let j=0;j<4;j++) {
    const y = 1544+j*36;
    body.sweep(throat,HIDE,[[-74,y+6,95+j*3,1],[-51,y,112+j*3,7],[0,y-13,131+j*4,9],
      [51,y,112+j*3,7],[74,y+6,95+j*3,1]],8,.45,[0,1,0]);
  }
  body.loft(mail,MAIL,[[895,194,141],[1040,177,128],[1290,245,164],[1434,247,148],[1495,128,105]]);
  const point = a => -37*Math.pow(Math.max(cos(a),0),7);
  // Articulated fauld, breastplate and raised central keel.
  for (let j=0;j<3;j++)
    lame(body,blued,0,947+j*61,0,211+j*2,161+j*6,97,point, j===0?gold:steel);
  body.loft(steel,PLATE,[
    [1103,198,157],[1105,214,171],[1113,216,174],[1120,216,173],
    [1130,211,171,0,0,.71],[1164,217,181],[1255,241,195,4],
    [1330,264,195,8],[1395,267,178,5],[1458,235,145],[1492,149,121],
  ],(pt,a,i)=>{
    const front = Math.max(cos(a),0);
    pt[2] += 19*Math.pow(front,45)+9*front;
    pt[1] += point(a)*(1-i*.1);
    if(i<4) pt[3]=gold;
    if(i>7 || abs(sin(a))>.91) pt[4]*=.7;
  },40);
  // The flared gorget turns in towards a padded collar at the neck.
  body.loft(blued,PLATE,[
    [1443,174,154,0,0,.24],[1442,224,217],[1447,226,219],[1452,226,219],
    [1455,221,213,0,0,.54],[1488,204,190],[1509,172,165],[1511,165,159,0,0,.41],
    [1518,164,163],[1524,165,161],[1530,162,160],[1561,150,148],
    [1568,152,151],[1576,151,149],[1577,142,140],[1570,111,105,0,0,.24],
  ],(pt,a,i)=>{
    pt[1]+=point(a)*(1.42-.054*i);
    if (i>=1 && i<=3) pt[3]=steel;
    if (i===8 || i===9 || (i>=12 && i<=14)) pt[3]=gold;
    if (i===15) pt[3]=leather;
  },36);
  // Winged watch badge in chased brass with a turquoise stone.
  for (const s of [-1,1]) {
    for (let j=0;j<3;j++) {
      const y=1262+j*29;
      body.sweep(gold,PLATE,[
        [s*15,y-20,231,5],[s*48,y-8,222,13],[s*83,y+8,207,12],
        [s*(111+j*17),y+34,190-j*12,8],[s*(134+j*21),y+66,177-j*23,1],
      ],10,.46,[0,1,0]);
    }
    for (let j=0;j<3;j++) {
      const a=.42+j*.33;
      body.boss(gold,PLATE,s*217*sin(a),1134+point(a),177*cos(a)+6,5,5,5,8);
    }
  }
  body.boss(gold,PLATE,0,1288,232,39,57,13,16);
  body.boss(0x288a84,PLATE,0,1288,240,26,39,14,14);
  body.sweep(gold,PLATE,[[0,1083,203,1],[0,1177,214,5],[0,1241,231,6]],8);
}

function arm(body, s, hide) {
  const shoulder = 293*s;
  const z = s*24;
  // The elbow sits behind the shoulder. The open hand rests forward
  // and slightly inboard of the outside edge of the vambrace.
  body.loft(mail,MAIL,[
    [958,62,63,12+z,s*338],[1055,77,80,-32+z,s*338],[1140,77,79,-30,s*330],
    [1278,97,103,-10,s*308],[1412,88,107,0,shoulder],
  ]);
  body.loft(blued,PLATE,[
    [985,71,81,-10+z,s*340],[1048,91,100,-37+z,s*339],
    [1088,91,94,-32+z,s*339],[1119,85,90,-31+z,s*338],
  ],(pt,a)=>{pt[1]+=cos(a)*17;});
  body.boss(gold,PLATE,419*s,1060,-32+z,15,17,18);
  for (let j=0;j<2;j++) {
    lame(body,steel,s*(319-12*j),1226+j*74,-11+8*j,108+j*7,126+j*10,
      113,a=>-22*s*sin(a)-13*cos(a), j===0?gold:blued);
  }
  const slope = a=>-25*s*sin(a)-19*cos(a);
  body.loft(blued,PLATE,[
    [1372,94,113,0,0,.19],[1375,142,173],[1380,144,175],[1388,142,173],[1391,138,170,0,0,.61],
    [1400,138,170],[1442,128,160],[1493,106,130],[1524,65,86],[1536,29,45],[1538,0,0],
  ],(pt,a,i)=>{
    pt[0]+=shoulder-s*2*i;
    pt[1]+=slope(a)*(1-i*.10);
    if(i>0 && i<4) pt[3]=gold;
  },32);
  for (let j=-1;j<=4;j++) {
    const a=s*j*.41;
    body.boss(gold,PLATE,shoulder-10*s+135*sin(a),1414+slope(a)*.46,167*cos(a),7,7,6,8);
  }
  body.loft(steel,PLATE,[
    [779,43,47,111,314],[781,72,72,111,314],[799,72,75,105,315],[804,69,70,101,316, .6],
    [864,72,81,65,326],[943,85,92,28,339],[991,87,98,5,340],[1005,91,99,-2,340],
    [1012,92,99,-5,340],[1014,69,72,-5,340],
  ].map(([y,w,d,z,x,light])=>[y,w,d,z,x*s,light]),(pt,a,i)=>{
    pt[1]+=34*cos(a);
    pt[2]+=z+8*Math.pow(Math.max(cos(a),0),8);
    if(i<3||i>6)pt[3]=gold;
  });
  const dark = tint(hide,.62);
  body.loft(dark,HIDE,[
    [667,19,42,160,s*315],[682,39,64,157,s*318],[726,45,61,139,s*322],
    [772,54,57,120,s*313],[827,53,56,96,s*316],
  ],pt=>{pt[2]+=z;},16);
  for (let i=0;i<4;i++) {
    const f=111+i*31+z, y=687+abs(i-1.7)*9;
    body.sweep(hide,HIDE,[
      [s*332,y+31,f-11,20,.64],[s*342,y,f,18],[s*334,y-34,f+7,16],
      [s*313,y-51,f+10,14,.8],[s*295,y-50,f+11,10,.62],
    ],10,1,[0,0,1]);
    body.sweep(0x50382c,HORN,[[s*306,y-50,f+10,12],[s*289,y-48,f+10,9],
      [s*278,y-35,f+10,4],[s*275,y-23,f+9,.4]],8,1,[0,0,1]);
  }
  body.sweep(hide,HIDE,[[s*303,759,149+z,24],[s*291,727,180+z,23],
    [s*284,706,210+z,19],[s*293,678,221+z,14],[s*295,661,221+z,1,.34]],12);
}

function leg(legs,s) {
  const x = 148*s, z = 42*s;
  const shin = (pt,a)=>{
    pt[0]+=x;
    pt[2]+=z+9*Math.pow(Math.max(cos(a),0),10);
  };
  legs.loft(mail,MAIL,[[398,64,68],[489,73,70,16],[560,82,81,20],
    [705,84,93,8,-35*s],[867,89,88,0,-62*s]],(pt,a,i)=>{
    pt[0]+=x;
    pt[2]+=z*(1-i*.24);
  },16);
  // A fitted greave follows the calf in back, with a ridge over the shin.
  legs.loft(steel,PLATE,[
    [125,66,78],[129,73,81],[141,73,82],[146,69,79,0,0,.6],[202,64,75],
    [310,76,95,-8],[385,85,99,-4],[443,86,88,12],[451,91,95,12],[461,91,95,12],[462,81,81,12],
  ],(pt,a,i)=>{
    shin(pt,a);
    pt[1]+=cos(a)*12;
    if(i<3||i>7)pt[3]=gold;
  });
  for (let j=0;j<3;j++)
    legs.boss(gold,PLATE,x+s*(49+6*j),237+j*76,z+[52,55,65][j],5,5,6,8);
  legs.loft(blued,PLATE,[
    [441,85,91,17],[449,94,99,17],[457,94,99,17],[501,99,110,21],[541,99,107,21],
    [562,94,103,21],[567,97,105,21],[575,97,105,21],[580,83,83,20],
  ],(pt,a,i)=>{
    shin(pt,a);
    pt[1]+=(i-3)*4*cos(a);
    if(i>5||i<2)pt[3]=gold;
  });
  legs.sweep(gold,PLATE,[[x,453,z+126,1],[x,502,z+140,10],[x,539,z+137,8],[x,585,z+132,1]],8,.72);
  const boot = (pt,a)=>{
    pt[0]+=x+s*.23*pt[2];
    pt[2]+=z;
  };
  legs.loft(0x382722,CLOTH,[
    [1,0,0,55],[1,82,154,55],[8,86,158,55],[26,85,156,55],[33,82,151,55,0,.53],
    [39,68,127,34],[58,64,105,16],[87,59,78,1],[127,56,63,0],[174,60,65],
  ],boot);
  // Individually overlapping sabaton lames cover the instep.
  for (let j=0;j<4;j++) {
    const f=165-48*j, h=73+23*j;
    const width=[74,82,85,76][j];
    legs.loft(j===3?blued:steel,PLATE,[
      [31,width-5,47,f],[36,width,51,f],[h*.72,width,52,f],[h-6,width*.74,47,f],
      [h,width*.32,27,f],[h+2,0,0,f],
    ],(pt,a,i)=>{
      boot(pt,a);
      if(i>1) pt[1]-=cos(a)*(j===3?18:11);
      if(i<2)pt[3]=blued;
    },16);
  }
}

function uniform(legs) {
  // A pleated surcoat under the belt and the pair of hip plates.
  const fold = (pt,a,i)=>{
    const ripple = (sin(a*13+.38*sin(7*a))+.42*sin(21*a))*(1-i/6);
    pt[0]+=9*sin(a)*ripple;
    pt[1]+=(12*cos(4*a)-87*Math.pow(Math.max(0,cos(a)),16))*(1-i/6);
    pt[2]+=17*cos(a)*ripple;
    pt[4]*=.86+.28*ripple;
    if(i===1||i===2)pt[3]=gold;
  };
  legs.loft(wool,CLOTH,[
    [629,252,202],[638,253,203],[646,252,202],[651,252,202],
    [703,245,182],[798,226,157],[900,192,137],
  ],fold,96);
  for(const s of [-1,1]) {
    for(let i=0;i<3;i++) {
      const y=639+i*76, x=s*(161-i*11);
      legs.loft(blued,PLATE,[
        [y,94,40,111,x],[y+3,101,45,111,x],[y+10,100,46,111,x],
        [y+15,98,43,111,x, .58],[y+63,93,38,110,x],[y+78,87,34,109,x, .64],
      ], (pt,a,j)=>{
        pt[1]+=(s*25*sin(a)+16*cos(2*a))*(1-j*.12);
        pt[2]+=(2-i)*9-s*55*sin(a);
        if(j<3)pt[3]=i===0?gold:steel;
      },20);
      legs.boss(gold,PLATE,x+s*60,y+44,112+(2-i)*9,6,6,6,8);
    }
  }
  legs.loft(leather,CLOTH,[
    [855,197,148],[858,210,154],[866,212,155],[870,211,154,0,0,.67],
    [932,205,149],[937,206,151],[945,205,150],[949,198,145],
  ],(pt,a,i)=>{
    pt[1]-=17*cos(a);
    if(i>=4) pt[1]+=14;
  });
  for (const s of [-1,1]) {
    for (let j=0;j<3;j++) {
      const a=.46+j*.39;
      legs.boss(gold,PLATE,s*209*sin(a),901-17*cos(a),152*cos(a),7,7,7,8);
    }
  }
  legs.sweep(gold,PLATE,[[-53,846,156,8],[-58,854,156,8],[-58,915,156,8],[-50,923,156,8],
    [50,923,156,8],[58,915,156,8],[58,854,156,8],[50,846,156,8],[-55,846,156,8]],10,1,[0,0,1]);
  legs.sweep(gold,PLATE,[[-63,885,167,6],[7,885,159,6],[19,885,155,2]],8,1,[0,1,0]);
}

function buildTail(tail,hide) {
  const path=[];
  for(let i=0;i<=36;i++) {
    const t=i/36;
    const x=180*t*t*sin(5*t);
    const y=-756*sin(t*1.74)+52*t*t*t;
    const z=-1000*t;
    const r=114*(1-t)**.85+.3;
    path.push([x,y,z,r,.83+.15*cos(28*t)]);
    if(i%3===1 && i<33) {
      const slope = 1.315*cos(t*1.74)-.156*t*t;
      const up = r/Math.hypot(1,slope);
      const spine = (h,back,width) => [x,y+up*(h-back*slope),z-up*(h*slope+back),r*width];
      tail.sweep(tint(hide,.61),HIDE,[spine(.54,0,.39),spine(1,0,.31),spine(1.27,.14,.2),
        [...spine(1.63,.73,.004),.87,ivory]],9);
    }
  }
  tail.sweep(hide,HIDE,path,20,1.08);
}

export function createWatch({ name, scales, x, y, z, facing }) {
  const group = new Group();
  group.name = name;
  group.position.set(x,y,z);
  group.rotation.y = facing;
  const headPart = new Part(), jawPart = new Part(), eyePart = new Part();
  const style = name === 'Dame Kesra' ? 'spire' : name === 'Sir Oren' ? 'hook' : 'swept';
  face(headPart, jawPart, eyePart, scales, style);
  const head = headPart.mesh('Head'), jaw = jawPart.mesh('Jaw'), eyes = eyePart.mesh('Eyes');
  head.position.set(0,1.674,.041);
  head.scale.x = style === 'spire' ? .94 : style === 'hook' ? 1.06 : 1;
  head.rotation.x = .145;
  eyes.position.y = .11;
  head.add(jaw,eyes);

  const lower = new Part(), upper = new Part(), tailPart = new Part();
  cuirass(upper,scales);
  uniform(lower);
  for (const s of [-1,1]) {
    leg(lower,s);
    arm(upper,s,scales);
  }
  buildTail(tailPart,scales);
  const body = upper.mesh('Cuirass'), tail = tailPart.mesh('Tail');
  body.scale.x = style === 'spire' ? .94 : style === 'hook' ? 1.045 : 1;
  body.rotation.y = style === 'hook' ? -.079 : .065;
  tail.position.set(0,.83,-.105);
  body.add(head);
  group.add(lower.mesh('Greaves'),body,tail);

  return {
    group,
    update(time, dt, player, speaking) {
      const dx = player.x-x, dz = player.z-z;
      const distance = Math.hypot(dx, player.y-y, dz);
      group.visible = distance < 42;
      if (!group.visible) return;
      const phase = time*1.94+x;
      const bearing = Math.atan2(dx,dz)-facing;
      const turn = Math.atan2(sin(bearing),cos(bearing));
      const watching = distance<6 && abs(turn)<2.2;
      const target = watching ? MathUtils.clamp(turn,-1.07,1.07) : sin(phase*.39)*.38;
      head.rotation.y = MathUtils.damp(head.rotation.y,target-body.rotation.y,6,dt);
      const nod = (distance<4 ? .086 : 0) + (speaking ? .036*sin(time*7) : 0);
      head.rotation.x = MathUtils.damp(head.rotation.x,.145 + sin(phase)*.017 + nod,9,dt);
      body.position.y = sin(phase)*.006;
      body.rotation.z = .012*sin(phase*.51);
      jaw.rotation.x = speaking ? .096 + sin(time*17)*.064 + sin(time*8)*.024 : .007;
      tail.rotation.y = sin(phase*.8)*.19;
      eyes.scale.y = Math.min(1,abs(((time+abs(x))%4.311)-2)*13+.03);
    },
  };
}

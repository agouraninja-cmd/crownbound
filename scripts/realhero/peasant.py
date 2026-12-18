"""Rebuild the field hand and its walk. Run from the repository root with
blender -b -t 4 --factory-startup --python-exit-code 1 -P scripts/realhero/peasant.py -- /path/to/Fieldhand.blend
Uses the game's own MakeHuman meshes and exports its native skin buffer format.
"""
import sys
import json
from pathlib import Path
from math import sin, cos, pi
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[2]
HERO = ROOT / 'public/hero'
SOURCE = Path(__file__).parent / 'source'
sys.path.insert(0, str(Path(__file__).parent))
sys.dont_write_bytecode = True
from walk_action import make_rig, animate, N

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, N
scene.unit_settings.system = 'METRIC'
fields = dict(position=3, normal=3, uv=2, skinIndex=4, skinWeight=4, index=3, color=3)


def read(stem):
    header = json.loads((SOURCE / (stem+'.json')).read_text())
    data = (SOURCE / (stem+'.bin')).read_bytes()
    parts = {}
    for p in header['parts']:
        part = parts[p['name']] = {}
        for key, n in fields.items():
            if key in p:
                a = p[key]
                dtype = '<u2' if key in ('skinIndex', 'index') else '<f4'
                part[key] = np.frombuffer(data, dtype, a['length'], a['offset']).reshape(-1, n).copy()
    return header, parts


def select(part, mask):
    ids = np.full(len(mask), -1)
    ids[mask] = np.arange(mask.sum())
    triangles = ids[part['index']]
    return {k: triangles[(triangles >= 0).all(axis=1)] if k == 'index' else v[mask] for k, v in part.items()}


def append(a, b):
    base = len(a['position'])
    for k in a:
        a[k] = np.concatenate((a[k], b[k]+base if k == 'index' else b[k]))


def pigment(code):
    x = np.array(list(bytes.fromhex(code)))/255
    return np.where(x < .04045, x/12.92, ((x+.055)/1.055)**2.4)


def smooth(x, a, b):
    t = np.clip((x-a)/(b-a), 0, 1)
    return t*t*(3-2*t)


def blender_xyz(v):
    return v[:, [0, 2, 1]] * [1, -1, 1]


def game_xyz(v):
    return v[:, [0, 2, 1]] * [1, 1, -1]


# The open sleeves uncover the Harvester's forearms. Use the full head and
# hair from the bareheaded body. The two skin islands end inside the tunic.
header, parts = read('hero-harvester')
_, bare = read('hero')
body = select(parts['body'], parts['body']['position'][:, 1] < 1.2)
append(body, select(bare['body'], bare['body']['position'][:, 1] > 1.2))
parts['body'], parts['hair'] = body, bare['hair']
x, y, z = body['position'].T
# Match the width of the open cuffs while keeping both grips intact.
forearm = smooth(y,.79,.92)*(1-smooth(y,.985,1.02))
x += .18*forearm*(x-.167*np.sign(x))
z += .18*forearm*(z-.021)

# Cut away the coif and cord. Keep the linen roll on the inside of the
# sleeve and cut the working tunic to the hip so it clears the knees.
cloth = parts['clothes']
assert len(cloth['position']) == 15141, 'Harvester pattern has changed'
i = np.arange(len(cloth['position']))
cloth = parts['clothes'] = select(cloth, (i < 7004) | (i >= 10097))
x, y, z = cloth['position'].T
i = np.arange(len(x))
shirt = i < 2580
trousers = (i >= 2580) & (i < 4191)
hem = (i >= 4191) & (i < 5646)
cuffs = (i >= 5646) & (i < 7004)
wraps = i >= 7004

# Ease the wool across the shoulder and pull in the excess above the belt.
arm = np.sum((cloth['skinIndex'] >= 9)*cloth['skinWeight'], axis=1)
chest = shirt * (1-arm)
top = smooth(y, 1.025, 1.27)*shirt
x += .021*top*np.tanh(x/.105)
z += .012*top*np.tanh((z-.014)/.055)
waist = chest * (1-smooth(y,.977,1.16))
x *= 1-.093*waist
z -= .17*waist*(z-.028)
fold = .004*np.sin(y*104+x*27+z*13) + .003*np.sin(y*68-x*21)
z += fold*chest*smooth(y,.968,1.02)*(1-smooth(y,1.14,1.26))*np.sign(z-.018)
z += (shirt | cuffs)*arm*np.sin(135*y+18*x)*.003
y += cuffs*(.006*np.sin(57*x+29*z) + .009*np.sign(x))
x += shirt*.003*np.sin(69*y+23*z)*smooth(abs(x),.06,.18)
# Take up excess wool at the two facing seams below the armpit. Leave the
# shoulder line, outside of the sleeve and rolled cuff at their original fit.
underarm = shirt*smooth(y,1.018,1.078)*(1-smooth(y,1.15,1.225))
inner = (1-smooth(abs(x),.136,.177))*smooth(arm,.45,.79)
ribs = smooth(abs(x),.108,.145)*(1-smooth(arm,.24,.60))
x += np.sign(x)*underarm*(.013*inner-.012*ribs)
# Retain a little ease in the breeches, gathering them above the calf wraps.
ease = trousers*smooth(y,.397,.45)*(1-smooth(y,.51,.654))
x += .23*ease*(x-np.sign(x)*.098)
z += ease*(.19*(z-.012)+.005*np.sin(y*121+23*x))

# Bring the trouser fabric in under the hem. The thigh and the hanging
# fabric travel different distances during a long stride.
tuck = trousers*smooth(y,.65,.745)
x *= 1-.14*tuck
z -= .195*tuck*(z-.018)

drop = np.clip((.971-y)/.382,0,1)*hem
a = np.arctan2(x, z-.03)
x *= 1-.055*hem-.136*drop
z -= (.05*hem+.187*drop)*(z-.03)
y += drop*(.159+.009*np.sin(3*a+.65))+.008*drop**4*np.sin(a)**8
y += drop**8*(.004*np.sin(a*12+.8)+.003*np.sin(a*32+.2))
# Let the back and front panels bend with the leading thigh below the hips.
w = cloth['skinWeight']
follow = .71*smooth(drop[hem],.24,1)*(.74+.26*smooth(abs(x[hem]),.0,.095))
w[hem,1:] *= (follow/np.maximum(.0001,w[hem,1:].sum(axis=1)))[:,None]
w[hem,0] = 1-w[hem,1:].sum(axis=1)

tone = cloth['color'][:, 0].copy()
for mask, base, dye in [
        (shirt | hem,.25,'505b59'), (cuffs,.25,'968566'),
        (trousers,.48,'51473c'), (wraps,.12,'72664c')]:
    shade = np.clip(tone[mask]/base, .32, 1.28)
    grain = 1+.055*np.sin(105*x[mask]+19*y[mask])+.038*np.cos(107*z[mask]+76*y[mask])
    cloth['color'][mask] = pigment(dye)*(shade*grain)[:, None]
# Dust at the hem and knees, rubbed highlights on the folded sleeve.
dust = .11*drop**5+.085*trousers*np.exp(-((y-.47)/.048)**2)*smooth(z,.01,.05)
cloth['color'] += dust[:,None]*pigment('958161')
cloth['color'][hem] *= (1-.39*drop[hem]**9)[:,None]
cloth['color'][cuffs] *= (.9+.16*np.cos(173*y[cuffs]+21*x[cuffs]))[:,None]
cloth['color'][wraps] *= (.77+.21*smooth(y[wraps],.15,.37))[:,None]

# Uneven dye loss on the outer sleeve, rubbed elbows and a darker sweat
# line along the belt. Vary the deposits of earth where cloth meets boot.
def wear(points):
    x,y,z = points.T
    return (.44*np.sin(36*x+17*y+31*z)*np.sin(56*y-18*z) +
            .29*np.sin(114*z-97*x+28*y) + .20*np.cos(244*y+137*x+81*z) +
            .20*np.sin(384*x+496*y-315*z))


fleck = wear(cloth['position'])
cloth['color'] *= (1+.39*fleck)[:,None]
rub = shirt*arm*np.exp(-((y-1.075)/.080)**2)+.55*cuffs
cloth['color'] += ((.22+.15*fleck)*rub)[:,None]*pigment('b2a381')
cloth['color'] *= (1-.46*np.exp(-((y-.962)/.055)**2)*(hem | shirt))[:,None]
soil = (hem*smooth(drop+.13*fleck,.57,1) + wraps*(1-smooth(y+.08*fleck,.15,.39))
        + trousers*.72*np.exp(-((y-.476+.046*fleck)/.067)**2)*smooth(z,.01,.05))
soil = np.clip(soil*(.59+.42*fleck),0,.85)[:,None]
cloth['color'] = cloth['color']*(1-soil)+soil*pigment('59422c')*(1+.45*fleck[:,None])

# Fit a second layer of worn hide across the shoulders. Follow the sleeve
# weights as the arms swing. The narrow V exposes the linen at the collar.
def yoke(data):
    vertices, faces = [], []
    def point(j):
        weights = np.zeros(len(header['joints']))
        np.add.at(weights, data['skinIndex'][j], data['skinWeight'][j])
        return np.concatenate((data['position'][j], data['normal'][j], data['uv'][j], data['color'][j], weights))

    def opening(v):
        x,y,z = v[:3]
        neck = 1.212+3.4*abs(x)+max(0,.04-z)*4
        seam = 1.224 + .15*abs(x) - .032*smooth(z,-.04,.08) + .004*sin(59*x+16*z)
        return min(.23*(neck-y), y-seam, .205-abs(x))

    def emit(v, binding=False):
        x,y,z = v[:3]
        edge = opening(v) < .001
        weights = v[11:]
        joints = weights.argsort()[::-1][:4]
        nz = weights[joints]
        depth = .0035 if edge else .003
        dye = pigment('594634')*(.33 if edge else .92+.2*sin(80*x+96*z)+.22*cos(176*y+82*x))
        if binding:
            depth, dye = .0048, pigment('4b3524')
        vertices.append((v[:3]+v[3:6]*depth, v[3:6], v[6:8], dye,joints,nz/nz.sum()))
        return len(vertices)-1

    def clip(pts, distance, sign=1):
        result = []
        for start,end in zip(pts, pts[1:]+pts[:1]):
            a,b = sign*(opening(start)-distance),sign*(opening(end)-distance)
            if a>=0:
                result.append(start)
            if (a>=0) != (b>=0):
                result.append(start + a/(a-b)*(end-start))
        return result

    for tri in data['index']:
        if max(tri)>=2580:
            continue
        pts = [point(j) for j in tri]
        # Clip a fine seam allowance into the same surface as the yoke.
        for binding in (False,True):
            poly = clip(pts,.007 if binding else 0)
            if binding:
                poly = clip(poly,.009, -1)
            ids = [emit(v,binding) for v in poly]
            for j in range(2,len(ids)):
                faces.append([ids[0],ids[j-1],ids[j]])
    linen = shirt & (y > 1.2) & (abs(x) < .05) & (z > .04)
    data['color'][linen] = pigment('948064')*np.clip(tone[linen,None]/.25,.24,1.15)
    layer = dict(zip(['position','normal','uv','color','skinIndex','skinWeight'],map(np.array,zip(*vertices))))
    # Smooth adjacent panels together while preserving UV and skin splits.
    _, unique, remap = np.unique(np.round(np.hstack(tuple(layer.values())),6),axis=0,return_index=True,return_inverse=True)
    layer = {k:v[unique] for k,v in layer.items()}
    layer['index'] = remap.reshape(-1)[np.array(faces)]
    append(data, layer)


leather = parts['leather']
leather['color'] *= [.46,.47,.49]

wrap_surface = BVHTree.FromPolygons(cloth['position'].tolist(),
    cloth['index'][wraps[cloth['index'][:,0]]].tolist(), all_triangles=True)

# A narrow hide thong secures each wool wrap just below the knee. Cast
# against the wrap so the ties follow the shape of the calf and its folds.
def bindings(side, joint):
    points, faces, colors = [], [], []
    for section, (level, slope) in enumerate([(.365,.020),(.371,-.020),(.155,.007)]):
        for j in range(65):
            a = 2*pi*j/64
            radial = Vector((sin(a),0,cos(a)))
            for dy,depth in [(-.005,0),(-.004,.002),(.004,.002),(.005,0)]:
                h = level + dy + slope*sin(a+.34*side)
                start = Vector((side*.10,h,.01))+radial*.13
                hit = wrap_surface.ray_cast(start,-radial)[0]
                points.append(tuple(hit+radial*(depth+.001+.002*section)))
                colors.append(pigment('4e301d' if depth else '865e3a'))
            if j:
                for k in range(len(points)-8,len(points)-5):
                    faces.extend([(k,k+4,k+1),(k+1,k+4,k+5)])
    n = len(points)
    append(leather,dict(position=np.array(points),normal=np.zeros((n,3)),index=np.array(faces),
        color=np.array(colors),uv=np.array(points)[:, :2],
        skinIndex=np.tile([joint,0,0,0],(n,1)),skinWeight=np.tile([1,0,0,0],(n,1))))


bindings(-1,4)
bindings(1,7)
yoke(cloth)

# Fit scraps to the existing panels. Transfer their weights from the
# triangles underneath so each stitch follows the knee or hem as it bends.
def repair(mask, centre, size, angle, side, dye):
    faces = cloth['index']
    faces = faces[np.isin(faces[:,0], np.flatnonzero(mask))]
    surface = BVHTree.FromPolygons(cloth['position'].tolist(), faces.tolist(), all_triangles=True)
    verts, colors, joints, weights, triangles = [], [], [], [], []

    def point(u, v, raised, color):
        a = (u-.5)*size[0] + .0018*sin(v*15+u*4)
        b = (v-.5)*size[1] + .0015*sin(u*13-v*3)
        x = centre[0] + a*cos(angle)-b*sin(angle)
        y = centre[1] + b*cos(angle)+a*sin(angle)
        hit, normal, face, _ = surface.ray_cast(Vector((x,y,side*.3)),Vector((0,0,-side)))
        ids = faces[face]
        corners = cloth['position'][ids]
        basis = np.column_stack([corners[:,:2],np.ones(3)]).T
        share = np.linalg.solve(basis,[x,y,1])
        influence = np.zeros(len(header['joints']))
        np.add.at(influence,cloth['skinIndex'][ids],share[:,None]*cloth['skinWeight'][ids])
        idx = influence.argsort()[::-1][:4]
        w = influence[idx].clip(0)
        joints.append(idx)
        weights.append(w/w.sum())
        verts.append(tuple(hit+normal*raised))
        colors.append(color)
        return len(verts)-1

    def quad(a,b,c,d):
        for tri in ((a,b,c),(a,c,d)):
            triangles.append(tri if side>0 else tri[::-1])

    n = 14
    for j in range(n+1):
        for k in range(n+1):
            edge = min(j,k,n-j,n-k)
            tint = (.56 if not edge else 1)+.12*sin(3*k+1.8*j)
            q = point(k/n,j/n,.0026 if edge else .0015,pigment(dye)*tint)
            if j and k:
                quad(q-n-2,q-n-1,q,q-1)
    for k in range(8):
        u = (k+.42)/8
        for v in (.052,.948):
            for a,b,w,h in [(u,v,.012,.041),(v,u,.041,.012)]:
                quad(*[point(a+dx,b+dy,.0037,pigment('b19a71'))
                       for dx,dy in [(-w,-h),(w,-h),(w,h),(-w,h)]])
    append(cloth,dict(position=np.array(verts),normal=np.zeros_like(verts),index=np.array(triangles),
        color=np.array(colors),uv=np.array(verts)[:,:2],skinIndex=np.array(joints),skinWeight=np.array(weights)))


repair(trousers,(-.102,.493),(.078,.092),-.14,1,'71634f')
repair(hem,(.076,.815),(.074,.065),.16,-1,'665a45')

rig = make_rig(header)
textures = dict(body='skin.jpg', hair='hair.png', eyes='eye.png', lashes='lash.png', brows='brow.png')


def material(name):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    shader = nodes.get('Principled BSDF')
    shader.inputs['Roughness'].default_value = .84 if name == 'clothes' else .74 if name == 'leather' else .56
    if name in ('clothes','leather'):
        noise = nodes.new('ShaderNodeTexNoise')
        noise.location = (-740,-400)
        noise.inputs['Scale'].default_value = 295
        noise.inputs['Detail'].default_value = 3
        bump = nodes.new('ShaderNodeBump')
        bump.location = (-360,-330)
        bump.inputs['Strength'].default_value = .24
        bump.inputs['Distance'].default_value = .0016
        links.new(noise.outputs['Fac'], bump.inputs['Height'])
        links.new(bump.outputs['Normal'], shader.inputs['Normal'])
    if name in textures:
        t = nodes.new('ShaderNodeTexImage')
        t.image = bpy.data.images.load(str(HERO/textures[name]))
        t.location = (-660,240)
        output = t.outputs['Color']
        if name != 'body':
            links.new(t.outputs['Alpha'], shader.inputs['Alpha'])
    if 'color' in parts[name]:
        tint = nodes.new('ShaderNodeVertexColor')
        tint.layer_name = 'Dye'
        tint.location = (-650,-100)
        if name in textures:
            mix = nodes.new('ShaderNodeMixRGB')
            mix.location = (-380,120)
            mix.blend_type = 'MULTIPLY'
            mix.inputs[0].default_value = 1
            links.new(output, mix.inputs[1])
            links.new(tint.outputs['Color'], mix.inputs[2])
            output = mix.outputs[0]
        else:
            output = tint.outputs['Color']
    links.new(output, shader.inputs['Base Color'])
    return mat


def dress(name, data):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(blender_xyz(data['position']).tolist(), [], data['index'].tolist())
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    mesh.polygons.foreach_set('use_smooth', np.ones(len(mesh.polygons), dtype=bool))
    uv = mesh.uv_layers.new()
    uv.data.foreach_set('uv', data['uv'][data['index'].ravel()].astype('f').ravel())
    if 'color' in data:
        colors = mesh.color_attributes.new(name='Dye', type='FLOAT_COLOR', domain='POINT')
        colors.data.foreach_set('color', np.column_stack([data['color'], np.ones(len(mesh.vertices))]).astype('f').ravel())
    mesh.materials.append(material(name))
    groups = [obj.vertex_groups.new(name=k) for k in header['joints']]
    for j, (indices, weights) in enumerate(zip(data['skinIndex'], data['skinWeight'])):
        for bone, w in zip(indices, weights):
            if w > 0:
                groups[bone].add([j], float(w), 'REPLACE')
    obj.modifiers.new('Field hand', 'ARMATURE').object = rig
    return obj


# Bake the Blender subdivision and bevel modifiers before skinning.
def loft(name, profile, shape, dye, target, sides=32):
    verts, faces = [], []
    for k, (h, r) in enumerate(profile):
        for j in range(sides):
            a = 2*pi*j/sides
            verts.append(shape(h, r, a))
            if k:
                b = (k-1)*sides
                q = (j+1)%sides
                faces.append((b+j, b+q, b+q+sides, b+j+sides))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(blender_xyz(np.array(verts)).tolist(), [], faces)
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    sub = obj.modifiers.new('Soft folds','SUBSURF')
    sub.levels = 1
    hardware(obj, dye, target)


def hardware(obj, dye, target, place=None):
    bpy.context.view_layer.update()
    surface = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    surface.calc_loop_triangles()
    pos = game_xyz(np.array([v.co[:] for v in surface.vertices]))
    if place:
        pos = np.array([place(*p) for p in pos])
    n = len(pos)
    val = np.array([dye(*p) for p in pos])
    attrs = dict(position=pos, normal=np.zeros_like(pos), color=val,
                 uv=np.stack((pos[:,0]*1.7, pos[:,1]*1.9+pos[:,2]),axis=1),
                 index=np.array([t.vertices[:] for t in surface.loop_triangles]),
                 skinIndex=np.tile([0,1,0,0],(n,1)), skinWeight=np.tile([.55,.45,0,0],(n,1)))
    append(target, attrs)
    bpy.data.objects.remove(obj, do_unlink=True)


# A broad hide belt with rounded edges. The buckle and keeper move with
# the same blend of hips and chest so the tongue stays inside its frame.
belt_y = .966
def belt_shape(h, r, a):
    return (.157*r*sin(a), belt_y+h+.004*sin(a-.3), .029+.124*r*cos(a))


def belt_dye(x,y,z):
    edge = abs(y-belt_y-.004*sin(np.arctan2(x,z-.029)-.3))
    return pigment('473123')*(.96+.12*cos(198*x+45*z)+.36*smooth(edge,.016,.022))


loft('Hide belt',[(.021,.921),(.023,.986),(.020,1),(.015,1.005),
                  (-.015,1.005),(-.020,1),(-.023,.985),(-.021,.921)],
     belt_shape,belt_dye,leather,64)


def fitting(name, x, y, z, width, height, depth, color, angle=0):
    bpy.ops.mesh.primitive_cube_add()
    obj = bpy.context.object
    obj.name = name
    for v in obj.data.vertices:
        v.co.x *= width/2
        v.co.y *= depth/2
        v.co.z *= height/2
    bevel = obj.modifiers.new('Worn edges','BEVEL')
    bevel.width = min(.003, min(width,height,depth)*.32)
    bevel.segments = 2
    def place(u,v,w):
        return x+u*cos(angle)+w*sin(angle), belt_y+y+v, z+w*cos(angle)-u*sin(angle)
    hardware(obj, lambda x,y,z:pigment(color), leather, place)


iron = '625b4d'
for side in (-1,1):
    fitting('Frame',side*.029,-.001,.158,.007,.054,.009,iron)
    fitting('Frame',0,side*.024-.001,.158,.059,.007,.009,iron)
fitting('Tongue',.010,-.001,.161,.049,.005,.006,iron)
fitting('Keeper',.060,0,.148,.017,.053,.012,'59351f',.32)
for x in (-.052,-.067,-.082):
    fitting('Hole',x,-.003,.029+.125*np.sqrt(1-(x/.157)**2),.004,.004,.002,'241612',x*5)
# A flat tool case kept close to the back of the hip, clear of his arm.
angle = -2.43
for name, h, r, width, height, depth, dye in [
        ('Loop',-.016,.157,.051,.074,.017,'603e27'),
        ('Case',-.077,.171,.102,.097,.029,'482c1d'),
        ('Flap',-.057,.184,.105,.052,.014,'5e412c'),
        ('Tab',-.084,.193,.019,.041,.007,'59331f'),
        ('Stud',-.094,.197,.008,.008,.005,iron)]:
    fitting(name,r*sin(angle),h,.029+r*cos(angle),width,height,depth,dye,angle)

# The boots pick up earth in the creases. The hide is roughened by use.
scuff = wear(leather['position'])
leather['color'] *= (1+.38*scuff[:,None])
mud = (.7*(1-smooth(leather['position'][:,1]+.04*scuff,.02,.116)))[:,None]
leather['color'] = (1-mud)*leather['color']+mud*pigment('624c35')*(1+.62*scuff[:,None])

# Bind the cut edges of the neck opening to the chest.
front = BVHTree.FromPolygons(cloth['position'].tolist(), cloth['index'].tolist(),all_triangles=True)


def thread(pts,radius,dye):
    verts,faces = [],[]
    for k,(x,h) in enumerate(pts):
        loc = front.ray_cast(Vector((x,h,.35)),Vector((0,0,-1)))[0]
        if loc is None:
            return
        dx,dh = np.array(pts[min(k+1,len(pts)-1)])-pts[max(0,k-1)]
        l = np.hypot(dx,dh)
        for j in range(6):
            a = 2*pi*j/6
            verts.append((x+radius*dh*cos(a)/l,h-radius*dx*cos(a)/l,loc.z+radius*(1.05+sin(a))))
            if k:
                b = (k-1)*6
                q = (j+1)%6
                faces += [(b+j,b+j+6,b+q),(b+j+6,b+q+6,b+q)]
    n = len(verts)
    append(cloth,dict(position=np.array(verts),normal=np.zeros((n,3)),index=np.array(faces),
        color=np.tile(pigment(dye),(n,1)),uv=np.array(verts)[:,:2],
        skinIndex=np.tile([1,0,0,0],(n,1)),skinWeight=np.tile([1,0,0,0],(n,1))))


for sign in (-1,1):
    thread([(sign*(h-1.212)/3.4,h) for h in np.linspace(1.213,1.302,28)],.004,'412b20')

# Raised wool hood. Each row runs from one cheek round the back to the
# other. Join the fronts below the chin and above the brow to close the cowl.
def winter_hood():
    # Height, half width, front, back, half opening angle, rise over shoulders.
    rows = [
        (1.267, .142, .129, -.122, 0, .111),
        (1.276, .143, .129, -.124, 0, .109),
        (1.321, .123, .115, -.125, 0, .065),
        (1.333, .108, .104, -.107, 0, .058),
        (1.317, .129, .132, -.121, 0, .078),
        (1.335, .132, .135, -.124, 0, .070),
        (1.365, .108, .100, -.100, 0, .041),
        (1.351, .113, .119, -.110, 0, .058),
        (1.365, .119, .132, -.115, 0, .050),
        (1.381, .113, .136, -.109, .38, .028),
        (1.410, .103, .138, -.113, .63, .010),
        (1.471, .099, .144, -.104, .77, 0),
        (1.512, .099, .155, -.098, .69, 0),
        (1.535, .102, .162, -.107, .49, 0),
        (1.548, .102, .157, -.114, .25, 0),
        (1.550, .101, .152, -.118, 0, 0),
        (1.577, .092, .135, -.120, 0, 0),
        (1.604, .072, .097, -.104, 0, 0),
        (1.619, .045, .058, -.075, 0, 0),
        (1.624, .019, .019, -.044, 0, 0),
    ]
    verts, faces = [], []
    sides = 32
    shoulder = BVHTree.FromPolygons(cloth['position'].tolist(), cloth['index'].tolist(), all_triangles=True)
    for k, (h, width, front, back, gap, rise) in enumerate(rows):
        row = []
        for j in range(sides+1):
            if j == sides and gap == 0:
                row.append(row[0])
                break
            a = gap+(2*pi-2*gap)*j/sides
            # The lower folds spiral slightly as the fabric gathers at the neck.
            fold = .003*sin(8*a+18*h)+.002*cos(5*a-28*h)
            x = (width+fold)*sin(a)
            y = h+rise*(sin(a)**2+.06*sin(2*a))+.002*sin(3*a)
            z = (front+back)/2+((front-back)/2+fold)*cos(a)
            # A raised centre seam and two soft pleats down the back.
            if cos(a) < 0:
                z -= .005*cos(a)**2*cos(10*a+14*h)
                if j == sides//2:
                    z -= .006
            # Lay the lower edge against the leather yoke, casting down
            # over the shoulders and inward across the chest and back.
            if k < 3:
                out = Vector((0, sin(a)**2, cos(a))).normalized()
                hit = shoulder.ray_cast(Vector((x,y,z))+.1*out, -out)[0]
                if hit is not None:
                    x,y,z = hit+(.010,.012,.021)[k]*out
            row.append(len(verts))
            verts.append((x,y,z))
        if k:
            for j in range(sides):
                faces.append((prev[j],prev[j+1],row[j+1],row[j]))
        prev = row
    faces.append(tuple(row[:-1]))
    mesh = bpy.data.meshes.new('Hood pattern')
    mesh.from_pydata(blender_xyz(np.array(verts)).tolist(), [], faces)
    obj = bpy.data.objects.new(mesh.name, mesh)
    scene.collection.objects.link(obj)
    obj.modifiers.new('Gathered wool','SUBSURF').levels = 1
    bpy.context.view_layer.update()
    surface = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    surface.calc_loop_triangles()
    pos = game_xyz(np.array([v.co[:] for v in surface.vertices]))
    normals = game_xyz(np.array([v.normal[:] for v in surface.vertices]))
    triangles = np.array([t.vertices[:] for t in surface.loop_triangles])
    bpy.data.objects.remove(obj, do_unlink=True)

    # Turn the wool under at both cut edges, with a lighter worn binding
    # around the face and a dark lining visible inside the opening.
    edges = {(a,b) for tri in triangles for a,b in zip(tri,np.roll(tri,-1))}
    rim = np.array(sorted(edges-{(b,a) for a,b in edges}))
    n = len(pos)
    a,b = rim.T
    shell = np.vstack((pos, pos-.005*normals))
    faces = np.vstack((triangles, triangles[:,::-1]+n,
                       np.stack((b,a,a+n),axis=1), np.stack((b,a+n,b+n),axis=1)))
    wool = np.tile(pigment('465655'), (n,1))
    wool[(abs(pos[:,0]) < .004) & (pos[:,2] < 0)] *= .58
    wool[a] = pigment('a38b64')
    wool *= (1+.32*wear(pos))[:,None]
    colors = np.vstack((wool, wool*.34))
    # Blend the neck folds between chest and head. Keep the opening rigid
    # relative to the face as the player looks around.
    x,y,z = shell.T
    head = smooth(y-.067*(x/.13)**2,1.324,1.385)
    append(cloth,dict(position=shell, normal=np.zeros_like(shell), index=faces,
        color=colors, uv=np.stack((1.8*x+z,1.9*y+.6*z),axis=1),
        skinIndex=np.tile([1,2,0,0],(2*n,1)),
        skinWeight=np.stack((1-head,head,np.zeros_like(head),np.zeros_like(head)),axis=1)))


# Keep the hood last so the renderer can omit it with one indexed draw range.
hood_start = cloth["index"].size
winter_hood()

# Export the actual rest meshes. Keep the source split normals on the face
# and the hair cards, and recalculate the reworked fabric from its surfaces.
for name, data in parts.items():
    mesh = dress(name, data).data
    data['position'] = game_xyz(np.array([v.co[:] for v in mesh.vertices]))
    if name in ('clothes','leather'):
        data['normal'] = game_xyz(np.array([v.normal[:] for v in mesh.vertices]))
    if 'color' in data:
        data['color'] = np.array([v.color[:3] for v in mesh.color_attributes['Dye'].data])

out = bytearray()
header['parts'] = []
for name, data in parts.items():
    assert len(data['position']) < 65536
    assert np.allclose(data['skinWeight'].sum(axis=1), 1, atol=.0001)
    part = dict(name=name, material=dict(body='skin',clothes='cloth',eyes='eye',lashes='lash',brows='brow').get(name,name), big=False)
    for key, array in data.items():
        out += bytes(-len(out)%4)
        part[key] = dict(offset=len(out),length=array.size)
        out += array.astype('<u2' if key in ('skinIndex','index') else '<f4').tobytes()
    if name == 'clothes':
        part['hoodStart'] = hood_start
    header['parts'].append(part)


def check_hem():
    # Test the deformed mesh through the whole stride. The source panels
    # keep their original indices when the shoulder and collar are added.
    faces = cloth['index']
    panels = [faces[np.isin(faces[:,0], np.flatnonzero(mask))].tolist() for mask in (hem, trousers)]
    garment = scene.objects['clothes']
    for frame in range(scene.frame_start, scene.frame_end+1):
        scene.frame_set(frame)
        mesh = garment.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        points = [v.co[:] for v in mesh.vertices]
        edge, legs = [BVHTree.FromPolygons(points, panel, all_triangles=True) for panel in panels]
        if edge.overlap(legs):
            raise ValueError(f'Trousers clip through the tunic at frame {frame}')
    scene.frame_set(scene.frame_start)


animate(rig, header, ROOT/'src/player/walkClip.js')
check_hem()
(HERO/'hero-peasant.bin').write_bytes(out)
(HERO/'hero-peasant.json').write_text(json.dumps(header,separators=(',',':')))


# A neutral review stage for scrubbing the action in the packed Blender file.
def studio():
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 24
    scene.cycles.use_denoising = False
    scene.render.resolution_x,scene.render.resolution_y = 620,800
    scene.render.resolution_percentage = 100
    scene.view_settings.look = 'AgX - Medium High Contrast'
    scene.world = bpy.data.worlds.new('Overcast skylight')
    scene.world.use_nodes = True
    sky = scene.world.node_tree.nodes.get('Background')
    sky.inputs[0].default_value = (.55,.68,.84,1)
    sky.inputs[1].default_value = .42

    def aim(obj,target):
        obj.rotation_euler = (Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()

    for label,pos,energy,size,rgb in [
            ('Window',(-2.,-3.,3.3),235,2.35,(1,.86,.7)),
            ('Fill',(3.2,-1,2.5),85,3.2,(.78,.89,1)),
            ('Rim',(1.,2.,3.),265,1.75,(1,.92,.73))]:
        bpy.ops.object.light_add(type='AREA',location=pos)
        obj = bpy.context.object
        obj.name = label
        aim(obj,(0,0,.92))
        obj.data.energy, obj.data.size, obj.data.color = energy, size, rgb
        obj.hide_set(True)
    bpy.ops.object.camera_add(location=(3.8,-3.75,1.84))
    camera = scene.camera = bpy.context.object
    camera.name = 'Walk review'
    aim(camera,(0,0,.81))
    camera.data.type = 'ORTHO'
    camera.data.ortho_scale = 1.94
    camera.hide_set(True)
    bpy.ops.mesh.primitive_plane_add(size=50,location=(0,0,-.003))
    floor = bpy.context.object
    floor.name = 'Studio floor'
    mat = bpy.data.materials.new('Slate')
    mat.diffuse_color = (.15,.181,.19,1)
    floor.data.materials.append(mat)
    floor.hide_set(True)
    for frame, name in [(1,'Contact'),(4,'Load'),(9,'Pass'),(13,'Rise'),(18,'Contact'),(21,'Load'),(26,'Pass'),(30,'Rise')]:
        scene.timeline_markers.new(name,frame=frame)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == 'VIEW_3D':
                space = area.spaces.active
                space.shading.color_type = 'VERTEX'
                space.overlay.show_overlays = False
                space.region_3d.view_location = (0,0,.8)
                space.region_3d.view_rotation = camera.rotation_euler.to_quaternion()
                space.region_3d.view_distance = 2.6
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)


studio()
if '--' in sys.argv:
    bpy.ops.file.pack_all()
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[-1]).resolve()),compress=True)

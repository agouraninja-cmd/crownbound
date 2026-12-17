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
sys.path.insert(0, str(Path(__file__).parent))
sys.dont_write_bytecode = True
from walk_action import make_rig, animate

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 32
scene.unit_settings.system = 'METRIC'
fields = dict(position=3, normal=3, uv=2, skinIndex=4, skinWeight=4, index=3, color=3)


def read(stem):
    header = json.loads((HERO / (stem+'.json')).read_text())
    data = (HERO / (stem+'.bin')).read_bytes()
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
beard = smooth(y, 1.365, 1.4)*(1-smooth(y, 1.425, 1.46))*smooth(z, .027, .083)
beard *= 1-smooth(z, .1, .118)*smooth(y, 1.41, 1.425)
body['color'] *= 1-beard[:, None]*[.39, .32, .24]
hair = parts['hair']['position']
hair[:, 1] -= .019*smooth(hair[:, 1], 1.518, 1.59)

cloth = parts['clothes']
assert len(cloth['position']) == 15141, 'Harvester pattern has changed'
x, y, z = cloth['position'].T
i = np.arange(len(x))
# Roll the linen up over the elbows. Gather the wool into the belt and
# re-cut the flared skirt into a shorter, uneven working hem.
arm = np.sum((cloth['skinIndex'] >= 9)*cloth['skinWeight'], axis=1)
sleeves = ((i < 2580) & (arm > .78)) | ((i >= 5646) & (i < 7004))
skirt = (i >= 4191) & (i < 5646)
drop = np.clip((.966-y)/.38, 0, 1)*skirt
a = np.arctan2(x, z-.03)
x *= 1-.14*drop
z += drop*(.011*np.sin(a*7+drop) - .10*(z-.03))
y += drop*(.054+.014*np.sin(2*a+.75)+.006*np.sin(a*5))
fold = np.sin(y*109+x*29+z*11)*.003 + np.sin(y*64-x*18)*.004
z += fold*smooth(y,.97,1.065)*(1-smooth(y,1.16,1.31))*(i<2580)*np.sign(z-.018)
x += np.sign(x)*sleeves*(.004+.003*np.sin(126*y+23*z))
z += np.sign(z-.012)*sleeves*(.003+.002*np.cos(y*131-x*29))
cord = (i >= 7004) & (i < 8136)
x[cord] *= 1.032
z[cord] = .03+(z[cord]-.03)*1.076
tone = cloth['color'][:, 0].copy()
for mask, base, dye in [
        (i < 7004,.25,'98653d'), (sleeves,.25,'dbc7a2'),
        ((i>=2580)&(i<4191),.48,'534638'), (cord,.29,'c49b61'),
        (i>=10097,.12,'766145')]:
    shade = np.clip(tone[mask]/base, .32, 1.28)
    grain = 1+.046*np.sin(105*x[mask]+19*y[mask])*.9+.028*np.cos(107*z[mask]+76*y[mask])
    cloth['color'][mask] = pigment(dye)*(shade*grain)[:, None]
cloth['color'][skirt] *= (1-.25*drop[skirt]**5)[:,None]
# Cut the patches from the same panels so they move with the hem.
pattern = cloth.copy()
for start, end, row in [(35, 42, 7), (85, 91, 8)]:
    mask = skirt & ((i-4191)//97 >= row) & ((i-4191)//97 <= row+2)
    mask &= ((i-4191)%97 >= start) & ((i-4191)%97 <= end)
    patch = select(pattern, mask)
    patch['position'] += patch['normal']*.0018
    patch['color'] *= [.52,.65,.8]
    append(cloth, patch)
# Remove the coif. The folded felt cap is made separately below.
keep = np.ones(len(cloth['position']), dtype=bool)
keep[8136:10097] = False
cloth = parts['clothes'] = select(cloth, keep)
# Keep the linen smock whole under a second layer of wool. Clip triangles
# at the armholes and neck so both use a turned edge, even at the shoulder.
def vest(data):
    vertices, faces = [], []
    def point(j):
        weights = np.zeros(len(header['joints']))
        np.add.at(weights, data['skinIndex'][j], data['skinWeight'][j])
        return np.concatenate((data['position'][j], data['normal'][j], data['uv'][j], data['color'][j], weights))

    def opening(v):
        x,y,z = v[:3]
        neck = 1.175+1.68*abs(x)+max(0,.04-z)*3.8
        arm = .142 + .025*(1-smooth(y,1.08,1.16)) + .010*np.sin(17*(y-1.22))
        return min(arm-abs(x), .34*(neck-y), .4*(y-.96))

    def emit(v):
        x,y,z = v[:3]
        edge = opening(v) < .001
        weights = v[11:]
        joints = weights.argsort()[::-1][:4]
        nz = weights[joints]
        off = .008 if edge else .004
        vertices.append((v[:3]+v[3:6]*off, v[3:6], v[6:8], v[8:11]*(.42 if edge else 1),joints,nz/nz.sum()))
        return len(vertices)-1

    for tri in data['index']:
        if max(tri)>=2580:
            continue
        pts = [point(j) for j in tri]
        poly = []
        for start,end in zip(pts, pts[1:]+pts[:1]):
            a,b = opening(start),opening(end)
            if a>=0:
                poly.append(emit(start))
            if (a>=0) != (b>=0):
                cut = start + a/(a-b)*(end-start)
                poly.append(emit(cut))
        for j in range(2,len(poly)):
            faces.append([poly[0],poly[j-1],poly[j]])
    data['color'][:2580] = pigment('dfcaa7')*np.clip(tone[:2580,None]/.25,.24,1.15)
    layer = dict(zip(['position','normal','uv','color','skinIndex','skinWeight'],map(np.array,zip(*vertices))))
    # Smooth adjacent panels together while preserving UV and skin splits.
    _, unique, remap = np.unique(np.round(np.hstack(tuple(layer.values())),6),axis=0,return_index=True,return_inverse=True)
    layer = {k:v[unique] for k,v in layer.items()}
    layer['index'] = remap.reshape(-1)[np.array(faces)]
    append(data, layer)


vest(cloth)

boots = parts['leather']
boots['color'] *= [.64,.63,.65]
rig = make_rig(header)
textures = dict(body='skin.jpg', hair='hair.png', eyes='eye.png', lashes='lash.png', brows='brow.png')


def material(name):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    shader = nodes.get('Principled BSDF')
    shader.inputs['Roughness'].default_value = .84 if name == 'clothes' else .56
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


# Loft the hat, welt and small leather pouch in Blender. Apply the
# subdivision before skinning, so the game uses the actual smoothed mesh.
def loft(name, profile, shape, dye, joint, target, sides=32):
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
    bpy.context.view_layer.update()
    surface = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    surface.calc_loop_triangles()
    pos = game_xyz(np.array([v.co[:] for v in surface.vertices]))
    normal = game_xyz(np.array([v.normal[:] for v in surface.vertices]))
    n = len(pos)
    val = np.array([dye(*p) for p in pos])
    attrs = dict(position=pos, normal=normal, color=val,
                 uv=np.stack((pos[:,0]*1.7, pos[:,1]*1.9+pos[:,2]),axis=1),
                 index=np.array([t.vertices[:] for t in surface.loop_triangles]),
                 skinIndex=np.tile([joint,0,0,0],(n,1)), skinWeight=np.tile([1,0,0,0],(n,1)))
    append(target, attrs)
    bpy.data.objects.remove(obj, do_unlink=True)


def cap(h, r, a):
    f = (h-1.51)/.119
    d = r*(1+.026*sin(5*a+6*f)+.019*cos(9*a-2*f))
    return (.087*d*sin(a)-.042*f*f, h-.023*f*f+.011*cos(a)*r+.012*sin(a)*r+.004*sin(3*a+f)*r,
            .019+.109*d*cos(a)-.055*f*f)


loft('Felt cap',[(1.502,.89),(1.504,1.02),(1.546,1.03),(1.565,1.16),
                 (1.59,1.17),(1.611,.92),(1.631,.47),(1.632,.02),(1.631,0)],
     cap,lambda x,y,z:pigment('67452f')*(.88+.1*cos(149*y+34*x)),2,cloth)
loft('Turned brim',[(1.539,.99),(1.502,.99),(1.499,1.06),(1.504,1.1),(1.532,1.11),
                    (1.542,1.13),(1.544,1.1),(1.54,1.01)],
     cap,lambda x,y,z:pigment('835136')*(.9+.12*cos(212*y+11*x)),2,cloth)
loft('Drawstring bag',[(.806,.0),(.81,.73),(.83,1),(.878,1.05),(.91,.85),(.926,.48),(.935,.68),(.95,.78),(.949,.36),(.938,.01)],
     lambda h,r,a:(-.103+.051*r*sin(a),h,.146+.035*r*cos(a)+.003*sin(8*a)-.12*(h-.846)),
     lambda x,y,z:pigment('bd9560' if .919<y<.93 else '5e3825')*(.87+.10*sin(216*x)),0,boots)

# Leather ties sit just clear of the chest and move with the upper body.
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
    thread([(sign*(h-1.176)/1.68,h) for h in np.linspace(1.178,1.307,36)],.004,'593820')
    for j in range(2):
        lo = 1.194+j*.032
        hi = lo+.032
        thread([(sign*((1-u)*(lo-1.164)-u*(hi-1.164))/1.68,lo+u*.032) for u in np.linspace(0,1,18)],.0025,'754425')

# Export the actual rest meshes. Keep the source split normals on the face
# and the hair cards, and recalculate the reworked fabric from its surfaces.
for name, data in parts.items():
    mesh = dress(name, data).data
    data['position'] = game_xyz(np.array([v.co[:] for v in mesh.vertices]))
    if name == 'clothes':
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
    header['parts'].append(part)
(HERO/'hero-peasant.bin').write_bytes(out)
(HERO/'hero-peasant.json').write_text(json.dumps(header,separators=(',',':')))
animate(rig, header, ROOT/'src/player/walkClip.js')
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
    for frame, name in [(1,'Contact'),(4,'Load'),(9,'Pass'),(13,'Rise'),(17,'Contact'),(20,'Load'),(25,'Pass'),(29,'Rise')]:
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

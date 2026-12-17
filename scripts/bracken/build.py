"""Run from the repo root: blender -b -t 4 -P scripts/bracken/build.py
Generate the plant library, two Cycles atlases and the game's indexed meshes.
"""
from math import sin, cos, pi, tau
from pathlib import Path
from random import Random
from struct import pack
import bpy
from mathutils import Vector as V

out = Path("public/bracken").resolve()
rng = Random(1229)
rand = rng.uniform
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 6
scene.cycles.use_denoising = False
scene.cycles.transparent_max_bounces = 32
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.quality = 95
scene.view_settings.view_transform = 'Standard'
scene.render.resolution_percentage = 100
bpy.ops.object.camera_add()
camera = scene.camera = bpy.context.object
camera.data.type = 'ORTHO'


def material(name, path=None, clip=False):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.clear()
    def node(kind, x, y):
        n = tree.nodes.new('ShaderNode' + kind)
        n.location = (x, y)
        return n
    link = tree.links.new
    attr = node('Attribute', -620, 260)
    attr.attribute_name = 'Tint'
    color = attr.outputs['Color']
    if path:
        tex = node('TexImage', -700, 0)
        tex.image = bpy.data.images.load(str(out / path), check_existing=True)
        mix = node('MixRGB', -330, 200)
        mix.blend_type = 'MULTIPLY'
        mix.inputs[0].default_value = 1
        link(color, mix.inputs[1])
        link(tex.outputs['Color'], mix.inputs[2])
        color = mix.outputs[0]
    lit = node('Emission', -100, 210)
    link(color, lit.inputs['Color'])
    result = lit.outputs[0]
    if clip:
        alpha = node('MixShader', 125, 200)
        link(tex.outputs['Alpha'], alpha.inputs[0])
        link(node('BsdfTransparent', -100, 40).outputs[0], alpha.inputs[1])
        link(result, alpha.inputs[2])
        result = alpha.outputs[0]
    link(result, node('OutputMaterial', 350, 200).inputs['Surface'])
    return mat


class Mesh:
    def __init__(self):
        self.p, self.faces, self.uv, self.tint = [], [], [], []

    def vertex(self, p, uv, color):
        self.p.append(p)
        self.uv.append(uv)
        self.tint.append((*color, 1))
        return len(self.p) - 1

    def finish(self, name, mat, offset=(0, 0, 0)):
        data = bpy.data.meshes.new(name)
        data.from_pydata(self.p, [], self.faces)
        data.update()
        uv = data.uv_layers.new()
        for loop in data.loops:
            uv.data[loop.index].uv = self.uv[loop.vertex_index]
        tint = data.color_attributes.new('Tint', 'FLOAT_COLOR', 'POINT')
        for item, color in zip(tint.data, self.tint):
            item.color = color
        obj = bpy.data.objects.new(name, data)
        scene.collection.objects.link(obj)
        obj.location = offset
        data.materials.append(mat)
        return obj


# Six botanical studies. Each blade and each leaf has its own geometry and
# value gradient. Render from directly above for use on the bending sprays.
study = Mesh()
origin = V((0, 0))
depth = 0


def stroke(a, b, width, tip, color, end=None):
    global depth
    depth += .00001
    cross = (b - a).normalized().orthogonal()
    for p, col in [(a - cross * width, color), (b - cross * tip, end or color),
                   (b + cross * tip, end or color), (a + cross * width, color)]:
        j = study.vertex((*(origin + p), depth), (0, 0), col)
    study.faces.append((j-3, j-2, j-1, j))


def vec(a):
    return V((sin(a), cos(a)))


def leaf(p, a, length, width, lobed=False):
    d = vec(a) * length
    left = vec(a - pi/2) * width
    tone = rand(.45, 1.08)
    shape = [0, .44, .33, .82, .58, 1, .83, .92, .56, .55, 0] if lobed else [0, .85, 1, .79, .46, 0]
    for i, r in enumerate(shape):
        t = i / (len(shape)-1)
        q = p+d*t + left*(t*t*.48)
        for j, s in enumerate([-.9, 0, 1]):
            c = tone * (.58 + t*.49) * [.74, 1.25, .96][j]
            k = study.vertex((*(origin + q + left*s*r), depth+.00001), (0, 0), (c, c, c*.87))
            if i and j:
                study.faces.append((k-4, k-3, k, k-1))


def spray(birch):
    # Branch forks at alternating angles. Leave holes between the leaf clusters.
    for base in [-1.15, -.66, -.24, .08, .55, .97]:
        p = V((.5, .045))
        for i in range(9):
            a = base*(1-i*.05)+rand(-.14,.14)
            q = p + vec(a)*(.089-.036*abs(base))
            stroke(p, q, .008-.0007*i, .007-.0007*i, (.23,.14,.085))
            p = q
            if i == 0:
                continue
            v = p
            direction = a + (-1 if i%2 else 1)*rand(.68,1.24)
            for j in range(4):
                w = v + vec(direction)*.034
                stroke(v, w, .002, .001, (.27,.25,.12))
                v = w
                for side in [-1, 1]:
                    leaf(v, direction+side*rand(.38,1.45), rand(.057,.116),
                         rand(.018,.037) if birch else rand(.026,.048), not birch)
                direction *= .85


def needles():
    for k in range(24):
        t = k/24
        p = V((.5, .04+.78*t))
        a = (-1 if k%2 else 1)*rand(.75,1.24)
        for j in range(12):
            q = p + vec(a)*(.032-.02*t)
            stroke(p, q, .005, .003, (.28,.19,.105))
            for side in (-1,1):
                direction = a+side*rand(.52,1.06)
                for l in range(12):
                    v = q+vec(direction)*(.007*l)
                    stroke(q, v, .002, .001, (.2,.23,.14))
                    c = rand(.3,.85)
                    stroke(v, v+vec(direction+rand(-1.2,1.2))*rand(.018,.05),
                           .003, .0004, (c*.62,c*.67,c*.51), (c,c,c*.85))
            p = q
            a *= .94
    stroke(V((.5,.03)), V((.5,.9)), .011, .001, (.28,.19,.105))


def grass(tall):
    for i in range(103 if tall else 154):
        p = V((rand(.23,.77),.035))
        h = rand(.21,.93) * (1-abs(p.x-.5)*.84)
        lean = rand(-1.47,1.57)
        seed = tall and i%13 == 1
        if seed:
            lean *= .38
            h = min(h+.28,.84)
        w = .002 if seed else rand(.0018,.0062)
        c = rand(.65,1.25)
        for j in range(7):
            t = j/7
            a = lean*(t*t+.12)
            q = p + vec(a)*h/7
            v = (.12+.97*t)*c
            stroke(p, q, w*(1-t*t), w*(1-((j+1)/7)**2),
                   (v,v,v*.8), (v*1.24,v*1.21,v))
            p = q
        if seed:
            for j in range(10):
                q = p + vec(a)*.009
                stroke(p, q+vec(a+(-1)**j*.6)*.019, .0045, .001, (1.5,1.1,.67))
                p = q


def bracken():
    for i in range(24):
        t = i/24
        p = V((.5, .12+.81*t))
        for s in [-1,1]:
            a = s*(1.2-.46*t)
            h = .45*(1-t**1.3)
            stroke(p,p+vec(a)*h,.005,.001,(.7,.77,.45))
            for j in range(20):
                v = p + vec(a)*h*(j/20)
                leaf(v,a+(-1)**j*.94, (.012+.041*(1-j/20))*(1-t*.55),.009)
    stroke(V((.5,.018)), V((.5,.96)),.012,.001,(.7,.73,.37))


for i, draw in enumerate([lambda: spray(False), lambda: spray(True), needles,
                           lambda: grass(False), lambda: grass(True), bracken]):
    origin = V((i % 3, i // 3))
    first = len(study.p)
    draw()
    # Fit each spray within its own tile with room for mip filtering.
    pts = study.p[first:]
    for axis in [0,1]:
        lo = min(p[axis] for p in pts)
        hi = max(p[axis] for p in pts)
        for j in range(first,len(study.p)):
            p = list(study.p[j])
            p[axis] = origin[axis]+.025+.95*(p[axis]-lo)/(hi-lo)
            study.p[j] = tuple(p)
source = study.finish('Botanical studies', material('Pigment'))


def render(name, width, height, scale, pos, angle):
    camera.location = pos
    camera.rotation_euler[0] = angle
    camera.data.ortho_scale = scale
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.render.filepath = str(out / name)
    bpy.ops.render.render(write_still=True)


render('sprays.webp', 1536, 1024, 3, (1.5,1,5), 0)
source.hide_render = source.hide_viewport = True

# The model origin is at soil level, Z up in the .blend, Y up in Three.
bark = material("Fissured bark", "jolcham_oak_bark_01_Diffuse.jpg")
leaves = material("Leaf clusters", "sprays.webp", True)
up = V((0, 0, 1))
models = []


def radial(a):
    return V((cos(a), sin(a), 0))


def tube(mesh, path, radii, sides, tint):
    prev, distance = None, 0
    for i,(center,r) in enumerate(zip(path, radii)):
        tangent = (path[min(i+1,len(path)-1)] - path[max(i-1,0)]).normalized()
        u = tangent.cross(V((0,1,0)) if prev is None else prev).normalized()
        v = tangent.cross(u)
        prev = -v
        if i:
            distance += (center - path[i-1]).length
        for j in range(sides+1):
            a = tau*j/sides
            p = center + r*(1+.077*sin(a*5+i))*(u*cos(a)+v*sin(a))
            occlusion = min(1,.5+max(p.z,0)*1.4) * (.94+.12*cos(a))
            index = mesh.vertex(p, (j/sides, distance*.48), tint*occlusion)
            if i and j:
                mesh.faces.append((index-sides-2, index-sides-1, index, index-1))


def frond(mesh, tile, start, direction, cross, bow, color, segments=2):
    """A bent ribbon, with the centre of the spray anchored to a twig."""
    for i in range(segments+1):
        t = i/segments
        p = start + direction*t + bow*(4*t*(1-t))
        for j in [0, 1]:
            point = p + cross*(j-.5)
            uv = ((tile%3+.009+.982*j)/3, (tile//3+.009+.982*t)/2)
            index = mesh.vertex(point, uv, color*(.54+t*.75))
        if i:
            mesh.faces.append((index-3, index-2, index, index-1))


def tree(kind, offset):
    pine, birch = kind=='pine', kind=='birch'
    trunk, crown = Mesh(), Mesh()
    height = 7.9 if pine else 6.8 if birch else 6
    radius = .205 if pine else .142 if birch else .295
    pigment = V((4.3,4.65,5.45) if birch else (1.17,1.12,1.16))
    def axis(h):
        t = h/height
        return up*h+V((sin(t*10),sin(t*14)*.65,0))*(.02+t*.135)+V((.17*t,-.09*t,0))
    heights = [-.28, .02, .30, .87, 1.36] + [1.72+(height-1.72)*j/10 for j in range(11)]
    tube(trunk, [axis(h) for h in heights],
         [radius*(1.55 if h<.1 else 1.14 if h<.4 else 1-.95*h/height) for h in heights], 11, pigment)
    for i in range(8):
        a = i*2.4
        d = radial(a)
        tube(trunk, [axis(.62), d*radius*.84+up*.18, d*radius*1.65+up*.05,
                     radial(a+.12)*radius*rand(2,3.5)-up*.11], [radius*j for j in [.4,.46,.23,.048]], 6, pigment)
    if pine:
        for level in range(12):
            t = level/12
            for j in range(7):
                a = j*tau/7+level*2.41+rand(-.2,.2)
                h = 2.1+5.5*t+rand(-.22,.22)
                p = axis(h)
                reach = (1.67-1.42*t**1.55)*rand(.79,1.11)
                d,side = radial(a),radial(a+pi/2)
                line = (d+up*(t*.76-.24))*reach
                tube(trunk, [p, p+line*.33-up*.09, p+line*.81], [.045,.026,.005], 4, pigment)
                for k in [-1,0,1]:
                    span = (.54+.38*reach)*rand(.81,1.23)
                    q = line*(.92 if not k else .69)+side*span*.31*k+up*(.26 if not k else -.11)
                    tint = V((.125,.235,.11)) * (rand(.6,1.3)+t*.42)
                    frond(crown,2,p+line*.1,q, side*span*.82+up*span*rand(-.65,.65), -up*.12, tint)
        for i in range(5):
            frond(crown,2,axis(7.23),up*.91+radial(i)*.19,radial(i+1.57)*.59,up*.05,V((.18,.32,.12)))
    else:
        for i in range(18 if birch else 15):
            t = i/(17 if birch else 14)
            a = i*2.4+rand(-.38,.38)
            h = (2.8 if birch else 1.92)+(height-(3.1 if birch else 2.31))*t
            base = axis(h)
            length = (1.04 if birch else 1.84)*(1-.74*t**2)*rand(.82,1.15)
            end = base + radial(a)*length + up*rand(.46,1.32)
            elbow = base.lerp(end,.48)+up*rand(.04,.48)+radial(a+1.57)*rand(-.23,.23)
            r = radius*rand(.255,.45)*(1-t*.51)
            tube(trunk,[base,elbow,elbow.lerp(end,.58)+radial(a+.72)*.14,end],
                 [r,r*.65,r*.41,.013],6,pigment)
            for k in [-1,0,1]:
                p = elbow.lerp(end,.36 if k else .86)
                side = radial(a+k*1.25)
                q = p + (side*rand(.34,.74)+up*rand(.22,.74))*(.78 if birch else 1)
                tube(trunk,[p,p.lerp(q,.54)+up*.08,q],[r*.36,r*.17,.007],4,pigment)
                for j in range(6):
                    angle = j*2.4+a+rand(-.4,.4)
                    d = radial(angle)
                    size = rand(.79,1.24)*(.74 if birch else 1)
                    v = d*rand(.35,.85)+up*rand(-.96 if birch else -.52,.77)
                    if j==0:
                        v = up*.98 + d*.2
                    width = radial(angle+1.57) + up*rand(-.59,.59)
                    tint = V((.34,.45,.115) if birch else (.205,.339,.084))
                    tint *= rand(.67,1.26)*(.66+t*.45)
                    frond(crown,int(birch),q-v*size*.26,v.normalized()*size,
                          width*size*1.17,up*.1,tint)
    for part, mesh, mat in [('bark',trunk,bark),('leaves',crown,leaves)]:
        obj = mesh.finish(kind+'-'+part,mat,(offset,0,0))
        models.append(obj)


for i, name in enumerate(['oak','birch','pine']):
    tree(name,(i-1)*9)
render('treeline.webp', 1536, 512, 27, (0,-18,4.25), pi/2)

# Model a metre of overhanging straw laid down the roof (local -Y).
# The installer repeats it between the endpoints of each course on a cottage.
reeds = Mesh()
for i in range(52):
    x = -.5+(i+rand(.08,.92))/52
    z = rand(.003,.036)
    w = rand(.004,.018)
    tip = x+rand(-.024,.024)
    end = -rand(.045,.162)
    color = V((.91,.90,.83))*rand(.52,1.23)
    for point, occlusion in [((x-w,.17,-.008),.6),((x+w,.17,-.008),.62),
                             ((x+w*.9,.018,z),1),((x-w,.018,z),.87),
                             ((tip,end,z-.024),.72)]:
        j = reeds.vertex(point,(0,0),color*occlusion)
    reeds.faces.extend([(j-4,j-1,j-2,j-3),(j-1,j,j-2)])
models.append(reeds.finish('thatch',material('Reed tips'),(3,-4,0)))

# Forged ring pull, escutcheon and square-headed nails on the hovel door.
iron = Mesh()
metal = V((.077,.064,.05))
for i in range(19):
    a = i*tau/18
    for j in range(6):
        b = j*tau/6
        r = .058+.009*cos(b)
        v = iron.vertex((.105+.009*sin(b),-.76+r*cos(a),.801+r*sin(a)),(0,0),metal)
        if i:
            w = v+1 if j<5 else v-5
            iron.faces.append((v-6,w-6,w,v))
for y,z,r in [(-.76,.86,.033)] + [(-x,h,.012) for x in [.065,.165,.26,.68,.79] for h in [.42,1.2]]:
    tube(iron,[V((x,y,z)) for x in [.061,.081,.105 if r>.02 else .088]],
         [r*1.22,r,.002],8,metal*1.34)
models.append(iron.finish('ironwork',material('Hammered iron'),(4,-4,0)))
for tile, name in [(3,'sward'),(4,'meadow'),(5,'fern')]:
    mesh = Mesh()
    if tile==5:
        for i in range(11):
            a = i*2.4
            span = rand(.38,.75)
            frond(mesh,tile,-up*.026,radial(a)*span+up*rand(.12,.57),
                  radial(a+pi/2)*span*.77,up*span*.31,V((.21,.37,.078)),4)
    else:
        for i in range(3):
            a = i*2.094
            h = rand(.25,.39) if tile==3 else rand(.51,.73)
            frond(mesh,tile,radial(a)*.058-up*.054,up*h+radial(a)*.13,radial(a+pi/2)*.77,
                  up*.02, V((.29,.38,.094)) if tile==3 else V((.43,.423,.147)),1)
    models.append(mesh.finish(name,leaves,((tile-4)*1.6,-4,0)))

# Each block has a name, vertex and triangle counts, then float attributes
# (position, normal, UV, tint) and ushort triangles. No runtime importer needed.
with (out/'plants.bin').open('wb') as file:
    for obj in models:
        mesh = obj.data
        mesh.calc_loop_triangles()
        file.write(pack('<16sII',obj.name.encode(),len(mesh.vertices),len(mesh.loop_triangles)))
        uvs = [None]*len(mesh.vertices)
        for loop in mesh.loops:
            uvs[loop.vertex_index] = mesh.uv_layers.active.data[loop.index].uv
        for i,v in enumerate(mesh.vertices):
            x,y,z = v.co
            u,w,h = v.normal
            colors = mesh.color_attributes['Tint'].data[i].color
            file.write(pack('<11f',x,z,-y,u,h,-w,*uvs[i],*colors[:3]))
        for tri in mesh.loop_triangles:
            file.write(pack('<3H',*tri.vertices))
        # The next header and vertex buffer use 32-bit typed arrays.
        if len(mesh.loop_triangles) % 2:
            file.write(b'\0\0')
        print(obj.name,len(mesh.vertices),len(mesh.loop_triangles))

# Open the file on a lit material preview of the collection.
for area in bpy.context.screen.areas:
    if area.type == 'VIEW_3D':
        space = area.spaces.active
        space.region_3d.view_distance = 23
        space.region_3d.view_location = (0,0,3.5)
        space.region_3d.view_rotation = V((0,1,-.16)).to_track_quat('-Z','Y')
        space.shading.type = 'MATERIAL'
        space.overlay.show_overlays = False
bpy.ops.file.pack_all()
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(Path('Brackenwood.blend').resolve()),compress=True)

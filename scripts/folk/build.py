"""Blender 4.3. Run from the repo root with -- /path/to/makehuman/data.
The wardrobe lives in the game's rest pose, Y up, facing +Z. Convert once at
the Blender boundary. Each piece has UVs, dye slots and up to two influences.
"""
import bpy, math, sys, json, struct
import numpy as np
from math import pi, sin, cos, exp
from pathlib import Path
from mathutils import Vector

root = Path.cwd()
out = root / 'public/folk'
out.mkdir(exist_ok=True)
mh = Path(sys.argv[sys.argv.index('--')+1])
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 32
scene.cycles.use_denoising = False
scene.render.resolution_percentage = 100
scene.render.resolution_x, scene.render.resolution_y = 1500, 950
scene.view_settings.view_transform = 'AgX'
scene.world = bpy.data.worlds.new('Skylight')
scene.world.color = (.32,.36,.46)
rng = np.random.default_rng(46)
# Reserve the upper fifth of the atlas for wool, pebbled hide and locks.
skin = bpy.data.images.load(str(root/'public/hero/skin.jpg'))
tex = bpy.data.images.new('Linen, leather and skin',2048,2560,alpha=False)
rgba = np.ones((2560,2048,4),np.float32)
skin.pixels.foreach_get(rgba[:2048].ravel())
y,x = np.mgrid[:512,:512]
grain = rng.standard_normal(x.shape)
warp = np.where(((x//4+y//4)%4)<2,x,y)
wool = .91 + .045*np.sin(warp*pi/2) + .028*grain + .02*np.cos(.19*(x-y))
hide = .9 + .065*grain + .036*np.sin(.23*x)*np.cos(.24*y)
locks = .75+.18*np.sin(.53*x+3*np.sin(y*.017))+.14*np.sin(1.7*x+y*.032)+.07*grain
for i,a in enumerate((wool,hide,locks)):
    rgba[2048:,i*512:(i+1)*512,:3]=np.clip(a,.1,1)[:,:,None]
tex.pixels.foreach_set(rgba.ravel())
tex.file_format='JPEG'
scene.render.image_settings.quality=93
tex.filepath_raw=str(out/'atlas.jpg')
tex.save()
tex.pack()
palette = dict(skin=0xffede2,hand=0xce9675,hair=0x503426,beard=0x654430,brow=0x472c1e,
    cloth=0x43637a,linen=0xe8ddba,hood=0x924736,shoe=0x503021,hose=0x524837,apron=0x957550,
    belt=0x62351d,bronze=0xe4ad56,straw=0xdcaa5e,trim=0xd3a65b,eye=0x62543a,
    dark=0x190e0b,white=0xfbf1e7,green=0x59743a)
joints=['body','chest','head','thigh0','shin0','foot0','thigh1','shin1','foot1',
        'upper0','fore0','upper1','fore1','eyes','mouth']
def rgb(h):
    return [((h>>s & 255)/255)**2.2 for s in [16,8,0]]
mats={}
for key,value in palette.items():
    m=bpy.data.materials.new(key)
    m.use_nodes=True
    m.diffuse_color=(*rgb(value),1)
    tree=m.node_tree
    bs=tree.nodes.get('Principled BSDF')
    bs.inputs['Roughness'].default_value=.27 if key in ('white','eye') else .79
    img=tree.nodes.new('ShaderNodeTexImage')
    img.image=tex
    img.location=(-620,300)
    tint=tree.nodes.new('ShaderNodeMixRGB')
    tint.blend_type='MULTIPLY'
    tint.inputs[0].default_value=1
    tint.inputs[2].default_value=m.diffuse_color
    tint.location=(-300,240)
    tree.links.new(img.outputs[0],tint.inputs[1])
    tree.links.new(tint.outputs[0],bs.inputs[0])
    mats[key]=m

def clamp(t): return max(0,min(1,t))
def zup(p): return (p[0],-p[2],p[1])
def game(p): return (p[0],p[2],-p[1])
def tile(u,v,fabric=0): return ((fabric*512+5+502*u)/2048,(2053+502*v)/2560)
# A single mesh per interchangeable piece. Blender retains the quads.
def start(name):
    global part,verts,faces,uvs,slots,weights,shades
    part=name
    verts,faces,uvs,slots,weights,shades=[],[],[],[],[],[]
def vertex(p,bone,shade=1):
    verts.append(zup(p))
    shades.append(shade)
    weights.append([(bone,1)] if isinstance(bone,str) else [(bone[0],1-bone[2]),(bone[1],bone[2])])
    return len(verts)-1
def face(ids,slot,uv=None):
    faces.append(ids)
    slots.append(slot)
    uvs.extend(uv or [tile(.5,.5,3)]*len(ids))
def grid(slot,n,m,fn,fabric=0,closed=True,reverse=False):
    rows=[]
    for j in range(m+1):
        rows.append([vertex(*fn(i/n,j/m)) for i in range(n+int(not closed))])
    for j in range(m):
        for i in range(n):
            ids=[]; uv=[]
            for a,b in [(0,0),(1,0),(1,1),(0,1)]:
                ids.append(rows[j+b][(i+a)%len(rows[0])])
                uv.append(tile((i+a)/n,(j+b)/m,fabric))
            face(ids[::-1] if reverse else ids,slot,uv[::-1] if reverse else uv)

def finish(reduce=1):
    mesh=bpy.data.meshes.new(part)
    mesh.from_pydata(verts,[],faces)
    ids=list(dict.fromkeys(slots))
    for s in ids: mesh.materials.append(mats[s])
    for f,k in zip(mesh.polygons,slots):
        f.material_index=ids.index(k)
        f.use_smooth=True
    uv=mesh.uv_layers.new()
    uv.data.foreach_set('uv',np.array(uvs,dtype=np.float32).ravel())
    attr=mesh.attributes.new('occlusion','FLOAT','POINT')
    attr.data.foreach_set('value',np.array(shades,dtype=np.float32))
    ob=bpy.data.objects.new(part,mesh)
    col.objects.link(ob)
    groups={}
    for i,w in enumerate(weights):
        for bone,k in w:
            if k<=0: continue
            if bone not in groups: groups[bone]=ob.vertex_groups.new(name=bone)
            groups[bone].add([i],float(k),'REPLACE')
    if reduce<1:
        mod=ob.modifiers.new('Game topology','DECIMATE')
        mod.ratio=reduce
        bpy.context.view_layer.objects.active=ob
        bpy.ops.object.modifier_apply(modifier=mod.name)
    objects[part]=ob
    return ob

def collection(name):
    global col
    col=bpy.data.collections.new(name)
    scene.collection.children.link(col)
objects={}
def rings(slot,bone,profile,n=24,x=0,z=0,fold=0,arc=pi,fabric=0,shape=None):
    # Heights ascend. Each row gives lateral/depth radius and optional forward offset and shading.
    def point(u,v):
        row=profile[round(v*(len(profile)-1))]
        h,w,d=row[:3]
        a=(2*u-1)*arc
        f=sin(13*a+h*4)+.6*sin(8*a-3*h)+.44*cos(19*a+8*h)
        k=1+fold*f
        p=(x+w*k*sin(a),h,z+d*k*cos(a)+(row[3] if len(row)>3 else 0))
        if shape:p=shape(p,a,v)
        shade=(row[4] if len(row)>4 else 1)*(1+fold*3*f)
        return p,bone(*p) if callable(bone) else bone,shade
    grid(slot,n,len(profile)-1,point,fabric,arc==pi)

def ell(slot,bone,c,r,n=12,m=7,fabric=0):
    def point(u,v):
        a,b=u*pi*2,(v-.5)*3.135
        return (c[0]+r[0]*cos(b)*sin(a),c[1]+r[1]*sin(b),c[2]+r[2]*cos(b)*cos(a)),bone,.87+.13*v
    grid(slot,n,m,point,fabric)

def cord(slot,bone,points,r,n=6,fabric=0):
    pts=[Vector(p) for p in points]
    frame=[]
    side=Vector((0,0,1))
    for j,p in enumerate(pts):
        axis=(pts[min(j+1,len(pts)-1)]-pts[max(0,j-1)]).normalized()
        if abs(axis.dot(side))>.98:side=Vector((1,0,0))
        right=axis.cross(side).normalized()
        side=right.cross(axis).normalized()
        frame.append((right,side))
    def point(u,v):
        j=round(v*(len(pts)-1))
        a,b=frame[j]
        rad=r[j] if isinstance(r,list) else r
        p=pts[j]+rad*(a*sin(2*pi*u)+b*cos(2*pi*u))
        return p,bone(*p) if callable(bone) else bone,.9+.1*sin(2*pi*u)
    grid(slot,n,len(pts)-1,point,fabric)

# All heads use the CC0 hm08 topology. Align at the eye sockets, keeping
# differences in the brow ridge, cheeks, lips, ears, chin and jawline.
base=[]; uv=[]; groups={}
for line in (mh/'3dobjs/base.obj').read_text().splitlines():
    p=line.split()
    if not p:continue
    if p[0]=='v':base.append(list(map(float,p[1:])))
    if p[0]=='vt':uv.append((float(p[1]),float(p[2])*.8))
    if p[0]=='g':g=groups.setdefault(p[1],[])
    if p[0]=='f':g.append([(int(a)-1,int(b)-1) for a,b in (k.split('/')[:2] for k in p[1:])])
def morph(name):
    a=np.loadtxt(mh/'targets/macrodetails'/(name+'.target'))
    result=np.zeros_like(base)
    result[a[:,0].astype(int)]=a[:,1:]
    return result

EYE=1.294
def sculpt(kind,age,mix,name):
    start(name)
    p=np.array(base)
    for ethnic,k in zip(['caucasian','african','asian'],mix):
        if k:p+=k*morph(f'{ethnic}-{kind}-{age}')
    def centre(g):return p[list({i for f in groups[g] for i,t in f})].mean(0)
    ex,ey,ez=centre('joint-l-eye')
    r=.105/(p[:,1].max()-ey)
    # Register the crowns and the base of the neck independently.
    p[:,0]*=r
    p[:,1]=(p[:,1]-ey)*r
    p[:,2]=(p[:,2]-ez)*r+.074
    left=ex*r
    eye_radius=r*(.131 if age=='baby' else .164)
    lookup={}
    for f in groups['body']:
        if any(p[i,1]<-.162 or abs(p[i,0])>.102 for i,t in f): continue
        ids=[]
        for i,t in f:
            if i not in lookup:
                x,y,z=p[i]
                # Pull the neck into the collar. Retain the jaw's forward curve.
                low=clamp((-y-.092)*25)
                if y<-.074 and z<.042:
                    # On stooped figures the top of the shoulder can rise
                    # above the neck crop. Tuck it into the shirt.
                    limit=.041+.038*clamp((y+.107)*32)
                    x=max(-limit,min(limit,x))
                    z=max(-limit,min(limit,z))
                dist=max(.042,math.hypot(x,z))
                x*=1-low*(1-.042/dist)
                z*=1-low*(1-.042/dist)
                if y<-.129:
                    x*=1-low*.46
                    z*=1-low*.46
                blink=clamp((.016-abs(y))/.010)*clamp((.022-abs(abs(x)-left))/.008)*clamp((z-.076)/.011)
                lips=clamp((.028-abs(x))/.012)*clamp(1-abs(y+.074)/.022)*clamp((z-.082)/.018)
                weight=('head','eyes',blink) if blink else ('head','mouth',lips*.55) if lips else ('head','chest',low*.68)
                shade=1-.26*low-.13*exp(-((y+.004)/.015)**2-((abs(x)-left)/.025)**2)
                lookup[i]=vertex((x,EYE+y,z),weight,shade)
            ids.append(lookup[i])
        face(ids,'skin',[uv[t] for i,t in f])
    # Cornea, limbal ring, iris and pupil. The lid vertices follow the
    # blink joint alongside the eye, closing the socket during a blink.
    for s in (-1,1):
        cx=s*left
        rr=eye_radius
        ell('white','eyes',(cx,EYE,.074),(rr,rr,rr),20,12,3)
        for slot,r1,r2 in [('dark',.42,.36),('eye',.36,.17),('dark',.17,.001)]:
            def iris(u,v):
                t=2*pi*u; d=r1+(r2-r1)*v
                return (cx+rr*d*sin(t),EYE+rr*d*cos(t),.074+rr*((1-d*d)**.5+.045)),'eyes',.9+.25*sin(19*t)-.3*cos(t)
            grid(slot,28,1,iris,3,reverse=True)
        ell('white','eyes',(cx-.002,EYE+.002,.074+rr+.00085),(.00095,.0011,.0004),7,4,3)
        # Fit curved brows to the forehead surface, from the bridge outward.
        path=[]
        for j in range(13):
            t=j/12
            xx=left*(.38+1.47*t)
            yy=.016+.006*sin(pi*t)-.004*t
            d=(abs(p[:,0])-xx)**2+(p[:,1]-yy)**2
            d[p[:,2]<.06]=10
            near=np.argpartition(d,5)[:5]
            zz=np.average(p[near,2],weights=1/(d[near]+1.e-7))
            path.append((xx*s,EYE+yy,zz+.001))
        cord('brow','head',path,[(.003 if kind=='male' else .0023)*(.95-.55*j/12) for j in range(13)],6,2)
    finish(.52)
collection('Portraits')
for kind,sex in [('female','F'),('male','M')]:
    for i,mix in enumerate([(1,0,0),(.27,.73,0),(.21,.04,.75)]):
        sculpt(kind,'young',mix,sex+str(i))
    sculpt(kind,'old',(.86,.07,.07),sex+'3')
    sculpt(kind,'child',(.9,.05,.05),sex+'4')
sculpt('female','baby',(1,0,0),'baby')

collection('Hair and headdresses')
def cap(slot,width,depth,rise,side,back,lift=0,fold=0):
    def point(u,v):
        a=2*pi*u
        h=.054-(.054-side)*sin(a)**2 if cos(a)>0 else side+(back-side)*cos(a)
        t=(1-v*.997)*math.acos(clamp((h/rise+1)*.5)*2-1)
        f=sin(23*a+2*t)+.4*cos(41*a-t)
        k=sin(t)*(1+fold*f)
        p=(width*k*sin(a),EYE+rise*cos(t)+lift,depth*k*cos(a)+.004)
        return p,'head',(.83+.16*v+.05*f)
    grid(slot,56,10,point,2 if slot=='hair' else 0)

start('hair')
cap('hair',.086,.113,.118,.002,-.075,fold=.018)
# Swept locks with a short side part.
for s in [-1,1]:
    for j in range(13):
        a=j*.127
        path=[]
        for i in range(10):
            t=i/9
            theta=1.04+.57*sin(a)**2-.85*t
            az=s*(a+.48*t)-.24
            path.append((.087*sin(az)*sin(theta),EYE+.113*cos(theta)+.003*t,.004+.111*cos(az)*sin(theta)))
        cord('hair','head',path,[.0006,.004,.006,.006,.006,.006,.006,.005,.004,.001],5,2)
    for j in range(6):
        z=.037-j*.016
        cord('hair','head',[(s*.078,EYE+.037,z),(s*.08,EYE+.001,z-.006),(s*.078,EYE-.019-j*.007,z-.023)],[.009,.009,.001],6,2)
finish()
start('plait')
for j in range(3):
    path=[]
    for i in range(36):
        a=i*.93+2*pi*j/3
        path.append((.012*sin(a),1.298-i*.009,-.097-.066*clamp(i*.057)+.007*cos(a)))
    def braid(x,y,z):
        return ('head','chest',clamp((1.27-y)/.105))
    cord('hair',braid,path,[.018-.00026*i for i in range(36)],6,2)
ell('trim','chest',(0,.991,-.163),(.016,.009,.019))
finish()
start('braids')
for s in [-1,1]:
    for j in range(3):
        path=[]
        for i in range(31):
            a=i*.98+2*pi*j/3
            t=clamp(i/16)
            path.append((s*(.085+.03*sin(t*pi)+.012*sin(a)),1.295-i*.0095,-.04+.185*t+.008*cos(a)))
        cord('hair',braid,path,[.014-.00023*i for i in range(31)],6,2)
    ell('trim','chest',(s*.085,1.01,.145),(.014,.009,.014))
finish()
for style in ['coif','veil','kerchief','hood','net']:
    start(style)
    slot='hood' if style=='hood' else 'linen'
    k=.008 if style in ('hood','veil') else 0
    cap(slot,.095+k,.123+k,.135+k,-.032,-.096,.002,.013)
    if style in ('veil','hood','coif'):
        def fall(u,v):
            a=(u-.5)*(4.42-.42*v)+pi
            drape=(1-v)*(.043 if style!='coif' else .006)
            amp=(.095+k+drape+.004*sin(12*a+v))
            return (amp*sin(a),EYE+.018-(1-v)*(.121 if style=='coif' else .203)+.008*cos(6*a),.126*cos(a)-.007-drape*.53),'head',.9+.12*sin(12*a+v)
        grid(slot,34,7,fall,0,False)
    else:
        ell(slot,'head',(0,EYE-.049,-.108),(.036,.029,.024))
        for s in [-1,1]:
            cord(slot,'head',[(0,EYE-.042,-.107),(.021*s,EYE-.086,-.13),(.038*s,EYE-.141,-.135)],[.014,.013,.004])
    finish()
start('cap')
rings('hood','head',[(1.347,.093,.117),(1.355,.101,.126),(1.383,.103,.127),(1.395,.104,.124),(1.421,.088,.102),(1.44,.044,.05),(1.442,.001,.001)],36,fold=.015,shape=lambda p,a,v:(p[0]+v*.016,p[1]+.012*cos(a),p[2]))
rings('hood','head',[(1.348,.094,.117,0,.72),(1.353,.105,.13),(1.37,.105,.13),(1.374,.101,.126,0,.8)],36,shape=lambda p,a,v:(p[0],p[1]+.012*cos(a),p[2]))
finish()
start('hat')
rings('straw','head',[(1.364,.095,.122),(1.355,.261,.255),(1.36,.266,.26),(1.364,.264,.259),(1.384,.121,.141),(1.45,.106,.124),(1.46,.093,.112),(1.46,.002,.002)],44,fold=.008)
rings('belt','head',[(1.384,.125,.144),(1.402,.12,.142)],36,fabric=1)
finish()
start('fillet')
rings('trim','head',[(1.351,.096,.117),(1.364,.096,.117)],32,shape=lambda p,a,v:(p[0],p[1]+.014*cos(a),p[2]))
finish()
start('chaplet')
for i in range(20):
    a=i*pi*.1
    ell('green','head',(.096*sin(a),1.358+.014*cos(a),.117*cos(a)),(.019,.01,.019),7,4)
    if i%2:ell('white','head',(.106*sin(a),1.36+.014*cos(a),.128*cos(a)),(.01,.012,.01),7,4)
finish()

for length in ['short','long']:
    start(length)
    for s in [-1,1]:
        for i in range(22):
            t=i/21
            # Curve from chin to temple. Leave the lips uncovered.
            a=t*1.42
            x=.071*sin(a)
            z=.105*cos(a)+.003
            top=1.206+.055*t**2+.037*t**9
            h=1.164+.073*t**2-(.09 if length=='long' else 0)*(1-t**2)+rng.uniform(-.007,.007)
            path=[(s*x,top,z),(s*x*.99,top*.7+h*.3,z+.004),(s*x*.93,h+.011,z+.004),(s*x*.89,h,z-.003)]
            cord('beard','head',path,[.002,.011,.009,.0009],7,2)
        cord('beard','head',[(s*.001,1.236,.109),(s*.015,1.235,.111),(s*.029,1.228,.1),(s*.036,1.209,.095)],[.003,.006,.006,.002],8,2)
    finish()
collection('Garments and footwear')
# The hand of the game's CC0 harvester, already posed around an implement.
hero=root/'scripts/realhero/source'
meta=json.loads((hero/'hero.json').read_text())
body=next(p for p in meta['parts'] if p['name']=='body')
buf=(hero/'hero.bin').read_bytes()
def array(name,k,dtype='f4'):
    a=body[name]
    return np.frombuffer(buf,dtype,a['length'],a['offset']).reshape(-1,k)
hp=array('position',3)
hu=array('uv',2)
tris=array('index',3,'u2')
for sex in ['M','F']:
    female=sex=='F'
    hip,waist,shoulder,elbow,hand=(.53,.63,.96,.76,.535) if female else (.60,.71,1.06,.83,.58)
    def spine(x,y,z):return ('body','chest',clamp((y-waist+.025)/.082))
    def lap(x,y,z):
        if not female:
            return ('body','thigh'+str(int(x>0)),clamp((hip+.04-y)*4)*.84)
        if y>hip-.10:return ('body','thigh0',clamp((hip+.036-y)*8))
        return ('thigh0','shin0',clamp((.345-y)/.14))
    start(sex+'coat')
    top=shoulder+.066
    rings('cloth',spine,[(waist-.042,.139,.106),(waist-.008,.14,.105),(waist+.016,.149,.118),(waist+.027,.157,.122,0,.78),
        (waist+.045,.15,.12),(waist+.09,.145,.113),(waist+.145,.15,.112),
        (waist+.207,.165,.123,.008 if female else 0),(waist+.242,.176,.134 if female else .122,.008),
        (waist+.286,.182,.127,.004),(shoulder,.204,.107),(shoulder+.022,.18,.099),
        (shoulder+.051,.111,.087),(top,.079,.073),(top,.045,.045)],36,fold=.027)
    rings('linen','chest',[(top-.011,.089,.078),(top+.009,.082,.068),(top+.015,.078,.063),(top+.014,.035,.032)],32,fold=.022)
    for i in range(3):
        ell('bronze','chest',(0,top-.014-.032*i,.084+i*.01),(.006,.006,.004),8,5,3)
    # Neck skin stays under the shirt and intersects the underside of the jaw.
    rings('hand','chest',[(top-.02,.066,.065),(top+.024,.051,.051),(top+.054,.043,.044),(top+.086,.038,.038),(top+.09,.001,.001)],24)
    profile=([( .057,.22,.188,.012,.73),(.075,.226,.192,.012),(.102,.223,.188,.011),(.18,.211,.177,.014),(.238,.206,.169,.012),(.28,.202,.161,.008),(.342,.198,.155),(.44,.188,.144),(.536,.175,.136),(.602,.144,.108)] if female else
        [(.408,.2,.153,0,.76),(.418,.204,.155),(.45,.203,.156),(.51,.195,.151),(.558,.185,.144),(.61,.178,.136),(.674,.144,.113)])
    profile.append((waist,.14,.106))
    rings('cloth',lap,profile,48,fold=.04)
    h,w,d=profile[0][:3]
    rings('cloth',lap,[(h,w+.004,d+.005,.012 if female else 0,.65),(h+.008,w+.005,d+.006,.012 if female else 0,.84),(h+.015,w+.006,d+.007,.012 if female else 0,.71)],48,fold=.04)
    rings('belt','body',[(waist-.024,.15,.118),(waist-.019,.153,.12),(waist+.01,.153,.12),(waist+.016,.147,.112)],32,fabric=1)
    for s in [-1,1]:
        cord('bronze','body',[(s*.021,waist-.024,.126),(s*.021,waist+.012,.126),(-s*.021,waist+.012,.126),(-s*.021,waist-.024,.126) ],.003,7,3)
    cord('bronze','body',[(-.022,waist-.006,.127),(.01,waist-.006,.127)],.0025,6,3)
    for i,s in enumerate([-1,1]):
        f='foot'+str(i)
        shin='shin'+str(i)
        # Trouser legs, shaped calf, ankle and boot with a distinct sole.
        if not female:
            def leg(x,y,z):return (shin,'thigh'+str(i),clamp((y-.264)/.12))
            rings('hose',leg,[(.043,.033,.033),(.12,.034,.039),(.18,.043,.051,-.007),(.231,.052,.061,-.014),(.267,.05,.059,-.009),(.294,.047,.054),(.32,.052,.056,.007),(.36,.054,.058),(.42,.059,.07),(.5,.065,.077),(.59,.068,.079),(.62,.059,.073)],16,x=s*.085,fold=.014)
        x=s*(.078 if female else .085)
        z=.09 if female else 0
        rings('shoe',f,[(.002,.001,.001,.049),(.003,.045,.103,.049,.55),(.014,.046,.106,.049,.64),(.018,.047,.107,.049),(.04,.046,.103,.049),(.053,.043,.098,.047),(.061,.043,.069,.019),(.084,.041,.05),( .106,.041,.044),(.122,.044,.045),(.126,.04,.04),(.125,.001,.001)],20,x=x,z=z,fabric=1)
        rings('belt',f,[(.082,.044,.052),(.096,.044,.051)],16,x=x,z=z,fabric=1)
        ell('bronze',f,(x+s*.041,.093,z+.017),(.005,.007,.008),7,5,3)
    finish()
    start(sex+'hands')
    for s in [-1,1]:
        ids={}
        for tri in tris:
            if not all(hp[i,0]<-.116 and hp[i,1]<.852 for i in tri):continue
            for i in tri:
                if i not in ids:
                    x,y,z=hp[i]
                    ids[i]=vertex((s*(.2-(x+.169)*.92),hand+(y-.75)*.87,(z-.015)*.88),'fore'+str(int(s>0)))
            order=tri[::-1] if s==1 else tri
            face([ids[i] for i in order],'skin',[(hu[i,0],hu[i,1]*.8) for i in order])
    finish(.39)
    for sleeve in ['long','rolled']:
        start(sex+sleeve)
        for i,s in enumerate([-1,1]):
            a,b='upper'+str(i),'fore'+str(i)
            def arm(x,y,z):
                if y>shoulder-.08:return (a,'chest',clamp((.2-abs(x))/.084)*clamp((y-shoulder+.08)/.09))
                return (b,a,clamp((y-elbow+.054)/.105))
            x=s*.2
            wrist=hand+.061
            if sleeve=='rolled':
                rings('hand',arm,[(hand+.028,.02,.02),(wrist,.028,.031),(wrist+.047,.033,.032),(elbow-.067,.041,.04),(elbow,.04,.041)],16,x)
                h=elbow-.04
            else:h=wrist
            rings('cloth',arm,[(h,.038,.037),(h+.018,.042,.04),(h+.027,.054,.052),(h+.035,.052,.05),(h+.05,.045,.042),(max(h+.052,elbow-.043),.051,.053),(max(h+.054,elbow),.055,.056),(elbow+.035,.058,.06),(elbow+.054,.052,.055),(elbow+.096,.062,.063),(shoulder-.03,.065,.067),(shoulder,.065,.068),(shoulder+.024,.052,.055),(shoulder+.034,.035,.039),(shoulder+.035,.001,.001)],18,x,fold=.027,shape=lambda p,a,v:(p[0]-s*(.044 if female else .038)*clamp((p[1]-shoulder+.085)/.115),p[1],p[2]))
            radius=.059 if sleeve=='rolled' else .041
            rings('linen' if female else 'cloth',arm,[(h-.006,.024,.024),(h-.006,radius,radius),(h,radius+.003,radius+.003),(h+.018,radius+.003,radius+.003),(h+.023,radius,radius)],20,x,fold=.022)
        finish()
    start(sex+'cape')
    rings('hood','chest',[(top-.114,.245,.173,0,.7),(top-.102,.24,.17),(top-.045,.219,.141),(top-.019,.175,.124),(top+.01,.102,.098),(top+.025,.117,.106,0,.8),(top+.044,.1,.092),(top+.039,.06,.056)],40,fold=.031,shape=lambda p,a,v:(p[0],p[1]-.056*abs(cos(a))*(1-v),p[2]))
    ell('bronze','chest',(.048,top-.061,.136),(.013,.014,.009),10,6,3)
    finish()
    start(sex+'apron')
    if not female:
        rings('apron',spine,[(waist+.011,.169,.133),(waist+.088,.17,.143),(waist+.216,.179,.147),(waist+.26,.167,.15)],14,arc=.66,fabric=1)
        for s in [-1,1]:
            cord('belt','chest',[(s*.094,waist+.246,.117),(s*.086,top-.044,.086),(s*.082,top,.04),(s*.086,top-.012,-.066)],.008)
    rings('apron',lap,[(row[0],row[1]+.012,row[2]+.015,(row[3] if len(row)>3 else 0)+.003) for row in profile[:-1]],20,arc=.69,fold=.019,fabric=0 if female else 1)
    finish()
    start(sex+'pouch')
    ell('belt','body',(.128,waist-.082,.092),(.054,.067,.044),16,8,1)
    rings('belt','body',[(waist-.052,.04,.041),(waist-.02,.024,.021),(waist+.003,.027,.029)],14,.127,.089,.052,fabric=1)
    ell('bronze','body',(.126,waist-.036,.127),(.007,.007,.006),8,5,3)
    finish()

# A short JSON directory followed by aligned indexed buffers. Keep shared
# templates on disk, so each outfit need not repeat the face or hands.
data=bytearray()
directory={}
for name,ob in objects.items():
    me=ob.data
    me.calc_loop_triangles()
    names=[g.name for g in ob.vertex_groups]
    slots=[list(palette).index(m.name) for m in me.materials]
    corners={};indices=[];occlusion=me.attributes['occlusion'].data
    uvs=me.uv_layers.active.data
    for tri in me.loop_triangles:
        for li in tri.loops:
            i=me.loops[li].vertex_index
            key=(i,*uvs[li].uv,slots[tri.material_index])
            if key not in corners:
                corners[key]=len(corners)
                v=me.vertices[i]
                weights=sorted(((g.weight,joints.index(names[g.group])) for g in v.groups),reverse=True)[:2]
                (a,j),(b,k)=(weights+[(0,0)])[:2]
                assert a>0
                data.extend(struct.pack('<3f3h2H6B',*game(v.co),*[round(c*32767) for c in game(v.normal)],
                    round(key[1]*65535),round(key[2]*65535),key[3],j,k,round(255*b/(a+b)),min(255,round(occlusion[i].value*170)),0))
            indices.append(corners[key])
    directory[name]=[len(corners),len(indices)]
    data.extend(np.array(indices,dtype='<u2').tobytes())
    data.extend(bytes(-len(data)%4))
header=json.dumps(dict(pieces=directory,slots=list(palette),joints=joints)).encode()
header+=b' '*(-len(header)%4)
(out/'wardrobe.bin').write_bytes(struct.pack('<I',len(header))+header+data)
print('Wardrobe',directory,flush=True)

# Present four dressed, editable characters. Originals remain in the three
# library collections. Armatures mirror the game's joint hierarchy.
for c in scene.collection.children:
    c.hide_render=c.hide_viewport=True
collection('Brackenley')
def pose(name,sex,parts,x,angle,colors):
    f=sex=='F'
    hip,waist,shoulder,elbow,hand,neck=(.53,.63,.96,.76,.535,1.07) if f else (.60,.71,1.06,.83,.58,1.16)
    arm=bpy.data.armatures.new(name)
    rig=bpy.data.objects.new(name,arm)
    col.objects.link(rig)
    bpy.context.view_layer.objects.active=rig
    rig.location.x=x
    rig.rotation_euler.z=angle
    bpy.ops.object.mode_set(mode='EDIT')
    def bone(key,parent,a,b):
        m=arm.edit_bones.new(key)
        m.head=zup(a); m.tail=zup(b)
        if parent:m.parent=arm.edit_bones[parent]
    bone('body',None,(0,hip,0),(0,waist,0))
    bone('chest','body',(0,waist,0),(0,neck,0))
    bone('head','chest',(0,neck,0),(0,neck+.26,0))
    bone('eyes','head',(0,neck+.147,.07),(0,neck+.147,.095))
    bone('mouth','head',(0,neck+.083,.07),(0,neck+.083,.1))
    for i,s in enumerate([-1,1]):
        k=str(i);sx=s*.2;xx=0 if f else s*.085
        knee=.275 if f else .32
        bone('upper'+k,'chest',(sx,shoulder,0),(sx,elbow,0))
        bone('fore'+k,'upper'+k,(sx,elbow,0),(sx,hand,0))
        bone('thigh'+k,'body',(xx,hip,0),(xx,knee,0))
        bone('shin'+k,'thigh'+k,(xx,knee,0),(xx,.05,0))
        bone('foot'+k,'shin0' if f else 'shin'+k,(s*.085,.05,0),(s*.085,.05,.13))
    bpy.ops.object.mode_set(mode='OBJECT')
    for i,s in enumerate([-1,1]):
        upper=rig.pose.bones['upper'+str(i)]
        upper.rotation_mode='XYZ'
        upper.rotation_euler.z=-.092*s
        fore=rig.pose.bones['fore'+str(i)]
        fore.rotation_mode='XYZ'
        fore.rotation_euler.x=-.16-i*.1
    dyes={}
    for key,color in colors.items():
        m=mats[key].copy()
        next(n for n in m.node_tree.nodes if n.type=='MIX_RGB').inputs[2].default_value=(*rgb(color),1)
        dyes[key]=m
    for key in [sex+'coat',sex+'hands']+parts:
        ob=objects[key].copy()
        ob.name=name+' · '+key
        col.objects.link(ob)
        ob.parent=rig
        if f and not (key.startswith('F') and len(key)>2):ob.location.z=-.09
        for slot in ob.material_slots:
            if slot.material.name in dyes:
                mat=dyes[slot.material.name]
                slot.link='OBJECT';slot.material=mat
        mod=ob.modifiers.new('Skeleton','ARMATURE')
        mod.object=rig
pose('Miller','M',['M3','hair','cap','short','Mrolled','Mapron'],-1.09,.20,
    dict(cloth=0xa49982,apron=0xdccbb1,beard=0xa7947a,hair=0x938675,hood=0x54453b))
pose('Spinner','F',['F0','hair','kerchief','Flong','Fapron','Fpouch'],-.37,.09,
    dict(cloth=0xa23f2f,apron=0xdbcba6))
pose('Scholar','M',['M1','hair','Mlong','Mcape','Mpouch'],.37,-.10,
    dict(skin=0xb1806c,hand=0x845639,hair=0x25160e,cloth=0x245550,hood=0x354c5c))
pose('Weaver','F',['F2','hair','fillet','plait','Frolled'],1.09,-.25,
    dict(cloth=0x41566d,hair=0x2b1812,trim=0xba813a))
def light(name,pos,watts,size,color):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=watts;data.shape='DISK';data.size=size;data.color=color
    ob=bpy.data.objects.new(name,data);col.objects.link(ob)
    ob.location=pos
    ob.rotation_euler=(Vector((0,0,.91))-ob.location).to_track_quat('-Z','Y').to_euler()
light('Daylight',(-2.4,-3.1,4),340,3,(1,.89,.78))
light('Bounce',(2,-3,2.1),123,3,(.76,.87,1))
light('Rim',(1,1.8,3.7),370,2.7,(1,.85,.72))
bpy.ops.mesh.primitive_plane_add(size=100,location=(0,0,-.002))
floor=bpy.context.object
floor.name='Studio'
# A continuous curved backdrop keeps the horizon out of the portrait.
mesh=bpy.data.meshes.new('Sweep')
curve=[(1+1.5*sin(i*pi/40),1.498-1.5*cos(i*pi/40)) for i in range(21)]+[(2.5,8)]
mesh.from_pydata([(x,y,z) for y,z in curve for x in (-15,15)],[],[(i,i+1,i+3,i+2) for i in range(0,42,2)])
for f in mesh.polygons:f.use_smooth=True
col.objects.link(bpy.data.objects.new('Backdrop',mesh))
mat=bpy.data.materials.new('Slate')
mat.diffuse_color=(.038,.054,.065,1)
floor.data.materials.append(mat)
mesh.materials.append(mat)
cam=bpy.data.objects.new('Camera',bpy.data.cameras.new('Portrait lens'))
col.objects.link(cam)
scene.camera=cam
cam.location=(0,-6.85,1.32)
cam.rotation_euler=(Vector((0,0,.77))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.lens=79
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        space=area.spaces.active
        space.region_3d.view_perspective='CAMERA'
        space.overlay.show_overlays=False
        space.shading.color_type='TEXTURE'
bpy.ops.object.select_all(action='DESELECT')
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Crownbound-Folk.blend'),compress=True)

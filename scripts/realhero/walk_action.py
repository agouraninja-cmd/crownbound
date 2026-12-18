"""Blender walk authoring and runtime bake. Lengths in metres, angles in radians."""
import bpy
import json
from math import pi, sin, cos, atan2, acos, hypot
from mathutils import Matrix, Vector

# Rotate Y-up game coordinates to Blender's Z-up scene.
C = Matrix.Rotation(pi/2, 3, 'X')
N = 34
STRIDE = 1.26
LEAD = .255


def make_rig(header):
    arm = bpy.data.armatures.new('Field hand')
    rig = bpy.data.objects.new('Field hand', arm)
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    r = header['rig']

    def bone(name, parent, start, delta, deform=True):
        b = arm.edit_bones.new(name)
        b.head, b.tail = C @ Vector(start), C @ (Vector(start)+Vector(delta))
        b.align_roll(C @ Vector((0,0,1)))
        if parent:
            b.parent = arm.edit_bones[parent]
        b.use_deform = deform

    hip = r['waist']+r['pelvis']
    chest = hip + r['spine']
    bone('root',None,(0,r['waist'],0),(0,.06,0),False)
    bone('hips','root',(0,hip,0),(0,r['spine'],0))
    bone('chest','hips',(0,chest,0),(0,r['neck'],0))
    bone('head','chest',(0,chest+r['neck'],0),(0,.21,0))
    for i,sign in [('0',-1),('1',1)]:
        x = sign*r['hipX']
        knee = hip-r['thigh']
        bone('thigh'+i,'hips',(x,hip,0),(0,-r['thigh'],0))
        bone('shin'+i,'thigh'+i,(x,knee,0),(0,-r['shin'],0))
        bone('foot'+i,'shin'+i,(x,knee-r['shin'],0),(0,-.05,.19))
        x, h = sign*r['shoulderX'], chest+r['shoulderY']
        bone('upper'+i,'chest',(x,h,0),(0,-r['upperArm'],0))
        bone('fore'+i,'upper'+i,(x,h-r['upperArm'],0),(0,-r['forearm'],0))
        if sign == 1:
            bone('grip','fore1',(x,h-r['upperArm']-r['forearm'],0),(0,-.09,0))
        # World-aligned foot controls. Y is sole clearance above the floor.
        bone('step'+i,None,(0,0,0),(0,.07,0),False)
    bpy.ops.object.mode_set(mode='OBJECT')
    arm.display_type = 'STICK'
    return rig


def rot(x=0,y=0,z=0):
    return Matrix.Rotation(x,3,'X') @ Matrix.Rotation(y,3,'Y') @ Matrix.Rotation(z,3,'Z')


def animate(rig, header, dest):
    scene, bones = bpy.context.scene, rig.pose.bones
    r = header['rig']
    # Curves are cyclic. Copy keys across both ends for continuous tangents.
    def keys(name, field, frames, offset=0):
        bone = bones[name]
        bone.rotation_mode = 'XYZ'
        for frame, values in frames:
            for k in (-1,0,1):
                setattr(bone,field,values)
                bone.keyframe_insert(data_path=field,frame=1+(frame+offset)%N+k*N,group=name)

    # The first hip bears weight slightly before the shoulders follow. The
    # supporting side rises as the opposite knee bends and swings through.
    lower = [
        # frame, drop, lateral shift, pelvis turn, roll
        (0,.034, .010, .091, .012),
        (1,.031,-.001, .091,-.008), (2,.030,-.005, .089,-.028),
        (5,.019,-.025, .069,-.067),
        (8,.011,-.037, .027,-.056),
        (10,.015,-.039,-.012,-.037),
        (12,.020,-.036,-.046,-.019),
        (15,.029,-.023,-.082,-.009)]
    pelvis = [(f+k,d,sign*s,sign*y,sign*a)
              for k,sign in [(0,1),(N//2,-1)] for f,d,s,y,a in lower]
    keys('root','location',[(f,(s,-d,0)) for f,d,s,y,a in pelvis])
    keys('hips','rotation_euler',[(f,(0,y,a)) for f,d,s,y,a in pelvis])
    # Let the trunk settle into the step. Keep the gaze steadier than the
    # shoulders and allow a small difference between the two sides.
    upper = [
        # frame, chest pitch/yaw/roll, neck pitch/yaw/roll
        (0,.112,-.174, .001,-.083, .062,-.009),
        (3,.131,-.199, .061,-.090, .075,-.014),
        (6,.128,-.161, .097,-.105, .063,-.022),
        (9,.105,-.070, .078,-.097, .034,-.017),
        (13,.089, .076, .032,-.068,-.014,-.007),
        (16,.102, .151, .009,-.069,-.044, .002),
        (19,.124, .188,-.047,-.081,-.065, .012),
        (22,.132, .173,-.094,-.097,-.068, .020),
        (26,.112, .062,-.074,-.099,-.033, .014),
        (30,.095,-.079,-.036,-.074, .017, .006),
        (32,.101,-.135,-.021,-.072, .040, .001)]
    keys('chest','rotation_euler',[(v[0],v[1:4]) for v in upper])
    keys('head','rotation_euler',[(v[0],v[4:]) for v in upper])

    # Shoe space before rolling about heel or toe. The sole is planted
    # from contact to frame 20. The foot passes low under the bent knee.
    steps = [
        # frame, half-width, clearance, travel, pitch
        (0,.053,0,LEAD,-.215), (2,.053,0,.184,-.075),
        (4,.053,0,.11,0), (9,.053,0,-.075,0),
        (11,.053,0,-.15,.020), (14,.053,0,-.261,.106),
        (17,.053,0,-.372,.264), (19,.053,0,-.446,.457),
        (20,.053,0,-.483,.604), (21,.054,.010,-.492,.704),
        (22,.057,.020,-.465,.73), (24,.066,.028,-.324,.55),
        (26,.071,.016,-.105,.211), (27,.071,.018,.001,.089),
        (28,.069,.031,.095,-.028), (30,.061,.029,.238,-.178),
        (31,.057,.026,.274,-.217), (32,.055,.020,.287,-.236),
        (33,.053,.010,.281,-.236), (33.5,.053,.004,.271,-.227)]
    # The hand trails the elbow on the downswing. It swings in toward
    # the centreline in front, then clears the belt on the return.
    arms = [
        # frame, shoulder, elbow flexion, abduction, inward turn
        (0,.411,.257,.187,.105), (3,.422,.180,.185,.074),
        (6,.353,.169,.197,.083), (9,.212,.221,.208,.12),
        (12,.024,.317,.209,.206), (15,-.131,.402,.191,.266),
        (18,-.185,.449,.175,.302), (20,-.153,.473,.178,.285),
        (23,-.036,.477,.197,.226), (26,.114,.453,.210,.173),
        (29,.278,.383,.209,.143), (32,.38,.307,.194,.118)]
    for i,sign,offset in [('0',-1,0),('1',1,N//2)]:
        keys('step'+i,'location',[(f,(sign*x,h,z)) for f,x,h,z,p in steps],offset)
        keys('step'+i,'rotation_euler',[(f,(p,0,0)) for f,x,h,z,p in steps],offset)
        # The arm bones point down with local X and Y reversed.
        keys('upper'+i,'rotation_euler',[(f,(-s,sign*y,sign*a)) for f,s,b,a,y in arms],offset)
        keys('fore'+i,'rotation_euler',[(f,(b,0,0)) for f,s,b,a,y in arms],offset)
    action = rig.animation_data.action
    action.name = 'Field hand | walk | 30 fps'
    for curve in action.fcurves:
        for key in curve.keyframe_points:
            key.interpolation = 'BEZIER'
            key.handle_left_type = key.handle_right_type = 'AUTO_CLAMPED'
        curve.update()
    # Bake Blender's evaluated control transforms. Runtime terrain IK uses
    # these same targets in local ground space, instead of baked knee angles.
    samples = []
    for k in range(N*2):
        scene.frame_set(1+k//2, subframe=(k%2)/2)
        t = k/(N*2)
        x, y, _ = bones['root'].location
        _, turn, roll = bones['hips'].rotation_euler
        chest = bones['chest'].rotation_euler
        head = bones['head'].rotation_euler
        s, inward, spread = bones['upper0'].rotation_euler
        swing = -s
        bend = -bones['fore0'].rotation_euler.x
        for i,sign in [('0',-1),('1',1)]:
            b = bones['step'+i]
            side, height, z = b.location
            pitch = b.rotation_euler.x
            u = (t+int(i)*.5)%1
            if u <= 20/N:
                z = LEAD-STRIDE*u
            if i=='0':
                samples.append([round(float(v),6) for v in (
                    -y,x,turn,roll,*chest,head.x,head.y,swing,bend,spread,-side,height,z,pitch,-inward,head.z)])
            # Pose the preview armature with the same two-link leg as the game.
            pivot = .227 if pitch>0 else -.012
            roll_z = pivot*(1-cos(pitch))+.07*sin(pitch)
            yaw = sign*.085
            z += roll_z*cos(yaw)
            side += roll_z*sin(yaw)
            height += .07*cos(pitch)+pivot*sin(pitch)
            hip = rot(0,turn,roll)
            target = hip.transposed() @ Vector((side-x,height-(r['waist']+r['pelvis']+y),z))
            target.x -= sign*r['hipX']
            a,h,d = target
            l1,l2 = r['thigh'],r['shin']
            length = min(target.length,(l1+l2)*.998)
            knee = pi-acos((l1*l1+l2*l2-length*length)/(2*l1*l2))
            flex = -(atan2(d,hypot(a,h))+acos((l1*l1+length*length-l2*l2)/(2*l1*length)))
            thigh = rot(z=atan2(a,-h)) @ rot(flex)
            shin = rot(knee)
            foot = (hip @ thigh @ shin).transposed() @ rot(y=yaw) @ rot(pitch)
            for bone, mat in [('thigh'+i,thigh),('shin'+i,shin),('foot'+i,foot)]:
                joint = bones[bone]
                basis = C.transposed() @ joint.bone.matrix_local.to_3x3()
                joint.rotation_mode = 'QUATERNION'
                joint.rotation_quaternion = (basis.transposed() @ mat @ basis).to_quaternion()
                joint.keyframe_insert(data_path='rotation_quaternion',frame=1+k/2,group=bone)
    for name in ('thigh0','thigh1','shin0','shin1','foot0','foot1'):
        joint = bones[name]
        scene.frame_set(1)
        joint.keyframe_insert(data_path='rotation_quaternion',frame=N+1,group=name)
    scene.frame_set(1)
    dest.write_text('// Generated by scripts/realhero/peasant.py from the Blender walk action.\n'
                    '// Drop, shift, hip yaw/roll, chest XYZ, head XY, arm, elbow, spread, foot width, clearance, travel, pitch, arm turn, head roll.\n'
                    f'export const STRIDE = {STRIDE};\nexport const WALK_FPS = {scene.render.fps};\nexport const WALK = [\n'+
                    ''.join('  '+json.dumps(row)+',\n' for row in samples)+'];\n')

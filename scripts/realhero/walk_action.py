"""Blender walk authoring and runtime bake. Lengths in metres, angles in radians."""
import bpy
import json
from math import pi, sin, cos, atan2, acos, hypot
from mathutils import Matrix, Vector

# Rotate Y-up game coordinates to Blender's Z-up scene.
C = Matrix.Rotation(pi/2, 3, 'X')
N = 32
STRIDE = 1.30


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

    # The pelvis is low during weight acceptance. The supporting leg
    # vaults over the ankle; the hip on the free side swings through lower.
    lower = [
        # frame, drop, lateral shift, pelvis turn, roll, local shoulder turn
        (0,.033, .009, .079, .009,-.155),
        (3,.027,-.016, .068,-.049,-.157),
        (6,.012,-.032, .042,-.064,-.112),
        (9,.015,-.038,-.003,-.034,-.027),
        (12,.022,-.034,-.047,-.008, .071),
        (14,.027,-.024,-.068, .002, .122)]
    pelvis = [(f+k,d,sign*s,sign*y,sign*a,sign*c)
              for k,sign in [(0,1),(16,-1)] for f,d,s,y,a,c in lower]
    keys('root','location',[(f,(s,-d,0)) for f,d,s,y,a,c in pelvis])
    keys('hips','rotation_euler',[(f,(0,y,a)) for f,d,s,y,a,c in pelvis])
    keys('chest','rotation_euler',[(f,(.069+.29*d,c,-.72*a)) for f,d,s,y,a,c in pelvis])
    keys('head','rotation_euler',[(f,(-.053-.25*d,-.68*(y+c),-.21*a)) for f,d,s,y,a,c in pelvis])
    # Shoe space before rolling about heel or toe. Keep the ground moving
    # at a constant speed through the support phase. Toe-off is at 59%.
    steps = [
        (0, .068,0, .255,-.215), (2,.069,0,.174,-.035),
        (4, .069,0, .0925,0), (9,.069,0,-.111,0),
        (11,.069,0,-.192, .035), (13,.069,0,-.273,.106),
        (16,.069,0,-.395,.318), (18,.069,0,-.476,.54),
        (19,.069,0,-.517,.69), (20,.070,.014,-.521,.739),
        (21,.073,.033,-.484,.717), (23,.079,.035,-.315,.453),
        (25,.083,.023,-.082,.128), (26,.081,.028,.036,-.022),
        (28,.074,.045,.21,-.175), (30,.069,.032,.295,-.256),
        (31,.068,.013,.286,-.249)]
    arms = [(0,.362,.146),(3,.343,.122),(7,.221,.155),(11,-.012,.237),
            (15,-.204,.303),(17,-.214,.324),(21,-.122,.33),(25,.089,.263),(29,.292,.188)]
    for i,sign,offset in [('0',-1,0),('1',1,16)]:
        keys('step'+i,'location',[(f,(sign*x,h,z)) for f,x,h,z,p in steps],offset)
        keys('step'+i,'rotation_euler',[(f,(p,0,0)) for f,x,h,z,p in steps],offset)
        # Arm bones point down. Conjugating around Z flips the local X axis.
        keys('upper'+i,'rotation_euler',[(f,(-s,0,sign*(.155+.032*cos(2*pi*(f-8)/16))))
                                         for f,s,b in arms],offset)
        keys('fore'+i,'rotation_euler',[(f,(b,0,0)) for f,s,b in arms],offset)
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
        s, _, spread = bones['upper0'].rotation_euler
        swing = -s
        bend = -bones['fore0'].rotation_euler.x
        for i,sign in [('0',-1),('1',1)]:
            b = bones['step'+i]
            side, height, z = b.location
            pitch = b.rotation_euler.x
            u = (t+int(i)*.5)%1
            if u <= 19/32:
                z = .255-STRIDE*u
            if i=='0':
                samples.append([round(float(v),6) for v in (
                    -y,x,turn,roll,*chest,head.x,head.y,swing,bend,spread,-side,height,z,pitch)])
            # Pose the preview armature with the same two-link leg as the game.
            pivot = .227 if pitch>0 else -.012
            z += pivot*(1-cos(pitch))+.07*sin(pitch)
            height += .07*cos(pitch)+pivot*sin(pitch)
            hip = rot(0,turn,roll)
            target = hip.transposed() @ Vector((side-x,height-(r['waist']+r['pelvis']+y),z))
            target.x -= sign*r['hipX']
            a,h,d = target
            l1,l2 = r['thigh'],r['shin']
            length = min(target.length,(l1+l2)*.998)
            knee = pi-acos((l1*l1+l2*l2-length*length)/(2*l1*l2))
            flex = -(atan2(d,hypot(a,h))+acos((l1*l1+length*length-l2*l2)/(2*l1*length)))
            for bone, mat in [('thigh'+i,rot(z=atan2(a,-h))@rot(flex)),
                              ('shin'+i,rot(knee)),('foot'+i,rot(pitch-flex-knee))]:
                joint = bones[bone]
                basis = C.transposed() @ joint.bone.matrix_local.to_3x3()
                joint.rotation_mode = 'QUATERNION'
                joint.rotation_quaternion = (basis.transposed() @ mat @ basis).to_quaternion()
                joint.keyframe_insert(data_path='rotation_quaternion',frame=1+k/2,group=bone)
    for name in ('thigh0','thigh1','shin0','shin1','foot0','foot1'):
        joint = bones[name]
        scene.frame_set(1)
        joint.keyframe_insert(data_path='rotation_quaternion',frame=33,group=name)
    scene.frame_set(1)
    dest.write_text('// Generated by scripts/realhero/peasant.py from the Blender walk action.\n'
                    '// Drop, shift, hip yaw/roll, chest XYZ, head XY, arm, elbow, spread, foot width, clearance, travel, pitch.\n'
                    f'export const STRIDE = {STRIDE};\nexport const WALK = [\n'+
                    ''.join('  '+json.dumps(row)+',\n' for row in samples)+'];\n')

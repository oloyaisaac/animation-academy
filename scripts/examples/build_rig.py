"""Actual Blender4.2 two-bone deforming ribbon plus original lamp study.
CPU save/reopen/pose/deformation/render assertions, not desktop learner acceptance.
"""
from pathlib import Path
import bpy,math,json,hashlib
from mathutils import Vector
OUT=Path(__file__).resolve().parents[2]/'public/examples/rig-lab';OUT.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.context.preferences.filepaths.save_version=0;s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=8;s.render.resolution_x=480;s.render.resolution_y=320;s.render.resolution_percentage=100;s.render.fps=12;s.frame_start=1;s.frame_end=24
s.world=bpy.data.worlds.new('Night');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.1,.15,.2,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=.5
mat=bpy.data.materials.new('Original teal');mat.diffuse_color=(.04,.55,.45,1);mat.use_nodes=True;mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.04,.55,.45,1)
gold=bpy.data.materials.new('Original ochre');gold.diffuse_color=(.8,.4,.05,1);gold.use_nodes=True;gold.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.8,.4,.05,1)
arm_data=bpy.data.armatures.new('Two-bone rest construction');arm=bpy.data.objects.new('Original two-bone puppet',arm_data);bpy.context.collection.objects.link(arm);bpy.context.view_layer.objects.active=arm;arm.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
a=arm_data.edit_bones.new('Base');a.head=(0,0,0);a.tail=(0,0,1)
b=arm_data.edit_bones.new('Tip');b.head=(0,0,1);b.tail=(0,0,2);b.parent=a;b.use_connect=True
bpy.ops.object.mode_set(mode='OBJECT')
# A segmented quad ribbon with deliberate blended weights across the hinge.
verts=[(x,0,z) for z in [0,.5,.85,1,1.15,1.5,2] for x in [-.16,.16]];faces=[(i,i+1,i+3,i+2) for i in range(0,len(verts)-2,2)]
mesh=bpy.data.meshes.new('Segmented ribbon mesh');mesh.from_pydata(verts,[],faces);mesh.update();ribbon=bpy.data.objects.new('Weighted deforming ribbon',mesh);bpy.context.collection.objects.link(ribbon);ribbon.data.materials.append(mat)
groups=[ribbon.vertex_groups.new(name=n) for n in ['Base','Tip']]
for i,(x,y,z) in enumerate(verts):
 w=max(0,min(1,(z-.85)/.3));groups[0].add([i],1-w,'REPLACE');groups[1].add([i],w,'REPLACE')
mod=ribbon.modifiers.new('Actual armature deformation','ARMATURE');mod.object=arm
solid=ribbon.modifiers.new('Visible ribbon thickness','SOLIDIFY');solid.thickness=.08
for frame,angle in [(1,0),(12,-math.pi/3),(24,0)]:
 arm.pose.bones['Tip'].rotation_mode='XYZ';arm.pose.bones['Tip'].rotation_euler[0]=angle;arm.pose.bones['Tip'].keyframe_insert(data_path='rotation_euler',frame=frame)
# Modelling primitives/material/light/camera are inspectable independently of the rig.
for name,loc,radius,depth in [('Lamp base',(-1.3,0,.12),.45,.24),('Lamp stem',(-1.3,0,.8),.07,1.3)]:
 bpy.ops.mesh.primitive_cylinder_add(vertices=24,radius=radius,depth=depth,location=loc);bpy.context.object.name=name;bpy.context.object.data.materials.append(gold)
bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=.45,radius2=.15,depth=.4,location=(-1.3,0,1.5));bpy.context.object.name='Lamp shade';bpy.context.object.data.materials.append(mat)
bpy.ops.object.light_add(type='AREA',location=(0,-4,5));bpy.context.object.data.energy=500;bpy.context.object.data.size=4
bpy.ops.object.camera_add(location=(3,-8,3.6));camera=bpy.context.object;camera.rotation_euler=(Vector((-.3,0,1))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=4.3;s.camera=camera
readme=bpy.data.texts.new('READ ME - rest versus pose and repair');readme.write('Original lamp and two-bone weighted ribbon. Object Mode selects/moves the whole rig; Edit Mode changes the rest bones; Pose Mode rotates Tip. Frames1/12/24 are rest/bend/rest. Mesh has deliberate blended weights near the hinge. Compare wrong rigid weights by copying source, assigning hinge rows all to Base, rendering and undoing; do not overwrite the master. No full character or facial rig is claimed.\n')
path=OUT/'lamp-two-bone.blend';bpy.ops.wm.save_as_mainfile(filepath=str(path));bpy.ops.wm.open_mainfile(filepath=str(path));s=bpy.context.scene;arm=bpy.data.objects['Original two-bone puppet'];ribbon=bpy.data.objects['Weighted deforming ribbon'];assert len(arm.data.bones)==2;assert len(arm.animation_data.action.fcurves)==3
# Evaluate ACTUAL deformed vertex positions; key count alone cannot prove skinning works.
def vertex(frame):
 s.frame_set(frame);bpy.context.view_layer.update();evaluated=ribbon.evaluated_get(bpy.context.evaluated_depsgraph_get());return evaluated.data.vertices[12].co.copy()
rest=vertex(1);bent=vertex(12);distance=(bent-rest).length;assert distance>.5,(rest,bent)
for frame,label in [(1,'rest'),(12,'pose')]:
 s.frame_set(frame);s.render.image_settings.file_format='PNG';s.render.filepath=str(OUT/f'rig-{label}.png');bpy.ops.render.render(write_still=True)
(OUT/'acceptance.json').write_text(json.dumps({'application':bpy.app.version_string,'nativeSave':True,'nativeReopen':True,'bones':2,'poseChannels':3,'vertexDisplacement':distance,'rest':list(rest),'pose':list(bent),'frames':[1,12,24],'blendSHA256':hashlib.sha256(path.read_bytes()).hexdigest(),'scope':'Actual headless Blender CPU deformation/render; not learner desktop/GPU or full character rig acceptance.'},indent=2)+'\n')

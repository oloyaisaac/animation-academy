"""Run with Blender 4.2 Python (bpy). Original editable squash/bounce study.
No imported models, copied designs, textures or external assets.
"""
from pathlib import Path
import bpy, math, json
from mathutils import Vector
OUT=Path(__file__).resolve().parents[2]/'public/examples'
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=12
s.render.resolution_x=480;s.render.resolution_y=270;s.render.resolution_percentage=100
s.render.fps=12;s.frame_start=1;s.frame_end=48
s.world=bpy.data.worlds.new('Night studio');s.world.use_nodes=True
s.world.node_tree.nodes['Background'].inputs[0].default_value=(0.12,0.16,0.23,1)
s.world.node_tree.nodes['Background'].inputs[1].default_value=0.5

def mat(name,col):
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*col,1);return m
gold=mat('Seed — warm gold',(0.8,0.37,0.05));teal=mat('Courier — teal',(0.05,0.5,0.43));floor=mat('Stage — midnight',(0.04,0.07,0.12))
def uv(name,loc,scale,m):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=loc);o=bpy.context.object;o.name=name;o.scale=scale;o.data.materials.append(m);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return o
seed=uv('Seed | animate location + squash',(-2,0,2),(0.3,0.3,0.3),gold)
keys=[(1,(-2,0,2),(1,1,1)),(8,(-1.5,0,.8),(.85,.85,1.25)),(12,(-1.2,0,.23),(1.35,1.35,.65)),(15,(-.9,0,.7),(.85,.85,1.3)),(23,(-.25,0,1.45),(1,1,1)),(31,(.45,0,.23),(1.3,1.3,.7)),(35,(.8,0,.6),(.9,.9,1.2)),(41,(1.3,0,.9),(1,1,1)),(46,(1.8,0,.24),(1.2,1.2,.8)),(48,(2,0,.3),(1,1,1))]
for frame,loc,scale in keys:
 seed.location=loc;seed.scale=scale;seed.keyframe_insert(data_path='location',frame=frame);seed.keyframe_insert(data_path='scale',frame=frame)
for fc in seed.animation_data.action.fcurves:
 for k in fc.keyframe_points:k.interpolation='BEZIER'
uv('Courier — body',(2.6,.6,.65),(.35,.24,.6),teal);uv('Courier — head',(2.6,.6,1.5),(.4,.3,.4),gold)
bpy.ops.mesh.primitive_plane_add(size=200);bpy.context.object.name='Ground';bpy.context.object.data.materials.append(floor)
bpy.ops.object.light_add(type='AREA',location=(-3,-4,6));bpy.context.object.name='Soft key';bpy.context.object.data.energy=550;bpy.context.object.data.shape='DISK';bpy.context.object.data.size=5
bpy.ops.object.camera_add(location=(5,-10,5));camera=bpy.context.object;camera.name='Study camera';camera.rotation_euler=(Vector((0,0,.9))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=7;s.camera=camera
for f,label in [(1,'Release'),(12,'Impact 1 — squash'),(23,'Apex 2'),(31,'Impact 2'),(41,'Apex 3'),(46,'Settle')]:s.timeline_markers.new(label,frame=f)
text=bpy.data.texts.new('READ ME — exercise');text.write('Original Academy bounce study. 12 FPS, frames 1–48. Select Seed, open Dope Sheet/Graph Editor. Compare impact12/apex23/impact31. Revise timing, restore volume through squash, render again. Procedural stylized example, not an anatomical character rig. No external files.\n')
s.frame_set(12)
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'first-light-bounce.blend'))
# Reopen the actual native artifact, assert animation survives, and render it.
bpy.ops.wm.open_mainfile(filepath=str(OUT/'first-light-bounce.blend'))
s=bpy.context.scene;seed=bpy.data.objects['Seed | animate location + squash'];assert len(seed.animation_data.action.fcurves)==6
s.frame_set(12);assert abs(seed.location.z-.23)<.001
s.render.image_settings.file_format='PNG';s.render.filepath=str(OUT/'blender-impact-preview.png');bpy.ops.render.render(write_still=True)
(OUT/'blender-acceptance.json').write_text(json.dumps({'application':'Blender bpy '+bpy.app.version_string,'nativeSave':True,'nativeReopen':True,'animatedChannels':6,'impactFrame':12,'renderedPreview':'blender-impact-preview.png','scope':'Headless CPU render and data assertions, not desktop GUI acceptance'},indent=2)+'\n')

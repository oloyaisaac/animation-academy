from pathlib import Path
import bpy,zipfile,tempfile,json,hashlib,shutil
from PIL import Image,ImageChops
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish-v2';tmp=ROOT/'.cache/final-source-restore';tmp.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(OUT/'final-source.zip') as z:z.extractall(tmp)
bpy.ops.wm.open_mainfile(filepath=str(tmp/'episode-edit.blend'));s=bpy.context.scene;strips=list(s.sequence_editor.sequences_all);movies=[x for x in strips if x.type=='MOVIE'];assert len(movies)==10
for m in movies:assert Path(bpy.path.abspath(m.filepath)).is_file()
s.frame_set(97);s.render.image_settings.file_format='PNG';s.render.filepath=str(tmp/'restored-frame.png');bpy.ops.render.render(write_still=True)
a=Image.open(OUT/'episode-native-vse.png').convert('RGB');b=Image.open(tmp/'restored-frame.png').convert('RGB');diff=ImageChops.difference(a,b);maximum=max(x[1] for x in diff.getextrema());assert maximum<=3,maximum
(OUT/'restore-acceptance.json').write_text(json.dumps({'operation':'Actual extract source archive -> native Blender4.2reopen from independent folder -> resolve10relative clips -> render frame97 -> compare supplied native frame','relativeMoviePathsResolved':len(movies),'restoredNativeSHA256':hashlib.sha256((tmp/'episode-edit.blend').read_bytes()).hexdigest(),'maximumChannelDifference':maximum,'scope':'Actual native picture/source restore. Not desktop GUI/audio timeline, human review or full-feature playback. This report is added to final source archive after verifying its unchanged underlying picture files.'},indent=2)+'\n')
print('Actual independent archive extract/native reopen/10relative sources/frame render/pixel<=3 restore PASS')

"""Decode real finished files, check timings/stems/captions and bind authored review assets.
No pixel/codec test is treated as artistic or human approval.
"""
from pathlib import Path
import subprocess,json,re,wave,hashlib,shutil
import numpy as np
from PIL import Image
import imageio_ffmpeg
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish';FF=imageio_ffmpeg.get_ffmpeg_exe();results=[]
for name,seconds in [('episode',54),('feature-workprint',84)]:
 data=json.loads((OUT/f'{name}-timeline.json').read_text());assert data['seconds']==seconds
 assert sum(x['frames'] for x in data['timeline'])==seconds*24
 clock=0
 for shot in data['timeline']:
  assert shot['start']==clock;clock+=shot['duration'];assert (OUT/shot['file']).is_file()
  assert Image.open(OUT/next(x['file'] for x in data['boards'] if x['shot']==shot['id'])).size==(960,540)
 for stem in ['dialogue','effects','music','mix']:
  with wave.open(str(OUT/f'{name}-{stem}.wav')) as w:
   assert w.getnchannels()==1 and w.getframerate()==22050 and w.getnframes()==seconds*22050
   a=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2');assert np.max(np.abs(a.astype(float)))<32767
 for c in data['captions']:assert 0<=c['start']<c['end']<=seconds
 assert len(data['captions'])==len(re.findall(r' --> ',(OUT/f'{name}.vtt').read_text()))
 for suffix,size in [('',(960,540))]+([('-vertical',(608,1080))] if name=='episode' else []):
  path=OUT/f'{name}{suffix}.mp4'
  # Full real A/V decode, not just file header checks.
  subprocess.run([FF,'-v','error','-i',str(path),'-f','null','-'],check=True,capture_output=True)
  reader=imageio_ffmpeg.read_frames(str(path),pix_fmt='rgb24');meta=next(reader);assert tuple(meta['size'])==size;assert meta['fps']==24;count=0
  for frame in reader:count+=1
  assert count==seconds*24,(name,suffix,count)
  results.append({'file':path.name,'fullAVDecode':True,'actualDecodedFrames':count,'fps':24,'dimensions':list(size),'seconds':seconds})
for file,duration in [('edit-a-rushed.mp4',2),('edit-b-held.mp4',8)]:
 reader=imageio_ffmpeg.read_frames(str(OUT/file));next(reader);assert sum(1 for _ in reader)==duration*24
before=ROOT/'.cache/finish-before/strap-mirror-before.png';after=OUT/'episode-board-03.png'
if before.exists():
 shutil.copy(before,OUT/'costume-before.png');shutil.copy(after,OUT/'costume-after.png');a=np.array(Image.open(before).convert('RGB'));b=np.array(Image.open(after).convert('RGB'));changed=int(np.any(a!=b,axis=2).sum());assert changed>0
 results.append({'repair':'Mira/Pip costume no longer mirrored to change eyeline','before':'costume-before.png','after':'costume-after.png','changedPixels':changed,'beforeSHA256':hashlib.sha256(before.read_bytes()).hexdigest(),'afterSHA256':hashlib.sha256(after.read_bytes()).hexdigest(),'scope':'Actual changed-pixel evidence; semantic decision remains authored visual review, not automatic anatomy approval.'})
(OUT/'technical-acceptance.json').write_text(json.dumps({'checks':results,'scope':'Full actual decode/frame/dimension/caption/stem/source checks, NOT independent artistic or human approval.'},indent=2)+'\n');print(json.dumps(results,indent=2))

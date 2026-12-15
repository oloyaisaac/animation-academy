from pathlib import Path
import json,wave,subprocess,hashlib,zipfile,tempfile,shutil,re
import numpy as np
import imageio_ffmpeg
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish-v2';FF=imageio_ffmpeg.get_ffmpeg_exe();data=json.loads((OUT/'episode-timeline.json').read_text());checks=[]
assert data['seconds']==54 and data['fps']==24 and data['drawingFPS']==24 and len(data['timeline'])==10
clock=0
for shot in data['timeline']:
 assert shot['start']==clock and shot['frames']==shot['duration']*24;clock+=shot['duration'];assert (OUT/shot['file']).is_file()
assert clock==54
for file,size,seconds in [('episode.mp4',(960,540),54),('episode-vertical.mp4',(608,1080),54),('performance-before.mp4',(960,540),8),('performance-after.mp4',(960,540),9)]:
 subprocess.run([FF,'-v','error','-i',str(OUT/file),'-f','null','-'],check=True,capture_output=True)
 frames=imageio_ffmpeg.read_frames(str(OUT/file));meta=next(frames);count=sum(1 for _ in frames);assert tuple(meta['size'])==size and count==seconds*24
 checks.append({'file':file,'fullActualAVDecode':True,'frames':count,'fps':meta['fps'],'dimensions':list(size),'seconds':seconds})
for stem in ['dialogue','effects','music','mix']:
 p=subprocess.run([FF,'-v','error','-i',str(OUT/f'episode-{stem}.flac'),'-f','s16le','-acodec','pcm_s16le','-ar','48000','-ac','2','-'],check=True,capture_output=True)
 a=np.frombuffer(p.stdout,dtype='<i2').astype(float);assert len(a)==54*48000*2 and np.max(np.abs(a))<32767
for c in data['captions']:assert 0<=c['start']<c['end']<=54
assert len(data['captions'])==len(re.findall(r' --> ',(OUT/'episode.vtt').read_text()))
loud=json.loads((OUT/'loudness-export-measured.json').read_text());assert -17<=float(loud['input_i'])<=-15;assert float(loud['input_tp'])<=-1.5
checks.append({'actualEncodedAACIntegratedLUFS':float(loud['input_i']),'actualEncodedAACTruePeakDBTP':float(loud['input_tp']),'scope':'Measured input fields from final file, not the filter hypothetical output fields or universal platform compliance.'})
script=(OUT/'the-shared-signal-revision-2.fountain').read_text();index=json.loads((OUT/'screenplay-index.json').read_text());assert len(script.split())==index['words']==15241;assert index['sceneCount']==64 and index['typesetPages']==48;assert script.endswith('THE END\n');assert hashlib.sha256(script.encode()).hexdigest()==index['screenplaySHA256'];assert len(set(x['id'] for x in index['scenes']))==64
for i in range(1,33):assert str(i) in [x['id'] for x in index['scenes']]
read=json.loads((OUT/'synthetic-read-through.json').read_text());assert len(read['scenes'])==64;assert abs(read['seconds']-sum(x['samples']/x['sampleRate'] for x in read['scenes']))<.01
with zipfile.ZipFile(OUT/'archive-layered.ora') as z:
 assert z.read('mimetype')==b'image/openraster';assert z.read('stack.xml').count(b'<layer ')==3
checks.append({'screenplayWords':index['words'],'writtenScenes':64,'typesetPages':48,'syntheticFullTextReadSeconds':read['seconds'],'plannedScreenMinutes':67,'scope':'Complete authored development screenplay/read coverage/design handoff, NOT measured screen runtime, independent approval or completed film.'})
native=json.loads((OUT/'native-editor-acceptance.json').read_text());assert len(native)==1 and native[0]['movieStrips']==10 and native[0]['nativeSoundStrips']==0;assert native[0]['nativeReopen'] and native[0]['relativeSourcesResolved']
(OUT/'technical-acceptance.json').write_text(json.dumps({'checks':checks,'scope':'Actual decode/count/loudness/source/read-coverage/design-format/native picture checks; artistic acceptance is a separate authored review, not a result of these tests.'},indent=2)+'\n');print(json.dumps(checks,indent=2))

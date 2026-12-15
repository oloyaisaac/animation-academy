"""Original robot-voice dialogue and inspectable phoneme-cued lip-sync.
Uses the bundled eSpeak NG library locally; no real person's voice is cloned.
Run with requirements-dialogue.txt. Output is a teaching study, not actor-quality dialogue.
"""
from pathlib import Path
import ctypes as C, json, wave, subprocess, math
import numpy as np
from PIL import Image,ImageDraw
import espeakng_loader,imageio_ffmpeg
OUT=Path(__file__).resolve().parents[2]/'public/examples';OUT.mkdir(exist_ok=True)
lib=C.CDLL(espeakng_loader.get_library_path())
class EventID(C.Union):_fields_=[('number',C.c_int),('name',C.c_char_p),('string',C.c_char*8)]
class Event(C.Structure):_fields_=[('type',C.c_int),('unique_identifier',C.c_uint),('text_position',C.c_int),('length',C.c_int),('audio_position',C.c_int),('sample',C.c_int),('user_data',C.c_void_p),('id',EventID)]
CALLBACK=C.CFUNCTYPE(C.c_int,C.POINTER(C.c_short),C.c_int,C.POINTER(Event))
lib.espeak_Initialize.argtypes=[C.c_int,C.c_int,C.c_char_p,C.c_int];lib.espeak_Initialize.restype=C.c_int
rate=lib.espeak_Initialize(2,0,espeakng_loader.get_data_path().encode(),1)
assert rate>0
lib.espeak_SetVoiceByName.argtypes=[C.c_char_p];lib.espeak_SetParameter.argtypes=[C.c_int,C.c_int,C.c_int]
lib.espeak_Synth.argtypes=[C.c_void_p,C.c_size_t,C.c_uint,C.c_int,C.c_uint,C.c_uint,C.POINTER(C.c_uint),C.c_void_p]
lib.espeak_SetSynthCallback.argtypes=[CALLBACK]
chunks=[];events=[]
@CALLBACK
def callback(samples,n,ev):
 if n and samples:chunks.append(C.string_at(samples,n*2))
 i=0
 while ev and ev[i].type:
  e=ev[i]
  if e.type==7:events.append({'seconds':e.audio_position/1000,'phoneme':bytes(e.id.string).split(b'\0')[0].decode(errors='replace')})
  i+=1
 return 0
lib.espeak_SetSynthCallback(callback)
lines=[('Mira','Pip, move the blue seed by the lamp.',48),('Pip','The blue seed? Fine. Now the lamp can glow.',32)]
full=np.zeros(round(rate*.5),dtype='<i2');cues=[];utterances=[]
def shape(p):
 p=p.lstrip("',%")
 if p in ['p','b','m']:return 'MBP'
 if p in ['f','v']:return 'FV'
 if p in ['w','u:','U','oU','o:','O:']:return 'ROUND'
 if p in ['i:','I','e','E','j','s','z']:return 'WIDE'
 if p in ['_','', '_:']:return 'REST'
 return 'OPEN'
for speaker,text,pitch in lines:
 chunks.clear();events.clear();lib.espeak_SetVoiceByName(b'en');lib.espeak_SetParameter(1,145,0);lib.espeak_SetParameter(3,pitch,0)
 data=text.encode()+b'\0';identifier=C.c_uint();assert lib.espeak_Synth(data,len(data),0,1,0,0x1001,C.byref(identifier),None)==0
 lib.espeak_Synchronize();audio=np.frombuffer(b''.join(chunks),dtype='<i2').copy();start=len(full)/rate
 utterances.append({'speaker':speaker,'text':text,'start':start,'end':start+len(audio)/rate})
 for e in events:cues.append({'speaker':speaker,'seconds':round(start+e['seconds'],3),'phoneme':e['phoneme'],'shape':shape(e['phoneme'])})
 cues.append({'speaker':speaker,'seconds':round(start+len(audio)/rate,3),'phoneme':'_','shape':'REST'})
 full=np.concatenate([full,audio,np.zeros(round(rate*.55),dtype='<i2')])
with wave.open(str(OUT/'spoken-dialogue.wav'),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(full.tobytes())
duration=len(full)/rate;fps=24
(OUT/'dialogue-cues.json').write_text(json.dumps({'fps':fps,'sampleRate':rate,'seconds':duration,'voice':'Local eSpeak NG English, two pitch settings; synthetic robot voices, not cloned performers.','timing':'Synthesizer phoneme event onsets; coarse educational viseme mapping, not forced alignment of a human performance.','utterances':utterances,'cues':cues},indent=2)+'\n')
def tc(t):
 ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}.{ms%1000:03}'
(OUT/'spoken-dialogue.vtt').write_text('WEBVTT\n\n'+'\n\n'.join(f'{i+1}\n{tc(u["start"])} --> {tc(u["end"])}\n{u["speaker"]}: {u["text"]}' for i,u in enumerate(utterances))+'\n')
cmd=[imageio_ffmpeg.get_ffmpeg_exe(),'-y','-f','rawvideo','-vcodec','rawvideo','-pix_fmt','rgb24','-s','640x360','-r',str(fps),'-i','-','-i',str(OUT/'spoken-dialogue.wav'),'-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',str(OUT/'spoken-lipsync.mp4')]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
for frame in range(math.ceil(duration*fps)):
 t=frame/fps;im=Image.new('RGB',(640,360),(24,32,46));d=ImageDraw.Draw(im);d.text((22,18),'MIRA + PIP | original robot-voice lip-sync study',fill='white')
 for speaker,x,color in [('Mira',180,(80,172,159)),('Pip',460,(229,171,73))]:
  active=[c for c in cues if c['speaker']==speaker and c['seconds']<=t];c=active[-1] if active else {'shape':'REST','phoneme':'_'};mouth=c['shape'];d.rectangle((x-30,190,x+30,285),fill=color);d.ellipse((x-45,80,x+45,190),outline=color,width=4);d.ellipse((x-20,120,x-14,126),fill='white');d.ellipse((x+14,120,x+20,126),fill='white')
  if mouth in ['REST','MBP']:d.line((x-15,157,x+15,157),fill='white',width=4)
  elif mouth=='FV':d.rectangle((x-15,151,x+15,162),outline='white',width=2);d.line((x-12,153,x+12,153),fill='white',width=3)
  elif mouth=='ROUND':d.ellipse((x-9,146,x+9,170),outline='white',width=3)
  elif mouth=='WIDE':d.ellipse((x-20,151,x+20,163),outline='white',width=3)
  else:d.ellipse((x-13,145,x+13,173),outline='white',width=3)
  d.text((x-45,297),f'{speaker}: {mouth}',fill=color);d.text((x-45,315),'phoneme '+c['phoneme'],fill='white')
 d.text((22,338),f'Frame {frame:03} / 24 FPS | pause and compare MBP closures with audible speech',fill='white');p.stdin.write(im.tobytes())
p.stdin.close();assert p.wait()==0
lib.espeak_Terminate();print(f'Wrote {duration:.2f}s dialogue with {len(cues)} phoneme events')

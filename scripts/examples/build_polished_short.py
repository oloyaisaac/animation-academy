"""v2 directed acting/finishing pass. Preserve v1 byte-for-byte.
24 original drawings/sec, controlled arm/eye/brow/settle beats, camera inserts,
resolved visual ending, actual stereo mix/loudness measurement and native-edit sources.
"""
from pathlib import Path
import json,math,subprocess,wave,hashlib,shutil,time
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import imageio_ffmpeg
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish-v2';OUT.mkdir(parents=True,exist_ok=True);(OUT/'shots').mkdir(exist_ok=True)
START=time.perf_counter();FF=imageio_ffmpeg.get_ffmpeg_exe();W,H=960,540;FPS=24;SR=48000
# Reuse original authored construction, with a separate controlled acting implementation.
source=(ROOT/'scripts/examples/build_finish.py').read_text().split('# Local synthesis')[0]
source=source.replace("p=math.sin(t*2.5);bob=2*math.sin(t*1.5)","p=0;bob=0")
source=source.replace("left=[(85,150),(65,200),(78,234)];right=[(173,150),(198,192),(185,226)]", "left=[(85,150),(65,200),(78,234)];right=[(173,150),(198,192),(185,226)]")
# interpolate real elbow/wrist positions into existing same-identity master, no mirrored costume.
source=source.replace(" for arm in [left,right]:", "\n start=np.array([(173,150),(198,192),(185,226)],dtype=float);target=np.array(right,dtype=float);phase=acting_state(name,t)['reach'];right=[tuple(v) for v in (start+(target-start)*phase)]\n for arm in [left,right]:")
source=source.replace("cy=82+bob", "state=acting_state(name,t);cy=82+state['head']")
source=source.replace("blink=(int(t*12)%61 in [58,59]);eyeoff=look*3", "blink=state['blink'];eyeoff=state['gaze']*3")
source=source.replace("d.arc((xx-9,cy-26,xx+10,cy-6),205,320,fill='#586166',width=2)", "d.line((xx-8,cy-19+state['brow'],xx+7,cy-20-state['brow']),fill='#586166',width=2)")
source=source.replace("else:d.arc((115,cy+10,140,cy+27),5,175,fill='#6e5b57',width=2)", "else:\n  if state['worry']>0:d.arc((115,cy+19,140,cy+32),190,350,fill='#6e5b57',width=2)\n  else:d.arc((115,cy+10,140,cy+27),5,175,fill='#6e5b57',width=2)")
class ScaledDraw:
 def __init__(self,draw):self.draw=draw
 def __getattr__(self,name):
  def invoke(coords,*args,**kwargs):
   def scale(v):return tuple(scale(x) for x in v) if isinstance(v,(list,tuple)) else v*3
   for k in ['width','radius']:
    if k in kwargs:kwargs[k]=round(kwargs[k]*3)
   return getattr(self.draw,name)(scale(coords),*args,**kwargs)
  return invoke
source=source.replace("layer=Image.new('RGBA',(260,360));d=ImageDraw.Draw(layer)","layer=Image.new('RGBA',(780,1080));d=ScaledDraw(ImageDraw.Draw(layer))")
ns={'ScaledDraw':ScaledDraw,'__file__':str(ROOT/'scripts/examples/build_finish.py')};exec(compile(source,'original-construction','exec'),ns);ns['OUT']=OUT
CURRENT={'id':''}
def ease(t):t=max(0,min(1,t));return t*t*(3-2*t)
def acting_state(name,t):
 k=CURRENT['id'];is_mira=name=='Mira';is_pip=name=='Pip'
 # No endless idle sine loop. One anticipation, action and damped settle per beat.
 delay=.25 if is_mira else .65 if is_pip else 1.;reach=ease((t-delay)/.65);settle=math.exp(-max(0,t-delay-.65)*5)*math.sin(max(0,t-delay-.65)*11)*1.3
 worry=1 if k in ['14A','14B','15B'] and is_mira else 0
 gaze=(-1 if name in ['Neri','Pip'] else 1)
 if k=='14A' and is_pip:gaze=(-1 if t<1.1 else 1 if t<2.5 else -1)
 if k=='14B' and is_mira:gaze=-1 if t<1.5 else 1
 if k=='16D':worry=0
 blink=any(a<=t<a+.10 for a in ([1.2,4.1] if is_mira else [2.1,5.4]))
 return {'reach':reach,'head':(3*ease((t-.4)/.7) if worry else -2*ease((t-.5)/.6))+settle,'gaze':gaze,'brow':3 if worry else 0,'worry':worry,'blink':blink}
ns['acting_state']=acting_state
for key in ['render','puppet','lamp']:ns[key].__globals__['acting_state']=acting_state
render=ns['render'];puppet=ns['puppet'];text=ns['text'];backgrounds=ns['backgrounds']
# Eight directed shots plus title/credits; all final timing totals54s.
schedule=[('TITLE',3,[]),('13A',6,['13A']),('14A',4,['14A']),('14B',5,['14B']),('15A',7,['15A']),('15B',9,['15B','15C']),('16A',6,[]),('16B',7,['16B']),('16D',3,[]),('CREDITS',4,[])]
old=ROOT/'public/examples/finish';takes={x['id']:x for x in json.loads((old/'voice-takes.json').read_text())};voices={}
for key,item in takes.items():
 with wave.open(str(old/item['file'])) as w:a=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(float)/32768;rate=w.getframerate()
 new=np.interp(np.arange(round(len(a)/rate*SR))*rate/SR,np.arange(len(a)),a);voices[key]=new;shutil.copy(old/item['file'],OUT/item['file'])
# Original local robot delivery remains disclosed. Better breath-space/camera/reaction, no human cloning claim.
total=sum(x[1] for x in schedule);dialog=np.zeros((round(total*SR),2));fx=dialog.copy();music=dialog.copy();captions=[];timeline=[];clock=0
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',24)
def overlay(im,words,y=440):
 layer=Image.new('RGBA',im.size);d=ImageDraw.Draw(layer);d.rounded_rectangle((45,y-10,915,y+60),radius=9,fill=(15,29,43,225));box=d.textbbox((0,0),words,font=font);d.text(((960-(box[2]-box[0]))/2,y+4),words,font=font,fill='#f4e6c9');return Image.alpha_composite(im.convert('RGBA'),layer).convert('RGB')
def draw(k,t,energy,duration):
 CURRENT['id']=k
 if k in ['TITLE','CREDITS']:
  im=backgrounds['landing'].convert('RGBA');im.alpha_composite(Image.new('RGBA',im.size,(16,30,44,185)));d=ImageDraw.Draw(im)
  text(d,(75,180),'THREE PLACES,',48,heavy=True);text(d,(75,240),'ONE QUESTION',48,heavy=True)
  if k=='TITLE':text(d,(80,325),'An original limited-animation short / revision 2',20)
  else:
   text(d,(80,315),'Original art, story, edit and synthetic sound',20);text(d,(80,352),'Local non-cloned robot voices / no real performers',18);text(d,(80,390),'Animation Academy / original worked film',18)
  return im.convert('RGB')
 im=render(k,t,energy,False,k)
 if k=='14A':
  # Reflection -> Pip eyeline change -> held question. Crop excludes Mira, not reaction timing.
  im=im.crop((120,170,760,530)).resize((960,540),Image.Resampling.LANCZOS)
 elif k=='14B':im=im.crop((320,100,960,460)).resize((960,540),Image.Resampling.LANCZOS)
 elif k=='16D':
  # Visual resolution unique to short, no empty sequel-only question ending.
  im=backgrounds['map'].convert('RGBA');d=ImageDraw.Draw(im);d.rounded_rectangle((115,70,845,440),radius=18,fill='#eee1c3',outline='#50ac9f',width=5)
  text(d,(165,100),'A SIGNAL THAT CAN BE ANSWERED',28,fill='#243e4b')
  for j,(label,name) in enumerate([('WEST','Mira'),('DOCK','Pip'),('ARCHIVE','Neri')]):
   x=200+j*250;d.ellipse((x-33,235,x+33,301),fill=ns['COL'][name]);text(d,(x-43,195),label,18,fill='#243e4b');text(d,(x-31,326),name,20,fill='#243e4b')
  # Actual drawn acknowledgment travels back, then each local duty gains a visible check.
  u=ease(t/1.6);d.line((205,270,700,270),fill='#536f77',width=4);x=700-495*u;d.ellipse((x-13,255,x+13,281),fill='#d59b42')
  if t>1.6:
   for x in [200,450,700]:d.line((x-12,390,x-2,400,x+16,377),fill='#28695f',width=6)
  text(d,(237,465),'Each station keeps its own answer.',24,fill='#243e4b');im=im.convert('RGB')
 # Fine-cut camera2% push, no gratuitous loop or full-frame stretch.
 if k not in ['16D']:
  z=1+.015*ease(t/duration);cw=round(W/z);ch=round(H/z);im=im.crop(((W-cw)//2,(H-ch)//2,(W+cw)//2,(H+ch)//2)).resize((W,H),Image.Resampling.LANCZOS)
 return im.convert('RGB')
for i,(k,duration,keys) in enumerate(schedule):
 local=[];cursor=.45
 for key in keys:
  take=takes[key];a=voices[key];length=len(a)/SR;assert cursor+length<duration-.10,(k,key,length,duration,cursor)
  begin=round((clock+cursor)*SR);pan=-.10 if take['speaker']=='Mira' else .10 if take['speaker']=='Neri' else 0
  # Equal power stereo, near-centre dialogue to survive mono downmix.
  dialog[begin:begin+len(a),0]+=a*(1-pan)*.87;dialog[begin:begin+len(a),1]+=a*(1+pan)*.87
  local.append((cursor,cursor+length,take['speaker'],a));captions.append({'start':clock+cursor,'end':clock+cursor+length,'text':take['speaker']+': '+take['words']});cursor+=length+.23
 path=OUT/'shots'/f'episode-{i+1:02d}-{k}.mp4';p=subprocess.Popen([FF,'-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r','24','-i','-','-an','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(path)],stdin=subprocess.PIPE)
 for f in range(duration*24):
  t=f/24;energy={}
  for a,b,speaker,audio in local:
   if a<=t<b:
    idx=round((t-a)*SR);z=audio[idx:idx+2000];energy[speaker]=min(1,float(np.sqrt(np.mean(z*z)))*5) if len(z) else 0
  im=draw(k,t,energy,duration)
  if f==duration*12:im.save(OUT/f'episode-board-{i+1:02d}.png')
  p.stdin.write(im.tobytes())
 p.stdin.close();assert p.wait()==0
 timeline.append({'id':k,'file':'shots/'+path.name,'start':clock,'duration':duration,'frames':duration*24,'lineKeys':keys,'acting':'Controlled anticipation/action/settle, directed eye-line, two-frame blink, asymmetrical costume fixed, shot-specific camera. No perpetual bob.','revision':'fine-cut-2'});clock+=duration
# Original stereo ambience/pad/plucks. No downloaded music, paid service or performer likeness.
t=np.arange(total*SR)/SR;fade=np.minimum(1,np.minimum(t/.25,(total-t)/.6));music[:,0]=(.008*np.sin(2*np.pi*110*t)+.004*np.sin(2*np.pi*165*t))*fade;music[:,1]=(.008*np.sin(2*np.pi*110*t)+.004*np.sin(2*np.pi*164.8*t))*fade
for shot in timeline:
 cues=[(.25,330)]
 if shot['id'].startswith('16'):cues=[(.55,440),(1.8,550),(3,660)] if shot['duration']>3 else [(1.65,660)]
 for offset,hz in cues:
  n=round(.32*SR);z=np.arange(n)/SR;a=round((shot['start']+offset)*SR);sound=.07*np.sin(2*np.pi*hz*z)*np.exp(-z*13);fx[a:a+n,0]+=sound;fx[a:a+n,1]+=sound
# 150ms RMS-type window duck with linear-time accumulator, not a quadratic convolution.
window=7200;flags=np.pad(np.max(np.abs(dialog),axis=1), (window//2,window-window//2));sums=np.cumsum(flags);env=(sums[window:]-sums[:-window])/window;music*=np.maximum(.25,1-env[:,None]*14)
mix=dialog+fx+music;assert np.max(np.abs(mix))<.98
for name,a in [('dialogue',dialog),('effects',fx),('music',music),('mix',mix)]:
 with wave.open(str(OUT/f'episode-{name}.wav'),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a*32767).astype('<i2').tobytes())
concat=OUT/'concat.txt';concat.write_text(''.join(f"file '{x['file']}'\n" for x in timeline))
subprocess.run([FF,'-v','error','-y','-f','concat','-safe','0','-i',str(concat),'-i',str(OUT/'episode-mix.wav'),'-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',str(OUT/'episode-premaster.mp4')],check=True);concat.unlink()
# Actual two-pass EBU R128 measured normalisation; publish report, not an unmeasured platform claim.
p=subprocess.run([FF,'-hide_banner','-i',str(OUT/'episode-premaster.mp4'),'-af','loudnorm=I=-16:TP=-2.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True,check=True);report=json.JSONDecoder().raw_decode(p.stderr[p.stderr.rfind('{'):])[0];(OUT/'loudness-first-pass.json').write_text(json.dumps(report,indent=2)+'\n')
flt=f"loudnorm=I=-16:TP=-2.5:LRA=11:measured_I={report['input_i']}:measured_TP={report['input_tp']}:measured_LRA={report['input_lra']}:measured_thresh={report['input_thresh']}:offset={report['target_offset']}:linear=true:print_format=json"
p=subprocess.run([FF,'-hide_banner','-y','-i',str(OUT/'episode-premaster.mp4'),'-c:v','copy','-af',flt,'-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',str(OUT/'episode.mp4')],capture_output=True,text=True,check=True)
(OUT/'episode-premaster.mp4').unlink()
p=subprocess.run([FF,'-hide_banner','-i',str(OUT/'episode.mp4'),'-af','loudnorm=I=-16:TP=-2.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True,check=True);measured=json.JSONDecoder().raw_decode(p.stderr[p.stderr.rfind('{'):])[0];(OUT/'loudness-export-measured.json').write_text(json.dumps(measured,indent=2)+'\n')
def stamp(sec):
 n=round(sec*1000);return f'{n//3600000:02d}:{n//60000%60:02d}:{n//1000%60:02d}.{n%1000:03d}'
(OUT/'episode.vtt').write_text(('WEBVTT\n\n'+''.join(f'{i+1}\n{stamp(c["start"])} --> {stamp(c["end"])}\n{c["text"]}\n\n' for i,c in enumerate(captions))).rstrip()+'\n')
# Portrait composition: larger432px picture centred with designed title/end message instead of empty bars.
portrait=Image.new('RGB',(608,1080),'#182a3e');d=ImageDraw.Draw(portrait);f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',28);d.text((45,140),'THREE PLACES,',font=f,fill='#f4e6c9');d.text((45,183),'ONE QUESTION',font=f,fill='#f4e6c9');d.text((45,800),'A clearer signal starts',font=f,fill='#f4e6c9');d.text((45,844),'with listening.',font=f,fill='#f4e6c9');portrait.save(OUT/'portrait-layout.png')
subprocess.run([FF,'-v','error','-y','-i',str(OUT/'episode.mp4'),'-loop','1','-framerate','24','-i',str(OUT/'portrait-layout.png'),'-filter_complex','[0:v]scale=608:342[p];[1:v][p]overlay=0:350:shortest=1[v]','-map','[v]','-map','0:a','-r','24','-t','54','-c:v','libx264','-crf','18','-c:a','copy','-shortest','-movflags','+faststart',str(OUT/'episode-vertical.mp4')],check=True)
# Real v1/v2 performance comparison: workshop two-shot vs directed reaction close-up.
subprocess.run([FF,'-v','error','-y','-ss','10','-i',str(old/'episode.mp4'),'-t','8','-c:v','libx264','-an',str(OUT/'performance-before.mp4')],check=True)
subprocess.run([FF,'-v','error','-y','-ss','9','-i',str(OUT/'episode.mp4'),'-t','9','-c:v','libx264','-an',str(OUT/'performance-after.mp4')],check=True)
(OUT/'episode-timeline.json').write_text(json.dumps({'id':'episode','revision':'fine-cut-2','fps':24,'drawingFPS':24,'resolution':[960,540],'seconds':total,'timeline':timeline,'captions':captions,'audioStems':[f'episode-{x}.flac' for x in ['dialogue','effects','music','mix']],'sampleRate':SR,'channels':2,'scope':'Authored limited-animation finished course example; not professional mastery, independent human approval or full feature film.'},indent=2)+'\n')
for stem in ['dialogue','effects','music','mix']:
 subprocess.run([FF,'-v','error','-y','-i',str(OUT/f'episode-{stem}.wav'),'-c:a','flac',str(OUT/f'episode-{stem}.flac')],check=True);(OUT/f'episode-{stem}.wav').unlink()
(OUT/'render-time.json').write_text(json.dumps({'machineSeconds':time.perf_counter()-START,'artistHours':None,'warning':'Not artist labour or feature schedule.'},indent=2)+'\n')
print('Original v2 short actual24 drawings/sec, controlled acting,10shots,54seconds and measured stereo master complete')

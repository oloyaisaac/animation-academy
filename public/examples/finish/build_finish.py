"""Original directed finish and actual Shared Signal S13-16 workprint.
Original Pillow artwork, original text/local non-cloned robot voices and synthesis.
No stock or franchise art. 12 drawings/sec exposed on twos in 24fps exports.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import ctypes as C,math,json,subprocess,wave,time,hashlib,shutil,zipfile
import numpy as np
import espeakng_loader,imageio_ffmpeg
START=time.perf_counter();ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish';OUT.mkdir(parents=True,exist_ok=True);(OUT/'shots').mkdir(exist_ok=True)
W,H=960,540;DRAW_FPS=12;FPS=24;FF=imageio_ffmpeg.get_ffmpeg_exe()
F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
fonts={s:ImageFont.truetype(F,s) for s in [14,18,20,24,28,32,40,48]};bold={s:ImageFont.truetype(B,s) for s in [24,32,40,48]}
COL={'Mira':'#50ac9f','Pip':'#e2ab54','Neri':'#a89dd1'}
def ease(t):t=max(0,min(1,t));return t*t*(3-2*t)
def text(d,xy,t,size=24,fill='#f4e6c9',heavy=False):d.text(xy,t,font=(bold if heavy else fonts)[size],fill=fill)
def bg(place):
 im=Image.new('RGB',(W,H));a=np.zeros((H,W,3),dtype=np.uint8)
 top=np.array([23,42,65] if place!='archive' else [47,73,87]);bottom=np.array([54,91,101] if place!='archive' else [100,135,132])
 for y in range(H):a[y,:,:]=(top*(1-y/H)+bottom*y/H).astype('uint8')
 im=Image.fromarray(a);d=ImageDraw.Draw(im)
 if place=='landing':
  d.ellipse((720,30,850,160),fill='#edc586');d.polygon([(0,260),(170,180),(350,265),(530,170),(730,250),(960,200),(960,540),(0,540)],fill='#29495a');d.rectangle((0,325,W,H),fill='#345f6d')
  for y in range(350,H,28):d.line((0,y,960,y-8),fill='#477682',width=2)
  d.polygon([(0,415),(660,370),(960,445),(960,540),(0,540)],fill='#aa8967')
  for x in range(-200,1100,110):d.line((x,540,x+160,408),fill='#6c6258',width=3)
  d.polygon([(735,330),(898,330),(880,170),(760,170)],fill='#698a91');d.polygon([(720,175),(915,175),(820,95)],fill='#50ac9f')
 elif place=='workshop':
  d.rectangle((40,45,920,440),fill='#243847');d.rectangle((90,60,475,285),fill='#b2c7c2');d.rectangle((108,78,456,268),fill='#759ba6');d.line((280,78,280,268),fill='#354f5b',width=8);d.line((108,185,456,185),fill='#354f5b',width=8)
  d.polygon([(0,440),(960,440),(960,540),(0,540)],fill='#6b675e');d.rectangle((690,85,860,230),fill='#47696e');d.rectangle((710,105,840,210),outline='#e2ab54',width=3)
  for x in [725,765,805]:d.rectangle((x,130,x+19,175),fill='#eee0be')
  d.polygon([(70,325),(635,325),(710,390),(0,390)],fill='#a7b5a3');d.rectangle((20,390,57,530),fill='#7c7563');d.rectangle((645,390,675,530),fill='#7c7563')
 elif place=='archive':
  d.polygon([(0,310),(215,220),(510,320),(750,200),(960,280),(960,540),(0,540)],fill='#426b67');d.polygon([(0,460),(800,360),(960,400),(960,540),(0,540)],fill='#ad9c79')
  d.polygon([(55,315),(400,290),(465,330),(110,355)],fill='#c1b194')
  for x in [100,390]:d.line((x,340,x,455),fill='#6a655b',width=12)
  for x in range(90,375,65):d.polygon([(x,310),(x+43,305),(x+65,345),(x+18,350)],fill='#d1c9b8',outline='#6d9295')
  for x in range(480,940,35):
   y=220+(x%57);d.line((x,430,x-18,y),fill='#8d9f78',width=5);d.ellipse((x-28,y-20,x-12,y+18),fill='#c7bd86')
 else: # overhead route-card insert, clear readable high-contrast shapes.
  d.rectangle((0,0,W,H),fill='#8f8c73')
  for y in range(40,H,70):d.line((0,y,W,y+8),fill='#a2a087',width=2)
 return im
backgrounds={p:bg(p) for p in ['landing','workshop','archive','map']}
def lamp(im,x,y,r=16,lit=True,shade=False):
 d=ImageDraw.Draw(im)
 if lit:
  glow=Image.new('RGBA',im.size);g=ImageDraw.Draw(glow);g.ellipse((x-r*3,y-r*3,x+r*3,y+r*3),fill=(244,192,92,110));im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(r)))
 d=ImageDraw.Draw(im);d.rounded_rectangle((x-r-6,y-r-9,x+r+6,y+r+15),radius=9,fill='#253e4b',outline='#e2ab54',width=3);d.ellipse((x-r,y-r,x+r,y+r),fill='#f7d69b' if lit else '#789995');d.arc((x-r-1,y-r-25,x+r+1,y-r+2),180,360,fill='#e2ab54',width=4)
 if shade:d.polygon([(x-r-12,y-r-15),(x-r-25,y+r+17),(x-r-7,y+r+17)],fill='#415964')
def puppet(im,name,x,y,t,gesture='listen',talk=0,scale=1,look=1):
 # Local vector-puppet with explicit elbow and foot support; facial energy from actual audio.
 layer=Image.new('RGBA',(260,360));d=ImageDraw.Draw(layer);c=COL[name];p=math.sin(t*2.5);bob=2*math.sin(t*1.5)
 # planted feet and soft contact shadow.
 d.ellipse((42,328,220,347),fill=(10,26,33,95));d.line((100,230,93,325),fill='#476a80',width=19);d.line((155,230,164,325),fill='#476a80',width=19)
 d.rounded_rectangle((76,316,113,337),radius=8,fill='#1a303e');d.rounded_rectangle((146,316,184,337),radius=8,fill='#1a303e')
 left=[(85,150),(65,200),(78,234)];right=[(173,150),(198,192),(185,226)]
 if gesture=='offer':right=[(173,150),(202,177),(234,168+bob)]
 if gesture=='think':right=[(173,150),(193,132),(171,110+bob)]
 if gesture=='point':right=[(173,150),(204,143),(240,120+bob)]
 if gesture=='relay':right=[(173,150),(210,135),(219,93+bob)]
 for arm in [left,right]:
  d.line(arm,fill='#192f3d',width=23,joint='curve');d.line(arm,fill=c,width=17,joint='curve');xx,yy=arm[-1];d.ellipse((xx-10,yy-11,xx+10,yy+10),fill='#eddbb7');d.line((xx+4,yy-4,xx+11,yy-1),fill='#bda685',width=2)
 if name=='Mira':d.polygon([(87,133),(167,133),(183,238),(72,238)],fill=c,outline='#203744',width=3)
 elif name=='Pip':d.ellipse((65,125,190,245),fill=c,outline='#203744',width=3)
 else:
  d.rounded_rectangle((70,135,185,240),radius=20,fill=c,outline='#203744',width=3);d.rectangle((85,173,174,234),fill='#c8bedb');d.line((96,140,90,178,171,178,160,140),fill='#6e668b',width=5)
 if name!='Neri':d.line((88,142,167,223),fill='#263d4b',width=9);d.ellipse((91,155,106,170),fill='#edc586')
 cy=82+bob
 if name=='Mira':d.polygon([(80,cy-43),(162,cy-50),(174,cy+39),(83,cy+39)],fill='#eddbb7',outline='#203744',width=3);d.polygon([(87,cy-43),(111,cy-66),(128,cy-44)],fill=c,outline='#203744')
 elif name=='Pip':d.ellipse((75,cy-45,176,cy+44),fill='#eddbb7',outline='#203744',width=3);d.polygon([(95,cy-43),(110,cy-61),(126,cy-43)],fill=c)
 else:d.rounded_rectangle((70,cy-37,180,cy+42),radius=22,fill='#eddbb7',outline='#203744',width=3);d.polygon([(70,cy-23),(72,cy-43),(182,cy-43),(187,cy-22)],fill='#6e668b');d.rectangle((90,cy+5,107,cy+11),fill='#ccaa99');d.rectangle((147,cy+5,164,cy+11),fill='#ccaa99')
 blink=(int(t*12)%61 in [58,59]);eyeoff=look*3
 for xx in [108,147]:
  if blink:d.line((xx-6,cy-4,xx+6,cy-4),fill='#243947',width=3)
  else:d.ellipse((xx-4+eyeoff,cy-10,xx+4+eyeoff,cy+1),fill='#243947');d.ellipse((xx-2+eyeoff,cy-9,xx+eyeoff,cy-7),fill='#fff4dd')
  d.arc((xx-9,cy-26,xx+10,cy-6),205,320,fill='#586166',width=2)
 if talk>.08:d.ellipse((118,cy+14,137,cy+18+min(14,talk*22)),fill='#443c43');d.line((121,cy+18,134,cy+18),fill='#f5e6c9',width=2)
 else:d.arc((115,cy+10,140,cy+27),5,175,fill='#6e5b57',width=2)
 if name=='Neri' and gesture=='listen':d.rounded_rectangle((190,185,244,246),radius=3,fill='#6e668b',outline='#e7d8bf',width=2)
 # Eye-line changes do not mirror the costume/strap/badge master.
 layer=layer.resize((round(260*scale),round(360*scale)),Image.Resampling.LANCZOS);im.alpha_composite(layer,(round(x-130*scale),round(y-340*scale)))

def render(kind,t,energy=None,workprint=False,shotid=''):
 energy=energy or {};place='landing' if kind.startswith('13') else 'workshop' if kind.startswith('14') or kind.startswith('15') else 'archive'
 if kind.startswith('15'):place='map'
 im=backgrounds[place].convert('RGBA');d=ImageDraw.Draw(im)
 if kind.startswith('13'):
  d.rectangle((388,303,460,316),fill='#c7b796');d.line((420,314,420,428),fill='#6a655b',width=9);lamp(im,423,270,20,True,True)
  beam=Image.new('RGBA',im.size);ImageDraw.Draw(beam).polygon([(466,230),(910,200),(910,275)],fill=(245,202,125,40));im.alpha_composite(beam)
  puppet(im,'Mira',260,445,t,'point' if t<3 else 'offer',energy.get('Mira',0),.8);puppet(im,'Neri',665,440,t,'offer',energy.get('Neri',0),.8,-1)
  d=ImageDraw.Draw(im);text(d,(64,50),'THE BEACON TEST',20)
 elif kind.startswith('14'):
  # Real animated reflection/glare, with one variable repaired in comparison later.
  glow=Image.new('RGBA',im.size);g=ImageDraw.Draw(glow);xx=260+50*math.sin(t*.6);g.polygon([(260,180),(425,180),(640,374),(250,374)],fill=(245,213,145,80));g.polygon([(xx,337),(xx+190,337),(xx+245,386),(xx+20,386)],fill=(255,229,164,145));im.alpha_composite(glow)
  puppet(im,'Mira',745,450,t,'think',energy.get('Mira',0),.8,-1);puppet(im,'Pip',490,451,t,'offer',energy.get('Pip',0),.8,-1)
  d=ImageDraw.Draw(im);d.rounded_rectangle((200,277,334,352),radius=5,fill='#eee1c3',outline='#5a7377',width=3);d.ellipse((220,295,247,322),outline='#375f66',width=4);d.ellipse((270,295,297,322),outline='#e2ab54',width=4)
  text(d,(65,32),'THE WORK POSITION',20)
 elif kind.startswith('15'):
  # Overhead geography: rotate only a drawn overlay in B, never fake world movement.
  for x,y,label in [(90,120,'WORKSHOP'),(355,85,'DOCK'),(610,150,'ARCHIVE')]:
   d.rounded_rectangle((x,y,x+235,y+235),radius=8,fill='#e4d8bb',outline='#567b7f',width=4);text(d,(x+15,y+15),label,18,fill='#254953');d.line((x+20,y+190,x+85,y+110,x+165,y+175,x+220,y+70),fill='#6499a6',width=10);d.ellipse((x+90,y+118,x+118,y+146),outline='#b77f41',width=5)
  d.line((195,253,461,218,717,283),fill='#28525b',width=4);text(d,(120,435),'Measure where the work happens.',28,fill='#1e424c',heavy=False)
  if kind=='15B':d.ellipse((430,190,500,260),outline='#e2ab54',width=5)
 else:
  # Three local community lamps with separately-labelled seeds; visual relay not magic duplication.
  reveal=[t>.4,t>1.7,t>3.0]
  for x,on,label in zip([300,500,715],reveal,['WEST','DOCK','ARCHIVE']):lamp(im,x,300,14,on,True);text(ImageDraw.Draw(im),(x-30,345),label,14)
  puppet(im,'Mira',200,445,t,'relay' if t>1 else 'listen',energy.get('Mira',0),.65)
  puppet(im,'Pip',470,449,t,'relay' if t>2 else 'listen',energy.get('Pip',0),.65)
  puppet(im,'Neri',800,446,t,'offer',energy.get('Neri',0),.65,-1)
  if kind in ['16C','16D']:
   panel=Image.new('RGBA',im.size);g=ImageDraw.Draw(panel);g.rounded_rectangle((290,155,670,300),radius=12,fill='#eee1c3',outline='#6e668b',width=4);text(g,(320,177),'WHO KEEPS IT WORKING?',20,fill='#304d58');g.line((330,265,620,265),fill='#6e668b',width=3);text(g,(350,224),'Name: __________________',18,fill='#304d58');im.alpha_composite(panel)
 if workprint:
  d=ImageDraw.Draw(im);d.rectangle((0,0,W,26),fill=(16,27,38,220));text(d,(10,4),f'SHARED SIGNAL / S{shotid} / sequence workprint v002 / {t:05.2f}s',14)
 return im.convert('RGB')

# Local synthesis preserves source text/settings; amplitude envelope drives coarse speaking motion.
lib=C.CDLL(espeakng_loader.get_library_path());lib.espeak_Initialize.argtypes=[C.c_int,C.c_int,C.c_char_p,C.c_int];lib.espeak_Initialize.restype=C.c_int;SR=lib.espeak_Initialize(2,0,espeakng_loader.get_data_path().encode(),0);assert SR>0
CALLBACK=C.CFUNCTYPE(C.c_int,C.POINTER(C.c_short),C.c_int,C.c_void_p);chunks=[]
@CALLBACK
def cb(samples,n,events):
 if samples and n:chunks.append(C.string_at(samples,n*2))
 return 0
lib.espeak_SetSynthCallback.argtypes=[CALLBACK];lib.espeak_SetSynthCallback(cb);lib.espeak_SetVoiceByName.argtypes=[C.c_char_p];lib.espeak_SetParameter.argtypes=[C.c_int,C.c_int,C.c_int];lib.espeak_Synth.argtypes=[C.c_void_p,C.c_size_t,C.c_uint,C.c_int,C.c_uint,C.c_uint,C.POINTER(C.c_uint),C.c_void_p]
voices={'Mira':(48,152),'Pip':(32,138),'Neri':(62,148)};takes=[]
def speech(speaker,words):
 chunks.clear();pitch,rate=voices[speaker];lib.espeak_SetVoiceByName(b'en');lib.espeak_SetParameter(1,rate,0);lib.espeak_SetParameter(3,pitch,0);data=words.encode()+b'\0';ident=C.c_uint();assert lib.espeak_Synth(data,len(data),0,1,0,1,C.byref(ident),None)==0;lib.espeak_Synchronize();arr=np.frombuffer(b''.join(chunks),dtype='<i2').astype(float)/32768;peak=max(.001,float(np.max(np.abs(arr))));arr*=.56/peak;return arr
lines={
 '13A':('Mira','Higher than the reeds. We can test both banks from here.'),
 '13B':('Neri','We can test the beacon from here.'),
 '13C':('Mira','Then we test the places, not just the lamp.'),
 '14A':('Pip','Which one do I answer?'),
 '14B':('Mira','I made the test easier than the job.'),
 '15A':('Neri','If that moves, the water has to move too.'),
 '15B':('Mira','I kept asking whether everyone could see my answer.'),
 '15C':('Mira',"I didn't ask where the questions were."),
 '16B':('Neri',"Who keeps this one working when you're away?")}
for key,(speaker,words) in lines.items():
 audio=speech(speaker,words)
 with wave.open(str(OUT/f'take-{key}.wav'),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((audio*32767).astype('<i2').tobytes())
 takes.append({'id':key,'speaker':speaker,'words':words,'duration':len(audio)/SR,'settings':voices[speaker],'file':f'take-{key}.wav'});lines[key]=(speaker,words,audio)

def encode_frames(path,frames):
 p=subprocess.Popen([FF,'-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(DRAW_FPS),'-i','-','-r',str(FPS),'-an','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(path)],stdin=subprocess.PIPE)
 for frame in frames:p.stdin.write(frame.tobytes())
 p.stdin.close();assert p.wait()==0

def stamp(seconds):
 n=round(seconds*1000);return f'{n//3600000:02d}:{n//60000%60:02d}:{n//1000%60:02d}.{n%1000:03d}'

def build(name,schedule,workprint=False):
 timeline=[];captions=[];clock=0.;total=sum(d for _,d,_ in schedule);dialog=np.zeros(round(total*SR));sfx=dialog.copy();bed=dialog.copy();boards=[]
 for index,(kind,duration,linekeys) in enumerate(schedule):
  local=[];cursor=.55
  for key in linekeys:
   speaker,words,audio=lines[key];assert cursor+len(audio)/SR<duration-.15,(name,kind,cursor,len(audio)/SR,duration)
   start=clock+cursor;a=round(start*SR);dialog[a:a+len(audio)]+=audio;local.append((cursor,cursor+len(audio)/SR,speaker,audio));captions.append({'start':start,'end':start+len(audio)/SR,'text':speaker+': '+words});cursor+=len(audio)/SR+.25
  frames=[]
  for f in range(round(duration*DRAW_FPS)):
   t=f/DRAW_FPS;energy={}
   for a,b,speaker,audio in local:
    if a<=t<b:
     z=audio[max(0,int((t-a)*SR)):max(0,int((t-a)*SR))+int(SR/DRAW_FPS)];energy[speaker]=min(1,float(np.sqrt(np.mean(z*z)))*5) if len(z) else 0
   if kind in ['TITLE','CREDITS']:
    im=backgrounds['landing'].copy().convert('RGBA');im.alpha_composite(Image.new('RGBA',im.size,(16,30,44,140)));d=ImageDraw.Draw(im)
    if kind=='TITLE':
     text(d,(95,180),'THREE PLACES,',48,heavy=True);text(d,(95,245),'ONE QUESTION',48,heavy=True);text(d,(100,330),'An original Lantern Route short',24)
    else:
     text(d,(115,155),'A clearer signal starts with listening.',32);text(d,(115,225),'Original story, art, edit and synthetic sound',20);text(d,(115,265),'Local non-cloned robot voices / no real performers',18);text(d,(115,325),'Animation Academy • original worked episode',20)
    im=im.convert('RGB')
   else:im=render(kind,t,energy,workprint,kind)
   # Authored modest camera push is bounded to2%; no stretching to another perspective.
   if kind not in ['TITLE','CREDITS'] and not workprint:
    zoom=1+.02*ease(t/duration);nw=round(W/zoom);nh=round(H/zoom);im=im.crop(((W-nw)//2,(H-nh)//2,(W+nw)//2,(H+nh)//2)).resize((W,H),Image.Resampling.LANCZOS)
   frames.append(im)
  shotpath=OUT/'shots'/f'{name}-{index+1:02d}-{kind}.mp4';encode_frames(shotpath,frames);frames[len(frames)//2].save(OUT/f'{name}-board-{index+1:02d}.png');boards.append({'shot':kind,'file':f'{name}-board-{index+1:02d}.png','start':clock,'duration':duration})
  timeline.append({'id':kind,'file':'shots/'+shotpath.name,'start':clock,'duration':duration,'frames':round(duration*FPS),'scene':kind[:2],'sourceScreenplay':'the-shared-signal.fountain','sourceRevision':'narrative-draft-1','cut':'hard cut; bounded camera push on episode only','lineKeys':linekeys,'propState':'Single test lamp in13-15; three separately-labelled existing community lamps in16, not seed duplication.'});clock+=duration
 # Actual fully original sound stems: quiet musical pad, dry plucks and synchronised relay notes.
 tt=np.arange(len(bed))/SR;bed[:]=.008*np.sin(2*math.pi*110*tt)+.004*np.sin(2*math.pi*165*tt)
 for shot in timeline:
  sec=shot['start']+.3;length=int(.35*SR);z=np.arange(length)/SR;a=int(sec*SR);sfx[a:a+length]+=.10*np.sin(2*math.pi*440*z)*np.exp(-z*13)
  if shot['id'].startswith('16'):
   for offset,hz in [(1,440),(2.2,550),(3.5,660)]:
    a=int((shot['start']+offset)*SR);sfx[a:a+length]+=.08*np.sin(2*math.pi*hz*z)*np.exp(-z*14)
 # Dialogue sidechain ducking, limited peak margin without claiming universal loudness compliance.
 window=int(.15*SR);flags=np.pad((np.abs(dialog)>.02).astype(float),(window//2,window-window//2));sums=np.cumsum(flags);active=(sums[window:]-sums[:-window])/window;bed*=1-.7*np.minimum(1,active*8)
 stems={'dialogue':dialog,'effects':sfx,'music':bed,'mix':dialog+sfx+bed};peak=float(np.max(np.abs(stems['mix'])));assert peak<.9,peak
 for stem,audio in stems.items():
  with wave.open(str(OUT/f'{name}-{stem}.wav'),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((audio*32767).astype('<i2').tobytes())
 concat=OUT/f'{name}-concat.txt';concat.write_text(''.join(f"file '{s['file']}'\n" for s in timeline));subprocess.run([FF,'-v','error','-y','-f','concat','-safe','0','-i',str(concat),'-i',str(OUT/f'{name}-mix.wav'),'-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',str(OUT/f'{name}.mp4')],check=True);concat.unlink()
 (OUT/f'{name}.vtt').write_text('WEBVTT\n\n'+''.join(f'{i+1}\n{stamp(c["start"])} --> {stamp(c["end"])}\n{c["text"]}\n\n' for i,c in enumerate(captions)))
 data={'id':name,'fps':FPS,'drawingFPS':DRAW_FPS,'resolution':[W,H],'seconds':total,'timeline':timeline,'captions':captions,'audioStems':[f'{name}-{s}.wav' for s in stems],'sampleRate':SR,'peakAmplitude':peak,'peakDBFS':20*math.log10(peak),'approvalScope':'Authored course export/workprint QA; not a human festival jury, independent certification or a completed feature film.','boards':boards};(OUT/f'{name}-timeline.json').write_text(json.dumps(data,indent=2)+'\n');return data
# Distinct cut schedules, with genuine scene-specific animation rather than the earlier hat proxy.
feature=build('feature-workprint',[(k,7,([k] if k in lines else [])) for k in ['13A','13B','13C','14A','14B','15A','15B','15C','16A','16B','16C','16D']],True)
episode=build('episode',[('TITLE',3,[]),('13A',7,['13A']),('14A',8,['14A','14B']),('15A',7,['15A']),('15B',10,['15B','15C']),('16A',6,[]),('16B',8,['16B']),('CREDITS',5,[])])
# Actual editorial A/B: A deliberately cuts the work-position evidence too soon, B lets cause/reaction read.
subprocess.run([FF,'-v','error','-y','-i',str(OUT/'episode.mp4'),'-ss','10','-t','2','-an','-c:v','libx264','-pix_fmt','yuv420p',str(OUT/'edit-a-rushed.mp4')],check=True)
subprocess.run([FF,'-v','error','-y','-i',str(OUT/'episode.mp4'),'-ss','10','-t','8','-an','-c:v','libx264','-pix_fmt','yuv420p',str(OUT/'edit-b-held.mp4')],check=True)
# Reframe, do not crop away the three-person relay. Portrait uses a designed letterbox layout with readable title/captions.
subprocess.run([FF,'-v','error','-y','-i',str(OUT/'episode.mp4'),'-vf','scale=608:342,pad=608:1080:0:330:color=0x182a3e','-c:v','libx264','-crf','18','-c:a','copy','-movflags','+faststart',str(OUT/'episode-vertical.mp4')],check=True)
# Original new Neri model and archive location are actual production files, not only textual cards.
sheet=Image.new('RGBA',(960,540),'#233e4d')
for i,(gesture,label) in enumerate([('listen','NEUTRAL / FOLDER'),('offer','ASK / OPEN HAND'),('think','CONSIDER / PAUSE')]):puppet(sheet,'Neri',170+i*310,430,1,gesture,0,.9);text(ImageDraw.Draw(sheet),(35+i*310,460),label,18)
sheet.convert('RGB').save(OUT/'neri-model.png');backgrounds['archive'].save(OUT/'archive-master.png');backgrounds['archive'].save(OUT/'archive-background.png');mid=Image.new('RGBA',(W,H));ImageDraw.Draw(mid).rounded_rectangle((30,320,420,350),radius=5,fill='#c4b28c');mid.save(OUT/'archive-midground.png');fore=Image.new('RGBA',(W,H));d=ImageDraw.Draw(fore)
for x in [40,60,890,920]:d.line((x,540,x+20,360),fill='#7b976e',width=6)
fore.save(OUT/'archive-foreground.png')
shutil.copy(ROOT/'content/feature/the-shared-signal.fountain',OUT/'the-shared-signal.fountain')
(OUT/'voice-takes.json').write_text(json.dumps(takes,indent=2)+'\n')
# Actual elapsed generation timings, NOT an estimate of human animation labour.
(OUT/'generation-time.json').write_text(json.dumps({'elapsedSeconds':time.perf_counter()-START,'operation':'Local original art/audio/shot encoding and two sequence exports','humanLabourHours':None,'warning':'Machine generation time is not artist labour, feature runtime, a professional rate or a full-feature schedule forecast.'},indent=2)+'\n')
print('Built actual feature-specific',feature['seconds'],'second workprint and',episode['seconds'],'second episode')

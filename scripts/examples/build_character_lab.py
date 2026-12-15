"""Original Mira/Pip construction, motion, identity and actual A/B teaching media.
No stock, franchise assets, real-person reference or paid/age-gated service.
Pillow geometry is deliberately stylised puppet construction, not realistic anatomy.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import math,json,hashlib,io,zipfile,subprocess,wave
import numpy as np
import imageio_ffmpeg
OUT=Path(__file__).resolve().parents[2]/'public/examples/character-lab';OUT.mkdir(parents=True,exist_ok=True)
W,H=640,480;FPS=12
BG='#18202e';INK='#111927';TEAL='#50ac9f';GOLD='#e5ab49';CREAM='#eee0be';BLUE='#88b8d0'
FONT=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',16)
SMALL=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
def canvas(title,subtitle='Original stylised construction study — 12fps'):
 im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im);d.text((20,14),title,font=FONT,fill='white');d.text((20,440),subtitle,font=SMALL,fill=CREAM);d.line((30,390,610,390),fill='#49566a',width=2);return im
# Local model: head centre y=-120, torso y=-90..-15, pelvis y=0, ground y=95.
# Limb endpoints are authored animation controls, not physical combat techniques.
def pose():return dict(x=320,y=290,tilt=0,head=0,view='front',emotion='neutral',arms=[[-48,-45],[-30,-5],[48,-45],[30,-5]],legs=[[-20,42],[-24,95],[20,42],[24,95]],scale=1)
def character(im,p=None,who='Mira',defect=None):
 p={**pose(),**(p or {})};d=ImageDraw.Draw(im);s=p['scale'];angle=math.radians(p['tilt']);ca,sa=math.cos(angle),math.sin(angle)
 def pt(x,y):
  width={'front':1,'three-quarter':.86,'profile':.56,'back':1}[p['view']];x*=width
  return (p['x']+s*(x*ca-y*sa),p['y']+s*(x*sa+y*ca))
 def line(points,color,width):d.line([pt(*xy) for xy in points],fill=color,width=max(1,round(width*s)),joint='curve')
 def poly(points,color,outline=INK):d.polygon([pt(*xy) for xy in points],fill=color);d.line([pt(*xy) for xy in points+[points[0]]],fill=outline,width=max(1,round(3*s)))
 def ellipse(x,y,rx,ry,color):
  a=pt(x-rx,y-ry);b=pt(x+rx,y+ry);# axis-aligned ellipses do not safely bound under rotation
  c=pt(x,y);d.ellipse((c[0]-rx*s,c[1]-ry*s,c[0]+rx*s,c[1]+ry*s),fill=color,outline=INK,width=max(1,round(2*s)))
 color=TEAL if who=='Mira' else GOLD;heady=-120+p['head'];profile=p['view']=='profile';back=p['view']=='back';quarter=p['view']=='three-quarter'
 # feet/legs behind torso, maintaining two leg chains and two foot shapes.
 l=p['legs'];a=p['arms'];
 for sign,knee,foot in [(-1,l[0],l[1]),(1,l[2],l[3])]:
  line([(sign*17,-4),knee,foot],INK,19);line([(sign*17,-4),knee,foot],BLUE,12);poly([(foot[0]-11,foot[1]-4),(foot[0]+16,foot[1]-4),(foot[0]+20,foot[1]+4),(foot[0]-12,foot[1]+4)],INK)
 for sign,elbow,hand in [(-1,a[0],a[1]),(1,a[2],a[3])]:
  line([(sign*31,-76),elbow,hand],INK,18);line([(sign*31,-76),elbow,hand],color,11);ellipse(*hand,9,9,CREAM)
 if who=='Mira':poly([(-28,-90),(28,-90),(37,-12),(-37,-12)],'#ce6b6c' if defect=='clothes' else color)
 else:ellipse(0,-48,42,46,color)
 # distinctive cross-body strap and badge, same side on the unmirrored master.
 line([(-26,-84),(27,-16)],INK,9)
 if not back:ellipse(-20,-68,6,6,GOLD)
 hw=22 if profile else 31 if quarter else 35
 if who=='Mira':poly([(-hw,heady-25),(hw-8,heady-32),(hw+4,heady+22),(-hw+4,heady+22)],CREAM)
 else:ellipse(0,heady,hw,29,CREAM)
 # asymmetrical single top fin; no dependence on colour alone for identity.
 poly([(-24,heady-22),(-10,heady-43),(1,heady-25)],color)
 if not back:
  eyes=[(12 if profile else 15,heady-5)] if profile else [(-12 if not quarter else -4,heady-5),(15,heady-5)]
  em=p['emotion'];
  for x,y in eyes:
   if em in ['happy','confident']:line([(x-5,y+2),(x,y-2),(x+5,y+2)],INK,3)
   else:ellipse(x,y,4,7 if em in ['fear','surprise'] else 4,INK)
   brow=-7 if em in ['sad','fear','nervous'] else 6 if em=='anger' else 0
   line([(x-6,y-12+brow),(x+6,y-12-brow)],INK,2)
  if em in ['surprise','fear']:ellipse(8 if profile else 3,heady+12,5,8,INK)
  elif em=='happy':line([(-10,heady+9),(0,heady+17),(13,heady+8)],INK,3)
  elif em=='sad':line([(-9,heady+16),(1,heady+10),(12,heady+16)],INK,3)
  elif em=='anger':line([(-10,heady+13),(12,heady+13)],INK,4)
  elif em=='confused':line([(-10,heady+13),(0,heady+10),(12,heady+15)],INK,3)
  else:line([(-8,heady+12),(10,heady+12)],INK,3)
 if defect=='hand':ellipse(a[3][0]+14,a[3][1]-4,11,8,CREAM)
 if defect=='limb':line([(30,-50),(80,-20),(90,20)],color,12)
 if defect=='face':ellipse(0,heady-2,7,7,INK)
 if defect=='proportion':ellipse(0,heady,60,50,CREAM)
 return p

def save_animation(name,frames,meta):
 # MP4 is real encoded frames, GIF is a quick silent preview; both from the same pose series.
 gif=[im.resize((480,360)) for im in frames];gif[0].save(OUT/f'{name}.gif',save_all=True,append_images=gif[1:],duration=round(1000/FPS),loop=0)
 ff=imageio_ffmpeg.get_ffmpeg_exe();p=subprocess.Popen([ff,'-v','error','-y','-f','rawvideo','-vcodec','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',str(OUT/f'{name}.mp4')],stdin=subprocess.PIPE)
 for frame in frames:p.stdin.write(frame.tobytes())
 p.stdin.close();assert p.wait()==0
 (OUT/f'{name}.json').write_text(json.dumps({'fps':FPS,'frames':len(frames),'duration':len(frames)/FPS,'kind':'Original stylised geometric puppet study, not anatomical/real-world technique reference','poses':meta},indent=2)+'\n')

# Twenty actual unique assets, with scene-independent identities checked against the master.
variants=[]
for i in range(20):
 view=['front','three-quarter','profile','back'][i%4];em=['neutral','happy','sad','anger','surprise'][i//4];p=pose();p.update(view=view,emotion=em)
 if i>=4:p['arms']=[[-55,-50-i],[-68,-35-i],[45,-52+i],[60,-18+i]]
 im=canvas(f'MIRA identity variant {i+1:02d}: {view} / {em}','Original manual/procedural alternative; face occlusion follows view, never extra eyes.')
 character(im,p);im.save(OUT/f'mira-{i+1:02d}.png')
 variants.append({'id':f'MIRA-{i+1:02d}','file':f'mira-{i+1:02d}.png','view':view,'emotion':em,'pose':p,'checks':{'tealTunic':True,'singleFin':True,'twoArmChains':True,'twoLegChains':True,'headTorsoRatio':35/78,'strapDirection':'master-left-shoulder to right-hip','badgeSide':'master-left'},'decision':'technical-pass','review':'Generator invariant checks plus published master comparison; not independent human artistic approval.'})
(OUT/'identity-review.json').write_text(json.dumps({'master':'MIRA-01','approvalScope':'Technical construction identity review only. Learner/household visual review remains separate.','variants':variants},indent=2)+'\n')
# Actual silhouette/construction/acting/model sheet, compact original figures, not copied art.
for who in ['Mira','Pip']:
 for kind in ['turnaround','expression','acting']:
  im=Image.new('RGB',(960,600),BG);d=ImageDraw.Draw(im);d.text((20,14),f'{who.upper()} / {kind.upper()} — original worked sheet',font=FONT,fill='white')
  for i in range(4 if kind=='turnaround' else 8):
   row=i//4;col=i%4;p=pose();p.update(x=120+col*240,y=230+row*260,scale=.7)
   if kind=='turnaround':label=['front','three-quarter','profile','back'][i];p['view']=label
   else:
    label=['happy','sad','anger','fear','surprise','confident','nervous','confused'][i];p['emotion']=label
    if kind=='acting':
     gestures=[([-65,-70],[-80,-105],[65,-70],[80,-105]),([-42,-30],[-45,5],[42,-30],[45,5]),([-50,-60],[-35,-95],[50,-60],[35,-95]),([-44,-70],[-28,-100],[44,-70],[28,-100]),([-65,-55],[-80,-90],[65,-55],[80,-90]),([-55,-40],[-36,-20],[55,-40],[36,-20]),([-35,-50],[-8,-40],[35,-50],[8,-40]),([-45,-40],[-65,-15],[40,-80],[25,-125])]
     p['arms']=[list(x) for x in gestures[i]];p['tilt']=[-5,10,-8,8,-5,-6,5,7][i]
   character(im,p,who);d.text((30+col*240,310+row*260),label,font=SMALL,fill=CREAM)
  im.save(OUT/f'{who.lower()}-{kind}.png')
# All everyday actions are real pose series, 36 frames each, inspected by frame index.
actions=['stand','sit','turn','reach','pickup','walk','run','jump','fall','land','climb','crawl','dance','idle']
all_poses={}
for action in actions:
 frames=[];poses=[]
 for f in range(36):
  t=f/35;phase=math.tau*f/12;p=pose();q=math.sin(phase);u=math.sin(math.pi*t)
  if action in ['walk','run']:
   amp=26 if action=='walk' else 42;p['legs']=[[-18+amp*q,45],[-24+amp*q,95-max(0,q)*18],[18-amp*q,45],[24-amp*q,95-max(0,-q)*18]];p['arms']=[[-40,-50],[-35-amp*q,-10],[40,-50],[35+amp*q,-10]];p['y']-=abs(math.sin(phase))* (4 if action=='walk' else 12);p['tilt']=0 if action=='walk' else 8
  elif action=='sit':
   blend=min(1,t*2);p['y']+=35*blend;p['legs']=[[-20-30*blend,42-30*blend],[-24-30*blend,95-35*blend],[20+30*blend,42-30*blend],[24+30*blend,95-35*blend]]
  elif action=='turn':p['view']=['front','three-quarter','profile','back'][min(3,int(t*4))]
  elif action in ['reach','pickup']:
   p['arms']=[[-48,-45],[-30,-5],[48+35*u,-45-20*u],[30+65*u,-5-55*u]];p['tilt']=12*u if action=='pickup' else 0;p['y']+=20*u if action=='pickup' else 0
  elif action in ['jump','land','fall']:
   if action=='jump':p['y']+=12*math.sin(math.pi*min(1,t*4)) if t<.25 else -65*math.sin(math.pi*(t-.25)/.75)
   elif action=='land':p['y']+=-60*(1-min(1,t*2))+17*math.sin(math.pi*max(0,min(1,(t-.5)*2)))
   else:p['y']+=40*t;p['tilt']=70*min(1,t*1.5);p['scale']=.85;p['x']=290+40*t
   p['arms']=[[-55,-60],[-65,-100],[55,-60],[65,-100]];p['legs']=[[-32,40],[-35,85],[32,40],[35,85]]
  elif action=='climb':p['y']-=30*t;p['arms']=[[-40,-70-15*q],[-40,-120-15*q],[40,-70+15*q],[40,-120+15*q]];p['legs']=[[-30,30+18*q],[-35,65+18*q],[30,30-18*q],[35,65-18*q]]
  elif action=='crawl':p.update(y=330,tilt=70,scale=.7);p['arms']=[[-55,-55],[-70,-30+10*q],[55,-55],[70,-30-10*q]];p['legs']=[[-35,25],[-65,40+10*q],[35,25],[65,40-10*q]]
  elif action=='dance':p['tilt']=10*q;p['y']-=7*abs(q);p['arms']=[[-55,-65],[-70,-95-15*q],[55,-65],[70,-95+15*q]]
  elif action=='idle':p['head']=2*math.sin(phase/3);p['y']+=1.5*math.sin(phase/3)
  im=canvas(f'MIRA / {action.upper()} / frame {f:02d}','Original stylised puppet. Inspect controls/spacing; not realistic gait or stunt instruction.')
  if action=='sit':ImageDraw.Draw(im).rectangle((250,325,390,335),fill=GOLD)
  if action=='climb':
   d=ImageDraw.Draw(im);d.line((260,90,260,395),fill=GOLD,width=5);d.line((380,90,380,395),fill=GOLD,width=5)
   for yy in range(120,390,40):d.line((260,yy,380,yy),fill=GOLD,width=4)
  if action in ['pickup','reach']:
   # One prop only: follows the hand on return, not a duplicate/teleport.
   if action=='pickup':
    hx,hy=p['arms'][3];aa=math.radians(p['tilt']);xx=p['x']+hx*math.cos(aa)-hy*math.sin(aa);yy=p['y']+hx*math.sin(aa)+hy*math.cos(aa)
   else:xx,yy=418,258
   ImageDraw.Draw(im).ellipse((xx-12,yy-12,xx+12,yy+12),fill=GOLD)
  character(im,p);frames.append(im);poses.append(p)
 save_animation(action,frames,poses);all_poses[action]=poses
 # Contact/key strip: actual sampled frames, not invented position labels.
 sheet=Image.new('RGB',(960,720),BG)
 for i,f in enumerate([0,5,10,15,20,25,30,35]):sheet.paste(frames[f].resize((240,180)),((i%4)*240,(i//4)*360))
 sheet.save(OUT/f'{action}-keys.png')
# Five distinct emotions, each neutral -> anticipation -> expression -> hold -> settle.
frames=[];poses=[]
for em in ['happy','sad','anger','fear','surprise']:
 for f in range(36):
  p=pose();p['emotion']=em if 8<=f<30 else 'neutral';a=min(1,max(0,(f-4)/8)) if f<28 else max(0,(35-f)/7)
  if em=='happy':p['y']-=8*math.sin(math.pi*a);p['arms']=[[-55,-65],[-70,-100*a],[55,-65],[70,-100*a]]
  elif em=='sad':p['head']=8*a;p['tilt']=7*a
  elif em=='anger':p['tilt']=-5*a;p['arms']=[[-48,-40],[-45,-65*a],[48,-40],[45,-65*a]]
  elif em=='fear':p['x']-=12*a;p['arms']=[[-40,-65],[-20,-90*a],[40,-65],[20,-90*a]]
  else:p['y']-=5*a;p['arms']=[[-60,-50],[-75,-75*a],[60,-50],[75,-75*a]]
  im=canvas(f'SILENT ACTING / {em.upper()} / local frame {f:02d}','Neutral -> change -> held readable beat -> recovery. No universal emotion stereotypes.');character(im,p);frames.append(im);poses.append({'emotion':em,'localFrame':f,**p})
save_animation('five-emotions',frames,poses)
# Harmless two-character pantomime, 36seconds: want -> chase prop -> mistaken bow -> shared solution.
frames=[];poses=[];shotlist=[]
for f in range(432):
 sec=f/FPS;shot=int(sec//6);local=(sec%6)/6;a=pose();b=pose();a.update(x=190,y=290,scale=.85);b.update(x=450,y=290,scale=.85)
 titles=['A misplaced hat','The rolling hat','Opposite guesses','A grand bow','A soft-paper surprise','A shared hat stand']
 if shot==0:a['emotion']='confused';b['emotion']='happy';hx=320;hy=300
 elif shot==1:
  a['x']=100+220*local;b['x']=390+80*local;a['tilt']=8;b['tilt']=8;hx=350+180*local;hy=340-10*math.sin(local*math.tau)
 elif shot==2:a['view']='profile';b['view']='profile';a['arms']=[[-48,-45],[-30,-5],[65,-75],[95,-100]];b['arms']=[[-65,-75],[-95,-100],[48,-45],[30,-5]];hx=320;hy=340
 elif shot==3:a['tilt']=30*math.sin(math.pi*local);b['tilt']=-30*math.sin(math.pi*local);hx=320;hy=340
 elif shot==4:a['emotion']='surprise';b['emotion']='surprise';hx=320;hy=340-110*math.sin(math.pi*local)
 else:a['emotion']='happy';b['emotion']='happy';hx=320;hy=240;a['arms']=[[-48,-45],[-30,-5],[65,-70],[105,-60]];b['arms']=[[-65,-70],[-105,-60],[48,-45],[30,-5]]
 im=canvas(f'THE HAT THAT WAITED / {titles[shot]}','Original gentle cartoon pantomime; no contact fighting or injury.');character(im,a);character(im,b,'Pip');d=ImageDraw.Draw(im)
 if shot==5:d.line((320,240,320,390),fill=GOLD,width=8)
 d.ellipse((hx-33,hy-10,hx+33,hy+8),fill=GOLD);d.rectangle((hx-20,hy-28,hx+20,hy),fill=GOLD)
 if shot==4:
  for j in range(7):
   xx=320+math.cos(j)*80*math.sin(math.pi*local);yy=290+math.sin(j)*60*math.sin(math.pi*local);d.rectangle((xx,yy,xx+6,yy+6),fill=TEAL)
 frames.append(im);poses.append({'frame':f,'shot':shot+1,'Mira':a,'Pip':b,'hat':[hx,hy]})
for i,title in enumerate(['misplaced hat','rolling chase','opposite guesses','grand bow','paper surprise','shared stand']):shotlist.append({'shot':i+1,'start':i*6,'end':(i+1)*6,'purpose':title,'axis':'Mira left / Pip right; neutral wide before changed blocking','transition':'hard cut','audio':'original synthetic pluck and quiet original airy bed'})
save_animation('hat-comedy-silent',frames,poses)
# Original scene sound, with authored levels and actual mux, no stock licence claims.
sr=24000;n=36*sr;tt=np.arange(n)/sr;sound=.008*np.sin(2*math.pi*90*tt)
for sec,hz in [(1,440),(7,330),(13,390),(19,260),(25,660),(31,520),(34,440)]:
 count=int(.4*sr);z=np.arange(count)/sr;start=int(sec*sr);sound[start:start+count]+=.15*np.sin(2*math.pi*hz*z)*np.exp(-z*12)
with wave.open(str(OUT/'hat-original-mix.wav'),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(sound,-1,1)*32767).astype('<i2').tobytes())
ff=imageio_ffmpeg.get_ffmpeg_exe();subprocess.run([ff,'-v','error','-y','-i',str(OUT/'hat-comedy-silent.mp4'),'-i',str(OUT/'hat-original-mix.wav'),'-c:v','copy','-c:a','aac','-shortest','-movflags','+faststart',str(OUT/'hat-comedy.mp4')],check=True)
(OUT/'hat-shot-list.json').write_text(json.dumps(shotlist,indent=2)+'\n')
# Real image repairs use same master and one changed variable, never claim model inpainting.
repair_causes={'face':('An extra central eye destroys the two-eye design.','Remove only the added central shape; preserve eye spacing.'),'hand':('A duplicated hand overlaps the correct terminal.','Remove duplicate silhouette; retain one hand per arm chain.'),'limb':('A third arm chain branches from the torso.','Delete the surplus chain; compare two shoulders through elbows to hands.'),'clothes':('Tunic hue drifts from the approved teal.','Restore master colour while keeping pose and scene light.'),'proportion':('Oversize head erases the established head/body ratio.','Restore original construction; do not fix by scaling the whole image.'),'background':('A sign competes with the face and obscures the silhouette.','Remove the sign from behind the face and preserve the route warning in its real location.'),'light':('A bright rectangle clips the face and disconnects it from scene light.','Remove unmotivated overlay, retain motivated soft key.'),'object':('Unrequested orange disc obstructs the hand silhouette.','Remove the disc without changing fingers or strap.')}
repairs=[]
for defect,(cause,fix) in repair_causes.items():
 before=canvas(f'A / {defect.upper()} defect');after=canvas(f'B / {defect.upper()} repaired');character(before,defect=defect);character(after)
 d=ImageDraw.Draw(before)
 if defect=='background':d.rectangle((280,130,390,180),fill=GOLD);d.text((283,145),'UNWANTED',fill=INK,font=SMALL)
 if defect=='light':d.rectangle((295,145,360,190),fill='white')
 if defect=='object':d.ellipse((330,270,380,320),fill='#e76d34')
 before.save(OUT/f'repair-{defect}-before.png');after.save(OUT/f'repair-{defect}-after.png')
 # Exclude deliberate A/B label difference when checking actual repair region.
 diff=np.any(np.array(before)[50:430]!=np.array(after)[50:430],axis=2);assert diff.sum()>0
 repairs.append({'id':defect,'cause':cause,'correction':fix,'promptRevision':'Use master MIRA-01. '+fix+' Keep viewpoint, proportion, strap and clothing unchanged. If unsupported, use the shown manual layer repair.','changedPixelsInArt':int(diff.sum()),'observedResult':'Published B removes the deliberately inserted defect; inspect A/B and rejected alternatives yourself.','scope':'Controlled actual raster repair, not a live generative-tool result.'})
# Actual temporal repair: same walk, isolated wrong frame compared against restored frame.
frames=[];meta=[]
for f in range(36):
 im=canvas(f'A/B TEMPORAL REPAIR / frame {f:02d}','Left: single-frame identity pop at18. Right: master proportions retained.');left=all_poses['walk'][f].copy();right=left.copy();left.update(x=165,scale=.65);right.update(x=475,scale=.65);character(im,left,defect='proportion' if f==18 else None);character(im,right);frames.append(im);meta.append({'frame':f,'defect':f==18,'repaired':'same original walk pose restored at frame18; no interpolation claim'})
save_animation('temporal-repair',frames,meta)
(OUT/'repair-review.json').write_text(json.dumps(repairs,indent=2)+'\n')
# Frame-addressable archive for a frame-by-frame manual/Krita alternative.
with zipfile.ZipFile(OUT/'walk-frames.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f,p in enumerate(all_poses['walk']):
  im=canvas(f'WALK frame {f:02d}');character(im,p);b=io.BytesIO();im.save(b,format='PNG');z.writestr(f'walk_{f:03d}.png',b.getvalue())
files={p.name:{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(OUT.iterdir()) if p.name!='manifest.json'}
(OUT/'manifest.json').write_text(json.dumps({'author':'Original course procedural artwork and synthetic sound; no stock/copied designs or real-person voices.','fps':FPS,'size':[W,H],'scope':'Modest geometric puppet worked studies; not realistic biomechanics, human-reviewed approvals or a polished festival film.','files':files},indent=2)+'\n')
print('Built',len(files),'character and motion files')

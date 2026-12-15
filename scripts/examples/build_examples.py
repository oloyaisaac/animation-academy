"""Original procedural teaching artwork/audio; no downloaded artwork or voices.
Requires pillow, numpy, imageio-ffmpeg. Output files are intentionally small.
"""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np
import math, wave, zipfile, io, json, subprocess, hashlib
from xml.sax.saxutils import escape
import imageio_ffmpeg
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'public/examples'; OUT.mkdir(parents=True,exist_ok=True)
W,H,FPS,DURATION=640,360,12,36
BG=(24,32,46); INK=(238,222,193); GOLD=(229,171,73); TEAL=(80,172,159)
def puppet(d,x,y,emotion='neutral',phase=0,scale=1):
    s=scale
    def line(points,fill=INK,width=4):d.line([(x+a*s,y+b*s) for a,b in points],fill=fill,width=max(1,int(width*s)))
    def ellipse(box,fill=None,outline=INK,width=3):d.ellipse(tuple([x+box[0]*s,y+box[1]*s,x+box[2]*s,y+box[3]*s]),fill=fill,outline=outline,width=max(1,int(width*s)))
    # Original oval-headed geometric courier; unchanged construction across examples.
    ellipse((-25,-100,25,-50),BG)
    d.polygon([(x-22*s,y-48*s),(x+22*s,y-48*s),(x+28*s,y+5*s),(x-28*s,y+5*s)],fill=TEAL)
    swing=math.sin(phase)*15
    line([(-12,5),(-12+swing,43),(-23+swing,43)])
    line([(12,5),(12-swing,43),(23-swing,43)])
    line([(-21,-40),(-35,-4)])
    line([(21,-40),(37,-17-math.sin(phase)*10)])
    d.rectangle((x-35*s,y-19*s,x-19*s,y+2*s),fill=GOLD)
    ellipse((-12,-82,-8,-78),INK);ellipse((8,-82,12,-78),INK)
    if emotion=='happy':d.arc((x-11*s,y-79*s,x+11*s,y-61*s),0,180,fill=INK,width=2)
    elif emotion=='sad':d.arc((x-11*s,y-68*s,x+11*s,y-54*s),180,360,fill=INK,width=2)
    elif emotion=='surprised':ellipse((-5,-71,5,-59),BG)
    elif emotion=='worried':
        line([(-15,-88),(-6,-92)],width=2);line([(6,-92),(15,-88)],width=2);line([(-7,-64),(7,-65)],width=2)
    else:line([(-9,-65),(9,-65)],width=2)
def base():
    im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
    d.rectangle((24,55,180,230),outline=(75,91,112),width=3)
    d.line((0,288,W,288),fill=(99,112,127),width=3)
    d.rectangle((440,194,612,207),fill=(123,99,73));d.line((455,207,455,288),fill=INK,width=5);d.line((595,207,595,288),fill=INK,width=5)
    return im
def lamp(d,x,y,glow=False):
    d.rectangle((x-9,y-20,x+9,y),fill=GOLD if glow else (103,103,99),outline=INK)
    d.arc((x-8,y-28,x+8,y-10),180,360,fill=INK,width=2)
def frame(n,vertical=False):
    t=n/FPS;shot=int(t//6);local=t%6;im=base();d=ImageDraw.Draw(im)
    titles=['1. A lamp waits on the bench','2. Courier notices the missing glow','3. A small seed rolls into view','4. Courier places the seed inside','5. The lamp glows again','6. Light shared at the doorway']
    x=260 if shot<3 else 365
    emotion=['neutral','worried','surprised','worried','happy','happy'][shot]
    puppet(d,x,238,emotion,local*2 if shot in [0,5] else 0)
    lamp(d,520,193,shot>=4)
    if shot==2:d.ellipse((430-local*15,270,440-local*15,280),fill=GOLD)
    if shot==3:d.line((402,213,515,174+int((1-min(local/4,1))*30)),fill=GOLD,width=3)
    if shot>=4:
        for a in range(8):
            ang=a*math.pi/4;d.line((520+17*math.cos(ang),181+17*math.sin(ang),520+27*math.cos(ang),181+27*math.sin(ang)),fill=GOLD,width=2)
    d.text((20,15),'FIRST LIGHT | Original procedural worked animatic',fill=INK)
    d.text((20,321),titles[shot],fill=INK)
    d.text((20,340),f'{t:05.2f}s | {FPS} FPS | shot {shot+1} | timing study, not finished character animation',fill=INK)
    if vertical:
        # Re-layout, not a blind crop: preserve the complete action picture and add readable labels.
        v=Image.new('RGB',(360,640),BG);v.paste(im.resize((360,203)),(0,155));vd=ImageDraw.Draw(v)
        vd.text((16,45),'FIRST LIGHT / VERTICAL REVIEW',fill=INK)
        vd.text((16,395),titles[shot],fill=INK)
        vd.text((16,430),'Re-layout keeps courier, bench and lamp.',fill=INK)
        vd.text((16,450),'Compare small-screen reading and pause timing.',fill=INK)
        return v
    return im
# Complete animatic, not represented as a polished final short or a feature.
for vertical,name in [(False,'first-light-horizontal'),(True,'first-light-vertical')]:
    write=imageio_ffmpeg.write_frames(str(OUT/(name+'.mp4')),(360,640) if vertical else (W,H),fps=FPS,codec='libx264',pix_fmt_in='rgb24',pix_fmt_out='yuv420p',output_params=['-movflags','+faststart'],macro_block_size=1)
    write.send(None)
    for n in range(FPS*DURATION):write.send(np.asarray(frame(n,vertical)).tobytes())
    write.close()
# Twelve-frame whole-puppet schematic walk, and five actual expression animation strips.
walk=[]
for i in range(12):
    im=Image.new('RGB',(320,240),BG);d=ImageDraw.Draw(im);d.line((0,215,320,215),fill=INK)
    puppet(d,160,170,phase=i*math.tau/12);d.text((10,10),f'Walk construction study {i+1}/12',fill=INK);walk.append(im)
walk[0].save(OUT/'courier-walk.gif',save_all=True,append_images=walk[1:],duration=83,loop=0)
sheet=Image.new('RGB',(1000,260),BG);d=ImageDraw.Draw(sheet)
for i,e in enumerate(['neutral','happy','sad','worried','surprised']):puppet(d,100+i*200,170,e);d.text((45+i*200,225),e,fill=INK)
sheet.save(OUT/'acting-sheet.png')
faces=[]
for e in ['neutral','happy','sad','worried','surprised']:
    for i in range(8):
        im=Image.new('RGB',(320,240),BG);dd=ImageDraw.Draw(im);puppet(dd,160,170,e,phase=(i/7)*.3);dd.text((15,12),e+' / original key-hold study',fill=INK);faces.append(im)
faces[0].save(OUT/'acting-keys.gif',save_all=True,append_images=faces[1:],duration=125,loop=0)
board=Image.new('RGB',(960,400),BG)
for i in range(6):board.paste(frame(i*72).resize((320,180)),((i%3)*320,(i//3)*200))
board.save(OUT/'storyboard.png')
# Editable OpenRaster interchange source: genuine layers, not a mislabeled .kra.
bg=base().convert('RGBA');character=Image.new('RGBA',(W,H),(0,0,0,0));puppet(ImageDraw.Draw(character),260,238,'happy')
def png(im):b=io.BytesIO();im.save(b,format='PNG');return b.getvalue()
with zipfile.ZipFile(OUT/'courier-layered.ora','w') as z:
    z.writestr('mimetype','image/openraster',compress_type=zipfile.ZIP_STORED)
    z.writestr('stack.xml','<image version="0.0.3" w="640" h="360" name="First Light study"><stack><layer name="Courier original construction" src="data/courier.png" opacity="1.0" visibility="visible" composite-op="svg:src-over"/><layer name="Workshop background" src="data/background.png" opacity="1.0" visibility="visible" composite-op="svg:src-over"/></stack></image>')
    z.writestr('data/courier.png',png(character));z.writestr('data/background.png',png(bg));z.writestr('mergedimage.png',png(frame(300)));z.writestr('Thumbnails/thumbnail.png',png(frame(300).resize((256,144))))
# Procedural non-vocal foley examples; no claim of recorded speech or music licensing.
SR=24000;samples=np.zeros(SR*DURATION,dtype=np.float64)
rng=np.random.default_rng(37)
for time,freq in [(6,180),(12,400),(18,650),(24,880),(30,440)]:
    length=int(SR*.35);tt=np.arange(length)/SR;cue=.24*np.sin(math.tau*freq*tt)*np.exp(-tt*14)+.025*rng.normal(size=length)*np.exp(-tt*22);start=int(time*SR);samples[start:start+length]+=cue
# A masking comparison, with clean source retained; intentionally distorted B clearly labeled.
def wav(path,arr):
    with wave.open(str(path),'wb') as f:f.setparams((1,2,SR,0,'NONE','not compressed'));f.writeframes((np.clip(arr,-1,1)*32767).astype('<i2').tobytes())
wav(OUT/'scene-foley.wav',samples);wav(OUT/'foley-clean.wav',samples[SR*12:SR*14]);wav(OUT/'foley-clipped-bad.wav',np.clip(samples[SR*12:SR*14]*20,-.25,.25)*3.8)
ff=imageio_ffmpeg.get_ffmpeg_exe()
for name in ['first-light-horizontal','first-light-vertical']:
    src=OUT/(name+'.mp4');temp=OUT/(name+'-mix.mp4')
    subprocess.run([ff,'-y','-v','error','-i',str(src),'-i',str(OUT/'scene-foley.wav'),'-c:v','copy','-c:a','aac','-shortest','-movflags','+faststart',str(temp)],check=True);temp.replace(src)
(OUT/'first-light.vtt').write_text('WEBVTT\n\n00:00.000 --> 00:06.000\nA courier finds an unlit lamp.\n\n00:12.000 --> 00:18.000\nA glowing seed offers a new possibility.\n\n00:24.000 --> 00:36.000\nThe lamp shines. The courier shares its light.\n')
manifest={p.name:{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(OUT.iterdir()) if p.is_file() and p.suffix in ['.mp4','.wav','.gif','.png','.ora','.vtt']}
(OUT/'manifest.json').write_text(json.dumps({'fps':FPS,'seconds':DURATION,'origin':'Original procedural course artwork and non-vocal synthesized foley. Not generated speech or a finished professional film.','files':manifest},indent=2)+'\n')
print('Built',len(manifest),'original assets')

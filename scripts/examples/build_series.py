"""Original reusable three-location teaching plates and layer sources.
Pillow only. These are finite 2D procedural plates, not full 3D environments.
"""
from pathlib import Path
from PIL import Image,ImageDraw
import zipfile,io,json,hashlib
OUT=Path(__file__).resolve().parents[2]/'public/examples/series';OUT.mkdir(parents=True,exist_ok=True)
W,H=960,540
NAVY=(24,32,46,255);TEAL=(80,172,159,255);GOLD=(229,171,73,255)
def blank():return Image.new('RGBA',(W,H))
def png(im):
 b=io.BytesIO();im.save(b,format='PNG');return b.getvalue()
for name in ['workshop','dock','beacon']:
 bg=Image.new('RGBA',(W,H),(56,77,104,255));mid=blank();fg=blank();d=ImageDraw.Draw(bg);m=ImageDraw.Draw(mid);f=ImageDraw.Draw(fg)
 if name=='workshop':
  # Eye-level one-point wall/floor construction, VP at (480,235).
  d.rectangle((0,0,W,350),fill=NAVY);d.rectangle((270,75,690,310),fill=(65,92,117));d.rectangle((290,95,670,290),fill=(122,164,176));d.line((480,95,480,290),fill=TEAL,width=7)
  d.polygon([(0,350),(960,350),(960,540),(0,540)],fill=(81,70,67));
  for x in [-500,-100,250,710,1060,1460]:d.line((round(480+(x-480)*115/305),350,x,540),fill=(134,111,93),width=2)
  for y in [380,425,485]:d.line((0,y,W,y),fill=(134,111,93),width=2)
  m.rectangle((760,90,930,440),fill=(40,55,69),outline=TEAL,width=6);m.ellipse((895,260,905,270),fill=GOLD)
  m.polygon([(223,310),(477,310),(475,365),(35,365)],fill=TEAL);m.rectangle((60,365,85,475),fill=GOLD);m.rectangle((420,365,445,475),fill=GOLD)
  m.ellipse((232,270,268,315),fill=GOLD);m.line((250,240,250,270),fill=GOLD,width=4)
  m.rectangle((75,130,210,230),outline=GOLD,width=4)
  for x in [92,130,168]:m.rectangle((x,150,x+20,195),fill=(238,222,193))
  f.rectangle((0,480,W,540),fill=(17,24,35));f.rounded_rectangle((650,465,850,520),radius=15,fill=TEAL)
 elif name=='dock':
  d.rectangle((0,260,W,H),fill=(48,91,114));d.ellipse((690,80,790,180),fill=(235,192,119));d.polygon([(0,280),(150,205),(270,270),(430,190),(610,275),(960,220),(960,300),(0,300)],fill=(38,67,83))
  d.polygon([(760,250),(780,175),(810,175),(830,250)],fill=GOLD)
  for y in range(300,520,35):d.line((0,y,W,y-10),fill=(84,125,142),width=2)
  m.polygon([(40,540),(390,540),(540,345),(380,345)],fill=(136,99,66))
  for y in range(375,540,35):m.line((130,y,480,y),fill=(72,57,47),width=4)
  m.polygon([(445,380),(720,380),(670,435),(495,435)],fill=TEAL);m.line((585,380,600,290),fill=GOLD,width=7)
  m.line((180,315,350,315),fill=GOLD,width=8);m.line((180,255,180,380),fill=GOLD,width=8);m.line((350,255,350,380),fill=GOLD,width=8);m.rectangle((218,280,312,340),fill=NAVY);m.text((230,300),'CLOSED',fill='white')
  for x in [10,35,70,90,800,830,860,900,930]:
   y=390+(x%3)*20;f.line((x,H,x+15,y),fill=TEAL,width=5);f.ellipse((x+8,y-25,x+21,y+15),fill=GOLD)
 elif name=='beacon':
  d.rectangle((0,270,W,H),fill=(38,77,85));d.polygon([(0,400),(250,245),(450,320),(720,210),(960,320),(960,540),(0,540)],fill=(45,100,91))
  d.polygon([(500,540),(690,540),(650,320),(600,320)],fill=(169,140,100))
  m.polygon([(460,390),(790,390),(765,180),(485,180)],fill=(85,116,130));m.polygon([(430,180),(815,180),(625,60)],fill=TEAL)
  m.rounded_rectangle((570,265,680,390),radius=35,fill=NAVY,outline=GOLD,width=5);m.ellipse((605,202,645,242),fill=GOLD)
  m.polygon([(615,80),(635,80),(700,15),(550,15)],fill=(235,192,119,160))
  for x in [100,190,270]:
   f.rectangle((x,330,x+20,540),fill=(33,49,53));f.ellipse((x-60,215,x+75,385),fill=(28,65,68))
 layers=[('Background',bg),('Midground',mid),('Foreground',fg)]
 merged=Image.alpha_composite(Image.alpha_composite(bg,mid),fg)
 for title,im in layers:(OUT/f'{name}-{title.lower()}.png').write_bytes(png(im))
 (OUT/f'{name}-preview.png').write_bytes(png(merged))
 # OpenRaster is explicitly interchange, not mislabeled KRA.
 with zipfile.ZipFile(OUT/f'{name}-layers.ora','w',compression=zipfile.ZIP_DEFLATED) as z:
  z.writestr('mimetype','image/openraster',compress_type=zipfile.ZIP_STORED)
  stack=''.join(f'<layer name="{title}" src="data/{title}.png" opacity="1.0" visibility="visible" composite-op="svg:src-over"/>' for title,im in reversed(layers))
  z.writestr('stack.xml',f'<image version="0.0.3" w="{W}" h="{H}" name="{name}"><stack>{stack}</stack></image>')
  for title,im in layers:z.writestr(f'data/{title}.png',png(im))
  z.writestr('mergedimage.png',png(merged));thumb=merged.copy();thumb.thumbnail((256,256));z.writestr('Thumbnails/thumbnail.png',png(thumb))
(OUT/'route-map.svg').write_text('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Original Lantern Route map: workshop west, dock and boat channel south, beacon east; bridge closed"><rect width="960" height="540" fill="#18202e"/><path d="M480 0 Q340 200 500 540" stroke="#315b72" stroke-width="150" fill="none"/><path d="M160 220H720" stroke="#ac8c64" stroke-width="12"/><path d="M330 250Q400 480 730 300" stroke="#50ac9f" stroke-width="12" stroke-dasharray="20 12" fill="none"/><g fill="#e5ab49"><rect x="90" y="140" width="160" height="80"/><rect x="265" y="245" width="110" height="50"/><rect x="720" y="160" width="150" height="100"/></g><g font-family="sans-serif" font-size="24" fill="#eee"><text x="70" y="120">L01 WORKSHOP</text><text x="200" y="335">L02 DOCK</text><text x="700" y="135">L03 BEACON</text><text x="380" y="180">BRIDGE CLOSED</text><text x="410" y="470">BOAT ROUTE</text><text x="30" y="510">Diagram, not scale. Eastbound action: left to right.</text></g><path d="M400 200l65 40m0-40l-65 40" stroke="#e77d70" stroke-width="10"/></svg>''')
# Actual limited-move parallax demonstration from the three independent plates.
import math
layers=[Image.open(OUT/f'dock-{name}.png').convert('RGBA') for name in ['background','midground','foreground']]
frames=[]
for frame in range(24):
 phase=math.sin(math.tau*frame/24);composite=Image.new('RGBA',(864,H))
 for im,travel in zip(layers,[6,12,24]):
  x=48+round(phase*travel);composite=Image.alpha_composite(composite,im.crop((x,0,x+864,H)))
 frames.append(composite.convert('RGB').resize((480,300)))
frames[0].save(OUT/'dock-parallax.gif',save_all=True,append_images=frames[1:],duration=83,loop=0)
# Coherent projected cube construction: one, two and three vanishing directions.
import numpy as np
for name,eye in [('one-point',(0,0,6)),('two-point',(5,0,6)),('three-point',(5,4,6))]:
 eye=np.array(eye,dtype=float);forward=-eye/np.linalg.norm(eye);right=np.cross(forward,[0,1,0]);right/=np.linalg.norm(right);up=np.cross(right,forward)
 def project(point):
  v=np.array(point,dtype=float)-eye;depth=np.dot(v,forward);return (480+620*np.dot(v,right)/depth,270-620*np.dot(v,up)/depth)
 vertices=[(x,y,z) for x in [-1,1] for y in [-1,1] for z in [-1,1]]
 lines=[]
 for i,a in enumerate(vertices):
  for b in vertices[i+1:]:
   if sum(v!=w for v,w in zip(a,b))==1:
    x1,y1=project(a);x2,y2=project(b);lines.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="#e5ab49" stroke-width="4"/>')
 for axis,color in [((1,0,0),'#e77d70'),((0,1,0),'#50ac9f'),((0,0,1),'#7aaff0')]:
  denom=np.dot(axis,forward)
  if abs(denom)>.001:
   vx=480+620*np.dot(axis,right)/denom;vy=270-620*np.dot(axis,up)/denom
   for point in vertices:
    x,y=project(point);lines.insert(0,f'<line x1="{x:.2f}" y1="{y:.2f}" x2="{vx:.2f}" y2="{vy:.2f}" stroke="{color}" stroke-width="1" stroke-dasharray="5 8" opacity=".45"/>')
 svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><rect width="960" height="540" fill="#18202e"/>'+''.join(lines)+f'<text x="30" y="40" fill="white" font-family="sans-serif" font-size="26">{name}: original projected cube construction</text><text x="30" y="510" fill="white" font-family="sans-serif" font-size="19">Coloured guides converge toward vanishing directions, sometimes outside the frame.</text></svg>'
 (OUT/f'perspective-{name}.svg').write_text(svg)
files={p.name:{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(OUT.iterdir()) if p.name!='manifest.json'}
(OUT/'manifest.json').write_text(json.dumps({'origin':'Original procedural course environment plates; no copied franchise art.','width':W,'height':H,'layerOrder':['background','midground','foreground'],'cameraLimit':'Finite 2D plates; camera changes beyond the drawn perspective require redraw/3D, not arbitrary stretching.','files':files},indent=2)+'\n')
print('Built',len(files),'series files')

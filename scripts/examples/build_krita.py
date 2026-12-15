"""Write original native Krita tiled paint layers and animation keys.
Format reviewed against KDE/krita commit dd38ea7195ac956f0a9f36bddf374fc999625eae,
KisTileCompressor2 raw-tile storage and load_test_animation metadata.
No template artwork or third-party pixels are included. Native container/codec
round-trip is tested here; desktop Krita reopen remains a separate check.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageCms
import numpy as np,zipfile,io,uuid,xml.etree.ElementTree as ET,json
OUT=Path(__file__).resolve().parents[2]/'public/examples';W,H=640,360

def png(im):
 b=io.BytesIO();im.save(b,format='PNG');return b.getvalue()
def tile_bytes(im):
 tiles=[]
 for y in range(0,H,64):
  for x in range(0,W,64):
   tile=im.crop((x,y,x+64,y+64));a=np.array(tile,dtype=np.uint8);a=a[:,:,[2,1,0,3]] # Krita 8-bit RGBA uses BGRA storage
   data=b'\0'+a.tobytes();tiles.append(f'{x},{y},LZF,{len(data)}\n'.encode()+data)
 return f'VERSION 2\nTILEWIDTH 64\nTILEHEIGHT 64\nPIXELSIZE 4\nDATA {len(tiles)}\n'.encode()+b''.join(tiles)
def decode(raw):
 f=io.BytesIO(raw)
 assert f.readline()==b'VERSION 2\n';assert f.readline()==b'TILEWIDTH 64\n';assert f.readline()==b'TILEHEIGHT 64\n';assert f.readline()==b'PIXELSIZE 4\n'
 count=int(f.readline().split()[1]);im=Image.new('RGBA',(W,H))
 for _ in range(count):
  x,y,codec,size=f.readline().decode().strip().split(',');data=f.read(int(size));assert codec=='LZF' and data[0]==0
  a=np.frombuffer(data[1:],dtype=np.uint8).reshape(64,64,4)[:,:,[2,1,0,3]];im.paste(Image.fromarray(a),(int(x),int(y)))
 return im
bg=Image.new('RGBA',(W,H),(24,32,46,255));d=ImageDraw.Draw(bg);d.line((0,300,W,300),fill=(80,172,159),width=3)
frames=[]
for i in range(3):
 im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im);x=220+70*i;y=280-(35 if i==1 else 0)
 d.polygon([(x-25,y-110),(x+25,y-110),(x+32,y-20),(x-32,y-20)],fill=(80,172,159));d.ellipse((x-35,y-190,x+35,y-120),outline=(238,222,193),width=4)
 d.line((x-15,y-20,x-30,y+15),fill=(238,222,193),width=5);d.line((x+15,y-20,x+30,y+15),fill=(238,222,193),width=5)
 d.line((x-16,y-155,x-10,y-155),fill='white',width=3);d.line((x+10,y-155,x+16,y-155),fill='white',width=3)
 d.arc((x-15,y-153,x+15,y-132),0,180,fill='white',width=3);frames.append(im)
name='First Light native study'
xml=f'''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE DOC PUBLIC '-//KDE//DTD krita 2.0//EN' 'http://www.calligra.org/DTD/krita-2.0.dtd'>
<DOC xmlns="http://www.calligra.org/DTD/krita" syntaxVersion="2" editor="Krita"><IMAGE width="{W}" height="{H}" name="{name}" mime="application/x-kra" colorspacename="RGBA" profile="sRGB built-in" x-res="100" y-res="100" description="Original three-key courier timing study; not a finished walk cycle"><layers>
<layer nodetype="paintlayer" name="Courier — three original keys" filename="layer1" keyframes="layer1.keyframes.xml" uuid="{{{uuid.uuid4()}}}" opacity="255" visible="1" locked="0" selected="true" x="0" y="0" compositeop="normal" colorspacename="RGBA" channellockflags="1111" channelflags="" onionskin="0" intimeline="1"/>
<layer nodetype="paintlayer" name="Background — locked" filename="layer0" uuid="{{{uuid.uuid4()}}}" opacity="255" visible="1" locked="1" x="0" y="0" compositeop="normal" colorspacename="RGBA" channellockflags="1111" channelflags=""/>
</layers><ProjectionBackgroundColor ColorData="AAAAAA=="/><animation><framerate type="value" value="12"/><range from="0" to="17" type="timerange"/><currentTime type="value" value="0"/></animation></IMAGE></DOC>'''
keys='''<?xml version="1.0" encoding="UTF-8"?><keyframes xmlns="http://www.calligra.org/DTD/krita-keyframes"><channel name="content">'''+''.join(f'<keyframe frame="{file}" time="{i*6}"><offset x="0" y="0" type="point"/></keyframe>' for i,file in enumerate(['layer1','layer1.f2','layer1.f3']))+'</channel></keyframes>'
merged=Image.alpha_composite(bg,frames[0]);preview=merged.copy();preview.thumbnail((256,256))
path=OUT/'first-light-keys.kra'
with zipfile.ZipFile(path,'w',compression=zipfile.ZIP_DEFLATED) as z:
 icc=ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()
 z.writestr(name+'/annotations/icc',icc)
 z.writestr(name+'/layers/layer0.icc',icc)
 z.writestr(name+'/layers/layer1.icc',icc)
 z.writestr('mimetype','application/x-krita',compress_type=zipfile.ZIP_STORED);z.writestr('maindoc.xml',xml);z.writestr('documentinfo.xml','<?xml version="1.0"?><document-info xmlns="http://www.calligra.org/DTD/document-info"><about><title>First Light original keys</title><description>Procedural native tiled study. Open Animation Timeline; compare keys0,6,12. Add in-betweens. Not a finished walk.</description></about><author><full-name>Animation Academy original examples</full-name></author></document-info>');z.writestr('preview.png',png(preview));z.writestr('mergedimage.png',png(merged));z.writestr(name+'/layers/layer0',tile_bytes(bg));z.writestr(name+'/layers/layer0.defaultpixel',b'\0'*4);z.writestr(name+'/layers/layer1.keyframes.xml',keys)
 for file,im in zip(['layer1','layer1.f2','layer1.f3'],frames):z.writestr(name+'/layers/'+file,tile_bytes(im));z.writestr(name+'/layers/'+file+'.defaultpixel',b'\0'*4)
with zipfile.ZipFile(path) as z:
 assert z.read('mimetype')==b'application/x-krita';ET.fromstring(z.read('maindoc.xml'));assert z.testzip() is None
 for file,im in zip(['layer1','layer1.f2','layer1.f3'],frames):assert np.array_equal(np.array(decode(z.read(name+'/layers/'+file))),np.array(im))
(OUT/'krita-acceptance.json').write_text(json.dumps({'nativeContainer':True,'rawTileRoundTrip':True,'layers':2,'keys':[0,6,12],'fps':12,'desktopKritaReopen':False,'scope':'Generator-local structural checks only. Separate krita-ci-acceptance.json records actual application native read/save/reopen validation for an exact artifact hash.'},indent=2)+'\n')
print(path)

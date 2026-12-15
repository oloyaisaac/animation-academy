"""Generate genuine view/expression/location assets, typeset screenplay and measured
synthetic read-through timings. No timed-film or independent approval invented.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import re,json,math,zipfile,io,hashlib,time
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.utils import escapeOnce
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish-v2';OUT.mkdir(parents=True,exist_ok=True)
F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';font=ImageFont.truetype(F,20);small=ImageFont.truetype(F,16)
def view(name,expression='neutral'):
 im=Image.new('RGBA',(260,380));d=ImageDraw.Draw(im);cream='#eddbb7';purple='#a89dd1';dark='#6e668b';line='#203744'
 d.ellipse((30,342,227,365),fill=(13,30,40,100))
 if name=='side':
  d.line((116,248,111,340),fill='#476a80',width=18);d.line((144,248,150,340),fill='#476a80',width=18);d.rounded_rectangle((92,332,129,352),radius=6,fill=line);d.rounded_rectangle((139,332,177,352),radius=6,fill=line)
  d.rounded_rectangle((91,140,163,255),radius=18,fill=purple,outline=line,width=3);d.rounded_rectangle((83,53,154,140),radius=23,fill=cream,outline=line,width=3);d.polygon([(148,86),(170,100),(149,105)],fill=cream,outline=line);d.rectangle((84,49,161,66),fill=dark);d.ellipse((137,81,145,92),fill=line);d.line((143,119,152,118),fill=dark,width=2);d.line((137,155,151,213,169,239),fill=dark,width=17);d.ellipse((159,232,179,250),fill=cream);d.rectangle((168,200,205,259),fill=dark,outline=cream,width=2)
 else:
  shift=13 if name=='three-quarter' else 0
  d.line((100,245,95,340),fill='#476a80',width=18);d.line((156,245,164,340),fill='#476a80',width=18);d.rounded_rectangle((76,332,114,352),radius=7,fill=line);d.rounded_rectangle((145,332,183,352),radius=7,fill=line)
  for a in [[(78,158),(62,208),(79,244)],[(177,158),(199,210),(185,245)]]:d.line(a,fill=line,width=24,joint='curve');d.line(a,fill=purple,width=18,joint='curve');x,y=a[-1];d.ellipse((x-10,y-10,x+10,y+10),fill=cream)
  d.rounded_rectangle((70,143,187,255),radius=20,fill=purple,outline=line,width=3)
  if name=='three-quarter':d.polygon([(162,151),(184,160),(184,238),(166,252)],fill='#8277a7')
  d.rounded_rectangle((74+shift,52,184+shift,141),radius=23,fill=cream,outline=line,width=3);d.rectangle((72+shift,45,187+shift,66),fill=dark)
  if name=='three-quarter':d.polygon([(181,66),(195,67),(195,121),(181,135)],fill='#c8b391')
  if name=='back':
   d.line((91,148,110,193,167,243),fill=dark,width=7);d.line((170,148,151,193,94,243),fill=dark,width=7);d.ellipse((117,188,147,205),fill=dark);d.line((132,202,112,225),fill=dark,width=6);d.line((132,202,152,227),fill=dark,width=6)
  else:
   d.rectangle((85,185,174,248),fill='#c8bedb');d.line((96,148,89,186,171,186,161,148),fill=dark,width=5)
   for x in [108+shift,151+shift]:
    if expression=='closed-laugh':d.arc((x-8,85,x+8,100),190,350,fill=line,width=3)
    elif expression=='tired':d.line((x-7,93,x+7,93),fill=line,width=3)
    else:
     r=6 if expression in ['surprise','worried'] else 4;d.ellipse((x-r,84,x+r,96),fill=line)
    brow=-4 if expression=='angry' else 4 if expression in ['worried','sad'] else 0;d.line((x-9,76+brow,x+8,77-brow),fill=dark,width=3)
   if expression in ['surprise','speaking']:d.ellipse((123+shift,111,140+shift,130),fill='#443c43')
   elif expression in ['sad','worried','angry']:d.arc((118+shift,119,147+shift,138),190,350,fill=dark,width=3)
   elif expression=='tired':d.line((121+shift,121,143+shift,121),fill=dark,width=3)
   else:d.arc((118+shift,109,147+shift,130),0,180,fill=dark,width=3)
   d.rectangle((190,207,240,270),fill=dark,outline=cream,width=2)
 return im
sheet=Image.new('RGB',(1120,450),'#233e4d');d=ImageDraw.Draw(sheet)
for i,name in enumerate(['front','three-quarter','side','back']):
 im=view(name);sheet.paste(im,(i*280,20),im);d.text((i*280+40,408),name.upper(),font=font,fill='#f4e6c9');im.save(OUT/f'neri-{name}.png')
sheet.save(OUT/'neri-turnaround.png')
expressions=['neutral','speaking','surprise','worried','sad','angry','closed-laugh','tired'];sheet=Image.new('RGB',(1120,900),'#233e4d');d=ImageDraw.Draw(sheet)
for i,exp in enumerate(expressions):
 im=view('front',exp);x=(i%4)*280;y=(i//4)*450;sheet.paste(im,(x,y+15),im);d.text((x+25,y+408),exp.upper(),font=small,fill='#f4e6c9')
sheet.save(OUT/'neri-expressions.png')
# Genuine layered OpenRaster archive source, no renamed PNG pretending to be nativeKrita.
old=ROOT/'public/examples/finish';layers=[('Background','archive-background.png'),('Bench overlay','archive-midground.png'),('Foreground reeds','archive-foreground.png')]
with zipfile.ZipFile(OUT/'archive-layered.ora','w') as z:
 z.writestr('mimetype','image/openraster',compress_type=zipfile.ZIP_STORED)
 stack=[]
 for i,(name,file) in enumerate(layers):
  z.write(old/file,'data/'+file);stack.append(f'<layer name="{name}" src="data/{file}" opacity="1.0" visibility="visible" composite-op="svg:src-over" x="0" y="0"/>')
 z.writestr('stack.xml','<image w="960" h="540" name="Archive v2"><stack>'+''.join(reversed(stack))+'</stack></image>');z.write(old/'archive-master.png','mergedimage.png')
text=(OUT/'the-shared-signal-revision-2.fountain').read_text();styles={
 'action':ParagraphStyle('action',fontName='Courier',fontSize=12,leading=12,spaceAfter=12),
 'scene':ParagraphStyle('scene',fontName='Courier-Bold',fontSize=12,leading=12,spaceBefore=12,spaceAfter=12,keepWithNext=True),
 'name':ParagraphStyle('name',fontName='Courier',fontSize=12,leading=12,leftIndent=150,spaceBefore=0,spaceAfter=0,keepWithNext=True),
 'dialog':ParagraphStyle('dialog',fontName='Courier',fontSize=12,leading=12,leftIndent=72,rightIndent=90,spaceAfter=12),
 'title':ParagraphStyle('title',fontName='Courier-Bold',fontSize=16,leading=20,alignment=TA_CENTER,spaceAfter=20)}
# Real standard-margin flow layout. No manually inserted blank pages to manufacture feature length.
flow=[];blocks=text.split('\n\n');previous_name=False
for block in blocks:
 block=block.strip()
 if not block:continue
 if block.startswith('Title:'):continue
 if re.match(r'^\d+[AB]?\. ',block):kind='scene'
 elif re.fullmatch(r'(MIRA|PIP|NERI|GARDENER)(?: \(O\.S\.\))?',block):kind='name'
 elif previous_name:kind='dialog'
 else:kind='action'
 # Blocks may combine character cue+dialogue; split those without reducing readable type size.
 if '\n' in block and re.fullmatch(r'(MIRA|PIP|NERI|GARDENER)(?: \(O\.S\.\))?',block.split('\n')[0]):
  a,b=block.split('\n',1);flow.extend([Paragraph(a,styles['name']),Paragraph(escapeOnce(b),styles['dialog'])]);previous_name=False
 else:flow.append(Paragraph(escapeOnce(block).replace('\n','<br/>'),styles[kind]));previous_name=kind=='name'
flow[:0]=[Paragraph('THE SHARED SIGNAL',styles['title']),Paragraph('Original animated feature-development screenplay<br/>Revision 2 / 2026-12-14',styles['title'])]
pages=[]
def footer(canvas,doc):
 pages.append(doc.page);canvas.setFont('Courier',9);canvas.drawRightString(540,755,str(doc.page)+'.');canvas.drawString(90,40,'Shared Signal / development draft 2 / authored handoff')
SimpleDocTemplate(str(OUT/'the-shared-signal-revision-2.pdf'),pagesize=(612,792),leftMargin=90,rightMargin=72,topMargin=54,bottomMargin=54).build(flow,onFirstPage=footer,onLaterPages=footer)
index=json.loads((OUT/'screenplay-index.json').read_text());index['typesetPages']=max(pages);index['typesetting']='USLetter;12ptCourier/12leading;1.25inleft/1inright;naturalflow, no forced scene/page padding; page count NOT runtime.';(OUT/'screenplay-index.json').write_text(json.dumps(index,indent=2)+'\n')
# Actual machine spoken full-text read timing (all action +dialogue). Synthesis only, NOT human read/listen approval.
source=(ROOT/'scripts/examples/build_finish.py').read_text().split('lines={')[0];ns={'__file__':str(ROOT/'scripts/examples/build_finish.py')};exec(compile(source,'read-timing','exec'),ns)
scenes=re.split(r'(?m)^(\d+[AB]?\. (?:INT\.|EXT\.).*)$',text);reads=[]
for i in range(1,len(scenes),2):
 spoken=scenes[i+1].replace('FADE OUT.','').replace('THE END','').strip();audio=ns['speech']('Neri',spoken);reads.append({'scene':scenes[i].split('.')[0],'samples':len(audio),'sampleRate':ns['SR'],'spokenSeconds':len(audio)/ns['SR']})
(OUT/'synthetic-read-through.json').write_text(json.dumps({'operation':'Actually synthesised all scene action/dialogue through local non-cloned eSpeak; measured generated sample counts, audio deliberately not retained to keep download small.','scope':'Mechanical full-text reading, includes stage directions. NOT screen runtime, human table read, listening assessment, performance approval or feature film.','voice':'local synthetic English pitch62/rate148','seconds':sum(x['spokenSeconds'] for x in reads),'scenes':reads},indent=2)+'\n')
print('Neri4views/8expressions, actual ORA,',max(pages),'naturally typeset screenplay pages and actual synthetic full-read timings complete')

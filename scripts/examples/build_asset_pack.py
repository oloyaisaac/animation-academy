"""Assemble actual ten-role original manual asset pack and bound visual review.
Runs AFTER build_character_lab.py and build_series.py. Never rewrites learner work.
"""
from pathlib import Path
from PIL import Image,ImageDraw
import json,hashlib,zipfile,subprocess
import imageio_ffmpeg
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/character-lab';PACK=ROOT/'public/examples/asset-pack';PACK.mkdir(parents=True,exist_ok=True)
review=json.loads((ROOT/'scripts/examples/identity-visual-review.json').read_text())
for row in review['variants']:
 assert hashlib.sha256((OUT/row['file']).read_bytes()).hexdigest()==row['sha256'],'Visual QA is stale; inspect changed art before publishing'
ledger=json.loads((OUT/'identity-review.json').read_text());ledger['authoredVisualReview']=review;(OUT/'identity-review.json').write_text(json.dumps(ledger,indent=2)+'\n')
# Actual portrait crop from the cleared full-body master, not a new invented design.
im=Image.open(OUT/'mira-01.png');im.crop((245,110,395,235)).resize((360,300)).save(PACK/'mira-portrait.png')
entries=[('portrait',PACK/'mira-portrait.png'),('full-body',OUT/'mira-01.png'),('expression-happy',OUT/'mira-05.png'),('expression-sad',OUT/'mira-09.png'),('expression-surprise',OUT/'mira-17.png')]
for action in ['sit','reach','dance']:
 path=PACK/f'pose-{action}.png';subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-i',str(OUT/f'{action}.mp4'),'-vf','select=eq(n\\,12)','-frames:v','1',str(path)],check=True);entries.append((f'pose-{action}',path))
prop=Image.new('RGBA',(320,240));d=ImageDraw.Draw(prop);d.ellipse((50,145,270,180),fill='#e5ab49',outline='#111927',width=4);d.rectangle((90,60,230,155),fill='#e5ab49',outline='#111927',width=4);d.rectangle((93,125,227,145),fill='#50ac9f');prop.save(PACK/'hat-prop.png');entries.extend([('prop',PACK/'hat-prop.png'),('environment',ROOT/'public/examples/series/workshop-preview.png')]);assert len(entries)==10
rows=[]
with zipfile.ZipFile(PACK/'original-ten-role-pack.zip','w',zipfile.ZIP_DEFLATED) as z:
 for role,path in entries:
  im=Image.open(path);data=path.read_bytes();name=f'{role}.png';z.writestr(name,data);rows.append({'role':role,'archiveFile':name,'source':'/'+str(path.relative_to(ROOT/'public')),'dimensions':list(im.size),'sha256':hashlib.sha256(data).hexdigest(),'workflow':'Original local procedural drawing; poses sampled from actual rendered frames. No model/seed/account claim.','qa':'Cleared original course design, complete intended framing; schematic art, not independent artistic certification.'})
 z.writestr('manifest.json',json.dumps(rows,indent=2))
(PACK/'manifest.json').write_text(json.dumps(rows,indent=2)+'\n')
# Bind the revised identity review into the pre-existing lab manifest.
p=OUT/'manifest.json';manifest=json.loads(p.read_text());data=(OUT/'identity-review.json').read_bytes();manifest['files']['identity-review.json']={'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()};p.write_text(json.dumps(manifest,indent=2)+'\n')
print('Packed ten actual asset roles and hash-bound authored visual review of20variants')

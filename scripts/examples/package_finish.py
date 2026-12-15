from pathlib import Path
import json,hashlib,zipfile,shutil
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish'
for file in ['build_finish.py','build_finish_editor.py','verify_finish.py','package_finish.py','requirements.txt','requirements-native.txt']:
 shutil.copy(ROOT/'scripts/examples'/file,OUT/file)
# Include only relevant source/media, no caches, credentials, backups or temporary renders.
archive=OUT/'shared-signal-source.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
 for p in sorted(OUT.rglob('*')):
  if p.is_file() and p.name not in ['manifest.json',archive.name] and p.suffix not in ['.blend1','.blend2']:
   z.write(p,p.relative_to(OUT))
files=[]
for p in sorted(OUT.rglob('*')):
 if p.is_file() and p.name!='manifest.json' and p.suffix not in ['.blend1','.blend2']:
  files.append({'file':p.relative_to(OUT).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
(OUT/'manifest.json').write_text(json.dumps({'id':'shared-signal-finish-v1','date':'2026-12-14','scope':'Original54s edited course short;84s actual S13-16 workprint. Not full feature, feature-length screenplay, professional polish or human approval. Native picture edit only; external WAV stems.','files':files},indent=2)+'\n')
with zipfile.ZipFile(archive) as z:assert z.testzip() is None
print(len(files),'hashed files; source ZIP',archive.stat().st_size,'bytes')

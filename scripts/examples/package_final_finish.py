from pathlib import Path
import zipfile,json,hashlib,shutil
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'public/examples/finish-v2'
for file in ['build_polished_short.py','build_feature_revision.py','build_feature_handoff.py','build_finish_editor_v2.py','verify_final_finish.py','package_final_finish.py','restore_final_finish.py']:
 shutil.copy(ROOT/'scripts/examples'/file,OUT/file)
(OUT/'requirements.txt').write_text((ROOT/'scripts/examples/requirements-native.txt').read_text().replace('-r requirements.txt',(ROOT/'scripts/examples/requirements.txt').read_text().strip())+'\nreportlab==4.4.10\n')
(OUT/'README.md').write_text('''# Final source / revision2
Extract the ENTIRE archive to a normal folder before opening episode-edit.blend. Its10silent movie strips use relative //shots paths. Tested bpy4.2has no Audaspace: three48kHz stereo stems are separate lossless FLAC files, not embedded native sound strips. Actual mastered episode.mp4 has the complete mix; lossless FLAC mix is pre-master so the explicit reproducible two-pass mastering is not hidden. Captions are separate episode.vtt. Portrait is a designed letterbox, not fully restaged native9:16 animation.

The Fountain/PDF are full feature DEVELOPMENT screenplay revision2, not a completed feature film.67minute blocking budget is estimated. Actual synthetic all-text reading includes stage directions and is NOT screen runtime or a human table read. See development-review.md for source mapping, authored gate scope, budget risks and future whole-film production/release holds.

Reproduction scripts assume the repository layout and original v1 art/takes sources, available in the public repository; they are not advertised as a standalone one-click generator from this ZIP. Use pinned requirements and system DejaVu fonts. Do not install a paid/ineligible service. source-review reports explain exactly which native/technical operations actually ran. Original story/art/sound, no stock/franchise assets/real-person cloning; source tools retain their own licences. No learner competency or independent human approval is included.
''')
archive=OUT/'final-source.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
 for p in sorted(OUT.rglob('*')):
  if p.is_file() and p.name not in [archive.name,'manifest.json'] and p.suffix not in ['.blend1','.blend2']:z.write(p,p.relative_to(OUT))
with zipfile.ZipFile(archive) as z:assert z.testzip() is None
files=[]
for p in sorted(OUT.rglob('*')):
 if p.is_file() and p.name!='manifest.json' and p.suffix not in ['.blend1','.blend2']:files.append({'file':p.relative_to(OUT).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
(OUT/'manifest.json').write_text(json.dumps({'id':'shared-signal-finish-v2','date':'2026-12-14','scope':'Finished54second original limited-animation course short and full authored feature-development screenplay/design/handoff. Not a completed feature, independent approval, human table read, confirmed feature runtime or learner achievement.','files':files},indent=2)+'\n')
print(len(files),'hashed final files; ZIP',archive.stat().st_size,'bytes')

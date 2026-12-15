"""Run after any example generator. Never index backups or the manifest itself."""
from pathlib import Path
import hashlib,json
out=Path(__file__).resolve().parents[2]/'public/examples'
files={p.name:{'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(out.iterdir()) if p.is_file() and p.name!='manifest.json' and p.suffix in ['.mp4','.wav','.gif','.png','.ora','.vtt','.kra','.blend','.json']}
(out/'manifest.json').write_text(json.dumps({'fps':12,'seconds':36,'origin':'Original procedural artwork, non-vocal foley, native editing studies and separately labeled synthetic robot-voice dialogue. Not a finished professional film.','files':files},indent=2)+'\n')

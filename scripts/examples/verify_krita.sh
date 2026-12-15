#!/usr/bin/env bash
# Actual native-application regression, not just a ZIP/header assertion.
set -euo pipefail
out=/tmp/academy-krita-acceptance
mkdir -p "$out"
# Surface bounded diagnostics as check annotations: sandbox clients may not have
# access to GitHub's separate log/artifact download hosts.
diagnostics() {
  code=$?
  python3 <<'DIAG'
from pathlib import Path
for p in Path('/tmp/academy-krita-acceptance').glob('*.log'):
    text=p.read_text(errors='replace')[-3500:].replace('%','%25').replace('\r','%0D').replace('\n','%0A')
    print('::error file=scripts/examples/verify_krita.sh::'+p.name+': '+text)
DIAG
  exit "$code"
}
trap diagnostics ERR
xvfb-run -a krita --version | tee "$out/version.txt"
# Exporting to KRA exercises Krita's real native reader and writer. Export that
# saved native file to PNG in a fresh process to exercise reopening and rendering.
timeout 90 xvfb-run -a krita --nosplash --export --export-filename "$out/roundtrip.kra" "$PWD/public/examples/first-light-keys.kra" >"$out/save.log" 2>&1
timeout 90 xvfb-run -a krita --nosplash --export --export-filename "$out/roundtrip.png" "$out/roundtrip.kra" >"$out/reopen.log" 2>&1
python3 - >"$out/assertions.log" 2>&1 <<'PY'
from PIL import Image,ImageChops
from pathlib import Path
import zipfile,io,xml.etree.ElementTree as ET,json
out=Path('/tmp/academy-krita-acceptance')
with zipfile.ZipFile('public/examples/first-light-keys.kra') as original,zipfile.ZipFile(out/'roundtrip.kra') as saved:
    assert saved.read('mimetype')==b'application/x-krita'
    root=ET.fromstring(saved.read('maindoc.xml'))
    layers=[e for e in root.iter() if e.tag.split('}')[-1]=='layer']
    assert len(layers)==2, 'Both editable native paint layers must survive'
    assert any(e.get('name','').startswith('Courier') for e in layers)
    keyfiles=[n for n in saved.namelist() if n.endswith('.keyframes.xml')]
    assert len(keyfiles)==1,'Animation channel must survive native save'
    keyroot=ET.fromstring(saved.read(keyfiles[0]))
    times=sorted(int(e.get('time')) for e in keyroot.iter() if e.tag.split('}')[-1]=='keyframe')
    assert times==[0,6,12],times
    expected=Image.open(io.BytesIO(original.read('mergedimage.png'))).convert('RGBA')
    actual=Image.open(out/'roundtrip.png').convert('RGBA')
    assert expected.size==actual.size==(640,360)
    # Ignore alpha byte representation only when both pixels are fully transparent.
    difference=ImageChops.difference(expected,actual)
    extrema=difference.getextrema();maximum=max(high for low,high in extrema)
    assert maximum<=3, f'Native rendering differs: {extrema}; expected RGB at bg/body/head: {[expected.getpixel(p) for p in [(0,0),(220,150),(190,110)]]}; actual: {[actual.getpixel(p) for p in [(0,0),(220,150),(190,110)]]}; saved doc: {saved.read("maindoc.xml").decode()[:1400]}'
report={'application':(out/'version.txt').read_text().strip(),'nativeReadSaveReopen':True,'renderedPixelTolerance':3,'actualMaximumDifference':maximum,'paintLayers':2,'animationKeys':times,'scope':'Krita application under Xvfb, separate CLI processes; not manual interactive GUI acceptance'}
(out/'report.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report))
PY

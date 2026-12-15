"""Three original, non-cloned synthetic character voice profiles and local audio.
Uses already pinned/verified local eSpeak NG loader; not a cloud voice service.
"""
from pathlib import Path
import ctypes as C,json,wave,hashlib
import espeakng_loader
OUT=Path(__file__).resolve().parents[2]/'public/examples/voice-profiles';OUT.mkdir(parents=True,exist_ok=True)
lib=C.CDLL(espeakng_loader.get_library_path());lib.espeak_Initialize.argtypes=[C.c_int,C.c_int,C.c_char_p,C.c_int];lib.espeak_Initialize.restype=C.c_int
rate=lib.espeak_Initialize(2,0,espeakng_loader.get_data_path().encode(),0);assert rate>0
CALLBACK=C.CFUNCTYPE(C.c_int,C.POINTER(C.c_short),C.c_int,C.c_void_p);chunks=[]
@CALLBACK
def callback(samples,n,events):
 if n and samples:chunks.append(C.string_at(samples,n*2))
 return 0
lib.espeak_SetSynthCallback.argtypes=[CALLBACK];lib.espeak_SetSynthCallback(callback)
lib.espeak_SetVoiceByName.argtypes=[C.c_char_p];lib.espeak_SetParameter.argtypes=[C.c_int,C.c_int,C.c_int]
lib.espeak_Synth.argtypes=[C.c_void_p,C.c_size_t,C.c_uint,C.c_int,C.c_uint,C.c_uint,C.POINTER(C.c_uint),C.c_void_p]
profiles=[('mira',48,160,'One seed. One route. Before the bell. Will you take the other side?','Fast opening clauses; settle and soften the final request. Quick does not mean shouting.'),('pip',32,130,'Room for two and a small light. We can leave when you are ready.','Measured pace, practical offer; leave room for a reply rather than lecturing.'),('neri',62,145,'We can test the beacon from here. Who keeps this lamp working when you are away?','Precise questioning, curious not scolding; stress working and away to expose the practical cost.')]
rows=[]
for name,pitch,speed,text,direction in profiles:
 chunks.clear();assert lib.espeak_SetVoiceByName(b'en')==0;lib.espeak_SetParameter(1,speed,0);lib.espeak_SetParameter(3,pitch,0)
 data=text.encode()+b'\0';identifier=C.c_uint();assert lib.espeak_Synth(data,len(data),0,1,0,1,C.byref(identifier),None)==0;lib.espeak_Synchronize();audio=b''.join(chunks);assert len(audio)>rate
 path=OUT/f'{name}-sample.wav'
 with wave.open(str(path),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(audio)
 rows.append({'id':name,'text':text,'direction':direction,'method':'Original text, non-cloned local eSpeak NG synthetic English robot voice','settings':{'voice':'en','pitch':pitch,'wordsPerMinute':speed},'file':path.name,'sampleRate':rate,'duration':len(audio)/2/rate,'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'limitations':'Robot prosody does not realise every direction naturally. Compare with a consented human take; no actor-quality or real-person impersonation claim.','consent':'No real performer or biometric recording used; any replacement human performance needs explicit adult-managed permission.'})
(OUT/'profiles.json').write_text(json.dumps(rows,indent=2)+'\n');print('Built three original character voice samples')

"""Assemble an explicitly revised screenplay, preserving v1 and stable source IDs.
Additional scenes are authored prose, never repeated generated filler/holds.
"""
from pathlib import Path
import re,json,hashlib
ROOT=Path(__file__).resolve().parents[2];BASE=ROOT/'content/feature';OUT=ROOT/'public/examples/finish-v2';OUT.mkdir(parents=True,exist_ok=True)
old=(BASE/'the-shared-signal.fountain').read_text();extra=(BASE/'revision-2-inserts.fountain').read_text()
parts=re.split(r'(?m)^(\d+(?:A)?\. (?:INT\.|EXT\.).*)$',old);inserts=re.split(r'(?m)^(\d+A\. (?:INT\.|EXT\.).*)$',extra);new={}
for i in range(1,len(inserts),2):new[int(re.match(r'\d+',inserts[i])[0])]=(inserts[i],inserts[i+1].split('# SEQUENCE')[0].strip())
# These revision scenes replace rather than repeat the earlier short beat. Rehearsal now has
# one causal failure: worker busy -> late answer -> upstream already lowered -> no return acknowledgment.
replace={13,14,15,16,19,20,*range(21,30)}
sub=(BASE/'revision-2-subplots.fountain').read_text();subparts=re.split(r'(?m)^(\d+B\. (?:INT\.|EXT\.).*)$',sub);subscenes={}
for i in range(1,len(subparts),2):subscenes[int(re.match(r'\d+',subparts[i])[0])]=(subparts[i],subparts[i+1].strip())
result=['Title: THE SHARED SIGNAL\nCredit: Original animated feature-development screenplay\nAuthor: Animation Academy original worked case\nDraft date: 2026-12-14\nNotes: Revision 2. Full action/dialogue draft with ending; production-development handoff version. Stable source numbers retained with lettered additional scenes. Not a completed film, independent screenplay approval or measured screen runtime. See development-review.md for authored revision review, timing assumptions and production gates.\n\nFADE IN:\n'];index=[]
for i in range(1,len(parts),2):
 heading=parts[i];n=int(re.match(r'\d+',heading)[0]);body=parts[i+1].split('# SEQUENCE')[0].strip();body=body.replace('FADE OUT.\n\nTHE END','').strip()
 if n in replace:
  h,b=new[n];result.extend([heading+'\n\n'+b+'\n']);index.append({'id':str(n),'source':'revision2 replacement','heading':heading,'words':len(b.split())})
 else:
  result.append(heading+'\n\n'+body+'\n');index.append({'id':str(n),'source':'v1 retained','heading':heading,'words':len(body.split())})
  if n in new:
   h,b=new[n];result.append(h+'\n\n'+b+'\n');index.append({'id':str(n)+'A','source':'revision2 new scene','heading':h,'words':len(b.split())})
 # New B-scenes develop gardener/Pip capacity and Neri's own record-keeping arc.
 if n in subscenes:
  h,b=subscenes[n];result.append(h+'\n\n'+b+'\n');index.append({'id':str(n)+'B','source':'revision2 subplot','heading':h,'words':len(b.split())})
result.append('FADE OUT.\n\nTHE END\n');text='\n'.join(result)
(BASE/'the-shared-signal-revision-2.fountain').write_text(text);(OUT/'the-shared-signal-revision-2.fountain').write_text(text)
# Eight sequence budgets are planning beats, not padded footage/read-through runtime.
# Each budget includes distinct scene actions and transitions, subject to actual boards/read-through.
budgets=[('One clear answer',1,4,8),('The successful test',5,8,8),('Where the work happens',9,12,10),('The wrong question',13,16,8),('The inspection route',17,20,8),('Failure with a cause',21,24,8),('An answer that can wait',25,29,11),('Room for another route',30,32,6)]
for row in index:
 row['sequence']=next(i+1 for i,(_,a,b,_) in enumerate(budgets) if a<=int(re.match(r'\d+',row['id'])[0])<=b)
 dialog=[];speaker=None
for line in text.splitlines():
 if re.fullmatch(r'(MIRA|PIP|NERI|GARDENER)(?: \(O\.S\.\))?',line):speaker=line
 elif line.strip() and speaker:dialog.append({'speaker':speaker,'text':line});speaker=None
report={'revision':'development-draft-2','screenplaySHA256':hashlib.sha256(text.encode()).hexdigest(),'words':len(text.split()),'dialogueWords':sum(len(x['text'].split()) for x in dialog),'sceneCount':len(index),'originalScenes':32,'scenes':index,'dialogue':dialog,'planningSequences':[{'sequence':i+1,'title':name,'sourceScenes':[a,b],'plannedMinutes':m} for i,(name,a,b,m) in enumerate(budgets)],'plannedMinutes':sum(m for _,_,_,m in budgets),'timingStatus':'67 minute blocking/sequence BUDGET, not a measured screen runtime, completed animatic, human table-read or permission to pad holds. Narrated read includes stage directions; it is NOT film running time.','approval':'Authored development handoff, not independent approval or a locked feature film.'}
(OUT/'screenplay-index.json').write_text(json.dumps(report,indent=2)+'\n');print(report['words'],'words',len(index),'scenes',report['dialogueWords'],'dialogue words')

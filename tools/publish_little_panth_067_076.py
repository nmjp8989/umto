"""Add verified Little Panth episodes to the production catalogue; leave approvals alone."""
from copy import deepcopy
from html import escape
import json
from pathlib import Path
import re
import subprocess
import sys
p=Path('little panth')
q=p/'aesop-master-queue.json'
cat=p/'all-missions.html'
rows=json.loads(Path('tools/little-panth-067-076.json').read_text())
roots=[p/f"mission-{r['mission']}" for r in rows]
draft='--preview' in sys.argv
if not draft: subprocess.run([sys.executable,'tools/verify_little_panth_queue_audio.py',*(str(x) for x in roots)],check=True)
queue=json.loads(q.read_text())
by_id={e['id']:e for e in queue['entries']}
old=cat.read_text()
have=set(re.findall(r'<tr[^>]*>.*?<td>(\d{3})</td>',old))
assert set(r['mission'] for r in rows).isdisjoint(have) or set(r['mission'] for r in rows).issubset(have)
if set(r['mission'] for r in rows).issubset(have):
 assert all(by_id[r['id']].get('mission')==r['mission'] and by_id[r['id']]['status']=='produced' for r in rows)
 print('Stories are already in the catalogue; no rewrite.')
 raise SystemExit(0)
pending=sorted((e for e in queue['entries'] if e['status']=='pending'),key=lambda e:e['queueOrder'])
assert [e['id'] for e in pending[:len(rows)]]==[r['id'] for r in rows] and queue['nextMission']==rows[0]['mission']
template=re.search(r'<tr[^>]*>[^\n]*?<td>066</td>[^\n]*?</tr>',old)
assert template
def total(a): return sum(int(x) for x in re.findall(r'data-seconds="(\d+)"',a))
def fmt(x): return f'{x//60}m {x%60:02}s'
def rduration(x): return f'{x//60}:{x%60:02}'
new=''
for r,root in zip(rows,roots):
 mission=r['mission']
 e=by_id[r['id']]
 e.update(status='produced',mission=mission,existingTitle=r['title'],productionReview='To review')
 if draft:
  timeline=json.loads((root/'dialogue.json').read_text())
  ms=sum(455*len(l['pa'].split())+185 for l in timeline['lines'].values())+320+5*170+5*450+1480
 else:
  timing=json.loads((root/'audio'/'word-timings.json').read_text())
  ms=sum(x['durationMs']+185 for x in timing.values())+320+5*170+5*450+1480
 seconds=round(ms/1000)
 v=template.group().replace('066',mission)
 v=re.sub(r' data-revised-at="[^"]+"','',v)
 v=re.sub(r'data-seconds="\d+"',f'data-seconds="{seconds}"',v)
 v=re.sub(r'(href="mission-\d{3}/">)[^<]+',lambda m:m[1]+escape(r['title']),v,count=1)
 v=re.sub(r'(<span lang="pa" class="pa">)[^<]+',lambda m:m[1]+escape(r['pa']),v,count=1)
 v=re.sub(r'(<td class="duration"[^>]*>)[^<]+',lambda m:m[1]+('~' if draft else '')+rduration(seconds),v,count=1)
 assert r['mission'] in v and escape(r['title']) in v
 new+='\n'+v
queue['nextMission']=str(int(rows[-1]['mission'])+1).zfill(3)
start=old[:template.end()]+new+old[template.end():]
for prev,after in [('All 66','All 76'),('66 stories','76 stories'),('53 stories','63 stories'),('47 direct adaptations','57 direct adaptations')]: start=start.replace(prev,after)
values=[total(start),sum(int(x) for x in re.findall(r'<tr[^>]*data-source="Aesop[^"]*"[^>]*data-seconds="(\d+)"',start))]
i=iter(values)
start=re.sub(r'(?<=class="summary-runtime">)~\d+m \d+s total',lambda m:'~'+fmt(next(i))+' total',start,count=2)
q.write_text(json.dumps(queue,ensure_ascii=False,indent=2)+'\n')
cat.write_text(start)
print('Tracker now includes 076. Remaining pending:',len(pending)-len(rows))

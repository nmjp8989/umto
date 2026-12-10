from pathlib import Path
from hashlib import sha256
import json, sys
def verify(root):
    try:
        d=json.loads((root/'dialogue.json').read_text())
        a=root/'audio'
        m=json.loads((a/'generation-manifest.json').read_text())
        t=json.loads((a/'word-timings.json').read_text())
        ids=[k for s in d['scenes'] for k in s['lines']]
        assert len(ids)==len(set(ids))==12 and len(d['scenes'])==6
        scenes=[]
        for scene in d['scenes']:
            duration=0
            for k in scene['lines']:
                data=(a/(k+'.mp3')).read_bytes()
                assert len(data)>2056 and sha256(data).hexdigest()==t[k]['audioSha256'],k
                assert m[k]['text']==d['lines'][k]['pa'] and t[k]['dialogueHash']==m[k]['hash'],k
                assert len(t[k]['words'])==len(d['lines'][k]['pa'].split()) and t[k]['durationMs']>1000,k
                duration+=t[k]['durationMs']+185
            scenes.append(duration+(320 if not scenes else 170)+(1480 if len(scenes)==5 else 450))
        print(root.name,': 12 voices and their word timings verified;',round(sum(scenes)/1000,1),'s;',round(sum(scenes[::2])/sum(scenes)*100,1),'% cinema')
        return True
    except (AssertionError,KeyError,ValueError,OSError) as exc:
        print(root.name,': recordings not yet ready:',exc)
        return False
args=sys.argv[1:]
roots=[Path('little panth',f'mission-{n:03}') for n in range(57,67)] if args==['--batch'] else [Path(p) for p in args]
sys.exit(not all(map(verify,roots)))

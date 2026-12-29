"""Captions from a voiced timeline: python3 tarboush/make_srt.py r10 > captions.srt"""
import json,sys
sys.path.insert(0,'tarboush');nn=sys.argv[1];d=json.load(open(f'tarboush/{nn}.json'))
f=lambda t:f"{int(t//3600):02}:{int(t%3600//60):02}:{int(t%60):02},{int(round(t%1*1000))%1000:03}"
ps=[p for l in d['lines'] for p in l['parts']]
print('\n'.join(f"{i+1}\n{f(p['start'])} --> {f(min(p['end']+.15,ps[i+1]['start'] if i+1<len(ps) else 9e9))}\n{p['text']}\n" for i,p in enumerate(ps)))

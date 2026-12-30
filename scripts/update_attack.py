"""Build Windows-only snapshots from MITRE Enterprise STIX 2.1 releases."""
import argparse, json, re, subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs'/'attack'
BASE='https://raw.githubusercontent.com/mitre-attack/attack-stix-data/master/'
def get(path):
    return json.loads(subprocess.check_output(['curl','--fail','--silent','--show-error','--location','--retry','3','--max-time','240',BASE+path]))
def ver(s):
    if not re.fullmatch(r'\d+\.\d+',s): raise ValueError(s)
    return tuple(map(int,s.split('.')))
def compact(data,v):
    objects=data['objects']
    if not any(o['type']=='x-mitre-collection' and o['name']=='Enterprise ATT&CK' and o['x_mitre_version']==v for o in objects):
        raise ValueError('Unexpected source version '+v)
    def active(o):return not (o.get('revoked') or o.get('x_mitre_deprecated'))
    patterns={x['id']:x for x in objects if x['type']=='attack-pattern'}
    ext={i:next(r['external_id'] for r in x['external_references'] if r['source_name']=='mitre-attack') for i,x in patterns.items()}
    matrix=next(x for x in objects if x['type']=='x-mitre-matrix' and active(x) and x['name']=='Enterprise ATT&CK')
    tactics={x['id']:x for x in objects if x['type']=='x-mitre-tactic' and active(x)}
    win={ext[i]:x for i,x in patterns.items() if active(x) and 'Windows' in x.get('x_mitre_platforms',[])}
    phases={p['phase_name'] for x in win.values() for p in x['kill_chain_phases']}
    order=[tactics[i] for i in matrix['tactic_refs'] if tactics[i]['x_mitre_shortname'] in phases]
    names=[x['name'] for x in order]
    slugs=[x['x_mitre_shortname'] for x in order]
    tech={}
    for id,x in sorted(win.items()):
        if not re.fullmatch(r'T\d{4}(\.\d{3})?',id):raise ValueError(id)
        tech[id]=dict(name=x['name'],t=sorted(slugs.index(p['phase_name']) for p in x['kill_chain_phases']),rev=x['x_mitre_version'],modified=x['modified'])
    status={ext[i]:('Revoked' if x.get('revoked') else 'Deprecated') for i,x in patterns.items() if not active(x)}
    replacements={}
    for x in objects:
        if x.get('relationship_type')=='revoked-by' and active(x) and x['source_ref'] in ext and x['target_ref'] in ext:
            old,new=ext[x['source_ref']],ext[x['target_ref']]
            if status.get(old)=='Revoked':replacements.setdefault(old,[]).append(new)
    if len(tech)<300 or len(slugs)<10:raise ValueError('Incomplete Windows release')
    return dict(version=v,tactics=names,slugs=slugs,techniques=tech,status=dict(sorted(status.items())),replacements={k:sorted(set(r)) for k,r in sorted(replacements.items())})
def write(p,data):
    p.write_text(json.dumps(data,indent=1,ensure_ascii=False)+'\n',encoding='utf8')
def main():
    cli=argparse.ArgumentParser()
    cli.add_argument('--cache',type=Path,help='Directory containing attackVERSION.json bundles and ver-index.json')
    cli.add_argument('--rebuild',action='store_true')
    args=cli.parse_args()
    index=json.loads((args.cache/'ver-index.json').read_bytes()) if args.cache else get('index.json')
    versions=next(c for c in index['collections'] if c['name']=='Enterprise ATT&CK')['versions']
    OUT.mkdir(exist_ok=True)
    existing={p.stem[1:] for p in OUT.glob('v[0-9]*.json')}
    latest={}
    for row in versions:
        v=row['version']
        major,minor=ver(v)
        if major>=17 and (major not in latest or ver(latest[major])<ver(v)):latest[major]=v
    selected=sorted(existing|set(latest.values())|{'17.1','18.1','19.2','20.2'},key=ver,reverse=True)
    snapshots={}
    for v in selected:
        path=OUT/('v'+v+'.json')
        if not path.exists() or args.rebuild:
            data=json.loads((args.cache/('attack'+v+'.json')).read_bytes()) if args.cache else get('enterprise-attack/enterprise-attack-'+v+'.json')
            write(path,compact(data,v))
            del data
        snapshots[v]=json.loads(path.read_bytes())
        print(v,len(snapshots[v]['techniques']))
    write(OUT/'versions.json',selected)
    # Keep file:// usable without fetching local JSON or requiring a server.
    (OUT/'releases.js').write_text('const RELEASES='+json.dumps(snapshots,separators=(',',':'),ensure_ascii=True)+';\n',encoding='utf8')
if __name__=='__main__':main()

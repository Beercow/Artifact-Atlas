"""Compare KapeFiles Git trees without downloading or executing definitions."""
import argparse, collections, json, os, re, subprocess, sys
from pathlib import Path
from urllib.parse import quote
ROOT=Path(__file__).resolve().parents[1]
STATE=ROOT/'monitoring'/'kape-revision.txt'
REPORT=STATE.with_name('kape-changes.md')
REPO='EricZimmerman/KapeFiles'
WEB='https://github.com/'+REPO
API='https://api.github.com/repos/'+REPO

def revision(value):
    if not re.fullmatch('[0-9a-f]{40}',value):raise ValueError('Invalid upstream Git revision')
    return value

def tree(ref,cache=None):
    if cache:
        data=json.loads((cache/('tree-'+ref+'.json')).read_bytes())
    else:
        raw=subprocess.check_output(['curl','-fsSL','--max-time','90','--retry','3',API+'/git/trees/'+ref+'?recursive=1'])
        data=json.loads(raw)
    sha=revision(data['sha'])
    if data.get('truncated') is not False or (ref!='master' and ref!=sha):
        raise ValueError('Unexpected or incomplete upstream tree')
    files={x['path']:revision(x['sha']) for x in data['tree'] if x['type']=='blob'}
    for ext in ('.tkape','.mkape'):
        if not any(k.lower().endswith(ext) for k in files):raise ValueError('Missing definitions for '+ext)
    return sha,files

def compare(a,b):
    removed=set(a)-set(b)
    added=set(b)-set(a)
    changes=[('Modified',p,p) for p in set(a)&set(b) if a[p]!=b[p]]
    before,after=collections.defaultdict(list),collections.defaultdict(list)
    for p in removed:before[a[p]].append(p)
    for p in added:after[b[p]].append(p)
    for digest in set(before)&set(after):
        if len(before[digest])==len(after[digest])==1:
            old,new=before[digest][0],after[digest][0]
            changes.append(('Renamed',old,new))
            removed.remove(old);added.remove(new)
    changes.extend(('Added','',p) for p in added)
    changes.extend(('Removed',p,'') for p in removed)
    return sorted(changes)

def impact(db,rows):
    references=collections.defaultdict(set)
    for a in db['artifacts']:
        for t in a['k'].split():
            if t!='-':references[db['kape'][t]].add(a['name'])
        for m in a['modules']:references[db['modules'][m]['path']].add(a['name'])
    for r in rows:
        for field,index in [('kape_targets',db['kape']),('kape_modules',db['modules'])]:
            for name in re.split(r'[;\s]+',r.get(field,'')):
                if name in index:
                    path=index[name] if field=='kape_targets' else index[name]['path']
                    references[path].add(r['artifact']+' ('+r['technique_id']+')')
    return references

def plain(s):
    return re.sub(r'[^a-zA-Z0-9 ._()/+$-]',' ',s)

def report(old,new,changes,db,rows):
    used=impact(db,rows)
    known=set(db['kape'].values())|{m['path'] for m in db['modules'].values()}
    lines=['# KapeFiles review','',f'[Compare {old[:8]} to {new[:8]}]({WEB}/compare/{old}...{new})','',
           'The review baseline tracks upstream changes separately from the Atlas catalog. Merging this report does not approve, install or run any definition.','',
           'Atlas references remain pinned to '+db['revision']+'. Check definitions, dependencies and file masks before updating them. Browser-only overrides are outside this report.','']
    for title,suffix in [('Targets','.tkape'),('Modules','.mkape'),('Other files','')]:
        group=[x for x in changes if (x[2] or x[1]).lower().endswith(suffix) and (suffix or not (x[2] or x[1]).lower().endswith(('.tkape','.mkape')))]
        lines.extend([f'## {title} ({len(group)})',''])
        for status,src,dest in group:
            p=dest or src
            paths=[f'[{plain(path)}]({WEB}/blob/{sha}/{quote(path)})' for path,sha in [(src,old),(dest,new)] if path and (status=='Renamed' or path==p)]
            hits=used.get(src,set())|used.get(dest,set())
            note=', '.join(plain(x) for x in sorted(hits)) if hits else ('Indexed only' if src in known or dest in known else 'No direct catalog reference')
            lines.append('- **'+status+'** '+(' → '.join(paths) if status=='Renamed' else paths[-1])+' — '+note)
        lines.extend([''] if group else ['No changes.',''])
    lines.append('Renames require a unique identical file hash. A move with edits can appear as a removal and an addition. Impact lists candidate references from artifact defaults and shared overrides.')
    return '\n'.join(lines)+'\n'

def read_catalog():
    def read(name):return json.loads((ROOT/'docs'/name).read_bytes())
    db,_=json.JSONDecoder().raw_decode((ROOT/'docs/data.js').read_text(encoding='utf8').split('=',1)[1].lstrip())
    db['kape']=read('kape-targets.json')
    db['modules']=read('kape-modules.json')
    db['artifacts']=[dict(name=a['name'],k=' '.join(a.get('kape_targets',[])) or '-',modules=a.get('kape_modules',[])) for a in read('artifacts.json')]
    return db

def main():
    cli=argparse.ArgumentParser()
    cli.add_argument('--cache',type=Path,help='Directory of GitHub tree responses for offline verification')
    cli.add_argument('--write',action='store_true',help='Stage report and next review baseline in the working directory')
    args=cli.parse_args()
    old=revision(STATE.read_text().strip())
    new,b=tree('master',args.cache)
    if new==old:
        print('No new KapeFiles revision since '+old)
        return
    _,a=tree(old,args.cache)
    db=read_catalog()
    rows=json.loads((ROOT/'docs/mappings.json').read_bytes())
    text=report(old,new,compare(a,b),db,rows)
    print(text)
    if args.write:
        REPORT.write_text(text,encoding='utf8')
        STATE.write_text(new+'\n',encoding='ascii')
if __name__=='__main__':main()

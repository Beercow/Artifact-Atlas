'use strict'
const versions=Object.keys(RELEASES)
const versionKey='artifact-atlas-release'
const knownIds=new Set(versions.flatMap(v=>Object.keys(RELEASES[v].techniques)))
const forward=new Map(),backward=new Map()
for(const v of versions){
 for(const [old,next] of Object.entries(RELEASES[v].replacements)){
  if(!forward.has(old))forward.set(old,next)
 }
}
for(const [old,next] of forward)for(const id of next){
 if(!backward.has(id))backward.set(id,[])
 backward.get(id).push(old)
}
function resolveId(id,v=version){
 const set=RELEASES[v].techniques
 if(Object.hasOwn(set,id))return id
 // Never guess which older technique a merged ID meant.
 for(const graph of [forward,backward]){
  const visited=new Set(),found=new Set(),pending=[id]
  while(pending.length){
   const item=pending.pop()
   if(visited.has(item))continue
   visited.add(item)
   if(Object.hasOwn(set,item))found.add(item)
   else pending.push(...(graph.get(item)||[]))
  }
  if(found.size===1)return [...found][0]
  if(found.size>1)return null
 }
 return null
}
let version,tech,tactics,ids
function activate(v){
 if(!versions.includes(v))throw Error('Unknown ATT&CK version')
 version=v
 const snapshot=RELEASES[v]
 tactics=snapshot.tactics
 tech=Object.fromEntries(Object.entries(snapshot.techniques).map(([id,t])=>[id,{...t,tip:DB.tips[id]||DB.tips[resolveId(id,'18.1')]||''}]))
 ids=Object.keys(tech)
}
let preferred
try{preferred=localStorage.getItem(versionKey)}catch{}
activate(versions.includes(preferred)?preferred:versions[0])
function differences(from,to){
 const left=RELEASES[from],right=RELEASES[to],rows=[]
 const phases=(r,t)=>t.t.map(i=>r.tactics[i]).join(', ')
 for(const id of [...new Set([...Object.keys(left.techniques),...Object.keys(right.techniques)])].sort()){
  const a=left.techniques[id],b=right.techniques[id]
  let status='',detail=''
  if(!a){status='Added';detail=phases(right,b)}
  else if(!b){
   status=right.status[id]||'Removed'
   const next=right.replacements[id]||[]
   detail=next.length?'Replaced by '+next.join(', '):'Outside the selected Windows release'
  }else{
   const notes=[]
   if(a.name!==b.name)notes.push('Previously '+a.name)
   if(phases(left,a)!==phases(right,b))notes.push(phases(left,a)+' → '+phases(right,b))
   if(a.rev!==b.rev)notes.push('Object revision '+a.rev+' → '+b.rev)
   if(!notes.length&&a.modified!==b.modified)notes.push('STIX record updated')
   if(notes.length){status='Modified';detail=notes.join(' · ')}
  }
  if(status)rows.push({status,id,name:(b||a).name,detail})
 }
 return rows
}

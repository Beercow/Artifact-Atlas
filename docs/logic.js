'use strict'
const {groups,kape}=DB
const strengths=['Unmapped','Context','Supporting','Direct']
const base=DB.artifacts
const fields=['technique_id','artifact','strength','notes','path','parser','kape_targets','category','kape_modules']
const norm=x=>x.trim().toLowerCase()
const pair=(id,name)=>id+'|'+norm(name)
const findArtifact=(list,name)=>list.find(a=>norm(a.name)===norm(name))
const has=(obj,key)=>Object.hasOwn(obj,key)
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
let sharedRows=[],sharedIndex=new Map()
function loadShared(data){
 if(!Array.isArray(data))throw Error('Expected an array of mapping records.')
 for(const [i,row] of data.entries()){
  if(!row||typeof row!=='object'||Array.isArray(row)||Object.entries(row).some(([k,v])=>!fields.includes(k)||typeof v!=='string'))throw Error('Invalid field or value in record '+(i+1))
 }
 const checked=data.length?validate(data,[],true).rows:[]
 sharedRows=checked
 sharedIndex=new Map(checked.map(r=>[pair(r.technique_id,r.artifact),r]))
}
function proposal(selected){
 const merged=validate(selected,sharedRows).rows
 return merged.map(row=>Object.fromEntries(Object.entries(row).filter(([,v])=>v!=='')))
}
function validate(rows,previous=[],loading=false,catalog=base){
 const changes=new Map(previous.map(r=>[pair(r.technique_id,r.artifact),r])),seen=new Set()
 const names=new Map(catalog.map(a=>[norm(a.name),a.name]))
 let overwritten=0
 for(const [i,row] of rows.entries()){
  const fail=msg=>{throw Error('Record '+(i+1)+' · '+msg)}
  const r=Object.fromEntries(fields.map(k=>[k,String(row[k]??'').trim()]))
  r.technique_id=r.technique_id.toUpperCase()
  if(!knownIds.has(r.technique_id))fail('Expected a supported Windows technique ID. Received '+r.technique_id)
  if(!r.artifact||r.artifact.length>160)fail('Artifact name must be 1–160 characters.')
  if(fields.some(k=>r[k].length>3000))fail('Field exceeds 3,000 characters.')
  const score=strengths.findIndex(v=>norm(v)===norm(r.strength))
  if(score<1)fail('Use Direct, Supporting or Context.')
  r.strength=strengths[score]
  const existing=findArtifact(catalog,r.artifact)
  r.artifact=names.get(norm(r.artifact))||r.artifact
  names.set(norm(r.artifact),r.artifact)
  if(!existing&&!r.path)fail('Provide a path or channel for a new artifact.')
  if(r.category&&!groups.includes(r.category))fail('Unknown category. Use '+groups.join(', '))
  r.kape_targets=r.kape_targets.split(/[;\s]+/).filter(Boolean).join(' ')
  if(r.kape_targets)for(const k of r.kape_targets.split(' '))if(!has(kape,k))fail('Unknown KAPE target '+k+'. Leave blank for manual collection.')
  const namesOfModules=[...new Set(r.kape_modules.split(/[;\s]+/).filter(Boolean))]
  for(const name of namesOfModules)if(!has(DB.modules,name))fail('Unknown KAPE module '+name+'. Use a listed name without .mkape.')
  r.kape_modules=namesOfModules.join(';')
  if(!loading){
   // Keep a shared row's original identifier when overriding a translated pair.
   const active=resolveId(r.technique_id)
   if(active===r.technique_id){
    const matches=sharedRows.filter(x=>norm(x.artifact)===norm(r.artifact)&&resolveId(x.technique_id)===active)
    if(matches.length===1)r.technique_id=matches[0].technique_id
   }
  }
  const key=pair(r.technique_id,r.artifact)
  if(seen.has(key))fail('Repeated technique and artifact pair.')
  if(changes.has(key)||(!loading&&sharedIndex.has(key)))overwritten++
  seen.add(key);changes.set(key,r)
 }
 if(!rows.length)throw Error('No data records found.')
 return {rows:[...changes.values()],overwritten}
}
function model(custom){
 const artifacts=structuredClone(base), overrides=new Map()
 const rows=[...sharedRows,...custom]
 const ordered=rows.filter(r=>!has(tech,r.technique_id)).concat(rows.filter(r=>has(tech,r.technique_id)))
 const privateRows=new Set(custom)
 for(const r of [...ordered.filter(r=>!privateRows.has(r)),...ordered.filter(r=>privateRows.has(r))]){
  const active=resolveId(r.technique_id)
  if(!active)continue
  let a=findArtifact(artifacts,r.artifact)
  if(!a){
   a={name:r.artifact,path:r.path,parser:r.parser||'Manual review',k:r.kape_targets||'-',g:r.category?groups.indexOf(r.category):2,i:artifacts.length,modules:[],links:{},tiles:[],note:'Additional source. Check each mapping for specific guidance.'}
   artifacts.push(a)
  }
  a.links[active]=strengths.indexOf(r.strength)
  overrides.set(pair(active,a.name),r)
 }
 const links=[]
 for(const a of artifacts)for(const [id,score] of Object.entries(a.links)){
  const r=overrides.get(pair(id,a.name))
  const modules=r.kape_modules?r.kape_modules.split(';'):a.modules
  links.push({id,a,score,modules,sourceId:r.technique_id,custom:privateRows.has(r),note:r?.notes||a.note,path:r?.path||a.path,parser:r?.parser||a.parser,k:r?.kape_targets||a.k})
 }
 return {artifacts,links}
}
function parseCSV(text,columns=fields,required=fields.slice(0,3)){
 text=text.replace(/^\uFEFF/,'')
 let lines=[],row=[],s='',quoted=false,closed=false
 for(let i=0;i<=text.length;i++){
  let c=text[i]??'\n'
  if(quoted){
   if(c==='"'){if(text[i+1]==='"'){s+='"';i++}else{quoted=false;closed=true}}
   else s+=c
  }else if(c===','||c==='\r'||c==='\n'){
   row.push(s);s='';closed=false
   if(c!==','){if(row.some(v=>v.trim()))lines.push(row);row=[];if(c==='\r'&&text[i+1]==='\n')i++}
  }else if(c==='"'&&!s&&!closed)quoted=true
  else if(closed||c==='"')throw Error('Invalid quotation near record '+lines.length)
  else s+=c
 }
 if(quoted)throw Error('Unclosed quoted field.')
 const keys=(lines.shift()||[]).map(norm)
 if(!required.every(k=>keys.includes(k))||keys.some(k=>!columns.includes(k))||new Set(keys).size!==keys.length)throw Error('Use the template headers. Required columns are '+required.join(', '))
 return lines.map((row,i)=>{
  if(row.length!==keys.length)throw Error('Record '+(i+1)+' has the wrong number of columns.')
  return Object.fromEntries(keys.map((k,j)=>[k,row[j]]))
 })
}
function csv(rows,keys=fields){
 const quote=v=>'"'+String(v??'').replace(/^[\t\r\n ]*[=+@-]/,"'$&").replaceAll('"','""')+'"'
 return '\uFEFF'+[keys,...rows.map(r=>keys.map(k=>r[k]))].map(row=>row.map(quote).join(',')).join('\r\n')
}
function asRow(l){return {technique_id:l.id,artifact:l.a.name,strength:strengths[l.score],notes:l.note,path:l.path,parser:l.parser,kape_targets:l.k==='-'?'':l.k.replaceAll(' ',';'),category:groups[l.a.g],kape_modules:l.modules.join(';')}}
function recommend(chosen,links){
 const bySource=new Map(),targets=new Set(),modules=new Set(),missing=new Set(chosen)
 for(const l of links)if(chosen.has(l.id)){
  missing.delete(l.id)
  l.modules.forEach(name=>modules.add(name))
  const key=JSON.stringify([l.a.name,l.path,l.parser,l.k,l.modules])
  if(!bySource.has(key))bySource.set(key,{...l,items:[]})
  const entry=bySource.get(key);entry.items.push(l);entry.score=Math.max(entry.score,l.score)
  if(l.k!=='-')l.k.split(' ').forEach(k=>targets.add(k))
 }
 const list=[...bySource.values()].sort((a,b)=>b.score-a.score||b.items.length-a.items.length||a.a.name.localeCompare(b.a.name))
 return {list,modules:[...modules].sort(),targets:[...targets].sort(),missing:[...missing]}
}
function layer(visible,links,k){
 const entries=visible.map(id=>{
  const matches=links.filter(l=>l.id===id)
  return {techniqueID:id,...(k===''?{}:{tactic:RELEASES[version].slugs[k]}),score:matches.length,color:['#f1f4f7','#e2f3f1','#a5dfd5','#50bfae','#08786f'][Math.min(4,Math.ceil(matches.length/2))],comment:matches.map(l=>strengths[l.score]+' · '+l.a.name+' — '+l.path+' · '+l.note).join('\n')||'No mapping in this view.'}
 })
 for(const id of new Set(visible.filter(t=>t.includes('.')).map(t=>t.split('.')[0]))){
  let parent=entries.find(e=>e.techniqueID===id)
  if(parent)parent.showSubtechniques=true
  else entries.push({techniqueID:id,showSubtechniques:true})
 }
 return {name:'Windows DFIR | Artifact Atlas v'+version,domain:'enterprise-attack',versions:{attack:version.split('.')[0],navigator:'4.9.1',layer:'4.5'},description:'Enterprise ATT&CK v'+version+' · Artifact counts for this view. A zero means no matching leads in this view.',filters:{platforms:['Windows']},techniques:entries}
}

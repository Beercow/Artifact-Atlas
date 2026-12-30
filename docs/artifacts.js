'use strict'
const artFields=['name','category','locations','description','parser','kape_targets','kape_modules','references','tiles']
const artLists=['locations','references','kape_targets','kape_modules','tiles']
let publishedArts=[],edits=[]
function validateArts(raw){
 if(!Array.isArray(raw)||!raw.length)throw Error('Expected an array of artifacts.')
 const seen=new Set()
 return raw.map((row,i)=>{
  function fail(msg){throw Error('Artifact '+(i+1)+' · '+msg)}
  if(!row||typeof row!=='object'||Array.isArray(row)||Object.keys(row).some(k=>!artFields.includes(k)))fail('Unknown field. Use the artifact template.')
  const result={}
  for(const f of artFields){
   const v=row[f]??(artLists.includes(f)?[]:'')
   if(artLists.includes(f)){
    if(!Array.isArray(v)||v.some(x=>f==='tiles'?(!Number.isInteger(x)||x<1||x>132):typeof x!=='string'||x.length>3000))fail('Invalid list in '+f)
    result[f]=[...new Set(f==='tiles'?v:v.map(x=>x.trim()).filter(Boolean))]
   }else{
    if(typeof v!=='string'||v.length>5000)fail('Invalid '+f)
    result[f]=v.trim()
   }
  }
  const {name,category,locations,kape_targets,kape_modules,references}=result
  if(!name||name.length>160||/[\r\n]/.test(name))fail('Provide a name of up to 160 characters.')
  if(seen.has(norm(name)))fail('Repeated name '+name)
  seen.add(norm(name))
  if(!groups.includes(category))fail('Unknown category for '+name)
  if(!locations.length)fail('Add at least one path or channel.')
  for(const t of kape_targets)if(!has(kape,t))fail('Unknown target '+t)
  for(const m of kape_modules)if(!has(DB.modules,m))fail('Unknown module '+m)
  for(const url of references){
   let u
   try{u=new URL(url)}catch{fail('Invalid reference URL')}
   if(!['http:','https:'].includes(u.protocol)||u.username||u.password)fail('Use HTTP or HTTPS references without credentials.')
  }
  return result
 })
}
function mergeArts(existing,updates){
 const map=new Map(existing.map(a=>[norm(a.name),a]))
 for(const row of updates){
  const key=norm(row.name)
  map.set(key,{...row,name:map.get(key)?.name||row.name})
 }
 return [...map.values()]
}
function catalogFor(changes){
 return mergeArts(publishedArts,changes).map((a,i)=>({
  i,name:a.name,g:groups.indexOf(a.category),locations:a.locations,path:a.locations.join('\n'),note:a.description,
  parser:a.parser||'Manual review',k:a.kape_targets.join(' ')||'-',modules:a.kape_modules,references:a.references,tiles:a.tiles,links:{}
 }))
}
function installCatalog(raw,targets,modules){
 for(const [items,dir,suffix,store] of [[targets,'Targets','.tkape',kape],[modules,'Modules','.mkape',DB.modules]]){
  if(!items||Array.isArray(items)||typeof items!=='object')throw Error('Invalid '+dir+' index')
  for(const [name,item] of Object.entries(items)){
   const path=dir==='Targets'?item:item?.path
   if(!name||/[\s;/\\]/.test(name)||name==='__proto__'||typeof path!=='string'||!path.startsWith(dir+'/')||path.includes('..')||!path.endsWith('/'+name+suffix))throw Error('Invalid '+dir+' definition '+name)
   if(dir==='Modules'&&(typeof item.info!=='string'||typeof item.exe!=='string'))throw Error('Invalid module metadata for '+name)
  }
  for(const k of Object.keys(store))delete store[k]
  Object.assign(store,items)
 }
 publishedArts=validateArts(raw)
 base.splice(0,base.length,...catalogFor([]))
}
function artCSV(rows){
 return csv(rows.map(a=>({...a,...Object.fromEntries(artLists.map(k=>[k,a[k].join(k==='locations'||k==='references'?'\n':';')]))})),artFields)
}
function parseArts(text,json){
 if(json)return validateArts(JSON.parse(text.replace(/^\uFEFF/,'')))
 const rows=parseCSV(text,artFields,['name','category','locations'])
 for(const row of rows){
  for(const k of artLists){
   const values=(row[k]||'').split(k==='locations'||k==='references'?/\r?\n/:/;/).map(x=>x.trim()).filter(Boolean)
   row[k]=k==='tiles'?values.map(Number):values
  }
 }
 return validateArts(rows)
}
function artRecord(a){
 return {name:a.name,category:groups[a.g],locations:a.locations||[a.path],description:a.note,parser:a.parser,kape_targets:a.k==='-'?[]:a.k.split(' '),kape_modules:a.modules,references:a.references||[],tiles:a.tiles}
}

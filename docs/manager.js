'use strict'
function artRefs(a){
 return (a.references||[]).map(url=>'<a class=ref target="_blank" rel="noopener noreferrer" href="'+safe(url)+'">'+safe(url)+' ↗</a>').join('')
}
function artLocations(l){
 return (l.locations||[l.path]).map(path=>'<code>'+safe(path)+'</code>').join('')
}
function persistArtifacts(changes,rows=custom){
 const checked=changes.length?validateArts(changes):[]
 const catalog=catalogFor(checked)
 const verified=rows.length?validate(rows,[],true,catalog).rows:[]
 localStorage.setItem(key,JSON.stringify({rows:verified,ids:[...storedSelection],artifactEdits:checked}))
 edits=checked
 base.splice(0,base.length,...catalog)
 custom=verified
 ;({artifacts,links}=model(custom))
}
function allRecords(){
 return artifacts.map(artRecord)
}
function jsonDownload(file,items){
 download(file,JSON.stringify(items,null,2)+'\n','application/json')
}
const artView={query:'',status:'',group:''}
function renderLibrary(){
 const missing=artifacts.filter(a=>!Object.keys(a.links).length).length
 $('summary').textContent=artifacts.length+' sources · '+missing+' unmapped in v'+version+' · '+edits.length+' local artifact edits'
 $('exportBtn').disabled=false
 $('exportBtn').textContent='↓ Export artifacts'
 $('workbench').innerHTML='<div class="row libraryTop"><div class=actions><button id=addArt class=primary>+ Add artifact</button><button id=importArt>Import JSON or CSV</button><button id=publishArt>Prepare for GitHub</button></div><span class=muted>Edits stay in this browser until you publish them.</span></div>'+
 '<div class=tools><input id=artSearch type=search aria-label="Search catalog" placeholder="Search names, paths, parsers or KAPE definitions"><select id=artCategory aria-label="Category"><option value="">All categories</option>'+groups.map(g=>'<option>'+safe(g)+'</option>').join('')+'</select><select id=artStatus aria-label="Mapping status"><option value="">All artifacts</option><option>Mapped</option><option>Unmapped</option><option>Local edits</option></select><button id=artReset>Reset</button></div><div id=artResults class=muted></div><div id=artTable></div>'
 for(const [id,k] of [['artSearch','query'],['artStatus','status'],['artCategory','group']]){
  $(id).value=artView[k]
  $(id).oninput=()=>{artView[k]=$(id).value;drawLibrary()}
 }
 $('artReset').onclick=()=>{Object.assign(artView,{query:'',group:'',status:''});renderLibrary()}
 $('addArt').onclick=()=>editArtifact()
 $('importArt').onclick=importArtifacts
 $('publishArt').onclick=()=>exportArtifacts(true)
 $('artTable').onclick=e=>{
  const d=e.target.closest('button')?.dataset
  if(!d)return
  if(d.editart!==undefined)editArtifact(artifacts[+d.editart])
  if(d.viewart!==undefined){
   filters.forEach(id=>$(id).value='')
   focusKey='a'+d.viewart;mode='catalog';refresh()
   if(innerWidth<=960)$('detail').scrollIntoView()
  }
 }
 drawLibrary()
}
function drawLibrary(){
 const list=artifacts.filter(a=>{
  const n=Object.keys(a.links).length
  return (!artView.group||groups[a.g]===artView.group)&&
   (artView.status==='Mapped'?n:artView.status==='Unmapped'?!n:artView.status==='Local edits'?findArtifact(edits,a.name):true)&&
   norm([a.name,a.path,a.note,a.parser,a.k,...a.modules,...Object.keys(a.links),...(a.references||[])].join(' ')).includes(norm(artView.query))
 }).sort((a,b)=>a.name.localeCompare(b.name))
 $('artResults').textContent=list.length+' of '+artifacts.length+' artifacts'
 $('artTable').innerHTML=list.map(a=>{
  const count=Object.keys(a.links).length
  return '<div class=artLine><div><button class=artName data-viewart="'+a.i+'">'+dot(a)+' '+safe(a.name)+'</button> '+(findArtifact(edits,a.name)?'<span class="badge s2">Local</span>':'')+'<div class=muted>'+safe(groups[a.g])+' · '+(a.locations?.length||1)+' location(s)</div></div><span class=artParser>'+safe(a.parser)+'</span><span class="badge '+(count?'s2':'s1')+'">'+(count?count+' techniques':'Unmapped')+'</span><button data-editart="'+a.i+'" class=small>Edit</button></div>'
 }).join('')||'<p>No matching artifacts.</p>'
}
function pickList(field,title,names,selected){
 return '<details class=picker><summary>'+title+' · <span id="'+field+'Count">'+selected.length+'</span> selected</summary><input type=search id="'+field+'Find" placeholder="Filter '+title+'" aria-label="Filter '+title+'"><div class=choiceList id="'+field+'List">'+names.sort((a,b)=>Number(selected.includes(b))-Number(selected.includes(a))||a.localeCompare(b)).map(name=>'<label><input type=checkbox name="'+field+'" value="'+safe(name)+'" '+(selected.includes(name)?'checked':'')+'>'+safe(name)+'</label>').join('')+'</div></details>'
}
function wirePicker(field){
 const list=$(field+'List')
 $(field+'Find').oninput=e=>{
  const q=norm(e.target.value)
  for(const el of list.children)el.hidden=!norm(el.textContent).includes(q)
 }
 list.onchange=()=>$(field+'Count').textContent=list.querySelectorAll(':checked').length
}
function linkRow(id='',score=2){
 return '<div class=artLink><input aria-label="Technique ID" list=artTech placeholder="T1059.001" value="'+safe(id)+'" '+(id?'readonly':'')+'><select aria-label="Evidence strength">'+strengths.slice(1).map((s,i)=>'<option '+(score===i+1?'selected':'')+'>'+s+'</option>').join('')+'</select><span class=muted></span>'+(id?'':'<button type=button class=small aria-label="Remove new technique">×</button>')+'</div>'
}
function editArtifact(a){
 const record=a?artRecord(a):{name:'',category:groups[2],locations:[],description:'',parser:'',references:[],kape_targets:[],kape_modules:[],tiles:[]}
 const current=links.filter(l=>l.a===a)
 const local=findArtifact(edits,record.name)
 const published=findArtifact(publishedArts,record.name)
 dialog(a?'Edit artifact':'Add artifact','<form id=artForm><div class=row><label>Artifact name<input name=title required maxlength=160 '+(a?'readonly':'')+' value="'+safe(record.name)+'"></label><label>Category<select name=category>'+groups.map(g=>'<option '+(record.category===g?'selected':'')+'>'+safe(g)+'</option>').join('')+'</select></label></div>'+
 (a?'<p>The name identifies this artifact across mappings. Edit its details below.</p>':'')+
 '<label>Locations · one path or channel per line<textarea required name=locations rows=3 placeholder="Windows 11 — %LOCALAPPDATA%\\Example\\History">'+safe(record.locations.join('\n'))+'</textarea></label><label>Description and interpretation<textarea name=description rows=3>'+safe(record.description)+'</textarea></label><label>Recommended parser or review method<input name=parser value="'+safe(record.parser)+'"></label><label>References · one web URL per line<textarea rows=2 name=references placeholder="https://…">'+safe(record.references.join('\n'))+'</textarea></label>'+
 pickList('kape_targets','KAPE targets',Object.keys(kape),record.kape_targets)+pickList('kape_modules','KAPE modules',Object.keys(DB.modules),record.kape_modules)+
 '<div class=row><b>ATT&CK v'+version+' · optional</b><button type=button class=small id=moreLinks>+ Technique</button></div><p>Choose the evidence strength for each technique. You can save without a mapping. Use Mappings & CSV for per-link overrides and notes.</p><datalist id=artTech>'+ids.map(id=>'<option value="'+id+'">'+safe(tech[id].name)+'</option>').join('')+'</datalist><div id=artLinks>'+current.map(l=>linkRow(l.id,l.score)).join('')+'</div><div class=actions><button class=primary>Save artifact</button><button id=cancelArt type=button>Cancel</button>'+(local?'<button type=button id=undoArt>'+(published?'Restore shared details':'Remove local artifact')+'</button>':'')+'</div></form>')
 wirePicker('kape_targets');wirePicker('kape_modules')
 const form=$('artForm'),area=$('artLinks')
 function hints(){
  for(const row of area.children){
   const id=row.querySelector('input').value.toUpperCase().trim()
   row.querySelector('span').textContent=tech[id]?.name||(id?'Unknown ID':'Enter an ID')
  }
 }
 hints()
 area.oninput=hints
 area.onclick=e=>{if(e.target.tagName==='BUTTON')e.target.parentElement.remove()}
 $('moreLinks').onclick=()=>{area.insertAdjacentHTML('beforeend',linkRow());hints();area.lastElementChild.querySelector('input').focus()}
 $('cancelArt').onclick=()=>modal.close()
 const fail=err=>{$('message').textContent=err.message;$('message').scrollIntoView({block:'nearest'})}
 if(local)$('undoArt').onclick=()=>{
  const same=r=>norm(r.artifact)===norm(record.name)
  const removeLinks=!published&&!sharedRows.some(same)
  if(!confirm(published?'Restore shared artifact details? Separate mapping overrides will remain.':'Remove this local artifact and its local-only links? Shared mappings will remain.'))return
  try{
   persistArtifacts(edits.filter(x=>x!==local),removeLinks?custom.filter(r=>!same(r)):custom)
   modal.close();render();notify('Local artifact edit removed.')
  }catch(err){fail(err)}
 }
 form.onsubmit=e=>{
  e.preventDefault()
  try{
   const f=new FormData(form),lines=k=>f.get(k).split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
   const [entry]=validateArts([{name:f.get('title'),category:f.get('category'),locations:lines('locations'),description:f.get('description'),parser:f.get('parser'),references:lines('references'),kape_targets:f.getAll('kape_targets'),kape_modules:f.getAll('kape_modules'),tiles:record.tiles}])
   if(!a&&findArtifact(artifacts,entry.name))throw Error('That name is in use. Edit the existing artifact.')
   const changes=mergeArts(edits,[entry]),updates=[],seen=new Set()
   for(const row of area.children){
    const id=row.querySelector('input').value.trim().toUpperCase(),strength=row.querySelector('select').value
    if(!has(tech,id)||seen.has(id))throw Error('Choose distinct technique IDs in this release.')
    seen.add(id)
    const l=current.find(x=>x.id===id)
    if(l&&strength===strengths[l.score])continue
    const prev=l&&[...custom,...sharedRows].find(x=>pair(x.technique_id,x.artifact)===pair(l.sourceId,entry.name))
    updates.push({...prev,technique_id:l?.sourceId||id,artifact:entry.name,strength})
   }
   const rows=updates.length?validate(updates,custom,true,catalogFor(changes)).rows:custom
   persistArtifacts(changes,rows)
   modal.close()
   if(mode==='library')Object.assign(artView,{query:entry.name,group:'',status:''})
   render();notify('Saved '+entry.name+' locally.')
  }catch(err){fail(err)}
 }
}
function importArtifacts(){
 dialog('Import artifacts','<p>Use a JSON array or UTF-8 CSV. Name, category and locations are required. Put multiple paths and references on separate lines in a quoted CSV cell. Separate KAPE names with semicolons.</p><button class=small id=artSample>Download CSV template</button><input id=artUpload type=file accept=".json,.csv" aria-label="Artifact file"><div id=artPreview></div><p>This updates artifact details only. Import separate technique mappings through Mappings & CSV.</p>')
 $('artSample').onclick=()=>download('Artifact-template.csv',artCSV([{name:'Sample application history',category:'Databases',locations:['%LOCALAPPDATA%\\Example\\History','%APPDATA%\\Example\\History'],description:'Replace this sample row.',parser:'SQLite viewer',references:[],kape_targets:[],kape_modules:[],tiles:[]}]))
 $('artUpload').onchange=async e=>{
  const file=e.target.files[0],preview=$('artPreview')
  preview.textContent='';$('message').textContent=''
  if(!file)return
  try{
   if(file.size>5000000)throw Error('Choose a file under 5 MB.')
   const incoming=parseArts(await file.text(),/\.json$/i.test(file.name))
   if(e.target.files[0]!==file)return
   const n=incoming.filter(r=>findArtifact(artifacts,r.name)).length
   preview.innerHTML='<p>'+incoming.length+' valid records · '+n+' existing details will be replaced in this browser. Omitted optional fields will be cleared.</p><div class=choiceList>'+incoming.map(r=>'<p>'+safe(r.name)+'</p>').join('')+'</div><button class=primary id=artApply>Apply import</button>'
   $('artApply').onclick=()=>{
    try{
     persistArtifacts(mergeArts(edits,incoming))
     Object.assign(artView,{query:'',group:'',status:''})
     modal.close();render();notify('Imported '+incoming.length+' artifacts.')
    }catch(err){$('message').textContent=err.message}
   }
  }catch(err){preview.textContent='Nothing imported. '+err.message}
 }
}
function exportArtifacts(publish){
 if(!publish){
  dialog('Export artifacts','<p>Download all artifact details, including local changes and unmapped artifacts. Export mappings separately through Mappings & CSV.</p><div class=actions><button id=artJSON>All artifacts JSON</button><button id=artCSV>All artifacts CSV</button></div><p>For a public update, use Prepare for GitHub to choose which edits to include.</p>')
  $('artJSON').onclick=()=>jsonDownload('Artifact-catalog.json',allRecords())
  $('artCSV').onclick=()=>download('Artifact-catalog.csv',artCSV(allRecords()))
  return
 }
 dialog('Prepare for GitHub','<p>Choose local edits to merge into the latest loaded shared catalogs. Check notes, paths and URLs for case data before sharing. Unchecked local changes are excluded. This does not upload anything.</p><div class=choiceList id=shareArts>'+edits.map((a,i)=>'<label><input type=checkbox value="'+i+'">'+safe(a.name)+'</label>').join('')+'</div><div class=actions><button id=artProposal disabled>Download artifacts.json</button><button id=mapProposal disabled>Download mappings.json</button></div><p id=shareInfo></p><p>Commit artifacts.json to docs. If you changed mappings too, review and commit both files together. The separate mapping download includes every local mapping for the checked artifacts.</p>')
 function selected(){return Array.from($('shareArts').querySelectorAll(':checked'),box=>edits[+box.value])}
 function related(){const chosen=selected();return custom.filter(r=>findArtifact(chosen,r.artifact))}
 $('shareArts').onchange=()=>{
  $('artProposal').disabled=!selected().length
  $('mapProposal').disabled=!related().length
  $('shareInfo').textContent=edits.length?selected().length+' artifact edits and '+related().length+' local mappings selected.':'No local artifact edits to share.'
 }
 $('shareArts').onchange()
 $('artProposal').onclick=()=>jsonDownload('artifacts.json',mergeArts(publishedArts,selected()))
 $('mapProposal').onclick=()=>jsonDownload('mappings.json',proposal(related()))
}

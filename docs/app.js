'use strict'
const $=id=>document.getElementById(id),board=$('board'),modal=$('modal')
const colors=['#478c65','#e2ac22','#8eaf3e','#359ecb','#9969c6','#de7936']
const dot=a=>'<i class=dot style="background:'+colors[a.g]+'"></i>'
const badge=n=>'<span class="badge s'+n+'">'+strengths[n]+'</span>'
const label=id=>safe(id+' · '+tech[id].name)
const key='atlas-18.1-v1'
let storedSelection=new Set(),custom=[],chosen=new Set(),mode='matrix',focusKey='T1059.001',visible=[],sources=[],shown=[],timeout
function notify(msg){$('notice').hidden=false;$('notice').textContent=msg;clearTimeout(timeout);timeout=setTimeout(()=>$('notice').hidden=true,4500)}
try{
 let saved=JSON.parse(localStorage.getItem(key)||'{}')
 if(saved.artifactEdits?.length){
  edits=validateArts(saved.artifactEdits)
  base.splice(0,base.length,...catalogFor(edits))
 }
 if(saved.rows?.length)custom=validate(saved.rows,[],true).rows
 storedSelection=new Set((saved.ids||[]).filter(id=>knownIds.has(id)))
 projectSelection()
}catch{notify('Could not restore local data. Check browser storage.')}
let {artifacts,links}=model(custom)
function save(rows=custom){
 localStorage.setItem(key,JSON.stringify({rows,ids:[...storedSelection],artifactEdits:edits}))
 custom=rows
 ;({artifacts,links}=model(custom))
}
function download(name,data,type='text/csv;charset=utf-8'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
for(const [id,list] of [['group',groups],['tactic',tactics]])list.forEach((x,i)=>$(id).add(new Option(x,i)))
function matches(){
 const g=$('group').value,k=$('tactic').value,q=norm($('q').value),r=$('rating').value,c=$('coverage').value
 const tmatch=id=>norm(id+' '+tech[id].name).includes(q)
 const amatch=a=>norm([a.name,a.path,groups[a.g],a.parser,a.k].join(' ')).includes(q)
 const allowed=id=>(k===''||tech[id].t.includes(+k))&&(c!=='Selected'||chosen.has(id))
 const mapped=new Set(links.map(l=>l.id))
 shown=links.filter(l=>allowed(l.id)&&(g===''||l.a.g===+g)&&(!r||+r===l.score)&&(c!=='Custom'||l.custom)&&c!=='Unmapped'&&(tmatch(l.id)||amatch(l.a)||norm(l.path+' '+l.parser+' '+l.k+' '+l.modules.join(' ')).includes(q)))
 const found=new Set(shown.map(l=>l.id))
 visible=ids.filter(id=>found.has(id)||(!mapped.has(id)&&!g&&!r&&!['Mapped','Custom'].includes(c)&&allowed(id)&&tmatch(id)))
 const listed=new Set(shown.map(l=>l.a.i))
 sources=artifacts.filter(a=>listed.has(a.i)||(mode==='catalog'&&!Object.keys(a.links).length&&!k&&!r&&(!g||a.g===+g)&&(!c||c==='Unmapped'||(c==='Custom'&&findArtifact(edits,a.name)))&&amatch(a))).sort((a,b)=>a.name.localeCompare(b.name))
}
function checkbox(id){return '<input type=checkbox data-pick="'+id+'" aria-label="Collect '+id+'" '+(chosen.has(id)?'checked':'')+'>'}
function card(id){
 const n=shown.filter(l=>l.id===id).length
 return '<div class=tile><button class="card c'+Math.min(4,Math.ceil(n/2))+'" data-key="'+id+'"><small>'+id+'<b>'+n+'</b></small>'+safe(tech[id].name)+'</button>'+checkbox(id)+'</div>'
}
function render(){
 releaseSummary()
 const m=mode==='matrix',plan=mode==='plan'
 for(const id of ['matrix','catalog','library','plan'])$(id).className=mode===id?'on':''
 $('total').textContent=chosen.size
 const managing=mode==='library'
 $('workbench').hidden=!managing
 $('planner').hidden=!plan
 document.querySelector('.layout').hidden=plan||managing
 document.querySelector('.tools').hidden=plan||managing
 document.querySelector('h1').textContent=plan?'Collection plan':m?'Windows artifact matrix':'Windows artifact catalog'
 $('exportBtn').textContent=plan?'↓  Plan CSV':'↓  Export layer'
 if(managing){document.querySelector('h1').textContent='Artifact Manager';return renderLibrary()}
 if(plan)return renderPlan()
 matches()
 $('summary').textContent=sources.length+' artifacts  ·  '+visible.length+' of '+ids.length+' techniques  ·  '+new Set(shown.map(l=>l.id)).size+' mapped  ·  '+shown.length+' links  ·  ATT&CK v'+version
 $('count').textContent=m?'Technique coverage':'Artifacts · counts by technique'
 for(let id of ['legend','prev','next'])$(id).style.display=m?'':'none'
 board.className=m?'board':'board catalog'
 const active=new Set(shown.map(l=>l.id))
 board.innerHTML=m?tactics.map((name,i)=>{
  let list=visible.filter(id=>tech[id].t.includes(i)).sort((a,b)=>Number(active.has(b))-Number(active.has(a))||tech[a].name.localeCompare(tech[b].name))
  return !list.length||$('tactic').value!==''&&+$('tactic').value!==i?'':'<div class=col><h3>'+name+' <small>'+list.length+'</small></h3>'+list.map(card).join('')+'</div>'
 }).join(''):sources.map(a=>'<button class=card data-key="a'+a.i+'"><small>'+dot(a)+groups[a.g]+'<b>'+shown.filter(l=>l.a===a).length+'</b></small>'+safe(a.name)+'</button>').join('')
 $('exportBtn').disabled=!visible.length
 if(!board.children.length){board.innerHTML='<p>'+(m?'No matches. Try resetting filters.':'No matching artifacts. Try resetting the filters.')+'</p>';$('detail').innerHTML='No mapping selected.';return}
 if(m&&!visible.includes(focusKey)||!m&&!sources.some(a=>'a'+a.i===focusKey))focusKey=board.querySelector('button').dataset.key
 show(focusKey)
}
function targets(k){
 return k==='-'?'Manual / separate acquisition':k.split(' ').map(t=>'<a target="_blank" rel="noopener" href="https://github.com/EricZimmerman/KapeFiles/blob/'+DB.revision+'/'+kape[t].split('/').map(encodeURIComponent).join('/')+'">'+safe(t)+' ↗</a>').join(' · ')
}
function moduleLinks(names){
 if(!names.length)return '<span class=muted>No verified module match. Review manually.</span>'
 return names.map(name=>{
  const m=DB.modules[name]
  const url='https://github.com/EricZimmerman/KapeFiles/blob/'+DB.revision+'/'+m.path.split('/').map(encodeURIComponent).join('/')
  return '<div class=module><a href="'+url+'" target="_blank" rel="noopener">'+safe(name)+' ↗</a><br><span class=muted>'+safe(m.exe)+'</span><br>'+safe(m.info)+'</div>'
 }).join('')
}
function meta(l){return artLocations(l)+'<div class=meta><strong>KAPE targets · collection</strong><br>'+targets(l.k)+'<br><strong>KAPE modules · processing</strong>'+moduleLinks(l.modules)+'<br><strong>Parser / review</strong><br>'+safe(l.parser)+artRefs(l.a||l)+'</div>'}
function show(key){
 focusKey=key
 const m=has(tech,key),a=m?null:artifacts[+key.slice(1)],x=m?tech[key]:a
 const list=shown.filter(l=>m?l.id===key:l.a===a).sort((a,b)=>b.score-a.score)
 board.querySelectorAll('.card').forEach(b=>b.classList.toggle('selected',b.dataset.key===key))
 $('detail').innerHTML='<div class=row><span class=label>'+(m?key:dot(a)+' '+groups[a.g])+'</span>'+(m?'<a target="_blank" rel="noopener" href="https://attack.mitre.org/versions/v'+version.split('.')[0]+'/techniques/'+key.replace('.','/')+'/">ATT&CK ↗</a>':a.tiles.length?'<span class=muted>Mind map · row '+Math.ceil(a.tiles[0]/12)+' / col '+((a.tiles[0]-1)%12+1)+'</span>':'')+'</div><h2>'+safe(x.name)+'</h2>'+(m?'<p>'+x.t.map(i=>tactics[i]).join(' · ')+'</p><p>'+safe(x.tip)+'</p>':meta({...a,modules:[...new Set(list.flatMap(l=>l.modules))]})+'<p>'+safe(a.note)+'</p>')+
 '<div class=actions>'+(!m?'<button class=primary id=editSource>Edit artifact</button>':'')+(m?'<button class=primary data-toggle="'+key+'">'+(chosen.has(key)?'Remove from plan':'+ Add to plan')+'</button>':'')+'<button data-add="'+key+'">+ Mapping</button></div><h3>'+(m?'Related artifacts':'Related techniques')+' ('+list.length+')</h3>'+
 (list.length?list.map(l=>'<button class=link data-key="'+(m?'a'+l.a.i:l.id)+'">'+(m?dot(l.a):'')+'<span>'+safe(m?l.a.name:tech[l.id].name)+'<small>'+safe(m?groups[l.a.g]:l.id)+(l.sourceId!==l.id?' · from '+l.sourceId:'')+(l.custom?' · custom':'')+'</small></span>'+badge(l.score)+'</button>'+(l.custom||l.modules.join(';')!==l.a.modules.join(';')?'<details><summary>Mapping guidance</summary>'+meta(l)+'<p>'+safe(l.note)+'</p>'+(l.custom?'<button class=small data-edit="'+custom.findIndex(r=>pair(r.technique_id,r.artifact)===pair(l.sourceId,l.a.name))+'">Edit mapping</button>':'')+'</details>':'')).join(''):m?'<p>No artifact mapped yet. Add a mapping or include this gap in your plan.</p>':'<p>No technique assigned in this release. Use + Mapping when ready.</p>')
 if(!m)$('editSource').onclick=()=>editArtifact(a)
 $('detail').scrollTop=0
}
function toggle(id){
 if(chosen.has(id)){
  for(const raw of storedSelection)if(resolveId(raw)===id)storedSelection.delete(raw)
 }else storedSelection.add(id)
 projectSelection()
 try{save()}catch{notify('Plan changed in this tab only. Storage unavailable.')}
 if(mode==='plan'||$('coverage').value==='Selected')render()
 else{
  $('total').textContent=chosen.size
  document.querySelectorAll('[data-pick="'+id+'"]').forEach(e=>e.checked=chosen.has(id))
  if(focusKey===id)show(id)
 }
}
function refresh(){render();board.scrollTo(0,0)}
for(let id of ['matrix','catalog','library','plan'])$(id).onclick=()=>{mode=id;refresh()}
const filters=['q','group','tactic','coverage','rating']
$('reset').onclick=()=>{filters.forEach(id=>$(id).value='');focusKey='T1059.001';refresh()}
for(let id of filters)$(id).oninput=refresh
for(let id of ['prev','next'])$(id).onclick=()=>board.scrollBy({left:(id==='prev'?-1:1)*Math.max(189,Math.floor(board.clientWidth/189)*189),behavior:'smooth'})
document.addEventListener('change',e=>{if(e.target.dataset.pick)toggle(e.target.dataset.pick)})
document.addEventListener('click',e=>{
 const d=e.target.closest('button')?.dataset
 if(!d)return
 if(d.key){show(d.key);if(innerWidth<=960)$('detail').scrollIntoView({block:'start'})}
 if(d.toggle)toggle(d.toggle)
 if(d.add)editor(d.add)
 if(d.edit!==undefined)editor('',+d.edit)
})
function renderPlan(){
 const {list,targets:ks,modules:ms,missing}=recommend(chosen,links)
 $('summary').textContent=chosen.size+' selected  ·  ATT&CK v'+version+'  ·  '+list.length+' sources  ·  '+ks.length+' targets  ·  '+ms.length+' modules  ·  '+missing.length+' unmapped'
 $('exportBtn').disabled=!chosen.size
 $('planner').innerHTML=!chosen.size?'<h2>Choose techniques to investigate</h2><p>Check one or more boxes in the matrix. Your plan will group shared sources and flag gaps.</p><button class=primary id=browse>Browse matrix</button>':
 '<div class=row><b>Selected techniques</b><button class=small id=clear>Clear selection</button></div><div class=actions>'+[...chosen].map(id=>'<button class=chip data-toggle="'+id+'">'+label(id)+' ×</button>').join('')+'</div><p>All mappings for these techniques are included, regardless of view filters. Sources are ranked by strongest link, then number of selected techniques served.</p>'+
 (missing.length?'<p class=warning>Manual research needed for '+missing.map(label).join(', ')+'. No artifact is mapped.</p>':'')+
 (ks.length?'<h3>KAPE target shortlist</h3><p>Review target definitions before use. Choose applicable products only. Some targets include unrelated or sensitive files, and others capture only part of a source.</p><code>'+safe(ks.join(', '))+'</code><button class=small id=targetFile>↓ Target list (.txt)</button>':'')+
 (list.length?'<h3>KAPE modules · processing</h3><p>These suggestions process collected data. Check each definition, required tools and input paths. Some modules cover only part of a source.</p>'+(ms.length?'<div class=moduleGrid>'+moduleLinks(ms)+'</div><button class=small id=moduleFile>↓ Module list (.txt)</button>':'<p>No verified module matches. See manual review guidance below.</p>'):'')+
 (list.length?'<h3>Recommended sources</h3><p>Preserve volatile data first when in scope. Collect matching database journals and hive logs. Manual items and target limitations appear below.</p>':'')+
 list.map((l,i)=>'<details '+(i===0?'open':'')+'><summary>'+badge(l.score)+' '+safe(l.a.name)+' <span class=muted> · '+(l.k==='-'?'Manual':safe(l.k))+'</span></summary>'+meta(l)+l.items.map(x=>'<p>'+badge(x.score)+' '+label(x.id)+'<br>'+safe(x.note)+'</p>').join('')+'</details>').join('')
 if($('browse'))$('browse').onclick=()=>$('matrix').click()
 if($('clear'))$('clear').onclick=()=>{if(confirm('Clear this collection plan?')){storedSelection.clear();chosen.clear();try{save()}catch{notify('Storage unavailable.')}render()}}
 if($('moduleFile'))$('moduleFile').onclick=()=>download('KAPE-modules.txt',ms.join('\r\n'),'text/plain')
 if($('targetFile'))$('targetFile').onclick=()=>download('KAPE-candidates.txt',ks.join('\r\n'),'text/plain')
}
$('exportBtn').onclick=()=>{
 if(mode==='library')return exportArtifacts(false)
 if(mode!=='plan')return download('Windows-DFIR-v'+version+'-layer.json',JSON.stringify(layer(visible,shown,$('tactic').value),null,2),'application/json')
 const {list,missing}=recommend(chosen,links)
 const rows=list.flatMap((l,i)=>l.items.map(x=>({...asRow(x),priority:i+1,technique:tech[x.id].name,collection:x.k==='-'?'Manual':'Review targets'})))
 for(const id of missing)rows.push({technique_id:id,technique:tech[id].name,collection:'Unmapped – research required'})
 download('Collection-plan-v'+version+'.csv',csv(rows.map(r=>({attack_version:version,...r})),['attack_version','priority','technique_id','technique','collection',...fields.slice(1)]))
}
function dialog(title,html){
 $('title').textContent=title;$('body').innerHTML=html;$('message').textContent=''
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('close').onclick=()=>modal.close()
const info='<p>'+badge(3)+' A matching record can document the core action, such as registering a scheduled task.</p><p>'+badge(2)+' Relevant activity or configuration needs corroborating evidence to show the behavior.</p><p>'+badge(1)+' A clue to presence, timing or opportunity. Look for independent evidence.</p><p>Ratings describe the potential value of a relevant record. They do not measure malicious intent. Parent and sub-technique mappings are independent. Zero means no catalog link, not an absence of possible evidence.</p>'
$('guide').onclick=()=>dialog('Evidence strength',info+'<p>The starter catalog includes all 132 mind map tiles and 11 additional sources. The matrix uses active Enterprise ATT&CK v'+version+' techniques tagged Windows. Scores count linked artifacts. Layer exports follow the current filters. Collection plans use all links for your selection.</p>')
function commit(rows){
 save(rows)
 modal.close();render()
 notify('Saved '+rows.length+' custom mapping'+(rows.length===1?'':'s')+' in this browser.')
}
function editor(key='',index=-1){
 const r=custom[index]||{}, id=r.technique_id||(has(tech,key)?key:''),name=r.artifact||(key.startsWith('a')?artifacts[+key.slice(1)].name:'')
 dialog(index<0?'Add or override a mapping':'Edit mapping','<form id=editForm><label>Technique ID<input name=technique_id required list=techList autocomplete=off placeholder="T1059.001" value="'+safe(id)+'" '+(index>=0?'readonly':'')+'></label><datalist id=techList>'+ids.map(t=>'<option value="'+t+'">'+safe(tech[t].name)+'</option>').join('')+'</datalist><label>Existing or new artifact<input name=artifact required list=artList autocomplete=off placeholder="Prefetch" value="'+safe(name)+'" '+(index>=0?'readonly':'')+'></label><datalist id=artList>'+artifacts.map(a=>'<option value="'+safe(a.name)+'"></option>').join('')+'</datalist><div id=hint class=muted></div><div class=row><label>Evidence strength<select name=strength>'+strengths.slice(1).map(s=>'<option '+(s===(r.strength||'Supporting')?'selected':'')+'>'+s+'</option>').join('')+'</select></label><label>Category for new sources<select name=category><option value="">Default</option>'+groups.map(g=>'<option '+(g===r.category?'selected':'')+'>'+g+'</option>').join('')+'</select></label></div><label>Interpretation or notes<textarea name=notes rows=2>'+safe(r.notes)+'</textarea></label><label>Path or channel · required for new sources<input name=path value="'+safe(r.path)+'"></label><label>Parser or review method<input name=parser value="'+safe(r.parser)+'"></label><label>KAPE targets · separate names with a semicolon<input name=kape_targets list=kList value="'+safe(r.kape_targets)+'"></label><datalist id=kList>'+Object.keys(kape).sort().map(k=>'<option value="'+safe(k)+'"></option>').join('')+'</datalist><label>KAPE modules · separate names with a semicolon<input name=kape_modules list=mList value="'+safe(r.kape_modules)+'" placeholder="EvtxECmd;EvtxECmd_RDP"></label><datalist id=mList>'+Object.keys(DB.modules).sort().map(k=>'<option value="'+safe(k)+'">'+safe(DB.modules[k].info)+'</option>').join('')+'</datalist><p>Leave modules blank to inherit defaults. Use the exact module name without .mkape. Saving an existing pair overrides that link in this browser.</p><button class=primary>Save mapping</button></form>')
 const f=$('editForm')
 function hint(){
  const t=f.elements.technique_id.value.trim().toUpperCase(),a=findArtifact(artifacts,f.elements.artifact.value)
  $('hint').textContent=(tech[t]?.name||'Select a Windows ID')+' · '+(a?(a.links[t]?'Current rating is '+strengths[a.links[t]]:'Existing source'):'New source requires a path')
  if(a&&!findArtifact(base,a.name)&&!f.elements.path.value){
   f.elements.path.value=a.path;f.elements.category.value=groups[a.g];f.elements.parser.value=a.parser;f.elements.kape_targets.value=a.k==='-'?'':a.k
  }
 }
 f.elements.artifact.onchange=hint;f.elements.technique_id.onchange=hint;hint()
 f.onsubmit=e=>{e.preventDefault();try{
  const v=validate([Object.fromEntries(new FormData(f))],custom)
  if(index<0&&v.overwritten&&!confirm('Override the current mapping for this pair?'))return
  commit(v.rows)
 }catch(err){$('message').textContent=err.message;$( 'message').scrollIntoView()}}
}
function manager(){
 dialog('Mappings & CSV','<p>Shared catalog · '+sharedRows.length+' mappings from <a href="mappings.json" target="_blank">mappings.json</a>. Use Artifact Manager → Prepare for GitHub when a mapping relies on a new local artifact. Custom edits stay in this browser. Select edits below to prepare an updated file for GitHub.</p><div class=actions><button class=primary id=newMap>+ New mapping</button><button id=template>CSV template</button><button id=backup '+(!custom.length?'disabled':'')+'>Export custom</button><button id=allLinks>Active mappings CSV</button></div><details><summary>CSV format and evidence strengths</summary><code>'+fields.join(',')+'</code><p>Use comma-separated UTF-8 with one pair per row. The first three columns are required. For a new artifact include its path on every row. Use semicolons between KAPE target or module names. Leave kape_modules blank to inherit the artifact defaults. Extra columns, repeated pairs and unknown technique IDs are rejected. An existing pair is overridden until you remove the custom row.</p>'+info+'</details><div class=builder><b>Import mappings</b><input type=file id=upload aria-label="CSV file" accept=".csv,text/csv"><div id=preview>Choose a CSV to validate before applying changes.</div></div><h3>Custom mappings ('+custom.length+')</h3><p>Check only the rows you intend to publish. The download includes all shared rows plus your checked changes. Review paths and notes for sensitive information before committing.</p><button class=primary id=proposal disabled>Download mappings.json</button><div id=customList></div>')
 $('newMap').onclick=()=>editor()
 $('template').onclick=()=>download('Mapping-template.csv',csv([{technique_id:'T1059.001',artifact:'Example PowerShell log',strength:'Supporting',notes:'Example only. Replace this row before import.',path:'PowerShell/Operational',parser:'EvtxECmd',kape_targets:'EventLogs',kape_modules:'EvtxECmd',category:'Event logs'}]))
 $('backup').onclick=()=>download('Custom-mappings.csv',csv(custom))
 $('allLinks').onclick=()=>download('Artifact-Atlas-v'+version+'.csv',csv(links.map(asRow)))
 $('customList').innerHTML=custom.map((r,i)=>'<div class=customrow><button class=small data-remove="'+i+'">Remove</button><button class=small data-edit="'+i+'">Edit</button><label><input type=checkbox data-share="'+i+'" style="width:auto;margin-right:8px">'+safe(r.technique_id+(resolveId(r.technique_id)===r.technique_id?'':' → '+(resolveId(r.technique_id)||'Unavailable'))+' · '+r.artifact)+'</label>'+badge(strengths.indexOf(r.strength))+'<span class=muted>'+ (sharedIndex.has(pair(r.technique_id,r.artifact))?' Override':' New')+'</span><p>'+safe(r.notes)+' '+safe(r.path)+' '+safe(r.kape_modules)+'</p></div>').join('')||'<p>No overrides. The shared catalog remains available.</p>'
 const selectedRows=()=>Array.from($('customList').querySelectorAll('[data-share]:checked'),box=>custom[+box.dataset.share])
 $('customList').onchange=()=>{$('proposal').disabled=!selectedRows().length}
 $('proposal').onclick=()=>{
  const rows=selectedRows()
  if(!rows.length)return
  if(rows.some(r=>!findArtifact(publishedArts,r.artifact)&&!r.path)){$('preview').textContent='This selection requires local artifact records. Use Artifact Manager → Prepare for GitHub to download both files.';return}
  download('mappings.json',JSON.stringify(proposal(rows),null,2)+'\n','application/json')
  $('preview').textContent='Downloaded a proposed catalog. Review its diff against the current docs/mappings.json and commit through GitHub to share it.'
 }
 $('customList').onclick=e=>{
  const i=e.target.dataset.remove
  if(i!==undefined&&confirm('Remove this custom link and restore any shared mapping?')){
   try{save(custom.filter((_,j)=>j!==+i));render();manager()}catch(err){$('message').textContent=err.message}
  }
 }
 $('upload').onchange=async e=>{
  const file=e.target.files[0],preview=$('preview')
  preview.textContent='';$('message').textContent=''
  if(!file)return
  try{
   if(file.size>3000000)throw Error('Choose a CSV smaller than 3 MB.')
   const rows=parseCSV(await file.text())
   if(e.target.files[0]!==file)return
   const v=validate(rows,custom)
   preview.innerHTML='<b>'+rows.length+' valid · '+v.overwritten+' overrides · '+(rows.length-v.overwritten)+' new links</b><p>'+rows.slice(0,5).map(r=>safe([r.technique_id,r.artifact,r.strength].join(' · '))).join('<br>')+(rows.length>5?'<br>…':'')+'</p><button class=primary id=apply>Apply import</button>'
   $('apply').onclick=()=>{try{commit(v.rows)}catch(err){$('message').textContent=err.message}}
  }catch(err){preview.textContent='Nothing imported. '+err.message}
 }
}
$('manage').onclick=manager
const releaseSelect=$('release')
for(const v of versions)releaseSelect.add(new Option('v'+v+(v===versions[0]?' · Latest':''),v))
releaseSelect.value=version
function projectSelection(){
 chosen=new Set([...storedSelection].map(id=>resolveId(id)).filter(Boolean))
}
function releaseSummary(){
 const translated=links.filter(l=>l.sourceId!==l.id)
 const unavailable=[...sharedRows,...custom].filter(r=>!resolveId(r.technique_id))
 const held=[...storedSelection].filter(id=>!resolveId(id))
 $('migration').textContent=translated.length+' translated'+(unavailable.length?' · '+unavailable.length+' unavailable':'')+(held.length?' · '+held.length+' selections held':'')+' ↗'
 $('migration').onclick=()=>{
  const counts=new Map()
  for(const l of translated){
   const k=l.sourceId+' → '+l.id+' · '+tech[l.id].name
   counts.set(k,1+(counts.get(k)||0))
  }
  const selections=[...storedSelection].filter(id=>id!==resolveId(id)).map(id=>id+' → '+(resolveId(id)||'Held for another release'))
  dialog('Mapping review · v'+version,'<p>Original IDs stay in the shared JSON. The matrix follows MITRE replacement relationships only when the destination is unambiguous. Review broader replacements before interpreting evidence.</p><h3>Translated links ('+translated.length+')</h3>'+
   [...counts].map(([name,n])=>'<p>'+safe(name)+' <b>('+n+')</b></p>').join('')+
   '<h3>Unavailable rows ('+unavailable.length+')</h3><p>These rows remain saved and are excluded from this release.</p>'+
   unavailable.map(r=>'<p>'+safe(r.technique_id+' · '+r.artifact)+'</p>').join('')+
   '<h3>Selection changes ('+selections.length+')</h3>'+selections.map(x=>'<p>'+safe(x)+'</p>').join('')+
   '<p>For the same artifact and displayed ID, a local override wins. Otherwise an exact ID wins over a translated ID. Multiple translated rows for the same pair use the last matching row.</p>')
 }
 $('matrixRef').href='https://attack.mitre.org/versions/v'+version.split('.')[0]+'/matrices/enterprise/'
 $('matrixRef').textContent='Enterprise ATT&CK v'+version+' ↗'
 $('sourceRef').href='https://github.com/mitre-attack/attack-stix-data/blob/master/enterprise-attack/enterprise-attack-'+version+'.json'
 $('sourceRef').textContent='Windows source · v'+version+' ↗'
}
releaseSelect.onchange=()=>{
 const last=focusKey
 activate(releaseSelect.value)
 try{localStorage.setItem(versionKey,version)}catch{notify('Version saved for this tab only.')}
 projectSelection()
 ;({artifacts,links}=model(custom))
 $('tactic').innerHTML='<option value="">All tactics</option>'
 tactics.forEach((name,i)=>$('tactic').add(new Option(name,i)))
 $('tactic').value=''
 focusKey=last.startsWith('a')?'':resolveId(last)||''
 const query=$('q').value.trim().toUpperCase()
 if(knownIds.has(query))$('q').value=resolveId(query)||''
 refresh()
}
$('compare').onclick=()=>{
 const options=versions.map(v=>'<option value="'+v+'">v'+v+'</option>').join('')
 dialog('Compare Windows releases','<div class=row><label>From<select id=fromV>'+options+'</select></label><label>To<select id=toV>'+options+'</select></label></div><p id=diffInfo></p><div class=actions id=diffButtons></div><input type=search id=diffSearch placeholder="Filter by name, ID or tactic" aria-label="Search changes"><button class=small id=diffExport>Download changes CSV</button><div id=changes></div>')
 const from=$('fromV'),to=$('toV')
 from.value=versions[versions.indexOf(version)+1]||versions.at(-1)
 to.value=version===versions.at(-1)?versions.at(-2):version
 function update(){
  if(from.value===to.value){to.value=versions.find(v=>v!==from.value)}
  const [a,b]=[from.value,to.value].sort((a,b)=>versions.indexOf(b)-versions.indexOf(a))
  from.value=a;to.value=b
  const rows=differences(a,b)
  const A=RELEASES[a],B=RELEASES[b]
  const added=B.tactics.filter(t=>!A.tactics.includes(t)),removed=A.tactics.filter(t=>!B.tactics.includes(t))
  $('diffInfo').textContent=Object.keys(A.techniques).length+' → '+Object.keys(B.techniques).length+' active Windows techniques and sub-techniques. '+(added.length?'New tactics include '+added.join(', ')+'. ':'')+(removed.length?'Retired tactics include '+removed.join(', ')+'. ':'')+'Modified includes STIX record updates.'
  const groups=['All','Added','Modified','Revoked','Deprecated','Removed']
  let selected='All'
  function draw(){
   const q=norm($('diffSearch').value)
   const filtered=rows.filter(r=>(selected==='All'||r.status===selected)&&norm(Object.values(r).join(' ')).includes(q))
   $('diffButtons').innerHTML=groups.map(g=>'<button class="'+(g===selected?'primary':'small')+'" data-diff="'+g+'">'+g+' '+rows.filter(r=>g==='All'||r.status===g).length+'</button>').join('')
   $('changes').innerHTML=filtered.map(r=>'<div class=customrow><span class=badge data-status="'+r.status+'">'+r.status+'</span> <b>'+safe(r.id+' · '+r.name)+'</b><p>'+safe(r.detail)+'</p></div>').join('')||'<p>No changes match these filters.</p>'
   $('diffExport').disabled=!filtered.length
   $('diffExport').onclick=()=>download('ATTACK-'+a+'-to-'+b+'.csv',csv(filtered.map(r=>({from:a,to:b,...r})),['from','to','status','id','name','detail']))
  }
  $('diffButtons').onclick=e=>{if(e.target.dataset.diff){selected=e.target.dataset.diff;draw()}}
  $('diffSearch').oninput=draw
  draw()
 }
 from.onchange=()=>{if(versions.indexOf(from.value)<=versions.indexOf(to.value))to.value=versions[0];update()}
 to.onchange=()=>{if(versions.indexOf(to.value)>=versions.indexOf(from.value))from.value=versions.at(-1);update()}
 update()
}
render()

'use strict'
const statusBox=document.createElement('section')
document.body.prepend(statusBox)
statusBox.style.cssText='margin:5%;padding:24px'
statusBox.textContent='Loading artifact and mapping catalogs…'
const catalogFiles=['artifacts.json','kape-targets.json','kape-modules.json','mappings.json']
function start([records,targets,modules,rows]){
 installCatalog(records,targets,modules)
 loadShared(rows)
 const script=document.createElement('script')
 script.src='app.js?v=2.6.1'
 script.onload=()=>{
  const button=document.getElementById('library')
  if(!button?.onclick || typeof renderLibrary!=='function' || typeof editArtifact!=='function'){
   statusBox.setAttribute('role','alert')
   statusBox.textContent='Artifact Manager could not start. Refresh the page with Ctrl+Shift+R or Cmd+Shift+R. If this persists, verify that docs/index.html, load.js, app.js and manager.js were published together. Keep your browser site data to preserve local edits.'
   return
  }
  statusBox.remove()
  document.querySelectorAll('header, main').forEach(el=>el.hidden=false)
 }
 script.onerror=()=>statusBox.textContent='Unable to load app.js. Check the published files.'
 document.body.append(script)
}
function failed(message){
 statusBox.innerHTML='<h2>Open the shared catalog</h2><p></p><label>Select all four JSON files from docs together <input type=file multiple accept=".json"></label><code>'+catalogFiles.join(', ')+'</code>'
 statusBox.querySelector('p').textContent=message
 statusBox.querySelector('input').onchange=async e=>{
  const files=Array.from(e.target.files)
  try{start(await Promise.all(catalogFiles.map(async name=>{
   const f=files.find(x=>x.name===name)
   if(!f)throw Error('Missing '+name)
   return JSON.parse(await f.text())
  })))}catch(err){failed(err.message)}
 }
}
async function boot(){
 if(location.protocol==='file:')return failed('Choose the files below or use the local server in the README.')
 try{
  start(await Promise.all(catalogFiles.map(async name=>{
   const res=await fetch(name,{cache:'no-store'})
   if(!res.ok)throw Error(name+' HTTP '+res.status)
   return res.json()
  })))
 }catch(err){failed('Could not load catalog. '+err.message)}
}
boot()

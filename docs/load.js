'use strict'
const statusBox=document.createElement('section')
document.body.prepend(statusBox)
statusBox.style.cssText='margin:5%;padding:24px'
statusBox.textContent='Loading shared mappings…'
function start(data){
 loadShared(data)
 const script=document.createElement('script')
 script.src='app.js'
 script.onload=()=>{
  statusBox.remove()
  document.querySelectorAll('header, main').forEach(el=>el.hidden=false)
 }
 script.onerror=()=>statusBox.textContent='Unable to load app.js. Check the published files.'
 document.body.append(script)
}
function failed(message){
 statusBox.innerHTML='<h2>Open the shared catalog</h2><p></p><label>Choose mappings.json from the docs folder <input type=file accept=".json"></label>'
 statusBox.querySelector('p').textContent=message
 statusBox.querySelector('input').onchange=async e=>{
  const file=e.target.files[0]
  if(file)try{start(JSON.parse(await file.text()))}catch(err){failed(err.message)}
 }
}
async function boot(){
 if(location.protocol==='file:')return failed('When opening index.html from disk, select the JSON file manually or use the local server in the README.')
 try{
  const res=await fetch('mappings.json',{cache:'no-store'})
  if(!res.ok)throw Error('HTTP '+res.status)
  start(await res.json())
 }catch(err){failed('Could not load mappings.json. '+err.message)}
}
boot()

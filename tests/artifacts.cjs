const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const read=name=>fs.readFileSync('docs/'+name,'utf8')
const catalog=['artifacts','kape-targets','kape-modules'].map(k=>JSON.parse(read(k+'.json')))
const rows=JSON.parse(read('mappings.json'))
const memory=new Map()
function session(){
 const el=()=>({children:[{}],dataset:{key:'T1059.001'},value:'',style:{},add(){},scrollTo(){},querySelectorAll(){return []},querySelector(){return el()},classList:{toggle(){}},showModal(){this.open=true}})
 const elements=new Map()
 const document={getElementById(id){if(!elements.has(id))elements.set(id,el());return elements.get(id)},querySelector:el,querySelectorAll:()=>[],addEventListener(){}}
 const context=vm.createContext({document,Option:class{},structuredClone,URL,rows,catalog,assert,localStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)}})
 const run=s=>vm.runInContext(s,context)
 for(const f of ['data','attack/releases','versions','logic','artifacts','manager'])run(read(f+'.js'))
 run('installCatalog(...catalog);loadShared(rows)')
 run(read('app.js'))
 return run
}
let run=session()
run(String.raw`
const testArt={name:'My evidence, test',category:'Databases',locations:['C:\\Alpha, Inc\\A','D:\\B'],parser:'Review',description:'one\ntwo',kape_targets:['LMStudio'],kape_modules:['PECmd'],references:['https://example.org/x?b=5&c=1'],tiles:[]}
const first=validateArts([testArt])
assert.equal(JSON.stringify(parseArts(artCSV(first),false)),JSON.stringify(first))
assert.equal(JSON.stringify(parseArts(JSON.stringify(first),true)),JSON.stringify(first))
assert.throws(()=>validateArts([testArt,testArt]))
assert.throws(()=>validateArts([{...testArt,references:['javascript:alert(1)']}]))
assert.throws(()=>validateArts([{...testArt,locations:[]}]))
assert.throws(()=>validateArts([{...testArt,kape_modules:['notReal']}]))
assert.equal(parseArts(artCSV(allRecords()),false).length,artifacts.length)
persistArtifacts(first)
mode='library';render()
assert($('artTable').innerHTML.includes('My evidence, test'))
mode='catalog';$('coverage').value='Unmapped';render()
assert(sources.some(a=>a.name===testArt.name))
assert(!sources.some(a=>a.name==='Prefetch'))
`)
run=session()
run(`
const a=edits[0]
assert.equal(a.name,'My evidence, test')
assert.equal(findArtifact(artifacts,a.name).locations.length,2)
const fresh=validate([{technique_id:'T1059.001',strength:'Context',artifact:a.name},{technique_id:'T1059.003',strength:'Direct',artifact:a.name}]).rows
persistArtifacts(edits,fresh)
assert.equal(findArtifact(artifacts,a.name).links['T1059.003'],3)
assert.equal(findArtifact(artifacts,a.name).links['T1059.001'],1)
const revised={...a,parser:'Alternate'}
persistArtifacts([revised])
assert(links.some(l=>l.a.name===a.name&&l.parser==='Alternate'))
assert.equal(mergeArts(publishedArts,[revised]).length,publishedArts.length+1)
assert.equal(proposal(custom).length,rows.length+2)
assert.equal(proposal(custom.slice(0,1)).length,rows.length+1)
assert(artRefs(a).includes('&amp;'))
assert(artLocations(findArtifact(artifacts,a.name)).includes('D:'))
assert.equal(publishedArts.some(r=>r.name===a.name),false)
`)
console.log('Catalog restore, standalone artifacts, multiple ratings, CSV, JSON and validation passed')

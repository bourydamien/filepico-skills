import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const json=p=>JSON.parse(readFileSync(p,'utf8'));
const manifest=json('.cursor-plugin/plugin.json');
const {command,args}=json(manifest.mcpServers).mcpServers['filepico-studio'];
const {tools,languages}=json('skills/filepico-studio/references/catalog.json');
assert.equal(command,'node');assert.equal(Object.keys(tools).length,20);assert.equal(Object.keys(languages).length,7);
const calls=[],expect=[];
function add(method,params,test){calls.push({jsonrpc:'2.0',id:calls.length,method,params});expect.push(test)}
add('initialize',{protocolVersion:'2025-11-25'},r=>assert.equal(r.result.serverInfo.version,manifest.version));
add('tools/list',{},r=>assert.deepEqual(r.result.tools.map(t=>t.name),Object.keys(tools).map(k=>'filepico_studio_'+k)));
for(const id of Object.keys(tools)){
 const name='filepico_studio_'+id;
 for(const [lang,l] of Object.entries(languages)){
  add('tools/call',{name,arguments:{lang}},r=>{
   const t=r.result.structuredContent;
   assert.equal(t.url,'https://studio.filepico.com/#'+lang+'/'+id);
   assert(t.title&&t.tip);assert.equal(t.title,l.labels[id]);assert(r.result.content[0].text.includes(t.url));
  });
 }
 for(const bad of [{lang:'de'},{lang:null},{lang:'../'},{path:'sample'},{file:'sample'},{text:'sample'},[],null]){
  add('tools/call',{name,arguments:bad},r=>assert.equal(r.error.code,-32602));
 }
}
add('tools/call',{name:'missing'},r=>assert.equal(r.error.code,-32602));
const out=spawnSync(process.execPath,args.map(a=>a.replace('${CURSOR_PLUGIN_ROOT}',process.cwd())),{input:calls.map(c=>JSON.stringify(c)).join('\n')+'\n',encoding:'utf8'});
assert.equal(out.status,0,out.stderr);
const results=out.stdout.trim().split('\n').map(s=>JSON.parse(s));
assert.equal(results.length,calls.length);
results.forEach((r,i)=>{assert.equal(r.id,i);expect[i](r)});
console.log('PASS 20 tools, 140 localized links, 161 invalid calls rejected');

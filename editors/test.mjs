import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=f=>readFileSync(f,'utf8'),json=f=>JSON.parse(read(f));
const cat=json('skills/filepico-studio/references/catalog.json');
const labels=json('editors/vscode/labels.json');
const ids=Object.keys(cat.tools);
const links=[];
let lang='auto',choice;
const commands=new Map();
const vscode={commands:{registerCommand:(id,fn)=>commands.set(id,fn)},workspace:{getConfiguration:()=>({get:()=>lang})},window:{showQuickPick:async rows=>rows.find(r=>r.id===choice)},env:{language:'fr-CA',openExternal:async u=>{links.push(u);return true}},Uri:{parse:s=>s}};
const exports={};
runInNewContext(read('editors/vscode/extension.js'),{exports,require:id=>{if(id==='vscode')return vscode;if(id==='./labels.json')return labels;throw Error(id)}});
exports.activate({subscriptions:[]});
const manifest=json('editors/vscode/package.json');
assert.deepEqual([...commands.keys()],manifest.contributes.commands.map(c=>c.command));
await commands.get('filepico.pick')();assert.equal(links.length,0);
await commands.get('filepico.merge')();assert.equal(links.pop(),'https://studio.filepico.com/#fr/merge');
const calls=[];
for(lang of Object.keys(cat.languages)){
 const nls=json('editors/vscode/package.nls'+(lang==='en'?'':'.'+lang)+'.json');
 for(const id of ids){
  const url='https://studio.filepico.com/#'+lang+'/'+id;
  assert.equal(nls[id],cat.languages[lang].labels[id]);
  assert.equal(labels[lang][id],nls[id]);
  choice=id;
  await commands.get('filepico.pick')();assert.equal(links.pop(),url);
  await commands.get('filepico.'+id)('ignored');assert.equal(links.pop(),url);
  calls.push({url,lang,id});
 }
}
console.log('VS Code adapter passed 140 palette and 140 picker actions');
for(const [host,path] of Object.entries({Codex:'.codex-plugin/local.json',Claude:'.mcp.json',Antigravity:'mcp_config.json',Cursor:'mcp.json'})){
 const cfg=json(path).mcpServers['filepico-studio'];
 const args=cfg.args.map(a=>a.replace(/\$\{(CLAUDE_|CURSOR_)?PLUGIN_ROOT\}/,process.cwd()));
 const input=calls.map(({id,lang},i)=>JSON.stringify({jsonrpc:'2.0',id:i,method:'tools/call',params:{name:'filepico_studio_'+id,arguments:{lang}}})).join('\n')+'\n';
 assert.equal(cfg.command,'node');
 const r=spawnSync(process.execPath,args,{cwd:cfg.cwd??process.cwd(),input,encoding:'utf8'});
 assert.equal(r.status,0,r.stderr);
 const rows=r.stdout.trim().split('\n').map(l=>JSON.parse(l));
 assert.equal(rows.length,140);
 rows.forEach(({result},i)=>assert.equal(result.structuredContent.url,calls[i].url));
 console.log(host,'140 links OK');
}

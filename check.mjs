import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const json=p=>JSON.parse(read(p));
const get=(url,...args)=>execFileSync('curl',['-fsSL','--max-time','25',...args,url],{encoding:'utf8'});
const live=process.argv.includes('--live');
const endpoint=json('catalog-optional.json').mcpServers.filepico.url;
assert.equal(endpoint,'https://filepico.com/mcp');
for(const app of ['claude','cursor','codex']){
 const p=json('.'+app+'-plugin/plugin.json');
 assert.equal(p.name,'filepico');
 if(app!=='claude'){assert.equal(p.skills,'./skills/');assert.equal(p.mcpServers,app==='cursor'?'./mcp.json':'./.codex-plugin/local.json')}
}
for(const file of ['.agents/plugins/marketplace.json','.claude-plugin/marketplace.json'])assert.equal(json(file).plugins[0].name,'filepico');
const root='skills/filepico/', skill=read(root+'SKILL.md');
const ids=Object.keys(json(root+'references/en.json')).sort();
assert.equal(ids.length,58);
const urls=new Set();
for(const lang of ['en','fr','sr','hr','es','nl','ro']){
 const path='references/'+lang+'.json', data=json(root+path);
 assert(skill.includes(path));assert.deepEqual(Object.keys(data).sort(),ids);
 for(const {title,url} of Object.values(data)){
  const u=new URL(url);assert(title.trim()&&u.origin==='https://filepico.com'&&url===u.origin+u.pathname);
  assert(u.pathname.startsWith(lang==='fr'?'/outils/':'/'+lang+'/'));assert(!urls.has(url));urls.add(url);
 }
 if(live){
  const rows=JSON.parse(get('https://filepico.com/mcp-tools-'+lang+'.json'));
  assert.deepEqual(Object.fromEntries(rows.map(([id,title,p])=>[id,{title,url:'https://filepico.com'+p}])),data);
 }
}
if(live){
 const rpc=(method,params)=>JSON.parse(get(endpoint,'-H','Content-Type: application/json','-H','Accept: application/json, text/event-stream','-d',JSON.stringify({jsonrpc:'2.0',id:1,method,params}))).result;
 const tools=rpc('tools/list',{}).tools;
 assert.deepEqual(tools.map(t=>t.name).sort(),ids.map(id=>'filepico_'+id));
 for(const tool of tools)assert.deepEqual(Object.keys(tool.inputSchema.properties),['language']);
 const result=rpc('tools/call',{name:'filepico_vectorize',arguments:{language:'fr'}}).structuredContent;
 assert.equal(result.url,json(root+'references/fr.json').vectorize.url);
 assert.equal(result.processing,'local-browser');
}
console.log('OK: 58 tools, 7 languages, '+urls.size+' distinct URLs, '+(live?'live':'offline'));

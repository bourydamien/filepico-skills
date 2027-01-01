import {readFileSync} from 'node:fs';
import {createInterface} from 'node:readline';
const {tools,languages}=JSON.parse(readFileSync(new URL('../references/catalog.json',import.meta.url),'utf8'));
const prefix='filepico_studio_';
const list=Object.entries(tools).map(([id,description])=>({
 name:prefix+id,title:description,description:description+'. Returns a browser link only. Select content inside the panel.',
 inputSchema:{type:'object',properties:{lang:{type:'string',enum:Object.keys(languages),default:'en'}},additionalProperties:false},
 annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
}));
function resolve(id,lang='en'){
 if(typeof id!=='string'||typeof lang!=='string'||!Object.hasOwn(tools,id)||!Object.hasOwn(languages,lang))return null;
 const l=languages[lang];
 return {title:l.labels[id],url:'https://studio.filepico.com/#'+lang+'/'+id,tip:id==='qr'?l.qr:l.tip};
}
function rpc(m){
 const id=m?.id??null;
 const error=(code,message)=>({jsonrpc:'2.0',id,error:{code,message}});
 const ok=result=>({jsonrpc:'2.0',id,result});
 if(m?.jsonrpc!=='2.0'||typeof m.method!=='string'||!(id===null||typeof id==='string'||Number.isSafeInteger(id)))return {...error(-32600,'Invalid request'),id:null};
 if(!Object.hasOwn(m,'id'))return;
 const p=m.params??{};
 switch(m.method){
 case 'initialize':return ok({protocolVersion:['2024-11-05','2025-03-26','2025-06-18','2025-11-25'].includes(p.protocolVersion)?p.protocolVersion:'2025-11-25',serverInfo:{name:'filepico-studio',version:'1.2.0'},capabilities:{tools:{listChanged:false}}});
 case 'ping':return ok({});
 case 'tools/list':return ok({tools:list});
 case 'tools/call':{
  const args=p.arguments===undefined?{}:p.arguments;
  if(!list.some(t=>t.name===p.name)||!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>k!=='lang'))return error(-32602,'Expected a Studio tool and optional language only');
  const r=resolve(p.name.slice(prefix.length),args.lang);
  if(!r)return error(-32602,'Unsupported language');
  return ok({content:[{type:'text',text:'['+r.title+']('+r.url+')\n'+r.tip}],structuredContent:r});
 }
 default:return error(-32601,'Method not found');
 }
}
const argv=process.argv.slice(2);
if(argv.length===1&&argv[0]==='--stdio'){
 for await(const line of createInterface({input:process.stdin,crlfDelay:Infinity})){
  let result;
  try{result=rpc(JSON.parse(line))}catch{result={jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}}}
  if(result)console.log(JSON.stringify(result));
 }
}else{
 const r=argv.length<=2&&resolve(...argv);
 if(!r){console.error('Usage: node studio.mjs <tool> [en|fr|es|ro|sr|hr|nl]');process.exitCode=2}
 else console.log(JSON.stringify(r));
}

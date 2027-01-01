const vscode=require('vscode');
const labels=require('./labels.json');
const operations=Object.keys(labels.en).filter(id=>id!=='pick');
function language(){
 const choice=vscode.workspace.getConfiguration('filepico').get('language','auto');
 const lang=choice==='auto'?vscode.env.language.toLowerCase().split('-')[0]:choice;
 return typeof lang==='string' && Object.hasOwn(labels,lang)?lang:'en';
}
exports.activate=context=>{
 for(const id of ['pick',...operations]){
  context.subscriptions.push(vscode.commands.registerCommand('filepico.'+id,async()=>{
   const lang=language(),texts=labels[lang];
   const op=id==='pick'?(await vscode.window.showQuickPick(operations.map(key=>({label:texts[key],id:key})),{title:'FilePico Studio',placeHolder:texts.pick}))?.id:id;
   if(!operations.includes(op))return;
   const url=vscode.Uri.parse('https://studio.filepico.com/#'+lang+'/'+op);
   if(!await vscode.env.openExternal(url))await vscode.window.showInformationMessage('FilePico Studio · '+url.toString(true));
  }));
 }
};

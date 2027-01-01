import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=f=>JSON.parse(fs.readFileSync(f));
const put=(f,x)=>fs.writeFileSync('editors/vscode/'+f,JSON.stringify(x,null,2)+'\n');
const cat=read('skills/filepico-studio/references/catalog.json');
const locales={
 en:['Choose a tool','Panel language','Local browser tools for images, PDFs and QR codes.'],
 fr:['Choisir un outil','Langue du panneau','Outils locaux pour les images, les PDF et les codes QR.'],
 es:['Elegir una herramienta','Idioma del panel','Herramientas locales para imágenes, PDF y códigos QR.'],
 ro:['Alege un instrument','Limba panoului','Instrumente locale pentru imagini, PDF și coduri QR.'],
 sr:['Izaberi alat','Jezik panela','Lokalni alati za slike, PDF dokumente i QR kodove.'],
 hr:['Odaberi alat','Jezik ploče','Lokalni alati za slike, PDF dokumente i QR kodove.'],
 nl:['Kies een hulpmiddel','Taal van het paneel','Lokale tools voor afbeeldingen, PDF-bestanden en QR-codes.']
};
const labels={};
for(const [lang,[pick,language,description]] of Object.entries(locales)){
 labels[lang]={pick,...cat.languages[lang].labels};
 put('package.nls'+(lang==='en'?'':'.'+lang)+'.json',{...labels[lang],language,description});
}
put('labels.json',labels);
const commands=Object.keys(labels.en).map(id=>({command:'filepico.'+id,title:'%'+id+'%',category:'FilePico'}));
put('package.json',{name:'filepico-studio',publisher:'filepico',displayName:'FilePico Studio',description:'%description%',version:'1.2.0',license:'MIT',icon:'icon.png',engines:{vscode:'^1.85.0'},main:'./extension.js',extensionKind:['ui'],categories:['Other'],keywords:['pdf','images','qr','local'],homepage:'https://studio.filepico.com/',repository:{type:'git',url:'https://github.com/bourydamien/filepico-skills.git',directory:'editors/vscode'},capabilities:{untrustedWorkspaces:{supported:true},virtualWorkspaces:{supported:true}},contributes:{commands,configuration:{title:'FilePico',properties:{'filepico.language':{type:'string',scope:'application',enum:['auto',...Object.keys(labels)],default:'auto',description:'%language%'}}}}});
fs.copyFileSync('assets/filepico.png','editors/vscode/icon.png');
fs.copyFileSync('LICENSE','editors/vscode/LICENSE');

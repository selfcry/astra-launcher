import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
const esbuild=require('esbuild');
await fs.mkdir('ui/assets',{recursive:true});
await fs.mkdir('ui/screens',{recursive:true});
const rules=new Map();
const simple={flex:'display:flex',block:'display:block',relative:'position:relative',absolute:'position:absolute','flex-col':'flex-direction:column','items-start':'align-items:flex-start','items-center':'align-items:center','items-end':'align-items:flex-end','justify-center':'justify-content:center','justify-between':'justify-content:space-between','content-stretch':'align-content:stretch','shrink-0':'flex-shrink:0','overflow-clip':'overflow:hidden','w-full':'width:100%','h-full':'height:100%','size-full':'width:100%;height:100%','h-px':'height:1px','min-h-px':'min-height:1px','min-w-px':'min-width:1px','max-w-none':'max-width:none','inset-0':'inset:0','left-0':'left:0','top-0':'top:0',border:'border-width:1px','border-solid':'border-style:solid','font-medium':'font-weight:500','font-semibold':'font-weight:600','font-bold':'font-weight:700','font-normal':'font-weight:400','not-italic':'font-style:normal','whitespace-nowrap':'white-space:nowrap','whitespace-pre':'white-space:pre','object-cover':'object-fit:cover','pointer-events-none':'pointer-events:none','text-white':'color:#fff','bg-white':'background:#fff','mb-0':'margin-bottom:0'};
function declaration(token){
 if(simple[token])return simple[token];
 if(token.startsWith('font-['))return `font-family:${token.includes('Pixelify')?'"Pixelify Sans",monospace':'Inter,system-ui,sans-serif'}`;
 let m=token.match(/^([\w-]+)-\[(.*)\]$/);if(!m)return '';
 let [,p,v]=m;v=v.replaceAll('_',' ');
 const props={w:'width',h:'height',size:'width',gap:'gap',p:'padding',pl:'padding-left',pr:'padding-right',pt:'padding-top',pb:'padding-bottom',left:'left',right:'right',top:'top',bottom:'bottom',rounded:'border-radius',leading:'line-height',opacity:'opacity',flex:'flex',border:'border-color','min-w':'min-width','min-h':'min-height',tracking:'letter-spacing'};
 if(p==='size')return `width:${v};height:${v}`;
 if(p==='px')return `padding-left:${v};padding-right:${v}`;
 if(p==='py')return `padding-top:${v};padding-bottom:${v}`;
 if(p==='bg')return `background:${v}`;
 if(p==='text')return `${v.startsWith('#')||v.startsWith('rgba')?'color':'font-size'}:${v}`;
 return props[p]?`${props[p]}:${v}`:'';
}
const assets=new Map();
const urls=new Set();
for(let n=13;n<=23;n++)for(const url of (await fs.readFile(`design-source/screen-${n}.tsx`,'utf8')).match(/https:\/\/www\.figma\.com\/api\/mcp\/asset\/[\w.-]+/g)||[])urls.add(url);
const queue=[...urls];
await Promise.all(Array.from({length:8},async()=>{while(queue.length){const url=queue.pop();const file=url.split('/').pop();await promisify(execFile)('curl',['-L','--fail','--retry','2','--max-time','60',url,'-o',`ui/assets/${file}`]);assets.set(file,url);}}));
for(let n=13;n<=23;n++){
 let source=await fs.readFile(`design-source/screen-${n}.tsx`,'utf8');
 for(const url of source.match(/https:\/\/www\.figma\.com\/api\/mcp\/asset\/[\w.-]+/g)||[]){
  const file=url.split('/').pop();
  if(!assets.has(file)){
   execFileSync('curl',['-L','--fail','--retry','2','--max-time','60',url,'-o',`ui/assets/${file}`],{stdio:'pipe'});assets.set(file,url);
  }
  source=source.replaceAll(url,`assets/${file}`);
 }
 const result=esbuild.transformSync('import React from "react";\n'+source,{loader:'tsx',format:'cjs'});
 const module={exports:{}};new Function('require','module','exports',result.code)(require,module,module.exports);
 const html=renderToStaticMarkup(React.createElement(module.exports.default));
 for(const match of html.matchAll(/class="([^"]*)"/g))for(const token of match[1].split(/\s+/)){const d=declaration(token);if(d)rules.set(token,d);}
 await fs.writeFile(`ui/screens/${n}.html`,html);
 console.log(`Screen ${n} ready`);
}
const css=[...rules].map(([t,d])=>`.${t.replace(/([^a-zA-Z0-9_-])/g,'\\$1')}{${d}}`).join('\n');
await fs.writeFile('ui/design.css','*{box-sizing:border-box;border-width:0}body,p{margin:0}img{display:block}button,input,select{font:inherit}\n'+css);
await fs.writeFile('design-source/assets.json',JSON.stringify(Object.fromEntries(assets),null,2));
await import('./embed-screens.mjs');
